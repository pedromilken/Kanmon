/* Kanmon - interface: telas e eventos. */
/* menu em cinco grupos; o segundo nível mostra as telas do grupo, com o nome adaptado ao idioma em estudo */
const MENU = [["Início", ["inicio"]], ["Aprender", ["alfabeto", "trilha", "arsenal"]], ["Treinar", ["pratica", "dialogos", "escrita", "tutor"]], ["Acompanhar", ["painel", "tarefas"]], ["Mais", ["ajustes", "sobre"]]], lastIn = {};
const VL = { alfabeto: { ja: "Kana e kanji", zh: "Pinyin e caracteres", ko: "Hangul", fil: "Alfabeto e Baybayin" }, trilha: { ja: "Trilha do JLPT", zh: "Trilha do HSK", ko: "Trilha do TOPIK", fil: "Trilha A1 a C1" }, arsenal: "Gramática e cultura", pratica: "Exercícios e cartões", dialogos: "Diálogos", escrita: { ja: "Escrita: kana e kanji", zh: "Escrita: caracteres", ko: "Escrita: hangul", fil: "Escrita: Baybayin" }, tutor: "Tutor de IA", painel: "Progresso", tarefas: "Tarefas e roteiro", ajustes: "Ajustes", sobre: "Sobre" };
const vlabel = (v, l) => typeof VL[v] === "string" ? VL[v] : VL[v][l] || (DATA[l].menu && DATA[l].menu[v]) || ({ alfabeto: "Alfabeto", trilha: "Trilha", escrita: "Escrita" })[v];
function frame() {
  $("#langs").innerHTML = myLangs().map((l, i, all) => `<span class="ltab${S.tl === l && view !== "idiomas" ? " on" : ""}" style="--lc:var(--${l})"><button type="button" data-lang="${l}" aria-pressed="${S.tl === l && view !== "idiomas"}"><span lang="${l}">${DATA[l].native}</span><small>${DATA[l].name} · ${esc(DATA[l].levels[curLevel(l)].t)}</small></button>${all.length > 1 ? `<button type="button" class="x" data-drop="${l}" title="Tirar ${DATA[l].name} da barra (o progresso fica guardado)" aria-label="Tirar ${DATA[l].name} da barra; o progresso fica guardado">×</button>` : ""}</span>`).join("") + `<button type="button" class="more" data-act="langcat" aria-pressed="${view === "idiomas"}"><span>＋</span><small>Idiomas</small></button>`;
  const l = S.tl, g = MENU.find(m => m[1].includes(view)) || (view === "idiomas" ? ["", []] : MENU[0]); if (g[0]) lastIn[g[0]] = view;
  $("#nav").style.setProperty("--lc", `var(--${l})`); $("#subnav").style.setProperty("--lc", `var(--${l})`);
  $("#nav").innerHTML = MENU.map(m => `<a href="#${lastIn[m[0]] || m[1][0]}" ${m === g ? 'aria-current="page"' : ""}>${m[0]}</a>`).join("");
  $("#subnav").innerHTML = g[1].length > 1 ? g[1].map(v => `<a href="#${v}" ${v === view ? 'aria-current="page"' : ""}>${esc(vlabel(v, l))}</a>`).join("") : "";
  $("#subnav").hidden = g[1].length < 2;
  $("#meter").innerHTML = `<span><b>${streak()}</b>dias seguidos</span><span><b>${S.xp}</b>pontos</span><span><b>${esc(ROLES[GAME.role(S.xp)])}</b>posto</span>`;
}
function gates(l, ids) {
  return `<div class="gates" style="--lc:var(--${l})">` + ids.map(id => { const op = isOpen(id), m = pct(M(id)), n = ENGINE.ORDER[l].indexOf(id);
    return `<button type="button" class="gate ${op ? "" : "locked"} ${M(id) >= MASTER() ? "mastered" : ""}" data-gate="${id}" style="--p:${op ? m : 0}%" title="${op ? "Praticar este portão" : "Abre com 60% no portão anterior"}"><span class="frame"><span class="num" lang="ja">${NUM[n] || n + 1}</span></span><span class="nm">${esc(uname(id))}</span><span class="pc">${op ? m + "% de domínio" : "fechado"}</span>${op && !ENGINE.passed(S, id, M) && S.skills[id] ? `<span class="pc">faltam cerca de ${ENGINE.estimate(S, id, M, S.log)} questões</span>` : ""}</button>`; }).join("") + "</div>";
}
function adviceCtx(l) { const sk = LA.bySkill(S.log, l); return { due: dueCards(l).length, skills: sk, now: Date.now(), name: uname, mastery: M, focus: ENGINE.focus(S, l, M, MASTER()) }; }
function adviceHtml(l) {
  return LA.advise(adviceCtx(l)).map(a => `<li><button class="btn sm" data-adv="${a.k}:${a.id || ""}">Fazer</button><span><b>${esc(a.t)}.</b> <span class="muted">${esc(a.why)}</span></span></li>`).join("");
}

/* ---------- Início ---------- */
function vInicio() {
  const w = week(), wk = w >= 0 && w < 12 ? DATA.weeks[w] : null, l = S.tl;
  const mine = myLangs(), cards = mine.map((x, i) => { const d = day(x), due = dueCards(x).length, li = curLevel(x);
    const goals = Object.keys(GOALS).map(k => { const [name, n] = GOALS[k], done = d[k] >= n; return `<li class="${done ? "done" : ""}"><span class="box">${done ? "✓" : ""}</span>${name}<span class="n">${Math.min(d[k], n)}/${n}</span></li>`; }).join("");
    return `<section class="card" style="--lc:var(--${x})"><div class="lhead"><span class="nat" lang="${x}">${DATA[x].native}</span><span class="muted">${DATA[x].name}</span><span class="pill">${esc(DATA[x].levels[li].t)}</span></div>
      <div class="ladder">${DATA[x].levels.map((L, j) => `<i class="${j < li ? "past" : j === li ? "cur" : ""}" title="${esc(L.t)}"></i>`).join("")}</div>
      <p class="small muted">${wk && wk[i] ? "Foco da semana: " + esc(wk[i]) : esc(DATA[x].levels[li].can)}</p><ul class="goals">${goals}</ul>
      <div class="row"><button class="btn pri" data-session="${x}">Sessão guiada</button>${S.placed[x] ? "" : `<button class="btn" data-place="${x}">Nivelamento</button>`}<span class="pill ${due ? "warn" : "ok"}">${due} ${due === 1 ? "cartão vence" : "cartões vencem"}</span></div></section>`; });
  const adv = adviceHtml(l), openT = S.tasks.filter(t => !t.done).slice(0, 3);
  return `${shareAskHtml()}${PWA.prompt && !standalone() ? `<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="install">Instalar o Kanmon no aparelho</button></div>` : ""}${startHtml(l)}
  <h2>Hoje</h2><p class="lead">${wk ? "Semana " + (w + 1) + " de 12 do roteiro. " : ""}A sessão guiada dura cerca de 15 minutos: revisão espaçada, um ponto novo, prática intercalada e produção.</p>
  <div class="grid">${cards[mine.indexOf(l)]}</div>${mine.length > 1 ? `<h3 class="sec">Meus outros idiomas</h3><div class="grid g3">${cards.filter((c, i) => i !== mine.indexOf(l)).join("")}</div>` : ""}<p class="small" style="margin-top:10px"><a href="#idiomas">Escolher outros idiomas</a></p>
  ${adv ? `<h3 class="sec">O que estudar agora em <span class="lc" style="--lc:var(--${l})">${DATA[l].name.toLowerCase()}</span></h3><ul class="advice">${adv}</ul>` : ""}
  <h3 class="sec">Tarefas abertas</h3>${openT.length ? `<ul class="tasks">${openT.map(taskLi).join("")}</ul>` : `<p class="muted small">Nenhuma tarefa aberta. Crie uma na seção Tarefas.</p>`}`;
}

/* ---------- Trilha ---------- */
function vTrilha() {
  const l = S.tl, pl = S.placed[l];
  const lv = DATA[l].levels.map((L, i) => { const op = ENGINE.levelOpen(S, l, i, M);
    return `<section class="level ${op ? "" : "closed"}"><div class="lvh"><h3>${esc(L.t)}</h3><span class="pill ${op ? "ok" : ""}">${op ? "aberto" : "fechado"}</span></div><p class="small"><b>Exigência:</b> ${esc(L.spec)}</p><p class="small muted">${esc(L.can)}</p>${gates(l, L.u)}</section>`; }).join("");
  return `<h2>Trilha de ${DATA[l].name.toLowerCase()}</h2><p class="lead">A escada segue o nivelamento oficial: ${DATA[l].levels.map(L => L.t).join(", ")}. Um portão libera o seguinte com 60% de domínio e evidência mínima (de 8 a 14 respostas, com ao menos 2 em cada habilidade que ele trabalha). Um nível abre quando 60% dos portões do anterior cumprem isso.</p>
  <div class="card" style="--lc:var(--${l})"><div class="row"><div style="flex:1;min-width:220px"><b>${pl ? "Entrada definida em " + esc(DATA[l].levels[pl.li].t) : "Você ainda não fez o nivelamento"}</b><div class="small muted">${pl ? (pl.src === "wikawise" ? "A partir do seu histórico importado do Wikawise." : `Teste adaptativo: ${pl.ok} acertos em ${pl.n} questões; habilidade estimada ${pl.theta} com erro-padrão ${pl.se} (confiabilidade ${pl.rel}).`) : `Teste adaptativo de ${ENGINE.CAT.MIN} a ${ENGINE.CAT.MAX} questões: cada resposta escolhe a próxima questão, e o teste para quando a estimativa fica precisa o bastante.`}</div></div><button class="btn ${pl ? "" : "pri"}" data-place="${l}">${pl ? "Refazer o nivelamento" : "Fazer o nivelamento"}</button></div></div>
  <div style="--lc:var(--${l})">${lv}</div>`;
}

