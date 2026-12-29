/* Gera o pacote de revisão para falantes nativos: um CSV por idioma, em review/.
   Uso: node tools/review.js
   Cada linha tem um identificador estável. O revisor preenche as três últimas colunas:
   "ok" (s ou n), "correcao" (o texto corrigido) e "comentario". Para aplicar: node tools/apply_review.js review/arquivo.csv */
const fs = require("fs"), vm = require("vm"), path = require("path"), root = path.join(__dirname, "..");
const ctx = { console, Math, Date, JSON, window: {}, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
for (const f of ["data.js", "data_levels.js", "data_bank2.js", "data_culture.js", "data_culture2.js", "data_fil.js", "data_depth.js", "models.js", "game.js", "engine.js", "alpha.js"])
  vm.runInContext(fs.readFileSync(path.join(root, "src", f), "utf8").replace(/^const (\w+) =/gm, "var $1 ="), ctx, { filename: f });
const { DATA, ENGINE, ALPHA } = ctx;
const csv = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
const HEAD = ["id", "nivel", "portao", "tipo", "texto_no_idioma", "leitura", "portugues", "contexto", "ok", "correcao", "comentario"];
fs.mkdirSync(path.join(root, "review"), { recursive: true });
let total = 0;
for (const l of ENGINE.LANGS) {
  const rows = [], D = DATA[l], push = (id, lv, gate, tipo, txt, rd, pt, cx) => rows.push([id, lv, gate, tipo, txt, rd || "", pt || "", cx || "", "", "", ""]);
  D.levels.forEach(L => L.u.forEach(uid => { const u = ENGINE.UNITS[uid];
    u.g.forEach((g, i) => { push(`${uid}.g${i}`, L.id, u.t, "explicação", g.t, "", g.b, "confira se a regra está correta");
      g.ex.forEach((e, j) => push(`${uid}.g${i}.ex${j}`, L.id, u.t, "exemplo", e[0], e[2], e[1], g.t)); });
    u.q.forEach((q, i) => q.k === "o" ? push(`${uid}.q${i}`, L.id, u.t, "montar a frase", q.w.join(" "), "", q.q, "a ordem é a única natural? há outra ordem aceitável?")
      : push(`${uid}.q${i}`, L.id, u.t, "completar", q.o[0], "", q.q, "erradas: " + q.o.slice(1).join(" | ") + (q.e ? " · nota: " + q.e : "") + " · alguma errada também serve?")); }));
  D.dialogs.forEach((d, di) => d.l.forEach((x, i) => push(`dlg${di}.${i}`, D.levels[0].id, d.t, "diálogo, fala " + x[0], x[1], x[3], x[2], "soa natural na fala?")));
  D.decks.forEach(dk => ENGINE.deckCards(l, dk).forEach(c => push(`deck.${dk.id}.${c[0]}`, D.levels[0].id, dk.t, dk.word ? "palavra" : "sinal", c[0], c[1], c[2], "")));
  ALPHA.lessons(l).filter(x => !x.deck).forEach(L => L.cards.forEach(c => push(`alfa.${L.id}.${c[0]}`, D.levels[0].id, L.sec + ": " + L.t, "alfabetização", c[0], c[1], c[2], "a dica de pronúncia ajuda um brasileiro?")));
  D.culture.forEach(n => push(`cult.${n.id}`, "", DATA.cats[n.cat] || "", "nota cultural", "", "", n.t + ": " + n.b, "confira fatos, datas e nomes"));
  const file = path.join(root, "review", `kanmon-revisao-${l}.csv`);
  fs.writeFileSync(file, "\ufeff" + [HEAD, ...rows].map(r => r.map(csv).join(",")).join("\r\n") + "\r\n");
  console.log(D.name, rows.length, "linhas ->", path.relative(root, file)); total += rows.length;
}
console.log("total:", total, "linhas");
