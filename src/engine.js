/* Kanmon - motor sem DOM: gera itens, escolhe o próximo, decide desbloqueios, priors, nivelamento e sessão guiada.
   Habilidade rastreada (skill) = portão. Cada item carrega uma dimensão (dim): script, read, listen, grammar, translate.
   Princípios didáticos aplicados na seleção:
     prática de recuperação   toda atividade é uma pergunta, não uma releitura
     espaçamento              cartões em caixas de Leitner e revisão de portões antigos
     intercalação             a sessão guiada mistura o portão atual com portões já abertos
     dificuldade desejável    o próximo item fica perto do domínio atual (nem trivial, nem impossível)
     domínio antes de avançar o portão seguinte abre com 60% e o atual é dado por dominado com 85% a 95% */
const ENGINE = (() => {
  const LANGS = ["ja", "zh", "ko"], UNLOCK = 0.6, L0 = 0.15;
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
  const scriptDecks = l => DATA[l].decks.filter(d => !d.word), wordDeck = l => DATA[l].decks.find(d => d.word);

  /* itens de um portão: banco autoral + itens gerados dos decks (só nos portões do nível inicial) */
  function itemsFor(uid, caps) {
    const u = UNITS[uid], l = u.tl, lv = LEVEL_OF[uid] + 1, out = [];
    u.q.forEach((q, i) => out.push(q.k === "o"
      ? { id: `${uid}:q${i}`, skill: uid, tl: l, lv, type: "order", dim: "translate", d: 3, c: .05, q }
      : { id: `${uid}:q${i}`, skill: uid, tl: l, lv, type: "gap", dim: "grammar", d: 2, c: 1 / q.o.length, q }));
    const first = DATA[l].levels[0].u, pos = first.indexOf(uid);
    if (pos >= 0) {
      const n = first.length;
      scriptDecks(l).forEach(dk => deckCards(l, dk).forEach((c, i) => { if (i % n === pos || (pos === 0 && dk === scriptDecks(l)[0])) out.push({ id: `${uid}:s:${dk.id}:${c[0]}`, skill: uid, tl: l, lv, type: "script", dim: "script", d: 1, c: .25, card: c, deck: dk.id }); }));
      const wd = wordDeck(l);
      if (wd) deckCards(l, wd).forEach((c, i) => { if (i % n !== pos) return;
        out.push({ id: `${uid}:r:${c[0]}`, skill: uid, tl: l, lv, type: "read", dim: "read", d: 1, c: .25, card: c, deck: wd.id });
        if (caps && caps.voice) out.push({ id: `${uid}:l:${c[0]}`, skill: uid, tl: l, lv, type: "listen", dim: "listen", d: 2, c: .25, card: c, deck: wd.id }); });
    }
    return out;
  }
  /* opções estáveis por item + tentativa; devolve [{key,label}] */
  function options(it, seed) {
    const r = rng(it.id + "|" + seed);
    if (it.type === "gap") return shuffle(it.q.o, r).map(o => ({ key: o, label: o }));
    if (it.type === "order") return shuffle(it.q.w.map((w, i) => ({ key: i, label: w })), r);
    const dk = DATA[it.tl].decks.find(d => d.id === it.deck), cs = deckCards(it.tl, dk);
    const f = it.type === "script" ? 1 : it.type === "read" ? 2 : 0, ans = it.card[f], seen = new Set([ans]), ds = [];
    for (const c of shuffle(cs, r)) { if (!seen.has(c[f]) && c[f]) { seen.add(c[f]); ds.push(c[f]); } if (ds.length >= 3) break; }
    return shuffle([ans, ...ds], r).map(o => ({ key: o, label: o }));
  }
  const answerKey = it => it.type === "gap" ? it.q.o[0] : it.type === "order" ? it.q.w.join("\u0001") : it.card[it.type === "script" ? 1 : it.type === "read" ? 2 : 0];
  const answerText = it => it.type === "gap" ? it.q.o[0] : it.type === "order" ? it.q.w.join(" ") : it.card[0] + (it.card[1] ? " · " + it.card[1] : "") + (it.card[2] ? " · " + it.card[2] : "");
  const prompt = it => it.type === "gap" || it.type === "order" ? it.q.q : it.type === "listen" ? "" : it.card[0];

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

  /* desbloqueio: o portão n precisa do n-1 com 60%; o nível L precisa de 60% dos portões do nível anterior com 60% */
  function levelOpen(S, l, li, M) {
    if (li === 0 || S.free || (S.start[l] || 0) >= li) return true;
    const prev = DATA[l].levels[li - 1].u; return prev.filter(id => M(id) >= UNLOCK).length / prev.length >= UNLOCK;
  }
  function unitOpen(S, uid, M) {
    const l = UNITS[uid].tl, li = LEVEL_OF[uid], us = DATA[l].levels[li].u, i = us.indexOf(uid);
    if (S.free) return true; if (!levelOpen(S, l, li, M)) return false;
    return i === 0 || (S.start[l] || 0) > li || M(us[i - 1]) >= UNLOCK;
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

  /* nivelamento: até 3 questões-semente por nível, subindo enquanto houver 2 acertos; devolve o plano de itens */
  function placementPlan(l) {
    return DATA[l].levels.map((L, li) => { const pool = L.u.flatMap(id => itemsFor(id, {}).filter(it => it.type === "gap")); return { li, items: shuffle(pool).slice(0, 3) }; });
  }
  /* sessão guiada (cerca de 15 minutos): revisão espaçada, ponto novo, prática intercalada, produção, fecho */
  function sessionPlan(S, l, M, master, caps, due) {
    const f = focus(S, l, M, master), opened = ORDER[l].filter(id => unitOpen(S, id, M) && id !== f), steps = [];
    if (due > 0) steps.push({ k: "cards", n: Math.min(8, due), t: "Revisão espaçada", why: "Lembrar na véspera de esquecer é o que fixa." });
    const u = UNITS[f], gi = u.g.findIndex((g, j) => !S.read[f + "." + j]);
    if (gi >= 0) steps.push({ k: "theory", uid: f, gi, t: "Ponto novo", why: "Um exemplo resolvido antes da prática reduz o esforço inicial." });
    const cur = itemsFor(f, caps), old = opened.flatMap(id => itemsFor(id, caps)), mix = [];
    for (let i = 0; i < 8; i++) { const src = old.length && i % 3 === 2 ? old : cur; const it = pick(src.filter(x => !mix.includes(x)), M(src === cur ? f : src[0].skill), mix.map(x => x.id), S.solved); if (it) mix.push(it); }
    steps.push({ k: "items", items: mix, t: "Prática intercalada", why: "Misturar o portão atual com os antigos obriga a escolher a regra, e não só a aplicá-la." });
    const prod = cur.filter(x => x.type === "order"); if (prod.length) steps.push({ k: "items", items: shuffle(prod).slice(0, 2), t: "Produção", why: "Montar a frase inteira exige mais do que reconhecer a resposta." });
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
  return { LANGS, UNITS, LEVEL_OF, ORDER, UNLOCK, L0, rng, shuffle, deckCards, scriptDecks, wordDeck, itemsFor, options, answerKey, answerText, prompt, pick, levelOpen, unitOpen, prior, focus, placementPlan, sessionPlan, profile };
})();