/* ---------- Arsenal ---------- */
function exHtml(l, e) { const rd = e[2] && S.reading ? `<span class="rd">${esc(e[2])}</span>` : ""; return `<div class="ex"><button class="btn sm" data-say="${esc(e[0])}" data-l="${l}">Ouvir</button><div><span class="o" lang="${l}">${esc(e[0])}</span>${rd}<span class="pt">${esc(e[1])}</span></div></div>`; }
function gpHtml(l, u, j) { const g = u.g[j], id = u.id + "." + j, rd = S.read[id]; return `<div class="gp"><h4>${esc(g.t)}</h4><p>${esc(g.b)}</p>${g.ex.map(e => exHtml(l, e)).join("")}<div class="row"><button class="btn sm" data-read="${id}" ${rd ? "disabled" : ""}>${rd ? "Lido" : "Marcar como lido"}</button></div></div>`; }
function noteHtml(n) { const rd = S.read["c." + n.id]; return `<details class="note"><summary>${esc(n.t)}${rd ? ` <span class="pill ok">lido</span>` : ""}</summary><p>${esc(n.b)}</p><button class="btn sm" data-read="c.${n.id}" ${rd ? "disabled" : ""}>${rd ? "Lido" : "Marcar como lido"}</button></details>`; }
function vArsenal() {
  const l = S.tl, sel = ui.lv[l] == null ? curLevel(l) : ui.lv[l], L = DATA[l].levels[sel];
  const us = L.u.map(id => { const u = ENGINE.UNITS[id]; return `<details class="u" ${id === ENGINE.focus(S, l, M, MASTER()) || L.u.length === 1 ? "open" : ""}><summary><span class="k" lang="ja">${NUM[ENGINE.ORDER[l].indexOf(id)]}</span>${esc(u.t)}<span class="muted small">${esc(u.sub)}</span><span class="pill">${pct(M(id))}%</span></summary>${u.g.map((g, j) => gpHtml(l, u, j)).join("")}<div class="gp"><button class="btn pri" data-gate="${id}">Praticar este portão</button></div></details>`; }).join("");
  const cat = ui.cat[l] || "folclore", notes = DATA[l].culture.filter(n => n.cat === cat).map(noteHtml).join("");
  return `<h2>Arsenal teórico</h2><p class="lead">Gramática, cultura e história de ${DATA[l].name.toLowerCase()}, nível por nível.</p>
  <div style="--lc:var(--${l})"><div class="chips">${DATA[l].levels.map((x, i) => `<button class="chip" data-alv="${i}" aria-pressed="${i === sel}">${esc(x.t)}</button>`).join("")}${l !== "ja" ? `<button class="btn sm" data-act="reading">${S.reading ? "Ocultar" : "Mostrar"} a leitura em letras latinas</button>` : ""}</div>
  <p class="small"><b>Exigência do nível:</b> ${esc(L.spec)} ${esc(L.can)}</p><h3 class="sec">Gramática</h3>${us}
  <h3 class="sec">Cultura, folclore, regiões, religião e história</h3><div class="chips">${Object.keys(DATA.cats).map(k => `<button class="chip" data-ccat="${k}" aria-pressed="${k === cat}">${DATA.cats[k]} (${DATA[l].culture.filter(n => n.cat === k).length})</button>`).join("")}</div>${notes}<h3 class="sec">O que une os idiomas</h3>${DATA.shared.map(noteHtml).join("")}</div>`;
}

/* ---------- questão ---------- */
function qHtml() {
  const it = Q.it, l = it.tl, body = ENGINE.prompt(it);
  let inner;
  if (it.type === "order") inner = `<div class="built" lang="${l}">${Q.built.map((t, i) => `<button class="tok" data-unbuild="${i}" ${Q.done ? "disabled" : ""}>${esc(t.label)}</button>`).join("") || `<span class="muted small">Toque nas palavras na ordem certa.</span>`}</div><div class="bank" lang="${l}">${Q.bank.map((t, i) => `<button class="tok" data-build="${i}" ${Q.done ? "disabled" : ""}>${esc(t.label)}</button>`).join("")}</div>${Q.done ? "" : `<button class="btn pri" data-act="check" ${Q.bank.length ? "disabled" : ""}>Conferir</button>`}`;
  else if (it.type === "type") inner = Q.done ? `<p class="small muted">Você digitou: <b>${esc(Q.typed || "")}</b></p>` : `<form class="row" id="typeform"><input type="text" id="type-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${it.p ? "Escreva no idioma" : "Leitura em letras latinas"}" aria-label="Digite a resposta"><button class="btn pri">Conferir</button></form>`;
  else { const key = ENGINE.answerKey(it), lang = ["script", "read", "mean"].includes(it.type) ? "" : `lang="${l}"`;
    inner = `<div class="opts">${Q.opts.map((o, i) => Q.removed.includes(i) && !Q.done ? "" : `<button class="opt ${Q.done ? (o.key === key ? "right" : Q.pick === i ? "wrong" : "") : ""}" data-opt="${i}" ${Q.done ? "disabled" : ""} ${lang}>${esc(o.label)}</button>`).join("")}</div>`; }
  const tools = Q.done ? "" : `<div class="row tools">${S.conf ? `<span class="small muted">Confiança:</span>${["baixa", "média", "alta"].map((c, i) => `<button class="chip sm" data-conf="${i + 1}" aria-pressed="${Q.conf === i + 1}">${c}</button>`).join("")}` : ""}${it.type !== "order" && it.type !== "type" && Q.opts.length >= 4 && !Q.hint ? `<button class="btn sm" data-act="lens">Pista: tirar 2 opções</button>` : ""}${TUTOR.ready() && it.type !== "listen" ? `<button class="btn sm" data-act="thint">Pista do tutor</button>` : ""}</div>`;
  const fb = Q.done ? `<div class="fb ${Q.ok ? "" : "no"}"><b>${Q.ok ? "Certo." : "Ainda não."}</b> Resposta: <span lang="${l}">${esc(ENGINE.answerText(it))}</span>. ${esc((it.q && it.q.e) || "")}${Q.ok && Q.marks === false ? ` <b>Atenção ao tom ou ao acento:</b> você escreveu ${esc(Q.typed)}. Valeu como acerto, mas confira os sinais.` : ""}${it.src === "llm" ? "" : ` <span class="muted small">Domínio do portão: ${pct(Q.res.was)}% → ${pct(Q.res.now)}%${Q.hint && Q.ok ? " (acerto com pista não conta como evidência)" : ""}.</span>`}</div>
    <div class="row" style="margin-top:12px"><button class="btn pri" data-act="next">Continuar</button><button class="btn" data-say="${esc(it.say || (it.type === "order" ? it.q.w.join(["ja", "zh"].includes(l) ? "" : " ") : it.type === "gap" ? it.q.o[0] : it.card[0]))}" data-l="${l}">Ouvir</button>${TUTOR.ready() ? `<button class="btn" data-act="texplain">Explicar com o tutor</button>` : ""}</div>` : "";
  return `<div class="card qcard"><div class="row"><span class="pill">${it.p ? "Escreva a palavra" : TYPE_LABEL[it.type]}</span><span class="pill">${DIM_LABEL[it.dim]}</span>${it.src === "llm" ? `<span class="pill warn">gerada por IA, não conta no modelo</span>` : ""}</div>
    ${it.type === "listen" ? `<div class="qtext"><button class="btn" data-say="${esc(it.say || it.card[0])}" data-l="${l}">Ouvir de novo</button></div>` : `<div class="qtext ${[...body].length > 8 ? "long" : [...body].length <= 4 && ["script", "read", "type"].includes(it.type) && !it.p && !DATA[l].latin ? "big" : ""}" ${["script", "read", "mean", "dlg", "type"].includes(it.type) && !it.p ? `lang="${l}"` : ""}>${esc(body)}</div>`}${inner}${tools}${fb}${Q.explain ? `<div class="tutorbox">${esc(Q.explain)}</div>` : ""}</div>`;
}
function cardHtml() {
  const l = S.tl, k = ui.card;
  if (!k) return `<div class="card flash"><p>Todos os cartões de ${TL().name.toLowerCase()} estão em dia.</p>${SES ? `<button class="btn pri" data-act="sesnext">Seguir</button>` : ""}</div>`;
  return `<div class="card flash"><span class="pill">${esc(k.d.t)}</span><div class="f ${k.d.word ? "w" : ""}" lang="${l}">${esc(k.c[0])}</div><div class="b">${k.open ? `<div class="lc big">${esc(k.c[1])}</div><div class="muted">${esc(k.c[2])}</div>` : ""}</div>
    <div class="row center">${k.open ? `<button class="btn" data-card="0">Errei</button><button class="btn pri" data-card="1">Lembrei</button>` : `<button class="btn" data-say="${esc(k.c[0])}" data-l="${l}">Ouvir</button><button class="btn pri" data-act="flip">Mostrar a resposta</button>`}</div>
    <p class="small muted">${dueCards(l).length} vencem hoje. Cada acerto empurra o cartão para 1, 3, 7, 14 e 30 dias.</p></div>`;
}

