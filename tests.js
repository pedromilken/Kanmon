/* Testes sem navegador: node tests.js */
const fs = require("fs"), vm = require("vm");
const ctx = { console, Math, Date, JSON, window: {}, localStorage: { getItem: () => null, setItem() {} } };
vm.createContext(ctx);
for (const f of ["data.js", "data_levels.js", "data_bank2.js", "data_culture.js", "data_culture2.js", "data_fil.js", "data_depth.js", "data_vocab.js", "pack_en.js", "pack_es.js", "pack_fr.js", "pack_de.js", "pack_ru.js", "pack_hi.js", "pack_ur.js", "pack_bn.js", "pack_mr.js", "pack_pa.js", "pack_tr.js", "pack_id.js", "pack_vi.js", "pack_ar.js", "pack_ta.js", "pack_te.js", "models.js", "game.js", "engine.js", "alpha.js", "review.js", "la.js", "llm.js", "tutor.js"]) vm.runInContext(fs.readFileSync(__dirname + "/src/" + f, "utf8").replace(/^const (\w+) =/gm, "var $1 ="), ctx, { filename: f });
const { DATA, ENGINE: E, KT, LA, TUTOR, ALPHA, REVIEW } = ctx;
const CORE = ["ja", "zh", "ko", "fil"];
let fail = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fail++; console.log("FALHOU:", m); } };
/* escadas de níveis */
ok(DATA.ja.levels.map(l => l.id).join() === "N5,N4,N3,N2,N1", "japonês: N5 a N1");
ok(DATA.zh.levels.length === 7 && DATA.ko.levels.length === 6, "mandarim: 7 faixas; coreano: 6 níveis");
for (const l of E.LANGS) {
  const ids = DATA[l].units.map(u => u.id), inLv = DATA[l].levels.flatMap(L => L.u);
  ok(new Set(ids).size === ids.length, l + ": ids de portão únicos");
  ok(inLv.length === ids.length && inLv.every(id => ids.includes(id)), l + ": todo portão pertence a exatamente um nível");
  ok(DATA[l].units.every(u => u.g.length >= 3 && u.q.length >= 4), l + ": todo portão tem teoria e questões");
  ok(DATA[l].culture.every(c => c.lv < DATA[l].levels.length && c.b.length > 80), l + ": notas de cultura válidas");
}
ok(DATA.shared.length >= 5, "notas comuns aos três idiomas");
/* itens */
const caps = { voice: true }, all = E.LANGS.flatMap(l => E.ORDER[l].flatMap(id => E.itemsFor(id, caps)));
ok(new Set(all.map(i => i.id)).size === all.length, "ids de item únicos (" + all.length + ")");
ok(all.every(i => i.d >= 1 && i.d <= 3 && i.c > 0 && i.c < 1 && i.dim && i.lv && i.tl), "itens têm d, c, dim, lv e tl");
for (const it of all) {
  const o = E.options(it, 1), k = E.answerKey(it);
  if (it.type === "type") { if (!it.acc.length || !E.typeOk(it, (it.p ? it.card[0] : it.card[1]).split(",")[0])) { ok(false, "digitação sem resposta aceita: " + it.id); break; } continue; }
  if (it.type === "order") { if (o.length < 2) { ok(false, "frase curta demais: " + it.id); break; } continue; }
  if (!o.some(x => x.key === k)) { ok(false, "resposta fora das opções: " + it.id); break; }
  if (new Set(o.map(x => x.key)).size !== o.length) { ok(false, "opções repetidas: " + it.id); break; }
  if (o.length < 3) { ok(false, "menos de 3 opções: " + it.id); break; }
}
ok(all.filter(i => i.type === "gap").every(i => new Set(i.q.o).size === i.q.o.length), "lacunas sem opções repetidas");
/* rastreamento, desbloqueio e nivelamento */
const S = { skills: {}, solved: {}, read: {}, start: {}, free: false, pilot: "elo" };
const M = id => S.skills[id] ? KT.mastery(S.skills[id], "elo") : ((S.start[E.UNITS[id].tl] || 0) > E.LEVEL_OF[id] ? .7 : 0);
ok(E.unitOpen(S, "ja1", M) && !E.unitOpen(S, "ja2", M), "só o primeiro portão abre no início");
ok(!E.levelOpen(S, "ja", 1, M), "N4 fechado no início");
const tr = KT.ensure({ L: .15 }), it = all.find(i => i.skill === "ja1" && i.type === "gap");
const p0 = KT.predictAll(tr, it, it.c); ok(Object.keys(p0).length === 5 && Object.values(p0).every(p => p > 0 && p < 1), "cinco modelos preveem antes da resposta");
for (let i = 0; i < 12; i++) KT.updateAll(tr, it, it.c, 1);
ok(KT.mastery(tr, "elo") > .6, "12 acertos passam de 60% (" + KT.mastery(tr, "elo").toFixed(2) + ")");
S.skills.ja1 = tr; ok(!E.unitOpen(S, "ja2", M), "60% de domínio sem evidência mínima não libera o portão seguinte");
tr.ev = { n: 12, d: Object.fromEntries(E.need("ja1").dims.map(d => [d, 2])) }; ok(E.evidence(S, "ja1").ok && E.unitOpen(S, "ja2", M), "com evidência mínima por habilidade, o segundo portão abre");
tr.ev = { n: 9, d: { grammar: 9 } }; ok(!E.evidence(S, "ja1").ok && E.evidence(S, "ja1").missD.length === E.need("ja1").dims.length - 1, "faltar uma habilidade trabalhada bloqueia a liberação");
tr.ev = { n: 12, d: Object.fromEntries(E.need("ja1").dims.map(d => [d, 2])) };
ok(E.need("ja1").n === 8 && E.need("ko9").n === 10 && E.need("ja6").dims.includes("translate"), "a evidência exigida depende do portão");
ok(E.estimate(S, "ja2", M, []) > 0 && E.estimate(S, "ja1", M, []) === 0, "estimativa de questões restantes");
S.start.zh = 2; ok(E.levelOpen(S, "zh", 2, M) && E.unitOpen(S, "zh5", M) && !E.levelOpen(S, "zh", 3, M), "nivelamento abre até o nível de entrada");
ok(E.prior(S, "zh1", M) === .7, "portões abaixo da entrada começam em 70%");
/* teste adaptativo: comprimento variável, parada por erro-padrão, nível coerente com a habilidade */
function cat(l, theta) { const st = E.catStart(l); while (!E.catDone(st)) { const it = E.catNext(st); const p = it.c + (1 - it.c) / (1 + Math.exp(-E.CAT.A * (theta - E.catB(it)))); E.catAnswer(st, it, Math.random() < p); } return st; }
for (const l of E.LANGS) {
  const lo = Array.from({ length: 12 }, () => cat(l, -3.5)), hi = Array.from({ length: 12 }, () => cat(l, 3.2));
  ok(lo.concat(hi).every(s => s.resp.length >= E.CAT.MIN && s.resp.length <= E.CAT.MAX), l + ": de " + E.CAT.MIN + " a " + E.CAT.MAX + " questões");
  ok(lo.every(s => s.resp.length === E.CAT.MAX || s.se <= E.CAT.SE || s.used.length === s.pool.length), l + ": parada por erro-padrão ou pelo máximo");
  const mlo = lo.reduce((a, s) => a + E.catLevel(s), 0) / 12, mhi = hi.reduce((a, s) => a + E.catLevel(s), 0) / 12;
  ok(mlo < 1 && mhi > DATA[l].levels.length - 2.2, l + ": iniciante entra no primeiro nível e avançado perto do último (" + mlo.toFixed(1) + " / " + mhi.toFixed(1) + ")");
  ok(lo.concat(hi).every(s => Object.keys(s.dims).length >= 2), l + ": o teste cobre mais de uma habilidade");
}
const plan = E.sessionPlan(S, "ja", M, .85, caps, 4);
ok(plan.focus === "ja2" && plan.steps[0].k === "cards" && plan.steps.some(s => s.k === "items" && s.items.some(i => i.skill === "ja1")) && plan.steps[plan.steps.length - 1].k === "close", "sessão guiada: revisão, intercalação com portão antigo e fecho");
/* learning analytics sobre um log sintético */
const log = []; let t = Date.now() - 3 * 864e5; const tr2 = KT.ensure({ L: .15 });
for (let i = 0; i < 40; i++) { const y = Math.random() < .3 + i * .015 ? 1 : 0, preds = KT.predictAll(tr2, it, it.c), b = KT.mastery(tr2, "elo"); KT.updateAll(tr2, it, it.c, y); log.push({ ts: t += 6e4, item: it.id, skill: "ja1", tl: "ja", dim: "grammar", ok: y, counted: 1, preds, rt: 4000, before: b, after: KT.mastery(tr2, "elo"), conf: 1 + i % 3 }); }
const sm = LA.summary(log, "ja"); ok(sm.n === 40 && sm.rt === 4000 && sm.minutes >= 2, "resumo descritivo");
ok(LA.learningCurve(log, "ja").length === 12 && LA.learningCurve(log, "ja")[0].n === 1, "curva de aprendizagem por oportunidade");
const ms = LA.modelScores(log, "ja"); ok(ms.length === 5 && ms.every(m => m.brier >= 0 && m.brier <= 1 && m.logloss > 0), "métricas dos cinco modelos");
ok(LA.calibration(log, "elo", "ja").reduce((a, b) => a + b.n, 0) === 40, "calibração cobre todas as respostas");
ok(LA.confidence(log, "ja").reduce((a, b) => a + b.n, 0) === 40, "confiança declarada");
ok(LA.gain(log, "ja", () => .5)[0].before != null, "ganho desde o início");
ok(LA.byPosition(log.map((r, i) => Object.assign({ pos: i + 1, c: .25 }, r)), "ja").reduce((a, b) => a + b.n, 0) === 40 && LA.corrected(log.map(r => Object.assign({ c: .25 }, r)), "ja") <= sm.acc, "efeito de posição e acerto além do acaso");
ok(LA.advise({ due: 3, skills: LA.bySkill(log, "ja"), now: Date.now(), name: x => x, mastery: () => .3, focus: "ja1" }).length >= 2, "recomendações");
/* tutor: validação das questões geradas */
const gen = '[{"q":"Eu: わたし（　）がくせい です。","o":["は","を","に","で"],"e":"tópico"}]';
ok(TUTOR.parseItems('texto ' + gen + ' fim', "ja").length === 1, "questão gerada válida é aceita");
ok(TUTOR.parseItems(gen, "ko").length === 0 && TUTOR.parseItems(gen, "zh").length === 0, "portão de forma recusa questão na escrita errada");
ok(TUTOR.parseItems('[{"q":"sem lacuna","o":["a","b","c","d"]},{"q":"x（　）","o":["a","a","c","d"]}]').length === 0, "questões sem lacuna ou com opções repetidas são recusadas");
ok(TUTOR.SYS.hint("ja", { level: "JLPT N5", weakest: [], strongest: [] }, { q: "q", opts: "a|b" }).includes("sem revelar"), "a pista não revela a resposta");
/* tagalo */
ok(DATA.fil.levels.map(l => l.id).join() === "A1,A2,B1,B2,C1" && E.ORDER.fil.length === 12, "tagalo: CEFR A1 a C1, 12 portões");
ok(DATA.fil.units.every(u => u.q.length >= 8 && u.q.every(q => q.k === "o" ? q.w.length >= 2 : q.o.length === 4 && new Set(q.o).size === 4)), "tagalo: 8+ questões por portão, opções distintas");
ok(E.ORDER.fil.every(id => E.itemsFor(id, {}).length >= 8) && E.itemsFor("fil1", {}).some(i => i.type === "script") && E.itemsFor("fil2", {}).some(i => i.type === "read"), "tagalo: itens de Baybayin e de leitura no nível inicial");
ok(DATA.fil.culture.length === 15 && DATA.fil.culture.every(n => DATA.cats[n.cat]), "tagalo: 15 notas, todas com categoria");
ok(TUTOR.parseItems(gen, "fil").length === 0, "portão de forma: questão em japonês recusada no tagalo");
{ let st = E.catStart("fil"), k = 0; while (!E.catDone(st) && k < 40) { const it = E.catNext(st); if (!it) break; E.catAnswer(st, it, 0); k++; } ok(k >= 8 && E.catLevel(st) === 0, "nivelamento do tagalo: iniciante entra no A1 (" + k + " itens)"); }
/* geradores de exercícios e alfabetização */
for (const l of E.LANGS) {
  const its = E.ORDER[l].flatMap(id => E.itemsFor(id, { voice: true }));
  ok(new Set(its.map(i => i.id)).size === its.length, l + ": ids de itens únicos");
  ok(its.filter(i => i.q && i.q.o).every(i => i.q.o.length === 4 && new Set(i.q.o).size === 4 && E.answerKey(i) === i.q.o[0]), l + ": itens de escolha com 4 opções distintas");
  ok(E.ORDER[l].every(id => E.itemsFor(id, {}).length >= 19), l + ": ao menos 19 exercícios por portão");
  ok(["mean", "prod", "rev"].every(t => its.some(i => i.type === t)), l + ": tipos gerados presentes");
  const Ls = ALPHA.lessons(l); ok(Ls.length >= (CORE.includes(l) ? 5 : 2) && new Set(Ls.map(x => x.id)).size === Ls.length && Ls.every(x => x.cards.length >= 2 && x.t), l + ": lições de alfabetização (" + Ls.length + ")");
  ok(Ls.every(x => { const a = ALPHA.items(l, x, { voice: true }); return a.length >= x.cards.length && a.every(i => i.type === "type" ? i.acc.length : i.q.o.length === 4 && new Set(i.q.o).size === 4); }), l + ": toda lição gera prática válida");
}
{ const t = E.itemsFor("ja1", {}).find(i => i.type === "type" && i.card[1] === "shi"); ok(t && E.typeOk(t, " Shi ") && !E.typeOk(t, "si") && !E.typeOk(t, ""), "digitação: confere a leitura sem diferenciar maiúsculas"); }
{ const t = E.itemsFor("zh1", {}).find(i => i.type === "type"); ok(t && E.typeOk(t, t.card[1]) && E.typeOk(t, t.card[1].normalize("NFD").replace(/[\u0300-\u036f]/g, "")), "digitação: pinyin aceito com ou sem tom"); }
ok(ALPHA.lessons("ko").some(x => x.cards.some(c => c[0] === "가")) && ALPHA.lessons("ja").some(x => x.cards.some(c => c[0] === "が" && c[1] === "ga")) && ALPHA.lessons("ja").some(x => x.cards.some(c => c[0] === "キャ" && c[1] === "kya")), "alfabetização: sílabas do hangul, sons sonoros e combinados do kana");
/* segundo portão dos níveis acima do inicial */
for (const l of E.LANGS) ok(DATA[l].levels.slice(1).every(L => L.u.length >= (CORE.includes(l) ? 2 : 1)) && DATA[l].units.filter(u => /b$/.test(u.id)).every(u => u.g.length >= 4 && u.q.length >= 9 && u.g.every(g => g.t && g.b && g.ex.length)), l + ": todo nível acima do inicial tem ao menos dois portões completos");
ok(DATA.zh.units.filter(u => /b$/.test(u.id)).every(u => u.g.every(g => g.ex.every(e => e[2]))), "mandarim: exemplos novos com pinyin");
/* vocabulário por nível e questionário de revisão */
for (const l of E.LANGS) {
  ok(DATA[l].levels.every((L, i) => !i || DATA[l].decks.some(d => d.word && d.lv === i && d.c.length === (CORE.includes(l) ? 16 : 12) && new Set(d.c.map(c => c[0])).size === d.c.length)), l + ": vocabulário em cada nível acima do inicial");
  ok(DATA[l].levels.every((L, i) => !i || L.u.every(id => E.itemsFor(id, {}).some(x => x.dim === "vocab"))), l + ": todo portão avançado tem exercício de vocabulário");
  const its = REVIEW.items(l); ok(its.length > (CORE.includes(l) ? 300 : 150) && new Set(its.map(x => x.id)).size === its.length, l + ": itens de revisão com ids únicos (" + its.length + ")");
  const a = {}; a[its[0].id] = { v: "bad", alt: ["x"], fix: 'a "b"', note: "n" }; const csv = REVIEW.toCsv(l, a, "Fulano");
  ok(csv.split("\r\n").length === its.length + 2 && csv.includes('"a ""b"""') && csv.includes("errado") && csv.includes("Fulano"), l + ": exportação da revisão em CSV");
}
ok(DATA.weeks.every(w => w.length === 4), "roteiro de 12 semanas com os quatro idiomas");
/* pacotes indo-europeus */
ok(["en", "es", "fr", "de"].every(l => E.LANGS.includes(l) && DATA[l].group === "ie" && DATA[l].latin && DATA[l].levels.length === 5), "pacotes indo-europeus carregados, com escada A1 a C1");
for (const l of ["en", "es", "fr", "de"]) { const x = E.itemsFor(l + "1", {}).find(i => i.type === "type" && i.p); ok(x && E.typeOk(x, x.card[0]) && E.typeOk(x, x.card[0].toUpperCase()) && !E.typeOk(x, "zzz") && E.prompt(x) === x.card[2], l + ": exercício de escrever a palavra");
  ok(DATA[l].units.every(u => u.q.filter(q => q.k === "m").every(q => q.o.length === 4 && new Set(q.o).size === 4)), l + ": quatro opções distintas em cada questão"); }
