/* Kanmon - learning analytics (sem DOM): transforma o log de respostas em indicadores para o aluno e para a pesquisa.
   Camadas: descritiva (o que aconteceu), diagnóstica (onde está o erro), preditiva (o que os modelos previam) e
   prescritiva (o que estudar agora). Nenhum indicador altera o modelo do aluno. */
const LA = (() => {
  const DAY = 864e5, mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const median = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const counted = (log, tl) => log.filter(r => r.counted && (!tl || r.tl === tl));

  /* descritiva: volume, acerto, tempo de resposta, tempo em tarefa por dia */
  function summary(log, tl) {
    const rows = counted(log, tl), rts = rows.map(r => r.rt).filter(x => x > 0 && x < 12e4);
    return { n: rows.length, acc: rows.length ? rows.filter(r => r.ok).length / rows.length : null, rt: median(rts), minutes: Math.round(rts.reduce((a, b) => a + b, 0) / 6e4), days: new Set(rows.map(r => new Date(r.ts).toDateString())).size };
  }
  function daily(log, days, now) {
    const out = []; const t0 = new Date(now); t0.setHours(0, 0, 0, 0);
    for (let i = days - 1; i >= 0; i--) { const a = +t0 - i * DAY, b = a + DAY, rows = log.filter(r => r.ts >= a && r.ts < b); out.push({ d: new Date(a), n: rows.length, ok: rows.filter(r => r.ok).length, min: Math.round(rows.reduce((s, r) => s + (r.rt > 0 && r.rt < 12e4 ? r.rt : 0), 0) / 6e4) }); }
    return out;
  }
  /* curva de aprendizagem: taxa de erro por oportunidade dentro de cada portão, agregada (lei da prática) */
  function learningCurve(log, tl, max = 12) {
    const seen = {}, buckets = Array.from({ length: max }, () => ({ n: 0, err: 0 }));
    counted(log, tl).forEach(r => { const k = seen[r.skill] = (seen[r.skill] || 0) + 1; if (k <= max) { buckets[k - 1].n++; if (!r.ok) buckets[k - 1].err++; } });
    return buckets.map((b, i) => ({ opp: i + 1, n: b.n, err: b.n ? b.err / b.n : null }));
  }
  /* preditiva: Brier, log-loss, AUC e acurácia de cada modelo sobre as previsões gravadas ANTES de cada resposta */
  function modelScores(log, tl) {
    const rows = counted(log, tl).filter(r => r.preds);
    return KT.IDS.map(k => { const s = KT.score(rows, k); if (!s) return { k, n: 0 };
      const ll = -mean(rows.filter(r => r.preds[k] != null).map(r => Math.log(r.ok ? r.preds[k] : 1 - r.preds[k]))); return Object.assign({ k, logloss: ll }, s); });
  }
  /* calibração do piloto: previsto x observado em 5 faixas */
  function calibration(log, pilot, tl, bins = 5) {
    const out = Array.from({ length: bins }, (_, i) => ({ lo: i / bins, hi: (i + 1) / bins, n: 0, p: 0, y: 0 }));
    counted(log, tl).forEach(r => { if (!r.preds || r.preds[pilot] == null) return; const b = out[Math.min(bins - 1, Math.floor(r.preds[pilot] * bins))]; b.n++; b.p += r.preds[pilot]; b.y += r.ok ? 1 : 0; });
    return out.map(b => ({ lo: b.lo, hi: b.hi, n: b.n, pred: b.n ? b.p / b.n : null, obs: b.n ? b.y / b.n : null }));
  }
  /* metacognição: confiança declarada pelo aluno (1 a 3) x acerto */
  function confidence(log, tl) {
    return [1, 2, 3].map(c => { const rows = counted(log, tl).filter(r => r.conf === c); return { c, n: rows.length, acc: rows.length ? rows.filter(r => r.ok).length / rows.length : null }; });
  }
  /* diagnóstica: por portão e por dimensão; itens mais errados */
  function bySkill(log, tl) {
    const m = {}; counted(log, tl).forEach(r => { const o = m[r.skill] = m[r.skill] || { skill: r.skill, n: 0, ok: 0, last: 0, first: r.before }; o.n++; o.ok += r.ok; o.last = Math.max(o.last, r.ts); o.now = r.after; });
    return Object.values(m);
  }
  function byDim(log, tl) {
    const m = {}; counted(log, tl).forEach(r => { const o = m[r.dim] = m[r.dim] || { dim: r.dim, n: 0, ok: 0 }; o.n++; o.ok += r.ok; });
    return Object.values(m).map(o => Object.assign(o, { acc: o.ok / o.n }));
  }
  function missed(log, tl, top = 5) {
    const m = {}; counted(log, tl).forEach(r => { const o = m[r.item] = m[r.item] || { item: r.item, n: 0, err: 0 }; o.n++; if (!r.ok) o.err++; });
    return Object.values(m).filter(o => o.err > 0).sort((a, b) => b.err - a.err || b.n - a.n).slice(0, top);
  }
  /* efeito de posição: acerto conforme a ordem da questão dentro da mesma sentada (fadiga ou aquecimento).
     A posição do item e o acerto casual são confundidores conhecidos na avaliação de modelos de KT;
     por isso o log guarda a posição e o painel mostra o acerto também corrigido pelo acaso: (acerto - c) / (1 - c). */
  function byPosition(log, tl) {
    const edges = [[1, 5], [6, 10], [11, 15], [16, 20], [21, 999]];
    return edges.map(([a, b]) => { const rows = counted(log, tl).filter(r => r.pos >= a && r.pos <= b); return { label: b > 100 ? a + "+" : a + "-" + b, n: rows.length, acc: rows.length ? rows.filter(r => r.ok).length / rows.length : null }; });
  }
  function corrected(log, tl) { const rows = counted(log, tl); if (!rows.length) return null; const acc = rows.filter(r => r.ok).length / rows.length, c = mean(rows.map(r => r.c || 0)); return Math.max(0, (acc - c) / (1 - c)); }
  /* ganho desde o resultado preliminar: domínio no primeiro registro de cada portão x domínio atual */
  function gain(log, tl, masteryNow) {
    return bySkill(log, tl).map(o => ({ skill: o.skill, before: o.first, now: masteryNow(o.skill), n: o.n }));
  }
  /* prescritiva: até 3 recomendações a partir do log e do estado */
  function advise(ctx) {
    const out = [];
    if (ctx.due > 0) out.push({ k: "cards", t: `Revise ${ctx.due} ${ctx.due === 1 ? "cartão que vence" : "cartões que vencem"} hoje`, why: "O intervalo de revisão já passou; adiar aumenta o esquecimento." });
    const stale = ctx.skills.filter(s => s.n >= 4 && ctx.now - s.last > 7 * DAY).sort((a, b) => a.last - b.last)[0];
    if (stale) out.push({ k: "skill", id: stale.skill, t: `Retome o portão ${ctx.name(stale.skill)}`, why: `Sem prática há ${Math.round((ctx.now - stale.last) / DAY)} dias.` });
    const weak = ctx.skills.filter(s => s.n >= 5 && s.ok / s.n < .6).sort((a, b) => a.ok / a.n - b.ok / b.n)[0];
    if (weak) out.push({ k: "theory", id: weak.skill, t: `Releia a teoria de ${ctx.name(weak.skill)}`, why: `Acerto de ${Math.round(100 * weak.ok / weak.n)}% em ${weak.n} questões.` });
    if (ctx.focus) out.push({ k: "skill", id: ctx.focus, t: `Avance no portão ${ctx.name(ctx.focus)}`, why: `Domínio atual de ${Math.round(100 * ctx.mastery(ctx.focus))}%; o seguinte abre com 60%.` });
    return out.slice(0, 3);
  }
  /* exportação: o log no formato comum da família, mais o estado dos modelos */
  function exportData(S, masteryOf) {
    return { tool: "kanmon", version: 2, exported: new Date().toISOString(), pilot: S.pilot, start: S.start, xp: S.xp,
      mastery: Object.fromEntries(Object.keys(S.skills).map(k => [k, +masteryOf(k).toFixed(4)])), log: S.log };
  }
  return { summary, daily, learningCurve, modelScores, calibration, confidence, bySkill, byDim, missed, gain, advise, exportData, median, mean, byPosition, corrected };
})();
