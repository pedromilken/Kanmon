/* Kanmon - pacote de vietnamita (austro-asiática). Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.vi = {
    name: "Vietnamita", native: "Tiếng Việt", tts: "vi-VN", goal: "CEFR B1", gate: "cổng", group: "ea", sub: "austro-asiática", latin: true,
    menu: { alfabeto: "Alfabeto e tons", trilha: "Trilha A1 a B1", escrita: "Escrita" },
    alphaIntro: "O vietnamita usa o alfabeto latino com sinais: uns mudam a vogal (ă, â, ê, ô, ơ, ư), outros marcam o tom. São seis tons no norte, e a mesma sílaba muda de sentido conforme o tom. As palavras não se flexionam: tempo, plural e pessoa se indicam com palavras à parte.",
    alpha: [
      ["tons", "Os seis tons", "A sílaba ma tem seis sentidos, um para cada tom. O sinal fica sobre ou sob a vogal.", [["ma", "tom plano, sem sinal", "fantasma", "ma"], ["má", "tom que sobe", "mãe, no sul; bochecha", "má"], ["mà", "tom que desce", "mas; que", "mà"], ["mả", "tom que desce e volta a subir", "túmulo", "mả"], ["mã", "tom que sobe com quebra na voz", "código", "mã"], ["mạ", "tom baixo e curto, cortado", "muda de arroz", "mạ"]]],
      ["son1", "Letras que enganam", "A pronúncia descrita é a do norte, de Hanói.", [["đ", "d do português", "đi: ir", "đi"], ["d", "z, no norte; i, no sul", "da: pele", "da"], ["x", "s", "xa: longe", "xa"], ["ph", "f", "phở: sopa de macarrão de arroz", "phở"], ["nh", "nh do português", "nhà: casa", "nhà"], ["ng", "nasal único, pode começar a palavra", "ngủ: dormir", "ngủ"], ["ư", "u com os lábios abertos", "tư: quatro, em números compostos", "tư"], ["ơ", "o com os lábios abertos", "mơ: sonhar", "mơ"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["xin chào", "olá"], ["cảm ơn", "obrigado"], ["vâng", "sim"], ["không", "não"], ["nhà", "casa"], ["nước", "água"], ["bánh mì", "pão"], ["bạn bè", "amigos"], ["công việc", "trabalho"], ["trường học", "escola"], ["hôm nay", "hoje"], ["ngày mai", "amanhã"], ["hôm qua", "ontem"], ["đường phố", "rua"], ["tiền", "dinheiro"], ["thời gian", "tempo"], ["trẻ em", "criança"], ["phụ nữ", "mulher"], ["đàn ông", "homem"], ["thành phố", "cidade"], ["sách", "livro"], ["xe hơi", "carro"], ["nhưng", "mas"], ["rất", "muito"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["bữa sáng", "café da manhã"], ["thức ăn", "comida"], ["cửa hàng", "loja"], ["vé", "passagem, ingresso"], ["chuyến đi", "viagem"], ["kỳ nghỉ", "férias"], ["nhà bếp", "cozinha"], ["chợ", "mercado"], ["bên trái", "à esquerda"], ["bên phải", "à direita"], ["gần", "perto"], ["xa", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["sự phát triển", "desenvolvimento"], ["công ty", "empresa"], ["lương", "salário"], ["lời khuyên", "conselho"], ["thành công", "sucesso"], ["thất bại", "fracasso"], ["nỗ lực", "esforço"], ["có lẽ", "talvez"], ["vẫn", "ainda"], ["môi trường", "ambiente"], ["cần thiết", "necessário"], ["khó", "difícil"]] }
    ],
    units: [
      { id: "vi1", t: "Cumprimentos e là", sub: "Saudações, verbo ser com nomes, pronomes de parentesco", g: [
        { t: "Cumprimentos", b: "Xin chào serve a qualquer hora. Para perguntar como vai, usa-se khỏe không?", ex: [["Xin chào! Bạn khỏe không?", "Olá! Você está bem?"], ["Tôi khỏe, cảm ơn.", "Estou bem, obrigado."]] },
        { t: "là liga dois nomes", b: "là faz o papel de ser entre substantivos. Com adjetivo não se usa: Tôi khỏe.", ex: [["Tôi là sinh viên.", "Sou estudante."], ["Đây là sách.", "Isto é um livro."]] },
        { t: "Pronomes de parentesco", b: "tôi é eu neutro. Para você, escolhe-se pela idade e pelo sexo: anh (homem um pouco mais velho), chị (mulher um pouco mais velha), em (mais jovem), bạn (amigo, da mesma idade). Entre conhecidos, anh, chị e em servem também para dizer eu.", ex: [["Tôi tên là Ana.", "Eu me chamo Ana."]] }
      ], q: [
        m("Sou estudante: Tôi （　） sinh viên.", ["là", "có", "ở", "không"]),
        m("Eu me chamo Ana: Tôi （　） là Ana.", ["tên", "là", "khỏe", "bạn"]),
        m("Isto é um livro: （　） là sách.", ["Đây", "Tôi", "Bạn", "Gì"]),
        m("Estou bem: Tôi （　）.", ["khỏe", "là khỏe", "có khỏe", "ở khỏe"]),
        m("Para falar com uma mulher um pouco mais velha, você usa", ["chị", "anh", "em", "tôi"]),
        m("Para falar com alguém mais jovem, você usa", ["em", "chị", "anh", "ông"]),
        o("Sou estudante.", ["Tôi", "là", "sinh viên"]),
        o("Eu me chamo Ana.", ["Tôi", "tên", "là", "Ana"], [["tên", "Tôi", "là", "Ana"]])
      ] },
      { id: "vi2", t: "Negação, posse e classificadores", sub: "không, có, của, ordem das palavras, cái, con, quyển", g: [
        { t: "Negação", b: "không vem antes do verbo ou do adjetivo. Com substantivo, usa-se không phải là.", ex: [["Tôi không biết.", "Não sei."], ["Tôi không phải là giáo viên.", "Não sou professor."]] },
        { t: "Ter, posse e adjetivo", b: "có é ter. của marca o dono. O adjetivo vem depois do substantivo.", ex: [["Tôi có xe hơi.", "Tenho carro."], ["sách của tôi", "meu livro"], ["nhà lớn", "casa grande"]] },
        { t: "Classificadores e lugar", b: "Para contar, entra um classificador: cái (coisas), con (animais), quyển (livros), người (pessoas), chiếc (veículos e peças avulsas). ở indica onde.", ex: [["một quyển sách", "um livro"], ["Tôi ở nhà.", "Estou em casa."]] }
      ], q: [
        m("Não sei: Tôi （　） biết.", ["không", "là", "có", "của"]),
        m("Não sou professor: Tôi （　） giáo viên.", ["không phải là", "không", "có", "của"]),
        m("Tenho carro: Tôi （　） xe hơi.", ["có", "là", "ở", "của"]),
        m("Meu livro: sách （　） tôi", ["của", "là", "có", "ở"]),
        m("Um livro: một （　） sách", ["quyển", "con", "người", "là"]),
        m("Um cachorro: một （　） chó", ["con", "quyển", "cái", "của"]),
        m("Casa grande:", ["nhà lớn", "lớn nhà", "nhà của", "có nhà"]),
        o("Estou em casa.", ["Tôi", "ở", "nhà"]),
        o("Tenho carro.", ["Tôi", "có", "xe hơi"])
      ] },
      { id: "vi3", t: "Perguntas e gostos", sub: "gì, ai, ở đâu, khi nào, tại sao, … không?", g: [
        { t: "Palavras interrogativas", b: "Ficam no lugar da resposta: gì (o quê), ai (quem), ở đâu (onde), khi nào (quando), tại sao (por quê).", ex: [["Bạn sống ở đâu?", "Onde você mora?"], ["Bạn tên là gì?", "Como você se chama?"]] },
        { t: "Pergunta de sim ou não", b: "có … không? em volta do verbo, ou só không no fim.", ex: [["Bạn có nói tiếng Việt không?", "Você fala vietnamita?"]] },
        { t: "Falar, gostar e entender", b: "nói (falar), thích (gostar), hiểu (entender).", ex: [["Tôi nói tiếng Việt.", "Falo vietnamita."], ["Tôi thích trà.", "Gosto de chá."], ["Tôi không hiểu.", "Não entendo."]] }
      ], q: [
        m("Onde você mora? Bạn sống （　）?", ["ở đâu", "khi nào", "tại sao", "là gì"]),
        m("Como você se chama? Bạn tên là （　）?", ["gì", "ai", "đâu", "không"]),
        m("Quem?", ["ai", "gì", "ở đâu", "khi nào"]),
        m("Por quê?", ["tại sao", "khi nào", "ở đâu", "ai"]),
        m("Gosto de chá: Tôi （　） trà.", ["thích", "nói", "hiểu", "sống"]),
        m("Não entendo: Tôi không （　）.", ["hiểu", "thích", "nói", "có"]),
        m("Falo vietnamita: Tôi （　） tiếng Việt.", ["nói", "hiểu", "sống", "là"]),
        o("Gosto de chá.", ["Tôi", "thích", "trà"]),
        o("Não entendo.", ["Tôi", "không", "hiểu"])
      ] },
      { id: "vi4", t: "A2: marcas de tempo", sub: "đã, đang, sẽ, chưa, rồi", g: [
        { t: "Passado e já", b: "đã antes do verbo indica passado; rồi no fim indica já. Na conversa, muitas vezes basta rồi: Tôi ăn rồi (já comi).", ex: [["Tôi đã ăn rồi.", "Já comi."]] },
        { t: "Ainda não", b: "chưa antes do verbo.", ex: [["Tôi chưa ăn.", "Ainda não comi."]] },
        { t: "Agora e depois", b: "đang: ação em curso. sẽ: futuro.", ex: [["Tôi đang đọc sách.", "Estou lendo um livro."], ["Ngày mai tôi sẽ đi.", "Amanhã eu irei."]] }
      ], q: [
        m("Já comi: Tôi （　） ăn rồi.", ["đã", "sẽ", "đang", "chưa"]),
        m("Ainda não comi: Tôi （　） ăn.", ["chưa", "đã", "sẽ", "rồi"]),
        m("Estou lendo um livro: Tôi （　） đọc sách.", ["đang", "đã", "sẽ", "chưa"]),
        m("Amanhã eu irei: Ngày mai tôi （　） đi.", ["sẽ", "đã", "đang", "rồi"]),
        m("Ontem:", ["hôm qua", "hôm nay", "ngày mai", "bây giờ"]),
        m("A palavra que indica já, no fim da frase:", ["rồi", "chưa", "sẽ", "đang"]),
        o("Ainda não comi.", ["Tôi", "chưa", "ăn"]),
        o("Amanhã eu irei.", ["Ngày mai", "tôi", "sẽ", "đi"], [["tôi", "sẽ", "đi", "Ngày mai"]])
      ] },
      { id: "vi5", t: "B1: poder, dever e condição", sub: "có thể, phải, muốn, nên, nếu … thì", g: [
        { t: "Poder e querer", b: "có thể (poder), muốn (querer).", ex: [["Tôi có thể đến.", "Posso vir."], ["Tôi muốn đi.", "Quero ir."]] },
        { t: "Dever", b: "phải (ter de), nên (dever, como conselho). Atenção: không phải + verbo quer dizer não precisar; không phải là quer dizer não é.", ex: [["Tôi phải đi.", "Tenho de ir."], ["Bạn nên nghỉ.", "Você deveria descansar."]] },
        { t: "Condição e conectores", b: "nếu (se) … thì (então); na fala, um dos dois pode cair. vì (porque), nhưng (mas), nên (por isso).", ex: [["Nếu trời mưa thì tôi không đi.", "Se chover, não vou."]] }
      ], q: [
        m("Posso vir: Tôi （　） đến.", ["có thể", "phải", "nếu", "vì"]),
        m("Tenho de ir: Tôi （　） đi.", ["phải", "có thể", "muốn", "thì"]),
        m("Quero ir: Tôi （　） đi.", ["muốn", "phải", "nếu", "vì"]),
        m("Se chover, não vou: （　） trời mưa thì tôi không đi.", ["Nếu", "Vì", "Nhưng", "Rồi"]),
        m("Porque:", ["vì", "nhưng", "nếu", "thì"]),
        m("Mas:", ["nhưng", "vì", "nếu", "rất"]),
        o("Tenho de ir.", ["Tôi", "phải", "đi"]),
        o("Se chover, não vou.", ["Nếu", "trời mưa", "thì", "tôi", "không", "đi"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Xin chào! Tôi tên là Ana. Bạn tên là gì?", "Olá! Eu me chamo Ana. Como você se chama?"], ["B", "Tôi tên là Pedro. Rất vui được gặp bạn.", "Eu me chamo Pedro. Muito prazer em conhecer você."], ["A", "Bạn đến từ đâu?", "De onde você vem?"], ["B", "Tôi đến từ Brazil. Còn bạn?", "Venho do Brasil. E você?"], ["A", "Tôi đến từ Hà Nội. Bạn có nói tiếng Việt không?", "Venho de Hanói. Você fala vietnamita?"], ["B", "Có, một chút.", "Sim, um pouco."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O quadro oficial do Vietnã para estrangeiros tem seis níveis, alinhados ao Quadro Europeu.", can: "Ler os tons, apresentar-se, negar e perguntar o básico.", u: ["vi1", "vi2", "vi3"] },
      { id: "A2", t: "CEFR A2", spec: "Marcas de tempo.", can: "Dizer o que já fez, está fazendo e vai fazer.", u: ["vi4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode, quer e deve fazer.", u: ["vi5"] }
    ],
    culture: [
      { id: "vi-c1", lv: 0, cat: "lingua", t: "Do chữ Nôm ao alfabeto latino", b: "Durante séculos, o vietnamita se escreveu com caracteres chineses e com o chữ Nôm, caracteres adaptados à língua. O alfabeto atual, o chữ Quốc ngữ, foi criado por missionários no século XVII, com participação de portugueses, e se tornou a escrita corrente no início do século XX. Por isso a grafia nh é a mesma do português." },
      { id: "vi-c2", lv: 0, cat: "regioes", t: "Norte, centro e sul", b: "Hanói, Huế e a Cidade de Ho Chi Minh têm pronúncias bem distintas. O norte distingue seis tons; o sul junta dois deles. A letra d soa z no norte e i no sul, e várias palavras do dia a dia mudam." },
      { id: "vi-c3", lv: 0, cat: "folclore", t: "O Tết e os bonecos na água", b: "O Tết, Ano-Novo lunar, é a festa mais importante: a família se reúne, come bánh chưng e visita parentes. No teatro de marionetes aquáticas, os bonecos se movem sobre um tanque, manejados por artistas escondidos atrás de uma cortina." },
      { id: "vi-c4", lv: 0, cat: "religiao", t: "Culto aos antepassados", b: "Quase toda casa tem um altar para os antepassados, qualquer que seja a religião da família. Convivem o budismo, o catolicismo e religiões nascidas no país, como o caodaísmo. Boa parte da população se declara sem religião e ainda assim mantém esses ritos." },
      { id: "vi-c5", lv: 0, cat: "historia", t: "Mil anos de domínio chinês e o século XX", b: "O norte do Vietnã esteve sob domínio chinês por cerca de mil anos, até 938. A França colonizou o país no século XIX. Ho Chi Minh declarou a independência em 2 de setembro de 1945, e o país, dividido em 1954, foi reunificado em 1976, depois do fim da guerra, em 1975." }
    ]
  };
})();