/* ---------- Prática (livre, sessão guiada, nivelamento, filas) ---------- */
function vPratica() {
  const l = S.tl, wrap = h => `<div style="--lc:var(--${l})">${h}</div>`;
  if (PL) {
    if (PL.done) { const p = S.placed[PL.l]; return `<h2>Nivelamento concluído</h2>` + wrap(`<div class="card"><p>Sua entrada em ${DATA[PL.l].name.toLowerCase()} fica em <b>${esc(DATA[PL.l].levels[p.li].t)}</b>.</p><p class="small muted">${p.ok} acertos em ${p.n} questões. Habilidade estimada: ${p.theta} na escala do teste, com erro-padrão ${p.se} (confiabilidade ${p.rel}). Por dimensão: ${Object.keys(p.dims).map(d => DIM_LABEL[d] + " " + p.dims[d]).join(", ")}.</p><p class="small muted">Os portões abaixo desse nível ficam abertos e começam com 70% de domínio estimado. Este é o seu resultado inicial; o Painel mostra o avanço a partir dele.</p><div class="row"><button class="btn pri" data-act="plend">Ver a trilha</button></div></div>`); }
    { const st = PL.st, n = st.resp.length; return `<h2>Nivelamento de ${DATA[PL.l].name.toLowerCase()}</h2><p class="lead">Questão ${n + 1}. O teste tem de ${ENGINE.CAT.MIN} a ${ENGINE.CAT.MAX} questões e para quando o erro-padrão da estimativa chega a ${ENGINE.CAT.SE.toFixed(2).replace(".", ",")}; agora está em ${st.se.toFixed(2).replace(".", ",")}. Responda sem consulta; chutar distorce a entrada.</p><div class="sebar"><i style="width:${Math.min(100, Math.round(100 * (ENGINE.CAT.SD - st.se) / (ENGINE.CAT.SD - ENGINE.CAT.SE)))}%"></i></div>` + wrap(qHtml()); }
  }
  if (SES) { const st = SES.plan.steps[SES.si], bar = `<ol class="steps">${SES.plan.steps.map((s, i) => `<li class="${i < SES.si ? "past" : i === SES.si ? "cur" : ""}">${esc(s.t)}</li>`).join("")}</ol><p class="small muted why">${esc(st.why)}</p>`;
    let body = "";
    if (st.k === "cards") body = SES.left > 0 ? cardHtml() : `<div class="card"><p>Revisão concluída.</p><button class="btn pri" data-act="sesnext">Seguir</button></div>`;
    else if (st.k === "theory") body = `<div class="card">${gpHtml(l, ENGINE.UNITS[st.uid], st.gi)}<div class="row"><button class="btn pri" data-act="sestheory">Li e entendi</button></div></div>`;
    else if (st.k === "items") body = Q ? qHtml() : "";
    else { const rows = S.log.slice(SES.n0), ok = rows.filter(r => r.ok).length; body = `<div class="card"><h3>Sessão concluída</h3><p>${rows.length} questões, ${rows.length ? pct(ok / rows.length) : 0}% de acerto, ${Math.max(1, Math.round((Date.now() - SES.t0) / 6e4))} min. Domínio do portão ${esc(uname(SES.plan.focus))}: ${pct(M(SES.plan.focus))}%.</p><div class="row"><button class="btn pri" data-act="sesend">Encerrar</button><button class="btn" data-act="tutorclose">Falar com o tutor sobre o que ficou difícil</button></div></div>`; }
    return `<h2>Sessão guiada de ${DATA[SES.l].name.toLowerCase()}</h2>` + wrap(bar + body + `<div class="row" style="margin-top:14px"><button class="btn sm" data-act="sesquit">Sair da sessão</button></div>`);
  }
  if (RUN) return `<h2>${esc(RUN.title)}</h2><p class="lead">Questão ${RUN.i} de ${RUN.items.length}.</p>` + wrap((Q ? qHtml() : "") + `<div class="row" style="margin-top:14px"><button class="btn sm" data-act="runquit">Sair</button></div>`);
  const cur = ui.unit[l] && ENGINE.UNITS[ui.unit[l]] && ENGINE.UNITS[ui.unit[l]].tl === l ? ui.unit[l] : ENGINE.focus(S, l, M, MASTER()); ui.unit[l] = cur;
  const pli = ENGINE.LEVEL_OF[cur], lvChips = `<p class="small muted" style="margin:0 0 4px">Nível</p><div class="chips">${DATA[l].levels.map((L, i) => `<button class="chip" data-plv="${i}" aria-pressed="${i === pli}">${esc(L.t)}${ENGINE.levelOpen(S, l, i, M) ? "" : " · fechado"}</button>`).join("")}</div><p class="small muted" style="margin:6px 0 4px">Portão</p>`;
  const chips = lvChips + DATA[l].levels[pli].u.map(id => `<button class="chip" data-unit="${id}" aria-pressed="${id === cur}"><span lang="ja">${NUM[ENGINE.ORDER[l].indexOf(id)]}</span> ${esc(uname(id))}${isOpen(id) ? "" : " · fechado"}</button>`).join("");
  const errs = errorItems(l).length;
  const modes = `<div class="row" style="margin-bottom:10px"><button class="chip" data-mode="q" aria-pressed="${ui.mode === "q"}">Questões</button><button class="chip" data-mode="c" aria-pressed="${ui.mode === "c"}">Cartões</button><button class="btn sm" data-session="${l}">Sessão guiada</button><button class="btn sm" data-act="errors" ${errs ? "" : "disabled"}>Rever meus erros (${errs})</button>${TUTOR.ready() ? `<button class="btn sm" data-act="tgen">Gerar 5 questões com o tutor</button>` : ""}</div>`;
  let body;
  if (ui.mode === "c") { if (ui.card === undefined || ui.cardLang !== l) nextCard(); body = cardHtml(); }
  else { if (!Q || Q.it.tl !== l || Q.it.skill !== cur || Q.mode !== "free") nextFree(); body = qHtml(); }
  const ev = ENGINE.evidence(S, cur), est = ENGINE.estimate(S, cur, M, S.log), evline = `${isOpen(cur) ? "" : `<p class="anote small">Este portão ainda está fechado na Trilha. Você pode treinar aqui à vontade: o que acertar já conta para o domínio dele, mas a Trilha continua abrindo na ordem.</p>`}<p class="small muted evl">Portão ${esc(uname(cur))}: ${pct(M(cur))}% de domínio; evidência ${Math.min(ev.n, ev.need)} de ${ev.need} respostas${ev.missD.length ? ", faltando " + ev.missD.map(x => x.miss + " de " + DIM_LABEL[x.d].toLowerCase()).join(" e ") : ""}${ev.missP ? `; falta acertar ${ev.missP} de escrever ou montar` : ""}. ${ENGINE.passed(S, cur, M) ? "O portão seguinte já está liberado." : est >= 60 ? "No ritmo atual, mais de 60 questões para liberar o seguinte: vale reler a teoria." : "Estimativa: cerca de " + est + " questões para liberar o seguinte."}</p>`;
  return `<h2>Prática</h2><p class="lead">A próxima questão fica perto do seu domínio atual. Hoje: ${day(l).q} questões e ${day(l).c} cartões em ${TL().name.toLowerCase()}.</p>` + wrap(`<div class="chips">${chips}</div>${modes}${ui.mode === "q" ? evline : ""}${body}`);
}

/* ---------- Diálogos ---------- */
function vDialogos() {
  const l = S.tl, ds = TL().dialogs, d = ds[ui.dlg] || ds[0];
  const lines = d.l.map((x, i) => { const hide = ui.role && x[0] === "B" && !ui.shown[i], rd = x[3] && S.reading ? `<span class="rd">${esc(x[3])}</span>` : "";
    return `<div class="line ${x[0]}"><span class="who">${x[0] === "B" ? "Eu" : "A"}</span><div class="bub ${hide ? "hidden" : ""}"><span class="o" lang="${l}">${esc(x[1])}</span>${rd}<span class="pt">${esc(x[2])}</span><div class="row" style="margin-top:6px">${hide ? `<button class="btn sm" data-reveal="${i}">Revelar a minha fala</button>` : `<button class="btn sm" data-say="${esc(x[1])}" data-l="${l}">Ouvir</button>${caps.sr ? `<button class="btn sm" data-speak="${i}">Falar</button>` : ""}`}</div><span class="small muted" id="sr${i}" role="status"></span></div></div>`; }).join("");
  return `<h2>Diálogos</h2><p class="lead">Ouça, depois faça o papel B: sua fala fica borrada, você a diz em voz alta a partir da tradução e só então revela. Para conversar livremente, use o modo Conversa do tutor.</p>
  <div style="--lc:var(--${l})"><div class="chips">${ds.map((x, i) => `<button class="chip" data-dlg="${i}" aria-pressed="${i === ui.dlg}">${esc(x.t)}</button>`).join("")}</div>
  <div class="row" style="margin-bottom:12px"><button class="chip" data-act="role" aria-pressed="${ui.role}">Fazer o papel B</button><button class="btn sm" data-act="playall">Ouvir tudo</button>${l !== "ja" ? `<button class="btn sm" data-act="reading">${S.reading ? "Ocultar" : "Mostrar"} a leitura</button>` : ""}${TUTOR.ready() ? `<button class="btn sm" data-act="troleplay">Continuar esta cena com o tutor</button>` : ""}</div>
  <div class="dlg">${lines}</div><div class="row" style="margin-top:16px"><button class="btn pri" data-act="dlgdone">Concluí este diálogo</button><span class="muted small">Concluídos hoje: ${day(l).d}</span></div></div>`;
}

