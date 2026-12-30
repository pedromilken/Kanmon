# Kanmon

Estudo diário de **japonês, mandarim, coreano e tagalo**, do básico ao avançado, em uma única página estática. Cada idioma segue a régua da própria língua (JLPT, HSK 3.0 e TOPIK; o tagalo, sem exame internacional, usa o CEFR), e o estudo se apoia em três camadas: **rastreamento do conhecimento (KT)**, **tutor com modelo de linguagem (LLM)** e **learning analytics (LA)**.

Faz parte da família DevWise, IAWise, ENEMWise, Wikawise e ThaiWise: mesmo motor de modelos, mesmo formato de log, mesma regra de privacidade.

O nome vem do estreito de Kanmon (關門), diante de Shimonoseki, onde foi assinado o tratado de 1895 entre China e Japão sobre a Coreia. A palavra existe em chinês, japonês e coreano e significa portão: guānmén, かんもん, 관문.

## O que tem dentro

| Parte | Conteúdo |
| --- | --- |
| Escadas de níveis | Japonês N5 a N1; mandarim HSK 1 a 6 e faixa 7 a 9; coreano TOPIK 1 a 6. Cada nível traz a exigência oficial e o que se espera conseguir fazer |
| Portões | 27 portões (9 por idioma). O seguinte abre com 60% de domínio e evidência mínima no anterior; o nível seguinte abre quando 60% dos portões do nível cumprem isso |
| Nivelamento | Teste adaptativo de 10 a 24 questões, com parada por erro-padrão. Define a entrada e serve de resultado inicial no painel |
| Arsenal teórico | 124 pontos de gramática com exemplos e áudio; 51 notas por país, em cinco categorias (língua e sociedade, folclore, regiões, religião, história), e 8 notas que ligam os idiomas |
| Prática | 228 questões autorais (lacunas e frases para montar, de 8 a 10 por portão) e 410 itens gerados dos decks: leitura da escrita, significado e escuta |
| Cartões | Repetição espaçada em caixas de Leitner (1, 3, 7, 14 e 30 dias) |
| Diálogos | 3 por idioma, com áudio e modo de papel |
| Escrita | Quadro para traçar sobre o modelo; ordem dos traços animada no japonês |
| Tutor de IA | Dúvidas, pistas, explicação do erro, conversa por cena, correção de frases e geração de questões |
| Painel | Learning analytics do aluno e exportação do log |
| Tarefas | Lista de pendências e roteiro de 12 semanas |

O conteúdo dos níveis acima do inicial cobre os pontos centrais de cada nível e cresce por pacotes em `src/data_levels.js`. Ele não substitui um curso completo de cada nível.

## Do protótipo ao Kanmon

O esqueleto é o do Wikawise. As mudanças vêm de análises e estudos feitos com a família de ferramentas e da ampliação de escopo.

| Aspecto | No protótipo (Wikawise) | No Kanmon |
| --- | --- | --- |
| Arquitetura | Página estática única gerada de `src/` por `build.py` | Mantida |
| Motor de modelos | Elo/Rasch pilota; TRI 3PL, BKT, PFA e AFM como sombras | Mantido, sem alterar `models.js` |
| Log | Uma linha por resposta | Mantido, com seis campos a mais: `tl`, `rt`, `conf`, `src`, `sid`, `pos` |
| Tutor de IA | Chave do aluno; não dá nota nem altera o modelo | Mantido; recebe o modelo do aluno; questões geradas passam por um portão de forma |
| Escopo | Mandarim (HSK 3.0) | Japonês, mandarim, coreano e tagalo, cada um com a sua escada |
| Nivelamento | Não havia | Teste adaptativo de comprimento variável |
| Avanço entre unidades | 60% de domínio | 60% de domínio e evidência mínima por habilidade |
| Posição do item e acerto casual | O acerto casual entrava nos modelos; a posição não era registrada | A posição vai para o log; o painel mostra o efeito de posição e o acerto além do acaso |
| Learning analytics | Relatório de domínio, acerto e métricas dos modelos | Painel em quatro camadas, com ganho desde o resultado inicial |
| Dinâmicas de estudo | Prática livre por unidade | Sessão guiada, revisão dos próprios erros, confiança declarada |
| Teoria | Gramática e vocabulário | Gramática, folclore, regiões, religião e história |

