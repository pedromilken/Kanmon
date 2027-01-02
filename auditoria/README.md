# Auditoria do Kanmon

Esta pasta guarda tudo o que serve para conferir e melhorar a ferramenta: as checagens automáticas, o material para outros modelos de linguagem, as planilhas dos especialistas e o registro de como a ferramenta evolui.

Um comando refaz o relatório e as planilhas:

```
node tools/auditar.js
```

Ele não altera o conteúdo da ferramenta. As correções são aplicadas à mão nos arquivos de `src/` e registradas em `evolucao/correcoes.csv`.

## O ciclo

1. **Automática.** Regras de consistência sobre todo o conteúdo: opções repetidas, exemplo sem tradução, texto fora da escrita do idioma, baralho com carta repetida. Sai em `automatica/problemas.csv`.
2. **Por modelos.** `node tools/auditar_llm.js` chama cada modelo configurado, linha por linha, valida a resposta e guarda os apontamentos.
3. **Triagem.** Os apontamentos são juntados à planilha do idioma em `triagem/`, com as linhas apontadas no topo, ordenadas por quantos modelos concordam.
4. **Decisão.** Cada apontamento recebe uma decisão em `triagem/decisoes.csv`: aplicada, sem mudança, rejeitada ou para o especialista. O que falta decidir fica em `triagem/pendentes.csv`.
5. **Humana.** O especialista recebe a planilha de `triagem/` e a lista `triagem/para-especialista.csv`, e devolve em `humana/preenchidas/`.
6. **Correção.** Cada correção aceita é aplicada em `src/` e ganha uma linha em `evolucao/correcoes.csv`.
7. **Evolução.** A cada rodada, `evolucao/historico.csv` recebe uma linha com os números da ferramenta e da auditoria.

A auditoria por modelos é triagem: diz ao especialista por onde começar. A palavra final sobre a língua é do falante nativo.

## Auditoria automática por modelos

Três comandos, nesta ordem:

```
node tools/auditar_llm.js --verificar   # diz quais modelos estão prontos
node tools/auditar_llm.js               # audita o que falta ou mudou
node tools/auditar.js                   # atualiza triagem, pendentes e relatório
```

`node tools/auditar.js --llm` faz os dois últimos de uma vez.

**Como funciona.** Cada idioma é cortado em pedaços de poucas linhas, e cada pedaço é um pedido ao modelo. O resultado de cada pedaço é guardado em `llm/execucoes/<modelo>/<idioma>.json`. Se a rodada parar por cota ou queda de rede, a seguinte continua do ponto em que parou. Um pedaço só é auditado de novo quando alguma linha dele muda, então corrigir uma frase refaz um pedido, não o idioma inteiro.

**O que é conferido em cada resposta.** O identificador precisa existir no pedaço enviado (os inventados são descartados e contados), o veredito é normalizado, e, se a resposta vier fora do formato ou cortada, o pedaço é dividido ao meio e pedido de novo, até uma linha por pedido. A última resposta que não pôde ser lida fica em `llm/execucoes/<modelo>/_ultima_falha.txt`. Idioma só conta como auditado quando todos os pedaços voltaram.

**Filtro de ruído.** Três coisas são descartadas antes da triagem: correção igual ao texto original; comentário que só diz que a linha está correta ou que "pode variar regionalmente", sem proposta; e a execução inteira de um modelo que aponta mais de um quarto das linhas de um idioma, contando os apontamentos vazios (`maxTaxa` na configuração). Nada é apagado: fica em `llm/execucoes/`, com a contagem do que foi descartado.

**Modelos.** Ficam em `config/modelos.json`. Qualquer serviço que fale o formato de chat da OpenAI serve, o que inclui o Ollama no próprio computador.

| Id | O que é | Chave |
|---|---|---|
| `local` | modelo no seu computador, pelo Ollama | nenhuma |
| `gemini_api` | Gemini, camada gratuita | `GEMINI_API_KEY` |
| `gemini_lite_api` | Gemini Flash-Lite, camada gratuita com cota maior; usa a mesma chave do Gemini | `GEMINI_API_KEY` |
| `groq_api` | Groq, camada gratuita | `GROQ_API_KEY` |
| `openrouter_api` | OpenRouter, modelos com `:free` no nome | `OPENROUTER_API_KEY` |
| `mistral_api` | Mistral, camada gratuita | `MISTRAL_API_KEY` |
| `deepseek_api` | DeepSeek, pago por saldo; só roda com `--permitir-pago` | `DEEPSEEK_API_KEY` |
| `openai_api` | OpenAI; cota diária gratuita com compartilhamento de dados, cobra acima dela; só roda com `--permitir-pago` | `OPENAI_API_KEY` |

Os nomes de modelo e os limites das camadas gratuitas mudam com frequência. `node tools/auditar_llm.js --listar <id>` mostra os nomes que o provedor oferece hoje; ajuste `modelo`, `porMinuto` e `limiteDia` na configuração.

