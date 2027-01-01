/* Kanmon - estado, registro de respostas e fluxos de estudo (prática livre, sessão guiada, nivelamento, cartões). */
"use strict";
const KEY = "kanmon-v2", LANGS = ENGINE.LANGS, NUM = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "二十一", "二十二", "二十三", "二十四"];
const VIEWS = ["idiomas", "inicio", "alfabeto", "trilha", "arsenal", "pratica", "dialogos", "escrita", "tutor", "tarefas", "painel", "ajustes", "sobre"];
const GOALS = { c: ["Revisar cartões", 10], q: ["Responder questões", 10], d: ["Treinar um diálogo", 1], w: ["Escrever à mão", 5], g: ["Ler um ponto de teoria", 1] };
const TYPE_LABEL = { gap: "Complete", order: "Monte a frase", script: "Como se lê?", read: "O que significa?", listen: "Ouça e escolha", mean: "O que a frase diz?", prod: "Como se diz?", rev: "Escolha a forma escrita", type: "Digite a leitura", dlg: "O que responder?" };
const DIM_LABEL = { script: "Escrita e sons", read: "Leitura", listen: "Escuta", grammar: "Gramática", translate: "Produção", vocab: "Vocabulário", dialog: "Diálogo" };
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => iso(new Date());
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); };
const pct = x => Math.round(100 * x);
const SR = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
const caps = { voice: typeof speechSynthesis !== "undefined", sr: !!SR };

const blank = () => ({ v: 2, tl: "ja", xp: 0, days: {}, skills: {}, dims: {}, solved: {}, srs: {}, my: ["ja", "zh", "ko", "fil"], tasks: [], read: {}, alpha: {}, share: { on: false, uid: "", ts: 0, n: 0, last: 0, asked: false }, free: false, start: {}, placed: {}, reading: true, conf: true, log: [], pilot: "elo", lastWrong: false, base: null, updated: 0 });
let S = blank();
try {
  const s = JSON.parse(localStorage.getItem(KEY) || "null");
  if (s && s.v === 2) S = Object.assign(blank(), s);
  else { const o = JSON.parse(localStorage.getItem("kanmon.v1") || "null"); if (o && o.v === 1) { S.tasks = o.tasks || []; S.srs = o.srs || {}; S.tl = o.lang || "ja"; } }
} catch (e) {}
let view = "inicio";
const ui = { unit: {}, mode: "q", card: undefined, dlg: 0, role: false, shown: {}, deck: {}, ch: {}, model: true, so: 0, tmode: "chat", chat: [], busy: false, scene: 0, lv: {}, cat: {} };
let Q = null, SES = null, PL = null, RUN = null;
const cloud = { ref: null, ready: false, status: "local", timer: 0, busy: false, again: false };

function save() {
  S.updated = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("O armazenamento do navegador está cheio. Exporte o log em Painel e reduza o histórico em Ajustes."); }
  if (cloud.ready) { clearTimeout(cloud.timer); cloud.timer = setTimeout(push, 2000); }
}
/* sincronização opcional, só quando a página roda como artefato do Claude; no GitHub Pages tudo fica no navegador */
async function push() {
  if (!cloud.ready) return; if (cloud.busy) { cloud.again = true; return; } cloud.busy = true;
  try { const copy = Object.assign({}, S, { log: S.log.slice(-1500) }); await cloud.ref.set({ json: JSON.stringify(copy), updated: S.updated }); cloud.status = "conta"; } catch (e) { cloud.status = "erro"; }
  cloud.busy = false; if (cloud.again) { cloud.again = false; push(); }
}
async function connect(retry) {
  try {
    if (!window.claude || !window.claude.use) return;
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]); if (!db || !user) return;
    cloud.ref = db.doc("data/users/" + (await user.id()) + "/kanmon2");
    const snap = await cloud.ref.get();
    if (snap.metadata && snap.metadata.fromCache) { if (!retry) setTimeout(() => connect(true), 6000); return; }
    if (snap.exists) { const d = snap.data(); if (d && d.json && (d.updated || 0) > (S.updated || 0)) { const s = JSON.parse(d.json); if (s && s.v === 2) { S = Object.assign(blank(), s); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} render(); } } }
    cloud.ready = true; cloud.status = "conta";
  } catch (e) { cloud.status = "local"; }
}