## Quantas questões, e por quê

Nenhum número de questões é fixo.

**Nivelamento (teste adaptativo).** Modelo de TRI de 3 parâmetros, com discriminação 1,2, acerto casual do próprio item e dificuldade definida pelo nível do item numa escala comum. A habilidade é estimada por média a posteriori. Cada questão é escolhida pela informação de Fisher na habilidade atual (Lord, 1980), com sorteio entre as três melhores e balanceamento das habilidades cobertas (Kingsbury e Zara, 1989). O teste para quando o erro-padrão chega a 0,50, com mínimo de 10 e máximo de 24 questões (Weiss e Kingsbury, 1984). O nível de entrada é o primeiro em que a chance de acertar um item típico fica abaixo de 75%.

**Avanço em cada portão (evidência mínima).** O portão seguinte só é liberado com 60% de domínio e com 2 respostas por ponto de teoria (de 8 a 14), sendo ao menos 2 em cada habilidade que o portão trabalha. A decisão sai quando há evidência suficiente, como nos testes de domínio de comprimento variável (Wald, 1947; Reckase, 1983) e na aprendizagem para o domínio (Bloom, 1968; Corbett e Anderson, 1994). A tela mostra a estimativa de quantas questões faltam, calculada com o acerto do próprio aluno naquele portão.

Assim a quantidade depende do aluno, do portão e das habilidades trabalhadas.

**Limite.** As dificuldades dos itens e a discriminação são valores de projeto, ainda não calibrados com respostas reais. O erro-padrão vale sob esses valores; a calibração depende dos logs exportados.

## Princípios

### Rastreamento do conhecimento (KT)

- **Um piloto, quatro sombras.** Elo/Rasch com dificuldade de item pilota: calcula o domínio exibido, abre portões e escolhe a dificuldade da próxima questão. TRI 3PL, BKT, PFA e AFM rodam como sombras.
- **Previsão antes da resposta.** Todos os modelos gravam no log a probabilidade de acerto que previam antes de ver o resultado. As sombras nunca influenciam o que o aluno vê, então as previsões são fora da amostra em relação à política de sequenciamento.
- **Habilidade = portão; dimensão = tipo de competência** (escrita e sons, leitura, escuta, gramática, produção). As duas são rastreadas.
- **Parâmetros a priori.** Dificuldades e parâmetros são de projeto, não estimativas. A recomendação da família vale aqui: recalibrar na população real a partir dos logs exportados.
- **Acerto com pista** não atualiza os modelos e entra no log com peso 0,5.

### Tutor com LLM

- O tutor **lê** o modelo do aluno (nível, portões fracos, erros recentes) para calibrar a explicação.
- O tutor **nunca dá nota e nunca altera o modelo do aluno**. A correção vem sempre da chave das questões.
- Questões geradas pelo tutor passam por validação de formato (lacuna presente, quatro opções distintas), são marcadas na tela e entram no log com `counted = 0` e `src = "llm"`.
- Antes da resposta, o tutor só dá pistas socráticas; depois, explica o erro.
- Traga a sua própria chave: ela fica no `localStorage` (`kanmon-llm`) e vai direto do navegador ao provedor. Sem tutor, toda questão mantém a explicação autoral.

### Learning analytics

| Camada | Indicadores no painel |
| --- | --- |
| Descritiva | Questões, acerto, tempo mediano por questão, minutos e dias de estudo, últimos 14 dias |
| Diagnóstica | Acerto por dimensão, itens mais errados, confiança declarada contra acerto, efeito de posição na sentada, acerto além do acaso |
| Preditiva | Brier, log-loss, AUC e acurácia de cada modelo; calibração do piloto |
| Prescritiva | Até três recomendações do que estudar agora (cartões vencidos, portão parado, teoria a reler, portão em foco) |

