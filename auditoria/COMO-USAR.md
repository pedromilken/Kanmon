# Como usar os arquivos de auditoria do Kanmon

Cada arquivo `kanmon-auditoria-<idioma>.md` já traz as instruções completas e as linhas a conferir. Vale para qualquer modelo: Gemini, DeepSeek, Qwen, ChatGPT.

## Passo a passo (igual em todos os modelos)

1. Abra uma conversa nova. Uma conversa por arquivo.
2. Anexe um único arquivo `.md`. Se o modelo não aceitar o anexo, abra o arquivo num editor de texto, copie tudo e cole na caixa de mensagem.
3. Envie esta mensagem junto:

```
Siga as instruções do arquivo anexo e audite todas as linhas da planilha que está dentro dele. Responda só com o bloco CSV pedido, sem texto antes ou depois. Não pare antes da linha RESUMO.
```

4. Copie a resposta e salve como `<idioma>-<modelo>.csv`. Exemplos: `bn-gemini.csv`, `bn-deepseek.csv`. Nos idiomas em partes: `ja-deepseek-1.csv`, `ja-deepseek-2.csv`, `ja-deepseek-3.csv`.

## Como saber se a resposta presta

- A última linha traz o número de linhas do arquivo e o último id lido, por exemplo `166 linhas lidas, 9 apontadas, último id lido: ...`.
- Os apontamentos falam da língua: uma grafia, uma tradução, uma transcrição, uma opção que também serviria.
- Se o número de linhas lidas for menor que o do arquivo, envie:

```
Você leu só parte da planilha. Continue a partir da linha seguinte à última que conferiu, no mesmo formato.
```

- Se vier sem nenhum apontamento, envie:

```
Releia com mais rigor as transcrições em letras latinas e as opções erradas das perguntas: alguma delas também serviria como resposta?
```

## Ordem sugerida

Do maior risco para o menor: bn, mr, pa, ur, hi, ru, fil, ko, ja, zh, de, fr, es, en.

## Arquivos

| Idioma | Arquivos | Linhas |
|---|---|---|
| Bengali | kanmon-auditoria-bn.md | 166 |
| Marati | kanmon-auditoria-mr.md | 178 |
| Punjabi | kanmon-auditoria-pa.md | 172 |
| Urdu | kanmon-auditoria-ur.md | 167 |
| Hindi | kanmon-auditoria-hi.md | 247 |
| Russo | kanmon-auditoria-ru.md | 235 |
| Tagalo | kanmon-auditoria-fil-1.md, -2 | 408 |
| Coreano | kanmon-auditoria-ko-1.md, -2 | 489 |
| Japonês | kanmon-auditoria-ja-1.md, -2, -3 | 529 |
| Mandarim | kanmon-auditoria-zh-1.md, -2, -3 | 542 |
| Alemão | kanmon-auditoria-de.md | 218 |
| Francês | kanmon-auditoria-fr.md | 215 |
| Espanhol | kanmon-auditoria-es.md | 218 |
| Inglês | kanmon-auditoria-en.md | 223 |