/* ---------- Escrita ---------- */
function vEscrita() {
  const l = S.tl, decks = TL().decks, di = ui.deck[l] || 0, deck = decks[di], cs = ENGINE.deckCards(l, deck), ci = Math.min(ui.ch[l + di] || 0, cs.length - 1), c = cs[ci];
  const st = l === "ja" && !deck.word ? STROKES[c[0]] : null;
  const so = st ? `<svg class="so" viewBox="0 0 109 109" data-k="${ui.so}" aria-label="Ordem dos traços">${st.map((p, i) => `<path d="${p}" pathLength="1" style="--i:${i}"></path>`).join("")}</svg><p class="small muted">${st.length} ${st.length === 1 ? "traço" : "traços"}. <button class="btn sm" data-act="replay">Repetir a animação</button></p>`
    : `<p class="small muted">${l === "ja" ? "A animação dos traços existe para sinais isolados." : "Para este idioma há o modelo em cinza; a animação da ordem dos traços existe só para o japonês nesta versão."}</p>`;
  return `<h2>Escrita</h2><p class="lead">Cubra o modelo em cinza, depois esconda o modelo e escreva de memória, dizendo o som em voz alta.</p>
  <div style="--lc:var(--${l})"><div class="chips">${decks.map((d, i) => `<button class="chip" data-deck="${i}" aria-pressed="${i === di}">${esc(d.t)}</button>`).join("")}</div>
  <div class="wwrap"><div><div class="pad" id="pad"><div class="model ${deck.word ? "w" : ""}" lang="${l}" ${ui.model ? "" : "hidden"}>${esc(c[0])}</div><canvas id="cv"></canvas></div>
    <div class="row" style="margin-top:10px"><button class="btn" data-act="clear">Limpar</button><button class="btn" data-act="model">${ui.model ? "Esconder" : "Mostrar"} o modelo</button><button class="btn" data-act="padscore">Conferir o traçado</button><button class="btn pri" data-act="wrote">Escrevi, próximo</button></div><p class="small" id="padres" role="status" data-n="${st ? st.length : 0}"></p></div>
  <div><div class="card"><div class="row"><span class="bigc" lang="${l}">${esc(c[0])}</span><div><b class="lc">${esc(c[1])}</b><div class="muted">${esc(c[2])}</div></div><button class="btn sm" data-say="${esc(c[0])}" data-l="${l}">Ouvir</button></div>${so}</div>
    <p class="small muted" style="margin:12px 0 6px">Escritos hoje: ${day(l).w}. Escolha outro sinal:</p><div class="strip">${cs.map((x, i) => `<button class="cbtn ${deck.word ? "w" : ""}" data-ch="${i}" aria-pressed="${i === ci}" lang="${l}">${esc(x[0])}</button>`).join("")}</div></div></div></div>`;
}
function initPad() {
  const cv = $("#cv"); if (!cv) return; const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr;
  const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr); ctx.lineCap = ctx.lineJoin = "round"; ctx.lineWidth = Math.max(5, r.width / 38); ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#15223a";
  PAD.strokes = 0; { const pr = $("#padres"); if (pr) pr.textContent = ""; }
  let on = false; const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => { on = true; PAD.strokes++; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .1, y + .1); ctx.stroke(); };
  cv.onpointermove = e => { if (!on) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); }; cv.onpointerup = cv.onpointercancel = () => { on = false; };
}

/* Conferência do traçado: compara a forma desenhada com a forma do sinal na fonte, numa grade de 64 x 64.
   Cobertura: quanto do sinal foi traçado (tolerância de duas casas). Precisão: quanto do traço cai sobre o sinal (uma casa).
   Calibrado com os traços do KanjiVG sobre a fonte: o próprio sinal fica perto de 0,88; um sinal bem diferente, abaixo de 0,75.
   A medida vê se a forma está completa e no lugar; não separa sinais parecidos (あ e お, por exemplo).
   No japonês também compara a quantidade de traços com a do KanjiVG. Não confere a ordem nem a direção dos traços. */
const PAD = { strokes: 0 };
function padGrid(cv, N) { const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data, g = new Uint8Array(N * N), cw = cv.width / N, ch = cv.height / N;
  for (let y = 0; y < cv.height; y += 2) for (let x = 0; x < cv.width; x += 2) if (d[(y * cv.width + x) * 4 + 3] > 60) g[Math.min(N - 1, Math.floor(y / ch)) * N + Math.min(N - 1, Math.floor(x / cw))] = 1; return g; }
function padNear(g, N, i, t) { const x = i % N, y = (i - x) / N; for (let dy = -t; dy <= t; dy++) for (let dx = -t; dx <= t; dx++) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < N && b < N && g[b * N + a]) return true; } return false; }
function padScore() {
  const cv = $("#cv"), md = $("#pad .model"), out = $("#padres"); if (!cv || !md || !out) return;
  const N = 64, user = padGrid(cv, N), cs = getComputedStyle(md), off = document.createElement("canvas"); off.width = cv.width; off.height = cv.height;
  const c = off.getContext("2d"), k = cv.width / cv.getBoundingClientRect().width; c.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * k}px ${cs.fontFamily}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#000"; c.fillText(md.textContent, off.width / 2, off.height / 2);
  const model = padGrid(off, N); let mu = 0, mn = 0, uu = 0, un = 0;
  for (let i = 0; i < N * N; i++) { if (model[i]) { mn++; if (padNear(user, N, i, 2)) mu++; } if (user[i]) { un++; if (padNear(model, N, i, 1)) uu++; } }
  if (!un) return void (out.textContent = "Escreva o sinal antes de conferir.");
  if (!mn) return void (out.textContent = "Não foi possível ler o modelo neste navegador.");
  const cov = mu / mn, prec = uu / un, f = cov + prec ? 2 * cov * prec / (cov + prec) : 0, exp = +out.dataset.n;
  const sOk = !exp || PAD.strokes === exp, verdict = f >= .82 && sOk ? "Forma muito próxima do modelo." : f >= .82 ? "A forma está próxima, mas a quantidade de traços não bate." : f >= .68 ? "Quase: confira as partes que faltaram ou sobraram." : "Ainda longe do modelo: cubra o cinza devagar e tente de novo.";
  out.textContent = `${verdict} Cobertura do sinal: ${pct(cov)}%. Traço dentro do sinal: ${pct(prec)}%.` + (exp ? ` Traços: você fez ${PAD.strokes}; o sinal tem ${exp}.` : "") + " A conferência olha a forma, não a ordem dos traços, e não separa sinais parecidos.";
  return f;
}
/* Fala: reconhecimento de voz do navegador, quando existe. Mostra o que foi entendido e a semelhança com a frase.
   É um apoio para autoavaliação: não entra no modelo do aluno, porque o erro pode ser do reconhecedor. */
function simText(a, b) { const n = s => String(s).toLowerCase().normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, ""); a = n(a); b = n(b); if (!a || !b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const cur = [i]; for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return 1 - prev[b.length] / Math.max(a.length, b.length); }
function listen(text, l, out) {
  if (!SR) return toast("Este navegador não tem reconhecimento de voz. No Chrome e no Safari ele costuma existir.");
  try { const r = new SR(); r.lang = DATA[l].tts; r.interimResults = false; r.maxAlternatives = 3; out.textContent = "Ouvindo… fale agora.";
    r.onresult = e => { const alts = Array.from(e.results[0]).map(a => a.transcript), best = alts.map(t => [simText(t, text), t]).sort((a, b) => b[0] - a[0])[0];
      out.textContent = `Entendi: ${best[1]} (${pct(best[0])}% de semelhança). ` + (best[0] >= .8 ? "Muito bom." : l === "ja" ? "O reconhecedor escreve com kanji; se o som bateu, a diferença pode ser só de escrita." : "Ouça o modelo e repita."); };
    r.onerror = e => { out.textContent = e.error === "not-allowed" ? "O microfone foi bloqueado. Libere o acesso nas permissões do navegador." : "Não consegui ouvir. Tente de novo."; };
    r.start(); } catch (e) { out.textContent = "Não foi possível iniciar o microfone aqui."; }
}

/* ---------- Tutor ---------- */
const TMODES = { chat: "Dúvida", roleplay: "Conversa", correct: "Corrigir frase" };
function vTutor() {
  const l = S.tl;
  if (!TUTOR.ready()) return `<h2>Tutor de IA</h2><div class="card"><p>O tutor usa um modelo de linguagem com a sua própria chave. Ela fica só neste navegador e vai direto ao provedor escolhido.</p><p class="small muted">Sem o tutor, toda questão mantém a explicação autoral e a ferramenta funciona por inteiro.</p><div class="row"><a class="btn pri" href="#ajustes">Configurar em Ajustes</a></div></div>`;
  const prof = ENGINE.profile(S, l, M, S.log);
  const msgs = ui.chat.map(m => `<div class="msg ${m.role}"><span class="who">${m.role === "user" ? "Eu" : "IA"}</span><div class="bub">${esc(m.content).replace(/\n/g, "<br>")}</div></div>`).join("");
  return `<h2>Tutor de IA</h2><p class="lead">O tutor recebe o seu modelo de aluno em ${TL().name.toLowerCase()}: nível ${esc(prof.level)}${prof.weakest.length ? ", com atenção a " + prof.weakest.map(w => esc(w.t)).join(", ") : ""}. Ele explica e conversa; a nota vem sempre da chave das questões.</p>
  <div style="--lc:var(--${l})"><div class="chips">${Object.keys(TMODES).map(k => `<button class="chip" data-tmode="${k}" aria-pressed="${ui.tmode === k}">${TMODES[k]}</button>`).join("")}${ui.tmode === "roleplay" ? `<select id="tutor-scene" aria-label="Cena">${TL().dialogs.map((d, i) => `<option value="${i}" ${i === ui.scene ? "selected" : ""}>${esc(d.t)}</option>`).join("")}</select>` : ""}<button class="btn sm" data-act="tclear">Limpar a conversa</button></div>
  <div class="chat" id="chat">${msgs || `<p class="muted small">${ui.tmode === "chat" ? "Pergunte sobre gramática, vocabulário, cultura ou história." : ui.tmode === "roleplay" ? "Escolha a cena e escreva a primeira fala, ou peça ao tutor que comece." : "Escreva uma frase no idioma para receber a correção comentada."}</p>`}${ui.busy ? `<p class="muted small">O tutor está respondendo.</p>` : ""}</div>
  <form class="tform" id="tutorform"><input type="text" id="tutor-in" maxlength="600" placeholder="Escreva aqui" aria-label="Mensagem ao tutor" autocomplete="off"><button class="btn pri" ${ui.busy ? "disabled" : ""}>Enviar</button></form></div>`;
}
async function tutorSend(text) {
  const l = S.tl, prof = ENGINE.profile(S, l, M, S.log);
  const sys = ui.tmode === "roleplay" ? TUTOR.SYS.roleplay(l, prof, TL().dialogs[ui.scene].t) : ui.tmode === "correct" ? TUTOR.SYS.correct(l, prof) : TUTOR.SYS.chat(l, prof);
  ui.chat.push({ role: "user", content: text }); ui.busy = true; render();
  try { const a = await TUTOR.chat(sys, ui.chat.slice(-12)); ui.chat.push({ role: "assistant", content: a }); } catch (e) { ui.chat.pop(); toast("Tutor indisponível: " + e.message); }
  ui.busy = false; render(); const c = $("#chat"); if (c) c.scrollTop = c.scrollHeight;
}
async function tutorOnItem(kind) {
  const it = Q.it, l = it.tl, prof = ENGINE.profile(S, l, M, S.log), info = { q: ENGINE.prompt(it) || it.card[0], opts: Q.opts.map(o => o.label).join(" | "), answer: ENGINE.answerText(it), given: it.type === "order" ? Q.built.map(t => t.label).join(" ") : Q.pick != null ? Q.opts[Q.pick].label : "" };
  if (kind === "hint") Q.hint = true;
  Q.explain = "O tutor está respondendo."; render();
  try { Q.explain = await TUTOR.chat(TUTOR.SYS[kind](l, prof, info), [{ role: "user", content: kind === "hint" ? "Preciso de uma pista." : "Explique esta questão." }]); } catch (e) { Q.explain = "Tutor indisponível: " + e.message; }
  render();
}
async function tutorGenerate() {
  const l = S.tl, uid = ui.unit[l], u = ENGINE.UNITS[uid], prof = ENGINE.profile(S, l, M, S.log); toast("O tutor está gerando as questões.");
  try { const txt = await TUTOR.chat(TUTOR.SYS.generate(l, prof, u, 5), [{ role: "user", content: "Gere as questões." }]), qs = TUTOR.parseItems(txt, l);
    if (!qs.length) return toast("Nenhuma questão passou na validação de formato e de escrita. Tente de novo.");
    runQueue("llm", "Prática gerada pelo tutor", qs.map((q, i) => ({ id: `llm:${uid}:${Date.now()}:${i}`, skill: uid, tl: l, lv: ENGINE.LEVEL_OF[uid] + 1, type: "gap", dim: "grammar", d: 2, c: .25, q, src: "llm" })), r => toast(`Prática do tutor: ${r.ok} de ${r.n}. Essas respostas não alteram o seu modelo.`));
  } catch (e) { toast("Tutor indisponível: " + e.message); }
}