O painel mostra também o **avanço desde o resultado inicial**: domínio estimado antes da primeira resposta em cada portão contra o domínio atual. O resultado inicial vem do nivelamento ou, no mandarim, de uma exportação do Wikawise importada em Ajustes.

### Dinâmicas de estudo

| Princípio | Como aparece |
| --- | --- |
| Prática de recuperação | Toda atividade é uma pergunta; a teoria é curta e leva à prática |
| Espaçamento | Cartões em caixas de Leitner; recomendação de retomar portões parados |
| Intercalação | A sessão guiada mistura o portão atual com portões já abertos |
| Dificuldade desejável | A próxima questão fica perto do domínio atual |
| Exemplo resolvido antes da prática | A sessão guiada abre com um ponto de teoria ainda não lido |
| Produção | Montar frases, falar no modo de papel, escrever à mão, conversar com o tutor |
| Metacognição | Confiança declarada antes da resposta, comparada com o acerto |
| Domínio antes de avançar | Portões e níveis só abrem com 60% |
| Retorno imediato e explicativo | Resposta, explicação autoral e variação do domínio a cada questão |

## Dados e privacidade

Não há servidor nem conta. Progresso e log ficam no `localStorage` (`kanmon-v2`). O aluno exporta o log em Painel. Coleta automática exigiria destino configurado, aprovação ética e consentimento.

Cada linha do log: `ts, item, skill, lv, dim, type, ok, counted, w, c, d, hint, keyed, free, prior, lang, tl, mode, before, after, preds, rt, conf, src, sid, pos`. É o formato do Wikawise com seis campos a mais: `tl` (idioma estudado), `rt` (tempo de resposta em ms), `conf` (confiança de 1 a 3), `src` (`bank`, `llm`), `sid` (sentada; uma pausa de mais de 30 minutos abre outra) e `pos` (ordem da questão na sentada).

## Estrutura

```
index.html              arquivo único gerado (é o que o GitHub Pages serve)
build.py                junta src/ em index.html
tests.js                testes sem navegador (node tests.js)
src/data.js             nível inicial: decks, portões, questões, diálogos, roteiro
src/data_levels.js      escadas de níveis e portões dos níveis seguintes
src/data_bank2.js       pacote 2 do banco de questões
src/data_fil.js         tagalo: Baybayin, 8 portões (CEFR A1 a C1), diálogos e 15 notas de cultura
src/data_culture.js     notas de língua e sociedade e as que ligam os idiomas
src/data_culture2.js    folclore, regiões, religião e história de cada país
src/strokes.js          ordem dos traços do japonês (KanjiVG)
src/models.js           Elo, TRI 3PL, BKT, PFA, AFM (igual ao da família)
src/game.js             pontos e postos
src/engine.js           itens, seleção adaptativa, evidência mínima, teste adaptativo de nivelamento, sessão guiada (sem DOM)
src/la.js               learning analytics (sem DOM)
src/llm.js              acesso aos provedores com a chave do aluno (igual ao da família)
src/tutor.js            prompts condicionados pelo modelo do aluno e validação das questões geradas
src/app_core.js         estado, registro de respostas, fluxos
src/app_ui.js           telas e eventos
src/style.css
```

### Atualizar

```powershell
python build.py
node tests.js
```

### Publicar

Ative o GitHub Pages na branch `main`, pasta raiz. O `index.html` gerado é a página.

## Limites conhecidos

- O conteúdo foi escrito com apoio de IA e ainda não passou por revisão de falantes nativos nem por auditoria cruzada de modelos. Trate-o como rascunho a auditar, como foi feito no Wikawise.
- Os níveis acima do inicial têm um portão cada, com os pontos centrais e de 8 a 10 questões. O banco ainda é pequeno para um teste adaptativo: no nivelamento, cerca de metade das questões tende a ser de montar frases.
- As notas de cultura, religião e história são resumos de divulgação; números de censo e datas devem ser conferidos antes de uso em material formal.
- A animação da ordem dos traços existe só para o japonês.
- O áudio usa a voz do sistema; sem voz no idioma, os itens de escuta ficam ocultos.
- Não há reconhecimento de fala nesta versão.
- As estimativas de vocabulário e kanji do JLPT não são oficiais.