ok(TUTOR.parseItems(gen, "de").length === 0, "portão de forma: questão em japonês recusada no alemão");
{ const it = E.itemsFor("bn4", {}).find(i => i.type === "order" && i.q.a); ok(it && E.orderOk(it, it.q.w) && E.orderOk(it, it.q.a[0]) && !E.orderOk(it, it.q.w.slice().reverse()), "montar a frase: ordem alternativa declarada é aceita");
  ok(E.LANGS.every(l => DATA[l].units.every(u => u.q.filter(q => q.a).every(q => q.a.every(a => a.slice().sort().join() === q.w.slice().sort().join())))), "ordens alternativas usam as mesmas palavras da principal"); }
/* correções da auditoria de dez/2026 */
{ const ty = (u, w) => E.itemsFor(u, {}).find(i => i.type === "type" && i.card[0] === w), all2 = E.LANGS.flatMap(l => E.ORDER[l].flatMap(u => E.itemsFor(u, {}).filter(i => i.type === "type")));
  const plain = s => s.split(",")[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/đ/gi, "d").replace(/ß/g, "ss").replace(/œ/g, "oe");
  ok(all2.every(i => E.typeOk(i, plain(i.p ? i.card[0] : i.card[1]))), "digitação: toda palavra é aceita no teclado comum, sem os sinais");
  const h = all2.find(i => i.card[0] === "hayır"); ok(h && E.typeOk(h, "hayır") && E.typeOk(h, "hayir") && !E.typeOk(h, "hayr"), "turco: hayir vale, hayr não");
  const z = E.itemsFor("zh1", {}).find(i => i.type === "type" && /[\u0300-\u036f]/.test(i.card[1].normalize("NFD"))); ok(E.typeMarks(z, z.card[1]) === true && E.typeMarks(z, plain(z.card[1])) === false, "mandarim: a falta do tom é percebida");
  ok(E.typeMarks(E.itemsFor("en1", {}).find(i => i.type === "type"), "x") === null, "palavra sem sinal não gera aviso"); }
{ let sd = 7; const R = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; };
  const run = (uid, f, N) => { const S = { skills: {}, solved: {}, start: {} }, M = id => S.skills[id] ? KT.mastery(S.skills[id], "elo") : 0, its = E.itemsFor(uid, { voice: true }), t = KT.ensure({ L: .15 }), rec = []; t.ev = { n: 0, d: {}, p: 0 }; S.skills[uid] = t;
    for (let n = 0; n < N; n++) { const it = E.pickIn(S, uid, its, M, rec.slice(-6), R), y = R() < f(it) ? 1 : 0; KT.updateAll(t, it, it.c, y); rec.push(it.id); if (y) S.solved[it.id] = 1; t.ev.n++; t.ev.d[it.dim] = (t.ev.d[it.dim] || 0) + 1; if (y && E.isProd(it)) t.ev.p++; if (E.passed(S, uid, M)) return n + 1; } return 0; };
  const G = E.LANGS.flatMap(l => E.ORDER[l]), share = (f, N) => G.filter(u => run(u, f, N)).length / G.length;
  const sabe = share(i => i.c + (1 - i.c) * .9, 30), rec = share(i => E.isProd(i) ? i.c : i.c + (1 - i.c) * .9, 30), chuta = share(i => i.c, 30);
  ok(sabe >= .97, "quem sabe abre o portão em até 30 questões (" + sabe.toFixed(2) + ")"); ok(rec <= .1, "quem só reconhece não abre (" + rec.toFixed(2) + ")"); ok(chuta <= .02, "quem só chuta não abre (" + chuta.toFixed(2) + ")"); }
{ const S = { skills: { ja1: { ev: { n: 12, d: Object.fromEntries(E.need("ja1").dims.map(d => [d, 2])) } } }, start: {} }; ok(E.evidence(S, "ja1").ok, "progresso salvo antes da regra de produção continua valendo"); }
console.log(fail ? fail + " de " + n + " testes falharam" : "todos os " + n + " testes passaram");
process.exit(fail ? 1 : 0);