**Modelo local.** Instale o Ollama, baixe um modelo (`ollama pull <nome>`), escreva o nome em `modelo` na entrada `local` e rode. Não sai nada do computador e não há cota; o limite é a memória da máquina. A entrada `local` usa a interface própria do Ollama (`"tipo": "ollama"`), que permite desligar o raciocínio do modelo e fixar o tamanho do contexto (`contexto`) e da resposta (`saida`). Modelos pequenos erram mais em línguas com menos material, então valem como mais um voto, não como auditor único.

**Chaves.** Ficam fora da pasta do projeto, em `<pasta do usuário>/.kanmon/chaves.env`, para que a pasta possa ser compactada, enviada ou publicada sem elas.

```
node tools/chaves.js definir GEMINI_API_KEY   # pede a chave sem mostrá-la na tela
node tools/chaves.js definir GEMINI_API_KEY --copiada   # lê da área de transferência: copie a chave e rode
node tools/chaves.js testar                   # pergunta a cada provedor se a chave é aceita
node tools/chaves.js listar                   # diz quais existem, nunca o valor
node tools/chaves.js conferir                 # procura chaves dentro da pasta; rode antes de enviar a pasta a alguém
node tools/chaves.js remover GEMINI_API_KEY   # apaga deste computador
node tools/chaves.js remover --todas
```

Remover apaga a chave só do computador. Para que ela deixe de valer, revogue-a no painel do provedor. Nunca escreva chave em `config/modelos.json`, em mensagem ou em captura de tela. `node tools/auditar.js` avisa se encontrar chave dentro da pasta, e as mensagens de erro e respostas guardadas têm as chaves trocadas por `***`.

**Limites do provedor.** Quando um provedor recusa por limite, a ferramenta espera e tenta de novo se o limite é por minuto, e para se é diário; nos dois casos mostra a mensagem que o provedor devolveu. Cada tentativa conta como pedido.

**Sem custo.** Três travas: só roda modelo marcado `"gratuito": true`; há um teto diário de pedidos por modelo (`limiteDia`) e, onde configurado, de tokens (`tokensDia`), contados pelo que o provedor informa em cada resposta; e a rodada respeita o intervalo entre pedidos (`porMinuto`). A garantia de fato vem da conta: use chave de conta sem cartão cadastrado, e o provedor recusa o pedido ao esgotar a cota em vez de cobrar.

**Privacidade.** O que é enviado é só o conteúdo didático do Kanmon. Camadas gratuitas costumam poder usar o que recebem para treinar modelos; como o repositório é público, isso não muda nada aqui.

**No GitHub.** `.github/workflows/auditoria.yml` roda a mesma coisa pelo GitHub Actions, quando você aperta Run workflow na aba Actions, com as chaves guardadas nos segredos do repositório. Modelo local não roda lá.

## Rotina de trabalho

1. `git pull` antes de começar, para ter a versão mais nova.
2. `node tools/auditar_llm.js` e `node tools/auditar.js`.
3. `node tools/decidir.js --pendentes` e decidir cada apontamento.
4. `git add auditoria`, `git commit -m "Auditoria"` e `git push`, para que o resultado fique no repositório.

Os arquivos gerados (`RELATORIO.md`, `triagem/`, `evolucao/`, `humana/planilhas/`) mudam a cada rodada. Se o `git pull` reclamar de mudanças locais neles, descarte-as com `git checkout -- auditoria` e rode a auditoria de novo: o que os modelos já auditaram fica em `llm/execucoes/` e não se perde.

## Revisão por especialistas

O material que vai para o falante nativo é uma planilha Excel por idioma, em `humana/para-enviar/`.

```
node tools/auditar.js
python tools/material_especialistas.py gerar
```

Cada planilha tem duas abas. **Leia primeiro** traz instruções curtas, em português e em inglês. **Revisão** traz as linhas em ordem de prioridade:

1. **Dúvida aberta**: o que a auditoria por modelos não soube decidir, com a pergunta escrita para o especialista.
2. **Alterada após auditoria**: linhas corrigidas por indicação de um modelo, que precisam de confirmação.
3. **Conferência geral**: todo o resto.

O especialista preenche três colunas amarelas (Está certo?, Correção, Comentário) e devolve o arquivo. Para aproveitar a devolução:

```
python tools/material_especialistas.py ler caminho/da/planilha-devolvida.xlsx
node tools/aplicar_revisao.js auditoria/humana/preenchidas/kanmon-revisao-<idioma>-<nome>.csv
```

O primeiro comando grava um CSV em `humana/preenchidas/` e avisa se alguma linha mudou no conteúdo depois que a planilha foi gerada. O segundo lista as correções pedidas. Antes de enviar `humana/preenchidas/` ao repositório público, confirme com o revisor se o nome dele pode aparecer, ou peça que use um código.

Gere as planilhas de novo antes de cada envio: elas refletem o conteúdo e as decisões do momento.

## Decisões

