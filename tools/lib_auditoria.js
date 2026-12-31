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
    if (/^explica/.test(o.tipo || "")) { o.titulo = o.texto; o.explicacao = o.pt; delete o.texto; delete o.pt; }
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
const DEC = path.join(A, "triagem", "decisoes.csv"), DH = ["idioma", "id", "decisao", "motivo", "data", "quem", "conteudo"];
function decisions() { if (!fs.existsSync(DEC)) return []; const rows = parse(fs.readFileSync(DEC, "utf8")); rows.shift(); return rows.map(r => ({ idioma: r[0], id: r[1], decisao: r[2], motivo: r[3], data: r[4], quem: r[5], conteudo: r[6] || "" })); }
function saveDecisions(list) { list.sort((a, b) => a.idioma.localeCompare(b.idioma) || a.id.localeCompare(b.id) || a.data.localeCompare(b.data)); fs.writeFileSync(DEC, csv([DH, ...list.map(d => [d.idioma, d.id, d.decisao, d.motivo, d.data, d.quem, d.conteudo || ""])])); }
/* Assinatura do conteúdo de uma linha, para saber se ela mudou desde a decisão. */
const SIG = {}; function lineSig(l, id) { if (!SIG[l]) { SIG[l] = {}; try { for (const r of sheet(l)) SIG[l][r.id] = sha(JSON.stringify(r)); } catch (e) {} } return SIG[l][id] || ""; }
/* Um apontamento está resolvido quando há decisão para a linha tomada depois dele. Decisão que não mudou o conteúdo (rejeitada, sem mudança, especialista)
   continua valendo para apontamentos posteriores enquanto a linha estiver igual: o mesmo alarme não volta a cada rodada. */
function status(fl, decs) { const last = {}; for (const d of decs) { const k = d.idioma + "\t" + d.id; if (!last[k] || d.data > last[k].data) last[k] = d; }
  return fl.map(f => { const d = last[f.idioma + "\t" + f.id], antes = d && d.data >= f.data, igual = d && !antes && d.decisao !== "aplicada" && d.conteudo && d.conteudo === lineSig(f.idioma, f.id);
    return Object.assign({}, f, { decisao: antes || igual ? d.decisao : "pendente", motivo: antes || igual ? d.motivo : "", repetido: !!igual }); }); }
const VERSAO = "3"; /* muda quando as instruções ao modelo mudam: força nova auditoria de tudo */
function chunks(m, l, rows) { const n = m.linhasPorPedido || 40, out = []; for (let i = 0; i < rows.length; i += n) { const part = rows.slice(i, i + n); out.push({ part, h: sha(VERSAO + "\n" + m.modelo + "\n" + l + "\n" + JSON.stringify(part)) }); } return out; }
function config() { return JSON.parse(fs.readFileSync(process.env.KANMON_MODELOS || path.join(A, "config", "modelos.json"), "utf8")).modelos; }
/* Cobertura das execuções automáticas: por modelo e idioma, quantos pedaços estão em dia com o conteúdo atual. */
function coverage() { const out = [], E = path.join(A, "llm", "execucoes"); if (!fs.existsSync(E)) return out;
  for (const m of config()) { const d = path.join(E, m.id); if (!fs.existsSync(d)) continue;
    for (const l of langs()) { const f = path.join(d, l + ".json"); if (!fs.existsSync(f)) continue; const X = JSON.parse(fs.readFileSync(f, "utf8")), cs = chunks(Object.assign({}, m, { modelo: X.nomeNoProvedor || m.modelo }), l, sheet(l)), ok = cs.filter(c => X.pedacos[c.h] && X.pedacos[c.h].ok).length;
      out.push({ modelo: m.id, nome: X.nomeNoProvedor, idioma: l, linhas: X.linhas, ruidosa: !!X.ruidosa, pedacos: cs.length, emDia: ok, data: Object.values(X.pedacos).map(p => p.data).sort().pop() || "", apontamentos: cs.reduce((a, c) => a + (X.pedacos[c.h] ? X.pedacos[c.h].apontamentos.length : 0), 0), vazios: cs.reduce((a, c) => a + (X.pedacos[c.h] ? X.pedacos[c.h].vazios || 0 : 0), 0) }); } }
  return out; }
