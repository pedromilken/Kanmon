/* Kanmon - pacote de urdu (indo-europeia, indo-árica). Escrita da direita para a esquerda. Escada: CEFR A1 a B1 nesta primeira versão.
   A gramática básica é a mesma do hindi. Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.ur = {
    name: "Urdu", native: "اردو", tts: "ur-PK", goal: "CEFR B1", gate: "دروازہ", group: "ie", sub: "indo-árica", rtl: true, re: "[\\u0600-\\u06FF]",
    menu: { alfabeto: "Alfabeto urdu", trilha: "Trilha A1 a B1", escrita: "Escrita: alfabeto urdu" },
    alphaIntro: "O urdu se escreve da direita para a esquerda, numa adaptação do alfabeto árabe e persa com letras próprias, como ٹ, ڈ e ڑ. As letras se ligam e mudam de forma conforme a posição na palavra, e as vogais curtas em geral não são escritas. Aqui você aprende a forma isolada e o nome de cada letra.",
    decks: [
      { id: "abj", t: "Alfabeto urdu", c: [["ا", "alif", "vogal: a longo"], ["ب", "be", "consoante: b"], ["پ", "pe", "consoante: p"], ["ت", "te", "consoante: t"], ["ٹ", "ṭe", "consoante: t retroflexo"], ["ج", "jim", "consoante: j, como dj"], ["چ", "che", "consoante: tch"], ["ح", "bari he", "consoante: h"], ["خ", "khe", "consoante: rr de carro"], ["د", "dal", "consoante: d"], ["ڈ", "ḍal", "consoante: d retroflexo"], ["ر", "re", "consoante: r"], ["ڑ", "ṛe", "consoante: r retroflexo"], ["ز", "ze", "consoante: z"], ["س", "sin", "consoante: s"], ["ش", "shin", "consoante: x de xícara"], ["ع", "ain", "consoante: marca vogal em palavras árabes"], ["غ", "ghain", "consoante: r gutural"], ["ف", "fe", "consoante: f"], ["ق", "qaf", "consoante: k feito no fundo da garganta"], ["ک", "kaf", "consoante: k"], ["گ", "gaf", "consoante: g"], ["ل", "lam", "consoante: l"], ["م", "mim", "consoante: m"], ["ن", "nun", "consoante: n"], ["و", "vao", "consoante: v; também u e o"], ["ہ", "choti he", "consoante: h"], ["ھ", "do chashmi he", "aspirada: marca o sopro da consoante anterior"], ["ی", "choti ye", "consoante: y; também i"], ["ے", "bari ye", "vogal: e, no fim da palavra"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["سلام", "olá", "salam"], ["شکریہ", "obrigado", "shukriya"], ["ہاں", "sim", "han"], ["نہیں", "não", "nahin"], ["گھر", "casa", "ghar"], ["پانی", "água", "pani"], ["روٹی", "pão", "roti"], ["دوست", "amigo", "dost"], ["کام", "trabalho", "kam"], ["اسکول", "escola", "iskul"], ["آج", "hoje", "aj"], ["کل", "amanhã; ontem", "kal"], ["سڑک", "rua", "sarak"], ["پیسہ", "dinheiro", "paisa"], ["وقت", "tempo", "vaqt"], ["بچہ", "criança", "bachcha"], ["عورت", "mulher", "aurat"], ["آدمی", "homem", "admi"], ["شہر", "cidade", "shahar"], ["کتاب", "livro", "kitab"], ["گاڑی", "carro", "gari"], ["لیکن", "mas", "lekin"], ["بھی", "também", "bhi"], ["بہت", "muito", "bahut"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["ناشتہ", "café da manhã", "nashta"], ["کھانا", "comida, refeição", "khana"], ["دکان", "loja", "dukan"], ["ٹکٹ", "passagem", "tikat"], ["سفر", "viagem", "safar"], ["چھٹی", "folga, férias", "chhutti"], ["باورچی خانہ", "cozinha", "bavarchi khana"], ["بازار", "mercado", "bazar"], ["بائیں", "à esquerda", "baen"], ["دائیں", "à direita", "daen"], ["قریب", "perto", "qarib"], ["دور", "longe", "dur"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["ترقی", "progresso, desenvolvimento", "taraqqi"], ["کمپنی", "empresa", "kampani"], ["تنخواہ", "salário", "tankhvah"], ["مشورہ", "conselho", "mashvara"], ["کامیابی", "sucesso", "kamyabi"], ["ناکامی", "fracasso", "nakami"], ["کوشش", "tentativa, esforço", "koshish"], ["شاید", "talvez", "shayad"], ["ابھی", "agora, ainda", "abhi"], ["ماحول", "ambiente", "mahaul"], ["ضروری", "necessário", "zaruri"], ["مشکل", "difícil", "mushkil"]] }
    ],
    units: [
      { id: "ur1", t: "Cumprimentos e ہونا", sub: "Saudações, verbo ser, ordem da frase, níveis de respeito", g: [
        { t: "Cumprimentos e apresentação", b: "السلام علیکم é o cumprimento mais comum; responde-se وعلیکم السلام.", ex: [["السلام علیکم! آپ کیسے ہیں؟", "Olá! Como vai o senhor?", "Assalamu alaikum! Ap kaise hain?"], ["میرا نام انا ہے۔", "Meu nome é Ana.", "Mera nam Ana hai."]] },
        { t: "Verbo ہونا e a ordem da frase", b: "میں ہوں، تم ہو، آپ ہیں، وہ ہے، ہم ہیں. O verbo fica no fim da frase.", ex: [["میں طالب علم ہوں۔", "Sou estudante.", "Main talib-e-ilm hun."], ["وہ استاد ہے۔", "Ele é professor.", "Voh ustad hai."]] },
        { t: "Três níveis de você", b: "تو: íntimo. تم: informal. آپ: respeitoso, com o verbo no plural.", ex: [["آپ ڈاکٹر ہیں۔", "O senhor é médico.", "Ap daktar hain."]] }
      ], q: [
        m("Eu sou estudante: میں طالب علم （　）۔", ["ہوں", "ہے", "ہیں", "ہو"]),
        m("Ele é professor: وہ استاد （　）۔", ["ہے", "ہوں", "ہو", "کا"]),
        m("O senhor é médico: آپ ڈاکٹر （　）۔", ["ہیں", "ہے", "ہوں", "ہو"]),
        m("Meu nome é Ana: （　） نام انا ہے۔", ["میرا", "میں", "مجھے", "میری"]),
        m("Tratamento respeitoso:", ["آپ", "تم", "تو", "وہ"]),
        m("O urdu se escreve", ["da direita para a esquerda", "da esquerda para a direita", "de cima para baixo", "com letras sempre separadas"]),
        o("Sou estudante.", ["میں", "طالب علم", "ہوں"]),
        o("Meu nome é Ana.", ["میرا", "نام", "انا", "ہے"])
      ] },
      { id: "ur2", t: "Gênero, plural e posposições", sub: "Masculino e feminino, plural, میں، پر، کا", g: [
        { t: "Gênero e plural", b: "Masculino em ا faz plural em ے: لڑکا، لڑکے. Feminino em ی faz plural em یاں: لڑکی، لڑکیاں. O adjetivo concorda. Nem todo masculino muda: آدمی (homem) e بھائی (irmão) ficam iguais no plural.", ex: [["اچھا لڑکا، اچھی لڑکی", "menino bom, menina boa", "achchha larka, achchhi larki"]] },
        { t: "Posposições", b: "Vêm depois do substantivo: میں (em), پر (sobre), سے (de, com), کو (a, para).", ex: [["کتاب میز پر ہے۔", "O livro está sobre a mesa.", "Kitab mez par hai."]] },
        { t: "Posse com کا، کی، کے", b: "Concorda com a coisa possuída: کا com masculino singular (علی کا گھر), کی com feminino, singular ou plural (علی کی بہن), e کے com masculino plural ou masculino singular seguido de posposição (علی کے گھر میں).", ex: [["علی کا گھر", "a casa de Ali", "Ali ka ghar"], ["علی کی بہن", "a irmã de Ali", "Ali ki bahan"]] }
      ], q: [
        m("Meninos:", ["لڑکے", "لڑکا", "لڑکی", "لڑکیاں"]),
        m("Meninas:", ["لڑکیاں", "لڑکی", "لڑکے", "لڑکا"]),
        m("Menina boa: （　） لڑکی", ["اچھی", "اچھا", "اچھے", "اچھوں"]),
        m("Na cidade: شہر （　）", ["میں", "سے", "کو", "کا"]),
        m("Sobre a mesa: میز （　）", ["پر", "سے", "کو", "کا"]),
        m("A casa de Ali: علی （　） گھر", ["کا", "کی", "کے", "کو"]),
        m("A irmã de Ali: علی （　） بہن", ["کی", "کا", "کے", "کو"]),
        o("O livro está sobre a mesa.", ["کتاب", "میز", "پر", "ہے"]),
        o("Esta é a casa de Ali.", ["یہ", "علی", "کا", "گھر", "ہے"])
      ] },
      { id: "ur3", t: "Presente habitual e perguntas", sub: "تا e تی, نہیں, palavras interrogativas, gostar", g: [
        { t: "Presente habitual", b: "Radical + تا (masculino singular), تی (feminino singular e feminino plural) ou تے (masculino plural e respeito), mais uma forma de ہونا (ہوں، ہے، ہیں).", ex: [["میں اردو بولتا ہوں۔", "Falo urdu (homem).", "Main Urdu bolta hun."], ["میں اردو بولتی ہوں۔", "Falo urdu (mulher).", "Main Urdu bolti hun."]] },
        { t: "Perguntas e negação", b: "کیا no início faz pergunta de sim ou não. کون (quem), کہاں (onde), کب (quando), کیوں (por quê), کیسے (como). نہیں vem antes do verbo, e o auxiliar costuma cair: میں نہیں سمجھتا.", ex: [["آپ کہاں رہتے ہیں؟", "Onde o senhor mora?", "Ap kahan rahte hain?"], ["میں نہیں سمجھتا۔", "Não entendo.", "Main nahin samajhta."]] },
        { t: "Gostar", b: "Quem gosta vai na forma com کو: مجھے (eu), تجھے (tu), اسے (ele, ela), آپ کو (o senhor).", ex: [["مجھے چائے پسند ہے۔", "Gosto de chá.", "Mujhe chae pasand hai."]] }
      ], q: [
        m("Falo urdu (homem): میں اردو （　） ہوں۔", ["بولتا", "بولتی", "بولتے", "بولنا"]),
        m("Falo urdu (mulher): میں اردو （　） ہوں۔", ["بولتی", "بولتا", "بولتے", "بولو"]),
        m("Onde o senhor mora? آپ （　） رہتے ہیں؟", ["کہاں", "کب", "کون", "کیوں"]),
        m("Não entendo: میں （　） سمجھتا۔", ["نہیں", "مت", "کیا", "بھی"]),
        m("Gosto de chá: مجھے چائے （　） ہے۔", ["پسند", "اچھا", "پینا", "چاہتا"]),
        m("A pergunta de sim ou não começa com", ["کیا", "کون", "کہاں", "کب"]),
        o("Falo urdu.", ["میں", "اردو", "بولتا", "ہوں"]),
        o("Onde o senhor mora?", ["آپ", "کہاں", "رہتے", "ہیں"])
      ] },
      { id: "ur4", t: "A2: agora, passado e futuro", sub: "رہا ہے, passado com نے, futuro", g: [
        { t: "Ação em curso", b: "Radical + رہا، رہی ou رہے, mais ہونا.", ex: [["میں پڑھ رہا ہوں۔", "Estou lendo (homem).", "Main parh raha hun."]] },
        { t: "Passado e a partícula نے", b: "No passado perfectivo, com verbo transitivo, o sujeito leva نے e o verbo concorda com o objeto; se o objeto leva کو, o verbo fica no masculino singular. No passado habitual ou contínuo, não se usa نے.", ex: [["میں نے کتاب پڑھی۔", "Li o livro.", "Main ne kitab parhi."], ["میں گیا۔ میں گئی۔", "Fui (homem). Fui (mulher).", "Main gaya. Main gai."]] },
        { t: "Futuro", b: "میں جاؤں گا (homem), جاؤں گی (mulher); وہ جائے گا، جائے گی.", ex: [["میں کل جاؤں گا۔", "Irei amanhã.", "Main kal jaunga."]] }
      ], q: [
        m("Estou lendo (homem): میں پڑھ （　） ہوں۔", ["رہا", "رہی", "رہے", "رہتا"]),
        m("Li o livro: （　） کتاب پڑھی۔", ["میں نے", "میں", "مجھے", "میرا"]),
        m("Fui (homem): میں （　）۔", ["گیا", "گئی", "گئے", "جاتا"]),
        m("Fui (mulher): میں （　）۔", ["گئی", "گیا", "گئے", "جاتی"]),
        m("Irei (homem): میں （　）۔", ["جاؤں گا", "جاؤں گی", "جائے گا", "جائیں گے"]),
        m("Ela irá: وہ （　）۔", ["جائے گی", "جائے گا", "جاؤں گی", "جائیں گے"]),
        o("Li o livro.", ["میں نے", "کتاب", "پڑھی"]),
        o("Irei amanhã.", ["میں", "کل", "جاؤں گا"], [["کل", "میں", "جاؤں گا"]])
      ] },
      { id: "ur5", t: "B1: poder, dever e condição", sub: "سکنا، چاہیے، پڑنا، اگر … تو", g: [
        { t: "Poder", b: "Radical + سکتا، سکتی ou سکتے (formas de سکنا), mais ہونا (ہوں، ہے، ہیں).", ex: [["میں آ سکتا ہوں۔", "Posso vir.", "Main a sakta hun."]] },
        { t: "Dever e precisar", b: "چاہیے com infinitivo: deveria; com substantivo: precisar de. پڑنا: ser obrigado a.", ex: [["مجھے جانا چاہیے۔", "Eu deveria ir.", "Mujhe jana chahie."], ["مجھے جانا پڑے گا۔", "Terei de ir.", "Mujhe jana parega."]] },
        { t: "Condição", b: "اگر abre a condição e تو abre a consequência.", ex: [["اگر بارش ہوئی تو میں نہیں جاؤں گا۔", "Se chover, não irei.", "Agar barish hui to main nahin jaunga."]] }
      ], q: [
        m("Posso vir (homem): میں آ （　） ہوں۔", ["سکتا", "سکتی", "سکتے", "سکنا"]),
        m("Eu deveria ir: مجھے جانا （　）۔", ["چاہیے", "سکتا", "رہا", "پسند"]),
        m("Preciso de água: مجھے پانی （　）۔", ["چاہیے", "سکتا", "رہا", "گیا"]),
        m("Terei de ir: مجھے جانا （　）۔", ["پڑے گا", "سکتا", "چاہتا", "رہا"]),
        m("Se chover, não irei: （　） بارش ہوئی تو میں نہیں جاؤں گا۔", ["اگر", "کیونکہ", "لیکن", "اس لیے"]),
        m("Porque:", ["کیونکہ", "لیکن", "اگر", "اور"]),
        o("Eu deveria ir.", ["مجھے", "جانا", "چاہیے"]),
        o("Posso vir.", ["میں", "آ", "سکتا", "ہوں"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "السلام علیکم! میرا نام انا ہے۔ آپ کا نام کیا ہے؟", "Olá! Meu nome é Ana. Qual é o seu nome?", "Assalamu alaikum! Mera nam Ana hai. Ap ka nam kya hai?"], ["B", "وعلیکم السلام۔ میرا نام پیدرو ہے۔", "Olá. Meu nome é Pedro.", "Va alaikum assalam. Mera nam Pedro hai."], ["A", "آپ کہاں سے ہیں؟", "De onde o senhor é?", "Ap kahan se hain?"], ["B", "میں برازیل سے ہوں۔ اور آپ؟", "Sou do Brasil. E a senhora?", "Main Brazil se hun. Aur ap?"], ["A", "میں لاہور سے ہوں۔ کیا آپ اردو بولتے ہیں؟", "Sou de Lahore. O senhor fala urdu?", "Main Lahaur se hun. Kya ap Urdu bolte hain?"], ["B", "جی ہاں، تھوڑی تھوڑی۔", "Sim, um pouco.", "Ji han, thori thori."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O urdu não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler o alfabeto, apresentar-se, descrever e perguntar o básico.", u: ["ur1", "ur2", "ur3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado, futuro e ação em curso.", can: "Contar o que fez e o que vai fazer.", u: ["ur4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode, deve e precisa fazer.", u: ["ur5"] }
    ],
    culture: [
      { id: "ur-c1", lv: 0, cat: "lingua", t: "Urdu e hindi", b: "Na conversa do dia a dia, um falante de urdu e um de hindi se entendem sem esforço. A diferença está na escrita, aqui o estilo nastaliq, inclinado e ligado, e no vocabulário culto, que o urdu busca no persa e no árabe. É a língua nacional do Paquistão e uma das línguas reconhecidas na Índia." },
      { id: "ur-c2", lv: 0, cat: "regioes", t: "Língua comum de um país multilíngue", b: "No Paquistão, o urdu é a língua materna de uma minoria, mas é a língua comum entre falantes de punjabi, pashto, sindi e balúchi. Na Índia, tem tradição forte em Lucknow, Déli e Hyderabad." },
      { id: "ur-c3", lv: 0, cat: "folclore", t: "A poesia e a mushaira", b: "O ghazal, poema de dísticos sobre amor e perda, é a forma mais querida da literatura urdu. Na mushaira, os poetas recitam diante do público, que responde em voz alta. Mirza Ghalib, do século XIX, e Muhammad Iqbal, do século XX, são os nomes mais citados." },
      { id: "ur-c4", lv: 0, cat: "religiao", t: "Cumprimentos e festas", b: "A maioria dos falantes é muçulmana, e o cumprimento السلام علیکم significa que a paz esteja convosco. As festas maiores são o Eid al-Fitr, no fim do Ramadã, e o Eid al-Adha. Em ambientes de tradição cortesã usa-se também آداب, com a mão levada à testa." },
      { id: "ur-c5", lv: 0, cat: "historia", t: "Uma língua de contato", b: "O urdu se formou no norte da Índia, a partir do século XII, no contato entre a fala local e o persa das cortes e dos exércitos; o nome vem de uma palavra turca para acampamento. Em 1947, a Partição criou o Paquistão, que o adotou como língua nacional." }
    ]
  };
})();
