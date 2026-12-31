/* Separa a resposta de um modelo sobre um arquivo com vários idiomas em um CSV por idioma.
   Uso: node tools/separar_resposta.js resposta.csv gemini
   Lê um CSV com as colunas idioma,id,veredito,correcao,tambem_serve,comentario e grava
   auditoria/llm/manual/respostas/<idioma>-<modelo>.csv, no formato que tools/juntar_respostas.js espera.
   Mostra, por idioma, as linhas apontadas e o resumo declarado pelo modelo, para conferir a cobertura. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), [file, model] = process.argv.slice(2);
if (!file || !model) { console.log("Uso: node tools/separar_resposta.js resposta.csv modelo"); process.exit(1); }
let txt = fs.readFileSync(file, "utf8").replace(/^\ufeff/, "").replace(/```(?:csv)?/g, ""); const rows = []; let row = [], cur = "", q = false;
for (let i = 0; i < txt.length; i++) { const ch = txt[i];
  if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
  else if (ch === '"') q = true; else if (ch === ",") { row.push(cur); cur = ""; } else if (ch === "\n") { row.push(cur.replace(/\r$/, "")); rows.push(row); row = []; cur = ""; } else cur += ch; }
if (cur || row.length) { row.push(cur); rows.push(row); }
const cell = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"', by = {};
for (const r of rows) { const l = (r[0] || "").trim(); if (!/^[a-z]{2,3}$/.test(l) || (r[1] || "").trim() === "id") continue; (by[l] = by[l] || []).push(r.slice(1, 6)); }
for (const l of Object.keys(by)) { const out = path.join(root, "auditoria", "llm", "manual", "respostas", `${l}-${model}.csv`), sumr = by[l].find(r => r[0] === "RESUMO");
  fs.writeFileSync(out, [["id", "veredito", "correcao", "tambem_serve", "comentario"], ...by[l]].map(r => r.map(cell).join(",")).join("\n") + "\n");
  console.log(`${l}: ${by[l].filter(r => r[0] !== "RESUMO").length} linhas apontadas; resumo: ${sumr ? sumr[4] : "AUSENTE"}`); }
if (!Object.keys(by).length) console.log("Nenhuma linha com código de idioma na primeira coluna.");
