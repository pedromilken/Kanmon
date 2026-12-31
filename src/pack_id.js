/* Kanmon - pacote de indonésio (austronésia). Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.id = {
    name: "Indonésio", native: "Bahasa Indonesia", tts: "id-ID", goal: "CEFR B1 (UKBI)", gate: "gerbang", group: "ea", sub: "austronésia", latin: true,
    menu: { alfabeto: "Alfabeto e afixos", trilha: "Trilha A1 a B1", escrita: "Escrita" },
    alphaIntro: "O indonésio usa o alfabeto latino e se lê como se escreve. Não há tons, gênero, plural obrigatório nem conjugação: o tempo se marca com palavras à parte. O que pede atenção são poucas letras e os afixos, que mudam a classe e o sentido da palavra.",
    alpha: [
      ["son1", "Letras e combinações", "Quase tudo se lê como em português. Estas são as diferenças.", [["c", "tch", "cinta: amor", "cinta"], ["ng", "nasal único, como em inglês sing", "bunga: flor", "bunga"], ["ny", "nh", "nyanyi: cantar", "nyanyi"], ["sy", "x de xícara", "syarat: condição", "syarat"], ["kh", "rr forte de carro", "khusus: especial", "khusus"], ["k final", "corte seco na garganta", "tidak: não", "tidak"], ["j", "dj", "jalan: rua", "jalan"], ["h", "sempre aspirado", "hari: dia", "hari"]]],
      ["son2", "Afixos frequentes", "A raiz ganha sentido novo com prefixos e sufixos.", [["membaca", "me-: verbo ativo", "ler, da raiz baca", "membaca"], ["bekerja", "ber-: verbo sem objeto", "trabalhar, da raiz kerja", "bekerja"], ["dibaca", "di-: voz passiva", "ser lido", "dibaca"], ["makanan", "-an: forma substantivo", "comida, da raiz makan", "makanan"], ["bukunya", "-nya: dele, dela; o tal", "o livro dele", "bukunya"], ["kesehatan", "ke- e -an: substantivo abstrato", "saúde, da raiz sehat", "kesehatan"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["halo", "olá"], ["terima kasih", "obrigado"], ["ya", "sim"], ["tidak", "não"], ["rumah", "casa"], ["air", "água"], ["roti", "pão"], ["teman", "amigo"], ["pekerjaan", "trabalho"], ["sekolah", "escola"], ["hari ini", "hoje"], ["besok", "amanhã"], ["kemarin", "ontem"], ["jalan", "rua"], ["uang", "dinheiro"], ["waktu", "tempo"], ["anak", "criança"], ["perempuan", "mulher"], ["laki-laki", "homem"], ["kota", "cidade"], ["buku", "livro"], ["mobil", "carro"], ["tetapi", "mas"], ["sangat", "muito"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["sarapan", "café da manhã"], ["makanan", "comida"], ["toko", "loja"], ["tiket", "passagem, ingresso"], ["perjalanan", "viagem"], ["liburan", "férias"], ["dapur", "cozinha"], ["pasar", "mercado"], ["kiri", "esquerda"], ["kanan", "direita"], ["dekat", "perto"], ["jauh", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["perkembangan", "desenvolvimento"], ["perusahaan", "empresa"], ["gaji", "salário"], ["nasihat", "conselho"], ["keberhasilan", "sucesso"], ["kegagalan", "fracasso"], ["usaha", "esforço; negócio"], ["mungkin", "talvez"], ["masih", "ainda"], ["lingkungan", "ambiente"], ["perlu", "necessário"], ["sulit", "difícil"]] }
    ],
    units: [
      { id: "id1", t: "Cumprimentos e frases sem verbo", sub: "Saudações por hora do dia, ausência de ser, pronomes", g: [
        { t: "Cumprimentos", b: "Selamat pagi (manhã), siang (meio do dia), sore (tarde), malam (noite).", ex: [["Selamat pagi! Apa kabar?", "Bom dia! Como vai?"], ["Baik, terima kasih.", "Bem, obrigado."]] },
        { t: "Sem verbo ser", b: "Basta pôr lado a lado. Não há artigo, gênero nem conjugação. ini (isto), itu (aquilo). Na escrita formal, adalah pode ligar dois nomes: Ini adalah buku.", ex: [["Saya mahasiswa.", "Sou estudante universitário."], ["Ini buku.", "Isto é um livro."]] },
        { t: "Pronomes", b: "saya (eu, formal), aku (eu, íntimo), Anda (o senhor), kamu (você), dia (ele, ela), kami (nós, sem você), kita (nós, com você), mereka (eles).", ex: [["Nama saya Ana.", "Meu nome é Ana."]] }
      ], q: [
        m("Bom dia (de manhã):", ["Selamat pagi", "Selamat malam", "Selamat sore", "Selamat siang"]),
        m("Boa noite:", ["Selamat malam", "Selamat pagi", "Selamat siang", "Terima kasih"]),
        m("Meu nome é Ana: Nama （　） Ana.", ["saya", "dia", "mereka", "kita"]),
        m("Isto é um livro: （　） buku.", ["Ini", "Itu", "Dia", "Apa"]),
        m("Nós, incluindo quem ouve:", ["kita", "kami", "mereka", "kamu"]),
        m("Ele ou ela:", ["dia", "saya", "Anda", "kami"]),
        o("Sou estudante.", ["Saya", "mahasiswa"]),
        o("Meu nome é Ana.", ["Nama", "saya", "Ana"])
      ] },
      { id: "id2", t: "Negação, posse e lugar", sub: "tidak e bukan, ada e punya, ordem das palavras, di, ke, dari", g: [
        { t: "Duas negações", b: "tidak nega verbos e adjetivos; bukan nega substantivos e também corrige: bukan X, melainkan Y (não X, e sim Y).", ex: [["Saya tidak tahu.", "Não sei."], ["Saya bukan guru.", "Não sou professor."]] },
        { t: "Posse e adjetivo", b: "O dono e o adjetivo vêm depois do substantivo. punya é ter; ada é haver.", ex: [["rumah saya", "minha casa"], ["rumah besar", "casa grande"], ["Saya punya mobil.", "Tenho um carro."]] },
        { t: "Lugar", b: "di (em), ke (para), dari (de).", ex: [["Saya di rumah.", "Estou em casa."], ["Saya pergi ke sekolah.", "Vou à escola."]] }
      ], q: [
        m("Não sei: Saya （　） tahu.", ["tidak", "bukan", "belum", "jangan"]),
        m("Não sou professor: Saya （　） guru.", ["bukan", "tidak", "ada", "punya"]),
        m("Minha casa:", ["rumah saya", "saya rumah", "rumah dia", "saya punya"]),
        m("Casa grande:", ["rumah besar", "besar rumah", "rumah kecil", "kota besar"]),
        m("Tenho um carro: Saya （　） mobil.", ["punya", "bukan", "di", "ke"]),
        m("Vou à escola: Saya pergi （　） sekolah.", ["ke", "di", "dari", "ini"]),
        m("Sou do Brasil: Saya （　） Brasil.", ["dari", "ke", "di", "itu"]),
        o("Estou em casa.", ["Saya", "di", "rumah"]),
        o("Vou à escola.", ["Saya", "pergi", "ke", "sekolah"])
      ] },
      { id: "id3", t: "Verbos e perguntas", sub: "Prefixo me-, palavras interrogativas, gostar", g: [
        { t: "Verbos", b: "O verbo não muda com a pessoa. Muitos verbos ativos levam me-, que muda conforme o início da raiz: baca, membaca (ler); tulis, menulis (escrever); kirim, mengirim (enviar).", ex: [["Saya berbicara bahasa Indonesia.", "Falo indonésio."], ["Dia membaca buku.", "Ele lê um livro."]] },
        { t: "Perguntas", b: "apa (o quê), siapa (quem), di mana (onde), kapan (quando), mengapa (por quê), bagaimana (como).", ex: [["Anda tinggal di mana?", "Onde o senhor mora?"], ["Siapa nama Anda?", "Qual é o seu nome?"]] },
        { t: "Gostar e entender", b: "suka (gostar), mengerti (entender).", ex: [["Saya suka teh.", "Gosto de chá."], ["Saya tidak mengerti.", "Não entendo."]] }
      ], q: [
        m("Falo indonésio: Saya （　） bahasa Indonesia.", ["berbicara", "membaca", "tinggal", "suka"]),
        m("Onde o senhor mora? Anda tinggal （　）?", ["di mana", "kapan", "siapa", "mengapa"]),
        m("Quem?", ["siapa", "apa", "kapan", "bagaimana"]),
        m("Quando?", ["kapan", "siapa", "di mana", "apa"]),
        m("Gosto de chá: Saya （　） teh.", ["suka", "tidak", "punya", "pergi"]),
        m("Não entendo: Saya tidak （　）.", ["mengerti", "membaca", "menulis", "tinggal"]),
        m("Ele lê um livro: Dia （　） buku.", ["membaca", "menulis", "berbicara", "pergi"]),
        o("Gosto de chá.", ["Saya", "suka", "teh"]),
        o("Não entendo.", ["Saya", "tidak", "mengerti"])
      ] },
      { id: "id4", t: "A2: marcas de tempo", sub: "sudah, belum, sedang, akan, pernah", g: [
        { t: "Já e ainda não", b: "sudah: já. belum: ainda não.", ex: [["Saya sudah makan.", "Já comi."], ["Saya belum makan.", "Ainda não comi."]] },
        { t: "Agora e depois", b: "sedang: ação em curso. akan: futuro.", ex: [["Saya sedang membaca.", "Estou lendo."], ["Saya akan pergi besok.", "Irei amanhã."]] },
        { t: "Experiência", b: "pernah: já alguma vez.", ex: [["Saya pernah ke Bali.", "Já estive em Bali."]] }
      ], q: [
        m("Já comi: Saya （　） makan.", ["sudah", "belum", "akan", "sedang"]),
        m("Ainda não comi: Saya （　） makan.", ["belum", "sudah", "akan", "pernah"]),
        m("Estou lendo: Saya （　） membaca.", ["sedang", "sudah", "akan", "belum"]),
        m("Irei amanhã: Saya （　） pergi besok.", ["akan", "sudah", "sedang", "pernah"]),
        m("Já estive em Bali: Saya （　） ke Bali.", ["pernah", "akan", "sedang", "bukan"]),
        m("Ontem:", ["kemarin", "besok", "hari ini", "nanti"]),
        o("Já comi.", ["Saya", "sudah", "makan"]),
        o("Irei amanhã.", ["Saya", "akan", "pergi", "besok"], [["besok", "Saya", "akan", "pergi"], ["Saya", "besok", "akan", "pergi"]])
      ] },
      { id: "id5", t: "B1: poder, dever, condição e passiva", sub: "bisa, harus, kalau, di-, yang", g: [
        { t: "Poder, dever e querer", b: "bisa (poder), harus (ter de), mau ou ingin (querer).", ex: [["Saya bisa datang.", "Posso vir."], ["Saya harus pergi.", "Tenho de ir."]] },
        { t: "Condição e conectores", b: "kalau (se), karena (porque), tetapi (mas), jadi (por isso).", ex: [["Kalau hujan, saya tidak pergi.", "Se chover, não vou."]] },
        { t: "Passiva e oração relativa", b: "di- forma a passiva, muito usada. Com eu ou você como agente, não se usa di-: buku itu saya baca (esse livro, eu li). yang liga a oração relativa.", ex: [["Buku itu dibaca oleh Ana.", "Aquele livro é lido por Ana."], ["orang yang tinggal di sini", "a pessoa que mora aqui"]] }
      ], q: [
        m("Posso vir: Saya （　） datang.", ["bisa", "harus", "kalau", "karena"]),
        m("Tenho de ir: Saya （　） pergi.", ["harus", "bisa", "mau", "sudah"]),
        m("Se chover, não vou: （　） hujan, saya tidak pergi.", ["Kalau", "Karena", "Tetapi", "Jadi"]),
        m("Porque:", ["karena", "tetapi", "kalau", "jadi"]),
        m("Aquele livro é lido por Ana: Buku itu （　） oleh Ana.", ["dibaca", "membaca", "baca", "bacaan"]),
        m("A pessoa que mora aqui: orang （　） tinggal di sini", ["yang", "apa", "siapa", "di"]),
        m("Quero ir: Saya （　） pergi.", ["mau", "bukan", "kalau", "yang"]),
        o("Tenho de ir.", ["Saya", "harus", "pergi"]),
        o("Se chover, não vou.", ["Kalau", "hujan", "saya", "tidak", "pergi"], [["saya", "tidak", "pergi", "Kalau", "hujan"]])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Selamat pagi! Nama saya Ana. Siapa nama Anda?", "Bom dia! Meu nome é Ana. Qual é o seu nome?"], ["B", "Nama saya Pedro. Senang bertemu dengan Anda.", "Meu nome é Pedro. Prazer em conhecê-la."], ["A", "Anda berasal dari mana?", "De onde o senhor é?"], ["B", "Saya dari Brasil. Dan Anda?", "Sou do Brasil. E a senhora?"], ["A", "Saya dari Jakarta. Anda bisa berbahasa Indonesia?", "Sou de Jacarta. O senhor fala indonésio?"], ["B", "Ya, sedikit.", "Sim, um pouco."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O exame oficial é o UKBI; a escada aqui usa o Quadro Europeu.", can: "Cumprimentar, apresentar-se, negar e perguntar o básico.", u: ["id1", "id2", "id3"] },
      { id: "A2", t: "CEFR A2", spec: "Marcas de tempo.", can: "Dizer o que já fez, está fazendo e vai fazer.", u: ["id4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade, condição e passiva. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode e deve fazer e entender frases na passiva.", u: ["id5"] }
    ],
    culture: [
      { id: "id-c1", lv: 0, cat: "lingua", t: "Uma língua para unir um arquipélago", b: "O indonésio é uma forma padronizada do malaio, língua de comércio da região havia séculos. Em 1928, o Juramento da Juventude o declarou língua da nação que ainda ia nascer. A maioria dos indonésios o aprende como segunda língua, depois do javanês, do sundanês ou de outra das centenas de línguas do país." },
      { id: "id-c2", lv: 0, cat: "regioes", t: "Indonésio e malaio", b: "Indonésio e malaio da Malásia são mutuamente compreensíveis, com diferenças de vocabulário: o indonésio tem muitos empréstimos do holandês e do javanês. A fala informal de Jacarta, com gue para eu e lu para você, é bem distante do padrão dos livros." },
      { id: "id-c3", lv: 0, cat: "folclore", t: "Wayang, batik e gamelão", b: "No wayang kulit, bonecos de couro projetam sombras numa tela enquanto um só narrador conta episódios do Ramáiana e do Mahabárata, ao som do gamelão. O batik, tecido tingido com cera, tem padrões que identificam região e ocasião." },
      { id: "id-c4", lv: 0, cat: "religiao", t: "O maior país muçulmano e Bali hindu", b: "A Indonésia tem a maior população muçulmana do mundo, e o Estado reconhece seis religiões: islamismo, protestantismo, catolicismo, hinduísmo, budismo e confucionismo. Bali é de maioria hindu e celebra o Nyepi, dia de silêncio em que a ilha inteira para." },
      { id: "id-c5", lv: 0, cat: "historia", t: "De Srivijaya à independência", b: "O reino de Srivijaya, em Sumatra, e depois o de Majapahit, em Java, dominaram o comércio marítimo. Os holandeses controlaram o arquipélago por cerca de três séculos. Sukarno e Hatta proclamaram a independência em 17 de agosto de 1945." }
    ]
  };
})();
