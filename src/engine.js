/* Kanmon - motor sem DOM: gera itens, escolhe o próximo, decide desbloqueios, priors, nivelamento e sessão guiada.
   Habilidade rastreada (skill) = portão. Cada item carrega uma dimensão (dim): script, read, listen, grammar, translate.
   Princípios didáticos aplicados na seleção:
     prática de recuperação   toda atividade é uma pergunta, não uma releitura
     espaçamento              cartões em caixas de Leitner e revisão de portões antigos
     intercalação             a sessão guiada mistura o portão atual com portões já abertos
     dificuldade desejável    o próximo item fica perto do domínio atual (nem trivial, nem impossível)
     domínio antes de avançar o portão seguinte abre com 60% e o atual é dado por dominado com 85% a 95% */
const ENGINE = (() => {
  const LANGS = Object.keys(DATA).filter(k => DATA[k] && Array.isArray(DATA[k].units) && Array.isArray(DATA[k].levels)), UNLOCK = 0.6, L0 = 0.15;
  const UNITS = {}, LEVEL_OF = {}, ORDER = {};
  LANGS.forEach(l => {
    DATA[l].units.forEach(u => { UNITS[u.id] = u; u.tl = l; });
    ORDER[l] = DATA[l].levels.flatMap((L, li) => L.u.map(id => { LEVEL_OF[id] = li; return id; }));
  });
  function rng(seed) { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* decks: [frente, leitura, significado] */
  function deckCards(l, deck) {
    if (deck.kana) { const out = []; DATA[deck.kana].forEach((row, i) => { const r = DATA.kanaRows[i].split(" "); [...row].forEach((c, j) => { if (c !== "-") out.push([c, r[j], ""]); }); }); return out; }
    return deck.word ? deck.c.map(c => [c[0], c[2] || "", c[1]]) : deck.c;
  }
  const scriptDecks = l => DATA[l].decks.filter(d => !d.word), wordDeck = l => DATA[l].decks.find(d => d.word && !d.lv);

  /* ---------- geradores de exercícios ----------
     Além do banco autoral, cada portão ganha exercícios gerados do próprio conteúdo já revisado:
     dos exemplos da teoria (frase -> sentido, sentido -> frase), dos baralhos (forma escrita <- leitura ou sentido, digitação da leitura)
     e dos diálogos (sentido da fala, resposta adequada). Os distratores saem do mesmo portão e dos vizinhos, com semente fixa. */
  const norm = s => String(s || "").toLowerCase().replace(/ü/g, "v").replace(/[ıđßœæøł]/g, c => ({ "ı": "i", "đ": "d", "ß": "ss", "œ": "oe", "æ": "ae", "ø": "o", "ł": "l" })[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  const typeClean = rd => /^[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]{1,12}(, [A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]{1,12})*$/.test(rd || "");
  const typeAcc = rd => rd.split(/,\s*/).flatMap(x => [norm(x), norm(x).replace(/v/g, "u")]);
  /* Montar a frase: vale a ordem principal (q.w) e as ordens alternativas declaradas em q.a. */
  const orderOk = (it, labels) => [it.q.w].concat(it.q.a || []).some(w => w.join("\u0001") === labels.join("\u0001"));
  const typeOk = (it, txt) => !!norm(txt) && it.acc.includes(norm(txt));
  /* Tom e acento: a resposta sem eles é aceita, mas a falta é mostrada ao aluno e vai para o registro.
     null = a palavra não tem sinal; true = escrita com os sinais certos; false = faltou ou trocou algum. */
  const bare = s => String(s || "").toLowerCase().normalize("NFC").replace(/[^\p{L}\p{M}]/gu, "");
  function typeMarks(it, txt) { const raw = (it.p ? it.card[0] : it.card[1]).split(/,\s*/); if (!raw.some(x => /[\u0300-\u036f]/.test(x.normalize("NFD")) || /[ıđß]/i.test(x))) return null; return raw.some(x => bare(x) === bare(txt)); }
  function distract(id, ans, pools, f) { const r = rng(id), seen = new Set([ans]), out = []; for (const pool of pools) for (const x of shuffle(pool, r)) { const v = f(x); if (v && !seen.has(v)) { seen.add(v); out.push(v); if (out.length >= 3) return out; } } return out; }
  const EXP = {}, DLP = {}, IC = {};
  function exOk(l, e) { const t = e[0]; if (!e[1] || /[:\[\]=→()]/.test(t) || e[1].length > 70 || t.length < 3) return false; return l === "fil" || !!DATA[l].latin || !/[A-Za-z]{3,}/.test(t); }
  const exPool = l => EXP[l] || (EXP[l] = DATA[l].units.flatMap(u => u.g.flatMap(g => g.ex.filter(e => exOk(l, e)).map(e => ({ u: u.id, e })))));
  const dlPool = l => DLP[l] || (DLP[l] = DATA[l].dialogs.flatMap((d, di) => d.l.map((x, i) => ({ di, i, e: [x[1], x[2], x[3] || ""], next: d.l[i + 1] ? d.l[i + 1][1] : "" }))));
  const alphaDeck = dk => !!dk.kana || dk.c.every(c => !c[2] || /^(vogal|consoante|aspirada|tensa)/.test(c[2]));

  /* itens de um portão: banco autoral + itens gerados (decks só nos portões do nível inicial) */
  function itemsFor(uid, caps) {
    const key = uid + (caps && caps.voice ? "v" : ""); if (IC[key]) return IC[key];
    const u = UNITS[uid], l = u.tl, lv = LEVEL_OF[uid] + 1, out = [], B = { skill: uid, tl: l, lv };
    u.q.forEach((q, i) => out.push(q.k === "o"
      ? { id: `${uid}:q${i}`, ...B, type: "order", dim: "translate", d: 3, c: .05, q }
      : { id: `${uid}:q${i}`, ...B, type: "gap", dim: "grammar", d: 2, c: 1 / q.o.length, q }));
    /* exemplos da teoria */
    const pool = exPool(l), mine = pool.filter(x => x.u === uid), near = pool.filter(x => x.u !== uid && Math.abs(LEVEL_OF[x.u] - LEVEL_OF[uid]) <= 1), far = pool.filter(x => x.u !== uid);
    mine.forEach((x, i) => {
      const o1 = distract(uid + ":m" + i, x.e[1], [mine, near, far], y => y.e[1]), o2 = distract(uid + ":p" + i, x.e[0], [mine, near, far], y => y.e[0]);
      if (o1.length === 3) out.push({ id: `${uid}:m${i}`, ...B, type: "mean", dim: "read", d: 2, c: .25, say: x.e[0], q: { q: x.e[0], o: [x.e[1], ...o1], e: x.e[2] || "" } });
      if (o2.length === 3) out.push({ id: `${uid}:p${i}`, ...B, type: "prod", dim: "translate", d: 3, c: .25, say: x.e[0], q: { q: x.e[1], o: [x.e[0], ...o2], e: x.e[2] || "" } });
    });
    const first = DATA[l].levels[0].u, pos = first.indexOf(uid);
    if (pos >= 0) {
      const n = first.length;
      scriptDecks(l).forEach(dk => { const cs = deckCards(l, dk), al = alphaDeck(dk); cs.forEach((c, i) => { if (!(i % n === pos || (pos === 0 && dk === scriptDecks(l)[0]))) return;
        out.push({ id: `${uid}:s:${dk.id}:${c[0]}`, ...B, type: "script", dim: "script", d: 1, c: .25, card: c, deck: dk.id });
        const ask = al ? c[1] : c[2], o = distract(`${uid}:v:${dk.id}:${c[0]}`, c[0], [cs.filter(x => (al ? x[1] : x[2]) !== ask)], y => y[0]);
        if (ask && o.length === 3) out.push({ id: `${uid}:v:${dk.id}:${c[0]}`, ...B, type: "rev", dim: "script", d: 2, c: .25, card: c, say: c[0], q: { q: ask, o: [c[0], ...o], e: "" } });
        if (typeClean(c[1])) out.push({ id: `${uid}:t:${dk.id}:${c[0]}`, ...B, type: "type", dim: "script", d: 3, c: .02, card: c, say: c[0], acc: typeAcc(c[1]) }); }); });
      const wd = wordDeck(l);
      if (wd) { const cs = deckCards(l, wd); cs.forEach((c, i) => { if (i % n !== pos) return;
        out.push({ id: `${uid}:r:${c[0]}`, ...B, type: "read", dim: "read", d: 1, c: .25, card: c, deck: wd.id });
        const o = distract(`${uid}:w:${c[0]}`, c[0], [cs.filter(x => x[2] !== c[2])], y => y[0]);
        if (o.length === 3) out.push({ id: `${uid}:w:${c[0]}`, ...B, type: "rev", dim: "vocab", d: 2, c: .25, card: c, say: c[0], q: { q: c[2], o: [c[0], ...o], e: "" } });
        if (DATA[l].latin) out.push({ id: `${uid}:x:${c[0]}`, ...B, type: "type", dim: "vocab", d: 3, c: .02, card: c, say: c[0], p: c[2], acc: typeAcc(c[0]) });
        if (caps && caps.voice) out.push({ id: `${uid}:l:${c[0]}`, ...B, type: "listen", dim: "listen", d: 2, c: .25, card: c, deck: wd.id }); }); }
      /* diálogos: cada diálogo pertence a um portão do nível inicial */
      const dp = dlPool(l);
      dp.filter(x => Math.min(n - 1, x.di + 1) === pos).forEach(x => {
        const o1 = distract(`${uid}:dm${x.di}.${x.i}`, x.e[1], [dp], y => y.e[1]);
        if (o1.length === 3) out.push({ id: `${uid}:dm${x.di}.${x.i}`, ...B, type: "mean", dim: "dialog", d: 2, c: .25, say: x.e[0], q: { q: x.e[0], o: [x.e[1], ...o1], e: x.e[2] } });
        if (!x.next) return;
        const o2 = distract(`${uid}:dr${x.di}.${x.i}`, x.next, [dp.filter(y => y.e[0] !== x.e[0])], y => y.e[0]);
        if (o2.length === 3) out.push({ id: `${uid}:dr${x.di}.${x.i}`, ...B, type: "dlg", dim: "dialog", d: 3, c: .25, say: x.next, q: { q: x.e[0], o: [x.next, ...o2], e: "" } });
      });
    }
    /* vocabulário do nível, repartido entre os portões do nível */
    const li = LEVEL_OF[uid];
    if (li > 0) { const gs = DATA[l].levels[li].u, gp = gs.indexOf(uid);
      DATA[l].decks.filter(d => d.word && d.lv === li).forEach(wd => { const cs = deckCards(l, wd); cs.forEach((c, i) => { if (i % gs.length !== gp) return;
        out.push({ id: `${uid}:r:${c[0]}`, ...B, type: "read", dim: "read", d: 1, c: .25, card: c, deck: wd.id });
        const o = distract(`${uid}:w:${c[0]}`, c[0], [cs.filter(x => x[2] !== c[2])], y => y[0]);
        if (o.length === 3) out.push({ id: `${uid}:w:${c[0]}`, ...B, type: "rev", dim: "vocab", d: 2, c: .25, card: c, say: c[0], q: { q: c[2], o: [c[0], ...o], e: c[1] || "" } });
        if (DATA[l].latin) out.push({ id: `${uid}:x:${c[0]}`, ...B, type: "type", dim: "vocab", d: 3, c: .02, card: c, say: c[0], p: c[2], acc: typeAcc(c[0]) });
        if (caps && caps.voice) out.push({ id: `${uid}:l:${c[0]}`, ...B, type: "listen", dim: "listen", d: 2, c: .25, card: c, deck: wd.id }); }); }); }
    return IC[key] = out;
  }
  /* opções estáveis por item + tentativa; devolve [{key,label}] */
  function options(it, seed) {
    const r = rng(it.id + "|" + seed);
    if (it.type === "type") return [];
    if (it.q && it.q.o) return shuffle(it.q.o, r).map(o => ({ key: o, label: o }));
    if (it.type === "order") return shuffle(it.q.w.map((w, i) => ({ key: i, label: w })), r);
    const dk = DATA[it.tl].decks.find(d => d.id === it.deck), cs = deckCards(it.tl, dk);
    const f = it.type === "script" ? 1 : it.type === "read" ? 2 : 0, ans = it.card[f], seen = new Set([ans]), ds = [];
    for (const c of shuffle(cs, r)) { if (!seen.has(c[f]) && c[f]) { seen.add(c[f]); ds.push(c[f]); } if (ds.length >= 3) break; }
    return shuffle([ans, ...ds], r).map(o => ({ key: o, label: o }));
  }
  const answerKey = it => it.q && it.q.o ? it.q.o[0] : it.type === "order" ? it.q.w.join("\u0001") : it.card[it.type === "script" ? 1 : it.type === "read" ? 2 : 0];
  const answerText = it => it.type === "order" ? it.q.w.join(" ") : !it.card ? it.q.o[0] : it.card[0] + (it.card[1] ? " · " + it.card[1] : "") + (it.card[2] ? " · " + it.card[2] : "");
  const prompt = it => it.q ? it.q.q : it.type === "listen" ? "" : it.p || it.card[0];

  /* escolha adaptativa em dois passos, como no Wikawise: tipo de exercício, depois o item */
  function pick(items, mastery, recent, solved, r = Math.random) {
    if (!items.length) return null;
    const target = mastery < .35 ? 1.4 : mastery < .7 ? 2 : 2.8, byType = {};
    items.forEach(it => (byType[it.type] = byType[it.type] || []).push(it));
    const recentTypes = recent.map(id => (items.find(i => i.id === id) || {}).type).filter(Boolean);
    const tScore = ty => Math.abs(byType[ty][0].d - target) * .6 + recentTypes.slice(-4).filter(x => x === ty).length * .9 + r() * 1.1;
    const ty = Object.keys(byType).reduce((b, x) => { const s = tScore(x); return b == null || s < b.s ? { x, s } : b; }, null).x;
    const score = it => (recent.includes(it.id) ? 5 : 0) + (solved[it.id] ? 1.5 : 0) + r();
    return byType[ty].reduce((b, it) => { const s = score(it); return b == null || s < b.s ? { it, s } : b; }, null).it;
  }

  /* Quantas respostas um portão pede antes de liberar o seguinte (evidência mínima).
     Depende do próprio portão: 2 respostas por ponto de teoria, entre 8 e 14, e ao menos 2 em cada dimensão que ele trabalha
     (escuta fica de fora, porque depende de haver voz no aparelho). Depende do aluno: além da evidência, o domínio precisa chegar a 60%.
     Base: testes de domínio de comprimento variável (Wald, 1947; Reckase, 1983) e aprendizagem para o domínio (Bloom, 1968;
     Corbett e Anderson, 1994): decide-se quando há evidência suficiente, não depois de um número fixo de questões. */
  const DIMS_OF = {};
  /* produção: escrever a palavra ou montar a frase. Reconhecer a opção certa não basta para abrir o portão seguinte. */
  const isProd = it => it.type === "type" || it.type === "order";
  function need(uid) {
    if (!DIMS_OF[uid]) DIMS_OF[uid] = [...new Set(itemsFor(uid, {}).map(i => i.dim))];
    return { n: Math.max(8, Math.min(14, 2 * UNITS[uid].g.length)), dims: DIMS_OF[uid], perDim: 2, prod: itemsFor(uid, {}).filter(isProd).length >= 2 ? 2 : 0 };
  }
  function evidence(S, uid) {
    const nd = need(uid), ev = (S.skills[uid] && S.skills[uid].ev) || { n: 0, d: {} };
    const missN = Math.max(0, nd.n - ev.n), missD = nd.dims.map(d => ({ d, miss: Math.max(0, nd.perDim - (ev.d[d] || 0)) })).filter(x => x.miss > 0);
    /* ev.p = acertos de produção; progresso salvo antes desta regra não tem o campo e continua valendo */
    const missP = ev.p == null && ev.n > 0 ? 0 : Math.max(0, nd.prod - (ev.p || 0));
    return { n: ev.n, need: nd.n, missN, missD, missP, ok: missN === 0 && missD.length === 0 && missP === 0, left: Math.max(missN, missP, missD.reduce((a, x) => a + x.miss, 0)) };
  }
  /* escolha dentro de um portão: questão sim, questão não, busca a habilidade (ou a produção) que ainda falta para liberar o seguinte.
     Sem isso, quem já sabe pode ficar preso: a dificuldade preferida nunca trazia a habilidade que faltava. */
  function pickIn(S, uid, items, M, recent, r = Math.random) {
    const e = evidence(S, uid); let pool = items;
    if (e.n % 2 === 1) { const d = e.missD.map(x => x.d), a = items.filter(i => d.includes(i.dim)), b = e.missP ? items.filter(isProd) : []; pool = a.length ? a : b.length ? b : items; }
    return pick(pool, M(uid), recent, S.solved, r);
  }
  const passed = (S, uid, M) => M(uid) >= UNLOCK && ((S.start[UNITS[uid].tl] || 0) > LEVEL_OF[uid] || evidence(S, uid).ok);
  /* desbloqueio: o portão n precisa do n-1 com 60% de domínio E evidência mínima; o nível L, de 60% dos portões do nível anterior */
  function levelOpen(S, l, li, M) {
    if (li === 0 || S.free || (S.start[l] || 0) >= li) return true;
    const prev = DATA[l].levels[li - 1].u; return prev.filter(id => passed(S, id, M)).length / prev.length >= UNLOCK;
  }
  function unitOpen(S, uid, M) {
    const l = UNITS[uid].tl, li = LEVEL_OF[uid], us = DATA[l].levels[li].u, i = us.indexOf(uid);
    if (S.free) return true; if (!levelOpen(S, l, li, M)) return false;
    return i === 0 || (S.start[l] || 0) > li || passed(S, us[i - 1], M);
  }
  /* estimativa de quantas questões faltam para o portão liberar o seguinte: simula a atualização esperada do piloto
     com o acerto observado do aluno neste portão (suavizado) e soma a evidência que falta */
  function estimate(S, uid, M, log) {
    if (passed(S, uid, M)) return 0;
    const rows = log.filter(r => r.skill === uid && r.counted), acc = (rows.filter(r => r.ok).length + 3.5) / (rows.length + 5);
    const E = KT.MODELS.elo, tr = S.skills[uid], m = tr && tr.m && tr.m.elo ? { th: tr.m.elo.th, n: tr.m.elo.n } : E.init(L0);
    let k = 0; const sig = x => 1 / (1 + Math.exp(-x));
    while (sig(m.th) < UNLOCK && k < 60) { const p = .25 + .75 * sig(m.th), K = E.K0 / (1 + E.DEC * m.n); m.th += K * (acc * (1 - p) - (1 - acc) * p * E.WRONG); m.n++; k++; }
    return Math.max(k, evidence(S, uid).left);
  }
  /* prior hierárquico: 15% no primeiro portão; depois, metade 15% e metade o domínio do portão anterior;
     portões abaixo do nível de entrada (nivelamento) começam em 70% */
  function prior(S, uid, M) {
    const l = UNITS[uid].tl, i = ORDER[l].indexOf(uid);
    if ((S.start[l] || 0) > LEVEL_OF[uid]) return .7;
    return i === 0 ? L0 : .5 * L0 + .5 * M(ORDER[l][i - 1]);
  }
  /* portão em foco: o primeiro aberto e ainda não dominado */
  function focus(S, l, M, master) { const open = ORDER[l].filter(id => unitOpen(S, id, M)); return open.find(id => M(id) < master) || open[open.length - 1]; }

  /* Nivelamento por teste adaptativo (CAT) de comprimento variável.
     Modelo: TRI de 3 parâmetros, com discriminação a = 1,2, acerto casual c do próprio item e dificuldade b definida pelo nível
     do item numa escala comum (-2,5 no primeiro nível a +2,5 no último, mais ou menos 0,5 pela dificuldade autoral).
     Habilidade: média a posteriori (EAP) numa grade de 81 pontos, com prior normal de desvio 1,5.
     Seleção: máxima informação de Fisher na habilidade atual (Lord, 1980), sorteando entre os 3 melhores para não repetir
     sempre os mesmos itens e forçando, a cada 3 questões, a dimensão menos coberta (Kingsbury e Zara, 1989).
     Parada: erro-padrão da habilidade até 0,50, com no mínimo 10 e no máximo 24 questões (Weiss e Kingsbury, 1984).
     Assim o número de questões depende do aluno (quanto mais coerentes as respostas, mais cedo para), do banco de itens
     e das habilidades trabalhadas. Os parâmetros são a priori de projeto e devem ser recalibrados com os logs. */
  const CAT = { A: 1.2, SD: 1.5, SE: 0.5, MIN: 10, MAX: 24, PASS: 0.75, GRID: Array.from({ length: 81 }, (_, i) => -4 + i * 0.1) };
  const sigm = x => 1 / (1 + Math.exp(-x));
  const levelB = (l, li) => { const n = DATA[l].levels.length; return -2.5 + 5 * li / (n - 1); };
  const catB = it => levelB(it.tl, it.lv - 1) + (it.d - 2) * 0.5;
  const p3 = (th, it) => it.c + (1 - it.c) * sigm(CAT.A * (th - catB(it)));
  function info(th, it) { const p = p3(th, it); return CAT.A * CAT.A * ((1 - p) / p) * Math.pow((p - it.c) / (1 - it.c), 2); }
  function catStart(l) {
    const pool = ORDER[l].flatMap(id => itemsFor(id, {})).filter(it => it.type !== "listen");
    return { l, pool, used: [], resp: [], theta: 0, se: CAT.SD, dims: {} };
  }
  function catEstimate(st) {
    let w = CAT.GRID.map(t => Math.exp(-0.5 * Math.pow(t / CAT.SD, 2)));
    st.resp.forEach(([it, y]) => { w = w.map((x, i) => { const p = p3(CAT.GRID[i], it); return x * (y ? p : 1 - p); }); });
    const z = w.reduce((a, b) => a + b, 0) || 1, mu = w.reduce((a, x, i) => a + x * CAT.GRID[i], 0) / z;
    st.theta = mu; st.se = Math.sqrt(w.reduce((a, x, i) => a + x * Math.pow(CAT.GRID[i] - mu, 2), 0) / z); return st;
  }
  function catNext(st, r = Math.random) {
    let cand = st.pool.filter(it => !st.used.includes(it.id)); if (!cand.length) return null;
    if (st.resp.length % 3 === 2) { const dims = [...new Set(cand.map(i => i.dim))].sort((a, b) => (st.dims[a] || 0) - (st.dims[b] || 0)); const c2 = cand.filter(i => i.dim === dims[0]); if (c2.length) cand = c2; }
    const top = cand.map(it => ({ it, i: info(st.theta, it) })).sort((a, b) => b.i - a.i).slice(0, 3);
    return top[Math.floor(r() * top.length)].it;
  }
  function catAnswer(st, it, ok) { st.used.push(it.id); st.resp.push([it, ok ? 1 : 0]); st.dims[it.dim] = (st.dims[it.dim] || 0) + 1; return catEstimate(st); }
  const catDone = st => st.resp.length >= CAT.MAX || (st.resp.length >= CAT.MIN && st.se <= CAT.SE) || st.used.length >= st.pool.length;
  /* nível de entrada: o primeiro que o aluno ainda não domina; um nível conta como dominado quando a chance de acertar
     um item típico dele (c = 0,25) chega a 75%, bem acima do acerto casual */
  function catLevel(st) { let li = 0; DATA[st.l].levels.forEach((L, i) => { if (li === i && .25 + .75 * sigm(CAT.A * (st.theta - levelB(st.l, i))) >= CAT.PASS) li = i + 1; }); return Math.min(li, DATA[st.l].levels.length - 1); }
  const catReliability = st => Math.max(0, 1 - st.se * st.se / (CAT.SD * CAT.SD));
  /* sessão guiada (cerca de 15 minutos): revisão espaçada, ponto novo, prática intercalada, produção, fecho */
  function sessionPlan(S, l, M, master, caps, due) {
    const f = focus(S, l, M, master), opened = ORDER[l].filter(id => unitOpen(S, id, M) && id !== f), steps = [];
    if (due > 0) steps.push({ k: "cards", n: Math.min(8, due), t: "Revisão espaçada", why: "Lembrar na véspera de esquecer é o que fixa." });
    const u = UNITS[f], gi = u.g.findIndex((g, j) => !S.read[f + "." + j]);
    if (gi >= 0) steps.push({ k: "theory", uid: f, gi, t: "Ponto novo", why: "Um exemplo resolvido antes da prática reduz o esforço inicial." });
    const cur = itemsFor(f, caps), old = opened.flatMap(id => itemsFor(id, caps)), mix = [];
    for (let i = 0; i < 8; i++) { const src = old.length && i % 3 === 2 ? old : cur; const it = pick(src.filter(x => !mix.includes(x)), M(src === cur ? f : src[0].skill), mix.map(x => x.id), S.solved); if (it) mix.push(it); }
    steps.push({ k: "items", items: mix, t: "Prática intercalada", why: "Misturar o portão atual com os antigos obriga a escolher a regra, e não só a aplicá-la." });
    const prod = cur.filter(x => x.type === "order" || x.type === "prod"); if (prod.length) steps.push({ k: "items", items: shuffle(prod).slice(0, 2), t: "Produção", why: "Montar a frase inteira exige mais do que reconhecer a resposta." });
    steps.push({ k: "close", t: "Fecho", why: "Dizer o que ficou difícil orienta a próxima sessão." });
    return { focus: f, steps };
  }
  /* resumo do modelo do aluno para o tutor de IA (o tutor lê o modelo; nunca o altera) */
  function profile(S, l, M, log) {
    const li = Math.max(0, ...ORDER[l].filter(id => unitOpen(S, id, M)).map(id => LEVEL_OF[id])), L = DATA[l].levels[li];
    const seen = ORDER[l].filter(id => S.skills[id]).map(id => ({ id, t: UNITS[id].t, m: M(id) })).sort((a, b) => a.m - b.m);
    const errs = log.filter(x => x.tl === l && !x.ok).slice(-5).map(x => x.item);
    return { level: L.t, weakest: seen.slice(0, 3), strongest: seen.slice(-2).reverse(), recentErrors: errs };
  }
  return { LANGS, UNITS, LEVEL_OF, ORDER, UNLOCK, L0, rng, shuffle, deckCards, scriptDecks, wordDeck, itemsFor, distract, typeClean, typeAcc, typeOk, typeMarks, orderOk, isProd, pickIn, alphaDeck, options, answerKey, answerText, prompt, pick, levelOpen, unitOpen, prior, focus, sessionPlan, profile, need, evidence, passed, estimate, CAT, catStart, catNext, catAnswer, catDone, catLevel, catReliability, catB };
})();
