/* Kanmon - pacote de árabe padrão moderno (afro-asiática, semítica). Escrita da direita para a esquerda.
   Escada: CEFR A1 a B1 nesta primeira versão. Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.ar = {
    name: "Árabe", native: "العربية", tts: "ar-SA", goal: "CEFR B1", gate: "باب", group: "ot", sub: "afro-asiática", rtl: true, re: "[\\u0600-\\u06FF]",
    menu: { alfabeto: "Alfabeto árabe", trilha: "Trilha A1 a B1", escrita: "Escrita: alfabeto árabe" },
    alphaIntro: "O árabe se escreve da direita para a esquerda, com 28 letras, todas consoantes ou vogais longas. As letras se ligam e mudam de forma conforme a posição na palavra, e as vogais curtas em geral não são escritas. Aqui você aprende a forma isolada e o nome de cada letra. O conteúdo é de árabe padrão, o da escrita e dos noticiários; a fala do dia a dia muda de país para país. Na leitura em letras latinas, vogal dobrada é vogal longa (aa, ii, uu), ponto embaixo marca as consoantes enfáticas e o h forte (ṣ, ḍ, ṭ, ẓ, ḥ), ʿ é a letra ع e ʾ é a hamza, uma parada breve da voz.",
    decks: [
      { id: "abj", t: "Alfabeto árabe", c: [["ا", "alif", "vogal: a longo; apoio da hamza"], ["ب", "ba", "consoante: b"], ["ت", "ta", "consoante: t"], ["ث", "tha", "consoante: th do inglês think"], ["ج", "jim", "consoante: dj; em parte do Levante, j"], ["ح", "ḥa", "consoante: h forte, do fundo da garganta"], ["خ", "kha", "consoante: rr de carro"], ["د", "dal", "consoante: d"], ["ذ", "dhal", "consoante: th do inglês this"], ["ر", "ra", "consoante: r vibrante"], ["ز", "zay", "consoante: z"], ["س", "sin", "consoante: s"], ["ش", "shin", "consoante: x de xícara"], ["ص", "ṣad", "consoante: s enfático"], ["ض", "ḍad", "consoante: d enfático"], ["ط", "ṭa", "consoante: t enfático"], ["ظ", "ẓa", "consoante: th de this enfático; em muitos lugares, z enfático"], ["ع", "ʿayn", "consoante: aperto no fundo da garganta"], ["غ", "ghayn", "consoante: r gutural"], ["ف", "fa", "consoante: f"], ["ق", "qaf", "consoante: k feito no fundo da garganta"], ["ك", "kaf", "consoante: k"], ["ل", "lam", "consoante: l"], ["م", "mim", "consoante: m"], ["ن", "nun", "consoante: n"], ["ه", "ha", "consoante: h suave"], ["و", "waw", "consoante: w; também u longo"], ["ي", "ya", "consoante: y; também i longo"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["مرحبًا", "olá", "marḥaban"], ["شكرًا", "obrigado", "shukran"], ["نعم", "sim", "naʿam"], ["لا", "não", "laa"], ["بيت", "casa", "bayt"], ["ماء", "água", "maaʾ"], ["خبز", "pão", "khubz"], ["صديق", "amigo", "ṣadiiq"], ["عمل", "trabalho", "ʿamal"], ["مدرسة", "escola", "madrasa"], ["اليوم", "hoje", "al-yawm"], ["غدًا", "amanhã", "ghadan"], ["أمس", "ontem", "ams"], ["شارع", "rua", "shaariʿ"], ["مال", "dinheiro", "maal"], ["وقت", "tempo", "waqt"], ["طفل", "criança", "ṭifl"], ["امرأة", "mulher", "imraʾa"], ["رجل", "homem", "rajul"], ["مدينة", "cidade", "madiina"], ["كتاب", "livro", "kitaab"], ["سيارة", "carro", "sayyaara"], ["لكن", "mas", "laakin"], ["جدًّا", "muito", "jiddan"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["فطور", "café da manhã", "fuṭuur"], ["طعام", "comida", "ṭaʿaam"], ["متجر", "loja", "matjar"], ["تذكرة", "passagem, ingresso", "tadhkira"], ["رحلة", "viagem", "riḥla"], ["عطلة", "férias", "ʿuṭla"], ["مطبخ", "cozinha", "maṭbakh"], ["سوق", "mercado", "suuq"], ["يسار", "esquerda", "yasaar"], ["يمين", "direita", "yamiin"], ["قريب", "perto", "qariib"], ["بعيد", "longe", "baʿiid"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["تطور", "desenvolvimento", "taṭawwur"], ["شركة", "empresa", "sharika"], ["راتب", "salário", "raatib"], ["نصيحة", "conselho", "naṣiiḥa"], ["نجاح", "sucesso", "najaaḥ"], ["فشل", "fracasso", "fashal"], ["محاولة", "tentativa", "muḥaawala"], ["ربما", "talvez", "rubbamaa"], ["ما زال", "ainda estar, continuar (verbo; conjuga-se)", "maa zaala"], ["بيئة", "ambiente", "biiʾa"], ["ضروري", "necessário", "ḍaruurii"], ["صعب", "difícil", "ṣaʿb"]] }
    ],
    units: [
      { id: "ar1", t: "Cumprimentos e frases sem verbo", sub: "Saudações, pronomes, ausência de ser, gênero", g: [
        { t: "Cumprimentos e apresentação", b: "السلام عليكم é o cumprimento mais comum; responde-se وعليكم السلام.", ex: [["السلام عليكم! كيف حالك؟", "Olá! Como vai você?", "As-salaamu ʿalaykum! Kayfa ḥaaluk?"], ["اسمي آنا.", "Meu nome é Ana.", "Ismii Aanaa."]] },
        { t: "Sem verbo ser no presente", b: "Basta pôr lado a lado. أنا (eu), أنتَ (você, homem), أنتِ (você, mulher), هو (ele), هي (ela), نحن (nós). No plural: أنتم (vocês), أنتنّ (vocês, mulheres), هم (eles), هنّ (elas); há ainda formas de dual.", ex: [["أنا طالب.", "Sou estudante (homem).", "Anaa ṭaalib."], ["هو معلم.", "Ele é professor.", "Huwa muʿallim."]] },
        { t: "Gênero", b: "O feminino costuma terminar em ة. Os demonstrativos concordam: هذا (este), هذه (esta).", ex: [["أنا طالبة.", "Sou estudante (mulher).", "Anaa ṭaaliba."], ["هذا كتاب. هذه سيارة.", "Isto é um livro. Isto é um carro.", "Haadhaa kitaab. Haadhihi sayyaara."]] }
      ], q: [
        m("Sou estudante (homem): أنا （　）.", ["طالب", "طالبة", "طلاب", "الطالبة"]),
        m("Sou estudante (mulher): أنا （　）.", ["طالبة", "طالب", "معلم", "كتاب"]),
        m("Meu nome é Ana: （　） آنا.", ["اسمي", "اسمك", "اسمه", "اسم"]),
        m("Isto é um livro (masculino): （　） كتاب.", ["هذا", "هذه", "هو", "هي"]),
        m("Isto é um carro (feminino): （　） سيارة.", ["هذه", "هذا", "هو", "أنا"]),
        m("Ela:", ["هي", "هو", "أنا", "نحن"]),
        m("O árabe se escreve", ["da direita para a esquerda", "da esquerda para a direita", "de cima para baixo", "com letras sempre separadas"]),
        o("Sou estudante.", ["أنا", "طالب"]),
        o("Ele é professor.", ["هو", "معلم"])
      ] },
      { id: "ar2", t: "Artigo, posse e lugar", sub: "ال, sufixos de posse, construção de posse, في، على، من، إلى", g: [
        { t: "Artigo definido", b: "ال vai preso ao início da palavra. Não existe artigo indefinido.", ex: [["كتاب، الكتاب", "um livro, o livro", "kitaab, al-kitaab"]] },
        { t: "Posse", b: "Sufixos: ـي (meu), ـكَ (teu), ـه (dele), ـها (dela). Entre dois nomes, basta pôr o dono depois, e o primeiro fica sem ال: بيت المعلم (a casa do professor). Ter se diz com عند.", ex: [["كتابي", "meu livro", "kitaabii"], ["بيت المعلم", "a casa do professor", "bayt al-muʿallim"], ["عندي سيارة.", "Tenho um carro.", "ʿIndii sayyaara."]] },
        { t: "Lugar", b: "في (em), على (sobre), من (de), إلى (para).", ex: [["أنا في البيت.", "Estou em casa.", "Anaa fii al-bayt."], ["الكتاب على الطاولة.", "O livro está sobre a mesa.", "Al-kitaab ʿalaa aṭ-ṭaawila."]] }
      ], q: [
        m("O livro:", ["الكتاب", "كتاب", "كتابي", "كتابه"]),
        m("Meu livro:", ["كتابي", "كتابك", "كتابه", "الكتاب"]),
        m("O livro dela:", ["كتابها", "كتابه", "كتابي", "كتابك"]),
        m("Estou em casa: أنا （　） البيت.", ["في", "على", "من", "إلى"]),
        m("O livro está sobre a mesa: الكتاب （　） الطاولة.", ["على", "في", "من", "إلى"]),
        m("Tenho um carro: （　） سيارة.", ["عندي", "عندك", "عنده", "أنا"]),
        m("Sou do Brasil: أنا （　） البرازيل.", ["من", "إلى", "على", "في"]),
        o("Estou em casa.", ["أنا", "في", "البيت"]),
        o("A casa do professor.", ["بيت", "المعلم"])
      ] },
      { id: "ar3", t: "Presente e perguntas", sub: "Conjugação por prefixo, لا, palavras interrogativas, gostar", g: [
        { t: "Presente", b: "A pessoa aparece no prefixo: أدرس (eu estudo), تدرس (você estuda; ela estuda), يدرس (ele estuda), ندرس (nós estudamos). Na 2ª pessoa do feminino e no plural entram também sufixos: تدرسين (você, mulher), يدرسون (eles).", ex: [["أتكلم العربية.", "Falo árabe.", "Atakallam al-ʿarabiyya."], ["هو يدرس.", "Ele estuda.", "Huwa yadrus."]] },
        { t: "Negação e perguntas", b: "لا nega o presente. هل abre a pergunta de sim ou não. من (quem), ماذا (o quê), أين (onde), متى (quando), لماذا (por quê).", ex: [["لا أفهم.", "Não entendo.", "Laa afham."], ["أين تسكن؟", "Onde você mora?", "Ayna taskun?"]] },
        { t: "Gostar", b: "أحب: eu gosto de, eu amo.", ex: [["أحب الشاي.", "Gosto de chá.", "Uḥibb ash-shaay."]] }
      ], q: [
        m("Eu estudo:", ["أدرس", "تدرس", "يدرس", "ندرس"]),
        m("Ele estuda: هو （　）.", ["يدرس", "أدرس", "ندرس", "درست"]),
        m("Nós estudamos: نحن （　）.", ["ندرس", "أدرس", "يدرس", "تدرس"]),
        m("Não entendo: （　） أفهم.", ["لا", "هل", "ما", "لم"]),
        m("Onde você mora? （　） تسكن؟", ["أين", "متى", "من", "لماذا"]),
        m("Quando?", ["متى", "أين", "ماذا", "هل"]),
        m("Gosto de chá: （　） الشاي.", ["أحب", "أدرس", "أسكن", "أفهم"]),
        o("Falo árabe.", ["أتكلم", "العربية"]),
        o("Não entendo.", ["لا", "أفهم"])
      ] },
      { id: "ar4", t: "A2: passado e futuro", sub: "Passado por sufixo, لم, سـ e سوف", g: [
        { t: "Passado", b: "A pessoa aparece no sufixo: درستُ (estudei), درستَ (você estudou), درسَ (ele estudou), درسَتْ (ela estudou), درسنا (estudamos).", ex: [["درست العربية.", "Estudei árabe.", "Darastu al-ʿarabiyya."], ["ذهبت إلى المدرسة.", "Fui à escola.", "Dhahabtu ilaa al-madrasa."]] },
        { t: "Negar o passado", b: "لم seguido do verbo na forma do presente, no modo jussivo, que na escrita sem vogais quase sempre fica igual.", ex: [["لم أذهب.", "Não fui.", "Lam adhhab."]] },
        { t: "Futuro", b: "سـ preso ao verbo, ou سوف antes dele.", ex: [["سأذهب غدًا.", "Irei amanhã.", "Sa-adhhab ghadan."]] }
      ], q: [
        m("Estudamos (passado):", ["درسنا", "ندرس", "درست", "يدرس"]),
        m("Fui à escola: （　） إلى المدرسة.", ["ذهبت", "أذهب", "سأذهب", "يذهب"]),
        m("Não fui: （　） أذهب.", ["لم", "لا", "هل", "سوف"]),
        m("Irei amanhã: （　） غدًا.", ["سأذهب", "ذهبت", "لم أذهب", "يذهب"]),
        m("A palavra que, antes do verbo, indica futuro:", ["سوف", "لم", "هل", "في"]),
        m("Ontem:", ["أمس", "غدًا", "اليوم", "الآن"]),
        o("Irei amanhã.", ["سأذهب", "غدًا"], [["غدًا", "سأذهب"]]),
        o("Fui à escola.", ["ذهبت", "إلى", "المدرسة"])
      ] },
      { id: "ar5", t: "B1: querer, dever, poder e condição", sub: "أن, يجب, أستطيع, لن, إذا, conectores", g: [
        { t: "Querer, dever e poder", b: "O segundo verbo vem depois de أن: أريد أن (quero), يجب أن (é preciso), أستطيع أن (consigo). Depois de أن, o verbo vai para o subjuntivo.", ex: [["أريد أن أذهب.", "Quero ir.", "Uriid an adhhab."], ["يجب أن أذهب.", "Preciso ir.", "Yajib an adhhab."]] },
        { t: "Negar o futuro", b: "لن antes do verbo.", ex: [["لن أذهب.", "Não irei.", "Lan adhhab."]] },
        { t: "Condição e conectores", b: "إذا (se); a consequência que começa com لن leva فـ na frente: فلن. لأن (porque), لكن (mas), لذلك (por isso).", ex: [["إذا أمطرت، فلن أذهب.", "Se chover, não irei.", "Idhaa amṭarat, fa-lan adhhab."]] }
      ], q: [
        m("Quero ir: （　） أن أذهب.", ["أريد", "يجب", "لن", "إذا"]),
        m("Preciso ir: （　） أن أذهب.", ["يجب", "أريد", "لأن", "لكن"]),
        m("Não irei: （　） أذهب.", ["لن", "لم", "لا", "هل"]),
        m("Se chover, não irei: （　） أمطرت، فلن أذهب.", ["إذا", "لأن", "لكن", "لذلك"]),
        m("Porque:", ["لأن", "لكن", "إذا", "لذلك"]),
        m("Por isso:", ["لذلك", "لأن", "لكن", "إذا"]),
        o("Quero ir.", ["أريد", "أن", "أذهب"]),
        o("Não irei.", ["لن", "أذهب"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "السلام عليكم! اسمي آنا. ما اسمك؟", "Olá! Meu nome é Ana. Qual é o seu nome?", "As-salaamu ʿalaykum! Ismii Aanaa. Maa ismuk?"], ["B", "وعليكم السلام. اسمي بيدرو. تشرفنا.", "Olá. Meu nome é Pedro. Muito prazer.", "Wa ʿalaykum as-salaam. Ismii Biidruu. Tasharrafnaa."], ["A", "من أين أنت؟", "De onde você é?", "Min ayna anta?"], ["B", "أنا من البرازيل. وأنتِ؟", "Sou do Brasil. E você?", "Anaa min al-Baraaziil. Wa anti?"], ["A", "أنا من مصر. هل تتكلم العربية؟", "Sou do Egito. Você fala árabe?", "Anaa min Miṣr. Hal tatakallam al-ʿarabiyya?"], ["B", "نعم، قليلًا.", "Sim, um pouco.", "Naʿam, qaliilan."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "Árabe padrão moderno. A escada usa o Quadro Europeu.", can: "Ler o alfabeto, apresentar-se, dizer onde está e o que tem.", u: ["ar1", "ar2", "ar3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado e futuro.", can: "Contar o que fez e o que vai fazer.", u: ["ar4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que quer, precisa e consegue fazer.", u: ["ar5"] }
    ],
    culture: [
      { id: "ar-c1", lv: 0, cat: "lingua", t: "Duas formas da mesma língua", b: "O árabe padrão é o da escrita, da escola e dos noticiários, e é praticamente o mesmo do Marrocos ao Iraque. Em casa e na rua, cada região fala o seu dialeto. Quem aprende só o padrão lê qualquer jornal, mas estranha a conversa do dia a dia; por isso se costuma somar um dialeto depois." },
      { id: "ar-c2", lv: 0, cat: "regioes", t: "Os grandes grupos de dialetos", b: "Uma divisão comum fala em cinco grupos: o egípcio, o levantino (Síria, Líbano, Jordânia e Palestina), o mesopotâmico (Iraque), o do Golfo e o magrebino (Marrocos, Argélia, Tunísia e Líbia); o Sudão e o Iêmen têm falares próprios. O egípcio é o mais entendido fora do seu país, por causa do cinema e da música. O magrebino é o mais distante dos demais." },
      { id: "ar-c3", lv: 0, cat: "folclore", t: "As Mil e Uma Noites e a caligrafia", b: "As Mil e Uma Noites reúnem contos de origem persa, indiana e árabe, amarrados pela história de Xerazade. A poesia tem lugar de honra desde antes do islã, e a caligrafia é uma das artes visuais de maior prestígio, presente em mesquitas, livros e objetos." },
      { id: "ar-c4", lv: 0, cat: "religiao", t: "A língua do Alcorão", b: "O árabe é a língua do Alcorão, e por isso é estudado por muçulmanos de todo o mundo. Expressões como إن شاء الله (se Deus quiser) e الحمد لله (graças a Deus) fazem parte da fala comum, também entre os cristãos árabes, numerosos no Egito e no Líbano." },
      { id: "ar-c5", lv: 0, cat: "historia", t: "Expansão e herança", b: "A partir do século VII, o árabe se espalhou da Península Arábica ao norte da África e à Península Ibérica. Em Bagdá, sobretudo entre os séculos VIII e X, traduziram-se e ampliaram-se obras gregas, persas e indianas. O português guarda centenas de palavras dessa herança, como açúcar, alface, almofada e oxalá." }
    ]
  };
})();