/* ---------- modelo do aluno ---------- */
const TL = () => DATA[S.tl];
const uname = id => ENGINE.UNITS[id].t;
function M(uid) { if (S.skills[uid]) return KT.mastery(S.skills[uid], S.pilot); const u = ENGINE.UNITS[uid]; return (S.start[u.tl] || 0) > ENGINE.LEVEL_OF[uid] ? .7 : 0; }
function tr(uid) { if (!S.skills[uid]) { const p = ENGINE.prior(S, uid, M); S.skills[uid] = { L: p, prior: +p.toFixed(3) }; } return KT.ensure(S.skills[uid]); }
function dimTr(tl, dim) { const k = tl + ":" + dim; if (!S.dims[k]) S.dims[k] = { L: .15, prior: .15 }; return KT.ensure(S.dims[k]); }
const MASTER = () => KT.master(S.pilot);
const isOpen = uid => ENGINE.unitOpen(S, uid, M);
function day(l) { const t = today(); S.days[t] = S.days[t] || {}; return S.days[t][l] = S.days[t][l] || { c: 0, q: 0, d: 0, w: 0, g: 0 }; }
function bump(l, k, xp) { day(l)[k]++; S.xp += xp; save(); }
function streak() {
  const act = x => { const o = S.days[x]; return o && Object.values(o).some(v => v.q + v.c + v.d + v.w + v.g > 0); };
  let n = 0, d = today(); if (!act(d)) d = addDays(d, -1); while (act(d)) { n++; d = addDays(d, -1); } return n;
}
function week() { return Math.floor((new Date(today() + "T12:00:00") - new Date(DATA.start + "T12:00:00")) / 6048e5); }
const myLangs = () => { if (!Array.isArray(S.my) || !S.my.length) S.my = ["ja", "zh", "ko", "fil"]; S.my = S.my.filter(l => LANGS.includes(l)); if (!S.my.includes(S.tl)) S.my.push(S.tl); return S.my; };
function curLevel(l) { let li = 0; DATA[l].levels.forEach((L, i) => { if (ENGINE.levelOpen(S, l, i, M)) li = i; }); return li; }

/* registra uma resposta: todos os modelos gravam a previsão ANTES de ver o resultado; só o piloto decide o que o aluno vê */
function record(it, ok, o = {}) {
  const counted = o.counted === false ? 0 : 1, t = tr(it.skill), c = it.c, preds = KT.predictAll(t, it, c), was = M(it.skill), half = !!(o.hint && ok);
  const last = S.log[S.log.length - 1], cont = last && Date.now() - last.ts < 18e5, sid = cont ? last.sid : Date.now().toString(36), pos = cont ? (last.pos || 0) + 1 : 1;
  if (counted && !half) { const ev = t.ev || (t.ev = { n: 0, d: {}, p: 0 }); if (ok && ev.p != null && ENGINE.isProd(it)) ev.p++; ev.n++; ev.d[it.dim] = (ev.d[it.dim] || 0) + 1; KT.updateAll(t, it, c, ok ? 1 : 0); const d = dimTr(it.tl, it.dim); KT.updateAll(d, it, c, ok ? 1 : 0); d.L = +KT.mastery(d, S.pilot).toFixed(4); }
  t.L = +KT.mastery(t, S.pilot).toFixed(4);
  if (ok && counted) S.solved[it.id] = 1;
  const xp = counted ? GAME.gain(S, it.d, ok, o.hint ? .5 : 1) : 2; S.xp += xp; if (counted) S.lastWrong = !ok;
  day(it.tl).q++;
  S.log.push({ ts: Date.now(), item: it.id, skill: it.skill, lv: it.lv, dim: it.dim, type: it.type, ok: ok ? 1 : 0, counted, w: o.hint ? .5 : 1, c: +c.toFixed(3), d: it.d, hint: o.hint ? 1 : 0, keyed: 0, free: S.free ? 1 : 0, prior: t.prior, lang: "pt", tl: it.tl, mode: o.mode || "free", before: +was.toFixed(3), after: t.L, preds, rt: o.rt || 0, conf: o.conf || undefined, mk: o.marks == null ? undefined : o.marks ? 1 : 0, src: it.src || "bank", sid, pos });
  if (S.log.length > 8000) S.log.splice(0, S.log.length - 8000);
  if (S.share && S.share.on && S.log.length % 15 === 0) setTimeout(() => shareSend(false), 500);
  save(); return { xp, was, now: t.L };
}

