/* Kanmon - pacote de marati (indo-europeia, indo-árica). Usa o devanágari definido em pack_hi.js, mais a letra ळ.
   Escada: CEFR A1 a B1 nesta primeira versão. Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.mr = {
    name: "Marati", native: "मराठी", tts: "mr-IN", goal: "CEFR B1", gate: "दार", group: "ie", sub: "indo-árica", re: "[\\u0900-\\u097F]",
    menu: { alfabeto: "Devanágari", trilha: "Trilha A1 a B1", escrita: "Escrita: devanágari" },
    alphaIntro: "O marati usa o mesmo devanágari do hindi, com a letra ळ a mais, um l feito com a língua voltada para trás. Quem já leu o devanágari no hindi reaproveita tudo aqui; a pronúncia de algumas letras muda um pouco.",
    decks: [
      { id: "deva", t: "Devanágari", c: DEVANAGARI.concat([["ळ", "ḷa", "consoante retroflexa: l com a língua para trás"]]) },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["नमस्कार", "olá", "namaskar"], ["धन्यवाद", "obrigado", "dhanyavad"], ["हो", "sim", "ho"], ["नाही", "não", "nahi"], ["घर", "casa", "ghar"], ["पाणी", "água", "pani"], ["भाकरी", "pão", "bhakri"], ["मित्र", "amigo", "mitra"], ["काम", "trabalho", "kam"], ["शाळा", "escola", "shala"], ["आज", "hoje", "aj"], ["उद्या", "amanhã", "udya"], ["काल", "ontem", "kal"], ["रस्ता", "rua", "rasta"], ["पैसा", "dinheiro", "paisa"], ["वेळ", "tempo", "vel"], ["मूल", "criança", "mul"], ["स्त्री", "mulher", "stri"], ["पुरुष", "homem", "purush"], ["शहर", "cidade", "shahar"], ["पुस्तक", "livro", "pustak"], ["गाडी", "carro", "gadi"], ["पण", "mas", "pan"], ["खूप", "muito", "khup"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["नाश्ता", "café da manhã", "nashta"], ["जेवण", "refeição", "jevan"], ["दुकान", "loja", "dukan"], ["तिकीट", "passagem", "tikit"], ["प्रवास", "viagem", "pravas"], ["सुट्टी", "folga, férias", "sutti"], ["स्वयंपाकघर", "cozinha", "svayampakghar"], ["बाजार", "mercado", "bajar"], ["डावीकडे", "à esquerda", "davikade"], ["उजवीकडे", "à direita", "ujvikade"], ["जवळ", "perto", "javal"], ["लांब", "longe; comprido", "lamb"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["विकास", "desenvolvimento", "vikas"], ["कंपनी", "empresa", "kampani"], ["पगार", "salário", "pagar"], ["सल्ला", "conselho", "salla"], ["यश", "sucesso", "yash"], ["अपयश", "fracasso", "apayash"], ["प्रयत्न", "tentativa, esforço", "prayatna"], ["कदाचित", "talvez", "kadachit"], ["अजून", "ainda", "ajun"], ["वातावरण", "ambiente", "vatavaran"], ["आवश्यक", "necessário", "avashyak"], ["कठीण", "difícil", "kathin"]] }
    ],
    units: [
      { id: "mr1", t: "Cumprimentos e असणे", sub: "Saudações, verbo ser, três gêneros", g: [
        { t: "Cumprimentos e apresentação", b: "नमस्कार vale para chegar e para sair.", ex: [["नमस्कार! तुम्ही कसे आहात?", "Olá! Como vai o senhor?", "Namaskar! Tumhi kase ahat?"], ["माझे नाव अना आहे.", "Meu nome é Ana.", "Majhe nav Ana ahe."]] },
        { t: "Verbo असणे", b: "मी आहे, तू आहेस, तो आहे, आम्ही आहोत, तुम्ही आहात, ते आहेत. O verbo fica no fim.", ex: [["मी विद्यार्थी आहे.", "Sou estudante.", "Mi vidyarthi ahe."], ["तुम्ही डॉक्टर आहात.", "O senhor é médico.", "Tumhi doktar ahat."]] },
        { t: "Três gêneros", b: "Masculino, feminino e neutro, com um pronome para cada: तो, ती, ते.", ex: [["तो मुलगा, ती मुलगी, ते मूल", "aquele menino, aquela menina, aquela criança", "to mulga, ti mulgi, te mul"]] }
      ], q: [
        m("Eu sou estudante: मी विद्यार्थी （　）.", ["आहे", "आहेस", "आहात", "आहेत"]),
        m("O senhor é médico: तुम्ही डॉक्टर （　）.", ["आहात", "आहे", "आहेस", "आहोत"]),
        m("Meu nome é Ana: （　） नाव अना आहे.", ["माझे", "मी", "मला", "माझा"]),
        m("Nós somos: आम्ही （　）.", ["आहोत", "आहात", "आहे", "आहेत"]),
        m("Aquela menina: （　） मुलगी", ["ती", "तो", "ते", "त्या"]),
        m("O marati tem", ["três gêneros", "dois gêneros", "nenhum gênero", "quatro gêneros"]),
        o("Sou estudante.", ["मी", "विद्यार्थी", "आहे"]),
        o("Meu nome é Ana.", ["माझे", "नाव", "अना", "आहे"])
      ] },
      { id: "mr2", t: "Lugar e posse", sub: "Posposições presas à palavra, चा, ची, चे", g: [
        { t: "Posposições presas", b: "A posposição se escreve junto da palavra: -त (em), -वर (sobre), -ला (a, para). Antes dela, a palavra pode mudar de forma: घर, घरात; टेबल, टेबलावर.", ex: [["पुस्तक टेबलावर आहे.", "O livro está sobre a mesa.", "Pustak tebalavar ahe."], ["मी घरात आहे.", "Estou em casa.", "Mi gharat ahe."]] },
        { t: "Posse com चा, ची, चे", b: "Concorda com a coisa possuída: चा (masculino), ची (feminino), चे (neutro). Se o possuído está no plural, a forma muda conforme o gênero (चे no masculino, ची no neutro, च्या no feminino); se leva posposição, usa-se च्या (por exemplo, रामाच्या घरात).", ex: [["रामाचा भाऊ", "o irmão de Ram", "Ramacha bhau"], ["रामाची बहीण", "a irmã de Ram", "Ramachi bahin"], ["रामाचे घर", "a casa de Ram", "Ramache ghar"]] },
        { t: "Plural", b: "मुलगा, मुलगे (meninos); मुलगी, मुली (meninas).", ex: [["दोन मुली", "duas meninas", "don muli"]] }
      ], q: [
        m("Em casa: （　）", ["घरात", "घरावर", "घरचा", "घरला"]),
        m("Sobre a mesa: （　）", ["टेबलावर", "टेबलात", "टेबलचा", "टेबलला"]),
        m("O irmão de Ram (भाऊ é masculino): （　） भाऊ", ["रामाचा", "रामाची", "रामाचे", "रामला"]),
        m("A irmã de Ram: （　） बहीण", ["रामाची", "रामाचा", "रामाचे", "रामला"]),
        m("A casa de Ram (घर é neutro): （　） घर", ["रामाचे", "रामाचा", "रामाची", "रामला"]),
        m("Meninas:", ["मुली", "मुलगी", "मुलगे", "मुलगा"]),
        o("O livro está sobre a mesa.", ["पुस्तक", "टेबलावर", "आहे"]),
        o("Estou em casa.", ["मी", "घरात", "आहे"])
      ] },
      { id: "mr3", t: "Presente e perguntas", sub: "-तो e -ते, नाही, palavras interrogativas, gostar", g: [
        { t: "Presente", b: "मी बोलतो (homem), मी बोलते (mulher); तुम्ही बोलता.", ex: [["मी मराठी बोलतो.", "Falo marati (homem).", "Mi Marathi bolto."], ["मी मराठी बोलते.", "Falo marati (mulher).", "Mi Marathi bolte."]] },
        { t: "Perguntas e negação", b: "कोण (quem), काय (o quê), कुठे (onde), केव्हा (quando), का (por quê). Na negação, o verbo fica em -त e vem नाही (ex.: मी जात नाही); com आहे, a negação é só नाही (मी विद्यार्थी नाही).", ex: [["तुम्ही कुठे राहता?", "Onde o senhor mora?", "Tumhi kuthe rahta?"], ["मला समजत नाही.", "Não entendo.", "Mala samjat nahi."]] },
        { t: "Gostar", b: "Quem gosta vai na forma मला; o verbo concorda com a coisa.", ex: [["मला चहा आवडतो.", "Gosto de chá.", "Mala chaha avadto."]] }
      ], q: [
        m("Falo marati (homem): मी मराठी （　）.", ["बोलतो", "बोलते", "बोलता", "बोलतात"]),
        m("Falo marati (mulher): मी मराठी （　）.", ["बोलते", "बोलतो", "बोलता", "बोलतात"]),
        m("Onde o senhor mora? तुम्ही （　） राहता?", ["कुठे", "केव्हा", "कोण", "काय"]),
        m("Não entendo: मला समजत （　）.", ["नाही", "नको", "नाहीत", "नये"]),
        m("Gosto de chá: （　） चहा आवडतो.", ["मला", "मी", "माझा", "माझे"]),
        m("Quem?", ["कोण", "काय", "कुठे", "केव्हा"]),
        o("Falo marati.", ["मी", "मराठी", "बोलतो"]),
        o("Onde o senhor mora?", ["तुम्ही", "कुठे", "राहता"])
      ] },
      { id: "mr4", t: "A2: agora, passado e futuro", sub: "Contínuo, passado com concordância e futuro", g: [
        { t: "Ação em curso", b: "Verbo em -त + आहे.", ex: [["मी वाचत आहे.", "Estou lendo.", "Mi vachat ahe."]] },
        { t: "Passado", b: "Com verbo intransitivo, concorda com o sujeito: मी गेलो (homem), मी गेले (mulher). Com transitivo, o sujeito em 3ª pessoa leva ने (त्याने पुस्तक वाचले; com मी, तू, आम्ही, तुम्ही não se usa ने) e o verbo concorda com o objeto; se o objeto leva -ला, o verbo fica no neutro singular.", ex: [["मी पुस्तक वाचले.", "Li o livro.", "Mi pustak vachle."]] },
        { t: "Futuro", b: "मी जाईन, तो जाईल.", ex: [["मी उद्या जाईन.", "Irei amanhã.", "Mi udya jain."]] }
      ], q: [
        m("Estou lendo: मी वाचत （　）.", ["आहे", "आहात", "होते", "जाईन"]),
        m("Fui (homem): मी （　）.", ["गेलो", "गेले", "जाईन", "जातो"]),
        m("Fui (mulher): मी （　）.", ["गेले", "गेलो", "जाईन", "जाते"]),
        m("Li o livro: मी पुस्तक （　）.", ["वाचले", "वाचतो", "वाचीन", "वाचत"]),
        m("Irei amanhã: मी उद्या （　）.", ["जाईन", "जाईल", "गेलो", "जातो"]),
        m("Ele irá: तो （　）.", ["जाईल", "जाईन", "गेला", "जातो"]),
        o("Irei amanhã.", ["मी", "उद्या", "जाईन"], [["उद्या", "मी", "जाईन"]]),
        o("Li o livro.", ["मी", "पुस्तक", "वाचले"])
      ] },
      { id: "mr5", t: "B1: poder, dever e condição", sub: "शकणे, हवे, लागणे, जर … तर", g: [
        { t: "Poder", b: "Verbo em -ऊ + शकणे.", ex: [["मी येऊ शकतो.", "Posso vir.", "Mi yeu shakto."]] },
        { t: "Dever e precisar", b: "हवे: deveria, quero. लागणे: ser obrigado a.", ex: [["मला जायला हवे.", "Eu deveria ir.", "Mala jayla have."], ["मला जावे लागेल.", "Terei de ir.", "Mala jave lagel."]] },
        { t: "Condição e conectores", b: "जर (se) … तर (então). पण (mas), कारण (porque).", ex: [["जर पाऊस पडला, तर मी येणार नाही.", "Se chover, não virei.", "Jar paus padla, tar mi yenar nahi."]] }
      ], q: [
        m("Posso vir (homem): मी येऊ （　）.", ["शकतो", "शकते", "हवे", "लागेल"]),
        m("Eu deveria ir: मला जायला （　）.", ["हवे", "शकतो", "आहे", "गेले"]),
        m("Terei de ir: मला जावे （　）.", ["लागेल", "शकतो", "हवे", "आहे"]),
        m("Se chover, não virei: （　） पाऊस पडला, तर मी येणार नाही.", ["जर", "कारण", "पण", "आणि"]),
        m("Mas:", ["पण", "कारण", "जर", "आणि"]),
        m("Porque:", ["कारण", "पण", "जर", "तर"]),
        o("Posso vir.", ["मी", "येऊ", "शकतो"]),
        o("Eu deveria ir.", ["मला", "जायला", "हवे"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "नमस्कार! माझे नाव अना आहे. तुमचे नाव काय आहे?", "Olá! Meu nome é Ana. Qual é o seu nome?", "Namaskar! Majhe nav Ana ahe. Tumche nav kay ahe?"], ["B", "माझे नाव पेद्रो आहे.", "Meu nome é Pedro.", "Majhe nav Pedro ahe."], ["A", "तुम्ही कुठून आला आहात?", "De onde o senhor veio?", "Tumhi kuthun ala ahat?"], ["B", "मी ब्राझीलहून आलो आहे. आणि तुम्ही?", "Vim do Brasil. E a senhora?", "Mi Brazilhun alo ahe. Ani tumhi?"], ["A", "मी पुण्याची आहे. तुम्ही मराठी बोलता का?", "Sou de Pune. O senhor fala marati?", "Mi Punyachi ahe. Tumhi Marathi bolta ka?"], ["B", "हो, थोडी थोडी.", "Sim, um pouco.", "Ho, thodi thodi."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O marati não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler o devanágari, apresentar-se, dizer onde está e do que gosta.", u: ["mr1", "mr2", "mr3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado, futuro e ação em curso.", can: "Contar o que fez e o que vai fazer.", u: ["mr4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode e precisa fazer.", u: ["mr5"] }
    ],
    culture: [
      { id: "mr-c1", lv: 0, cat: "lingua", t: "A língua de Maharashtra", b: "O marati é a língua oficial do estado de Maharashtra, onde ficam Mumbai e Pune, e uma das mais faladas da Índia. Hoje se escreve em devanágari; até meados do século XX, usava-se também a escrita cursiva modi em documentos." },
      { id: "mr-c2", lv: 0, cat: "regioes", t: "Do litoral ao interior", b: "O padrão escrito vem da região de Pune. No interior, o falar varhadi tem traços próprios, e no litoral o concani, falado em Goa e arredores, é parente próximo. Goa foi território português até 1961, e por isso o concani guarda palavras do português." },
      { id: "mr-c3", lv: 0, cat: "folclore", t: "Ganesh e o lavani", b: "O festival de Ganesh, em agosto ou setembro, leva imagens do deus de cabeça de elefante em cortejo até o mar ou o rio. O lavani junta canto e dança em ritmo rápido, e o Gudi Padwa marca o Ano-Novo marati." },
      { id: "mr-c4", lv: 0, cat: "religiao", t: "Os poetas santos", b: "Entre os séculos XIII e XVII, poetas como Dnyaneshwar e Tukaram escreveram versos de devoção em marati, e não em sânscrito, para que todos entendessem. Todos os anos, peregrinos caminham até Pandharpur cantando esses versos." },
      { id: "mr-c5", lv: 0, cat: "historia", t: "Shivaji e o estado linguístico", b: "Shivaji foi coroado em 1674 e fundou o reino marata, que no século XVIII dominou boa parte da Índia. O estado de Maharashtra foi criado em 1º de maio de 1960, reunindo as áreas de língua marati." }
    ]
  };
})();
