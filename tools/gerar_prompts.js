/* Gera o material para auditoria por outros modelos de linguagem (Gemini, GPT, DeepSeek, Qwen etc.): um arquivo por idioma, em auditoria/llm/manual/prompts/.
   Uso: node tools/gerar_prompts.js            (todos os idiomas)
        node tools/gerar_prompts.js hi ur      (só os citados)
   Cada arquivo traz as instruções e as linhas da planilha de revisão do idioma. Envie o arquivo ao modelo, salve a resposta
   como auditoria/llm/manual/respostas/<idioma>-<modelo>.csv (idiomas longos saem em partes: <idioma>-<modelo>-1.csv, -2.csv ...) e junte tudo com: node tools/juntar_respostas.js <idioma>
   A auditoria por modelo é triagem: ordena o trabalho do especialista, não o substitui. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), dir = path.join(root, "auditoria", "llm", "manual", "prompts"), PL = path.join(root, "auditoria", "humana", "planilhas");
const NAMES = { tr: "turco", id: "indonésio", vi: "vietnamita", ar: "árabe padrão moderno", ta: "tâmil", te: "télugo", ja: "japonês", zh: "mandarim", ko: "coreano", fil: "tagalo", en: "inglês", es: "espanhol", fr: "francês", de: "alemão", ru: "russo", hi: "hindi", ur: "urdu", bn: "bengali", mr: "marati", pa: "punjabi (escrita gurmukhi)" };
const want = process.argv.slice(2), files = fs.readdirSync(PL).filter(f => /^kanmon-revisao-[a-z]+\.csv$/.test(f));
fs.mkdirSync(dir, { recursive: true });
const MAX = 250;
const prompt = (l, n, part) => `# Auditoria do conteúdo de ${NAMES[l] || l} do Kanmon${part}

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
- Transcrição em letras latinas que não corresponde à pronúncia real, ou que foge do padrão usado nas outras linhas, é problema, não gosto: aponte.
- Explicação simplificada demais, que um aluno levaria como regra sem exceção, também é problema: aponte como \`duvida\`.
- Se você notou algo e ficou em dúvida entre apontar e calar, aponte como \`duvida\`. Quem decide é o revisor humano.
- Não invente linhas nem identificadores.
- Variedades regionais aceitas não são erro; se a forma é regional, diga de onde.
- Campo vazio não é problema. As colunas \`ok\`, \`correcao\`, \`comentario\`, \`veredito\`, \`tambem_serve\` e \`revisor\` vêm vazias de propósito, e \`leitura\`, \`portugues\` e \`contexto\` ficam vazias quando não se aplicam (por exemplo, em sinais da escrita). Nunca aponte uma linha por ter campo vazio.
- A auditoria é de língua e de fatos, não de formato da planilha. Leia o texto de cada linha.
- Audite só as linhas desta planilha. Não use nem cite linhas de outros arquivos ou de outras conversas.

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
- Na última linha, escreva \`"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"\`. N deve ser ${n}.

## Planilha

\`\`\`csv
`;
for (const f of files) { const l = f.match(/revisao-([a-z]+)\.csv/)[1]; if (want.length && !want.includes(l)) continue;
  fs.readdirSync(dir).filter(x => new RegExp(`^kanmon-auditoria-${l}(-\\d+)?\\.md$`).test(x)).forEach(x => fs.unlinkSync(path.join(dir, x)));
  const lines = fs.readFileSync(path.join(PL, f), "utf8").replace(/^\ufeff/, "").trim().split("\n"), head = lines.shift(), k = Math.ceil(lines.length / MAX), size = Math.ceil(lines.length / k);
  for (let p = 0; p < k; p++) { const part = lines.slice(p * size, (p + 1) * size), name = `kanmon-auditoria-${l}${k > 1 ? "-" + (p + 1) : ""}.md`;
    fs.writeFileSync(path.join(dir, name), prompt(l, part.length, k > 1 ? ` (parte ${p + 1} de ${k})` : "") + head + "\n" + part.join("\n") + "\n```\n"); console.log(l, part.length, "linhas -> auditoria/llm/manual/prompts/" + name); } }