```
node tools/decidir.js --pendentes            # o que falta decidir
node tools/decidir.js --pendentes bn         # só um idioma
node tools/decidir.js bn dlg0.3 rejeitada "o tratamento do diálogo está coerente"
```

| Decisão | Quando usar |
|---|---|
| `aplicada` | o conteúdo foi corrigido em `src/` |
| `sem_mudanca` | a observação procede, mas não cabe mudar agora |
| `rejeitada` | o modelo errou |
| `especialista` | fica para o falante nativo |

Uma decisão vale para os apontamentos da linha feitos antes dela. Se um modelo apontar a mesma linha numa rodada posterior, o apontamento novo volta como pendente.

## Pastas

| Pasta | O que tem | Quem escreve |
|---|---|---|
| `RELATORIO.md` | Resumo de leitura rápida do estado atual | o comando |
| `config/` | `modelos.json`: os modelos auditores | você |
| `automatica/` | `problemas.csv`: erros e avisos das regras automáticas | o comando |
| `llm/execucoes/` | Resultado de cada pedaço, por modelo e idioma | o comando |
| `llm/respostas/` | Apontamentos das execuções automáticas, por idioma e modelo, em CSV | o comando |
| `llm/manual/prompts/` | Arquivos para enviar a um modelo numa conversa | o comando |
| `llm/manual/respostas/` | Respostas coladas à mão de conversas com modelos | você |
| `triagem/` | Planilhas com os apontamentos juntados; `decisoes.csv`, `pendentes.csv`, `para-especialista.csv` | o comando e você |
| `humana/planilhas/` | Planilhas em branco, uma por idioma | o comando |
| `humana/preenchidas/` | Planilhas devolvidas pelos especialistas | você |
| `humana/formulario/` | Exportação das respostas do formulário de avaliação da ferramenta | você |
| `evolucao/` | `historico.csv`, `por-idioma.csv` e `correcoes.csv` | o comando e você |
| `uso/` | Dados de progresso compartilhados pelos alunos; fora do repositório | você |

## Nomes dos arquivos que você salva

- **Resposta de modelo:** `llm/manual/respostas/<idioma>-<modelo>.csv`, por exemplo `hi-gemini.csv`. Idiomas enviados em partes: `ja-gemini-1.csv`, `ja-gemini-2.csv`.
- **Planilha de especialista:** `humana/preenchidas/kanmon-revisao-<idioma>-<nome>.csv`, por exemplo `kanmon-revisao-hi-priya.csv`.
- **Formulário:** `humana/formulario/respostas.csv`, exportado da planilha de respostas do Google Forms.

Códigos dos idiomas: `ja zh ko fil en es fr de ru hi ur bn mr pa tr id vi ar ta te`.

## Caminho manual: enviar a um modelo numa conversa

Serve para modelos sem API gratuita. As respostas coladas à mão entram na mesma triagem, mas não têm controle de versão: valem para o conteúdo do dia em que foram dadas.

Uma conversa nova para cada arquivo de `llm/manual/prompts/`, com esta mensagem:

```
Siga as instruções do arquivo anexo e audite todas as linhas da planilha que está dentro dele. Responda só com o bloco CSV pedido e não pare antes da linha RESUMO.
```

Com o arquivo único `kanmon-auditoria-completo.md`, peça uma seção por mensagem: `Audite a seção bn.`

Para vários idiomas numa só conversa: `node tools/gerar_prompt_unico.js --idiomas ta,mr,pa` gera `kanmon-auditoria-lote.md`. A resposta vem com uma coluna de idioma; salve-a num arquivo e rode `node tools/separar_resposta.js resposta.csv gemini`, que grava um CSV por idioma em `llm/manual/respostas/`.

Confira a linha RESUMO: o número de linhas lidas precisa ser o do arquivo. Resposta que só reclama de formato, sem tratar da língua, não vale como auditoria.

## Como ler a evolução

- `evolucao/historico.csv`: uma linha por rodada, com idiomas, portões, exercícios, testes, erros automáticos, linhas apontadas por modelos, linhas revistas por pessoas e correções registradas. Serve para gráficos de evolução.
- `evolucao/por-idioma.csv`: o estado atual de cada idioma e a etapa em que está: só auditoria automática, auditado por modelos, revisão humana em andamento ou revisado por especialista.
- `evolucao/correcoes.csv`: o que foi mudado, quando, a pedido de quem e por quê. Colunas: `data, idioma, id, origem, quem, antes, depois, observacao`. Em `origem`, use `automatica`, `modelo`, `especialista` ou `autor`.

## Cuidados com dados de pessoas

- As planilhas preenchidas trazem o nome do revisor. O repositório é público: confirme com cada especialista se o nome pode aparecer, ou troque por um código antes de enviar ao GitHub.
- A pasta `uso/` está fora do controle de versão. Dados de progresso de alunos, mesmo anônimos, só entram em pesquisa com aprovação do comitê de ética.
- As respostas do formulário trazem nome e e-mail: guarde em `humana/formulario/`, que também fica fora do controle de versão.
