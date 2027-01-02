# Kanmon: relatório de auditoria

Gerado em 2027-01-02 por `node tools/auditar.js`. Versão bcc4e2e005, commit 43d7327.

## Resumo

- Idiomas: 20
- Portões: 145; perguntas escritas: 1229; exercícios: 8569
- Linhas de revisão: 4990
- Testes: 433 aprovados, nenhum falho
- Auditoria automática: 0 erros e 0 avisos
- Auditoria por modelos: 20 idiomas com resposta, 389 linhas apontadas, 49 por dois ou mais modelos
- Revisão humana: 0 idiomas com planilha devolvida, 0 linhas revistas (0 aprovadas, 0 com correção)
- Correções registradas: 311
- Apontamentos dos modelos: 445; pendentes de decisão: 0; à espera do especialista: 40

## Estado por idioma

| Idioma | Níveis | Portões | Exercícios | Linhas | Erros | Avisos | Modelos | Apontadas | Humanas | Etapa |
|---|---|---|---|---|---|---|---|---|---|---|
| Japonês | JLPT N5 até N1 | 13 | 939 | 529 | 0 | 0 | deepseek_api, gemini_lite_api | 6 | 0 | auditado por modelos |
| Mandarim | HSK 1 até 7 a 9 | 14 | 774 | 542 | 0 | 0 | deepseek_api, gemini_lite_api | 10 | 0 | auditado por modelos |
| Coreano | TOPIK 1 até 6 | 14 | 674 | 489 | 0 | 0 | deepseek_api, gemini_lite_api | 9 | 0 | auditado por modelos |
| Tagalo | CEFR A1 até C1 | 12 | 584 | 408 | 0 | 0 | deepseek_api, gemini_lite_api, openai_api | 56 | 0 | auditado por modelos |
| Inglês | CEFR A1 até C1 | 7 | 377 | 223 | 0 | 0 | deepseek_api, gemini_api, gemini_lite_api, openai_api | 18 | 0 | auditado por modelos |
| Espanhol | CEFR A1 até C1 | 7 | 370 | 218 | 0 | 0 | deepseek_api, gemini_api, gemini_lite_api, openai_api | 29 | 0 | auditado por modelos |
| Francês | CEFR A1 até C1 | 7 | 364 | 215 | 0 | 0 | deepseek_api, gemini_lite_api | 2 | 0 | auditado por modelos |
| Alemão | CEFR A1 até C1 | 7 | 369 | 218 | 0 | 0 | deepseek_api, gemini_api, gemini_lite_api, openai_api | 23 | 0 | auditado por modelos |
| Russo | CEFR A1 até C1 | 7 | 443 | 235 | 0 | 0 | gemini, deepseek_api, gemini_lite_api | 11 | 0 | auditado por modelos |
| Hindi | CEFR A1 até C1 | 7 | 473 | 247 | 0 | 0 | gemini, deepseek_api, gemini_lite_api | 10 | 0 | auditado por modelos |
| Urdu | CEFR A1 até B1 | 5 | 328 | 167 | 0 | 0 | gemini, deepseek_api, gemini_lite_api | 11 | 0 | auditado por modelos |
| Bengali | CEFR A1 até B1 | 5 | 336 | 166 | 0 | 0 | chatgpt, deepseek, gemini, grok, qwen, deepseek_api, gemini_api, gemini_lite_api, openai_api | 28 | 0 | auditado por modelos |
| Marati | CEFR A1 até B1 | 5 | 387 | 178 | 0 | 0 | deepseek, gemini, deepseek_api, gemini_lite_api | 13 | 0 | auditado por modelos |
| Punjabi | CEFR A1 até B1 | 5 | 361 | 172 | 0 | 0 | deepseek, gemini, deepseek_api, gemini_lite_api | 10 | 0 | auditado por modelos |
| Turco | CEFR A1 até B1 | 5 | 243 | 152 | 0 | 0 | gemini, deepseek_api, gemini_lite_api | 7 | 0 | auditado por modelos |
| Indonésio | CEFR A1 até B1 | 5 | 254 | 159 | 0 | 0 | gemini, deepseek_api, gemini_lite_api | 7 | 0 | auditado por modelos |
| Vietnamita | CEFR A1 até B1 | 5 | 251 | 157 | 0 | 0 | gemini, deepseek_api, gemini_lite_api | 7 | 0 | auditado por modelos |
| Árabe | CEFR A1 até B1 | 5 | 327 | 170 | 0 | 0 | chatgpt, deepseek, gemini, deepseek_api, gemini_api, gemini_lite_api, openai_api | 54 | 0 | auditado por modelos |
| Tâmil | CEFR A1 até B1 | 5 | 334 | 168 | 0 | 0 | chatgpt, deepseek, gemini, deepseek_api, gemini_lite_api | 59 | 0 | auditado por modelos |
| Télugo | CEFR A1 até B1 | 5 | 381 | 177 | 0 | 0 | deepseek, gemini, deepseek_api, gemini_lite_api | 19 | 0 | auditado por modelos |

