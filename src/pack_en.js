/* Kanmon - pacote de inglês (indo-europeia, germânica). Escada: CEFR A1 a C1 (exames de Cambridge, IELTS e TOEFL).
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.en = {
    name: "Inglês", native: "English", tts: "en-US", goal: "CEFR C1 (Cambridge, IELTS)", gate: "gate", group: "ie", latin: true,
    menu: { alfabeto: "Alfabeto e pronúncia", trilha: "Trilha A1 a C1", escrita: "Escrita" },
    alphaIntro: "O inglês usa o alfabeto latino, mas a escrita não indica o som com segurança: a mesma letra tem vários sons. A alfabetização aqui treina os sons que não existem em português e as letras mudas mais comuns.",
    alpha: [
      ["son1", "Sons que não existem em português", "O th tem dois sons, ambos com a ponta da língua entre os dentes.", [["th de think", "língua entre os dentes, só com sopro", "think: pensar", "think"], ["th de this", "língua entre os dentes, com voz", "this: este", "this"], ["r", "língua enrolada para trás, sem vibrar", "red: vermelho", "red"], ["h", "sopro leve, como o r de rato na maior parte do Brasil", "house: casa", "house"], ["w", "u breve", "water: água", "water"], ["ng", "nasal no fundo da boca, sem soltar o g", "sing: cantar", "sing"]]],
      ["son2", "Vogais e letras mudas", "Vogal longa e vogal curta mudam a palavra: sheep é ovelha; ship é navio.", [["ee, ea", "i longo", "see: ver", "see"], ["i de sit", "entre i e ê, breve", "sit: sentar", "sit"], ["a de cat", "entre a e é", "cat: gato", "cat"], ["u de cup", "â breve", "cup: xícara", "cup"], ["-ed", "t, d ou id, conforme o som anterior", "worked: trabalhou", "worked"], ["kn-", "o k não soa", "know: saber", "know"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["hello", "olá"], ["thanks", "obrigado"], ["please", "por favor"], ["yes", "sim"], ["no", "não"], ["house", "casa"], ["water", "água"], ["bread", "pão"], ["friend", "amigo"], ["work", "trabalho"], ["school", "escola"], ["today", "hoje"], ["tomorrow", "amanhã"], ["yesterday", "ontem"], ["street", "rua"], ["money", "dinheiro"], ["time", "tempo"], ["child", "criança"], ["woman", "mulher"], ["man", "homem"], ["city", "cidade"], ["book", "livro"], ["car", "carro"], ["but", "mas"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["breakfast", "café da manhã"], ["dinner", "jantar"], ["neighborhood", "bairro"], ["shop", "loja"], ["ticket", "passagem, ingresso"], ["trip", "viagem"], ["holiday", "férias, feriado"], ["kitchen", "cozinha"], ["left", "esquerda"], ["right", "direita"], ["near", "perto"], ["far", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["development", "desenvolvimento"], ["company", "empresa"], ["salary", "salário"], ["tool", "ferramenta"], ["advice", "conselho"], ["success", "sucesso"], ["failure", "fracasso"], ["achieve", "alcançar, conseguir"], ["maybe", "talvez"], ["still", "ainda"], ["besides", "além disso"], ["actually", "na verdade"]] },
      { id: "voc-B2", t: "Vocabulário B2", word: true, lv: 3, c: [["challenge", "desafio"], ["deadline", "prazo"], ["field", "área, campo"], ["sustainable", "sustentável"], ["seize", "aproveitar, agarrar"], ["highlight", "destacar"], ["raise", "levantar (uma questão)"], ["reject", "rejeitar"], ["requirement", "requisito"], ["nevertheless", "não obstante"], ["barely", "mal, quase não"], ["often", "com frequência"]] },
      { id: "voc-C1", t: "Vocabulário C1", word: true, lv: 4, c: [["nuance", "nuance"], ["outcome", "resultado, desfecho"], ["surge", "aumento súbito"], ["endeavor", "empenho, empreendimento"], ["circumvent", "contornar"], ["undermine", "minar, enfraquecer"], ["pressing", "premente"], ["trivial", "trivial"], ["erstwhile", "de outrora"], ["in the wake of", "na esteira de"], ["on behalf of", "em nome de"], ["hence", "portanto"]] }
    ],
    units: [
      { id: "en1", t: "Cumprimentos e to be", sub: "Saudações, verbo to be, a, an e the, plural", g: [
        { t: "Cumprimentos e apresentação", b: "Hello e Hi a qualquer hora; Good morning, Good afternoon e Good evening seguem a hora do dia.", ex: [["Hello! How are you?", "Olá! Como você está?"], ["My name is Ana.", "Meu nome é Ana."]] },
        { t: "Verbo to be", b: "I am, you are, he ou she ou it is, we are, they are. O sujeito é obrigatório; para chuva e horas, usa-se it.", ex: [["I am a student.", "Sou estudante."], ["It is raining.", "Está chovendo."]] },
        { t: "Artigos e plural", b: "a antes de som de consoante; an antes de som de vogal; the é o artigo definido. O plural leva -s na maioria dos casos; palavras terminadas em -s, -sh, -ch e -x levam -es (box, boxes; watch, watches), as terminadas em consoante + y trocam o y por -ies (city, cities) e as terminadas em -o podem levar -es (tomato, tomatoes; potato, potatoes) ou -s (photo, photos; piano, pianos).", ex: [["a book, an apple", "um livro, uma maçã"], ["two books", "dois livros"]] }
      ], q: [
        m("Eu sou estudante: I （　） a student.", ["am", "is", "are", "be"]),
        m("Ela é brasileira: She （　） Brazilian.", ["is", "are", "am", "be"]),
        m("Uma maçã: （　） apple", ["an", "a", "any", "some"]),
        m("Dois livros: two （　）", ["books", "book", "bookes", "book's"]),
        m("Está chovendo: （　） is raining.", ["It", "He", "There", "This"]),
        m("Nós somos amigos: We （　） friends.", ["are", "is", "am", "be"]),
        m("Qual é o seu nome? What （　） your name?", ["is", "are", "am", "do"]),
        o("Meu nome é Ana.", ["My", "name", "is", "Ana"]),
        o("Ela é professora.", ["She", "is", "a", "teacher"])
      ] },
      { id: "en2", t: "Presente simples", sub: "Terceira pessoa com -s, do e does, have, there is", g: [
        { t: "Present simple", b: "Hábitos e fatos. Na terceira pessoa do singular, o verbo recebe -s (ou -es depois de -s, -sh, -ch, -x e -o: go, goes; watch, watches) e as terminadas em consoante + y trocam o y por -ies (study, studies); have vira has e do vira does.", ex: [["I work here.", "Trabalho aqui."], ["She works here.", "Ela trabalha aqui."]] },
        { t: "do e does", b: "Perguntas e negativas usam do ou does, e o verbo principal volta à forma base.", ex: [["Do you live here?", "Você mora aqui?"], ["He doesn't speak Portuguese.", "Ele não fala português."]] },
        { t: "have, there is e frequência", b: "have, has. there is (singular), there are (plural). always, usually, often, sometimes e never vêm antes do verbo principal, mas depois de to be (He is always late); sometimes, usually e often também podem abrir a frase (Sometimes I drink coffee).", ex: [["There are two books.", "Há dois livros."], ["I always drink coffee.", "Sempre tomo café."]] }
      ], q: [
        m("Ela trabalha aqui: She （　） here.", ["works", "work", "working", "is work"]),
        m("Você mora aqui? （　） you live here?", ["Do", "Does", "Are", "Is"]),
        m("Ele não fala português: He （　） speak Portuguese.", ["doesn't", "don't", "isn't", "not"]),
        m("Há dois livros: There （　） two books.", ["are", "is", "have", "has"]),
        m("Ela tem um carro: She （　） a car.", ["has", "have", "is", "haves"]),
        m("Sempre tomo café: I （　） drink coffee.", ["always", "all", "ever", "every"]),
        o("Ele não fala português.", ["He", "doesn't", "speak", "Portuguese"]),
        o("Você mora aqui?", ["Do", "you", "live", "here"])
      ] },
      { id: "en3", t: "Agora, capacidade e perguntas", sub: "Present continuous, can, perguntas com wh-, possessivos", g: [
        { t: "Present continuous e can", b: "am, is ou are + verbo com -ing: ação em curso. can + verbo base: saber, poder.", ex: [["I am studying now.", "Estou estudando agora."], ["She can swim.", "Ela sabe nadar."]] },
        { t: "Perguntas com wh-", b: "what (o quê), where (onde), when (quando), who (quem), why (por quê), how (como).", ex: [["Where do you live?", "Onde você mora?"], ["What are you doing?", "O que você está fazendo?"]] },
        { t: "Posse", b: "my, your, his, her, its, our, their. Com nomes: 's.", ex: [["Ana's book", "o livro da Ana"], ["his car, her car", "o carro dele, o carro dela"]] }
      ], q: [
        m("Estou estudando agora: I （　） studying now.", ["am", "is", "do", "are"]),
        m("Ela sabe nadar: She （　） swim.", ["can", "cans", "can to", "is can"]),
        m("Onde você mora? （　） do you live?", ["Where", "When", "Who", "What"]),
        m("O livro da Ana: （　） book", ["Ana's", "Ana", "Anas", "of Ana"]),
        m("O carro dele: （　） car", ["his", "her", "he", "him"]),
        m("O que você está fazendo? What are you （　）?", ["doing", "do", "does", "to do"]),
        o("Estou estudando agora.", ["I", "am", "studying", "now"], [["now", "I", "am", "studying"]]),
        o("Onde você mora?", ["Where", "do", "you", "live"])
      ] },
      { id: "en4", t: "A2: passado, futuro e comparação", sub: "Past simple, going to e will, comparativos, much e many", g: [
        { t: "Past simple", b: "Regulares recebem -ed. Irregulares: went, had, saw, did. Perguntas e negativas usam did.", ex: [["Yesterday I went to the cinema.", "Ontem fui ao cinema."], ["I didn't work yesterday.", "Não trabalhei ontem."]] },
        { t: "going to e will", b: "going to: plano já feito. will: decisão do momento e previsão.", ex: [["I'm going to travel tomorrow.", "Vou viajar amanhã."]] },
        { t: "Comparação e quantidade", b: "bigger than, more interesting than, better; the best. many com contáveis; much com incontáveis.", ex: [["This house is bigger than mine.", "Esta casa é maior que a minha."], ["How many books?", "Quantos livros?"]] }
      ], q: [
        m("Ontem fui ao cinema: Yesterday I （　） to the cinema.", ["went", "go", "gone", "goed"]),
        m("Você viu o filme? （　） you see the film?", ["Did", "Do", "Were", "Was"]),
        m("Não trabalhei ontem: I （　） work yesterday.", ["didn't", "don't", "wasn't", "not"]),
        m("Vou viajar amanhã: I'm （　） travel tomorrow.", ["going to", "will", "go to", "going"]),
        m("Maior que: （　） than", ["bigger", "more big", "biggest", "big"]),
        m("Quantos livros? How （　） books?", ["many", "much", "more", "any"]),
        m("O melhor: the （　）", ["best", "better", "goodest", "most good"]),
        o("Não trabalhei ontem.", ["I", "didn't", "work", "yesterday"], [["yesterday", "I", "didn't", "work"]]),
        o("Vou viajar amanhã.", ["I'm", "going to", "travel", "tomorrow"], [["tomorrow", "I'm", "going to", "travel"]])
      ] },
      { id: "en5", t: "B1: experiência, condição e conselho", sub: "Present perfect, condicionais, modais, phrasal verbs", g: [
        { t: "Present perfect", b: "have ou has + particípio: experiência e ação que começou no passado e continua. for indica duração; since, o início.", ex: [["I have lived here for five years.", "Moro aqui há cinco anos."], ["Have you ever been to London?", "Você já esteve em Londres?"]] },
        { t: "Condicionais", b: "Real: if + presente, will. Hipotética: if + passado, would.", ex: [["If it rains, I will stay home.", "Se chover, fico em casa."], ["If I had time, I would travel.", "Se eu tivesse tempo, viajaria."]] },
        { t: "Modais e phrasal verbs", b: "should (conselho), must e have to (obrigação), might (possibilidade). give up: desistir. look for: procurar. find out: descobrir.", ex: [["You should rest.", "Você deveria descansar."], ["Don't give up.", "Não desista."]] }
      ], q: [
        m("Moro aqui há cinco anos: I （　） here for five years.", ["have lived", "am living", "live", "has lived"]),
        m("Você já esteve em Londres? Have you （　） been to London?", ["ever", "never", "since", "for"]),
        m("Se chover, fico em casa: If it rains, I （　） stay home.", ["will", "would", "did", "am"]),
        m("Se eu tivesse tempo, viajaria: If I （　） time, I would travel.", ["had", "have", "would have", "has"]),
        m("Você deveria descansar: You （　） rest.", ["should", "shall", "would", "ought"]),
        m("Desistir:", ["give up", "get up", "look for", "find out"]),
        m("Procurar:", ["look for", "look at", "give up", "find out"]),
        o("Moro aqui há cinco anos.", ["I", "have", "lived", "here", "for", "five", "years"]),
        o("Se eu tivesse tempo, viajaria.", ["If", "I", "had", "time", "I", "would", "travel"], [["I", "would", "travel", "If", "I", "had", "time"]])
      ] },
      { id: "en6", t: "B2: passiva, relato e relativas", sub: "Passive, reported speech, third conditional, conectores", g: [
        { t: "Voz passiva", b: "be + particípio: is made, was built, has been done.", ex: [["The house was built in 1900.", "A casa foi construída em 1900."]] },
        { t: "Reported speech e third conditional", b: "Ao relatar com verbo no passado (said), o verbo costuma recuar no tempo. Hipótese no passado: if + had + particípio, would have + particípio.", ex: [["He said he was tired.", "Ele disse que estava cansado."], ["If I had studied, I would have passed.", "Se eu tivesse estudado, teria passado."]] },
        { t: "Relativas e conectores", b: "who (pessoas), which (coisas), whose (cujo). although (embora), despite (apesar de), however (no entanto), therefore (portanto).", ex: [["the woman whose car was stolen", "a mulher cujo carro foi roubado"], ["Although it was raining, we went out.", "Embora estivesse chovendo, saímos."]] }
      ], q: [
        m("A casa foi construída em 1900: The house （　） built in 1900.", ["was", "is", "has", "were"]),
        m("Ele disse que estava cansado: He said he （　） tired.", ["was", "be", "been", "being"]),
        m("Se eu tivesse estudado, teria passado: If I had studied, I （　） passed.", ["would have", "will have", "would", "had"]),
        m("A mulher cujo carro foi roubado: the woman （　） car was stolen", ["whose", "who", "which", "that"]),
        m("Embora estivesse chovendo: （　） it was raining", ["Although", "However", "Despite", "Therefore"]),
        m("Apesar da chuva: （　） the rain", ["Despite", "Although", "However", "Because"]),
        m("Portanto:", ["therefore", "however", "although", "despite"]),
        o("A casa foi construída em 1900.", ["The house", "was", "built", "in 1900"]),
        o("Ele disse que estava cansado.", ["He", "said", "he", "was", "tired"])
      ] },
      { id: "en7", t: "C1: ênfase e expressões", sub: "Inversão, frases clivadas, expressões idiomáticas", g: [
        { t: "Inversão", b: "Com never ou not only no início da oração, e em condicionais formais sem if, o auxiliar vem antes do sujeito.", ex: [["Never have I seen such a thing.", "Nunca vi tal coisa."], ["Had I known, I would have come.", "Se eu tivesse sabido, teria vindo."]] },
        { t: "Frases clivadas", b: "what … is e it was … who destacam uma parte da frase.", ex: [["What I need is time.", "O que eu preciso é de tempo."], ["It was Ana who called.", "Foi a Ana que ligou."]] },
        { t: "Expressões idiomáticas", b: "a piece of cake: muito fácil. once in a blue moon: muito raramente. under the weather: indisposto. break the ice: quebrar o gelo.", ex: [["The test was a piece of cake.", "A prova foi muito fácil."]] }
      ], q: [
        m("Nunca vi tal coisa: Never （　） I seen such a thing.", ["have", "am", "do", "was"]),
        m("Se eu tivesse sabido (formal): （　） I known", ["Had", "Have", "If", "Did"]),
        m("A piece of cake significa", ["muito fácil", "um pedaço pequeno", "uma sobremesa", "um problema"]),
        m("Once in a blue moon significa", ["muito raramente", "à noite", "uma vez por mês", "com tristeza"]),
        m("Under the weather significa", ["indisposto", "debaixo de chuva", "mal informado", "com frio"]),
        m("O que eu preciso é de tempo: （　） I need is time.", ["What", "That", "Which", "It"]),
        m("Foi a Ana que ligou: It was Ana （　） called.", ["who", "what", "whose", "which"]),
        o("Nunca vi tal coisa (com inversão, formal).", ["Never", "have", "I", "seen", "such a thing"]),
        o("O que eu preciso é de tempo.", ["What", "I", "need", "is", "time"], [["time", "is", "What", "I", "need"]])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Hi! My name is Ana. What's your name?", "Oi! Meu nome é Ana. Qual é o seu nome?"], ["B", "I'm Pedro. Nice to meet you.", "Sou o Pedro. Prazer em conhecê-la."], ["A", "Where are you from?", "De onde você é?"], ["B", "I'm from Brazil. And you?", "Sou do Brasil. E você?"], ["A", "I'm from Australia. What do you do?", "Sou da Austrália. O que você faz?"], ["B", "I'm a student. I study computer science.", "Sou estudante. Estudo ciência da computação."]] },
      { t: "No café", l: [["A", "Hello, what can I get you?", "Olá, o que vai querer?"], ["B", "A coffee and a sandwich, please.", "Um café e um sanduíche, por favor."], ["A", "For here or to go?", "Para comer aqui ou para levar?"], ["B", "For here. How much is it?", "Para comer aqui. Quanto é?"], ["A", "That's eight dollars.", "São oito dólares."], ["B", "Here you are. Thank you!", "Aqui está. Obrigado!"]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "Nível inicial do Quadro Europeu.", can: "Apresentar-se, falar da rotina e do que está fazendo, perguntar e responder o básico.", u: ["en1", "en2", "en3"] },
      { id: "A2", t: "CEFR A2", spec: "Cambridge A2 Key.", can: "Contar o que aconteceu, falar de planos e comparar.", u: ["en4"] },
      { id: "B1", t: "CEFR B1", spec: "Cambridge B1 Preliminary.", can: "Falar de experiências, de condições e dar conselhos.", u: ["en5"] },
      { id: "B2", t: "CEFR B2", spec: "Cambridge B2 First; faixa pedida por muitas universidades.", can: "Relatar falas, usar a passiva e ligar ideias em textos.", u: ["en6"] },
      { id: "C1", t: "CEFR C1", spec: "Cambridge C1 Advanced.", can: "Dar ênfase com recursos formais e entender expressões idiomáticas.", u: ["en7"] }
    ],
    culture: [
      { id: "en-c1", lv: 0, cat: "lingua", t: "Uma língua global", b: "O inglês tem mais falantes como segunda língua do que como língua materna, e serve de língua comum na ciência, na aviação e na internet. É uma língua germânica que recebeu grande parte do vocabulário do francês e do latim, o que explica pares como freedom e liberty." },
      { id: "en-c2", lv: 0, cat: "lingua", t: "Polidez e falsos amigos", b: "Pedidos diretos soam rudes: usa-se please, could you e would you mind. Falsos amigos para o brasileiro: actually é na verdade, pretend é fingir, push é empurrar, parents são os pais e college é faculdade." },
      { id: "en-c3", lv: 0, cat: "regioes", t: "Britânico, americano e os outros", b: "As diferenças aparecem na grafia (colour e color), no vocabulário (lift e elevator, flat e apartment) e na pronúncia do r. Austrália, Irlanda, Índia, Nigéria e África do Sul têm variedades próprias, todas legítimas." },
      { id: "en-c4", lv: 0, cat: "folclore", t: "Lendas e festas", b: "O rei Arthur e Robin Hood são as lendas inglesas mais conhecidas. O Halloween vem da festa celta de Samhain. Nos Estados Unidos, o Thanksgiving, na quarta quinta-feira de novembro, reúne as famílias; no Reino Unido, em 5 de novembro, a Noite de Guy Fawkes tem fogueiras e fogos." },
      { id: "en-c5", lv: 0, cat: "religiao", t: "A Reforma inglesa e a Bíblia do rei Jaime", b: "Em 1534, Henrique VIII rompeu com Roma e se declarou chefe da Igreja na Inglaterra, origem da Igreja Anglicana. A Bíblia do rei Jaime, de 1611, deixou no inglês expressões usadas até hoje, como the salt of the earth." },
      { id: "en-c6", lv: 0, cat: "historia", t: "De 1066 ao mundo", b: "Os anglo-saxões levaram a língua à Grã-Bretanha a partir do século V. A conquista normanda de 1066 trouxe o francês para a corte e a justiça. Shakespeare escreveu por volta de 1600. O Império Britânico e a independência dos Estados Unidos, em 1776, espalharam o inglês pelo mundo." }
    ]
  };
})();
