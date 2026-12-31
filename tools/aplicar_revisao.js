/* Lê um CSV de revisão preenchido e mostra o que mudar, linha por linha.
   Uso: node tools/aplicar_revisao.js auditoria/humana/preenchidas/kanmon-revisao-ja.csv
   Não altera os arquivos de conteúdo: lista as correções pedidas, com o identificador e o texto atual,
   para que cada uma seja aplicada e conferida à mão (uma correção pode exigir mudar também as opções erradas). */
const fs = require("fs"), file = process.argv[2];
if (!file) { console.log("Informe o CSV preenchido."); process.exit(1); }
const txt = fs.readFileSync(file, "utf8").replace(/^\ufeff/, ""), rows = []; let row = [], cur = "", q = false;
for (let i = 0; i < txt.length; i++) { const ch = txt[i];
  if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
  else if (ch === '"') q = true; else if (ch === "," || ch === ";") { row.push(cur); cur = ""; } else if (ch === "\n") { row.push(cur.replace(/\r$/, "")); rows.push(row); row = []; cur = ""; } else cur += ch; }
if (cur || row.length) { row.push(cur); rows.push(row); }
const H = rows.shift(), ix = k => H.indexOf(k); let ok = 0, fix = 0, blank = 0;
for (const r of rows) { const v = (r[ix("ok")] || "").trim().toLowerCase(), c = (r[ix("correcao")] || "").trim(), m = (r[ix("comentario")] || "").trim();
  if (!v && !c && !m) { blank++; continue; }
  if (/^(s|sim|ok|y|yes|x)$/.test(v) && !c && !m) { ok++; continue; }
  const vd = ix("veredito") >= 0 ? (r[ix("veredito")] || "").trim() : "", alt = ix("tambem_serve") >= 0 ? (r[ix("tambem_serve")] || "").trim() : "", who = ix("revisor") >= 0 ? (r[ix("revisor")] || "").trim() : "";
  fix++; console.log(`\n[${r[ix("id")]}] ${r[ix("tipo")]}${vd ? " · " + vd : ""}${who ? " · " + who : ""}\n  atual:    ${r[ix("texto_no_idioma")] || r[ix("portugues")]}\n  correção: ${c || "(sem texto)"}${alt ? "\n  também serve: " + alt : ""}${m ? "\n  nota:     " + m : ""}`); }
console.log(`\n${ok} aprovadas, ${fix} com correção ou comentário, ${blank} sem revisão.`);
