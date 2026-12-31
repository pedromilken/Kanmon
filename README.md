# Kanmon

Estudo diário de **vinte idiomas de seis famílias**, do básico ao avançado, em uma única página estática que também funciona como aplicativo instalável. Cada idioma segue a régua da própria língua (JLPT, HSK 3.0, TOPIK ou CEFR), e o estudo se apoia em três camadas: **rastreamento do conhecimento (KT)**, **tutor com modelo de linguagem (LLM)** e **learning analytics (LA)**.

Página: https://pedromilken.github.io/Kanmon/

Faz parte da família DevWise, IAWise, ENEMWise, Wikawise e ThaiWise: mesmo motor de modelos, mesmo formato de log, mesma regra de privacidade.

O nome vem do estreito de Kanmon (關門), diante de Shimonoseki, onde foi assinado o tratado de 1895 entre China e Japão sobre a Coreia. A palavra existe em chinês, japonês e coreano e significa portão: guānmén, かんもん, 관문.

## Idiomas

| Grupo | Idiomas | Níveis |
|---|---|---|
| Leste e Sudeste Asiático | japonês, mandarim, coreano, tagalo | JLPT N5 a N1; HSK 1 a 7-9; TOPIK 1 a 6; CEFR A1 a C1 |
| | indonésio, vietnamita | CEFR A1 a B1 |
| Indo-europeias | inglês, espanhol, francês, alemão, russo, hindi | CEFR A1 a C1 |
| | urdu, bengali, marati, punjabi | CEFR A1 a B1 |
| Outras famílias | turco, árabe padrão, tâmil, télugo | CEFR A1 a B1 |

## O que tem dentro

| Parte | Conteúdo |
|---|---|
| Alfabetização | 146 lições de escrita e pronúncia, antes dos portões |
| Portões | 145 portões; o seguinte abre com 60% de domínio e evidência mínima no anterior |
| Teoria | 521 pontos de gramática com exemplos e áudio; 152 notas de língua, folclore, regiões, religião e história |
| Prática | 1.229 questões autorais e 8.571 exercícios gerados dos exemplos, baralhos e diálogos |
| Vocabulário | 1.312 palavras em cartões de repetição espaçada (caixas de Leitner) |
| Diálogos | 34, com áudio e modo de papel |
| Nivelamento | Teste adaptativo de 10 a 24 questões |
| Escrita | Quadro para traçar sobre o modelo; ordem dos traços animada no japonês |
| Tutor de IA | Dúvidas, pistas, explicação do erro, conversa por cena e correção de frases, com a chave do próprio aluno |
| Painel | Learning analytics do aluno e exportação do log |

Os números saem de `auditoria/evolucao/por-idioma.csv`, refeito a cada auditoria.

## Estado do conteúdo

O conteúdo foi escrito com apoio de IA. **Nenhum idioma passou por revisão de falante nativo.** Doze idiomas já passaram por auditoria de outros modelos de linguagem, com as correções registradas; os outros oito têm só a checagem automática. O estado de cada um está em `auditoria/RELATORIO.md`.

Outros limites:

- Os doze pacotes mais novos vão só até B1 (russo e hindi, até C1) e têm de 5 a 7 portões cada.
- As dificuldades dos itens são valores de projeto, ainda não calibrados com respostas reais.
- As notas de cultura, religião e história são resumos de divulgação.
- O áudio usa a voz do sistema; sem voz no idioma, os itens de escuta ficam ocultos.
- A animação da ordem dos traços existe só para o japonês.

## Organização do repositório

```
index.html, sw.js, manifest.webmanifest, icons/   a página publicada (gerada; não edite à mão)
src/                                              o código e o conteúdo, de onde a página é gerada
build.py                                          junta src/ em index.html
tests.js                                          testes sem navegador
tools/                                            ferramentas de auditoria, do formulário e da coleta de progresso
auditoria/                                        tudo o que confere e registra a qualidade do conteúdo
docs/                                             princípios, operação e histórico
.github/workflows/                                auditoria por modelos pelo GitHub Actions
```

Em `src/`:

| Arquivos | O que são |
|---|---|
| `pack_<código>.js` | um idioma por arquivo (os dezesseis mais novos) |
| `data*.js` | japonês, mandarim, coreano e tagalo: níveis, portões, vocabulário e cultura |
| `alpha.js`, `strokes.js` | alfabetização e ordem dos traços |
| `models.js`, `engine.js`, `la.js`, `game.js` | modelos de KT, seleção de itens, learning analytics e pontuação (sem tela) |
| `llm.js`, `tutor.js` | tutor de IA |
| `app_*.js`, `style.css` | telas |
| `review.js`, `config.js` | linhas de revisão para auditoria; configuração |

Em `tools/`:

| Arquivo | O que faz |
|---|---|
| `auditar.js` | ciclo completo de auditoria e relatório |
| `auditar_llm.js` | chama os modelos de linguagem configurados |
| `decidir.js` | registra a decisão sobre cada apontamento |
| `chaves.js` | guarda as chaves de API fora da pasta e confere se nenhuma ficou dentro |
| `gerar_planilhas.js`, `aplicar_revisao.js` | planilhas para especialistas e leitura das devolvidas |
| `gerar_prompts.js`, `gerar_prompt_unico.js`, `separar_resposta.js`, `juntar_respostas.js` | caminho manual: material para colar numa conversa com um modelo e leitura da resposta |
| `lib_auditoria.js` | funções comuns |
| `formulario/` | formulário de avaliação por especialistas (Google Forms) |
| `progresso/` | coletor do progresso compartilhado pelos alunos (Apps Script) |

## Desenvolver

```powershell
python build.py
node tests.js
```

Para publicar, o GitHub Pages serve a branch `main`, pasta raiz.

Para acrescentar um idioma: copie um pacote de `src/`, troque o conteúdo, inclua o arquivo na lista `order` de `build.py` e na lista de `tests.js`, e defina a cor `--<código>` em `src/style.css`.

## Auditar

```powershell
node tools/auditar_llm.js --verificar
node tools/auditar_llm.js
node tools/auditar.js
```

O guia completo está em `auditoria/README.md`, e o resultado, em `auditoria/RELATORIO.md`.

## Documentos

- `docs/principios.md`: KT, tutor, learning analytics, número de questões, dados e privacidade.
- `docs/operacao.md`: aplicativo instalável, compartilhamento do progresso, menu, avaliação por especialistas.
- `docs/historico.md`: as etapas da ferramenta, com os números de cada época.
- `auditoria/README.md`: o ciclo de auditoria.

## Fontes e direitos

- Especificações do HSK 3.0: programa do exame publicado em novembro de 2025 (300, 500, 1.000, 2.000, 3.600 e 5.400 palavras acumuladas; 11.000 na faixa 7 a 9).
- Ordem dos traços: [KanjiVG](https://github.com/KanjiVG/kanjivg), de Ulrich Apel, CC BY-SA 3.0.
- A ordem das lições do japonês inicial acompanha o Minna no Nihongo, e a do mandarim acompanha o Novo Curso HSK; os textos e exercícios são autorais e nenhum trecho dos livros é reproduzido.
