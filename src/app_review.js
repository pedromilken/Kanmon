/* Kanmon - questionário de revisão para especialistas (#revisao).
   O especialista julga um item por vez: correto e natural, correto mas pouco natural, ou errado; marca opções "erradas"
   que também serviriam, propõe a correção e comenta. As respostas ficam no navegador dele e saem em CSV,
   com o mesmo identificador das planilhas de tools/review.js. Interface em português e em inglês. */
const RKEY = "kanmon-review-v1";
let RV = { who: "", bg: "", ui: "pt", ans: {}, pos: {}, kind: "all", lv: "all", on: false };
try { const r = JSON.parse(localStorage.getItem(RKEY) || "null"); if (r) RV = Object.assign(RV, r, { on: false }); } catch (e) {}
const rvSave = () => { try { localStorage.setItem(RKEY, JSON.stringify(RV)); } catch (e) {} };
const RT = {
  pt: { title: "Revisão por especialistas", lead: "Este questionário é para falantes nativos e professores. Você vê um item por vez e diz se está correto e se soa natural. As respostas ficam neste navegador; ao final, baixe o arquivo e envie a quem pediu a revisão.", name: "Seu nome", bg: "Língua materna e formação (ex.: coreano nativo, professora)", what: "O que revisar", level: "Nível", all: "Tudo", start: "Começar", cont: "Continuar de onde parei", ok: "Correto e natural", odd: "Correto, mas pouco natural", bad: "Errado", fix: "Como deveria ser (correção)", note: "Comentário (opcional)", save: "Salvar e avançar", skip: "Pular", prev: "Anterior", done: "revisados", exp: "Baixar respostas (CSV)", back: "Voltar ao início da revisão", given: "Dada como certa", wrong: "Dadas como erradas. Toque nas que também serviriam:", order: "Ordem pedida ao aluno", alt: "Há outra ordem igualmente natural", pt: "Tradução ou explicação em português", rd: "Leitura", end: "Você chegou ao fim desta seleção.", need: "Escolha um veredito antes de salvar.", needName: "Escreva seu nome antes de começar.", tip: "As traduções estão em português. Se você não lê português, julgue só o texto no idioma e deixe um comentário.", q: { gap: "A resposta certa está certa? Alguma das erradas também serviria?", order: "A frase está correta e é a ordem mais natural?", ex: "A frase está correta e natural? A tradução confere?", rule: "A regra está explicada corretamente?", dlg: "A fala soa natural numa conversa real?", word: "Palavra, leitura e sentido conferem?", sign: "Sinal e leitura conferem?", alpha: "A dica de pronúncia está correta e ajuda um brasileiro?", cult: "Fatos, datas e nomes estão corretos?" } },
  en: { title: "Expert review", lead: "This questionnaire is for native speakers and teachers. You see one item at a time and say whether it is correct and sounds natural. Answers stay in this browser; when you finish, download the file and send it to whoever asked for the review.", name: "Your name", bg: "Native language and background (e.g. native Korean, teacher)", what: "What to review", level: "Level", all: "Everything", start: "Start", cont: "Continue where I stopped", ok: "Correct and natural", odd: "Correct, but unnatural", bad: "Wrong", fix: "How it should read (correction)", note: "Comment (optional)", save: "Save and next", skip: "Skip", prev: "Previous", done: "reviewed", exp: "Download answers (CSV)", back: "Back to review start", given: "Given as correct", wrong: "Given as wrong. Tap any that would also be acceptable:", order: "Order asked of the learner", alt: "Another order is just as natural", pt: "Portuguese translation or explanation", rd: "Reading", end: "You reached the end of this selection.", need: "Choose a verdict before saving.", needName: "Write your name before starting.", tip: "Translations are in Portuguese. If you do not read Portuguese, judge only the text in the language and leave a comment.", q: { gap: "Is the correct answer right? Would any of the wrong ones also work?", order: "Is the sentence correct, and is this the most natural order?", ex: "Is the sentence correct and natural? Does the translation match?", rule: "Is the rule explained correctly?", dlg: "Does the line sound natural in real conversation?", word: "Do word, reading and meaning match?", sign: "Do sign and reading match?", alpha: "Is the pronunciation hint correct and useful for a Brazilian learner?", cult: "Are facts, dates and names correct?" } }
};
const RKL = { pt: { gap: "Questões de completar", order: "Montar a frase", ex: "Exemplos", rule: "Explicações", dlg: "Diálogos", word: "Vocabulário", sign: "Sinais", alpha: "Alfabetização", cult: "Notas culturais" }, en: { gap: "Fill-in questions", order: "Sentence building", ex: "Examples", rule: "Explanations", dlg: "Dialogues", word: "Vocabulary", sign: "Characters", alpha: "Script lessons", cult: "Culture notes" } };
const rvList = l => REVIEW.items(l).filter(it => (RV.kind === "all" || it.k === RV.kind) && (RV.lv === "all" || it.lv === RV.lv));
const rvAns = l => (RV.ans[l] = RV.ans[l] || {});
function vRevisao() {
  const l = S.tl, T = RT[RV.ui], K = RKL[RV.ui], all = REVIEW.items(l), ans = rvAns(l), list = rvList(l), nDone = list.filter(it => ans[it.id] && ans[it.id].v).length, wrap = h => `<div style="--lc:var(--${l})">${h}</div>`;
  const langBtn = `<button class="btn sm" data-rv="ui">${RV.ui === "pt" ? "English" : "Português"}</button>`;
  const bar = `<div class="row"><b>${nDone} / ${list.length} ${T.done}</b>${langBtn}</div><div class="sebar"><i style="width:${list.length ? Math.round(100 * nDone / list.length) : 0}%"></i></div>`;
  if (!RV.on) {
    const kinds = Object.keys(K).filter(k => all.some(it => it.k === k)), total = Object.keys(ans).filter(id => ans[id].v).length;
    return `<h2>${T.title}: ${TL().name.toLowerCase()}</h2><p class="lead">${T.lead}</p>` + wrap(`<p class="anote">${T.tip}</p><div class="card rvcard">
      <label class="fld"><span>${T.name}</span><input type="text" id="rv-who" value="${esc(RV.who)}" maxlength="80"></label>
      <label class="fld"><span>${T.bg}</span><input type="text" id="rv-bg" value="${esc(RV.bg)}" maxlength="120"></label>
      <p class="small muted" style="margin:12px 0 6px">${T.what}</p><div class="chips"><button class="chip" data-rv="kind:all" aria-pressed="${RV.kind === "all"}">${T.all} (${all.length})</button>${kinds.map(k => `<button class="chip" data-rv="kind:${k}" aria-pressed="${RV.kind === k}">${K[k]} (${all.filter(it => it.k === k).length})</button>`).join("")}</div>
      <p class="small muted" style="margin:12px 0 6px">${T.level}</p><div class="chips"><button class="chip" data-rv="lv:all" aria-pressed="${RV.lv === "all"}">${T.all}</button>${DATA[l].levels.map(L => `<button class="chip" data-rv="lv:${L.id}" aria-pressed="${RV.lv === L.id}">${esc(L.t)}</button>`).join("")}</div>
      <div style="margin-top:14px">${bar}</div>
      <div class="row" style="margin-top:14px"><button class="btn pri" data-rv="start">${nDone ? T.cont : T.start}</button>${total ? `<button class="btn" data-rv="export">${T.exp} (${total})</button>` : ""}</div></div>`);
  }
  let i = Math.min(RV.pos[l] || 0, list.length); const it = list[i];
  if (!it) return `<h2>${T.title}</h2>` + wrap(`<div class="card rvcard">${bar}<p style="margin-top:12px">${T.end}</p><div class="row"><button class="btn pri" data-rv="export">${T.exp}</button><button class="btn" data-rv="prev">${T.prev}</button><button class="btn" data-rv="home">${T.back}</button></div></div>`);
  const a = ans[it.id] || {}, v = RV.draft && RV.draft.id === it.id ? RV.draft.v : a.v, alt = RV.draft && RV.draft.id === it.id ? RV.draft.alt : a.alt || [];
  let body = "";
  if (it.k === "gap") body = `<p class="rvpt">${esc(it.pt)}</p><p class="small muted">${T.given}</p><div class="rvtxt" lang="${l}">${esc(it.txt)}</div><p class="small muted" style="margin-top:10px">${T.wrong}</p><div class="chips">${it.wrong.map((w, j) => `<button class="chip" lang="${l}" data-rv="alt:${j}" aria-pressed="${alt.includes(w)}">${esc(w)}</button>`).join("")}</div>${it.note ? `<p class="small muted">${esc(it.note)}</p>` : ""}`;
  else if (it.k === "order") body = `<p class="rvpt">${esc(it.pt)}</p><p class="small muted">${T.order}</p><div class="rvtxt" lang="${l}">${it.w.map(w => `<span class="tokv">${esc(w)}</span>`).join("")}</div><div class="chips" style="margin-top:10px"><button class="chip" data-rv="alt:o" aria-pressed="${alt.includes("outra ordem")}">${T.alt}</button></div>`;
  else if (it.k === "cult" || it.k === "rule") body = `${it.txt ? `<div class="rvtxt sm" lang="${l}">${esc(it.txt)}</div>` : ""}<p class="rvpt">${esc(it.pt)}</p>`;
  else body = `<div class="rvtxt" lang="${l}">${esc(it.txt)}</div>${it.rd ? `<p class="small"><span class="muted">${T.rd}:</span> ${esc(it.rd)}</p>` : ""}<p class="small muted" style="margin-bottom:2px">${T.pt}</p><p class="rvpt">${esc(it.pt)}</p>${it.rule ? `<p class="small muted">${esc(it.rule)}</p>` : ""}${caps.voice && it.txt ? `<button class="btn sm" data-say="${esc(it.txt)}" data-l="${l}">▶</button>` : ""}`;
  return `<h2>${T.title}: ${TL().name.toLowerCase()}</h2>` + wrap(`${bar}<div class="card rvcard" style="margin-top:12px"><div class="row"><span class="pill">${K[it.k]}</span>${it.lv ? `<span class="pill">${esc(it.lv)}</span>` : ""}<span class="pill">${esc(it.gate)}</span><span class="small muted">${i + 1} / ${list.length} · ${esc(it.id)}</span></div>
    <p class="rvq">${T.q[it.k]}</p>${body}
    <div class="rvv">${["ok", "odd", "bad"].map(x => `<button class="btn ${x}" data-rv="v:${x}" aria-pressed="${v === x}">${T[x]}</button>`).join("")}</div>
    <label class="fld"><span>${T.fix}</span><input type="text" id="rv-fix" lang="${l}" value="${esc(a.fix || "")}"></label>
    <label class="fld"><span>${T.note}</span><input type="text" id="rv-note" value="${esc(a.note || "")}"></label>
    <div class="row" style="margin-top:12px"><button class="btn pri" data-rv="save">${T.save}</button><button class="btn" data-rv="skip">${T.skip}</button><button class="btn" data-rv="prev" ${i ? "" : "disabled"}>${T.prev}</button><button class="btn sm" data-rv="home">${T.back}</button></div></div>`);
}
function rvStore(l, it, v, alt) { const fix = ($("#rv-fix") || {}).value || "", note = ($("#rv-note") || {}).value || ""; rvAns(l)[it.id] = { v, alt: alt || [], fix: fix.trim(), note: note.trim(), ts: Date.now() }; RV.draft = null; }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-rv]"); if (!b) return; const l = S.tl, T = RT[RV.ui], [k, x] = b.dataset.rv.split(":"), list = rvList(l), i = Math.min(RV.pos[l] || 0, list.length), it = list[i];
  const keep = () => { const w = $("#rv-who"), g = $("#rv-bg"); if (w) RV.who = w.value.trim(); if (g) RV.bg = g.value.trim(); };
  if (k === "ui") { keep(); RV.ui = RV.ui === "pt" ? "en" : "pt"; }
  else if (k === "kind") { keep(); RV.kind = x; RV.pos[l] = 0; }
  else if (k === "lv") { keep(); RV.lv = x; RV.pos[l] = 0; }
  else if (k === "start") { keep(); if (!RV.who) return toast(T.needName); const ans = rvAns(l), first = rvList(l).findIndex(q => !(ans[q.id] && ans[q.id].v)); RV.pos[l] = first < 0 ? rvList(l).length : first; RV.on = true; }
  else if (k === "home") RV.on = false;
  else if (k === "export") { const who = [RV.who, RV.bg].filter(Boolean).join(" · "); download(`kanmon-revisao-${l}-${(RV.who || "revisor").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`, REVIEW.toCsv(l, rvAns(l), who)); return; }
  else if (k === "prev") { RV.pos[l] = Math.max(0, i - 1); RV.draft = null; }
  else if (k === "skip") { RV.pos[l] = i + 1; RV.draft = null; }
  else if (it && k === "alt") { const cur = (RV.draft && RV.draft.id === it.id ? RV.draft : { id: it.id, v: (rvAns(l)[it.id] || {}).v, alt: ((rvAns(l)[it.id] || {}).alt || []).slice() }), w = x === "o" ? "outra ordem" : it.wrong[+x]; cur.alt = cur.alt.includes(w) ? cur.alt.filter(y => y !== w) : cur.alt.concat(w); RV.draft = cur; const f = $("#rv-fix"), n = $("#rv-note"), fv = f.value, nv = n.value; render(); $("#rv-fix").value = fv; $("#rv-note").value = nv; return; }
  else if (it && k === "v") { const alt = RV.draft && RV.draft.id === it.id ? RV.draft.alt : (rvAns(l)[it.id] || {}).alt || [];
    if (x === "ok" && !alt.length && !$("#rv-fix").value.trim()) { rvStore(l, it, "ok", []); RV.pos[l] = i + 1; }
    else { RV.draft = { id: it.id, v: x, alt }; const fv = $("#rv-fix").value, nv = $("#rv-note").value; render(); $("#rv-fix").value = fv; $("#rv-note").value = nv; $("#rv-fix").focus(); return; } }
  else if (it && k === "save") { const d = RV.draft && RV.draft.id === it.id ? RV.draft : rvAns(l)[it.id]; if (!d || !d.v) return toast(T.need); rvStore(l, it, d.v, d.alt); RV.pos[l] = i + 1; }
  rvSave(); render(); window.scrollTo(0, 0);
});
