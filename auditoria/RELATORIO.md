# Kanmon: relatório de auditoria

Gerado em 2027-01-02 por `node tools/auditar.js`. Versão 3f6dffa879, commit 5b63528.

## Resumo

- Idiomas: 20
- Portões: 145; perguntas escritas: 1229; exercícios: 8569
- Linhas de revisão: 4990
- Testes: 433 aprovados, nenhum falho
- Auditoria automática: 0 erros e 0 avisos
- Auditoria por modelos: 12 idiomas com resposta, 170 linhas apontadas, 9 por dois ou mais modelos
- Revisão humana: 0 idiomas com planilha devolvida, 0 linhas revistas (0 aprovadas, 0 com correção)
- Correções registradas: 309
- Apontamentos dos modelos: 184; pendentes de decisão: 0; à espera do especialista: 13

## Estado por idioma

| Idioma | Níveis | Portões | Exercícios | Linhas | Erros | Avisos | Modelos | Apontadas | Humanas | Etapa |
|---|---|---|---|---|---|---|---|---|---|---|
| Japonês | JLPT N5 até N1 | 13 | 939 | 529 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Mandarim | HSK 1 até 7 a 9 | 14 | 774 | 542 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Coreano | TOPIK 1 até 6 | 14 | 674 | 489 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Tagalo | CEFR A1 até C1 | 12 | 584 | 408 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Inglês | CEFR A1 até C1 | 7 | 377 | 223 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Espanhol | CEFR A1 até C1 | 7 | 370 | 218 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Francês | CEFR A1 até C1 | 7 | 364 | 215 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Alemão | CEFR A1 até C1 | 7 | 369 | 218 | 0 | 0 | nenhum | 0 | 0 | só auditoria automática |
| Russo | CEFR A1 até C1 | 7 | 443 | 235 | 0 | 0 | gemini | 7 | 0 | auditado por modelos |
| Hindi | CEFR A1 até C1 | 7 | 473 | 247 | 0 | 0 | gemini | 7 | 0 | auditado por modelos |
| Urdu | CEFR A1 até B1 | 5 | 328 | 167 | 0 | 0 | gemini | 6 | 0 | auditado por modelos |
| Bengali | CEFR A1 até B1 | 5 | 336 | 166 | 0 | 0 | chatgpt, deepseek, gemini, grok, qwen | 14 | 0 | auditado por modelos |
| Marati | CEFR A1 até B1 | 5 | 387 | 178 | 0 | 0 | deepseek, gemini | 7 | 0 | auditado por modelos |
| Punjabi | CEFR A1 até B1 | 5 | 361 | 172 | 0 | 0 | deepseek, gemini | 6 | 0 | auditado por modelos |
| Turco | CEFR A1 até B1 | 5 | 243 | 152 | 0 | 0 | gemini | 6 | 0 | auditado por modelos |
| Indonésio | CEFR A1 até B1 | 5 | 254 | 159 | 0 | 0 | gemini | 6 | 0 | auditado por modelos |
| Vietnamita | CEFR A1 até B1 | 5 | 251 | 157 | 0 | 0 | gemini | 5 | 0 | auditado por modelos |
| Árabe | CEFR A1 até B1 | 5 | 327 | 170 | 0 | 0 | chatgpt, deepseek, gemini | 31 | 0 | auditado por modelos |
| Tâmil | CEFR A1 até B1 | 5 | 334 | 168 | 0 | 0 | chatgpt, deepseek, gemini | 56 | 0 | auditado por modelos |
| Télugo | CEFR A1 até B1 | 5 | 381 | 177 | 0 | 0 | deepseek, gemini | 19 | 0 | auditado por modelos |

## Apontamentos dos modelos e decisões

Cada apontamento recebe uma decisão em `triagem/decisoes.csv` (`node tools/decidir.js`). Os pendentes estão em `triagem/pendentes.csv`.

| Idioma | Apontamentos | Aplicados | Sem mudança | Rejeitados | Para o especialista | Pendentes |
|---|---|---|---|---|---|---|
| Russo | 7 | 5 | 2 | 0 | 0 | 0 |
| Hindi | 7 | 3 | 4 | 0 | 0 | 0 |
| Urdu | 6 | 3 | 2 | 1 | 0 | 0 |
| Bengali | 21 | 6 | 7 | 3 | 5 | 0 |
| Marati | 7 | 4 | 2 | 0 | 1 | 0 |
| Punjabi | 6 | 2 | 2 | 0 | 2 | 0 |
| Turco | 6 | 4 | 2 | 0 | 0 | 0 |
| Indonésio | 6 | 5 | 1 | 0 | 0 | 0 |
| Vietnamita | 5 | 5 | 0 | 0 | 0 | 0 |
| Árabe | 34 | 30 | 2 | 2 | 0 | 0 |
| Tâmil | 57 | 50 | 3 | 1 | 3 | 0 |
| Télugo | 22 | 19 | 0 | 1 | 2 | 0 |

## Cobertura das execuções automáticas

Nenhuma execução automática ainda. Veja `auditoria/README.md`.

Um modelo que aponta mais de um quarto das linhas de um idioma fica fora da triagem: nessa proporção, o que ele devolve é ruído, não auditoria. O resultado continua guardado em `llm/execucoes/`.

As respostas coladas à mão de conversas com modelos não têm controle de versão: valem para o conteúdo da data em que foram dadas.

## Erros da auditoria automática

Nenhum.

Os avisos estão em `automatica/problemas.csv`.

## Histórico

| Data | Versão | Idiomas | Portões | Exercícios | Testes | Erros | Avisos | Linhas por modelos | Linhas humanas | Correções |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-30 | 25a903864b | 20 | 145 | 8573 | 431 | 0 | 0 | 28 | 0 | 26 |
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
