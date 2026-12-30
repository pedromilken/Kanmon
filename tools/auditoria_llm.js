/* Gera o material para auditoria por outros modelos de linguagem (Gemini, GPT, DeepSeek, Qwen etc.): um arquivo por idioma, em auditoria/.
   Uso: node tools/auditoria_llm.js            (todos os idiomas)
        node tools/auditoria_llm.js hi ur      (só os citados)
   Cada arquivo traz as instruções e as linhas da planilha de revisão do idioma. Envie o arquivo ao modelo, salve a resposta
   como auditoria/respostas/<idioma>-<modelo>.csv e junte tudo com: node tools/juntar_auditoria.js <idioma>
   A auditoria por modelo é triagem: ordena o trabalho do especialista, não o substitui. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), dir = path.join(root, "auditoria");
const NAMES = { ja: "japonês", zh: "mandarim", ko: "coreano", fil: "tagalo", en: "inglês", es: "espanhol", fr: "francês", de: "alemão", ru: "russo", hi: "hindi", ur: "urdu", bn: "bengali", mr: "marati", pa: "punjabi (escrita gurmukhi)" };
const want = process.argv.slice(2), files = fs.readdirSync(path.join(root, "review")).filter(f => /^kanmon-revisao-[a-z]+\.csv$/.test(f));
fs.mkdirSync(path.join(dir, "respostas"), { recursive: true });
const prompt = (l, n) => `# Auditoria do conteúdo de ${NAMES[l] || l} do Kanmon

Você vai auditar o material de uma ferramenta de ensino de ${NAMES[l] || l} para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com ${n} linhas. As colunas que importam:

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
- Não invente linhas nem identificadores.
- Variedades regionais aceitas não são erro; se a forma é regional, diga de onde.

## Formato da resposta

Responda só com um bloco CSV, sem texto antes ou depois, com este cabeçalho:

\`\`\`
"id","veredito","correcao","tambem_serve","comentario"
\`\`\`

- Inclua apenas as linhas com problema.
- \`veredito\`: \`erro\` (está errado), \`duvida\` (pode estar errado, precisa de verificação) ou \`estilo\` (correto, mas pouco natural).
- \`correcao\`: o texto corrigido, no idioma. Vazio se não houver.
- \`tambem_serve\`: em perguntas, a opção errada que também seria aceita. Vazio se não houver.
- \`comentario\`: uma frase em português com o motivo.
- Na última linha, escreva \`"RESUMO","","","","N linhas lidas, M apontadas"\`.

## Planilha

\`\`\`csv
`;
for (const f of files) { const l = f.match(/revisao-([a-z]+)\.csv/)[1]; if (want.length && !want.includes(l)) continue;
  const csv = fs.readFileSync(path.join(root, "review", f), "utf8").replace(/^\ufeff/, "").trim(), n = csv.split("\n").length - 1;
  fs.writeFileSync(path.join(dir, `kanmon-auditoria-${l}.md`), prompt(l, n) + csv + "\n```\n"); console.log(l, n, "linhas -> auditoria/kanmon-auditoria-" + l + ".md"); }