/* Chaves de API: ficam fora da pasta do projeto, em <pasta do usuário>/.kanmon/chaves.env, para que a pasta possa ser copiada, compactada ou enviada sem elas.
   Um .env na raiz do projeto ainda é lido, por compatibilidade, mas o lugar recomendado é o de fora. */
const os = require("os"), KEYDIR = process.env.KANMON_CHAVES || path.join(os.homedir(), ".kanmon"), KEYFILE = path.join(KEYDIR, "chaves.env");
function readEnv(f) { const o = {}; if (fs.existsSync(f)) for (const ln of fs.readFileSync(f, "utf8").split(/\r?\n/)) { const m = ln.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && m[2]) o[m[1]] = m[2].replace(/^["']|["']$/g, ""); } return o; }
function loadKeys() { const all = Object.assign({}, readEnv(path.join(root, ".env")), readEnv(KEYFILE)); for (const k of Object.keys(all)) if (!process.env[k]) process.env[k] = all[k]; return all; }
function writeKeys(o) { fs.mkdirSync(KEYDIR, { recursive: true }); fs.writeFileSync(KEYFILE, Object.keys(o).sort().map(k => `${k}=${o[k]}`).join("\n") + (Object.keys(o).length ? "\n" : ""), { mode: 0o600 }); try { fs.chmodSync(KEYFILE, 0o600); } catch (e) {} }
/* Troca por *** qualquer chave conhecida que apareça num texto (mensagem de erro, resposta guardada). */
function mask(txt) { let s = String(txt == null ? "" : txt); for (const m of config()) { const v = m.chaveEnv && process.env[m.chaveEnv]; if (v && v.length >= 8) s = s.split(v).join("***"); } return s; }
/* Procura chaves dentro da pasta do projeto: os valores guardados e os formatos comuns de chave. Devolve [arquivo, motivo]. */
function scanSecrets() { const vals = Object.entries(Object.assign({}, readEnv(path.join(root, ".env")), readEnv(KEYFILE))).filter(([, v]) => v.length >= 8), pats = [/\bsk-[A-Za-z0-9_-]{20,}/, /\bAIza[0-9A-Za-z_-]{30,}/, /\bgsk_[A-Za-z0-9]{20,}/, /\bsk-or-[A-Za-z0-9_-]{20,}/], hits = [];
  const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if ([".git", "node_modules", "dist"].includes(e.name)) continue; const p = path.join(d, e.name); if (e.isDirectory()) { walk(p); continue; }
      if (fs.statSync(p).size > 3e6 || /\.(png|jpg|ico|pdf|zip)$/i.test(e.name)) continue; const t = fs.readFileSync(p, "utf8"), rel = path.relative(root, p);
      if (rel === ".env") { if (/=\s*\S/.test(t.replace(/^#.*$/gm, ""))) hits.push([rel, "arquivo de chaves dentro da pasta do projeto"]); continue; }
      const v = vals.find(([, x]) => t.includes(x)); if (v) hits.push([rel, "contém o valor de " + v[0]]); else if (pats.some(r => r.test(t))) hits.push([rel, "contém texto com formato de chave"]); } };
  walk(root); return hits; }
module.exports = { lineSig, KEYFILE, readEnv, loadKeys, writeKeys, mask, scanSecrets, VERSAO, chunks, config, coverage, root, A, NAMES, parse, cell, csv, sha, langs, sheet, VER, flags, decisions, saveDecisions, status, DECISOES: ["aplicada", "sem_mudanca", "rejeitada", "especialista"] };
