# Auditoria do Kanmon

Esta pasta guarda tudo o que serve para conferir e melhorar a ferramenta: as checagens automáticas, o material para outros modelos de linguagem, as planilhas dos especialistas e o registro de como a ferramenta evolui.

Um comando refaz tudo:

```
node tools/auditar.js
```

Ele não altera o conteúdo da ferramenta. As correções são aplicadas à mão nos arquivos de `src/` e registradas em `evolucao/correcoes.csv`.

## O ciclo

1. **Automática.** Regras de consistência sobre todo o conteúdo: opções repetidas, exemplo sem tradução, texto fora da escrita do idioma, baralho com carta repetida, nível sem vocabulário. Sai em `automatica/problemas.csv`.
2. **Por modelos.** Cada idioma vira um arquivo com instruções e linhas a conferir, em `llm/prompts/`. As respostas dos modelos ficam em `llm/respostas/`.
3. **Triagem.** As respostas são juntadas à planilha do idioma em `triagem/`, com as linhas apontadas no topo, ordenadas por quantos modelos concordam.
4. **Humana.** O especialista recebe a planilha de `triagem/` (ou a de `humana/planilhas/`, se não houve auditoria por modelos) e devolve preenchida em `humana/preenchidas/`.
5. **Correção.** Cada correção aceita é aplicada em `src/` e ganha uma linha em `evolucao/correcoes.csv`.
6. **Evolução.** A cada rodada, `evolucao/historico.csv` recebe uma linha com os números da ferramenta e da auditoria.

A auditoria por modelos é triagem: diz ao especialista por onde começar. A palavra final sobre a língua é do falante nativo.

## Pastas

| Pasta | O que tem | Quem escreve |
|---|---|---|
| `RELATORIO.md` | Resumo de leitura rápida do estado atual | o comando |
| `automatica/` | `problemas.csv`: erros e avisos das regras automáticas | o comando |
| `llm/prompts/` | Um arquivo por idioma e um arquivo único com todos | o comando |
| `llm/respostas/` | Respostas dos modelos, em CSV | você |
| `triagem/` | Planilhas com os apontamentos dos modelos juntados | o comando |
| `humana/planilhas/` | Planilhas em branco, uma por idioma | o comando |
| `humana/preenchidas/` | Planilhas devolvidas pelos especialistas | você |
| `humana/formulario/` | Exportação das respostas do formulário de avaliação da ferramenta | você |
| `evolucao/` | `historico.csv`, `por-idioma.csv` e `correcoes.csv` | o comando e você |
| `uso/` | Dados de progresso compartilhados pelos alunos; fora do repositório | você |

## Nomes dos arquivos que você salva

- **Resposta de modelo:** `llm/respostas/<idioma>-<modelo>.csv`, por exemplo `hi-gemini.csv`. Idiomas enviados em partes: `ja-gemini-1.csv`, `ja-gemini-2.csv`.
- **Planilha de especialista:** `humana/preenchidas/kanmon-revisao-<idioma>-<nome>.csv`, por exemplo `kanmon-revisao-hi-priya.csv`.
- **Formulário:** `humana/formulario/respostas.csv`, exportado da planilha de respostas do Google Forms.

Códigos dos idiomas: `ja zh ko fil en es fr de ru hi ur bn mr pa tr id vi ar ta te`.

## Como enviar a um modelo

Uma conversa nova para cada arquivo de `llm/prompts/`, com esta mensagem:

```
Siga as instruções do arquivo anexo e audite todas as linhas da planilha que está dentro dele. Responda só com o bloco CSV pedido e não pare antes da linha RESUMO.
```

Com o arquivo único `kanmon-auditoria-completo.md`, peça uma seção por mensagem: `Audite a seção bn.`

Para vários idiomas numa só conversa: `node tools/auditoria_unico.js --idiomas ta,mr,pa` gera `kanmon-auditoria-lote.md`. A resposta vem com uma coluna de idioma; salve-a num arquivo e rode `node tools/separar_resposta.js resposta.csv gemini`, que grava um CSV por idioma em `llm/respostas/`.

Confira a linha RESUMO: o número de linhas lidas precisa ser o do arquivo. Resposta que só reclama de formato, sem tratar da língua, não vale como auditoria.

## Como ler a evolução

- `evolucao/historico.csv`: uma linha por rodada, com idiomas, portões, exercícios, testes, erros automáticos, linhas apontadas por modelos, linhas revistas por pessoas e correções registradas. Serve para gráficos de evolução.
- `evolucao/por-idioma.csv`: o estado atual de cada idioma e a etapa em que está: só auditoria automática, auditado por modelos, revisão humana em andamento ou revisado por especialista.
- `evolucao/correcoes.csv`: o que foi mudado, quando, a pedido de quem e por quê. Colunas: `data, idioma, id, origem, quem, antes, depois, observacao`. Em `origem`, use `automatica`, `modelo`, `especialista` ou `autor`.

## Cuidados com dados de pessoas

- As planilhas preenchidas trazem o nome do revisor. O repositório é público: confirme com cada especialista se o nome pode aparecer, ou troque por um código antes de enviar ao GitHub.
- A pasta `uso/` está fora do controle de versão. Dados de progresso de alunos, mesmo anônimos, só entram em pesquisa com aprovação do comitê de ética.
- As respostas do formulário trazem nome e e-mail: guarde em `humana/formulario/`, que também fica fora do controle de versão.
