/* Auditoria automática por modelos de linguagem: chama cada modelo configurado, valida a resposta e guarda os apontamentos.
   Uso: node tools/auditar_llm.js                      (todos os modelos ativos, todos os idiomas; só o que falta ou mudou)
        node tools/auditar_llm.js --verificar          (testa chave, endereço e nome de cada modelo; não audita nada)
        node tools/auditar_llm.js --listar gemini_api  (mostra os nomes de modelo que o provedor oferece)
        node tools/auditar_llm.js --modelos local,groq_api --idiomas bn,te
        node tools/auditar_llm.js --seco               (mostra quantos pedidos faria, sem chamar ninguém)
        node tools/auditar_llm.js --refazer            (ignora o que já está guardado)
        node tools/auditar_llm.js --max-pedidos 30     (teto de pedidos por modelo nesta rodada)
   Modelos em auditoria/config/modelos.json; chaves guardadas fora da pasta do projeto por node tools/chaves.js.
   O trabalho é guardado por pedaço em auditoria/llm/execucoes/<modelo>/<idioma>.json: se a rodada parar (cota, queda de rede),
   a próxima continua de onde parou, e um pedaço só é auditado de novo quando alguma linha dele muda.
   Idioma completo vira auditoria/llm/respostas/<idioma>-<modelo>.csv, que entra na triagem de node tools/auditar.js.
   Nada aqui altera o conteúdo da ferramenta. */
const fs = require("fs"), path = require("path"), L = require("./lib_auditoria.js"), { root, A } = L;
const args = process.argv.slice(2), flag = k => args.includes(k), val = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
L.loadKeys();
const CFG = L.config();
const E = path.join(A, "llm", "execucoes"), usoFile = path.join(E, "_uso.json"), today = new Date().toISOString().slice(0, 10);
fs.mkdirSync(E, { recursive: true });
const uso = fs.existsSync(usoFile) ? JSON.parse(fs.readFileSync(usoFile, "utf8")) : {};
const sleep = ms => new Promise(r => setTimeout(r, ms)), key = m => m.chaveEnv ? process.env[m.chaveEnv] || "" : "";
const head = m => Object.assign({ "Content-Type": "application/json" }, key(m) ? { Authorization: "Bearer " + key(m) } : {});

const sistema = l => `Você é professor nativo de ${L.NAMES[l] || l}, com leitura fluente de português do Brasil, e audita o material de uma ferramenta que ensina ${L.NAMES[l] || l} a brasileiros.

Você recebe linhas em JSON, uma por linha, com os campos: id; nivel; licao; tipo (frase de exemplo, completar, montar a frase, palavra, sinal da escrita, fala de diálogo, explicação, nota cultural); texto (o texto no idioma; em perguntas de completar, a resposta dada como certa); leitura (transcrição em letras latinas); pt (tradução ou enunciado em português; a lacuna aparece como （　）); contexto (em perguntas, as opções erradas depois de "erradas:"). Nas linhas de explicação, os campos são titulo (o nome do tópico, em português) e explicacao (o texto da regra, em português com exemplos no idioma). Em perguntas de montar a frase, o contexto lista as ordens alternativas que a ferramenta já aceita. Campo ausente não é problema.

Confira em cada linha:
1. O texto no idioma está correto: ortografia, sinais diacríticos, gramática, concordância e escolha de palavras.
2. Um falante nativo diria isso assim, no registro indicado.
3. A leitura em letras latinas corresponde ao texto e segue o padrão das outras linhas.
4. A tradução em português corresponde ao texto.
5. Em perguntas: a resposta dada como certa é de fato certa, e nenhuma das opções erradas também serve.
6. O conteúdo cabe no nível indicado.
7. Em explicações: a regra está certa e não esconde exceção que o aluno encontraria logo.
8. Em notas culturais e históricas: datas, nomes e afirmações estão corretos.

Regras:
- Aponte só o que consegue justificar. Na dúvida entre apontar e calar, aponte com veredito "duvida" e diga o que precisa ser verificado.
- Não reescreva linhas corretas e não proponha mudança só de gosto.
- Variedade regional aceita não é erro; se a forma é regional, diga de onde.
- Não invente linhas nem identificadores. Copie o id sem alterar.
- Em perguntas de montar a frase, só aponte outra ordem se ela for natural e neutra, sem ênfase especial, e ainda não estiver entre as aceitas.
- Algumas perguntas pedem um significado ou um fato: nelas a resposta certa pode estar em português e o enunciado pode ser só uma palavra. Isso não é problema.
- As peças de montar a frase não trazem pontuação nem ajuste de maiúsculas. Isso não é problema.
- Nos sinais da escrita, a leitura mostra o som da letra, não o nome dela.
- Linha correta fica fora da resposta. Nunca inclua uma linha para dizer que ela está correta, que "pode variar regionalmente" ou que "convém verificar" sem dizer o quê e por quê.
- Em perguntas, o campo texto é a resposta certa e o contexto traz as opções erradas: não aponte a linha por a resposta certa ser diferente das erradas.
- A correção precisa ser diferente do texto original. Se você não tem outra forma a propor, deixe a correção vazia.

Responda só com um objeto JSON, sem texto antes ou depois, neste formato:
{"apontamentos":[{"id":"...","veredito":"erro|duvida|estilo","correcao":"texto corrigido no idioma, ou vazio","tambem_serve":"em perguntas, a opção errada que também seria aceita, ou vazio","comentario":"uma frase em português com o motivo"}]}
Inclua apenas as linhas com problema. Se nenhuma tiver, responda {"apontamentos":[]}.`;

