/* Kanmon - tela de alfabetização e o bloco "Comece aqui" do início */
const alphaMap = l => (S.alpha[l] = S.alpha[l] || {});
const alphaCount = l => { const a = alphaMap(l), Ls = ALPHA.lessons(l); return [Ls.filter(x => (a[x.id] || 0) >= .8).length, Ls.length]; };
function alphaCardHtml(l, L, c) {
  const main = L.ideo ? c[2] : c[1], sub = L.ideo ? c[1] : c[2];
  return `<div class="acard"><span class="g ${[...c[0]].length > 2 ? "w" : ""}" lang="${l}">${esc(c[0])}</span><b class="lc">${esc(main)}</b><span class="muted small">${esc(sub || "")}</span>${L.audio === false ? "" : `<button class="btn sm" data-say="${esc(L.say ? c[L.say] : c[0])}" data-l="${l}">Ouvir</button>`}</div>`;
}
function vAlfabeto() {
  const l = S.tl, Ls = ALPHA.lessons(l), a = alphaMap(l), [done, tot] = alphaCount(l), wrap = h => `<div style="--lc:var(--${l})">${h}</div>`;
  if (ui.al && ui.al.l === l) { const L = Ls.find(x => x.id === ui.al.id);
    if (L) { const n = ALPHA.items(l, L, caps).length, i = Ls.indexOf(L);
      return `<h2>${esc(L.sec)}: ${esc(L.t)}</h2><p class="lead">Lição ${i + 1} de ${tot}. Primeiro olhe, ouça e repita em voz alta cada sinal. Depois pratique: reconhecer, lembrar e produzir.</p>` + wrap(`${L.note ? `<p class="anote">${esc(L.note)}</p>` : ""}<div class="agrid">${L.cards.map(c => alphaCardHtml(l, L, c)).join("")}</div>
      <div class="row" style="margin-top:16px"><button class="btn pri" data-act="alstart">Praticar esta lição (${n} questões)</button>${L.deck ? `<button class="btn" data-act="alwrite">Treinar os traços na Escrita</button>` : ""}<button class="btn" data-act="alback">Voltar às lições</button></div>
      <p class="small muted" style="margin-top:10px">A lição fica concluída com 80% de acerto. Melhor resultado até agora: ${a[L.id] != null ? pct(a[L.id]) + "%" : "ainda não praticada"}.</p>`); } }
  const next = Ls.find(x => (a[x.id] || 0) < .8), res = ui.alres && ui.alres.l === l ? ui.alres : null, secs = [...new Set(Ls.map(x => x.sec))];
  const resHtml = res ? `<div class="fb ${res.ok / res.n >= .8 ? "" : "no"}" style="margin-bottom:14px"><b>${esc(res.t)}:</b> ${res.ok} de ${res.n} (${pct(res.ok / res.n)}%). ${res.rev ? "" : res.ok / res.n >= .8 ? "Lição concluída." : "Reveja os sinais e pratique de novo para chegar a 80%."}</div>` : "";
  const list = secs.map(sec => `<h3 class="sec">${esc(sec)}</h3><div class="lessons">${Ls.filter(x => x.sec === sec).map(x => { const sc = a[x.id], ok = (sc || 0) >= .8;
    return `<button type="button" class="lesson ${ok ? "ok" : ""} ${next && next.id === x.id ? "next" : ""}" data-al="${x.id}"><span class="st">${ok ? "✓" : Ls.indexOf(x) + 1}</span><span class="pv" lang="${l}">${esc(x.cards.slice(0, 5).map(c => c[0]).join(" "))}</span><span class="nm">${esc(x.t)}</span><span class="pc">${sc != null ? pct(sc) + "%" : x.cards.length + " sinais"}</span></button>`; }).join("")}</div>`).join("");
  return `<h2>Alfabetização em ${TL().name.toLowerCase()}</h2><p class="lead">${esc(ALPHA.intro(l))}</p>` + wrap(`${resHtml}<div class="card"><div class="row"><b>${done} de ${tot} lições concluídas</b><span class="small muted">Cada lição leva de 3 a 6 minutos.</span></div><div class="sebar"><i style="width:${Math.round(100 * done / tot)}%"></i></div>
    <div class="row" style="margin-top:12px">${next ? `<button class="btn pri" data-al="${next.id}">${done ? "Continuar" : "Começar"}: ${esc(next.t)}</button>` : `<span class="pill ok">Alfabetização concluída</span>`}${done ? `<button class="btn" data-act="alreview">Revisão geral (15 questões)</button>` : ""}${S.placed[l] ? "" : `<button class="btn" data-place="${l}">Já sei ler: fazer o nivelamento</button>`}</div></div>${list}`);
}
/* bloco do início: o próximo passo, em ordem */
function startHtml(l) {
  const [done, tot] = alphaCount(l), placed = !!S.placed[l], answered = S.log.some(r => r.tl === l), aOk = done >= tot;
  const st = [["1", "Alfabetização", `${done} de ${tot} lições`, aOk, `<a class="btn sm ${!aOk && !placed ? "pri" : ""}" href="#alfabeto">${done ? "Continuar" : "Começar"}</a>`],
    ["2", "Nivelamento", placed ? "feito: " + DATA[l].levels[S.placed[l].li].t : "de 10 a 24 questões; só para quem já estudou", placed, placed ? "" : `<button class="btn sm ${aOk ? "pri" : ""}" data-place="${l}">Fazer</button>`],
    ["3", "Sessão guiada do dia", "cerca de 15 minutos", false, `<button class="btn sm ${placed || aOk ? "pri" : ""}" data-session="${l}">Iniciar</button>`]];
  return `<h2>Comece aqui: ${DATA[l].name.toLowerCase()}</h2><p class="lead">${answered ? "Siga na ordem; o que já foi feito aparece marcado." : "Nunca estudou este idioma? Comece pela alfabetização. Já estudou? Faça o nivelamento e pule o que já sabe."}</p>
  <ol class="startsteps" style="--lc:var(--${l})">${st.map(s => `<li class="${s[3] ? "done" : ""}"><span class="n">${s[3] ? "✓" : s[0]}</span><span class="tx"><b>${s[1]}</b><span class="small muted">${esc(s[2])}</span></span>${s[4]}</li>`).join("")}</ol>
  <p class="small muted">Depois disso: <a href="#trilha">Trilha</a> mostra os portões, <a href="#arsenal">Arsenal</a> traz a teoria e a cultura, <a href="#pratica">Prática</a> tem os exercícios e os cartões.</p>`;
}
