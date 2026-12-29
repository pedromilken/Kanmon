#!/usr/bin/env python3
"""Gera o formulário de avaliação da ferramenta por especialistas, a partir de uma única lista de perguntas:
  avaliacao.html                 página à parte, em português e em inglês, que baixa as respostas em arquivo
  tools/criar_google_forms.gs    script que cria o mesmo formulário no Google Forms (colar em script.google.com e executar)
Uso: python3 tools/build_form.py"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
SCALE = {"pt": ["Discordo totalmente", "Discordo", "Neutro", "Concordo", "Concordo totalmente"], "en": ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]}
# (id, título pt, título en, descrição pt, descrição en, [(id, pt, en)])
SECTIONS = [
 ("ling", "Correção linguística", "Linguistic accuracy", "Frases de exemplo, explicações e traduções, em Aprender > Gramática e cultura e nos exercícios.", "Example sentences, explanations and translations, under Aprender > Gramática e cultura and in the exercises.", [
  ("gram", "As frases de exemplo estão gramaticalmente corretas.", "The example sentences are grammatically correct."),
  ("nat", "As frases soam naturais para um falante nativo.", "The sentences sound natural to a native speaker."),
  ("regra", "As explicações das regras estão corretas.", "The grammar explanations are correct."),
  ("trad", "As traduções para o português correspondem ao sentido das frases.", "The Portuguese translations match the meaning of the sentences."),
  ("leit", "As leituras e romanizações (kana, pinyin, romanização) estão corretas.", "Readings and romanizations (kana, pinyin, romanization) are correct."),
  ("vocab", "O vocabulário é adequado ao nível em que aparece.", "The vocabulary suits the level where it appears.")]),
 ("exer", "Exercícios", "Exercises", "Em Treinar > Exercícios e cartões: completar, montar a frase, sentido da frase, como se diz, digitação e diálogo. Dá para escolher o nível e o portão.", "Under Treinar > Exercícios e cartões: fill in, build the sentence, sentence meaning, how to say it, typing and dialogue. You can pick the level and the gate.", [
  ("certa", "As respostas dadas como certas estão corretas.", "The answers marked as correct are correct."),
  ("unica", "As opções erradas são de fato erradas: não há mais de uma resposta aceitável.", "The wrong options are really wrong: there is never more than one acceptable answer."),
  ("ordem", "Nos exercícios de montar a frase, a ordem pedida é a mais natural.", "In sentence-building exercises, the required order is the most natural one."),
  ("varia", "A variedade de exercícios é suficiente para treinar o conteúdo.", "The variety of exercises is enough to practise the content."),
  ("dific", "A dificuldade cresce de forma coerente.", "Difficulty increases in a coherent way."),
  ("retorno", "O retorno depois de cada resposta ajuda a entender o erro.", "The feedback after each answer helps the learner understand the mistake.")]),
 ("alfa", "Alfabetização e escrita", "Script and writing", "Em Aprender (primeira tela, com o nome da escrita do idioma) e em Treinar > Escrita.", "Under Aprender (first screen, named after the script) and Treinar > Escrita.", [
  ("seq", "A sequência em que os sinais e sons são ensinados é adequada.", "The order in which characters and sounds are taught is appropriate."),
  ("dica", "As dicas de pronúncia estão corretas e ajudam um falante de português.", "The pronunciation hints are correct and useful for a Portuguese speaker."),
  ("som", "O áudio corresponde ao que está escrito.", "The audio matches what is written."),
  ("traco", "Os modelos de escrita e a conferência do traçado ajudam a aprender a escrever.", "The writing models and the stroke check help the learner to write.")]),
 ("nivel", "Níveis e progressão", "Levels and progression", "Em Aprender > Trilha e no teste de nivelamento, na tela Início.", "Under Aprender > Trilha and the placement test on the Início screen.", [
  ("exame", "A divisão em níveis corresponde à do exame de referência (JLPT, HSK, TOPIK ou CEFR).", "The level division matches the reference exam (JLPT, HSK, TOPIK or CEFR)."),
  ("repr", "O conteúdo de cada nível é representativo daquele nível.", "The content of each level is representative of that level."),
  ("ordemc", "A ordem dos conteúdos dentro de cada nível faz sentido para quem aprende.", "The order of topics within each level makes sense for a learner."),
  ("place", "O teste de nivelamento coloca o aluno no nível certo.", "The placement test puts the learner at the right level.")]),
 ("cult", "Cultura, folclore, regiões, religião e história", "Culture, folklore, regions, religion and history", "Notas em Aprender > Gramática e cultura.", "Notes under Aprender > Gramática e cultura.", [
  ("fato", "As notas estão corretas quanto a fatos, datas e nomes.", "The notes are correct as to facts, dates and names."),
  ("resp", "As notas são respeitosas e evitam estereótipos.", "The notes are respectful and avoid stereotypes."),
  ("relev", "As notas ajudam a entender a língua e o seu uso.", "The notes help the learner understand the language and its use.")]),
 ("uso", "Ensino e uso", "Teaching and usability", "A ferramenta como um todo.", "The tool as a whole.", [
  ("inicio", "É fácil saber por onde começar.", "It is easy to know where to start."),
  ("sessao", "A sessão guiada do dia é uma boa rotina de estudo.", "The guided daily session is a good study routine."),
  ("dialogo", "Os diálogos representam situações reais de uso.", "The dialogues represent real situations."),
  ("tutor", "O tutor de IA responde de forma correta e adequada ao nível (se você usou).", "The AI tutor answers correctly and at the right level (if you used it)."),
  ("painel", "O painel de progresso é compreensível.", "The progress panel is easy to understand."),
  ("indica", "Eu indicaria esta ferramenta aos meus alunos.", "I would recommend this tool to my students.")]),
]
OPEN = [("erros", "Erros encontrados. Diga onde está cada um (tela, portão ou frase) e como deveria ser.", "Errors you found. Say where each one is (screen, gate or sentence) and how it should read."),
        ("falta", "O que falta na ferramenta?", "What is missing from the tool?"),
        ("mudar", "O que você mudaria?", "What would you change?"),
        ("livre", "Outros comentários, sobre qualquer ponto que não foi perguntado.", "Other comments, on anything that was not asked.")]
TXT = {"pt": {"title": "Kanmon: avaliação por especialistas", "lead": "Este formulário é para falantes nativos e professores. Use a ferramenta à vontade e avalie os aspectos abaixo. Responda só ao que você examinou. Leva de 10 a 15 minutos.", "open": "Abrir a ferramenta", "id": "Sobre você", "name": "Nome", "mail": "E-mail (opcional)", "lang": "Idioma avaliado", "native": "Sua língua materna", "role": "Formação e atuação", "roles": ["Falante nativo", "Professor do idioma", "Linguista ou tradutor", "Aluno avançado"], "years": "Anos de ensino do idioma (se houver)", "ptlev": "Seu nível de português", "ptlevs": ["Não leio", "Básico", "Intermediário", "Avançado ou nativo"], "levels": "Níveis que você examinou", "na": "Não avaliei", "comment": "Comentário sobre esta parte (opcional)", "openq": "Comentários abertos", "overall": "Nota geral para a ferramenta, de 0 a 10", "send": "Baixar minhas respostas", "copy": "Copiar respostas", "sent": "Arquivo gerado. Envie-o a quem pediu a avaliação.", "copied": "Respostas copiadas.", "need": "Preencha o nome e o idioma avaliado.", "saved": "O rascunho fica salvo neste navegador.", "langs": ["Japonês", "Mandarim", "Coreano", "Tagalo"], "note": "As traduções da ferramenta estão em português. Se você não lê português, avalie o texto no idioma e ignore as perguntas sobre tradução.", "sw": "English"},
       "en": {"title": "Kanmon: expert evaluation", "lead": "This form is for native speakers and teachers. Use the tool freely and rate the aspects below. Answer only what you examined. It takes 10 to 15 minutes.", "open": "Open the tool", "id": "About you", "name": "Name", "mail": "E-mail (optional)", "lang": "Language evaluated", "native": "Your native language", "role": "Background", "roles": ["Native speaker", "Teacher of the language", "Linguist or translator", "Advanced learner"], "years": "Years teaching the language (if any)", "ptlev": "Your level of Portuguese", "ptlevs": ["I do not read it", "Basic", "Intermediate", "Advanced or native"], "levels": "Levels you examined", "na": "Not evaluated", "comment": "Comment on this part (optional)", "openq": "Open comments", "overall": "Overall rating for the tool, from 0 to 10", "send": "Download my answers", "copy": "Copy answers", "sent": "File generated. Send it to whoever asked for the evaluation.", "copied": "Answers copied.", "need": "Fill in your name and the language evaluated.", "saved": "The draft is saved in this browser.", "langs": ["Japanese", "Mandarin", "Korean", "Tagalog"], "note": "Translations in the tool are in Portuguese. If you do not read Portuguese, rate the text in the language and skip the questions about translation.", "sw": "Português"}}
DATA = {"scale": SCALE, "sections": [{"id": s[0], "t": {"pt": s[1], "en": s[2]}, "d": {"pt": s[3], "en": s[4]}, "q": [{"id": q[0], "pt": q[1], "en": q[2]} for q in s[5]]} for s in SECTIONS], "open": [{"id": o[0], "pt": o[1], "en": o[2]} for o in OPEN], "txt": TXT, "levels": {"ja": ["N5", "N4", "N3", "N2", "N1"], "zh": ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6", "HSK 7-9"], "ko": ["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6"], "fil": ["A1", "A2", "B1", "B2", "C1"]}}
HTML = r'''<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kanmon: avaliação por especialistas</title>
<style>
:root{--paper:#eceff3;--card:#f8f9fb;--ink:#15223a;--muted:#5a6780;--line:#cdd4de;--seal:#c4361d;--acc:#2a4f8f}
@media (prefers-color-scheme:dark){:root{--paper:#0e1724;--card:#162238;--ink:#e7ecf3;--muted:#9ba8bd;--line:#2a3a55;--seal:#e8603f;--acc:#86a8e6}}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:860px;margin:0 auto;padding:20px 16px 60px}
header{display:flex;gap:14px;align-items:center;flex-wrap:wrap}h1{font-size:26px;margin:0;text-wrap:balance}h2{font-size:19px;margin:0 0 2px}
.seal{width:52px;height:52px;border-radius:8px;background:var(--seal);color:#fff;display:grid;place-items:center;font-size:32px;font-weight:800;flex:none}
p.lead{color:var(--muted);max-width:68ch}.muted{color:var(--muted)}.small{font-size:13px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin-top:16px}
.note{border-left:4px solid var(--acc);background:var(--card);padding:8px 14px;border-radius:0 8px 8px 0}
label.f{display:flex;flex-direction:column;gap:4px;margin-top:12px;font-size:13px;color:var(--muted)}
input[type=text],input[type=email],input[type=number],textarea,select{padding:10px 12px;border:1.5px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);font:inherit;font-size:16px;width:100%}
textarea{min-height:90px;resize:vertical}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 16px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.chip{border:1.5px solid var(--line);background:var(--paper);color:var(--ink);border-radius:999px;padding:7px 14px;cursor:pointer;font:inherit;font-size:14px}
.chip[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--paper)}
.q{padding:12px 0;border-top:1px solid var(--line)}.q:first-of-type{border-top:0}.q p{margin:0 0 8px;font-weight:500}
.scale{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.scale button{border:1.5px solid var(--line);background:var(--paper);color:var(--ink);border-radius:8px;padding:8px 4px;cursor:pointer;font:inherit;font-size:12.5px;line-height:1.25;min-height:54px}
.scale button b{display:block;font-size:17px}.scale button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--paper)}
.btn{border:1.5px solid var(--ink);background:var(--ink);color:var(--paper);border-radius:8px;padding:11px 18px;cursor:pointer;font:inherit;font-weight:600;text-decoration:none;display:inline-block}
.btn.sec{background:none;color:var(--ink);border-color:var(--line)}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
#msg{min-height:1.5em;margin-top:10px;font-weight:600}
@media (max-width:560px){.scale{grid-template-columns:repeat(3,minmax(0,1fr))}}
</style></head><body><main>
<header><div class="seal" aria-hidden="true">關</div><div style="flex:1;min-width:220px"><h1 id="t-title"></h1></div><button class="btn sec" id="sw" type="button"></button></header>
<div id="app"></div>
</main>
<script>
const F = __DATA__;
const KEY = "kanmon-avaliacao-v1", LC = ["ja", "zh", "ko", "fil"];
let A = { ui: "pt", name: "", mail: "", lang: "", native: "", role: [], years: "", ptlev: "", levels: [], r: {}, c: {}, o: {}, overall: "" };
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) A = Object.assign(A, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {} };
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = s => document.querySelector(s);
function read() { document.querySelectorAll("[data-k]").forEach(e => { const k = e.dataset.k.split("."); if (k.length === 2) A[k[0]][k[1]] = e.value; else A[k[0]] = e.value; }); }
function render() {
  const T = F.txt[A.ui], u = A.ui; document.documentElement.lang = u === "pt" ? "pt-BR" : "en"; $("#t-title").textContent = T.title; $("#sw").textContent = T.sw; document.title = T.title;
  const inp = (k, label, type) => `<label class="f"><span>${label}</span><input type="${type || "text"}" data-k="${k}" value="${esc(k.includes(".") ? A[k.split(".")[0]][k.split(".")[1]] || "" : A[k])}"></label>`;
  const chips = (k, opts, multi, vals) => `<div class="chips">${opts.map((o, i) => { const v = vals ? vals[i] : o, on = multi ? A[k].includes(v) : A[k] === v; return `<button type="button" class="chip" data-chip="${k}" data-v="${esc(v)}" data-m="${multi ? 1 : 0}" aria-pressed="${on}">${esc(o)}</button>`; }).join("")}</div>`;
  const lv = A.lang && F.levels[A.lang] ? `<p class="small muted" style="margin:12px 0 0">${T.levels}</p>${chips("levels", F.levels[A.lang], true)}` : "";
  const secs = F.sections.map(s => `<section class="card"><h2>${esc(s.t[u])}</h2><p class="small muted" style="margin:0 0 6px">${esc(s.d[u])}</p>${s.q.map(q => { const id = s.id + "_" + q.id;
    return `<div class="q"><p>${esc(q[u])}</p><div class="scale">${F.scale[u].map((l, i) => `<button type="button" data-r="${id}" data-v="${i + 1}" aria-pressed="${A.r[id] === i + 1}"><b>${i + 1}</b>${esc(l)}</button>`).join("")}<button type="button" data-r="${id}" data-v="0" aria-pressed="${A.r[id] === 0}"><b>–</b>${T.na}</button></div></div>`; }).join("")}
    <label class="f"><span>${T.comment}</span><textarea data-k="c.${s.id}">${esc(A.c[s.id] || "")}</textarea></label></section>`).join("");
  $("#app").innerHTML = `<p class="lead">${T.lead}</p><p class="note">${T.note}</p><p><a class="btn sec" href="./" target="_blank" rel="noopener">${T.open}</a></p>
  <section class="card"><h2>${T.id}</h2><div class="grid2">${inp("name", T.name)}${inp("mail", T.mail, "email")}${inp("native", T.native)}${inp("years", T.years, "number")}</div>
    <p class="small muted" style="margin:12px 0 0">${T.lang}</p>${chips("lang", T.langs, false, LC)}${lv}
    <p class="small muted" style="margin:12px 0 0">${T.role}</p>${chips("role", T.roles, true, F.txt.pt.roles)}
    <p class="small muted" style="margin:12px 0 0">${T.ptlev}</p>${chips("ptlev", T.ptlevs, false, F.txt.pt.ptlevs)}</section>
  ${secs}
  <section class="card"><h2>${T.openq}</h2>${F.open.map(o => `<label class="f"><span>${esc(o[u])}</span><textarea data-k="o.${o.id}">${esc(A.o[o.id] || "")}</textarea></label>`).join("")}
    <p class="small muted" style="margin:14px 0 0">${T.overall}</p><div class="chips">${Array.from({ length: 11 }, (_, i) => `<button type="button" class="chip" data-chip="overall" data-v="${i}" data-m="0" aria-pressed="${A.overall === String(i)}">${i}</button>`).join("")}</div></section>
  <div class="row" style="margin-top:20px"><button class="btn" type="button" id="send">${T.send}</button><button class="btn sec" type="button" id="copy">${T.copy}</button><span class="small muted">${T.saved}</span></div><p id="msg" role="status"></p>`;
}
function out() {
  const rows = [["campo", "pergunta", "resposta"], ["nome", "", A.name], ["email", "", A.mail], ["idioma_avaliado", "", A.lang], ["lingua_materna", "", A.native], ["formacao", "", A.role.join(" | ")], ["anos_de_ensino", "", A.years], ["nivel_de_portugues", "", A.ptlev], ["niveis_examinados", "", A.levels.join(" | ")], ["data", "", new Date().toISOString()]];
  F.sections.forEach(s => { s.q.forEach(q => { const v = A.r[s.id + "_" + q.id]; rows.push([s.id + "_" + q.id, q.pt, v == null ? "" : v === 0 ? "não avaliei" : v]); }); rows.push([s.id + "_comentario", s.t.pt, A.c[s.id] || ""]); });
  F.open.forEach(o => rows.push([o.id, o.pt, A.o[o.id] || ""])); rows.push(["nota_geral", "0 a 10", A.overall]);
  return "\ufeff" + rows.map(r => r.map(v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"').join(",")).join("\r\n") + "\r\n";
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset, T = F.txt[A.ui]; read();
  if (b.id === "sw") A.ui = A.ui === "pt" ? "en" : "pt";
  else if (d.chip) { const k = d.chip, v = d.v; if (d.m === "1") A[k] = A[k].includes(v) ? A[k].filter(x => x !== v) : A[k].concat(v); else { A[k] = A[k] === v ? "" : v; if (k === "lang") A.levels = []; } }
  else if (d.r) { const v = +d.v; if (A.r[d.r] === v) delete A.r[d.r]; else A.r[d.r] = v; }
  else if (b.id === "send" || b.id === "copy") { save(); if (!A.name.trim() || !A.lang) { $("#msg").textContent = T.need; return; } const txt = out();
    if (b.id === "send") { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv" })); a.download = `kanmon-avaliacao-${A.lang}-${A.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`; document.body.append(a); a.click(); a.remove(); } catch (err) {} $("#msg").textContent = T.sent; }
    else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => { $("#msg").textContent = T.copied; });
    return; }
  const y = scrollY; save(); render(); scrollTo(0, y);
});
document.addEventListener("input", () => { read(); save(); });
render();
</script></body></html>
'''
(root / "avaliacao.html").write_text(HTML.replace("__DATA__", json.dumps(DATA, ensure_ascii=False)), encoding="utf-8")
GS = '''/* Cria no Google Forms o formulário de avaliação do Kanmon por especialistas.
   Como usar: abra script.google.com, crie um projeto, cole este arquivo, escolha a função criarFormulario e clique em Executar.
   O endereço do formulário aparece no registro de execução. As respostas ficam na sua conta do Google.
   Gerado por tools/build_form.py; não edite à mão. */
var F = __DATA__;
function criarFormulario() {
  var T = F.txt.pt, form = FormApp.create("Kanmon: avaliação por especialistas");
  form.setDescription(T.lead + "\\n\\n" + T.note + "\\n\\nFerramenta: https://pedromilken.github.io/Kanmon/\\n\\nEnglish: each question is followed by its English version.");
  var bi = function (pt, en) { return pt + " / " + en; };
  form.addTextItem().setTitle(bi(T.name, F.txt.en.name)).setRequired(true);
  form.addTextItem().setTitle(bi(T.mail, F.txt.en.mail));
  form.addMultipleChoiceItem().setTitle(bi(T.lang, F.txt.en.lang)).setChoiceValues(T.langs.map(function (x, i) { return bi(x, F.txt.en.langs[i]); })).setRequired(true);
  form.addTextItem().setTitle(bi(T.native, F.txt.en.native));
  form.addCheckboxItem().setTitle(bi(T.role, F.txt.en.role)).setChoiceValues(T.roles.map(function (x, i) { return bi(x, F.txt.en.roles[i]); }));
  form.addTextItem().setTitle(bi(T.years, F.txt.en.years));
  form.addMultipleChoiceItem().setTitle(bi(T.ptlev, F.txt.en.ptlev)).setChoiceValues(T.ptlevs.map(function (x, i) { return bi(x, F.txt.en.ptlevs[i]); }));
  form.addTextItem().setTitle(bi(T.levels, F.txt.en.levels));
  var cols = F.scale.pt.map(function (x, i) { return (i + 1) + " " + x; }).concat([T.na]);
  F.sections.forEach(function (s) {
    form.addPageBreakItem().setTitle(bi(s.t.pt, s.t.en)).setHelpText(s.d.pt + " / " + s.d.en);
    form.addGridItem().setTitle(bi(s.t.pt, s.t.en)).setRows(s.q.map(function (q) { return bi(q.pt, q.en); })).setColumns(cols);
    form.addParagraphTextItem().setTitle(bi(T.comment, F.txt.en.comment));
  });
  form.addPageBreakItem().setTitle(bi(T.openq, F.txt.en.openq));
  F.open.forEach(function (o) { form.addParagraphTextItem().setTitle(bi(o.pt, o.en)); });
  form.addScaleItem().setTitle(bi(T.overall, F.txt.en.overall)).setBounds(0, 10);
  Logger.log("Para responder: " + form.getPublishedUrl());
  Logger.log("Para editar e ver respostas: " + form.getEditUrl());
}
'''
(root / "tools" / "criar_google_forms.gs").write_text(GS.replace("__DATA__", json.dumps(DATA, ensure_ascii=False, indent=1)), encoding="utf-8")
print("avaliacao.html e tools/criar_google_forms.gs gerados;", sum(len(s[5]) for s in SECTIONS), "afirmações em", len(SECTIONS), "partes,", len(OPEN), "perguntas abertas")