## Fontes e direitos

- Especificações do HSK 3.0: programa do exame publicado em novembro de 2025 (300, 500, 1.000, 2.000, 3.600 e 5.400 palavras acumuladas; 11.000 na faixa 7 a 9).
- Ordem dos traços: [KanjiVG](https://github.com/KanjiVG/kanjivg), de Ulrich Apel, CC BY-SA 3.0.
- A ordem das lições do japonês inicial acompanha o Minna no Nihongo, e a do mandarim acompanha o Novo Curso HSK; os textos e exercícios são autorais e nenhum trecho dos livros é reproduzido.

## Tagalo

O quarto idioma entrou no mesmo molde dos outros três: 8 portões de A1 a C1, 34 pontos de gramática, 68 questões autorais, baralhos de Baybayin e de primeiras palavras, 3 diálogos e 15 notas (língua, folclore, regiões, religião, história). O filipino não tem exame internacional de proficiência, por isso a escada segue o Quadro Europeu Comum.

O tagalo é uma língua austronésia e não usa caracteres chineses; o que o liga aos outros três é a história. Os laços com a China (comércio de Fujian, empréstimos do hokkien, Binondo, galeões de Manila) e com o Japão (Dilao, ocupação de 1942 a 1945) são antigos. Com a Coreia, são do século XX em diante (Guerra da Coreia, intercâmbio recente).

O conteúdo foi escrito sem revisão de falante nativo.

## Auditoria de dezembro de 2026: alfabetização e volume de exercícios

Problemas encontrados: não havia módulo de alfabetização (kana, hangul e caracteres apareciam só misturados aos exercícios do primeiro nível, e o mandarim não tinha pinyin nem tons); os portões acima do nível inicial tinham 8 ou 9 exercícios cada; a tela inicial não dizia por onde começar.

O que mudou:

- **Alfabeto** (`src/alpha.js`, `src/app_alpha.js`): 70 lições antes dos portões. Japonês: hiragana e katakana por linha, sons sonoros (dakuten e handakuten), sons combinados (yōon) e os primeiros kanji. Mandarim: tons, iniciais e finais do pinyin e os primeiros caracteres. Coreano: letras e montagem de sílabas, com e sem consoante final. Tagalo: convenções do alfabeto latino, Baybayin e kudlit. Cada lição apresenta de 3 a 12 sinais com som e pratica em três etapas: reconhecer, lembrar, produzir. Conclui com 80% de acerto.
- **Geradores de exercícios** (`src/engine.js`): cinco tipos novos, criados a partir de conteúdo já revisado (exemplos da teoria, baralhos e diálogos), com distratores do mesmo portão e dos vizinhos: sentido da frase, como se diz, forma escrita a partir da leitura ou do sentido, digitação da leitura e resposta em diálogo.
- **Volume**: de cerca de 780 para 1.991 exercícios nos portões, mais 1.535 questões de alfabetização. O mínimo por portão passou de 8 para 19.
- **Comece aqui**: a tela inicial mostra três passos em ordem (alfabetização, nivelamento, sessão guiada).

O que continua limitado: os níveis acima do inicial têm um portão cada (de 19 a 29 exercícios), o que não cobre um nível inteiro de JLPT, HSK ou TOPIK; o banco autoral tem 296 questões; não há reconhecimento de fala nem correção automática da escrita à mão; o conteúdo não foi revisado por falantes nativos.

### Segunda rodada: profundidade, traçado, fala e revisão

- **Mais um portão por nível avançado** (`src/data_depth.js`): 18 portões novos, um para cada nível acima do inicial (N4 a N1, HSK 3 a 7-9, TOPIK 2 a 6, A2 a C1), com estruturas que o primeiro portão do nível não cobria. São 45 portões no total, 458 questões autorais e 2.459 exercícios, além das 1.535 questões de alfabetização.
- **Conferência do traçado** (tela Escrita): compara a forma desenhada com a forma do sinal numa grade de 64 x 64 e, no japonês, a quantidade de traços. Calibrada com os traços do KanjiVG. Vê se a forma está completa e no lugar; não confere a ordem dos traços nem separa sinais parecidos.
- **Fala** (tela Diálogos): onde o navegador tem reconhecimento de voz, o botão Falar mostra o que foi entendido e a semelhança com a frase. É autoavaliação e não entra no modelo do aluno. Não foi testada em aparelho real.

### Terceira rodada: vocabulário por nível e questionário de revisão

- **Vocabulário em todos os níveis** (`src/data_vocab.js`): 16 palavras por nível acima do inicial (304 palavras novas), com leitura e sentido. Entram nos portões do nível como exercícios de leitura, de escolha da palavra e de escuta, e nos cartões de revisão espaçada quando o nível abre.
- **Tagalo no roteiro de 12 semanas.**
- **Totais**: 45 portões, 458 questões autorais e 3.371 exercícios nos portões, mais 1.535 questões de alfabetização.

## Avaliação por especialistas

O conteúdo foi escrito sem revisão de falantes nativos. A avaliação é feita fora da ferramenta, por um formulário do Google Forms.

`tools/criar_google_forms.gs` cria o formulário: abra script.google.com, cole o arquivo, escolha `criarFormulario` e execute uma vez. O registro de execução mostra o endereço para responder e o endereço para ver as respostas, que ficam na conta de quem criou.

O formulário pede a identificação do especialista (língua materna, formação, idioma e níveis examinados) e traz 29 afirmações em seis partes (correção linguística, exercícios, alfabetização e escrita, níveis e progressão, cultura, ensino e uso), numa escala de 1 a 5 com a opção "não avaliei". Cada parte tem um campo de comentário; o fim traz quatro perguntas abertas, uma delas para o que não foi perguntado, e uma nota geral de 0 a 10. Cada pergunta aparece em português e em inglês.

As perguntas ficam em `tools/build_form.py`, que gera o script.

Para quem quiser conferir frase por frase, `node tools/review.js` gera uma planilha por idioma em `review/`, e `node tools/apply_review.js arquivo.csv` lista as correções pedidas.

## Pacotes de idioma

O motor não conhece mais uma lista fixa de idiomas: cada idioma é um pacote (`src/pack_<código>.js`) que declara nome, escada de níveis, lições de alfabetização, baralhos, portões, diálogos e notas culturais. O catálogo (botão Idiomas, na barra) agrupa os pacotes por família, e o aluno escolhe quais ficam na barra do topo.

| Grupo | Idiomas | Estado |
|---|---|---|
| Leste e Sudeste Asiático | japonês, mandarim, coreano, tagalo | 45 portões, conteúdo mais profundo |
| Indo-europeias: germânicas | inglês, alemão | 7 portões cada, A1 a C1 |
| Indo-europeias: românicas | espanhol, francês | 7 portões cada, A1 a C1 |
| Indo-europeias: a fazer | russo, hindi, urdu, marati, bengali, punjabi; português depende de interface em outra língua | |

Os quatro pacotes indo-europeus têm, cada um, 2 lições de pronúncia, 72 palavras, 58 a 61 questões autorais, 2 diálogos e 6 notas culturais, o que rende cerca de 440 exercícios por idioma com os geradores. Nas línguas de escrita latina há um exercício a mais: escrever a palavra a partir do sentido.

Totais com os oito idiomas: 73 portões, 694 questões autorais e 5.139 exercícios nos portões.

Para acrescentar um idioma: copie um pacote, troque o conteúdo, inclua o arquivo na lista `order` de `build.py` (e nas listas de `tests.js` e `tools/review.js`) e defina a cor `--<código>` em `src/style.css`.

## Indo-europeias: russo e línguas indo-áricas

Seis pacotes entraram depois dos quatro primeiros: russo (cirílico, A1 a C1), hindi (devanágari, A1 a C1), urdu (escrita da direita para a esquerda), bengali, marati e punjabi em gurmukhi (os quatro últimos de A1 a B1). Cada um traz lições da escrita, vocabulário por nível, diálogo e notas de língua, regiões, folclore, religião e história. O conteúdo foi escrito sem falante nativo e precisa de revisão antes de ser divulgado a alunos.

## Auditoria por outros modelos

Antes da revisão por especialistas, o conteúdo pode passar por outros modelos de linguagem (Gemini, GPT, DeepSeek, Qwen):

1. `node tools/auditoria_llm.js` gera um arquivo por idioma em `auditoria/`, com as instruções e as linhas da planilha de revisão.
2. Envie um arquivo por conversa, nunca vários de uma vez, e salve a resposta em `auditoria/respostas/<idioma>-<modelo>.csv` (por exemplo, `hi-gemini.csv`). Idiomas longos saem em partes; salve como `ja-gemini-1.csv`, `ja-gemini-2.csv` e assim por diante.
3. `node tools/juntar_auditoria.js hi` grava `review/kanmon-revisao-hi-auditada.csv`, com as linhas apontadas no topo, ordenadas pelo número de modelos que concordam.

Para modelos que não aceitam vários anexos, `node tools/auditoria_unico.js` gera `auditoria/kanmon-auditoria-completo.md`, com todos os idiomas em seções; peça uma seção por mensagem ("Audite a seção bn").

A auditoria por modelo é triagem: indica ao especialista por onde começar e não altera o conteúdo.

## Aplicativo instalável (PWA)

O site funciona como aplicativo: `manifest.webmanifest`, os ícones em `icons/` e o service worker `sw.js` (gerado por `build.py`, com uma versão a cada build) guardam a ferramenta no aparelho, que passa a abrir pelo ícone, em tela cheia e sem internet. No Android e no computador, o navegador oferece a instalação, e há um botão em Mais > Ajustes; no iPhone, é pelo menu Compartilhar do Safari, em Adicionar à Tela de Início. Sem conexão, o tutor de IA não funciona e o áudio depende das vozes instaladas no aparelho.

## Compartilhamento do progresso

O progresso fica no aparelho. O envio ao autor é opcional, vem desligado e só existe quando `collect`, em `src/config.js`, tem o endereço do coletor.

- **O que vai**: as linhas do registro de respostas (item, acerto, tempo, dica, confiança, previsões dos modelos), o nivelamento, o avanço na alfabetização e a versão, com um identificador aleatório que o aluno pode trocar.
- **O que não vai**: nome, e-mail, chave do tutor, conversas com o tutor e tarefas escritas pelo aluno.
- **Quando**: depois do aceite, a cada 15 respostas e quando a conexão volta. O que não foi enviado espera no aparelho.
- **Coletor**: `tools/coletor_de_progresso.gs` é um aplicativo da web do Apps Script que grava tudo numa planilha da conta de quem o instala. As instruções estão no início do arquivo.

O navegador não consegue ler a resposta do coletor, então a ferramenta dá o envio por feito quando a rede aceita o pedido; a conferência é na planilha.

Se os dados forem usados em pesquisa com publicação, o aceite dentro da ferramenta não substitui a aprovação de um comitê de ética nem o termo de consentimento exigido por ele.

## Menu

O menu tem cinco grupos (Início, Aprender, Treinar, Acompanhar, Mais), e o segundo nível mostra as telas do grupo com o nome adaptado ao idioma em estudo: Kana e kanji, Pinyin e caracteres, Hangul, Alfabeto e Baybayin; Trilha do JLPT, do HSK, do TOPIK. A tela Início mostra o idioma escolhido em destaque. Em Treinar > Exercícios e cartões, o aluno escolhe o nível e o portão; um portão ainda fechado na Trilha pode ser treinado, sem alterar a ordem de abertura.