/* ---------- questão em tela ---------- */
function ask(it, mode, next) {
  Q = { it, mode, next, opts: ENGINE.options(it, S.log.length + ":" + Date.now()), pick: null, built: [], done: false, ok: false, t0: Date.now(), hint: false, conf: 0, removed: [], explain: "", res: null };
  if (it.type === "order") Q.bank = Q.opts.slice();
}
function grade() {
  const it = Q.it, gate = it.src !== "llm" && !!ENGINE.UNITS[it.skill], was = gate && ENGINE.passed(S, it.skill, M); Q.done = true; Q.marks = null;
  Q.ok = it.type === "type" ? ENGINE.typeOk(it, Q.typed) : it.type === "order" ? ENGINE.orderOk(it, Q.built.map(t => t.label)) : Q.opts[Q.pick].key === ENGINE.answerKey(it);
  if (it.type === "type" && Q.ok) Q.marks = ENGINE.typeMarks(it, Q.typed);
  Q.res = record(it, Q.ok, { hint: Q.hint, rt: Date.now() - Q.t0, conf: Q.conf, mode: Q.mode, marks: Q.marks, counted: it.src !== "llm" });
  if (RUN) { RUN.n++; if (Q.ok) RUN.ok++; }
  if (gate && !was && ENGINE.passed(S, it.skill, M)) toast("Portão aberto: o próximo já pode ser praticado.");
}
const recent = () => S.log.slice(-6).map(r => r.item);
function nextFree() {
  const l = S.tl, uid = ui.unit[l] && ENGINE.UNITS[ui.unit[l]] && ENGINE.UNITS[ui.unit[l]].tl === l ? ui.unit[l] : ENGINE.focus(S, l, M, MASTER()); ui.unit[l] = uid;
  const it = ENGINE.pickIn(S, uid, ENGINE.itemsFor(uid, caps), M, recent()); ask(it, "free", () => { nextFree(); render(); });
  if (it.type === "listen") setTimeout(() => speak(it.say || it.card[0], l), 250);
}
/* fila genérica: revisão de erros, questões do tutor */
function runQueue(kind, title, items, onEnd) {
  RUN = { kind, title, items, i: 0, n: 0, ok: 0, onEnd };
  const step = () => { if (RUN.i >= RUN.items.length) { const r = RUN; RUN = null; Q = null; r.onEnd && r.onEnd(r); return render(); } const it = RUN.items[RUN.i++]; ask(it, kind, step); if (it.type === "listen") setTimeout(() => speak(it.say || it.card[0], it.tl), 250); render(); };
  step();
}
function errorItems(l) { const all = {}; ENGINE.ORDER[l].filter(isOpen).forEach(id => ENGINE.itemsFor(id, caps).forEach(it => { all[it.id] = it; })); return LA.missed(S.log, l, 10).map(m => all[m.item]).filter(Boolean); }

/* ---------- cartões (repetição espaçada, caixas de Leitner) ---------- */
const ckey = (l, d, c) => l + ":" + d + ":" + c;
function dueCards(l) { const t = today(), out = []; for (const d of DATA[l].decks.filter(d => (d.lv || 0) <= curLevel(l))) for (const c of ENGINE.deckCards(l, d)) { const s = S.srs[ckey(l, d.id, c[0])]; if (s && s.d <= t) out.push({ d, c }); } return out; }
function newCard(l) { for (const d of DATA[l].decks.filter(d => (d.lv || 0) <= curLevel(l))) for (const c of ENGINE.deckCards(l, d)) if (!S.srs[ckey(l, d.id, c[0])]) return { d, c }; return null; }
function nextCard() { const due = dueCards(S.tl), p = due.length ? due[Math.floor(Math.random() * due.length)] : newCard(S.tl); ui.card = p ? { d: p.d, c: p.c, open: false } : null; ui.cardLang = S.tl; }
function gradeCard(ok) {
  const l = S.tl, k = ui.card, key = ckey(l, k.d.id, k.c[0]), s = S.srs[key] || { b: 0 };
  s.b = ok ? Math.min(5, s.b + 1) : 1; s.d = ok ? addDays(today(), [1, 3, 7, 14, 30][s.b - 1]) : today(); S.srs[key] = s; bump(l, "c", 3);
  if (SES && SES.left > 0) SES.left--;
  nextCard(); if (!ok && ui.card && ui.card.c[0] === k.c[0] && dueCards(l).length > 1) nextCard();
}