## Apontamentos dos modelos e decisões

Cada apontamento recebe uma decisão em `triagem/decisoes.csv` (`node tools/decidir.js`). Os pendentes estão em `triagem/pendentes.csv`.

| Idioma | Apontamentos | Aplicados | Sem mudança | Rejeitados | Para o especialista | Pendentes |
|---|---|---|---|---|---|---|
| Japonês | 6 | 0 | 5 | 1 | 0 | 0 |
| Mandarim | 10 | 1 | 4 | 4 | 1 | 0 |
| Coreano | 9 | 3 | 2 | 4 | 0 | 0 |
| Tagalo | 64 | 5 | 26 | 26 | 7 | 0 |
| Inglês | 19 | 9 | 4 | 6 | 0 | 0 |
| Espanhol | 31 | 9 | 13 | 7 | 2 | 0 |
| Francês | 3 | 1 | 1 | 1 | 0 | 0 |
| Alemão | 28 | 8 | 10 | 10 | 0 | 0 |
| Russo | 12 | 8 | 4 | 0 | 0 | 0 |
| Hindi | 11 | 3 | 6 | 0 | 2 | 0 |
| Urdu | 12 | 4 | 5 | 3 | 0 | 0 |
| Bengali | 41 | 6 | 11 | 14 | 10 | 0 |
| Marati | 16 | 5 | 4 | 3 | 4 | 0 |
| Punjabi | 11 | 3 | 5 | 0 | 3 | 0 |
| Turco | 8 | 4 | 4 | 0 | 0 | 0 |
| Indonésio | 7 | 5 | 1 | 0 | 1 | 0 |
| Vietnamita | 8 | 5 | 0 | 1 | 2 | 0 |
| Árabe | 62 | 32 | 6 | 24 | 0 | 0 |
| Tâmil | 61 | 50 | 5 | 2 | 4 | 0 |
| Télugo | 26 | 20 | 0 | 2 | 4 | 0 |

## Cobertura das execuções automáticas

