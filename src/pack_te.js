/* Kanmon - pacote de télugo (dravídica). Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.te = {
    name: "Télugo", native: "తెలుగు", tts: "te-IN", goal: "CEFR B1", gate: "ద్వారం", group: "ot", sub: "dravídica", re: "[\\u0C00-\\u0C7F]",
    menu: { alfabeto: "Escrita télugo", trilha: "Trilha A1 a B1", escrita: "Escrita télugo" },
    alphaIntro: "O télugo tem escrita própria, de letras arredondadas, da esquerda para a direita. Cada consoante já traz a vogal a; as outras vogais viram sinais presos à consoante. Há pares de consoantes com e sem sopro, usados sobretudo em palavras vindas do sânscrito. Quase toda palavra termina em vogal. Na leitura em letras latinas, vogal dobrada é vogal longa (aa, ii, uu, ee, oo) e ponto embaixo marca consoante retroflexa (ṭ, ḍ, ṇ, ḷ), como na tabela do alfabeto.",
    decks: [
      { id: "tel", t: "Escrita télugo", c: [["అ", "a", "vogal"], ["ఆ", "aa", "vogal"], ["ఇ", "i", "vogal"], ["ఈ", "ii", "vogal"], ["ఉ", "u", "vogal"], ["ఊ", "uu", "vogal"], ["ఎ", "e", "vogal"], ["ఏ", "ee", "vogal"], ["ఐ", "ai", "vogal"], ["ఒ", "o", "vogal"], ["ఓ", "oo", "vogal"], ["ఔ", "au", "vogal"], ["క", "ka", "consoante"], ["ఖ", "kha", "aspirada"], ["గ", "ga", "consoante"], ["ఘ", "gha", "aspirada"], ["చ", "cha", "consoante"], ["జ", "ja", "consoante"], ["ట", "ṭa", "consoante retroflexa"], ["డ", "ḍa", "consoante retroflexa"], ["ణ", "ṇa", "consoante retroflexa"], ["త", "ta", "consoante"], ["థ", "tha", "aspirada"], ["ద", "da", "consoante"], ["ధ", "dha", "aspirada"], ["న", "na", "consoante"], ["ప", "pa", "consoante"], ["ఫ", "pha", "aspirada"], ["బ", "ba", "consoante"], ["భ", "bha", "aspirada"], ["మ", "ma", "consoante"], ["య", "ya", "consoante"], ["ర", "ra", "consoante"], ["ల", "la", "consoante"], ["వ", "va", "consoante"], ["శ", "sha", "consoante"], ["స", "sa", "consoante"], ["హ", "ha", "consoante"], ["ళ", "ḷa", "consoante retroflexa"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["నమస్కారం", "olá", "namaskaram"], ["ధన్యవాదాలు", "obrigado", "dhanyavadalu"], ["అవును", "sim", "avunu"], ["కాదు", "não", "kadu"], ["ఇల్లు", "casa", "illu"], ["నీళ్ళు", "água", "nillu"], ["రొట్టె", "pão", "rotte"], ["స్నేహితుడు", "amigo", "snehitudu"], ["పని", "trabalho", "pani"], ["బడి", "escola", "badi"], ["ఈరోజు", "hoje", "iroju"], ["రేపు", "amanhã", "repu"], ["నిన్న", "ontem", "ninna"], ["వీధి", "rua", "vidhi"], ["డబ్బు", "dinheiro", "dabbu"], ["సమయం", "tempo", "samayam"], ["బిడ్డ", "criança", "bidda"], ["స్త్రీ", "mulher", "stri"], ["పురుషుడు", "homem", "purushudu"], ["నగరం", "cidade", "nagaram"], ["పుస్తకం", "livro", "pustakam"], ["కారు", "carro", "karu"], ["కానీ", "mas", "kani"], ["చాలా", "muito", "chala"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["అల్పాహారం", "café da manhã", "alpaharam"], ["భోజనం", "refeição", "bhojanam"], ["దుకాణం", "loja", "dukanam"], ["టికెట్", "passagem, ingresso", "tiket"], ["ప్రయాణం", "viagem", "prayanam"], ["సెలవు", "folga, férias", "selavu"], ["వంటగది", "cozinha", "vantagadi"], ["సంత", "mercado, feira", "santa"], ["ఎడమ", "esquerda", "edama"], ["కుడి", "direita", "kudi"], ["దగ్గర", "perto", "daggara"], ["దూరం", "longe, distância", "duram"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["అభివృద్ధి", "desenvolvimento", "abhivruddhi"], ["సంస్థ", "empresa, organização", "samstha"], ["జీతం", "salário", "jitam"], ["సలహా", "conselho", "salaha"], ["విజయం", "sucesso, vitória", "vijayam"], ["ఓటమి", "fracasso, derrota", "otami"], ["ప్రయత్నం", "tentativa, esforço", "prayatnam"], ["బహుశా", "talvez", "bahusha"], ["ఇంకా", "ainda", "inka"], ["పర్యావరణం", "meio ambiente", "paryavaranam"], ["అవసరం", "necessidade; necessário", "avasaram"], ["కష్టం", "dificuldade; difícil", "kashtam"]] }
    ],
    units: [
      { id: "te1", t: "Cumprimentos e frases sem verbo", sub: "Saudações, pronomes, ausência de ser, కాదు", g: [
        { t: "Cumprimentos e apresentação", b: "నమస్కారం vale para chegar e para sair.", ex: [["నమస్కారం! మీరు ఎలా ఉన్నారు?", "Olá! Como vai o senhor?", "Namaskaram! Miru ela unnaru?"], ["నా పేరు అనా.", "Meu nome é Ana.", "Na peru Ana."]] },
        { t: "Sem verbo ser", b: "Basta pôr lado a lado. Para negar o que algo é, usa-se కాదు, no fim. Para negar que algo existe ou que alguém tem, usa-se లేదు, visto no portão seguinte.", ex: [["ఇది పుస్తకం.", "Isto é um livro.", "Idi pustakam."], ["ఇది పుస్తకం కాదు.", "Isto não é um livro.", "Idi pustakam kadu."]] },
        { t: "Pronomes", b: "నేను (eu), నువ్వు (você, íntimo), మీరు (o senhor; vocês), అతను (ele), ఆమె (ela), మేము (nós, sem você), మనం (nós, com você), వాళ్ళు (eles). ఇది (isto), అది (aquilo).", ex: [["అది ఇల్లు.", "Aquilo é uma casa.", "Adi illu."]] }
      ], q: [
        m("Meu nome é Ana: （　） పేరు అనా.", ["నా", "నేను", "మీరు", "అది"]),
        m("Isto é um livro: （　） పుస్తకం.", ["ఇది", "అది", "నేను", "ఆమె"]),
        m("Isto não é um livro: ఇది పుస్తకం （　）.", ["కాదు", "అవును", "నా", "అది"]),
        m("Tratamento respeitoso para você:", ["మీరు", "నువ్వు", "నేను", "అతను"]),
        m("Ela:", ["ఆమె", "అతను", "నేను", "మీరు"]),
        m("Nós, incluindo quem ouve:", ["మనం", "మేము", "వాళ్ళు", "మీరు"]),
        m("Aquilo:", ["అది", "ఇది", "నా", "ఆమె"]),
        o("Meu nome é Ana.", ["నా", "పేరు", "అనా"]),
        o("Aquilo é uma casa.", ["అది", "ఇల్లు"])
      ] },
      { id: "te2", t: "Lugar, posse e plural", sub: "-లో, posse, dativo, ter e não ter, plural -లు", g: [
        { t: "Lugar", b: "O sufixo -లో indica em ou dentro de. మీద depois do nome quer dizer em cima de.", ex: [["నేను ఇంట్లో ఉన్నాను.", "Estou em casa.", "Nenu intlo unnanu."], ["పుస్తకం బల్ల మీద ఉంది.", "O livro está em cima da mesa.", "Pustakam balla mida undi."]] },
        { t: "Posse, ter e não ter", b: "నా (meu), మీ (seu), antes do substantivo; sozinho, é meu se diz నాది. Ter: quem tem vai no dativo, com ఉంది; com mais de uma coisa, ఉన్నాయి (నాకు పుస్తకాలు ఉన్నాయి, tenho livros). Não ter: లేదు.", ex: [["నా ఇల్లు", "minha casa", "na illu"], ["నాకు ఒక పుస్తకం ఉంది.", "Tenho um livro.", "Naku oka pustakam undi."], ["నాకు డబ్బు లేదు.", "Não tenho dinheiro.", "Naku dabbu ledu."]] },
        { t: "Plural", b: "O plural leva -లు. Palavras em -ం trocam o final por -ాలు: పుస్తకం, పుస్తకాలు. Algumas mudam mais: ఇల్లు, ఇళ్ళు (casas).", ex: [["పుస్తకాలు", "livros", "pustakalu"]] }
      ], q: [
        m("Estou em casa: నేను （　） ఉన్నాను.", ["ఇంట్లో", "ఇల్లు", "ఇళ్ళు", "ఇంటికి"]),
        m("Minha casa: （　） ఇల్లు", ["నా", "నేను", "నాకు", "మీరు"]),
        m("Tenho um livro: （　） ఒక పుస్తకం ఉంది.", ["నాకు", "నా", "నేను", "మీ"]),
        m("Não tenho dinheiro: నాకు డబ్బు （　）.", ["లేదు", "ఉంది", "కాదు", "అవును"]),
        m("Livros:", ["పుస్తకాలు", "పుస్తకం", "పుస్తకంలో", "పుస్తకానికి"]),
        m("Em cima da mesa: బల్ల （　）", ["మీద", "లేదు", "నా", "కాదు"]),
        o("Estou em casa.", ["నేను", "ఇంట్లో", "ఉన్నాను"]),
        o("Não tenho dinheiro.", ["నాకు", "డబ్బు", "లేదు"])
      ] },
      { id: "te3", t: "Presente e perguntas", sub: "Terminações de pessoa, palavras interrogativas, gostar e entender", g: [
        { t: "Presente", b: "O verbo termina conforme a pessoa e fica no fim: మాట్లాడతాను (falo), మాట్లాడతారు (o senhor fala), మాట్లాడతాడు (ele fala). A mesma forma serve para o hábito e para o futuro.", ex: [["నేను తెలుగు మాట్లాడతాను.", "Falo télugo.", "Nenu Telugu matladatanu."]] },
        { t: "Perguntas", b: "ఎవరు (quem), ఏమిటి (o quê), ఎక్కడ (onde), ఎప్పుడు (quando), ఎందుకు (por quê).", ex: [["మీరు ఎక్కడ ఉంటారు?", "Onde o senhor mora?", "Miru ekkada untaru?"]] },
        { t: "Gostar e entender", b: "Quem sente vai no dativo: నాకు. ఇష్టం (do agrado), అర్థం కాలేదు (não se entendeu).", ex: [["నాకు టీ ఇష్టం.", "Gosto de chá.", "Naku ti ishtam."], ["నాకు అర్థం కాలేదు.", "Não entendi.", "Naku artham kaledu."]] }
      ], q: [
        m("Falo télugo: నేను తెలుగు （　）.", ["మాట్లాడతాను", "మాట్లాడతాడు", "మాట్లాడతారు", "మాట్లాడటం"]),
        m("Ele fala: అతను （　）.", ["మాట్లాడతాడు", "మాట్లాడతాను", "మాట్లాడతారు", "మాట్లాడటం"]),
        m("Onde o senhor mora? మీరు （　） ఉంటారు?", ["ఎక్కడ", "ఎప్పుడు", "ఎవరు", "ఎందుకు"]),
        m("Gosto de chá: （　） టీ ఇష్టం.", ["నాకు", "నేను", "నా", "మీ"]),
        m("Quem?", ["ఎవరు", "ఏమిటి", "ఎక్కడ", "ఎందుకు"]),
        m("Por quê?", ["ఎందుకు", "ఎవరు", "ఎప్పుడు", "ఏమిటి"]),
        m("Quando?", ["ఎప్పుడు", "ఎక్కడ", "ఎవరు", "ఏమిటి"]),
        o("Falo télugo.", ["నేను", "తెలుగు", "మాట్లాడతాను"]),
        o("Gosto de chá.", ["నాకు", "టీ", "ఇష్టం"])
      ] },
      { id: "te4", t: "A2: passado, futuro e ação em curso", sub: "Passado, futuro, contínuo e negação do passado", g: [
        { t: "Passado", b: "నేను వెళ్ళాను (fui), నేను చదివాను (li).", ex: [["నేను నిన్న బడికి వెళ్ళాను.", "Ontem fui à escola.", "Nenu ninna badiki vellanu."]] },
        { t: "Futuro e ação em curso", b: "వెళ్తాను serve para o hábito e para o futuro. A ação em curso leva -తున్నా- e a terminação da pessoa: చదువుతున్నాను (estou lendo), చదువుతున్నాడు (ele está lendo).", ex: [["నేను రేపు వెళ్తాను.", "Irei amanhã.", "Nenu repu veltanu."], ["నేను చదువుతున్నాను.", "Estou lendo.", "Nenu chaduvutunnanu."]] },
        { t: "Negar o passado", b: "A forma do verbo em -a mais లేదు, igual para todas as pessoas: వెళ్ళ + లేదు.", ex: [["నేను వెళ్ళలేదు.", "Não fui.", "Nenu vellaledu."]] }
      ], q: [
        m("Fui: నేను （　）.", ["వెళ్ళాను", "వెళ్తాను", "వెళ్ళలేదు", "చదివాను"]),
        m("Irei amanhã: నేను రేపు （　）.", ["వెళ్తాను", "వెళ్ళాను", "వెళ్ళలేదు", "చదివాను"]),
        m("Não fui: నేను （　）.", ["వెళ్ళలేదు", "వెళ్ళాను", "వెళ్తాను", "చదువుతున్నాను"]),
        m("Li: నేను （　）.", ["చదివాను", "చదువుతున్నాను", "వెళ్ళాను", "వెళ్తాను"]),
        m("Estou lendo: నేను （　）.", ["చదువుతున్నాను", "చదివాను", "వెళ్ళాను", "వెళ్ళలేదు"]),
        m("Ontem:", ["నిన్న", "రేపు", "ఈరోజు", "ఇంకా"]),
        o("Irei amanhã.", ["నేను", "రేపు", "వెళ్తాను"], [["రేపు", "నేను", "వెళ్తాను"]]),
        o("Não fui.", ["నేను", "వెళ్ళలేదు"])
      ] },
      { id: "te5", t: "B1: poder, dever e condição", sub: "-గలను, -ాలి, -తే, conectores", g: [
        { t: "Poder", b: "A forma do verbo em -a mais -గల e a terminação da pessoa: రాగలను (posso vir), రాగలడు (ele pode vir).", ex: [["నేను రాగలను.", "Posso vir.", "Nenu ragalanu."]] },
        { t: "Dever", b: "O verbo leva -ాలి, igual para todas as pessoas: వెళ్ళాలి (preciso ir).", ex: [["నేను వెళ్ళాలి.", "Preciso ir.", "Nenu vellali."]] },
        { t: "Condição e conectores", b: "O verbo em -తే marca o se; a base muda conforme o verbo: పడితే (se cair), వస్తే (se vier). కానీ (mas), ఎందుకంటే (porque).", ex: [["వర్షం పడితే, నేను రాను.", "Se chover, não virei.", "Varsham padite, nenu ranu."]] }
      ], q: [
        m("Posso vir: నేను （　）.", ["రాగలను", "రాను", "వెళ్ళాలి", "వెళ్ళాను"]),
        m("Preciso ir: నేను （　）.", ["వెళ్ళాలి", "వెళ్ళాను", "రాగలను", "వెళ్ళలేదు"]),
        m("Se chover, não virei: వర్షం （　）, నేను రాను.", ["పడితే", "పడింది", "పడుతుంది", "పడాలి"]),
        m("Mas:", ["కానీ", "ఎందుకంటే", "ఇంకా", "బహుశా"]),
        m("Porque:", ["ఎందుకంటే", "కానీ", "ఇంకా", "చాలా"]),
        m("Não virei: నేను （　）.", ["రాను", "రాగలను", "వెళ్ళాలి", "వెళ్తాను"]),
        o("Preciso ir.", ["నేను", "వెళ్ళాలి"]),
        o("Se chover, não virei.", ["వర్షం", "పడితే", "నేను", "రాను"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "నమస్కారం! నా పేరు అనా. మీ పేరు ఏమిటి?", "Olá! Meu nome é Ana. Qual é o seu nome?", "Namaskaram! Na peru Ana. Mi peru emiti?"], ["B", "నా పేరు పెడ్రో.", "Meu nome é Pedro.", "Na peru Pedro."], ["A", "మీరు ఎక్కడి నుండి వచ్చారు?", "De onde o senhor veio?", "Miru ekkadi nundi vachcharu?"], ["B", "నేను బ్రెజిల్ నుండి వచ్చాను.", "Vim do Brasil.", "Nenu Brezil nundi vachchanu."], ["A", "మీరు తెలుగు మాట్లాడతారా?", "O senhor fala télugo?", "Miru Telugu matladatara?"], ["B", "అవును, కొంచెం.", "Sim, um pouco.", "Avunu, konchem."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O télugo não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler a escrita, apresentar-se, dizer onde está e do que gosta.", u: ["te1", "te2", "te3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado, futuro e ação em curso.", can: "Contar o que fez e o que vai fazer.", u: ["te4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode e precisa fazer.", u: ["te5"] }
    ],
    culture: [
      { id: "te-c1", lv: 0, cat: "lingua", t: "O italiano do Oriente", b: "O télugo é a língua dravídica com mais falantes e é oficial nos estados de Andhra Pradesh e Telangana. Como quase toda palavra termina em vogal, viajantes europeus o apelidaram de italiano do Oriente. Recebeu da Índia o título de língua clássica em 2008." },
      { id: "te-c2", lv: 0, cat: "regioes", t: "Andhra e Telangana", b: "Em 2014, Telangana se separou de Andhra Pradesh, com capital em Hyderabad. O télugo de Telangana tem mais empréstimos do urdu; o do litoral de Andhra serviu de base ao padrão escrito. No sul, a região de Rayalaseema tem sotaque próprio." },
      { id: "te-c3", lv: 0, cat: "folclore", t: "Ugadi, Bathukamma e Kuchipudi", b: "O Ugadi marca o Ano-Novo télugo e se festeja com um prato que mistura seis sabores, do doce ao amargo. Em Telangana, o Bathukamma reúne mulheres em volta de arranjos de flores. A dança clássica Kuchipudi leva o nome da aldeia onde nasceu." },
      { id: "te-c4", lv: 0, cat: "religiao", t: "Tirupati", b: "O templo de Venkateswara, em Tirupati, é um dos lugares de peregrinação mais visitados do mundo. A maioria dos falantes é hindu, e Hyderabad tem uma tradição muçulmana antiga, visível na arquitetura e na cozinha." },
      { id: "te-c5", lv: 0, cat: "historia", t: "Dos Satavahana a Vijayanagara", b: "A dinastia Satavahana governou a região por volta do início da era cristã. No século XVI, o rei Krishnadevaraya, de Vijayanagara, foi patrono e autor de literatura em télugo. Andhra, criado em 1953, foi o primeiro estado indiano formado com base na língua." }
    ]
  };

  /* Leitura em letras latinas gerada da própria escrita, para que nunca divirja dela.
     Padrão: o mesmo da tabela do alfabeto. Vogal longa dobrada (aa, ii, uu, ee, oo); ponto embaixo nas retroflexas (ṭ, ḍ, ṇ, ḷ, ṣh). */
  const V = { "అ": "a", "ఆ": "aa", "ఇ": "i", "ఈ": "ii", "ఉ": "u", "ఊ": "uu", "ఋ": "ru", "ఎ": "e", "ఏ": "ee", "ఐ": "ai", "ఒ": "o", "ఓ": "oo", "ఔ": "au" },
    M = { "ా": "aa", "ి": "i", "ీ": "ii", "ు": "u", "ూ": "uu", "ృ": "ru", "ె": "e", "ే": "ee", "ై": "ai", "ొ": "o", "ో": "oo", "ౌ": "au" },
    C = { "క": "k", "ఖ": "kh", "గ": "g", "ఘ": "gh", "ఙ": "ng", "చ": "ch", "ఛ": "chh", "జ": "j", "ఝ": "jh", "ఞ": "ny", "ట": "ṭ", "ఠ": "ṭh", "డ": "ḍ", "ఢ": "ḍh", "ణ": "ṇ", "త": "t", "థ": "th", "ద": "d", "ధ": "dh", "న": "n", "ప": "p", "ఫ": "ph", "బ": "b", "భ": "bh", "మ": "m", "య": "y", "ర": "r", "ఱ": "r", "ల": "l", "ళ": "ḷ", "వ": "v", "శ": "sh", "ష": "ṣh", "స": "s", "హ": "h" },
    NAMES = { anaa: "Anaa", "peḍroo": "Peḍroo", telugu: "Telugu", brejil: "Brejil" };
  function rom(t, sentence) { const a = [...t]; let out = "";
    for (let i = 0; i < a.length; i++) { const ch = a[i], nx = a[i + 1];
      if (C[ch]) { out += C[ch]; if (nx === "్") i++; else if (M[nx]) { out += M[nx]; i++; } else out += "a"; }
      else if (V[ch]) out += V[ch];
      else if (ch === "ం") out += !nx || !C[nx] || "పఫబభమ".includes(nx) ? "m" : "n";
      else if (ch === "ః") out += "h";
      else out += ch; }
    out = out.replace(/[a-zṭḍṇḷṣ]+/g, w => NAMES[w] || w);
    return sentence ? out.replace(/(^|[.!?] )([a-zṭḍṇḷṣ])/g, (x, p, c) => p + c.toUpperCase()) : out; }
  const D = DATA.te;
  D.decks.filter(d => d.word).forEach(d => d.c.forEach(c => { c[2] = rom(c[0]); }));
  D.units.forEach(u => u.g.forEach(g => g.ex.forEach(e => { e[2] = rom(e[0], /[.!?]$/.test(e[0])); })));
  D.dialogs.forEach(d => d.l.forEach(x => { x[3] = rom(x[1], true); }));
})();