function extract(txt) { txt = String(txt || "").replace(/<think>[\s\S]*?<\/think>/g, "").replace(/```(?:json)?/g, "").trim(); let j = null;
  for (const [a, b] of [["{", "}"], ["[", "]"]]) { if (j) break; const i = txt.indexOf(a), k = txt.lastIndexOf(b); if (i >= 0 && k > i) try { j = JSON.parse(txt.slice(i, k + 1)); } catch (e) {} }
  if (!j) { const got = []; let cut = false; for (let i = txt.indexOf('{"id"'); i >= 0; i = txt.indexOf('{"id"', i + 1)) { let d = 0, q = false, e = -1; for (let k = i; k < txt.length; k++) { const ch = txt[k]; if (q) { if (ch === "\\") k++; else if (ch === '"') q = false; } else if (ch === '"') q = true; else if (ch === "{") d++; else if (ch === "}" && --d === 0) { e = k; break; } }
      if (e < 0) { cut = true; break; } try { got.push(JSON.parse(txt.slice(i, e + 1))); } catch (x) { cut = true; } i = e; }
    return got.length && !cut ? got : null; }
  if (Array.isArray(j)) return j; if (Array.isArray(j.apontamentos)) return j.apontamentos; const arr = Object.values(j).find(Array.isArray); return arr || null; }
/* Descarta o que não é apontamento: id inventado, correção igual ao original e comentário que só diz que a linha está certa ou "pode variar". */
const norm = s => String(s || "").replace(/[\s.,!?。！？।؟]+/g, "").toLowerCase(), VAZIO = /não há erro|(está|estão|é|são) corret[ao]s?\b|pode(m)? variar regionalmente|pode(m)? ser (considerad[ao]s? )?regiona(l|is)|é aceitável|também é aceitável/i;
function clean(list, part) { const by = Object.fromEntries(part.map(r => [r.id, r])), out = [], seen = new Set(); let fora = 0, vazios = 0;
  for (const a of list) { if (!a || typeof a !== "object") continue; const id = String(a.id || "").trim(); if (!by[id]) { fora++; continue; } if (seen.has(id)) continue;
    const s = k => String(a[k] == null ? "" : a[k]).trim(), c = s("comentario"); let cor = s("correcao"), tb = s("tambem_serve"); if (/campo .*vazio/i.test(c)) continue;
    if (norm(cor) === norm(by[id].texto)) cor = ""; if (/^(true|false|sim|não|nao)$/i.test(tb) || norm(tb) === norm(by[id].texto)) tb = "";
    if (!c || (!cor && !tb && VAZIO.test(c)) || / ou '([^']+)'/.test(c) && [...c.matchAll(/'([^']+)' ou '([^']+)'/g)].some(m => m[1] === m[2])) { vazios++; continue; }
    seen.add(id); out.push({ id, veredito: L.VER[s("veredito").toLowerCase()] || "duvida", correcao: cor, tambem_serve: tb, comentario: c }); }
  return { out, fora, vazios }; }

/* Tokens gastos por modelo e por dia, para o teto diário (tokensDia). */
const gasto = (m, n) => { const k = m.id + ":tokens"; uso[k] = uso[k] || {}; uso[k][today] = (uso[k][today] || 0) + n; uso[k].maior = Math.max(uso[k].maior || 0, n); fs.writeFileSync(usoFile, JSON.stringify(uso, null, 1)); };
const tokensHoje = m => (uso[m.id + ":tokens"] || {})[today] || 0, maiorPedido = m => (uso[m.id + ":tokens"] || {}).maior || 6000;
const base = m => m.url.replace(/\/$/, ""), nativo = m => m.tipo === "ollama";
async function ask(m, l, rows, count) { const msgs = [{ role: "system", content: sistema(l) }, { role: "user", content: rows.map(r => JSON.stringify(r)).join("\n") }];
  const body = nativo(m) ? { model: m.modelo, messages: msgs, stream: false, format: "json", think: false, options: { temperature: 0, num_ctx: m.contexto || 8192, num_predict: m.saida || 3000 } } : { model: m.modelo, temperature: 0, messages: msgs, response_format: { type: "json_object" } };
  let lastErr = "", raw = "", limite = null;
  for (let t = 0; t < 4; t++) { let res; count();
    try { res = await fetch(base(m) + (nativo(m) ? "/api/chat" : "/chat/completions"), { method: "POST", headers: head(m), body: JSON.stringify(body), signal: AbortSignal.timeout((m.esperaSeg || 180) * 1000) }); }
    catch (e) { lastErr = "sem resposta: " + (e.cause && e.cause.code || e.name || e.message); await sleep(2000 * (t + 1)); continue; }
    if (res.status === 429) { const msg = L.mask((await res.text().catch(() => "")).replace(/\s+/g, " ")).slice(0, 260), ra = +res.headers.get("retry-after") || 0, dia = /per ?day|perday|daily|RPD|por dia/i.test(msg);
      lastErr = "HTTP 429"; limite = { dia, msg }; if (dia || t === 3) break; await sleep(Math.min(Math.max(ra * 1000, 65000), 120000)); continue; }
    if (res.status >= 500) { lastErr = "HTTP " + res.status + " (serviço do provedor instável)"; if (t === 3) break; await sleep(8000 * (t + 1)); continue; }
    if (res.status === 400 && (body.temperature !== undefined || body.response_format || body.think === false)) { if (body.temperature !== undefined) delete body.temperature; else { delete body.response_format; delete body.think; } lastErr = "HTTP 400"; t--; continue; }
    if (!res.ok) return { erro: "HTTP " + res.status + " " + L.mask((await res.text()).slice(0, 160).replace(/\s+/g, " ")), fatal: res.status === 401 || res.status === 403 || res.status === 404 };
    const j = await res.json().catch(() => null), msg = j && (j.message || (j.choices && j.choices[0] && j.choices[0].message)) || {}, fim = j && (j.done_reason || (j.choices && j.choices[0] && j.choices[0].finish_reason)) || "";
    const u = j && j.usage || {}; gasto(m, u.total_tokens || (j && (j.prompt_eval_count || 0) + (j.eval_count || 0)) || Math.ceil(JSON.stringify(body).length / 2));
    raw = `fim: ${fim}\n--- resposta ---\n${msg.content || ""}\n--- raciocínio ---\n${msg.thinking || msg.reasoning || msg.reasoning_content || ""}`; const list = extract(msg.content);
    if (list) return { list }; return { erro: "resposta fora do formato" + (fim === "length" ? " (cortada por tamanho)" : !msg.content ? " (vazia)" : ""), formato: true, raw }; }
  return { erro: lastErr, cota: /429/.test(lastErr), limite }; }
/* Resposta fora do formato: divide o pedaço ao meio e tenta de novo, até uma linha por pedido. */
async function call(m, l, rows, count) { const r = await ask(m, l, rows, count); if (!r.formato) return r;
  if (rows.length < 2) { fs.writeFileSync(path.join(E, m.id, "_ultima_falha.txt"), L.mask(`${l} ${rows.map(x => x.id).join(",")}\n${r.raw}`)); return r; }
  const h = Math.ceil(rows.length / 2), a = await call(m, l, rows.slice(0, h), count); if (a.erro) return a; const b = await call(m, l, rows.slice(h), count); if (b.erro) return b; return { list: a.list.concat(b.list) }; }

async function models(m) { const res = await fetch(base(m) + (nativo(m) ? "/api/tags" : "/models"), { headers: head(m), signal: AbortSignal.timeout(15000) }); if (!res.ok) throw new Error("HTTP " + res.status);
  const j = await res.json(); return (j.data || j.models || []).map(x => String(x.id || x.name || "").replace(/^models\//, "")).filter(Boolean); }
function skip(m) { if (!m.ativo) return "desligado na configuração"; if (!m.gratuito && !flag("--permitir-pago")) return "não marcado como gratuito (use --permitir-pago se quiser mesmo assim)"; if (m.chaveEnv && !key(m)) return `sem chave (node tools/chaves.js definir ${m.chaveEnv})`; if (!m.modelo) return "sem nome de modelo na configuração"; return ""; }

async function main() {
  if (flag("--listar")) { const m = CFG.find(x => x.id === val("--listar")); if (!m) return console.log("Modelo não configurado. Ids:", CFG.map(x => x.id).join(", "));
    try { const ids = (await models(m)).filter(x => !m.filtro || x.includes(m.filtro)); console.log(ids.length ? ids.join("\n") : "O provedor não devolveu nomes."); } catch (e) { console.log("Não foi possível listar:", e.message); } return; }
  if (flag("--verificar")) { for (const m of CFG) { const why = skip(m); let st = why ? "pulado: " + why : "";
      if (!why || /sem nome/.test(why)) try { const ids = await models(m); st = !m.modelo ? `no ar; escolha um modelo entre ${ids.length} (--listar ${m.id})` : ids.includes(m.modelo) ? "pronto" : ids.length ? `no ar, mas "${m.modelo}" não está na lista do provedor (--listar ${m.id})` : "no ar"; } catch (e) { st = "fora do ar ou chave recusada: " + (e.cause && e.cause.code || e.message); }
      console.log(`${m.id.padEnd(16)} ${m.nome.padEnd(30)} ${st}`); } return; }
  const wantM = (val("--modelos") || "").split(",").filter(Boolean), wantL = (val("--idiomas") || "").split(",").filter(Boolean), maxReq = +val("--max-pedidos") || Infinity;
  const LANGS = L.langs().filter(l => !wantL.length || wantL.includes(l)), sheets = Object.fromEntries(LANGS.map(l => [l, L.sheet(l)]));
  if (!flag("--seco")) console.log("Auditando. A primeira linha de progresso pode levar um minuto ou mais; Ctrl+C interrompe, e o que já foi feito fica guardado.");
  const report = await Promise.all(CFG.filter(m => !wantM.length || wantM.includes(m.id)).map(async m => {
    const R = { id: m.id, pedidos: 0, completos: [], ruidosos: [], parciais: [], apontamentos: 0, guardados: 0, faltam: 0, parou: "" }, why = skip(m); if (why) { R.parou = "pulado: " + why; return R; }
    const dir = path.join(E, m.id); fs.mkdirSync(dir, { recursive: true }); const gap = m.porMinuto ? 60000 / m.porMinuto : 0; let lastAt = 0; uso[m.id] = uso[m.id] || {};
    for (const l of LANGS) { const rows = sheets[l], file = path.join(dir, l + ".json"), old = !flag("--refazer") && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")).pedacos || {} : {}, cur = {};
      const chunks = L.chunks(m, l, rows);
      let ruido = false; const save = () => Object.keys(cur).length && fs.writeFileSync(file, JSON.stringify({ modelo: m.id, nomeNoProvedor: m.modelo, idioma: l, linhas: rows.length, ruidosa: ruido, pedacos: cur }, null, 1));
      for (const c of chunks) if (old[c.h] && old[c.h].ok) { cur[c.h] = Object.assign(old[c.h], { atual: true }); R.guardados++; }
      for (const c of chunks) { if (cur[c.h]) continue; if (flag("--seco")) { R.faltam++; continue; } if (R.parou) { R.faltam++; continue; }
        if (R.pedidos >= maxReq) { R.parou = "teto de pedidos desta rodada"; R.faltam++; continue; }
        if (m.tokensDia && tokensHoje(m) + 2 * maiorPedido(m) > m.tokensDia) { R.parou = `teto diário de tokens (${tokensHoje(m)} de ${m.tokensDia}); continue amanhã`; R.faltam++; continue; }
        if (m.limiteDia && (uso[m.id][today] || 0) >= m.limiteDia) { R.parou = `limite diário configurado (${m.limiteDia} pedidos)`; R.faltam++; continue; }
        const wait = lastAt + gap - Date.now(); if (wait > 0) await sleep(wait); lastAt = Date.now();
        const r = await call(m, l, c.part, () => { R.pedidos++; uso[m.id][today] = (uso[m.id][today] || 0) + 1; fs.writeFileSync(usoFile, JSON.stringify(uso, null, 1)); });
        if (r.erro) { R.faltam++; if (r.fatal || r.cota || /sem resposta/.test(r.erro)) R.parou = (r.cota ? (r.limite && r.limite.dia ? "limite diário do provedor atingido; continue amanhã" : "limite de pedidos do provedor; rode de novo daqui a alguns minutos") + (r.limite && r.limite.msg ? ". O provedor disse: " + r.limite.msg : "") : r.erro + "; rode de novo para continuar"); else console.log(`  ${m.id} ${l}: pedaço não auditado (${r.erro}); a resposta do modelo ficou em auditoria/llm/execucoes/${m.id}/_ultima_falha.txt`); continue; }
        if (!process.env.KANMON_QUIET) console.log(`  ${m.id} ${l}: ${Object.keys(cur).length + 1} de ${chunks.length} pedaços`);
        const { out, fora, vazios } = clean(r.list, c.part); cur[c.h] = { ok: true, atual: true, data: new Date().toISOString().slice(0, 19), ids: c.part.map(x => x.id), apontamentos: out, descartados: fora, vazios }; save(); }
      if (flag("--seco")) continue; const nfl = chunks.reduce((a, c) => a + (cur[c.h] ? cur[c.h].apontamentos.length + (cur[c.h].vazios || 0) : 0), 0), nl = chunks.reduce((a, c) => a + (cur[c.h] ? c.part.length : 0), 0); ruido = nl >= 30 && nfl / nl > (m.maxTaxa == null ? 0.25 : m.maxTaxa); save(); const done = chunks.every(c => cur[c.h]), fl = chunks.flatMap(c => cur[c.h] ? cur[c.h].apontamentos : []), out = path.join(A, "llm", "respostas", `${l}-${m.id}.csv`);
      if (done && ruido) { R.ruidosos.push(`${l} (${Math.round(100 * nfl / nl)}% das linhas)`); if (fs.existsSync(out)) fs.unlinkSync(out); }
      else if (done) { R.completos.push(l); R.apontamentos += fl.length; const lidas = chunks.reduce((a, c) => a + c.part.length, 0);
        fs.writeFileSync(out, [["id", "veredito", "correcao", "tambem_serve", "comentario"], ...fl.map(a => [a.id, a.veredito, a.correcao, a.tambem_serve, a.comentario]), ["RESUMO", "", "", "", `${lidas} linhas lidas, ${fl.length} apontadas, último id lido: ${rows[rows.length - 1].id}`]].map(r => r.map(L.cell).join(",")).join("\n") + "\n"); }
      else { if (chunks.some(c => cur[c.h])) R.parciais.push(l); if (fs.existsSync(out)) fs.unlinkSync(out); } }
    return R; }));
  console.log(flag("--seco") ? "Simulação: nenhum modelo foi chamado.\n" : "");
  for (const R of report) console.log(`${R.id.padEnd(16)} ${flag("--seco") ? `faria ${R.faltam} pedidos; ${R.guardados} pedaços já guardados` : `${R.pedidos} pedidos; ${R.completos.length} idiomas completos (${R.apontamentos} apontamentos)${R.ruidosos.length ? "; fora da triagem por excesso de apontamentos: " + R.ruidosos.join(", ") : ""}${R.parciais.length ? "; parciais: " + R.parciais.join(",") : ""}${R.faltam ? "; " + R.faltam + " pedaços por fazer" : ""}`}${R.parou ? " | " + R.parou : ""}`);
  if (!flag("--seco")) console.log("\nPróximo passo: node tools/auditar.js"); }
main().catch(e => { console.error("Falha:", e.message); process.exit(1); });