| Modelo | Nome no provedor | Idioma | Pedaços em dia | Apontamentos | Descartados por vazios | Linhas apontadas ao todo | Na triagem | Última execução |
|---|---|---|---|---|---|---|---|---|
| local | qwen3:8b | bn | 0 de 17 (refazer) | 0 | 0 | 0% | não: apontou demais | 2026-12-31 |
| gemini_api | gemini-3.8-flash | ar | 3 de 3 | 0 | 0 | 0% | sim | 2026-12-31 |
| gemini_api | gemini-3.8-flash | bn | 3 de 3 | 0 | 0 | 0% | sim | 2027-01-02 |
| gemini_api | gemini-3.8-flash | de | 3 de 4 (refazer) | 0 | 0 | 0% | sim | 2027-01-02 |
| gemini_api | gemini-3.8-flash | en | 3 de 4 (refazer) | 0 | 0 | 0% | sim | 2027-01-02 |
| gemini_api | gemini-3.8-flash | es | 4 de 4 | 1 | 0 | 0% | sim | 2027-01-02 |
| gemini_lite_api | gemini-3.5-flash-lite | ar | 5 de 5 | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | bn | 5 de 5 | 1 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | de | 3 de 6 (refazer) | 2 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | en | 3 de 6 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | es | 3 de 6 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | fil | 10 de 11 (refazer) | 6 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | fr | 4 de 6 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | hi | 7 de 7 | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | id | 3 de 4 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | ja | 14 de 14 | 1 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | ko | 11 de 13 (refazer) | 2 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | mr | 4 de 5 (refazer) | 1 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | pa | 4 de 5 (refazer) | 1 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | ru | 3 de 6 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | ta | 5 de 5 | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | te | 4 de 5 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | tr | 4 de 4 | 0 | 0 | 0% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | ur | 4 de 5 (refazer) | 1 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | vi | 2 de 4 (refazer) | 1 | 0 | 1% | sim | 2027-01-01 |
| gemini_lite_api | gemini-3.5-flash-lite | zh | 13 de 14 (refazer) | 2 | 0 | 0% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | ar | 5 de 5 | 1 | 0 | 1% | sim | 2026-12-31 |
| deepseek_api | deepseek-flash | bn | 5 de 5 | 0 | 0 | 0% | sim | 2026-12-31 |
| deepseek_api | deepseek-flash | de | 3 de 6 (refazer) | 1 | 0 | 0% | sim | 2026-12-31 |
| deepseek_api | deepseek-flash | en | 3 de 6 (refazer) | 1 | 0 | 0% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | es | 3 de 6 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | fil | 10 de 11 (refazer) | 9 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | fr | 4 de 6 (refazer) | 1 | 0 | 0% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | hi | 7 de 7 | 4 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | id | 3 de 4 (refazer) | 1 | 0 | 1% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | ja | 14 de 14 | 5 | 0 | 1% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | ko | 11 de 13 (refazer) | 3 | 0 | 1% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | mr | 4 de 5 (refazer) | 3 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | pa | 4 de 5 (refazer) | 3 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | ru | 3 de 6 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | ta | 5 de 5 | 4 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | te | 4 de 5 (refazer) | 3 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | tr | 4 de 4 | 2 | 0 | 1% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | ur | 4 de 5 (refazer) | 4 | 0 | 2% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | vi | 2 de 4 (refazer) | 0 | 0 | 0% | sim | 2027-01-01 |
| deepseek_api | deepseek-flash | zh | 13 de 14 (refazer) | 7 | 0 | 1% | sim | 2027-01-01 |
| openai_api | gpt-5.4 | ar | 4 de 6 (refazer) | 20 | 0 | 12% | sim | 2026-12-31 |
| openai_api | gpt-5.4 | bn | 5 de 6 (refazer) | 14 | 0 | 8% | sim | 2026-12-31 |
| openai_api | gpt-5.4 | de | 4 de 8 (refazer) | 5 | 1 | 3% | sim | 2026-12-31 |
| openai_api | gpt-5.4 | en | 2 de 8 (refazer) | 1 | 0 | 0% | sim | 2026-12-31 |
| openai_api | gpt-5.4 | es | 3 de 8 (refazer) | 7 | 0 | 3% | sim | 2026-12-31 |
| openai_api | gpt-5.4 | fil | 3 de 14 (refazer) | 10 | 0 | 2% | sim | 2026-12-31 |
| openai_api | gpt-5.4 | fr | 0 de 8 (refazer) | 0 | 0 | 0% | sim | 2026-12-31 |

Um modelo que aponta mais de um quarto das linhas de um idioma fica fora da triagem: nessa proporção, o que ele devolve é ruído, não auditoria. O resultado continua guardado em `llm/execucoes/`.

As respostas coladas à mão de conversas com modelos não têm controle de versão: valem para o conteúdo da data em que foram dadas.

## Erros da auditoria automática

Nenhum.

Os avisos estão em `automatica/problemas.csv`.

## Histórico

| Data | Versão | Idiomas | Portões | Exercícios | Testes | Erros | Avisos | Linhas por modelos | Linhas humanas | Correções |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-30 | 607f26dcbb | 20 | 145 | 8573 | 431 | 0 | 0 | 143 | 0 | 74 |
| 2026-12-30 | bee8b7ee61 | 20 | 145 | 8571 | 431 | 0 | 0 | 163 | 0 | 82 |
| 2026-12-30 | 67f540bd08 | 20 | 145 | 8571 | 431 | 0 | 0 | 165 | 0 | 83 |
| 2026-12-30 | bc4a0e7369 | 20 | 145 | 8571 | 431 | 0 | 0 | 165 | 0 | 84 |
| 2026-12-30 | 4f240e7ce0 | 20 | 145 | 8571 | 431 | 0 | 0 | 170 | 0 | 90 |
| 2026-12-31 | 4f240e7ce0 | 20 | 145 | 8571 | 431 | 0 | 0 | 170 | 0 | 90 |
| 2026-12-31 | c6104ab796 | 20 | 145 | 8571 | 431 | 0 | 0 | 170 | 0 | 90 |
| 2026-12-31 | 983e2b57ac | 20 | 145 | 8571 | 433 | 0 | 0 | 170 | 0 | 102 |
| 2026-12-31 | 4a06d68eb6 | 20 | 145 | 8569 | 433 | 0 | 0 | 170 | 0 | 252 |
| 2026-12-31 | 63a808eb25 | 20 | 145 | 8569 | 433 | 0 | 0 | 170 | 0 | 295 |
| 2027-01-02 | 3f6dffa879 | 20 | 145 | 8569 | 433 | 0 | 0 | 170 | 0 | 309 |
| 2027-01-02 | bcc4e2e005 | 20 | 145 | 8569 | 433 | 0 | 0 | 389 | 0 | 311 |
