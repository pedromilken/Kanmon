/* Funções comuns às ferramentas de auditoria: leitura de CSV, planilhas por idioma, apontamentos e decisões. */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), root = path.join(__dirname, ".."), A = path.join(root, "auditoria");
const NAMES = { tr: "turco", id: "indonésio", vi: "vietnamita", ar: "árabe padrão moderno", ta: "tâmil", te: "télugo", ja: "japonês", zh: "mandarim", ko: "coreano", fil: "tagalo", en: "inglês", es: "espanhol", fr: "francês", de: "alemão", ru: "russo", hi: "hindi", ur: "urdu", bn: "bengali", mr: "marati", pa: "punjabi (escrita gurmukhi)" };
function parse(txt) { txt = txt.replace(/^\ufeff/, "").replace(/```(?:csv)?/g, ""); const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < txt.length; i++) { const ch = txt[i];
    if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { row.push(cur); cur = ""; } else if (ch === "\n") { row.push(cur.replace(/\r$/, "")); rows.push(row); row = []; cur = ""; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); }
const cell = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"', csv = rows => "\ufeff" + rows.map(r => r.map(cell).join(",")).join("\n") + "\n";
const sha = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 12);
const langs = () => fs.readdirSync(path.join(A, "humana", "planilhas")).map(f => (f.match(/^kanmon-revisao-([a-z]+)\.csv$/) || [])[1]).filter(Boolean);
/* Linhas de um idioma, só com o que o auditor precisa ler. */
function sheet(l) { const rows = parse(fs.readFileSync(path.join(A, "humana", "planilhas", `kanmon-revisao-${l}.csv`), "utf8")), H = rows.shift(), ix = k => H.indexOf(k);
  return rows.map(r => { const o = { id: r[ix("id")], nivel: r[ix("nivel")], licao: r[ix("portao")], tipo: r[ix("tipo")], texto: r[ix("texto_no_idioma")], leitura: r[ix("leitura")], pt: r[ix("portugues")], contexto: r[ix("contexto")] };
    for (const k of Object.keys(o)) if (!o[k]) delete o[k]; return o; }); }
const VER = { erro: "erro", error: "erro", duvida: "duvida", "dúvida": "duvida", doubt: "duvida", estilo: "estilo", style: "estilo" };
/* Todos os apontamentos registrados: respostas coladas à mão (CSV em llm/manual/respostas/) e execuções automáticas (llm/execucoes/). */
function flags() { const out = [], R = path.join(A, "llm", "manual", "respostas"), E = path.join(A, "llm", "execucoes"), auto = new Set();
  if (fs.existsSync(E)) for (const m of fs.readdirSync(E)) { const d = path.join(E, m); if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d).filter(f => f.endsWith(".json"))) { const l = f.slice(0, -5), X = JSON.parse(fs.readFileSync(path.join(d, f), "utf8")); auto.add(`${l}-${m}.csv`); if (X.ruidosa) continue;
      for (const p of Object.values(X.pedacos || {})) if (p.atual) for (const a of p.apontamentos || []) out.push({ idioma: l, id: a.id, modelo: m, origem: "automática", data: p.data, veredito: a.veredito, correcao: a.correcao || "", tambem: a.tambem_serve || "", comentario: a.comentario || "" }); } }
  if (fs.existsSync(R)) for (const f of fs.readdirSync(R).filter(f => f.endsWith(".csv"))) { const m = f.match(/^([a-z]+)-(.+?)(-\d+)?\.csv$/); if (!m) continue;
    const rows = parse(fs.readFileSync(path.join(R, f), "utf8")), h = (rows.shift() || []).map(x => x.trim().toLowerCase()), g = (r, k) => h.indexOf(k) >= 0 ? (r[h.indexOf(k)] || "").trim() : "";
    for (const r of rows) { const id = g(r, "id"); if (!id || id === "RESUMO" || id === "INTERROMPIDO" || /campo .*vazio/i.test(r.join(" "))) continue;
      out.push({ idioma: m[1], id, modelo: m[2], origem: "manual", data: "2026-12-30T00:00:00", veredito: VER[g(r, "veredito").toLowerCase()] || g(r, "veredito"), correcao: g(r, "correcao"), tambem: g(r, "tambem_serve"), comentario: g(r, "comentario") }); } }
  return out; }
const DEC = path.join(A, "triagem", "decisoes.csv"), DH = ["idioma", "id", "decisao", "motivo", "data", "quem"];
function decisions() { if (!fs.existsSync(DEC)) return []; const rows = parse(fs.readFileSync(DEC, "utf8")); rows.shift(); return rows.map(r => ({ idioma: r[0], id: r[1], decisao: r[2], motivo: r[3], data: r[4], quem: r[5] })); }
function saveDecisions(list) { list.sort((a, b) => a.idioma.localeCompare(b.idioma) || a.id.localeCompare(b.id) || a.data.localeCompare(b.data)); fs.writeFileSync(DEC, csv([DH, ...list.map(d => [d.idioma, d.id, d.decisao, d.motivo, d.data, d.quem])])); }
/* Um apontamento está resolvido quando há decisão para a linha tomada depois dele. */
function status(fl, decs) { const last = {}; for (const d of decs) { const k = d.idioma + "\t" + d.id; if (!last[k] || d.data > last[k].data) last[k] = d; }
  return fl.map(f => { const d = last[f.idioma + "\t" + f.id]; return Object.assign({}, f, { decisao: d && d.data >= f.data ? d.decisao : "pendente", motivo: d && d.data >= f.data ? d.motivo : "" }); }); }
const VERSAO = "2"; /* muda quando as instruções ao modelo mudam: força nova auditoria de tudo */
function chunks(m, l, rows) { const n = m.linhasPorPedido || 40, out = []; for (let i = 0; i < rows.length; i += n) { const part = rows.slice(i, i + n); out.push({ part, h: sha(VERSAO + "\n" + m.modelo + "\n" + l + "\n" + JSON.stringify(part)) }); } return out; }
function config() { return JSON.parse(fs.readFileSync(process.env.KANMON_MODELOS || path.join(A, "config", "modelos.json"), "utf8")).modelos; }
/* Cobertura das execuções automáticas: por modelo e idioma, quantos pedaços estão em dia com o conteúdo atual. */
function coverage() { const out = [], E = path.join(A, "llm", "execucoes"); if (!fs.existsSync(E)) return out;
  for (const m of config()) { const d = path.join(E, m.id); if (!fs.existsSync(d)) continue;
    for (const l of langs()) { const f = path.join(d, l + ".json"); if (!fs.existsSync(f)) continue; const X = JSON.parse(fs.readFileSync(f, "utf8")), cs = chunks(Object.assign({}, m, { modelo: X.nomeNoProvedor || m.modelo }), l, sheet(l)), ok = cs.filter(c => X.pedacos[c.h] && X.pedacos[c.h].ok).length;
      out.push({ modelo: m.id, nome: X.nomeNoProvedor, idioma: l, linhas: X.linhas, ruidosa: !!X.ruidosa, pedacos: cs.length, emDia: ok, data: Object.values(X.pedacos).map(p => p.data).sort().pop() || "", apontamentos: cs.reduce((a, c) => a + (X.pedacos[c.h] ? X.pedacos[c.h].apontamentos.length : 0), 0), vazios: cs.reduce((a, c) => a + (X.pedacos[c.h] ? X.pedacos[c.h].vazios || 0 : 0), 0) }); } }
  return out; }
module.exports = { VERSAO, chunks, config, coverage, root, A, NAMES, parse, cell, csv, sha, langs, sheet, VER, flags, decisions, saveDecisions, status, DECISOES: ["aplicada", "sem_mudanca", "rejeitada", "especialista"] };
