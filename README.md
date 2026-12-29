# Kanmon

Estudo diário de **japonês, mandarim e coreano**, do básico ao avançado, em uma única página estática. Cada idioma segue a régua da própria língua (JLPT, HSK 3.0 e TOPIK), e o estudo se apoia em três camadas: **rastreamento do conhecimento (KT)**, **tutor com modelo de linguagem (LLM)** e **learning analytics (LA)**.

Faz parte da família DevWise, IAWise, ENEMWise, Wikawise e ThaiWise: mesmo motor de modelos, mesmo formato de log, mesma regra de privacidade.

O nome vem do estreito de Kanmon (關門), diante de Shimonoseki, onde foi assinado o tratado de 1895 entre China e Japão sobre a Coreia. A palavra existe nos três idiomas e significa portão: guānmén, かんもん, 관문.

## O que tem dentro

| Parte | Conteúdo |
| --- | --- |
| Escadas de níveis | Japonês N5 a N1; mandarim HSK 1 a 6 e faixa 7 a 9; coreano TOPIK 1 a 6. Cada nível traz a exigência oficial e o que se espera conseguir fazer |
| Portões | 27 portões (9 por idioma). O seguinte abre com 60% de domínio no anterior; o nível seguinte abre quando 60% dos portões do nível chegam a 60% |
| Nivelamento | Até 3 questões por nível; sobe enquanto houver 2 acertos. Define a entrada e serve de resultado inicial no painel |
| Arsenal teórico | 124 pontos de gramática com exemplos e áudio; 18 notas de cultura e história (6 por idioma) e 7 notas que ligam os três |
| Prática | 159 questões autorais (lacunas e frases para montar) e 410 itens gerados dos decks: leitura da escrita, significado e escuta |
| Cartões | Repetição espaçada em caixas de Leitner (1, 3, 7, 14 e 30 dias) |
| Diálogos | 3 por idioma, com áudio e modo de papel |
| Escrita | Quadro para traçar sobre o modelo; ordem dos traços animada no japonês |
| Tutor de IA | Dúvidas, pistas, explicação do erro, conversa por cena, correção de frases e geração de questões |
| Painel | Learning analytics do aluno e exportação do log |
| Tarefas | Lista de pendências e roteiro de 12 semanas |

O conteúdo dos níveis acima do inicial cobre os pontos centrais de cada nível e cresce por pacotes em `src/data_levels.js`. Ele não substitui um curso completo de cada nível.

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
| Diagnóstica | Acerto por dimensão, itens mais errados, confiança declarada contra acerto |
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

Cada linha do log: `ts, item, skill, lv, dim, type, ok, counted, w, c, d, hint, keyed, free, prior, lang, tl, mode, before, after, preds, rt, conf, src`. É o formato do Wikawise com quatro campos a mais: `tl` (idioma estudado), `rt` (tempo de resposta em ms), `conf` (confiança de 1 a 3) e `src` (`bank`, `llm`).

## Estrutura

```
index.html              arquivo único gerado (é o que o GitHub Pages serve)
build.py                junta src/ em index.html
tests.js                testes sem navegador (node tests.js)
src/data.js             nível inicial: decks, portões, questões, diálogos, roteiro
src/data_levels.js      escadas de níveis e portões dos níveis seguintes
src/data_culture.js     notas de cultura e história
src/strokes.js          ordem dos traços do japonês (KanjiVG)
src/models.js           Elo, TRI 3PL, BKT, PFA, AFM (igual ao da família)
src/game.js             pontos e postos
src/engine.js           itens, seleção adaptativa, desbloqueio, nivelamento, sessão guiada (sem DOM)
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
- Os níveis acima do inicial têm um portão cada, com os pontos centrais e quatro ou cinco questões-semente.
- A animação da ordem dos traços existe só para o japonês.
- O áudio usa a voz do sistema; sem voz no idioma, os itens de escuta ficam ocultos.
- Não há reconhecimento de fala nesta versão.
- As estimativas de vocabulário e kanji do JLPT não são oficiais.

## Fontes e direitos

- Especificações do HSK 3.0: programa do exame publicado em novembro de 2025 (300, 500, 1.000, 2.000, 3.600 e 5.400 palavras acumuladas; 11.000 na faixa 7 a 9).
- Ordem dos traços: [KanjiVG](https://github.com/KanjiVG/kanjivg), de Ulrich Apel, CC BY-SA 3.0.
- A ordem das lições do japonês inicial acompanha o Minna no Nihongo, e a do mandarim acompanha o Novo Curso HSK; os textos e exercícios são autorais e nenhum trecho dos livros é reproduzido.