/* ---------- sessão guiada ---------- */
function startSession() { const l = S.tl, plan = ENGINE.sessionPlan(S, l, M, MASTER(), caps, dueCards(l).length); SES = { l, plan, si: -1, t0: Date.now(), n0: S.log.length, left: 0 }; sessionNext(); }
function sessionNext() {
  SES.si++; const st = SES.plan.steps[SES.si]; Q = null; RUN = null;
  if (!st) { SES = null; return go("inicio"); }
  if (st.k === "cards") { SES.left = st.n; nextCard(); if (!ui.card) return sessionNext(); }
  if (st.k === "items") { if (!st.items.length) return sessionNext(); return runQueue("session", st.t, st.items, () => sessionNext()); }
  render();
}

/* ---------- nivelamento (teste adaptativo de comprimento variável; ver engine.js) ---------- */
function startPlacement(l) { S.tl = l; PL = { l, st: ENGINE.catStart(l), done: false }; placementAsk(); }
function placementAsk() { const it = ENGINE.catNext(PL.st); if (!it) return placementEnd(); ask(it, "placement", placementStep); render(); }
function placementStep() { ENGINE.catAnswer(PL.st, Q.it, Q.ok); return ENGINE.catDone(PL.st) ? placementEnd() : placementAsk(); }
function placementEnd() {
  const st = PL.st, li = ENGINE.catLevel(st); S.start[PL.l] = li;
  S.placed[PL.l] = { ts: Date.now(), li, theta: +st.theta.toFixed(2), se: +st.se.toFixed(2), n: st.resp.length, ok: st.resp.filter(r => r[1]).length, rel: +ENGINE.catReliability(st).toFixed(2), dims: st.dims };
  PL.done = true; Q = null; save(); render();
}

/* ---------- importação do resultado preliminar do Wikawise (mandarim) ---------- */
function importWikawise(text) {
  let d; try { d = JSON.parse(text); } catch (e) { return "O texto colado não é um JSON válido."; }
  if (!d || !d.mastery || !Array.isArray(d.log)) return "Este arquivo não parece uma exportação do Wikawise (faltam mastery e log).";
  const by = {}; Object.entries(d.mastery).forEach(([k, v]) => { const m = /^h(\d)u/.exec(k); if (m) (by[m[1]] = by[m[1]] || []).push(v); });
  const levels = {}; let start = 0;
  for (let lv = 1; lv <= 7; lv++) { const a = by[lv] || []; levels[lv] = a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(3) : 0; }
  while (start < 6 && levels[start + 1] >= ENGINE.UNLOCK) start++;
  S.start.zh = Math.max(S.start.zh || 0, start);
  S.base = { src: "wikawise", ts: Date.now(), n: d.log.length, acc: d.log.length ? +(d.log.filter(r => r.ok).length / d.log.length).toFixed(3) : null, levels };
  S.placed.zh = { ts: Date.now(), li: S.start.zh, res: [], src: "wikawise" }; save(); return "";
}

/* ---------- áudio e aviso ---------- */
function speak(text, l) {
  if (!caps.voice) return toast("Este navegador não tem voz sintetizada.");
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/[（(][\s\u3000]*[)）]/g, " ").replace(/\[[^\]]*\]/g, "")); u.lang = DATA[l].tts; u.rate = .85; speechSynthesis.speak(u); } catch (e) { toast("Não foi possível tocar o áudio aqui."); }
}
let tt = 0;
function toast(m) { const t = $("#toast"); if (!t) return; t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 3200); }
function download(name, text) {
  try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; document.body.append(a); a.click(); a.remove(); } catch (e) {}
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast("Arquivo gerado. O conteúdo também foi copiado."), () => toast("Arquivo gerado."));
}
