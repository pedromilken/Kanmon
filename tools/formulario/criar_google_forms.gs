/* Cria no Google Forms o formulário de avaliação do Kanmon por especialistas.
   Como usar: abra script.google.com, crie um projeto, cole este arquivo, escolha a função criarFormulario e clique em Executar.
   O endereço do formulário aparece no registro de execução. As respostas ficam na sua conta do Google.
   Gerado por tools/formulario/build_form.py; não edite à mão. */
var F = {
 "scale": {
  "pt": [
   "Discordo totalmente",
   "Discordo",
   "Neutro",
   "Concordo",
   "Concordo totalmente"
  ],
  "en": [
   "Strongly disagree",
   "Disagree",
   "Neutral",
   "Agree",
   "Strongly agree"
  ]
 },
 "sections": [
  {
   "id": "ling",
   "t": {
    "pt": "Correção linguística",
    "en": "Linguistic accuracy"
   },
   "d": {
    "pt": "Frases de exemplo, explicações e traduções, em Aprender > Gramática e cultura e nos exercícios.",
    "en": "Example sentences, explanations and translations, under Aprender > Gramática e cultura and in the exercises."
   },
   "q": [
    {
     "id": "gram",
     "pt": "As frases de exemplo estão gramaticalmente corretas.",
     "en": "The example sentences are grammatically correct."
    },
    {
     "id": "nat",
     "pt": "As frases soam naturais para um falante nativo.",
     "en": "The sentences sound natural to a native speaker."
    },
    {
     "id": "regra",
     "pt": "As explicações das regras estão corretas.",
     "en": "The grammar explanations are correct."
    },
    {
     "id": "trad",
     "pt": "As traduções para o português correspondem ao sentido das frases.",
     "en": "The Portuguese translations match the meaning of the sentences."
    },
    {
     "id": "leit",
     "pt": "As leituras e romanizações (kana, pinyin, romanização) estão corretas.",
     "en": "Readings and romanizations (kana, pinyin, romanization) are correct."
    },
    {
     "id": "vocab",
     "pt": "O vocabulário é adequado ao nível em que aparece.",
     "en": "The vocabulary suits the level where it appears."
    }
   ]
  },
  {
   "id": "exer",
   "t": {
    "pt": "Exercícios",
    "en": "Exercises"
   },
   "d": {
    "pt": "Em Treinar > Exercícios e cartões: completar, montar a frase, sentido da frase, como se diz, digitação e diálogo. Dá para escolher o nível e o portão.",
    "en": "Under Treinar > Exercícios e cartões: fill in, build the sentence, sentence meaning, how to say it, typing and dialogue. You can pick the level and the gate."
   },
   "q": [
    {
     "id": "certa",
     "pt": "As respostas dadas como certas estão corretas.",
     "en": "The answers marked as correct are correct."
    },
    {
     "id": "unica",
     "pt": "As opções erradas são de fato erradas: não há mais de uma resposta aceitável.",
     "en": "The wrong options are really wrong: there is never more than one acceptable answer."
    },
    {
     "id": "ordem",
     "pt": "Nos exercícios de montar a frase, a ordem pedida é a mais natural.",
     "en": "In sentence-building exercises, the required order is the most natural one."
    },
    {
     "id": "varia",
     "pt": "A variedade de exercícios é suficiente para treinar o conteúdo.",
     "en": "The variety of exercises is enough to practise the content."
    },
    {
     "id": "dific",
     "pt": "A dificuldade cresce de forma coerente.",
     "en": "Difficulty increases in a coherent way."
    },
    {
     "id": "retorno",
     "pt": "O retorno depois de cada resposta ajuda a entender o erro.",
     "en": "The feedback after each answer helps the learner understand the mistake."
    }
   ]
  },
  {
   "id": "alfa",
   "t": {
    "pt": "Alfabetização e escrita",
    "en": "Script and writing"
   },
   "d": {
    "pt": "Em Aprender (primeira tela, com o nome da escrita do idioma) e em Treinar > Escrita.",
    "en": "Under Aprender (first screen, named after the script) and Treinar > Escrita."
   },
   "q": [
    {
     "id": "seq",
     "pt": "A sequência em que os sinais e sons são ensinados é adequada.",
     "en": "The order in which characters and sounds are taught is appropriate."
    },
    {
     "id": "dica",
     "pt": "As dicas de pronúncia estão corretas e ajudam um falante de português.",
     "en": "The pronunciation hints are correct and useful for a Portuguese speaker."
    },
    {
     "id": "som",
     "pt": "O áudio corresponde ao que está escrito.",
     "en": "The audio matches what is written."
    },
    {
     "id": "traco",
     "pt": "Os modelos de escrita e a conferência do traçado ajudam a aprender a escrever.",
     "en": "The writing models and the stroke check help the learner to write."
    }
   ]
  },
  {
   "id": "nivel",
   "t": {
    "pt": "Níveis e progressão",
    "en": "Levels and progression"
   },
   "d": {
    "pt": "Em Aprender > Trilha e no teste de nivelamento, na tela Início.",
    "en": "Under Aprender > Trilha and the placement test on the Início screen."
   },
   "q": [
    {
     "id": "exame",
     "pt": "A divisão em níveis corresponde à do exame de referência (JLPT, HSK, TOPIK ou CEFR).",
     "en": "The level division matches the reference exam (JLPT, HSK, TOPIK or CEFR)."
    },
    {
     "id": "repr",
     "pt": "O conteúdo de cada nível é representativo daquele nível.",
     "en": "The content of each level is representative of that level."
    },
    {
     "id": "ordemc",
     "pt": "A ordem dos conteúdos dentro de cada nível faz sentido para quem aprende.",
     "en": "The order of topics within each level makes sense for a learner."
    },
    {
     "id": "place",
     "pt": "O teste de nivelamento coloca o aluno no nível certo.",
     "en": "The placement test puts the learner at the right level."
    }
   ]
  },
  {
   "id": "cult",
   "t": {
    "pt": "Cultura, folclore, regiões, religião e história",
    "en": "Culture, folklore, regions, religion and history"
   },
   "d": {
    "pt": "Notas em Aprender > Gramática e cultura.",
    "en": "Notes under Aprender > Gramática e cultura."
   },
   "q": [
    {
     "id": "fato",
     "pt": "As notas estão corretas quanto a fatos, datas e nomes.",
     "en": "The notes are correct as to facts, dates and names."
    },
    {
     "id": "resp",
     "pt": "As notas são respeitosas e evitam estereótipos.",
     "en": "The notes are respectful and avoid stereotypes."
    },
    {
     "id": "relev",
     "pt": "As notas ajudam a entender a língua e o seu uso.",
     "en": "The notes help the learner understand the language and its use."
    }
   ]
  },
  {
   "id": "uso",
   "t": {
    "pt": "Ensino e uso",
    "en": "Teaching and usability"
   },
   "d": {
    "pt": "A ferramenta como um todo.",
    "en": "The tool as a whole."
   },
   "q": [
    {
     "id": "inicio",
     "pt": "É fácil saber por onde começar.",
     "en": "It is easy to know where to start."
    },
    {
     "id": "sessao",
     "pt": "A sessão guiada do dia é uma boa rotina de estudo.",
     "en": "The guided daily session is a good study routine."
    },
    {
     "id": "dialogo",
     "pt": "Os diálogos representam situações reais de uso.",
     "en": "The dialogues represent real situations."
    },
    {
     "id": "tutor",
     "pt": "O tutor de IA responde de forma correta e adequada ao nível (se você usou).",
     "en": "The AI tutor answers correctly and at the right level (if you used it)."
    },
    {
     "id": "painel",
     "pt": "O painel de progresso é compreensível.",
     "en": "The progress panel is easy to understand."
    },
    {
     "id": "indica",
     "pt": "Eu indicaria esta ferramenta aos meus alunos.",
     "en": "I would recommend this tool to my students."
    }
   ]
  }
 ],
 "open": [
  {
   "id": "erros",
   "pt": "Erros encontrados. Diga onde está cada um (tela, portão ou frase) e como deveria ser.",
   "en": "Errors you found. Say where each one is (screen, gate or sentence) and how it should read."
  },
  {
   "id": "falta",
   "pt": "O que falta na ferramenta?",
   "en": "What is missing from the tool?"
  },
  {
   "id": "mudar",
   "pt": "O que você mudaria?",
   "en": "What would you change?"
  },
  {
   "id": "livre",
   "pt": "Outros comentários, sobre qualquer ponto que não foi perguntado.",
   "en": "Other comments, on anything that was not asked."
  }
 ],
 "txt": {
  "pt": {
   "title": "Kanmon: avaliação por especialistas",
   "lead": "Este formulário é para falantes nativos e professores. Use a ferramenta à vontade e avalie os aspectos abaixo. Responda só ao que você examinou. Leva de 10 a 15 minutos.",
   "open": "Abrir a ferramenta",
   "id": "Sobre você",
   "name": "Nome",
   "mail": "E-mail (opcional)",
   "lang": "Idioma avaliado",
   "native": "Sua língua materna",
   "role": "Formação e atuação",
   "roles": [
    "Falante nativo",
    "Professor do idioma",
    "Linguista ou tradutor",
    "Aluno avançado"
   ],
   "years": "Anos de ensino do idioma (se houver)",
   "ptlev": "Seu nível de português",
   "ptlevs": [
    "Não leio",
    "Básico",
    "Intermediário",
    "Avançado ou nativo"
   ],
   "levels": "Níveis que você examinou",
   "na": "Não avaliei",
   "comment": "Comentário sobre esta parte (opcional)",
   "openq": "Comentários abertos",
   "overall": "Nota geral para a ferramenta, de 0 a 10",
   "send": "Baixar minhas respostas",
   "copy": "Copiar respostas",
   "sent": "Arquivo gerado. Envie-o a quem pediu a avaliação.",
   "copied": "Respostas copiadas.",
   "need": "Preencha o nome e o idioma avaliado.",
   "saved": "O rascunho fica salvo neste navegador.",
   "langs": [
    "Japonês",
    "Mandarim",
    "Coreano",
    "Tagalo",
    "Inglês",
    "Espanhol",
    "Francês",
    "Alemão",
    "Russo",
    "Hindi",
    "Urdu",
    "Bengali",
    "Marati",
    "Punjabi",
    "Turco",
    "Indonésio",
    "Vietnamita",
    "Árabe",
    "Tâmil",
    "Télugo"
   ],
   "note": "As traduções da ferramenta estão em português. Se você não lê português, avalie o texto no idioma e ignore as perguntas sobre tradução.",
   "sw": "English"
  },
  "en": {
   "title": "Kanmon: expert evaluation",
   "lead": "This form is for native speakers and teachers. Use the tool freely and rate the aspects below. Answer only what you examined. It takes 10 to 15 minutes.",
   "open": "Open the tool",
   "id": "About you",
   "name": "Name",
   "mail": "E-mail (optional)",
   "lang": "Language evaluated",
   "native": "Your native language",
   "role": "Background",
   "roles": [
    "Native speaker",
    "Teacher of the language",
    "Linguist or translator",
    "Advanced learner"
   ],
   "years": "Years teaching the language (if any)",
   "ptlev": "Your level of Portuguese",
   "ptlevs": [
    "I do not read it",
    "Basic",
    "Intermediate",
    "Advanced or native"
   ],
   "levels": "Levels you examined",
   "na": "Not evaluated",
   "comment": "Comment on this part (optional)",
   "openq": "Open comments",
   "overall": "Overall rating for the tool, from 0 to 10",
   "send": "Download my answers",
   "copy": "Copy answers",
   "sent": "File generated. Send it to whoever asked for the evaluation.",
   "copied": "Answers copied.",
   "need": "Fill in your name and the language evaluated.",
   "saved": "The draft is saved in this browser.",
   "langs": [
    "Japanese",
    "Mandarin",
    "Korean",
    "Tagalog",
    "English",
    "Spanish",
    "French",
    "German",
    "Russian",
    "Hindi",
    "Urdu",
    "Bengali",
    "Marathi",
    "Punjabi",
    "Turkish",
    "Indonesian",
    "Vietnamese",
    "Arabic",
    "Tamil",
    "Telugu"
   ],
   "note": "Translations in the tool are in Portuguese. If you do not read Portuguese, rate the text in the language and skip the questions about translation.",
   "sw": "Português"
  }
 },
 "levels": {
  "ja": [
   "N5",
   "N4",
   "N3",
   "N2",
   "N1"
  ],
  "zh": [
   "HSK 1",
   "HSK 2",
   "HSK 3",
   "HSK 4",
   "HSK 5",
   "HSK 6",
   "HSK 7-9"
  ],
  "ko": [
   "TOPIK 1",
   "TOPIK 2",
   "TOPIK 3",
   "TOPIK 4",
   "TOPIK 5",
   "TOPIK 6"
  ],
  "fil": [
   "A1",
   "A2",
   "B1",
   "B2",
   "C1"
  ]
 }
};
function criarFormulario() {
  var T = F.txt.pt, form = FormApp.create("Kanmon: avaliação por especialistas");
  form.setDescription(T.lead + "\n\n" + T.note + "\n\nFerramenta: https://pedromilken.github.io/Kanmon/\n\nEnglish: each question is followed by its English version.");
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
