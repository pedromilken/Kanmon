/* Kanmon - pacote de bengali (indo-europeia, indo-árica). Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.bn = {
    name: "Bengali", native: "বাংলা", tts: "bn-BD", goal: "CEFR B1", gate: "দরজা", group: "ie", sub: "indo-árica", re: "[\\u0980-\\u09FF]",
    menu: { alfabeto: "Alfabeto bengali", trilha: "Trilha A1 a B1", escrita: "Escrita: alfabeto bengali" },
    alphaIntro: "O bengali tem escrita própria, da esquerda para a direita, com uma linha no topo das letras. Cada consoante já traz uma vogal, que soa como um o aberto; as outras vogais viram sinais presos à consoante. Como no hindi, há pares de consoantes com e sem sopro. Na tabela, ô marca o o fechado da letra ও, para separá-la de অ, o aberto; nas palavras, a leitura escreve o para os dois.",
    decks: [
      { id: "bng", t: "Alfabeto bengali", c: [["অ", "o", "vogal: o aberto"], ["আ", "a", "vogal"], ["ই", "i", "vogal"], ["উ", "u", "vogal"], ["এ", "e", "vogal"], ["ও", "ô", "vogal: o fechado"], ["ক", "ko", "consoante"], ["খ", "kho", "aspirada"], ["গ", "go", "consoante"], ["ঘ", "gho", "aspirada"], ["চ", "cho", "consoante"], ["ছ", "chho", "aspirada"], ["জ", "jo", "consoante"], ["ঝ", "jho", "aspirada"], ["ট", "ṭo", "consoante retroflexa"], ["ড", "ḍo", "consoante retroflexa"], ["ত", "to", "consoante"], ["থ", "tho", "aspirada"], ["দ", "do", "consoante"], ["ধ", "dho", "aspirada"], ["ন", "no", "consoante"], ["প", "po", "consoante"], ["ফ", "pho", "aspirada"], ["ব", "bo", "consoante"], ["ভ", "bho", "aspirada"], ["ম", "mo", "consoante"], ["র", "ro", "consoante"], ["ল", "lo", "consoante"], ["শ", "sho", "consoante"], ["হ", "ho", "consoante"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["নমস্কার", "olá", "nomoshkar"], ["ধন্যবাদ", "obrigado", "dhonnobad"], ["হ্যাঁ", "sim", "hyan"], ["না", "não", "na"], ["বাড়ি", "casa", "baṛi"], ["জল", "água (mais comum em Bengala Ocidental; em Bangladesh, mais পানি)", "jol"], ["রুটি", "pão achatado (tipo chapati)", "ruti"], ["বন্ধু", "amigo", "bondhu"], ["কাজ", "trabalho", "kaj"], ["স্কুল", "escola", "skul"], ["আজ", "hoje", "aj"], ["আগামীকাল", "amanhã", "agamikal"], ["গতকাল", "ontem", "gotokal"], ["রাস্তা", "rua", "rasta"], ["টাকা", "dinheiro", "taka"], ["সময়", "tempo", "shomoy"], ["শিশু", "criança", "shishu"], ["মহিলা", "mulher", "mohila"], ["পুরুষ", "homem", "purush"], ["শহর", "cidade", "shohor"], ["বই", "livro", "boi"], ["গাড়ি", "carro", "gari"], ["কিন্তু", "mas", "kintu"], ["খুব", "muito", "khub"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["সকালের খাবার", "café da manhã", "shokaler khabar"], ["খাবার", "comida", "khabar"], ["দোকান", "loja", "dokan"], ["টিকিট", "passagem", "tikit"], ["ভ্রমণ", "viagem", "bhromon"], ["ছুটি", "folga, férias", "chhuti"], ["রান্নাঘর", "cozinha", "rannaghor"], ["বাজার", "mercado", "bajar"], ["বাঁ দিকে", "à esquerda", "ban dike"], ["ডান দিকে", "à direita", "dan dike"], ["কাছে", "perto", "kachhe"], ["দূরে", "longe", "dure"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["উন্নয়ন", "desenvolvimento", "unnoyon"], ["কোম্পানি", "empresa", "kompani"], ["বেতন", "salário", "beton"], ["পরামর্শ", "conselho", "poramorsho"], ["সাফল্য", "sucesso", "shaphollo"], ["ব্যর্থতা", "fracasso", "berthota"], ["চেষ্টা", "tentativa, esforço", "cheshta"], ["হয়তো", "talvez", "hoyto"], ["এখনও", "ainda", "ekhono"], ["পরিবেশ", "ambiente", "poribesh"], ["দরকারি", "necessário", "dorkari"], ["কঠিন", "difícil", "kothin"]] }
    ],
    units: [
      { id: "bn1", t: "Cumprimentos e frases sem verbo", sub: "Saudações, ausência de ser, pronomes e respeito", g: [
        { t: "Cumprimentos e apresentação", b: "নমস্কার é comum entre hindus; আসসালামু আলাইকুম, entre muçulmanos.", ex: [["নমস্কার! আপনি কেমন আছেন?", "Olá! Como vai o senhor?", "Nomoshkar! Apni kemon achhen?"], ["আমার নাম আনা।", "Meu nome é Ana.", "Amar nam Ana."]] },
        { t: "Sem verbo ser, sem gênero", b: "No presente, o verbo ser não aparece. Na primeira pessoa (eu), a negação é নই. Não há gênero gramatical: adjetivos e verbos não concordam. Alguns nomes de pessoas têm forma feminina própria, como ছাত্রী (aluna) e শিক্ষিকা (professora).", ex: [["আমি ছাত্র।", "Sou estudante.", "Ami chhatro."], ["আমি ছাত্র নই।", "Não sou estudante.", "Ami chhatro noi."]] },
        { t: "Pronomes e respeito", b: "আমি (eu); তুমি (você, informal); আপনি (o senhor, a senhora); সে (ele, ela); তিনি (ele, ela, com respeito).", ex: [["আপনি শিক্ষক।", "O senhor é professor.", "Apni shikkhok."]] }
      ], q: [
        m("Eu sou estudante: আমি （　）।", ["ছাত্র", "ছাত্র আছি", "ছাত্র হই", "ছাত্র করি"]),
        m("Meu nome é Ana: （　） নাম আনা।", ["আমার", "আমি", "আমাকে", "আমরা"]),
        m("Como vai o senhor? আপনি কেমন （　）?", ["আছেন", "আছি", "আছ", "আছে"]),
        m("Tratamento respeitoso:", ["আপনি", "তুমি", "তুই", "সে"]),
        m("Não sou estudante: আমি ছাত্র （　）।", ["নই", "নেই", "নয়", "নও"]),
        m("Em bengali, os substantivos", ["não têm gênero gramatical", "têm três gêneros", "têm dois gêneros", "mudam conforme o tom"]),
        o("Meu nome é Ana.", ["আমার", "নাম", "আনা"]),
        o("Como vai o senhor?", ["আপনি", "কেমন", "আছেন"])
      ] },
      { id: "bn2", t: "Presente, negação e posse", sub: "Conjugação por pessoa, না, -র, আছে", g: [
        { t: "Presente", b: "O verbo muda com a pessoa e o respeito: আমি বলি, তুমি বলো, আপনি বলেন, সে বলে.", ex: [["আমি বাংলা বলি।", "Falo bengali.", "Ami Bangla boli."], ["আপনি বাংলা বলেন।", "O senhor fala bengali.", "Apni Bangla bolen."]] },
        { t: "Negação", b: "No presente, না vem depois do verbo. Para dizer que algo não aconteceu, o mais comum é -নি preso ao verbo: আমি যাইনি (não fui).", ex: [["আমি জানি না।", "Não sei.", "Ami jani na."]] },
        { t: "Posse e ter", b: "O dono leva -র ou -এর. Ter se diz com আছে; não ter, com নেই.", ex: [["রামের বাড়ি", "a casa de Ram", "Ramer baṛi"], ["আমার একটা বই আছে।", "Tenho um livro.", "Amar ekta boi achhe."]] }
      ], q: [
        m("Falo bengali: আমি বাংলা （　）।", ["বলি", "বলো", "বলেন", "বলে"]),
        m("O senhor fala: আপনি （　）।", ["বলেন", "বলি", "বলো", "বলে"]),
        m("Não sei: আমি জানি （　）।", ["না", "নই", "নেই", "নয়"]),
        m("A casa de Ram: （　） বাড়ি", ["রামের", "রাম", "রামকে", "রামে"]),
        m("Tenho um livro: আমার একটা বই （　）।", ["আছে", "আছি", "আছ", "হয়"]),
        m("Não tenho dinheiro: আমার টাকা （　）।", ["নেই", "না", "নই", "নয়"]),
        o("Falo bengali.", ["আমি", "বাংলা", "বলি"]),
        o("Tenho um livro.", ["আমার", "একটা", "বই", "আছে"])
      ] },
      { id: "bn3", t: "Lugar, perguntas e gostos", sub: "Sufixo de lugar, palavras interrogativas, ভালো লাগে, classificadores", g: [
        { t: "Lugar", b: "O lugar leva -এ, -তে ou -য়.", ex: [["আমি ঢাকায় থাকি।", "Moro em Daca.", "Ami Dhakay thaki."], ["আমি বাড়িতে আছি।", "Estou em casa.", "Ami barite achhi."]] },
        { t: "Perguntas", b: "কে (quem), কী (o quê), কোথায় (onde), কখন (quando), কেন (por quê).", ex: [["আপনি কোথায় থাকেন?", "Onde o senhor mora?", "Apni kothay thaken?"]] },
        { t: "Gostar e contar", b: "Gostar: a coisa ভালো লাগে a alguém. Para contar, usa-se classificador: একটা para coisas, একজন para pessoas.", ex: [["আমার চা ভালো লাগে।", "Gosto de chá.", "Amar cha bhalo lage."], ["একটা বই, একজন লোক", "um livro, uma pessoa", "ekta boi, ekjon lok"]] }
      ], q: [
        m("Moro em Daca: আমি （　） থাকি।", ["ঢাকায়", "ঢাকা", "ঢাকার", "ঢাকাকে"]),
        m("Onde o senhor mora? আপনি （　） থাকেন?", ["কোথায়", "কখন", "কে", "কেন"]),
        m("Gosto de chá: আমার চা ভালো （　）।", ["লাগে", "লাগি", "আছে", "করে"]),
        m("Um livro: （　） বই", ["একটা", "একজন", "একে", "একের"]),
        m("Uma pessoa: （　） লোক", ["একজন", "একবার", "একে", "একের"]),
        m("Quem?", ["কে", "কী", "কোথায়", "কখন"]),
        o("Moro em Daca.", ["আমি", "ঢাকায়", "থাকি"], [["ঢাকায়", "আমি", "থাকি"]]),
        o("Gosto de chá.", ["আমার", "চা", "ভালো", "লাগে"], [["চা", "আমার", "ভালো", "লাগে"]])
      ] },
      { id: "bn4", t: "A2: agora, passado e futuro", sub: "Contínuo, passado simples e futuro", g: [
        { t: "Ação em curso", b: "আমি পড়ছি, সে যাচ্ছে.", ex: [["আমি পড়ছি।", "Estou lendo.", "Ami porchhi."]] },
        { t: "Passado", b: "আমি গেলাম, আমি পড়লাম.", ex: [["আমি বইটা পড়লাম।", "Li o livro.", "Ami boita porlam."]] },
        { t: "Futuro", b: "আমি যাব, সে যাবে.", ex: [["আমি আগামীকাল যাব।", "Irei amanhã.", "Ami agamikal jabo."]] }
      ], q: [
        m("Estou lendo: আমি （　）।", ["পড়ছি", "পড়ি", "পড়ব", "পড়লাম"]),
        m("Li o livro: আমি বইটা （　）।", ["পড়লাম", "পড়ছি", "পড়ব", "পড়ি"]),
        m("Irei amanhã: আমি আগামীকাল （　）।", ["যাব", "গেলাম", "গিয়েছিলাম", "যাইনি"]),
        m("Ele está indo: সে （　）।", ["যাচ্ছে", "যাচ্ছি", "যাবে", "গেল"]),
        m("Ele irá: সে （　）।", ["যাবে", "যাব", "গেল", "যাচ্ছে"]),
        m("Fui: আমি （　）।", ["গেলাম", "যাব", "যাচ্ছি", "যাই"]),
        o("Irei amanhã.", ["আমি", "আগামীকাল", "যাব"], [["আগামীকাল", "আমি", "যাব"]]),
        o("Li o livro.", ["আমি", "বইটা", "পড়লাম"], [["বইটা", "আমি", "পড়লাম"]])
      ] },
      { id: "bn5", t: "B1: poder, dever e condição", sub: "পারা, হবে, চাই, যদি, conectores", g: [
        { t: "Poder e querer", b: "Infinitivo em -তে + পারা (poder) ou চাওয়া (querer).", ex: [["আমি আসতে পারি।", "Posso vir.", "Ami ashte pari."], ["আমি যেতে চাই।", "Quero ir.", "Ami jete chai."]] },
        { t: "Ter de", b: "Quem tem a obrigação leva -কে (আমাকে) ou a forma de posse (আমার), e o verbo é হবে.", ex: [["আমাকে যেতে হবে।", "Tenho de ir.", "Amake jete hobe."]] },
        { t: "Condição e conectores", b: "যদি (se) … তাহলে (então). কিন্তু (mas), কারণ (porque).", ex: [["যদি বৃষ্টি হয়, তাহলে আমি যাব না।", "Se chover, não irei.", "Jodi brishti hoy, tahole ami jabo na."]] }
      ], q: [
        m("Posso vir: আমি আসতে （　）।", ["পারি", "পারেন", "পারে", "পারা"]),
        m("Tenho de ir: আমাকে যেতে （　）।", ["হবে", "পারি", "চাই", "আছে"]),
        m("Quero ir: আমি যেতে （　）।", ["চাই", "হবে", "আছে", "লাগে"]),
        m("Se chover, não irei: （　） বৃষ্টি হয়, তাহলে আমি যাব না।", ["যদি", "কারণ", "কিন্তু", "এবং"]),
        m("Mas:", ["কিন্তু", "কারণ", "যদি", "এবং"]),
        m("Porque:", ["কারণ", "কিন্তু", "যদি", "তাহলে"]),
        o("Tenho de ir.", ["আমাকে", "যেতে", "হবে"]),
        o("Posso vir.", ["আমি", "আসতে", "পারি"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "নমস্কার! আমার নাম আনা। আপনার নাম কী?", "Olá! Meu nome é Ana. Qual é o seu nome?", "Nomoshkar! Amar nam Ana. Apnar nam ki?"], ["B", "আমার নাম পেদ্রো।", "Meu nome é Pedro.", "Amar nam Pedro."], ["A", "আপনি কোথা থেকে এসেছেন?", "De onde o senhor é?", "Apni kotha theke eshechhen?"], ["B", "আমি ব্রাজিল থেকে এসেছি। আর আপনি?", "Sou do Brasil. E a senhora?", "Ami Brajil theke eshechhi. Ar apni?"], ["A", "আমি ঢাকা থেকে। আপনি কি বাংলা বলেন?", "Sou de Daca. O senhor fala bengali?", "Ami Dhaka theke. Apni ki Bangla bolen?"], ["B", "হ্যাঁ, একটু একটু।", "Sim, um pouco.", "Hyan, ektu ektu."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O bengali não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler o alfabeto, apresentar-se, dizer onde mora e do que gosta.", u: ["bn1", "bn2", "bn3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado, futuro e ação em curso.", can: "Contar o que fez e o que vai fazer.", u: ["bn4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode, quer e precisa fazer.", u: ["bn5"] }
    ],
    culture: [
      { id: "bn-c1", lv: 0, cat: "lingua", t: "Uma das línguas mais faladas do mundo", b: "O bengali é a língua nacional de Bangladesh e a língua do estado indiano de Bengala Ocidental. Está entre as dez línguas com mais falantes nativos no mundo." },
      { id: "bn-c2", lv: 0, cat: "regioes", t: "Daca e Calcutá", b: "As duas capitais culturais do bengali ficam em países diferentes. Algumas palavras mudam: para água, পানি é mais comum em Bangladesh e জল em Bengala Ocidental, e a escolha também varia entre comunidades. Falares como o de Sylhet e o de Chittagong se afastam bastante do padrão." },
      { id: "bn-c3", lv: 0, cat: "folclore", t: "Tagore e o Ano-Novo", b: "Rabindranath Tagore recebeu o Nobel de Literatura em 1913 e escreveu as canções que se tornaram os hinos da Índia e de Bangladesh. O Ano-Novo bengali, Pohela Boishakh, é festejado em meados de abril, com cortejos e roupas vermelhas e brancas." },
      { id: "bn-c4", lv: 0, cat: "religiao", t: "Dois calendários de festas", b: "Bangladesh é de maioria muçulmana, e Bengala Ocidental, de maioria hindu. O Eid é a maior festa em Bangladesh, e a Durga Puja, em Bengala Ocidental; as duas são celebradas dos dois lados, e muita gente participa de ambas." },
      { id: "bn-c5", lv: 0, cat: "historia", t: "A língua como causa", b: "Em 21 de fevereiro de 1952, estudantes foram mortos em Daca ao defender o bengali como uma das línguas de Estado do Paquistão, de que Bangladesh então fazia parte. A data virou o Dia Internacional da Língua Materna, proclamado pela Unesco em 1999. Bangladesh tornou-se independente em 1971." }
    ]
  };
})();
