/* Gera auditoria/llm/manual/prompts/kanmon-auditoria-completo.md: um único arquivo com as instruções e todos os idiomas, uma seção por idioma.
   Uso: node tools/gerar_prompt_unico.js
   Serve para modelos que não aceitam vários anexos. O modelo audita uma seção por vez, a pedido ("Audite a seção bn").
   Salve cada resposta como auditoria/llm/manual/respostas/<idioma>-<modelo>.csv e junte com tools/juntar_respostas.js. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const NAMES = { te: "télugo", ta: "tâmil", bn: "bengali", mr: "marati", pa: "punjabi (escrita gurmukhi)", ur: "urdu", ar: "árabe padrão moderno", vi: "vietnamita", tr: "turco", id: "indonésio", hi: "hindi", ru: "russo", de: "alemão", fr: "francês", es: "espanhol", en: "inglês", fil: "tagalo", ko: "coreano", ja: "japonês", zh: "mandarim" };
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ""; }, pick = arg("--idiomas") ? arg("--idiomas").split(",").filter(l => NAMES[l]) : null, outName = arg("--saida") || (pick ? "kanmon-auditoria-lote.md" : "kanmon-auditoria-completo.md");
const KEEP = 8, secs = (pick || Object.keys(NAMES)).map(l => { const lines = fs.readFileSync(path.join(root, "auditoria", "humana", "planilhas", `kanmon-revisao-${l}.csv`), "utf8").replace(/^\ufeff/, "").trim().split("\n");
  /* tira as seis colunas finais, sempre vazias */ const cut = s => { let n = 0, q = false; for (let i = 0; i < s.length; i++) { if (s[i] === '"') q = !q; else if (s[i] === "," && !q && ++n === KEEP) return s.slice(0, i); } return s; };
  return { l, n: lines.length - 1, csv: lines.map(cut).join("\n") }; });
const total = secs.reduce((a, s) => a + s.n, 0);
const out = `# Auditoria do conteúdo do Kanmon

Este arquivo traz o material de uma ferramenta de ensino de idiomas para falantes de português do Brasil. São ${secs.length} seções, uma por idioma, com ${total} linhas no total.

## Como trabalhar

${pick ? `**Audite todas as seções, uma de cada vez, na ordem em que aparecem.** Termine uma seção, escreva a linha RESUMO dela e só então passe à seguinte. Cada seção é um idioma diferente e pede a mesma atenção: não resuma, não pule e não reduza o rigor nas últimas. Se a resposta for ficar longa demais, pare ao fim de uma seção e avise qual foi a última concluída.` : `**Audite uma seção por vez, só a que for pedida na mensagem** (por exemplo: "Audite a seção bn"). Não audite o arquivo inteiro de uma vez e não misture seções. Se a mensagem não disser a seção, comece pela primeira (${secs[0].l}) e pare ao terminá-la.`}

Em cada seção, aja como professor nativo daquele idioma, com leitura fluente de português, e leia o texto de todas as linhas.

## Colunas

- \`id\`: identificador da linha. Copie-o sem alterar.
- \`nivel\` e \`portao\`: nível e lição a que a linha pertence.
- \`tipo\`: o que a linha é (frase de exemplo, pergunta de completar, pergunta de ordenar, palavra, sinal da escrita, fala de diálogo, nota cultural).
- \`texto_no_idioma\`: o texto a conferir. Em perguntas de completar, é a resposta dada como certa.
- \`leitura\`: transcrição em letras latinas, quando há.
- \`portugues\`: tradução ou enunciado em português. Em perguntas de completar, a lacuna aparece como （　）.
- \`contexto\`: informação de apoio. Em perguntas, lista as opções erradas depois de "erradas:".

## O que conferir em cada linha

1. O texto no idioma está correto: ortografia, sinais diacríticos, gramática, concordância e escolha de palavras.
2. Um falante nativo diria isso assim, no registro indicado.
3. A transcrição em letras latinas corresponde ao texto.
4. A tradução em português corresponde ao texto.
5. Em perguntas: a resposta dada como certa é de fato certa, e nenhuma das opções erradas também serve.
6. O conteúdo cabe no nível indicado.
7. Em notas culturais e históricas: datas, nomes e afirmações estão corretos.

## Regras

- Aponte só o que você consegue justificar. Se não tem certeza, use o veredito \`duvida\` e diga o que precisaria ser verificado.
- Não reescreva linhas corretas e não proponha mudanças só de gosto.
- Transcrição em letras latinas que não corresponde à pronúncia real, ou que foge do padrão usado nas outras linhas, é problema, não gosto: aponte.
- Explicação simplificada demais, que um aluno levaria como regra sem exceção, também é problema: aponte como \`duvida\`.
- Se você notou algo e ficou em dúvida entre apontar e calar, aponte como \`duvida\`. Quem decide é o revisor humano.
- Não invente linhas nem identificadores.
- Variedades regionais aceitas não são erro; se a forma é regional, diga de onde.
- Campo vazio não é problema; nunca aponte uma linha por ter campo vazio. A auditoria é de língua e de fatos, não de formato da planilha.

## Formato da resposta

Responda só com um bloco CSV, sem texto antes ou depois, com este cabeçalho:

\`\`\`
"idioma","id","veredito","correcao","tambem_serve","comentario"
\`\`\`

- \`idioma\`: o código da seção (por exemplo, \`ta\`). É obrigatório, porque os identificadores se repetem entre idiomas.

- Inclua apenas as linhas com problema.
- \`veredito\`: \`erro\` (está errado), \`duvida\` (pode estar errado, precisa de verificação) ou \`estilo\` (correto, mas pouco natural).
- \`correcao\`: o texto corrigido, no idioma. Vazio se não houver.
- \`tambem_serve\`: em perguntas, a opção errada que também seria aceita. Vazio se não houver.
- \`comentario\`: uma frase em português com o motivo.
- Ao fim de cada seção, escreva \`"X","RESUMO","","","","N linhas lidas, M apontadas, último id lido: Y"\`, com o código da seção em X. N deve ser o número de linhas indicado no título da seção.

## Seções

${secs.map(s => `- \`${s.l}\`: ${NAMES[s.l]}, ${s.n} linhas`).join("\n")}

${secs.map(s => `---\n\n## Seção ${s.l}: ${NAMES[s.l]} (${s.n} linhas)\n\n\`\`\`csv\n${s.csv}\n\`\`\`\n`).join("\n")}`;
fs.writeFileSync(path.join(root, "auditoria", "llm", "manual", "prompts", outName), out); console.log("auditoria/llm/manual/prompts/" + outName + ":", total, "linhas,", Math.round(Buffer.byteLength(out) / 1024), "KB,", [...out].length, "caracteres");
