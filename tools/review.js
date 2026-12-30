/* Gera as planilhas de revisão para especialistas: um CSV por idioma, em review/.
   Uso: node tools/review.js
   A lista de itens é a mesma do questionário de revisão da ferramenta (#revisao), definida em src/review.js.
   O revisor preenche "ok" (s ou n), "correcao" e "comentario"; quem responde pelo questionário já baixa o arquivo preenchido.
   Para ler um arquivo preenchido: node tools/apply_review.js review/arquivo.csv */
const fs = require("fs"), vm = require("vm"), path = require("path"), root = path.join(__dirname, "..");
const ctx = { console, Math, Date, JSON, window: {}, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
for (const f of ["data.js", "data_levels.js", "data_bank2.js", "data_culture.js", "data_culture2.js", "data_fil.js", "data_depth.js", "data_vocab.js", "pack_en.js", "pack_es.js", "pack_fr.js", "pack_de.js", "pack_ru.js", "pack_hi.js", "pack_ur.js", "pack_bn.js", "pack_mr.js", "pack_pa.js", "models.js", "game.js", "engine.js", "alpha.js", "review.js"])
  vm.runInContext(fs.readFileSync(path.join(root, "src", f), "utf8").replace(/^const (\w+) =/gm, "var $1 ="), ctx, { filename: f });
const { DATA, ENGINE, REVIEW } = ctx; let total = 0;
fs.mkdirSync(path.join(root, "review"), { recursive: true });
for (const l of ENGINE.LANGS) { const n = REVIEW.items(l).length, file = path.join(root, "review", `kanmon-revisao-${l}.csv`);
  fs.writeFileSync(file, REVIEW.toCsv(l, {}, "")); console.log(DATA[l].name, n, "linhas ->", path.relative(root, file)); total += n; }
console.log("total:", total, "linhas");
