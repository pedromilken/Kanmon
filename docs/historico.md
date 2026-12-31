# Kanmon: histórico

Registro das etapas da ferramenta, na ordem em que aconteceram. Os números de cada seção são os da época; os atuais estão no `README.md` e em `auditoria/RELATORIO.md`.

## Versão inicial: quatro idiomas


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

Para acrescentar um idioma: copie um pacote, troque o conteúdo, inclua o arquivo na lista `order` de `build.py` (e nas listas de `tests.js` e `tools/gerar_planilhas.js`) e defina a cor `--<código>` em `src/style.css`.

## Vinte idiomas

Além dos quatro idiomas iniciais e dos quatro primeiros indo-europeus, a ferramenta traz russo, hindi, urdu, bengali, marati, punjabi, turco, indonésio, vietnamita, árabe padrão, tâmil e télugo. Russo e hindi vão de A1 a C1; os demais, de A1 a B1. Cada pacote tem lições da escrita ou da pronúncia, vocabulário por nível, diálogo e notas de língua, regiões, folclore, religião e história. Urdu e árabe são exibidos da direita para a esquerda.

Esses doze pacotes foram escritos sem falante nativo e precisam de auditoria e revisão antes de serem divulgados a alunos.

## Limites registrados na versão inicial


- O conteúdo foi escrito com apoio de IA e ainda não passou por revisão de falantes nativos nem por auditoria cruzada de modelos. Trate-o como rascunho a auditar, como foi feito no Wikawise.
- Os níveis acima do inicial têm um portão cada, com os pontos centrais e de 8 a 10 questões. O banco ainda é pequeno para um teste adaptativo: no nivelamento, cerca de metade das questões tende a ser de montar frases.
- As notas de cultura, religião e história são resumos de divulgação; números de censo e datas devem ser conferidos antes de uso em material formal.
- A animação da ordem dos traços existe só para o japonês.
- O áudio usa a voz do sistema; sem voz no idioma, os itens de escuta ficam ocultos.
- Não há reconhecimento de fala nesta versão.
- As estimativas de vocabulário e kanji do JLPT não são oficiais.
