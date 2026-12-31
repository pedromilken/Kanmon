/* Kanmon - pacote de turco (túrquica). Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.tr = {
    name: "Turco", native: "Türkçe", tts: "tr-TR", goal: "CEFR B1", gate: "kapı", group: "ot", sub: "túrquica", latin: true,
    menu: { alfabeto: "Alfabeto e harmonia vocálica", trilha: "Trilha A1 a B1", escrita: "Escrita" },
    alphaIntro: "O turco usa o alfabeto latino desde 1928 e se lê exatamente como se escreve. São 29 letras: faltam q, w e x, e entram ç, ğ, ı, ö, ş e ü. A língua cola sufixos no fim da palavra, e a vogal de cada sufixo muda para combinar com a última vogal da palavra: é a harmonia vocálica.",
    alpha: [
      ["son1", "Letras próprias do turco", "Cada letra tem um som só. Estas são as que diferem do português.", [["c", "dj, como em adjetivo", "cam: vidro", "cam"], ["ç", "tch", "çay: chá", "çay"], ["ş", "x de xícara", "şeker: açúcar", "şeker"], ["ğ", "não soa: alonga a vogal anterior", "dağ: montanha", "dağ"], ["ı", "i sem ponto, feito no fundo da boca", "kız: menina", "kız"], ["ö", "e com os lábios arredondados", "göz: olho", "göz"], ["ü", "i com os lábios arredondados", "gün: dia", "gün"], ["j", "j de janela, em empréstimos", "jilet: lâmina", "jilet"]]],
      ["son2", "Harmonia vocálica nos sufixos", "Depois de e, i, ö, ü o sufixo leva e; depois de a, ı, o, u leva a.", [["evler", "plural -ler, depois de vogal anterior", "casas", "evler"], ["kitaplar", "plural -lar, depois de vogal posterior", "livros", "kitaplar"], ["evde", "lugar -de, depois de vogal anterior", "em casa", "evde"], ["okulda", "lugar -da, depois de vogal posterior", "na escola", "okulda"], ["kitapta", "lugar -ta, depois de consoante surda", "no livro", "kitapta"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["merhaba", "olá"], ["teşekkürler", "obrigado"], ["evet", "sim"], ["hayır", "não"], ["ev", "casa"], ["su", "água"], ["ekmek", "pão"], ["arkadaş", "amigo"], ["iş", "trabalho"], ["okul", "escola"], ["bugün", "hoje"], ["yarın", "amanhã"], ["dün", "ontem"], ["sokak", "rua"], ["para", "dinheiro"], ["zaman", "tempo"], ["çocuk", "criança"], ["kadın", "mulher"], ["erkek", "homem"], ["şehir", "cidade"], ["kitap", "livro"], ["araba", "carro"], ["ama", "mas"], ["çok", "muito"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["kahvaltı", "café da manhã"], ["yemek", "comida, refeição"], ["dükkân", "loja"], ["bilet", "passagem, ingresso"], ["yolculuk", "viagem"], ["tatil", "férias"], ["mutfak", "cozinha"], ["pazar", "mercado; domingo"], ["solda", "à esquerda"], ["sağda", "à direita"], ["yakın", "perto"], ["uzak", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["gelişme", "desenvolvimento"], ["şirket", "empresa"], ["maaş", "salário"], ["tavsiye", "conselho"], ["başarı", "sucesso"], ["başarısızlık", "fracasso"], ["çaba", "esforço"], ["belki", "talvez"], ["hâlâ", "ainda"], ["çevre", "ambiente, entorno"], ["gerekli", "necessário"], ["zor", "difícil"]] }
    ],
    units: [
      { id: "tr1", t: "Cumprimentos e o verbo ser como sufixo", sub: "Saudações, sufixos de pessoa, plural", g: [
        { t: "Cumprimentos e apresentação", b: "Merhaba serve a qualquer hora. Nasılsınız? é formal; Nasılsın? é entre amigos.", ex: [["Merhaba! Nasılsınız?", "Olá! Como vai o senhor?"], ["Benim adım Ana.", "Meu nome é Ana."]] },
        { t: "Ser como sufixo", b: "Não há verbo ser separado: a pessoa vai colada ao fim. Ben öğrenciyim, sen öğrencisin, o öğrenci, biz öğrenciyiz, siz öğrencisiniz. O y só entra depois de vogal; depois de consoante vai só o sufixo, seguindo a harmonia (-ım/-im/-um/-üm): öğretmenim (sou professor), doktorum (sou médico).", ex: [["Ben öğrenciyim.", "Sou estudante."], ["Biz Brezilyalıyız.", "Somos brasileiros."]] },
        { t: "Plural", b: "-ler depois de e, i, ö, ü; -lar depois de a, ı, o, u. Não há gênero nem artigo definido.", ex: [["evler, kitaplar", "casas, livros"]] }
      ], q: [
        m("Eu sou estudante: Ben （　）.", ["öğrenciyim", "öğrencisin", "öğrenci", "öğrenciyiz"]),
        m("Você é estudante: Sen （　）.", ["öğrencisin", "öğrenciyim", "öğrenciyiz", "öğrenciler"]),
        m("Nós somos estudantes: Biz （　）.", ["öğrenciyiz", "öğrenciyim", "öğrencisin", "öğrenci"]),
        m("Meu nome é Ana: Benim （　） Ana.", ["adım", "adın", "adı", "ad"]),
        m("Casas:", ["evler", "evlar", "evde", "evim"]),
        m("Livros:", ["kitaplar", "kitapler", "kitapta", "kitabım"]),
        o("Sou estudante.", ["Ben", "öğrenciyim"]),
        o("Meu nome é Ana.", ["Benim", "adım", "Ana"])
      ] },
      { id: "tr2", t: "Lugar, posse e negação", sub: "-de e -da, var e yok, sufixos de posse, değil, mi", g: [
        { t: "Lugar", b: "-de ou -da (e -te, -ta depois de consoante surda) indica onde.", ex: [["Ben evdeyim.", "Estou em casa."], ["Kitap masada.", "O livro está na mesa."]] },
        { t: "Posse, ter e não ter", b: "A posse é um sufixo: evim (minha casa), evin (tua casa), evi (casa dele). Esses sufixos seguem a harmonia: kitabım (meu livro), okulum (minha escola). Ter se diz com var; não ter, com yok.", ex: [["Arabam var.", "Tenho carro."], ["Param yok.", "Não tenho dinheiro."]] },
        { t: "Negação e pergunta", b: "değil nega nomes e adjetivos. A partícula mi faz a pergunta de sim ou não e segue a harmonia: mi, mı, mu, mü.", ex: [["Öğrenci değilim.", "Não sou estudante."], ["Öğrenci misin?", "Você é estudante?"]] }
      ], q: [
        m("Estou em casa: Ben （　）.", ["evdeyim", "evim", "evler", "eve"]),
        m("Na escola:", ["okulda", "okulde", "okula", "okulun"]),
        m("Tenho carro: Arabam （　）.", ["var", "yok", "değil", "mi"]),
        m("Não tenho dinheiro: Param （　）.", ["yok", "var", "değil", "mı"]),
        m("Minha casa:", ["evim", "evin", "evi", "evde"]),
        m("Não sou estudante: Öğrenci （　）.", ["değilim", "yokum", "varım", "misin"]),
        m("Você é estudante? Öğrenci （　）?", ["misin", "değil", "var", "yok"]),
        o("O livro está na mesa.", ["Kitap", "masada"]),
        o("Não tenho dinheiro.", ["Param", "yok"])
      ] },
      { id: "tr3", t: "Presente e casos", sub: "-iyor, negação, acusativo, dativo, perguntas", g: [
        { t: "Presente com -iyor", b: "geliyorum (venho), geliyorsun, geliyor, geliyoruz. O verbo fica no fim da frase. A negação entra antes: gelmiyorum.", ex: [["Türkçe konuşuyorum.", "Falo turco."], ["Anlamıyorum.", "Não entendo."]] },
        { t: "Casos", b: "Objeto definido leva -i (kitabı). Destino leva -e (okula). Origem leva -den (okuldan), que vira -tan/-ten depois de consoante surda (sokaktan, işten). As vogais seguem a harmonia: -ı/-i/-u/-ü, -a/-e, -dan/-den. Depois de vogal, o acusativo e o dativo recebem um y: kutu, kutuyu, kutuya (a origem não muda: kutudan). Antes de terminação que começa por vogal, p, ç, t, k finais viram b, c, d, ğ: kitap, kitabı; çocuk, çocuğu (mas muitos monossílabos não mudam: süt, sütü; et, eti; top, topu).", ex: [["Kitabı okuyorum.", "Estou lendo o livro."], ["Okula gidiyorum.", "Vou à escola."]] },
        { t: "Perguntas", b: "kim (quem), ne (o quê), nerede (onde), ne zaman (quando), neden (por quê).", ex: [["Nerede oturuyorsunuz?", "Onde o senhor mora?"], ["Ne zaman geliyorsun?", "Quando você vem?"]] }
      ], q: [
        m("Falo turco: Türkçe （　）.", ["konuşuyorum", "konuşuyorsun", "konuşuyor", "konuşmak"]),
        m("Não entendo:", ["Anlamıyorum", "Anlıyorum", "Anlamak", "Anlıyorsun"]),
        m("Vou à escola: （　） gidiyorum.", ["Okula", "Okulda", "Okuldan", "Okulu"]),
        m("Estou lendo o livro: （　） okuyorum.", ["Kitabı", "Kitapta", "Kitaba", "Kitaptan"]),
        m("Onde o senhor mora? （　） oturuyorsunuz?", ["Nerede", "Ne zaman", "Kim", "Neden"]),
        m("Ele vem: O （　）.", ["geliyor", "geliyorum", "geliyorsun", "geliyoruz"]),
        m("Da escola:", ["okuldan", "okula", "okulda", "okulu"]),
        o("Vou à escola.", ["Okula", "gidiyorum"]),
        o("Gosto de chá.", ["Çayı", "seviyorum"])
      ] },
      { id: "tr4", t: "A2: passado e futuro", sub: "-di, -ecek, -miş", g: [
        { t: "Passado visto", b: "-di, com harmonia, e -ti depois de consoante surda: geldim (vim), gittin (você foi), okudu (ele leu).", ex: [["Dün okula gittim.", "Ontem fui à escola."]] },
        { t: "Futuro", b: "-ecek ou -acak: gelecek (ele virá), geleceğim (virei), gidecek (ele irá). Antes de terminação que começa por vogal, o k final vira ğ: gelecek, mas geleceğim e geleceğiz.", ex: [["Yarın geleceğim.", "Virei amanhã."]] },
        { t: "Passado ouvido", b: "-miş indica o que a pessoa não presenciou: soube por outros ou deduziu.", ex: [["Ali gelmiş.", "Parece que Ali veio."]] }
      ], q: [
        m("Ontem fui à escola: Dün okula （　）.", ["gittim", "gidiyorum", "gideceğim", "gitmiş"]),
        m("Virei amanhã: Yarın （　）.", ["geleceğim", "geldim", "geliyordum", "gelmiş"]),
        m("Ele leu: O （　）.", ["okudu", "okuyor", "okuyacak", "okudum"]),
        m("Parece que Ali veio: Ali （　）.", ["gelmiş", "geldi", "gelecek", "geliyor"]),
        m("Ele irá: O （　）.", ["gidecek", "gitti", "gidiyor", "gideceğim"]),
        m("Eu vim: Ben （　）.", ["geldim", "geldin", "geldi", "geldik"]),
        o("Ontem fui à escola.", ["Dün", "okula", "gittim"]),
        o("Virei amanhã.", ["Yarın", "geleceğim"])
      ] },
      { id: "tr5", t: "B1: poder, dever e condição", sub: "-ebil, -meli, -se, conectores", g: [
        { t: "Poder", b: "-ebil ou -abil, mais o presente amplo: gelebilirim (posso vir). A negação tem forma própria, -eme ou -ama: gelemem (não posso vir).", ex: [["Yarın gelebilirim.", "Posso vir amanhã."]] },
        { t: "Dever", b: "-meli ou -malı: gitmeliyim (devo ir). Também se usa lazım: Gitmem lazım.", ex: [["Şimdi gitmeliyim.", "Preciso ir agora."]] },
        { t: "Condição e conectores", b: "-se ou -sa marca o se. çünkü (porque), ama (mas), bu yüzden (por isso).", ex: [["Yağmur yağarsa gitmeyeceğim.", "Se chover, não irei."]] }
      ], q: [
        m("Posso vir amanhã: Yarın （　）.", ["gelebilirim", "gelmeliyim", "geldim", "gelirsem"]),
        m("Preciso ir agora: Şimdi （　）.", ["gitmeliyim", "gidebilirim", "gittim", "gidersem"]),
        m("Se chover, não irei: Yağmur （　） gitmeyeceğim.", ["yağarsa", "yağdı", "yağacak", "yağmalı"]),
        m("Porque:", ["çünkü", "ama", "belki", "veya"]),
        m("Mas:", ["ama", "çünkü", "eğer", "bu yüzden"]),
        m("Por isso:", ["bu yüzden", "çünkü", "ama", "belki"]),
        o("Preciso ir agora.", ["Şimdi", "gitmeliyim"]),
        o("Se chover, não irei.", ["Yağmur", "yağarsa", "gitmeyeceğim"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Merhaba! Benim adım Ana. Sizin adınız ne?", "Olá! Meu nome é Ana. Qual é o seu nome?"], ["B", "Benim adım Pedro. Memnun oldum.", "Meu nome é Pedro. Muito prazer."], ["A", "Nerelisiniz?", "De onde o senhor é?"], ["B", "Brezilyalıyım. Ya siz?", "Sou brasileiro. E a senhora?"], ["A", "Ben İstanbulluyum. Türkçe biliyor musunuz?", "Sou de Istambul. O senhor sabe turco?"], ["B", "Evet, biraz.", "Sim, um pouco."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O exame de referência é o TYS, do Instituto Yunus Emre, alinhado ao Quadro Europeu.", can: "Ler o alfabeto, apresentar-se, dizer onde está e o que tem.", u: ["tr1", "tr2", "tr3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado e futuro.", can: "Contar o que fez e o que vai fazer.", u: ["tr4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode e deve fazer.", u: ["tr5"] }
    ],
    culture: [
      { id: "tr-c1", lv: 0, cat: "lingua", t: "Uma língua de sufixos", b: "O turco pertence à família túrquica, como o azerbaijano, o uzbeque e o cazaque. Em 1928, a reforma de Atatürk trocou a escrita de base árabe pelo alfabeto latino, e nos anos seguintes muitas palavras árabes e persas foram substituídas por formas turcas." },
      { id: "tr-c2", lv: 0, cat: "regioes", t: "Istambul e a Anatólia", b: "O padrão se baseia na fala de Istambul. Na Anatólia há sotaques regionais marcados, como o do mar Negro e o do leste. No sudeste fala-se também o curdo, e há comunidades de língua turca nos Bálcãs, em Chipre e na Alemanha." },
      { id: "tr-c3", lv: 0, cat: "folclore", t: "Nasreddin Hoca e o teatro de sombras", b: "As anedotas de Nasreddin Hoca, sábio que responde com humor a qualquer aperto, são contadas de geração em geração. No teatro de sombras, Karagöz, homem do povo, discute com o pedante Hacivat." },
      { id: "tr-c4", lv: 0, cat: "religiao", t: "Maioria muçulmana, Estado laico", b: "A maior parte da população é muçulmana, com uma minoria alevita expressiva. As festas maiores são a do fim do Ramadã, chamada Ramazan Bayramı ou Şeker Bayramı, e a do Sacrifício, Kurban Bayramı. O islã deixou de ser religião de Estado em 1928, e a laicidade entrou na constituição em 1937." },
      { id: "tr-c5", lv: 0, cat: "historia", t: "Do Império Otomano à república", b: "Os otomanos tomaram Constantinopla em 1453 e governaram por mais de seis séculos um império que ia dos Bálcãs à Arábia. A república foi proclamada em 29 de outubro de 1923, com capital em Ancara." }
    ]
  };
})();
