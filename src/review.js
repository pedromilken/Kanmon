/* Kanmon - itens para revisão por especialistas (falantes nativos e professores).
   A mesma lista alimenta o questionário de revisão da ferramenta (#revisao) e as planilhas de tools/gerar_planilhas.js.
   Cada item tem um identificador estável, que liga a resposta do revisor ao ponto exato do conteúdo. */
const REVIEW = (() => {
  const HEAD = ["id", "nivel", "portao", "tipo", "texto_no_idioma", "leitura", "portugues", "contexto", "ok", "correcao", "comentario", "veredito", "tambem_serve", "revisor"];
  const KINDS = { gap: "completar", order: "montar a frase", ex: "exemplo", rule: "explicação", dlg: "diálogo", word: "palavra", sign: "sinal", alpha: "alfabetização", cult: "nota cultural" };
  const CACHE = {};
  function items(l) {
    if (CACHE[l]) return CACHE[l];
    const out = [], D = DATA[l], push = (id, k, lv, gate, txt, rd, pt, x) => out.push(Object.assign({ id, k, lv, gate, txt: txt || "", rd: rd || "", pt: pt || (rd ? "sinal da escrita; lê-se " + rd : "") }, x || {}));
    D.levels.forEach(L => L.u.forEach(uid => { const u = ENGINE.UNITS[uid];
      u.q.forEach((q, i) => q.k === "o" ? push(`${uid}.q${i}`, "order", L.id, u.t, q.w.join(" "), "", q.q, { w: q.w, a: q.a })
        : push(`${uid}.q${i}`, "gap", L.id, u.t, q.o[0], "", q.q, { wrong: q.o.slice(1), note: q.e || "" }));
      u.g.forEach((g, i) => { g.ex.forEach((e, j) => push(`${uid}.g${i}.ex${j}`, "ex", L.id, u.t, e[0], e[2], e[1], { rule: g.t })); push(`${uid}.g${i}`, "rule", L.id, u.t, g.t, "", g.b); }); }));
    D.dialogs.forEach((d, di) => d.l.forEach((x, i) => push(`dlg${di}.${i}`, "dlg", D.levels[0].id, d.t, x[1], x[3], x[2], { who: x[0] })));
    D.decks.forEach(dk => { if (dk.kana) return; ENGINE.deckCards(l, dk).forEach(c => push(`deck.${dk.id}.${c[0]}`, dk.word ? "word" : "sign", D.levels[dk.lv || 0].id, dk.t, c[0], c[1], c[2])); });
    ALPHA.lessons(l).filter(x => !x.deck).forEach(L => L.cards.forEach(c => push(`alfa.${L.id}.${c[0]}`, "alpha", D.levels[0].id, L.sec + ": " + L.t, c[0], c[1], c[2])));
    D.culture.forEach(n => push(`cult.${n.id}`, "cult", "", DATA.cats[n.cat] || "", "", "", n.t + ": " + n.b));
    return CACHE[l] = out;
  }
  const context = it => it.k === "gap" ? "erradas: " + it.wrong.join(" | ") + (it.note ? " · nota: " + it.note : "") : it.k === "order" ? "há outra ordem aceitável?" + (it.a && it.a.length ? " · já aceitas também: " + it.a.map(x => x.map((w, i) => { const first = it.w[0], low = w === first && i > 0 && !/^I(\b|')/.test(w) ? w[0].toLowerCase() + w.slice(1) : w; return i === 0 ? low[0].toUpperCase() + low.slice(1) : low; }).join(" ")).join(" | ") : "") : it.k === "ex" ? it.rule : it.k === "dlg" ? "fala " + it.who : "";
  const csv = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  /* ans: { id: { v: "ok" | "odd" | "bad", alt: [...], fix, note } } */
  function toCsv(l, ans, who) {
    const rows = items(l).map(it => { const a = (ans || {})[it.id] || {};
      return [it.id, it.lv, it.gate, KINDS[it.k], it.txt, it.rd, it.pt, context(it), a.v ? (a.v === "ok" ? "s" : "n") : "", a.fix || "", a.note || "", a.v === "ok" ? "correto e natural" : a.v === "odd" ? "correto, pouco natural" : a.v === "bad" ? "errado" : "", (a.alt || []).join(" | "), a.v ? who || "" : ""]; });
    return "\ufeff" + [HEAD, ...rows].map(r => r.map(csv).join(",")).join("\r\n") + "\r\n";
  }
  return { items, toCsv, KINDS, HEAD };
})();
