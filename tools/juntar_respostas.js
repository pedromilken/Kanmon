/* Junta as respostas dos modelos à planilha de revisão de um idioma.
   Uso: node tools/juntar_respostas.js hi
   Lê auditoria/humana/planilhas/kanmon-revisao-hi.csv e todos os arquivos hi-*.csv de auditoria/llm/manual/respostas/ (coladas à mão) e auditoria/llm/respostas/ (execuções automáticas) (o trecho depois do hífen é o nome do modelo).
   Grava auditoria/triagem/kanmon-revisao-hi-auditada.csv, com as colunas "modelos_que_apontaram" e "auditoria" e as linhas apontadas no topo,
   ordenadas pelo número de modelos que concordam. Nada no conteúdo é alterado: a decisão é do especialista. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), l = process.argv[2];
if (!l) { console.log("Informe o idioma, por exemplo: node tools/juntar_respostas.js hi"); process.exit(1); }
function parse(txt) { txt = txt.replace(/^\ufeff/, ""); const m = txt.match(/```(?:csv)?\s*\n([\s\S]*?)```/); if (m) txt = m[1]; const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < txt.length; i++) { const ch = txt[i];
    if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { row.push(cur); cur = ""; } else if (ch === "\n") { row.push(cur.replace(/\r$/, "")); rows.push(row); row = []; cur = ""; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); }
const cell = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
const base = parse(fs.readFileSync(path.join(root, "auditoria", "humana", "planilhas", `kanmon-revisao-${l}.csv`), "utf8")), H = base.shift(), ids = new Set(base.map(r => r[0]));
const rdirs = [path.join(root, "auditoria", "llm", "manual", "respostas"), path.join(root, "auditoria", "llm", "respostas")], files = rdirs.flatMap(d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.startsWith(l + "-") && f.endsWith(".csv")).map(f => path.join(d, f)) : []);
if (!files.length) { console.log(`Nenhuma resposta para ${l} em auditoria/llm/`); process.exit(process.env.KANMON_QUIET ? 0 : 1); }
const notes = {}; let unknown = 0;
for (const p of files) { const f = path.basename(p), model = f.slice(l.length + 1, -4).replace(/-\d+$/, ""), rows = parse(fs.readFileSync(p, "utf8")), h = rows.shift().map(x => x.trim().toLowerCase()), ix = k => h.indexOf(k); let n = 0;
  for (const r of rows) { const id = (r[ix("id")] || "").trim(); if (!id || id === "RESUMO") continue; if (/campo .*vazio/i.test(r.join(" "))) continue; if (!ids.has(id)) { unknown++; continue; }
    const g = k => ix(k) >= 0 ? (r[ix(k)] || "").trim() : ""; (notes[id] = notes[id] || []).push({ model, v: g("veredito"), c: g("correcao"), a: g("tambem_serve"), m: g("comentario") }); n++; }
  console.log(model + ":", n, "linhas apontadas"); }
const W = { erro: 3, duvida: 2, estilo: 1 }, score = id => (notes[id] || []).length * 10 + Math.max(0, ...(notes[id] || []).map(x => W[x.v] || 0));
const out = base.map((r, i) => ({ r, i })).sort((a, b) => score(b.r[0]) - score(a.r[0]) || a.i - b.i).map(({ r }) => { const ns = notes[r[0]] || [];
  return r.concat([ns.map(x => x.model).join(" | "), ns.map(x => `${x.model} [${x.v || "?"}]${x.c ? " correção: " + x.c : ""}${x.a ? " também serve: " + x.a : ""}${x.m ? " (" + x.m + ")" : ""}`).join(" || ")]); });
const file = path.join(root, "auditoria", "triagem", `kanmon-revisao-${l}-auditada.csv`);
fs.writeFileSync(file, "\ufeff" + [H.concat(["modelos_que_apontaram", "auditoria"]), ...out].map(r => r.map(cell).join(",")).join("\n") + "\n");
const flagged = Object.keys(notes).length, agree = Object.values(notes).filter(x => new Set(x.map(y => y.model)).size > 1).length;
console.log(`${flagged} de ${base.length} linhas apontadas; ${agree} por mais de um modelo${unknown ? "; " + unknown + " identificadores desconhecidos ignorados" : ""}.\n-> ${path.relative(root, file)}`);