/* ---------- Tarefas ---------- */
function taskLi(t) { return `<li class="${t.done ? "done" : ""}"><input type="checkbox" id="t-${t.id}" data-task="${t.id}" ${t.done ? "checked" : ""} aria-label="Concluir"><span class="t">${esc(t.t)}</span>${t.l ? `<span class="pill" style="border-color:var(--${t.l});color:var(--${t.l})">${DATA[t.l].name}</span>` : ""}<button class="btn sm" data-del="${t.id}">Excluir</button></li>`; }
function vTarefas() {
  const w = week();
  return `<h2>Tarefas</h2><p class="lead">Lições de casa, páginas do caderno, provas. O roteiro de 12 semanas vem depois, com a semana atual em destaque.</p>
  <form class="tform" id="tform"><input type="text" id="task-text" placeholder="Ex.: caderno de exercícios, lição 3" maxlength="140" aria-label="Nova tarefa"><select id="task-lang" aria-label="Idioma da tarefa"><option value="">Geral</option>${LANGS.map(l => `<option value="${l}">${DATA[l].name}</option>`).join("")}</select><button class="btn pri">Adicionar</button></form>
  ${S.tasks.length ? `<ul class="tasks">${S.tasks.slice().sort((a, b) => a.done - b.done).map(taskLi).join("")}</ul>` : `<p class="muted" style="margin:14px 0">Nenhuma tarefa ainda.</p>`}
  <h3 class="sec">Roteiro de 12 semanas</h3><div class="tw"><table><thead><tr><th>Semana</th><th>Japonês</th><th>Mandarim</th><th>Coreano</th><th>Tagalo</th></tr></thead><tbody>${DATA.weeks.map((r, i) => `<tr class="${i === w ? "now" : ""}"><td class="nw">${i + 1}${i === w ? " (atual)" : ""}</td>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

/* ---------- Painel (learning analytics) ---------- */
function svgLine(pts, w = 320, h = 120, ymax = 1) {
  const p = pts.filter(q => q.y != null); if (p.length < 2) return `<p class="muted small">Ainda não há dados suficientes para este gráfico.</p>`;
  const xs = i => 28 + i * (w - 40) / (pts.length - 1), ys = v => 8 + (1 - v / ymax) * (h - 30);
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img">${[0, .5, 1].map(g => `<line x1="28" x2="${w - 8}" y1="${ys(g * ymax)}" y2="${ys(g * ymax)}" class="grid"/><text x="24" y="${ys(g * ymax) + 3}" class="ax" text-anchor="end">${Math.round(g * ymax * 100)}%</text>`).join("")}
    <polyline class="ln" points="${pts.map((q, i) => q.y == null ? "" : xs(i) + "," + ys(q.y)).join(" ")}"/>${pts.map((q, i) => q.y == null ? "" : `<circle class="pt" cx="${xs(i)}" cy="${ys(q.y)}" r="3"><title>${esc(q.t)}</title></circle>`).join("")}
    ${pts.map((q, i) => i % Math.ceil(pts.length / 6) === 0 ? `<text x="${xs(i)}" y="${h - 4}" class="ax" text-anchor="middle">${esc(q.x)}</text>` : "").join("")}</svg>`;
}
function vPainel() {
  const l = S.tl, log = S.log, sm = LA.summary(log, l), all = LA.summary(log);
  const tiles = [[sm.n, "questões respondidas"], [sm.acc == null ? "sem dados" : pct(sm.acc) + "%", "de acerto"], [sm.rt == null ? "sem dados" : (sm.rt / 1000).toFixed(1) + " s", "tempo mediano por questão"], [sm.minutes + " min", "em " + sm.days + (sm.days === 1 ? " dia de estudo" : " dias de estudo")]].map(t => `<div class="tile"><b>${t[0]}</b><span>${t[1]}</span></div>`).join("");
  const pl = S.placed[l], gain = LA.gain(log, l, M).sort((a, b) => ENGINE.ORDER[l].indexOf(a.skill) - ENGINE.ORDER[l].indexOf(b.skill));
  const gainRows = gain.map(g => `<tr><td>${esc(uname(g.skill))}</td><td class="num">${pct(g.before)}%</td><td class="num">${pct(g.now)}%</td><td><div class="gbar"><i style="left:${pct(Math.min(g.before, g.now))}%;width:${Math.abs(pct(g.now) - pct(g.before))}%" class="${g.now >= g.before ? "up" : "down"}"></i></div></td><td class="num">${g.n}</td></tr>`).join("");
  const lc = LA.learningCurve(log, l).map(b => ({ x: b.opp, y: b.err, t: `Oportunidade ${b.opp}: ${b.err == null ? "sem dados" : pct(b.err) + "% de erro"} em ${b.n} respostas` }));
  const ms = LA.modelScores(log, l), names = { elo: "Elo/Rasch (piloto)", irt: "TRI 3PL", bkt: "BKT", pfa: "PFA", afm: "AFM" };
  const mrows = ms.map(m => `<tr><td>${names[m.k] || m.k}${m.k === S.pilot ? "" : ` <span class="muted small">sombra</span>`}</td>${m.n ? `<td class="num">${m.brier.toFixed(3)}</td><td class="num">${m.logloss.toFixed(3)}</td><td class="num">${m.auc == null ? "n/d" : m.auc.toFixed(3)}</td><td class="num">${pct(m.acc)}%</td>` : `<td colspan="4" class="muted">sem dados</td>`}</tr>`).join("");
  const cal = LA.calibration(log, S.pilot, l).map(b => ({ x: pct(b.lo) + "-" + pct(b.hi), y: b.obs, t: `Previsto ${b.pred == null ? "n/d" : pct(b.pred) + "%"}, observado ${b.obs == null ? "n/d" : pct(b.obs) + "%"} (${b.n})` }));
  const conf = LA.confidence(log, l), cn = ["baixa", "média", "alta"], dims = LA.byDim(log, l), miss = LA.missed(log, l), daily = LA.daily(log.filter(r => r.tl === l), 14, Date.now()), mx = Math.max(1, ...daily.map(d => d.n));
  return `<h2>Painel de ${TL().name.toLowerCase()}</h2><p class="lead">Learning analytics em quatro camadas: o que aconteceu, onde está o erro, o que os modelos previam e o que estudar agora. No total dos três idiomas: ${all.n} questões.</p>
  <div style="--lc:var(--${l})"><div class="tiles">${tiles}</div>
  <h3 class="sec">O que estudar agora</h3><ul class="advice">${adviceHtml(l) || `<li class="muted">Responda algumas questões para receber recomendações.</li>`}</ul>
  <h3 class="sec">Do resultado inicial até hoje</h3><p class="small muted">${pl ? "Entrada pelo nivelamento: " + esc(DATA[l].levels[pl.li].t) + (pl.n ? ` (${pl.ok} de ${pl.n}; habilidade ${pl.theta}, erro-padrão ${pl.se})` : "") + "." : "Sem nivelamento; a entrada é o primeiro portão."}${S.base && l === "zh" ? ` Histórico importado do Wikawise: ${S.base.n} respostas, ${S.base.acc == null ? "n/d" : pct(S.base.acc) + "%"} de acerto.` : ""} A coluna "Início" é o domínio estimado antes da primeira resposta em cada portão.</p>
  ${gainRows ? `<div class="tw"><table><thead><tr><th>Portão</th><th class="num">Início</th><th class="num">Agora</th><th>Avanço</th><th class="num">Respostas</th></tr></thead><tbody>${gainRows}</tbody></table></div>` : `<p class="muted small">Ainda sem respostas neste idioma.</p>`}
  <div class="grid g2"><div class="card"><h3>Curva de aprendizagem</h3><p class="small muted">Taxa de erro a cada nova oportunidade no mesmo portão. Aprendizagem aparece como queda.</p>${svgLine(lc)}</div>
  <div class="card"><h3>Calibração do piloto</h3><p class="small muted">Acerto observado em cada faixa de probabilidade prevista. Ideal: subir junto com a previsão.</p>${svgLine(cal)}</div></div>
  <h3 class="sec">O que cada modelo previa</h3><p class="small muted">As previsões são gravadas antes de cada resposta. Só o piloto decide o que você vê; os demais são sombras, para comparação. Brier e log-loss: menor é melhor. AUC: maior é melhor.</p>
  <div class="tw"><table><thead><tr><th>Modelo</th><th class="num">Brier</th><th class="num">Log-loss</th><th class="num">AUC</th><th class="num">Acurácia</th></tr></thead><tbody>${mrows}</tbody></table></div>
  <div class="grid g2"><div class="card"><h3>Confiança declarada</h3><p class="small muted">Se a confiança alta não acerta mais que a baixa, vale desacelerar antes de responder.</p><table><tbody>${conf.map(c => `<tr><td>${cn[c.c - 1]}</td><td class="num">${c.n}</td><td class="num">${c.acc == null ? "sem dados" : pct(c.acc) + "% de acerto"}</td></tr>`).join("")}</tbody></table></div>
  <div class="card"><h3>Por dimensão</h3>${dims.length ? `<table><tbody>${dims.map(d => `<tr><td>${DIM_LABEL[d.dim] || d.dim}</td><td class="num">${d.n}</td><td class="num">${pct(d.acc)}%</td></tr>`).join("")}</tbody></table>` : `<p class="muted small">Sem dados.</p>`}</div></div>
  <div class="grid g2"><div class="card"><h3>Efeito de posição</h3><p class="small muted">Acerto conforme a ordem da questão na mesma sentada (pausas de mais de 30 minutos reiniciam a contagem). Queda no fim sugere cansaço: prefira sessões curtas.</p><table><tbody>${LA.byPosition(log, l).map(b => `<tr><td>Questões ${b.label}</td><td class="num">${b.n}</td><td class="num">${b.acc == null ? "sem dados" : pct(b.acc) + "%"}</td></tr>`).join("")}</tbody></table></div>
  <div class="card"><h3>Acerto além do acaso</h3><p class="small muted">Em múltipla escolha, parte do acerto é chute. O acerto corrigido desconta a chance de acerto casual de cada item.</p><p class="big"><b>${LA.corrected(log, l) == null ? "sem dados" : pct(LA.corrected(log, l)) + "%"}</b> <span class="muted small">contra ${sm.acc == null ? "sem dados" : pct(sm.acc) + "%"} de acerto bruto</span></p></div></div>
  <h3 class="sec">Itens mais errados</h3>${miss.length ? `<ul class="plain">${miss.map(m => `<li><code>${esc(m.item)}</code> ${m.err} ${m.err === 1 ? "erro" : "erros"} em ${m.n}</li>`).join("")}</ul><button class="btn sm" data-act="errors">Rever meus erros</button>` : `<p class="muted small">Nenhum erro registrado.</p>`}
  <h3 class="sec">Últimos 14 dias</h3><div class="days">${daily.map(d => `<div title="${d.d.toLocaleDateString("pt-BR")}: ${d.n} questões, ${d.min} min"><i style="height:${Math.round(100 * d.n / mx)}%"></i><span>${d.d.getDate()}</span></div>`).join("")}</div>
  <h3 class="sec">Dados para pesquisa</h3><p class="small muted">O log segue o formato comum da família (ENEMWise, DevWise, IAWise, Wikawise, ThaiWise): uma linha por resposta, com as previsões de todos os modelos. Nada sai do navegador sem a sua ação.</p>
  <div class="row"><button class="btn" data-act="export">Exportar o log (JSON)</button><span class="muted small">${log.length} linhas guardadas</span></div></div>`;
}

/* ---------- Ajustes ---------- */
function vAjustes() {
  const c = LLM.cfg(), P = PROVIDERS[c.provider] || PROVIDERS.anthropic, sync = { conta: "Sincronizado na sua conta do Claude.", local: "Salvo só neste navegador.", erro: "A última gravação na conta falhou; segue salvo neste navegador." }[cloud.status];
  return `<h2>Ajustes</h2>
  <h3 class="sec">Tutor de IA</h3><p class="small muted">A chave fica só no armazenamento deste navegador e vai direto ao provedor. ${TUTOR.hasSample() ? "Nesta página o tutor também funciona sem chave, pelo próprio Claude." : ""}</p>
  <form class="settings" id="llmform"><label>Provedor<select id="llm-provider">${Object.keys(PROVIDERS).map(k => `<option value="${k}" ${k === c.provider ? "selected" : ""}>${esc(PROVIDERS[k].name)}</option>`).join("")}</select></label>
    <label>Modelo<input type="text" id="llm-model" value="${esc(c.model)}" placeholder="${esc(P.model || "nome do modelo")}" autocomplete="off"></label>
    <label>Chave<input type="password" id="llm-key" value="${esc(c.key)}" autocomplete="off" placeholder="cole a sua chave"></label>
    <label>URL (só para o provedor OpenAI-compatível)<input type="text" id="llm-url" value="${esc(c.url)}" placeholder="https://..." autocomplete="off"></label><div class="row"><button class="btn pri">Salvar</button><span class="pill ${TUTOR.ready() ? "ok" : ""}">${TUTOR.ready() ? "tutor disponível" : "tutor desligado"}</span></div></form>
  <h3 class="sec">Aplicativo</h3>${installHtml()}
  <h3 class="sec">Compartilhar o progresso</h3>${shareHtml()}
  <h3 class="sec">Estudo</h3><div class="row"><label class="inl">Modelo piloto <select id="pilot">${KT.PILOTS.map(k => `<option value="${k}" ${k === S.pilot ? "selected" : ""}>${k.toUpperCase()}</option>`).join("")}</select></label><button class="chip" data-act="free" aria-pressed="${S.free}">Modo livre: abrir todos os portões</button><button class="chip" data-act="conf" aria-pressed="${S.conf}">Perguntar a confiança</button><button class="chip" data-act="reading" aria-pressed="${S.reading}">Mostrar leitura em letras latinas</button></div>
  <h3 class="sec">Resultado preliminar do Wikawise</h3><p class="small muted">Cole a exportação JSON do Wikawise (Relatório, Exportar). O domínio por nível do HSK define a sua entrada em mandarim e aparece no Painel.</p>
  <textarea id="wika-text" placeholder="Cole aqui o JSON exportado do Wikawise" aria-label="Exportação do Wikawise"></textarea><div class="row"><button class="btn" data-act="wika">Importar</button>${S.base ? `<span class="pill ok">importado: ${S.base.n} respostas</span>` : ""}</div>
  <h3 class="sec">Cópia de segurança</h3><p class="small muted">${sync} O arquivo guarda progresso, tarefas e log.</p><div class="row"><button class="btn" data-act="backup">Baixar a cópia</button></div>
  <textarea id="restore-text" placeholder="Cole aqui uma cópia de segurança para restaurar" aria-label="Cópia de segurança"></textarea><div class="row"><button class="btn" data-act="restore">${ui.confirmRestore ? "Confirmar: substituir o progresso atual" : "Restaurar"}</button><button class="btn" data-act="reset">${ui.confirmReset ? "Confirmar: apagar todo o progresso" : "Apagar o progresso"}</button></div>`;
}

/* ---------- Sobre: do protótipo ao Kanmon ---------- */
function vSobre() {
  const rows = [
    ["Arquitetura", "Página estática única gerada de src/ por build.py; sem servidor e sem conta", "Mantida do Wikawise"],
    ["Motor de modelos", "Elo/Rasch pilota; TRI 3PL, BKT, PFA e AFM rodam como sombras e gravam a previsão antes de cada resposta", "Mantido do Wikawise, sem alterar o código"],
    ["Log", "Uma linha por resposta, no formato comum da família", "Mantido, com seis campos a mais: tl, rt, conf, src, sid e pos"],
    ["Tutor de IA", "Chave do próprio aluno; o tutor não dá nota nem altera o modelo", "Mantido; agora o tutor recebe o modelo do aluno e as questões geradas passam por um portão de forma"],
    ["Alfabetização", "Não havia: a escrita entrava misturada aos exercícios", "Módulo próprio, anterior aos portões: 70 lições curtas (kana com sons sonoros e combinados, pinyin com tons, hangul com montagem de sílabas, Baybayin), cada uma com apresentação e prática em três etapas"],
    ["Tipos de exercício", "Completar, montar a frase, leitura de sinais e palavras, escuta", "Os mesmos, mais cinco gerados do conteúdo revisado: sentido da frase, como se diz, forma escrita a partir da leitura, digitação da leitura e resposta em diálogo"],
    ["Idiomas", "Um idioma, fixo no código", "Pacotes por idioma, agrupados por família: quatro do Leste e Sudeste Asiático e quatro indo-europeus (inglês, espanhol, francês e alemão); o aluno escolhe quais ficam na barra"],
    ["Escopo", "Um idioma (mandarim, HSK 3.0)", "Quatro idiomas, cada um com a sua escada: JLPT, HSK 3.0, TOPIK e, no tagalo, CEFR"],
    ["Nivelamento", "Não havia; o aluno começava no nível 1", "Teste adaptativo de comprimento variável, com parada por erro-padrão"],
    ["Avanço entre unidades", "60% de domínio", "60% de domínio e evidência mínima por habilidade trabalhada"],
    ["Posição do item e acerto casual", "O acerto casual entrava nos modelos; a posição não era registrada", "A posição na sentada vai para o log, e o painel mostra o efeito de posição e o acerto além do acaso"],
    ["Learning analytics", "Relatório com domínio, acerto e métricas dos modelos", "Painel em quatro camadas: descritiva, diagnóstica, preditiva e prescritiva, com ganho desde o resultado inicial"],
    ["Dinâmicas de estudo", "Prática livre por unidade", "Sessão guiada com revisão espaçada, ponto novo, prática intercalada e produção; revisão dos próprios erros; confiança declarada"],
    ["Teoria", "Gramática e vocabulário", "Gramática, folclore, regiões, religião e história de cada país"]
  ];
  const refs = ["Bloom (1968): aprendizagem para o domínio.", "Corbett e Anderson (1994): Bayesian Knowledge Tracing e o critério de domínio.", "Cen, Koedinger e Junker (2006): Additive Factor Model.", "Pavlik, Cen e Koedinger (2009): Performance Factors Analysis.", "Pelánek (2016): sistemas de pontuação Elo na educação.", "Birnbaum (1968): modelo logístico de três parâmetros.", "Lord (1980) e Weiss e Kingsbury (1984): teste adaptativo e parada por precisão.", "Kingsbury e Zara (1989): balanceamento de conteúdo e controle de exposição.", "Wald (1947) e Reckase (1983): decisão sequencial e testes de domínio de comprimento variável.", "Roediger e Karpicke (2006): prática de recuperação.", "Cepeda e colaboradores (2006): espaçamento.", "Rohrer e Taylor (2007): intercalação.", "Bjork (1994): dificuldades desejáveis.", "Abdelrahman, Wang e Nunes (2023): revisão de knowledge tracing."];
  return `<div class="hero"><div class="tiles" aria-hidden="true"><span lang="zh">关门</span><span lang="ja">関門</span><span lang="ko">관문</span><span lang="fil">tarangkahan</span></div>
    <p class="lead">Quatro idiomas, do básico ao avançado, cada um pela sua régua: JLPT, HSK 3.0, TOPIK e, no tagalo, o CEFR. O estudo é guiado por rastreamento do conhecimento, por um tutor de IA que lê o seu modelo de aluno e por um painel de learning analytics.</p></div>
  <div class="pillars"><div><h3>Quatro escadas</h3><p>N5 a N1, HSK 1 a 9, TOPIK 1 a 6 e A1 a C1. Um teste de nivelamento define por onde você entra, e cada portão abre com 60% de domínio no anterior.</p></div>
    <div><h3>Rastreamento do conhecimento</h3><p>Elo/Rasch escolhe a próxima questão. TRI 3PL, BKT, PFA e AFM rodam em paralelo e gravam o que previam antes de cada resposta.</p></div>
    <div><h3>Tutor de IA</h3><p>Recebe o seu nível e os seus portões fracos para explicar, dar pistas, conversar e gerar prática. Nunca dá nota nem altera o modelo.</p></div>
    <div><h3>Learning analytics</h3><p>Curva de aprendizagem, calibração dos modelos, ganho desde o resultado inicial e a recomendação do que estudar agora.</p></div></div>
  <p class="anote" style="--lc:var(--seal)"><b>Conteúdo em revisão.</b> As frases, as regras e as notas ainda não passaram por falantes nativos.</p><h2>Do protótipo ao Kanmon</h2><p class="lead">O esqueleto é o do Wikawise. As mudanças vêm de análises e estudos feitos com a família de ferramentas e da ampliação de escopo para quatro idiomas.</p>
  <div class="tw"><table><thead><tr><th>Aspecto</th><th>No protótipo (Wikawise)</th><th>No Kanmon</th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>
  <h3 class="sec">Quantas questões, e por quê</h3><p class="small">Nenhum número de questões é fixo. No nivelamento, o teste adaptativo escolhe cada questão pela informação que ela traz sobre a habilidade estimada e para quando o erro-padrão chega a ${ENGINE.CAT.SE.toFixed(2).replace(".", ",")}, entre ${ENGINE.CAT.MIN} e ${ENGINE.CAT.MAX} questões. Em cada portão, o seguinte só é liberado com 60% de domínio e evidência mínima: 2 respostas por ponto de teoria (de 8 a 14) e ao menos 2 em cada habilidade que o portão trabalha. Assim a quantidade depende do aluno, do portão e das habilidades.</p>
  <p class="small muted">Limite: as dificuldades dos itens e a discriminação são valores de projeto, ainda não calibrados com respostas reais. O erro-padrão mostrado vale sob esses valores; a calibração depende dos logs exportados.</p>
  <h3 class="sec">Referências de base</h3><ul class="plain small">${refs.map(r => `<li>${r}</li>`).join("")}</ul>`;
}

/* ---------- render e eventos ---------- */
/* ---------- Idiomas: catálogo por família ---------- */
const GROUPS = [["ea", "Leste e Sudeste Asiático", "Sino-tibetana, japônica, coreânica, austronésia e austro-asiática"], ["ie", "Indo-europeias", "Românicas, germânicas, balto-eslava e indo-áricas"], ["ot", "Outras famílias", "Túrquica, afro-asiática e dravídicas"]];
function vIdiomas() {
  const row = l => { const D = DATA[l], on = S.my.includes(l), n = S.log.filter(r => r.tl === l).length;
    return `<div class="card langrow" style="--lc:var(--${l})"><div><b lang="${l}" class="nat">${esc(D.native)}</b> <span class="muted">${esc(D.name)}</span><br><span class="small muted">${esc(D.levels[0].t)} a ${esc(D.levels[D.levels.length - 1].t)} · ${ENGINE.ORDER[l].length} portões${n ? ` · ${n} respostas suas` : ""}</span></div>
    <div class="row"><button class="btn sm ${S.tl === l ? "" : "pri"}" data-lang="${l}">${S.tl === l ? "Estudando agora" : on ? "Estudar" : S.log.some(x => x.tl === l) ? "Voltar à barra e estudar" : "Adicionar e estudar"}</button>${on && S.my.length > 1 ? `<button class="btn sm" data-drop="${l}">Tirar da barra</button>` : ""}${!on && S.log.some(x => x.tl === l) ? `<span class="small muted">progresso guardado</span>` : ""}</div></div>`; };
  return `<h2>Idiomas</h2><p class="lead">Escolha o que estudar. Os idiomas que você adicionar ficam na barra do topo. Para tirar um da barra, use o × ao lado do nome ou o botão do cartão; o progresso de cada um continua guardado e volta quando você o adiciona de novo.</p>` + GROUPS.map(([g, t, sub]) => { const ls = LANGS.filter(l => (DATA[l].group || "ea") === g); return ls.length ? `<h3 class="sec">${t}</h3><p class="small muted" style="margin-top:-4px">${sub}</p><div class="grid g2">${ls.map(row).join("")}</div>` : ""; }).join("");
}
const VIEW = { idiomas: vIdiomas, inicio: vInicio, alfabeto: vAlfabeto, trilha: vTrilha, arsenal: vArsenal, pratica: vPratica, dialogos: vDialogos, escrita: vEscrita, tutor: vTutor, tarefas: vTarefas, painel: vPainel, ajustes: vAjustes, sobre: vSobre };
function render() {
  frame(); const keep = {}; ["restore-text", "wika-text", "tutor-in"].forEach(id => { const e = document.getElementById(id); if (e) keep[id] = e.value; });
  $("#app").innerHTML = VIEW[view](); if (view === "escrita") initPad(); { const ti = document.getElementById("type-in"); if (ti) ti.focus(); }
  Object.keys(keep).forEach(id => { const e = document.getElementById(id); if (e && keep[id]) e.value = keep[id]; });
}
function go(v) { if (location.hash !== "#" + v) location.hash = v; else { view = v; render(); } }
addEventListener("hashchange", () => { const v = location.hash.slice(1); if (VIEWS.includes(v)) { view = v; render(); window.scrollTo(0, 0); } });
function leaveFlows() { SES = null; PL = null; RUN = null; Q = null; }

document.addEventListener("click", e => {
  const b = e.target.closest("button,[data-task]"); if (!b) return; const d = b.dataset, l = S.tl;
  if (d.lang) { S.tl = d.lang; if (!S.my.includes(d.lang)) S.my.push(d.lang); leaveFlows(); save(); return view === "idiomas" ? go("inicio") : render(); }
  if (d.drop) { const i = S.my.indexOf(d.drop); if (S.my.length < 2) return toast("A barra precisa de ao menos um idioma."); S.my = S.my.filter(x => x !== d.drop);
    if (S.tl === d.drop) { S.tl = S.my[Math.min(Math.max(i, 0), S.my.length - 1)]; leaveFlows(); } save(); toast(`${DATA[d.drop].name} saiu da barra. O progresso continua guardado; para voltar, toque em ＋ Idiomas.`); return render(); }
  if (d.say !== undefined) return speak(d.say, d.l);
  if (d.session) { S.tl = d.session; leaveFlows(); startSession(); return go("pratica"); }
  if (d.place) { leaveFlows(); startPlacement(d.place); return go("pratica"); }
  if (d.gate) { const u = ENGINE.UNITS[d.gate]; if (!isOpen(d.gate)) return toast("Este portão abre com 60% de domínio no anterior, ou pelo nivelamento."); S.tl = u.tl; leaveFlows(); ui.unit[u.tl] = d.gate; ui.mode = "q"; save(); return go("pratica"); }
  if (d.adv) { const [k, id] = d.adv.split(":"); leaveFlows(); if (k === "cards") { ui.mode = "c"; return go("pratica"); } if (k === "theory") { ui.lv[l] = ENGINE.LEVEL_OF[id]; return go("arsenal"); } ui.unit[l] = id; ui.mode = "q"; return go("pratica"); }
  if (d.read) { if (!S.read[d.read]) { S.read[d.read] = 1; bump(l, "g", 5); } return render(); }
  if (d.alv !== undefined) { ui.lv[l] = +d.alv; return render(); }
  if (d.ccat) { ui.cat[l] = d.ccat; return render(); }
  if (d.plv !== undefined) { const us = DATA[l].levels[+d.plv].u; ui.unit[l] = us.find(id => M(id) < MASTER()) || us[0]; Q = null; ui.mode = "q"; return render(); }
  if (d.unit) { ui.unit[l] = d.unit; Q = null; return render(); }
  if (d.mode) { ui.mode = d.mode; return render(); }
  if (d.conf) { Q.conf = Q.conf === +d.conf ? 0 : +d.conf; return render(); }
  if (d.opt !== undefined) { Q.pick = +d.opt; grade(); return render(); }
  if (d.build !== undefined) { Q.built.push(Q.bank.splice(+d.build, 1)[0]); return render(); }
  if (d.unbuild !== undefined) { Q.bank.push(Q.built.splice(+d.unbuild, 1)[0]); return render(); }
  if (d.card !== undefined) { gradeCard(d.card === "1"); return render(); }
  if (d.dlg !== undefined) { ui.dlg = +d.dlg; ui.shown = {}; return render(); }
  if (d.reveal !== undefined) { ui.shown[d.reveal] = 1; render(); return speak(TL().dialogs[ui.dlg].l[+d.reveal][1], l); }
  if (d.deck !== undefined) { ui.deck[l] = +d.deck; ui.so++; return render(); }
  if (d.ch !== undefined) { ui.ch[l + (ui.deck[l] || 0)] = +d.ch; ui.so++; return render(); }
  if (d.del) { S.tasks = S.tasks.filter(t => t.id !== d.del); save(); return render(); }
  if (d.task) { const t = S.tasks.find(t => t.id === d.task); if (t) { t.done = !t.done; save(); } return render(); }
  if (d.al) { ui.al = { l, id: d.al }; ui.alres = null; return render(); }
  if (d.speak !== undefined) return listen(TL().dialogs[ui.dlg].l[+d.speak][1], l, $("#sr" + d.speak));
  if (d.tmode) { ui.tmode = d.tmode; ui.chat = []; return render(); }
  switch (d.act) {
    case "langcat": return go("idiomas");
    case "install": return void installNow();
    case "shareyes": { const sh = shareState(); sh.on = true; sh.asked = true; shareId(); save(); render(); return void shareSend(true); }
    case "shareno": shareState().asked = true; save(); return render();
    case "sharenow": return void shareSend(true);
    case "sharereset": { const sh = shareState(); sh.uid = ""; shareId(); save(); toast("Novo identificador criado. Os envios anteriores não ficam mais ligados a você."); return render(); }
    case "sharesee": { const pre = $("#share-see"), p = sharePayload(3); pre.hidden = !pre.hidden; pre.textContent = "Exemplo com as 3 primeiras respostas pendentes:\n" + JSON.stringify(p, null, 1); return; }
    case "alback": ui.al = null; return render();
    case "alstart": case "alreview": { const rev = d.act === "alreview", L = rev ? null : ALPHA.lessons(l).find(x => x.id === ui.al.id), its = rev ? ALPHA.review(l, alphaMap(l), caps, 15) : ALPHA.items(l, L, caps), t = rev ? "Revisão geral" : L.sec + ": " + L.t;
      leaveFlows(); runQueue("alpha", "Alfabetização: " + t, its, r => { if (L && r.n) alphaMap(l)[L.id] = Math.max(alphaMap(l)[L.id] || 0, +(r.ok / r.n).toFixed(2)); save(); ui.alres = r.n ? { l, t, ok: r.ok, n: r.n, rev } : null; ui.al = null; view = "alfabeto"; location.hash = "alfabeto"; }); return go("pratica"); }
    case "alwrite": { const L = ALPHA.lessons(l).find(x => x.id === ui.al.id), di = TL().decks.findIndex(k => k.id === L.deck), ci = ENGINE.deckCards(l, TL().decks[di]).findIndex(c => c[0] === L.cards[0][0]); ui.deck[l] = di; ui.ch[l + di] = Math.max(0, ci); return go("escrita"); }
    case "reading": S.reading = !S.reading; save(); return render();
    case "free": S.free = !S.free; save(); return render();
    case "conf": S.conf = !S.conf; save(); return render();
    case "flip": ui.card.open = true; render(); return speak(ui.card.c[0], l);
    case "check": grade(); return render();
    case "next": return Q.next ? Q.next() : render();
    case "lens": { const key = ENGINE.answerKey(Q.it), wrong = Q.opts.map((o, i) => o.key === key ? -1 : i).filter(i => i >= 0); Q.removed = ENGINE.shuffle(wrong).slice(0, 2); Q.hint = true; return render(); }
    case "thint": return tutorOnItem("hint");
    case "texplain": return tutorOnItem("explain");
    case "tgen": return tutorGenerate();
    case "errors": { const items = errorItems(l); if (!items.length) return toast("Nenhum erro para rever."); leaveFlows(); runQueue("errors", "Revisão dos meus erros", items, r => toast(`Revisão concluída: ${r.ok} de ${r.n}.`)); return go("pratica"); }
    case "sesnext": return sessionNext();
    case "sestheory": { const st = SES.plan.steps[SES.si], id = st.uid + "." + st.gi; if (!S.read[id]) { S.read[id] = 1; bump(SES.l, "g", 5); } return sessionNext(); }
    case "sesend": S.xp += 30; save(); SES = null; toast("Sessão registrada: 30 pontos."); return go("inicio");
    case "tutorclose": SES = null; ui.tmode = "chat"; ui.chat = []; return go("tutor");
    case "sesquit": case "runquit": leaveFlows(); return render();
    case "plend": PL = null; return go("trilha");
    case "role": ui.role = !ui.role; ui.shown = {}; return render();
    case "playall": { if (!caps.voice) return toast("Este navegador não tem voz sintetizada."); try { speechSynthesis.cancel(); TL().dialogs[ui.dlg].l.forEach(x => { const u = new SpeechSynthesisUtterance(x[1]); u.lang = TL().tts; u.rate = .85; speechSynthesis.speak(u); }); } catch (err) {} return; }
    case "troleplay": ui.tmode = "roleplay"; ui.scene = ui.dlg; ui.chat = []; return go("tutor");
    case "dlgdone": bump(l, "d", 25); toast("Diálogo registrado: 25 pontos."); return render();
    case "clear": return initPad();
    case "padscore": return void padScore();
    case "model": ui.model = !ui.model; return render();
    case "replay": ui.so++; return render();
    case "wrote": { const di = ui.deck[l] || 0, n = ENGINE.deckCards(l, TL().decks[di]).length; ui.ch[l + di] = ((ui.ch[l + di] || 0) + 1) % n; ui.so++; bump(l, "w", 4); return render(); }
    case "tclear": ui.chat = []; return render();
    case "export": return download(`kanmon-log-${Date.now()}.json`, JSON.stringify(LA.exportData(S, M), null, 1));
    case "backup": return download(`kanmon-copia-${today()}.json`, JSON.stringify(S));
    case "wika": { const v = ($("#wika-text").value || "").trim(); if (!v) return toast("Cole a exportação do Wikawise no campo."); const err = importWikawise(v); if (err) return toast(err); $("#wika-text").value = ""; toast("Histórico do Wikawise importado. Entrada em mandarim: " + DATA.zh.levels[S.start.zh].t + "."); return render(); }
    case "restore": { const v = ($("#restore-text").value || "").trim(); if (!v) return toast("Cole a cópia de segurança no campo."); let s; try { s = JSON.parse(v); } catch (err) { s = null; } if (!s || s.v !== 2) return toast("Este texto não é uma cópia de segurança do Kanmon."); if (!ui.confirmRestore) { ui.confirmRestore = true; return render(); } ui.confirmRestore = false; S = Object.assign(blank(), s); save(); $("#restore-text").value = ""; toast("Progresso restaurado."); return render(); }
    case "reset": { if (!ui.confirmReset) { ui.confirmReset = true; return render(); } ui.confirmReset = false; S = blank(); leaveFlows(); save(); toast("Progresso apagado."); return render(); }
  }
});
document.addEventListener("change", e => {
  if (e.target.id === "share-on") { const sh = shareState(); sh.on = e.target.checked; sh.asked = true; if (sh.on) shareId(); save(); render(); if (sh.on) shareSend(true); return; }
  if (e.target.id === "pilot") { S.pilot = e.target.value; save(); render(); }
  if (e.target.id === "tutor-scene") { ui.scene = +e.target.value; ui.chat = []; render(); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.id === "typeform") { if (!Q || Q.done) return; Q.typed = $("#type-in").value.trim(); if (!Q.typed) return toast("Digite a leitura antes de conferir."); grade(); return render(); }
  if (e.target.id === "tform") { const t = $("#task-text").value.trim(); if (!t) return toast("Escreva a tarefa antes de adicionar."); S.tasks.unshift({ id: Date.now().toString(36), t, l: $("#task-lang").value, done: false }); save(); $("#task-text").value = ""; render(); $("#task-text").focus(); }
  if (e.target.id === "tutorform") { const t = $("#tutor-in").value.trim(); if (!t || ui.busy) return; $("#tutor-in").value = ""; tutorSend(t); }
  if (e.target.id === "llmform") { LLM.save({ provider: $("#llm-provider").value, model: $("#llm-model").value.trim(), key: $("#llm-key").value.trim(), url: $("#llm-url").value.trim() }); toast("Ajustes do tutor salvos."); render(); }
});

function start(d) {
  const h = location.hash.slice(1); view = VIEWS.includes(h) ? h : VIEWS.includes((d || {}).view) ? d.view : "inicio";
  render(); connect(false); TUTOR.probe().then(() => { if (TUTOR.hasSample()) render(); });
  try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => ({ view })); } catch (e) {}
}
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start({});
