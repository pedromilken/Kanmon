/* Ciclo de auditoria do Kanmon: um comando que confere o conteúdo, atualiza o material de revisão e registra a evolução.
   Uso: node tools/auditar.js            (ciclo completo)
        node tools/auditar.js --sem-historico   (não acrescenta linha ao histórico)
        node tools/auditar.js --llm             (antes, chama os modelos configurados: node tools/auditar_llm.js)
   O que faz, na ordem:
     1. auditoria automática: regras de consistência sobre todo o conteúdo  -> auditoria/automatica/
     2. planilhas de revisão para especialistas                             -> auditoria/humana/planilhas/
     3. material para auditoria por modelos de linguagem                    -> auditoria/llm/manual/prompts/
     4. triagem: junta as respostas dos modelos que houver                  -> auditoria/triagem/
        e cruza cada apontamento com as decisões registradas              -> triagem/pendentes.csv, triagem/para-especialista.csv
     5. conta as revisões humanas devolvidas em auditoria/humana/preenchidas/
     6. evolução: estado por idioma e uma linha no histórico                -> auditoria/evolucao/
     7. relatório de leitura rápida                                         -> auditoria/RELATORIO.md
   Nada aqui altera o conteúdo da ferramenta. */
const fs = require("fs"), vm = require("vm"), path = require("path"), cp = require("child_process"), root = path.join(__dirname, ".."), A = path.join(root, "auditoria");
const run = (cmd, env) => { try { return cp.execSync(cmd, { cwd: root, encoding: "utf8", env: Object.assign({}, process.env, env || {}), stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { return (e.stdout || "") + (e.stderr || ""); } };
const ctx = { console, Math, Date, JSON, window: {}, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
const list = JSON.parse(fs.readFileSync(path.join(root, "tests.js"), "utf8").match(/for \(const f of (\[[^\]]+\])/)[1]);
for (const f of list) vm.runInContext(fs.readFileSync(path.join(root, "src", f), "utf8").replace(/^const (\w+) =/gm, "var $1 ="), ctx, { filename: f });
const { DATA, ENGINE, ALPHA, REVIEW } = ctx, LANGS = ENGINE.LANGS;
const cell = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"', csv = rows => "\ufeff" + rows.map(r => r.map(cell).join(",")).join("\n") + "\n";
function parse(txt) { txt = txt.replace(/^\ufeff/, ""); const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < txt.length; i++) { const ch = txt[i];
    if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === "," || ch === ";") { row.push(cur); cur = ""; } else if (ch === "\n") { row.push(cur.replace(/\r$/, "")); rows.push(row); row = []; cur = ""; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); }
for (const d of ["automatica", "llm/manual/prompts", "llm/manual/respostas", "llm/respostas", "llm/execucoes", "humana/planilhas", "humana/preenchidas", "humana/formulario", "triagem", "evolucao", "uso"]) fs.mkdirSync(path.join(A, d), { recursive: true });

console.log("Conferindo o conteúdo e rodando os testes; leva alguns segundos.");
/* ---------- 1. auditoria automática ---------- */
const P = [], add = (l, g, id, msg) => P.push([l, g, id, msg]);
for (const l of LANGS) { const D = DATA[l], re = D.re ? new RegExp(D.re) : null, pack = !!D.group;
  if (!D.tts) add(l, "aviso", l, "sem código de voz (tts)");
  for (const u of D.units) {
    if (u.q.length < 8) add(l, "aviso", u.id, `portão com ${u.q.length} perguntas escritas (mínimo esperado: 8)`);
    if (u.g.length < 3) add(l, "aviso", u.id, `portão com ${u.g.length} tópicos de teoria (mínimo esperado: 3)`);
    u.q.forEach((q, i) => { const id = `${u.id}.q${i}`;
      if (q.k === "m" || q.o) { const o = q.o || []; if (o.length < 4) add(l, "erro", id, "pergunta com menos de 4 opções"); if (new Set(o).size !== o.length) add(l, "erro", id, "opções repetidas"); if (o.some(x => !String(x).trim())) add(l, "erro", id, "opção vazia"); }
      if (q.k === "o" || q.w) { const w = q.w || []; if (w.length < 2) add(l, "erro", id, "pergunta de ordenar com menos de 2 partes"); }
      if (!q.q) add(l, "erro", id, "pergunta sem enunciado"); });
    u.g.forEach((g, j) => { if (!g.t || !g.b) add(l, "erro", `${u.id}.g${j}`, "tópico sem título ou sem explicação");
      (g.ex || []).forEach((e, k) => { const id = `${u.id}.g${j}.e${k}`; if (pack && !e[1]) add(l, "erro", id, "exemplo sem tradução");
        if (pack && re) { if (!re.test(e[0])) add(l, "erro", id, "exemplo fora da escrita do idioma"); if (!e[2]) add(l, "aviso", id, "exemplo sem leitura em letras latinas"); } }); }); }
  for (const d0 of D.decks) { const d = Object.assign({}, d0, { c: ENGINE.deckCards(l, d0) || [] }), k = d.c.map(c => c[0]); if (new Set(k).size !== k.length) add(l, "erro", "deck." + d.id, "carta repetida no baralho");
    if (d.word) { const m = d.c.map(c => c[2]), dup = m.filter((x, i) => m.indexOf(x) !== i); if (dup.length) add(l, "aviso", "deck." + d.id, "sentido repetido no baralho: " + [...new Set(dup)].join("; "));
      if (pack && re) d.c.forEach(c => { if (!c[1]) add(l, "aviso", `deck.${d.id}.${c[0]}`, "palavra sem leitura em letras latinas"); if (!c[2]) add(l, "erro", `deck.${d.id}.${c[0]}`, "palavra sem tradução"); }); }
    else if (pack) { const r = d.c.map(c => c[1]), dup = r.filter((x, i) => r.indexOf(x) !== i); if (dup.length) add(l, "erro", "deck." + d.id, "leitura repetida entre sinais: " + [...new Set(dup)].join("; ")); } }
  D.levels.forEach((L, i) => { if (!L.u.length) add(l, "erro", "nivel." + L.id, "nível sem portões"); if (i && !D.decks.some(d => d.word && d.lv === i)) add(l, "aviso", "nivel." + L.id, "nível sem baralho de vocabulário"); L.u.forEach(id => { if (!ENGINE.UNITS[id]) add(l, "erro", "nivel." + L.id, "portão inexistente: " + id); }); });
  (D.dialogs || []).forEach((d, i) => d.l.forEach((x, j) => { if (!x[2]) add(l, "erro", `dlg${i}.${j}`, "fala sem tradução"); if (pack && re && !x[3]) add(l, "aviso", `dlg${i}.${j}`, "fala sem leitura em letras latinas"); }));
  if (!(D.dialogs || []).length) add(l, "aviso", l, "sem diálogos");
  if (pack && (D.culture || []).length < 5) add(l, "aviso", l, "menos de 5 notas culturais");
  if (ALPHA.lessons(l).length < 2) add(l, "aviso", l, "menos de 2 lições de alfabetização"); }
fs.writeFileSync(path.join(A, "automatica", "problemas.csv"), csv([["idioma", "gravidade", "id", "problema"], ...P]));

/* ---------- 2 a 4. planilhas, material para modelos, triagem ---------- */
run("node tools/gerar_planilhas.js"); if (process.argv.includes("--llm")) cp.execSync("node tools/auditar_llm.js", { cwd: root, stdio: "inherit" }); run("node tools/gerar_prompts.js"); run("node tools/gerar_prompt_unico.js");
const respDirs = [path.join(A, "llm", "manual", "respostas"), path.join(A, "llm", "respostas")], respDir = "", RP = {}; for (const d of respDirs) for (const f of fs.readdirSync(d).filter(f => f.endsWith(".csv"))) RP[f] = path.join(d, f); const resp = Object.keys(RP);
for (const l of LANGS) if (resp.some(f => f.startsWith(l + "-"))) run("node tools/juntar_respostas.js " + l, { KANMON_QUIET: "1" });

/* ---------- 5 e 6. contagens e evolução ---------- */
const tests = run("node tests.js"), tm = tests.match(/todos os (\d+) testes passaram/), tf = tests.match(/(\d+) de (\d+) testes falharam/);
const html = fs.existsSync(path.join(root, "index.html")) ? fs.readFileSync(path.join(root, "index.html"), "utf8") : "", version = (html.match(/version: "([0-9a-f]+)"/) || [])[1] || "", commit = run("git rev-parse --short HEAD").trim().split("\n")[0];
const filled = fs.readdirSync(path.join(A, "humana", "preenchidas")).filter(f => f.endsWith(".csv"));
const per = LANGS.map(l => { const D = DATA[l], n = P.filter(p => p[0] === l), items = REVIEW.items(l).length;
  const models = new Set(), llm = new Set(), cnt = {}; for (const f of resp.filter(f => f.startsWith(l + "-"))) { const model = f.slice(l.length + 1, -4).replace(/-\d+$/, ""); models.add(model);
    const rows = parse(fs.readFileSync(RP[f], "utf8").replace(/```(?:csv)?/g, "")); rows.shift(); for (const r of rows) { const id = (r[0] || "").trim(); if (!id || id === "RESUMO" || /campo .*vazio/i.test(r.join(" "))) continue; llm.add(id); (cnt[id] = cnt[id] || new Set()).add(model); } }
  let hum = 0, okc = 0, fix = 0; const who = new Set(); for (const f of filled.filter(f => new RegExp(`(^|[-_])${l}([-_.]|$)`).test(f.replace(/^kanmon-revisao-/, "")))) { const rows = parse(fs.readFileSync(path.join(A, "humana", "preenchidas", f), "utf8")), H = rows.shift(), ix = k => H.indexOf(k);
    for (const r of rows) { const v = (r[ix("ok")] || "").trim().toLowerCase(), c = (r[ix("correcao")] || "").trim(), m = (r[ix("comentario")] || "").trim(); if (!v && !c && !m) continue; hum++; if (/^(s|sim|ok|y|yes|x)$/.test(v) && !c) okc++; else fix++; const w = ix("revisor") >= 0 ? (r[ix("revisor")] || "").trim() : ""; if (w) who.add(w); } }
  /* execuções feitas fora desta pasta deixam rastro só no registro de correções */
  const CF = path.join(A, "evolucao", "correcoes.csv"), semResposta = new Set();
  if (fs.existsSync(CF)) { const cr = parse(fs.readFileSync(CF, "utf8")); cr.shift(); for (const r of cr) if (r[1] === l && r[3] === "modelo") (r[4] || "").split(/[,|]/).map(x => x.trim()).filter(Boolean).forEach(m => { if (!models.has(m)) { models.add(m); semResposta.add(m); } }); }
  const stage = hum >= items * .8 ? "revisado por especialista" : hum ? "revisão humana em andamento" : models.size ? "auditado por modelos" : "só auditoria automática";
  return { l, nome: D.name, familia: D.sub || ({ ja: "japônica", zh: "sino-tibetana", ko: "coreânica", fil: "austronésia", en: "germânica", de: "germânica", es: "românica", fr: "românica" })[l] || "", niveis: D.levels[0].t + " até " + D.levels[D.levels.length - 1].t.replace(/^(CEFR|JLPT|HSK|TOPIK) /, ""), portoes: D.units.length, perguntas: D.units.reduce((a, u) => a + u.q.length, 0), exercicios: D.units.reduce((a, u) => a + ENGINE.itemsFor(u.id).length, 0), licoes: ALPHA.lessons(l).length,
    palavras: D.decks.filter(d => d.word).reduce((a, d) => a + (ENGINE.deckCards(l, d) || []).length, 0), dialogos: (D.dialogs || []).length, notas: (D.culture || []).length, linhas: items, erros: n.filter(p => p[1] === "erro").length, avisos: n.filter(p => p[1] === "aviso").length,
    modelos: [...models].map(m => m + (semResposta.has(m) ? " (sem arquivo de resposta)" : "")).join(", "), llm: llm.size, llm2: Object.values(cnt).filter(s => s.size > 1).length, humanas: hum, aprovadas: okc, corrigidas: fix, revisores: who.size, etapa: stage }; });
const HP = ["idioma", "nome", "familia", "niveis", "portoes", "perguntas_escritas", "exercicios", "licoes_escrita", "palavras", "dialogos", "notas_culturais", "linhas_de_revisao", "erros_automaticos", "avisos_automaticos", "modelos", "linhas_apontadas_por_modelos", "apontadas_por_2_ou_mais", "linhas_com_revisao_humana", "aprovadas", "com_correcao", "revisores", "etapa"];
fs.writeFileSync(path.join(A, "evolucao", "por-idioma.csv"), csv([HP, ...per.map(p => [p.l, p.nome, p.familia, p.niveis, p.portoes, p.perguntas, p.exercicios, p.licoes, p.palavras, p.dialogos, p.notas, p.linhas, p.erros, p.avisos, p.modelos, p.llm, p.llm2, p.humanas, p.aprovadas, p.corrigidas, p.revisores, p.etapa])]));
const sum = k => per.reduce((a, p) => a + p[k], 0), today = new Date().toISOString().slice(0, 10), corrFile = path.join(A, "evolucao", "correcoes.csv");
if (!fs.existsSync(corrFile)) fs.writeFileSync(corrFile, csv([["data", "idioma", "id", "origem", "quem", "antes", "depois", "observacao"]]));
const corr = parse(fs.readFileSync(corrFile, "utf8")).length - 1;
const HH = ["data", "versao", "commit", "idiomas", "portoes", "perguntas_escritas", "exercicios", "licoes_escrita", "palavras", "linhas_de_revisao", "testes_aprovados", "testes_falhos", "kb_da_pagina", "erros_automaticos", "avisos_automaticos", "idiomas_auditados_por_modelos", "linhas_apontadas_por_modelos", "idiomas_com_revisao_humana", "linhas_com_revisao_humana", "correcoes_registradas"];
const line = [today, version, commit, LANGS.length, sum("portoes"), sum("perguntas"), sum("exercicios"), sum("licoes"), sum("palavras"), sum("linhas"), tm ? +tm[1] : tf ? tf[2] - tf[1] : "", tf ? +tf[1] : 0, Math.round(Buffer.byteLength(html) / 1024), sum("erros"), sum("avisos"), per.filter(p => p.modelos).length, sum("llm"), per.filter(p => p.humanas).length, sum("humanas"), corr];
const histFile = path.join(A, "evolucao", "historico.csv"), hist = fs.existsSync(histFile) ? parse(fs.readFileSync(histFile, "utf8")) : [HH], last = hist[hist.length - 1];
if (!process.argv.includes("--sem-historico") && !(hist.length > 1 && last.slice(1).join("|") === line.slice(1).map(String).join("|"))) hist.push(line);
fs.writeFileSync(histFile, csv(hist));

/* ---------- decisões sobre os apontamentos e cobertura dos modelos ---------- */
const LIB = require("./lib_auditoria.js"), ST = LIB.status(LIB.flags(), LIB.decisions()), cnt = (l, d) => ST.filter(f => f.idioma === l && (!d || f.decisao === d)).length, FH = ["idioma", "id", "modelo", "origem", "veredito", "correcao", "tambem_serve", "comentario", "decisao", "motivo"], frow = f => [f.idioma, f.id, f.modelo, f.origem, f.veredito, f.correcao, f.tambem, f.comentario, f.decisao, f.motivo];
fs.writeFileSync(path.join(A, "triagem", "pendentes.csv"), csv([FH, ...ST.filter(f => f.decisao === "pendente").map(frow)]));
fs.writeFileSync(path.join(A, "triagem", "para-especialista.csv"), csv([FH, ...ST.filter(f => f.decisao === "especialista").map(frow)]));
const COV = LIB.coverage(), pend = ST.filter(f => f.decisao === "pendente").length, desat = COV.filter(c => c.emDia < c.pedacos).length;

/* ---------- 7. relatório ---------- */
const errs = P.filter(p => p[1] === "erro"), tab = (h, rows) => `| ${h.join(" | ")} |\n|${h.map(() => "---").join("|")}|\n` + rows.map(r => `| ${r.join(" | ")} |`).join("\n");
const rel = `# Kanmon: relatório de auditoria

Gerado em ${today} por \`node tools/auditar.js\`. Versão ${version}, commit ${commit}.

## Resumo

- Idiomas: ${LANGS.length}
- Portões: ${sum("portoes")}; perguntas escritas: ${sum("perguntas")}; exercícios: ${sum("exercicios")}
- Linhas de revisão: ${sum("linhas")}
- Testes: ${tm ? tm[1] + " aprovados, nenhum falho" : tf ? tf[1] + " falhos de " + tf[2] : "não foi possível ler o resultado"}
- Auditoria automática: ${sum("erros")} erros e ${sum("avisos")} avisos
- Auditoria por modelos: ${per.filter(p => p.modelos).length} idiomas com resposta, ${sum("llm")} linhas apontadas, ${sum("llm2")} por dois ou mais modelos
- Revisão humana: ${per.filter(p => p.humanas).length} idiomas com planilha devolvida, ${sum("humanas")} linhas revistas (${sum("aprovadas")} aprovadas, ${sum("corrigidas")} com correção)
- Correções registradas: ${corr}
- Apontamentos dos modelos: ${ST.length}; pendentes de decisão: ${pend}; à espera do especialista: ${ST.filter(f => f.decisao === "especialista").length}

## Estado por idioma

${tab(["Idioma", "Níveis", "Portões", "Exercícios", "Linhas", "Erros", "Avisos", "Modelos", "Apontadas", "Humanas", "Etapa"], per.map(p => [p.nome, p.niveis, p.portoes, p.exercicios, p.linhas, p.erros, p.avisos, p.modelos || "nenhum", p.llm, p.humanas, p.etapa]))}

## Apontamentos dos modelos e decisões

Cada apontamento recebe uma decisão em \`triagem/decisoes.csv\` (\`node tools/decidir.js\`). Os pendentes estão em \`triagem/pendentes.csv\`.

${tab(["Idioma", "Apontamentos", "Aplicados", "Sem mudança", "Rejeitados", "Para o especialista", "Pendentes"], per.filter(p => cnt(p.l)).map(p => [p.nome, cnt(p.l), cnt(p.l, "aplicada"), cnt(p.l, "sem_mudanca"), cnt(p.l, "rejeitada"), cnt(p.l, "especialista"), cnt(p.l, "pendente")]))}

## Cobertura das execuções automáticas

${COV.length ? tab(["Modelo", "Nome no provedor", "Idioma", "Pedaços em dia", "Apontamentos", "Descartados por vazios", "Linhas apontadas ao todo", "Na triagem", "Última execução"], COV.map(c => [c.modelo, c.nome, c.idioma, c.emDia + " de " + c.pedacos + (c.emDia < c.pedacos ? " (refazer)" : ""), c.apontamentos, c.vazios, c.linhas ? Math.round(100 * (c.apontamentos + c.vazios) / c.linhas) + "%" : "", c.ruidosa ? "não: apontou demais" : "sim", c.data.slice(0, 10)])) : "Nenhuma execução automática ainda. Veja \`auditoria/README.md\`."}

Um modelo que aponta mais de um quarto das linhas de um idioma fica fora da triagem: nessa proporção, o que ele devolve é ruído, não auditoria. O resultado continua guardado em \`llm/execucoes/\`.

As respostas coladas à mão de conversas com modelos não têm controle de versão: valem para o conteúdo da data em que foram dadas.

## Erros da auditoria automática

${errs.length ? tab(["Idioma", "Id", "Problema"], errs.slice(0, 60).map(p => [p[0], "`" + p[2] + "`", p[3]])) + (errs.length > 60 ? `\n\nMais ${errs.length - 60} em \`automatica/problemas.csv\`.` : "") : "Nenhum."}

Os avisos estão em \`automatica/problemas.csv\`.

## Histórico

${tab(["Data", "Versão", "Idiomas", "Portões", "Exercícios", "Testes", "Erros", "Avisos", "Linhas por modelos", "Linhas humanas", "Correções"], hist.slice(1).slice(-12).map(r => [r[0], r[1], r[3], r[4], r[6], r[10], r[13], r[14], r[16], r[18], r[19]]))}
`;
fs.writeFileSync(path.join(A, "RELATORIO.md"), rel);
const vaz = LIB.scanSecrets(); if (vaz.length) console.log("ATENÇÃO: há chave de API dentro da pasta do projeto. Não envie nem publique a pasta antes de resolver:\n" + vaz.map(v => `  ${v[0]}: ${v[1]}`).join("\n") + "\n  Para mover as chaves para fora da pasta: node tools/chaves.js mover");
console.log(`${LANGS.length} idiomas; ${sum("erros")} erros e ${sum("avisos")} avisos automáticos; ${per.filter(p => p.modelos).length} idiomas com auditoria por modelos; ${per.filter(p => p.humanas).length} com revisão humana.\n${ST.length} apontamentos de modelos; ${pend} pendentes de decisão${desat ? "; " + desat + " execuções automáticas desatualizadas" : ""}.\n-> auditoria/RELATORIO.md`);
