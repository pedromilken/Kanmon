#!/usr/bin/env python3
"""Gera o formulário de avaliação da ferramenta por especialistas, a partir da lista de perguntas abaixo:
  tools/formulario/criar_google_forms.gs    script que cria o mesmo formulário no Google Forms (colar em script.google.com e executar)
Uso: python3 tools/formulario/build_form.py"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent.parent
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
TXT = {"pt": {"title": "Kanmon: avaliação por especialistas", "lead": "Este formulário é para falantes nativos e professores. Use a ferramenta à vontade e avalie os aspectos abaixo. Responda só ao que você examinou. Leva de 10 a 15 minutos.", "open": "Abrir a ferramenta", "id": "Sobre você", "name": "Nome", "mail": "E-mail (opcional)", "lang": "Idioma avaliado", "native": "Sua língua materna", "role": "Formação e atuação", "roles": ["Falante nativo", "Professor do idioma", "Linguista ou tradutor", "Aluno avançado"], "years": "Anos de ensino do idioma (se houver)", "ptlev": "Seu nível de português", "ptlevs": ["Não leio", "Básico", "Intermediário", "Avançado ou nativo"], "levels": "Níveis que você examinou", "na": "Não avaliei", "comment": "Comentário sobre esta parte (opcional)", "openq": "Comentários abertos", "overall": "Nota geral para a ferramenta, de 0 a 10", "send": "Baixar minhas respostas", "copy": "Copiar respostas", "sent": "Arquivo gerado. Envie-o a quem pediu a avaliação.", "copied": "Respostas copiadas.", "need": "Preencha o nome e o idioma avaliado.", "saved": "O rascunho fica salvo neste navegador.", "langs": ["Japonês", "Mandarim", "Coreano", "Tagalo", "Inglês", "Espanhol", "Francês", "Alemão", "Russo", "Hindi", "Urdu", "Bengali", "Marati", "Punjabi", "Turco", "Indonésio", "Vietnamita", "Árabe", "Tâmil", "Télugo"], "note": "As traduções da ferramenta estão em português. Se você não lê português, avalie o texto no idioma e ignore as perguntas sobre tradução.", "sw": "English"},
       "en": {"title": "Kanmon: expert evaluation", "lead": "This form is for native speakers and teachers. Use the tool freely and rate the aspects below. Answer only what you examined. It takes 10 to 15 minutes.", "open": "Open the tool", "id": "About you", "name": "Name", "mail": "E-mail (optional)", "lang": "Language evaluated", "native": "Your native language", "role": "Background", "roles": ["Native speaker", "Teacher of the language", "Linguist or translator", "Advanced learner"], "years": "Years teaching the language (if any)", "ptlev": "Your level of Portuguese", "ptlevs": ["I do not read it", "Basic", "Intermediate", "Advanced or native"], "levels": "Levels you examined", "na": "Not evaluated", "comment": "Comment on this part (optional)", "openq": "Open comments", "overall": "Overall rating for the tool, from 0 to 10", "send": "Download my answers", "copy": "Copy answers", "sent": "File generated. Send it to whoever asked for the evaluation.", "copied": "Answers copied.", "need": "Fill in your name and the language evaluated.", "saved": "The draft is saved in this browser.", "langs": ["Japanese", "Mandarin", "Korean", "Tagalog", "English", "Spanish", "French", "German", "Russian", "Hindi", "Urdu", "Bengali", "Marathi", "Punjabi", "Turkish", "Indonesian", "Vietnamese", "Arabic", "Tamil", "Telugu"], "note": "Translations in the tool are in Portuguese. If you do not read Portuguese, rate the text in the language and skip the questions about translation.", "sw": "Português"}}
DATA = {"scale": SCALE, "sections": [{"id": s[0], "t": {"pt": s[1], "en": s[2]}, "d": {"pt": s[3], "en": s[4]}, "q": [{"id": q[0], "pt": q[1], "en": q[2]} for q in s[5]]} for s in SECTIONS], "open": [{"id": o[0], "pt": o[1], "en": o[2]} for o in OPEN], "txt": TXT, "levels": {"ja": ["N5", "N4", "N3", "N2", "N1"], "zh": ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6", "HSK 7-9"], "ko": ["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6"], "fil": ["A1", "A2", "B1", "B2", "C1"]}}
GS = '''/* Cria no Google Forms o formulário de avaliação do Kanmon por especialistas.
   Como usar: abra script.google.com, crie um projeto, cole este arquivo, escolha a função criarFormulario e clique em Executar.
   O endereço do formulário aparece no registro de execução. As respostas ficam na sua conta do Google.
   Gerado por tools/formulario/build_form.py; não edite à mão. */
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
(root / "tools" / "formulario" / "criar_google_forms.gs").write_text(GS.replace("__DATA__", json.dumps(DATA, ensure_ascii=False, indent=1)), encoding="utf-8")
print("tools/formulario/criar_google_forms.gs gerado;", sum(len(s[5]) for s in SECTIONS), "afirmações em", len(SECTIONS), "partes,", len(OPEN), "perguntas abertas")
