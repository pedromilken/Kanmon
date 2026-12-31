/* Kanmon - pacote de francês (indo-europeia, românica). Escada: CEFR A1 a C1 (exames DELF e DALF).
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.fr = {
    name: "Francês", native: "Français", tts: "fr-FR", goal: "CEFR C1 (DALF)", gate: "porte", group: "ie", latin: true,
    menu: { alfabeto: "Alfabeto e pronúncia", trilha: "Trilha A1 a C1", escrita: "Escrita" },
    alphaIntro: "O francês usa o alfabeto latino, mas a escrita guarda muitas letras que não se pronunciam. A alfabetização aqui treina a relação entre letra e som: as vogais u, ou e eu, as nasais, o r e as consoantes finais mudas.",
    alpha: [
      ["son1", "Vogais e nasais", "As vogais nasais se escrevem com n ou m depois da vogal; o n não soa.", [["u", "i com os lábios de u", "tu: você", "tu"], ["ou", "u", "vous: vocês, o senhor", "vous"], ["eu", "ê com os lábios arredondados", "deux: dois", "deux"], ["an, en", "ã, de boca bem aberta", "enfant: criança", "enfant"], ["on", "õ", "bonjour: bom dia", "bonjour"], ["in, ain", "é nasal", "pain: pão", "pain"]]],
      ["son2", "Consoantes e letras mudas", "A consoante final quase nunca soa, mas reaparece quando a palavra seguinte começa por vogal: é a liaison.", [["r", "r feito na garganta", "rue: rua", "rue"], ["ch", "x de xícara", "chat: gato", "chat"], ["j", "j de janela", "jour: dia", "jour"], ["gn", "nh", "montagne: montanha", "montagne"], ["oi", "uá", "moi: eu, mim", "moi"], ["consoante final", "em geral não se pronuncia", "petit: pequeno", "petit"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["bonjour", "olá, bom dia"], ["merci", "obrigado"], ["oui", "sim"], ["non", "não"], ["maison", "casa"], ["eau", "água"], ["pain", "pão"], ["ami", "amigo"], ["travail", "trabalho"], ["école", "escola"], ["aujourd'hui", "hoje"], ["demain", "amanhã"], ["hier", "ontem"], ["rue", "rua"], ["argent", "dinheiro"], ["temps", "tempo"], ["enfant", "criança"], ["femme", "mulher"], ["homme", "homem"], ["ville", "cidade"], ["livre", "livro"], ["voiture", "carro"], ["mais", "mas"], ["aussi", "também"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["petit-déjeuner", "café da manhã"], ["dîner", "jantar"], ["quartier", "bairro"], ["magasin", "loja"], ["billet", "passagem, bilhete"], ["voyage", "viagem"], ["vacances", "férias"], ["cuisine", "cozinha"], ["gauche", "esquerda"], ["droite", "direita"], ["près", "perto"], ["loin", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["développement", "desenvolvimento"], ["entreprise", "empresa"], ["salaire", "salário"], ["outil", "ferramenta"], ["conseil", "conselho"], ["réussite", "sucesso"], ["échec", "fracasso"], ["économiser", "economizar"], ["réussir", "conseguir, ter êxito"], ["peut-être", "talvez"], ["encore", "ainda"], ["d'ailleurs", "aliás"]] },
      { id: "voc-B2", t: "Vocabulário B2", word: true, lv: 3, c: [["défi", "desafio"], ["délai", "prazo"], ["domaine", "área, âmbito"], ["durable", "sustentável, duradouro"], ["profiter", "aproveitar"], ["souligner", "destacar"], ["soulever", "levantar (uma questão)"], ["rejeter", "rejeitar"], ["indispensable", "indispensável"], ["néanmoins", "não obstante"], ["à peine", "mal, quase não"], ["souvent", "com frequência"]] },
      { id: "voc-C1", t: "Vocabulário C1", word: true, lv: 4, c: [["nuance", "nuance"], ["enjeu", "o que está em jogo"], ["essor", "expansão, ascensão"], ["tâche", "tarefa"], ["contourner", "contornar"], ["entraver", "entravar"], ["pressant", "premente"], ["anodin", "banal, inofensivo"], ["jadis", "outrora"], ["à la suite de", "na sequência de, em consequência de"], ["au profit de", "em prol de"], ["par conséquent", "portanto"]] }
    ],
    units: [
      { id: "fr1", t: "Cumprimentos e être", sub: "Saudações, verbo être, artigos, tu e vous", g: [
        { t: "Cumprimentos e apresentação", b: "Bonjour vale da manhã ao fim da tarde; Bonsoir, para a noite; Salut é informal.", ex: [["Bonjour ! Comment ça va ?", "Olá! Como vai?"], ["Je m'appelle Ana.", "Eu me chamo Ana."]] },
        { t: "Verbo être", b: "je suis, tu es, il ou elle est, nous sommes, vous êtes, ils ou elles sont. O pronome é obrigatório.", ex: [["Je suis étudiant.", "Sou estudante."], ["Nous sommes brésiliens.", "Somos brasileiros."]] },
        { t: "Artigos, tu e vous", b: "le, la, l' (antes de vogal ou h mudo), les; un, une, des. tu é informal; vous é formal ou plural.", ex: [["le livre, la maison, l'école", "o livro, a casa, a escola"], ["Vous êtes professeur ?", "O senhor é professor?"]] }
      ], q: [
        m("Eu sou estudante: Je （　） étudiant.", ["suis", "es", "est", "sommes"]),
        m("Nós somos brasileiros: Nous （　） brésiliens.", ["sommes", "sont", "êtes", "suis"]),
        m("A escola: （　）école", ["l'", "la", "le", "les"]),
        m("Os amigos: （　） amis", ["les", "le", "la", "l'"]),
        m("Eu me chamo Ana: Je m'（　） Ana.", ["appelle", "appelles", "appelons", "appeler"]),
        m("Para falar com um adulto desconhecido, usa-se", ["vous", "tu", "il", "on"]),
        o("Eu sou brasileiro.", ["Je", "suis", "brésilien"]),
        o("Eu me chamo Ana.", ["Je", "m'appelle", "Ana"])
      ] },
      { id: "fr2", t: "Presente, avoir e negação", sub: "avoir, verbos em -er, ne … pas, aller", g: [
        { t: "Verbo avoir", b: "j'ai, tu as, il a, nous avons, vous avez, ils ont. A idade se diz com avoir.", ex: [["J'ai vingt ans.", "Tenho vinte anos."], ["Ils ont un chien.", "Eles têm um cachorro."]] },
        { t: "Verbos em -er e negação", b: "je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. A negação envolve o verbo: ne … pas. Antes de vogal, ne vira n': je n'ai pas.", ex: [["Nous parlons français.", "Falamos francês."], ["Je ne parle pas allemand.", "Não falo alemão."]] },
        { t: "aller e as contrações com à", b: "je vais, tu vas, il ou elle va, nous allons, vous allez, ils ou elles vont. à + le = au; à + les = aux.", ex: [["Je vais au cinéma.", "Vou ao cinema."], ["Elle va à la plage.", "Ela vai à praia."]] }
      ], q: [
        m("Tenho vinte anos: J'（　） vingt ans.", ["ai", "suis", "as", "a"]),
        m("Nós falamos francês: Nous （　） français.", ["parlons", "parlez", "parlent", "parle"]),
        m("Eu não falo alemão: Je ne parle （　） allemand.", ["pas", "non", "ne", "rien"]),
        m("Vou ao cinema: Je vais （　） cinéma.", ["au", "à la", "à le", "aux"]),
        m("Eles têm um cachorro: Ils （　） un chien.", ["ont", "sont", "a", "avons"]),
        m("O senhor fala inglês? Vous （　） anglais ?", ["parlez", "parles", "parlons", "parlent"]),
        o("Eu não falo alemão.", ["Je", "ne", "parle", "pas", "allemand"]),
        o("Tenho vinte anos.", ["J'ai", "vingt", "ans"])
      ] },
      { id: "fr3", t: "Perguntas, gostos e partitivos", sub: "est-ce que, aimer, du e de la, possessivos", g: [
        { t: "Perguntas", b: "est-ce que abre a pergunta de sim ou não. où (onde), quand (quando), comment (como), pourquoi (por que), combien (quanto).", ex: [["Est-ce que tu parles français ?", "Você fala francês?"], ["Où habites-tu ?", "Onde você mora?"]] },
        { t: "Gostar e o partitivo", b: "aimer pede artigo definido. Quantidade indefinida pede du, de la, de l', des; na negação, o partitivo normalmente vira de (je ne bois pas de café), mas continua du, de la, de l' depois de être (ce n'est pas du café).", ex: [["J'aime le café.", "Gosto de café."], ["Je bois de l'eau. Je ne bois pas de café.", "Bebo água. Não bebo café."]] },
        { t: "Possessivos", b: "mon, ma, mes; ton, ta, tes; son, sa, ses. Antes de feminino que começa por vogal usa-se mon, ton, son.", ex: [["ma sœur, mon ami, mon amie", "minha irmã, meu amigo, minha amiga"]] }
      ], q: [
        m("Onde você mora? （　） habites-tu ?", ["Où", "Quand", "Comment", "Combien"]),
        m("Gosto de café: J'aime （　） café.", ["le", "du", "de", "un"]),
        m("Bebo água: Je bois （　）eau.", ["de l'", "du", "de la", "des"]),
        m("Não bebo café: Je ne bois pas （　） café.", ["de", "du", "le", "des"]),
        m("Minha irmã: （　） sœur", ["ma", "mon", "mes", "sa"]),
        m("Minha amiga: （　） amie", ["mon", "ma", "mes", "m'"], "Antes de vogal, o feminino usa mon."),
        o("Você fala francês?", ["Est-ce que", "tu", "parles", "français"]),
        o("Gosto de café.", ["J'aime", "le", "café"])
      ] },
      { id: "fr4", t: "A2: passado e futuro próximo", sub: "Passé composé, imparfait e futur proche", g: [
        { t: "Passé composé", b: "avoir + particípio: j'ai mangé. Os verbos de movimento do grupo aller, venir, arriver, partir, entrer, sortir, etc. e os reflexivos usam être, e o particípio concorda: elle est allée. Outros verbos de movimento, como courir, voyager e nager, usam avoir.", ex: [["Hier, j'ai mangé une pizza.", "Ontem comi uma pizza."], ["Elle est allée à Paris.", "Ela foi a Paris."]] },
        { t: "Imparfait", b: "Descrição e hábito no passado: je parlais, j'étais, j'avais.", ex: [["Quand j'étais petit, je jouais dans la rue.", "Quando eu era pequeno, brincava na rua."]] },
        { t: "Futur proche", b: "aller + infinitivo.", ex: [["Je vais partir demain.", "Vou partir amanhã."]] }
      ], q: [
        m("Ontem comi uma pizza: Hier, j'（　） une pizza.", ["ai mangé", "suis mangé", "mangeais", "vais manger"]),
        m("Ela foi a Paris: Elle （　） à Paris.", ["est allée", "a allé", "est allé", "a allée"]),
        m("Quando eu era pequeno: Quand j'（　） petit", ["étais", "ai été", "suis", "serai"]),
        m("Vou partir amanhã: Je （　） partir demain.", ["vais", "suis", "ai", "irai"]),
        m("Fizemos os deveres: Nous avons （　） les devoirs.", ["fait", "faire", "faisons", "fais"]),
        m("Eles chegaram: Ils （　） arrivés.", ["sont", "ont", "est", "avons"]),
        o("Ontem comi uma pizza.", ["Hier", "j'ai", "mangé", "une pizza"], [["j'ai", "mangé", "une pizza", "Hier"]]),
        o("Vou partir amanhã.", ["Je", "vais", "partir", "demain"], [["demain", "Je", "vais", "partir"]])
      ] },
      { id: "fr5", t: "B1: futuro, hipótese e subjuntivo", sub: "Futur simple, conditionnel, y e en, subjonctif", g: [
        { t: "Futur simple e conditionnel", b: "je parlerai, j'irai, je serai. Condicional: je voudrais, j'aimerais. Hipótese: si + imparfait + conditionnel.", ex: [["Demain, j'irai à Lyon.", "Amanhã irei a Lyon."], ["Si j'avais le temps, je voyagerais.", "Se eu tivesse tempo, viajaria."]] },
        { t: "Pronomes y e en", b: "y substitui um lugar ou à + coisa. en substitui de + coisa ou uma quantidade.", ex: [["J'y vais.", "Vou lá."], ["J'en veux deux.", "Quero dois."]] },
        { t: "Subjonctif", b: "O subjuntivo aparece depois de il faut que e de vouloir que quando os sujeitos são diferentes: il faut que tu viennes, je veux qu'il vienne. Com o mesmo sujeito usa-se o infinitivo: je veux venir, il faut partir.", ex: [["Il faut que tu viennes.", "É preciso que você venha."]] }
      ], q: [
        m("Amanhã irei a Lyon: Demain, j'（　） à Lyon.", ["irai", "irais", "allais", "suis allé"]),
        m("Eu queria um café, por favor: Je （　） un café, s'il vous plaît.", ["voudrais", "voudrai", "voudra", "vouloir"]),
        m("Se eu tivesse tempo, viajaria: Si j'（　） le temps, je voyagerais.", ["avais", "aurais", "ai", "aurai"]),
        m("Vou lá: J'（　） vais.", ["y", "en", "le", "lui"]),
        m("Quero dois: J'（　） veux deux.", ["en", "y", "les", "leur"]),
        m("É preciso que você venha: Il faut que tu （　）.", ["viennes", "viens", "viendras", "venir"]),
        o("É preciso que você venha.", ["Il", "faut", "que", "tu", "viennes"]),
        o("Quero dois.", ["J'en", "veux", "deux"])
      ] },
      { id: "fr6", t: "B2: hipótese no passado e relativos", sub: "Si + plus-que-parfait, qui, que, dont, où, gérondif, conectores", g: [
        { t: "Hipótese no passado", b: "si + plus-que-parfait + conditionnel passé.", ex: [["Si j'avais su, je serais venu.", "Se eu soubesse, teria vindo."]] },
        { t: "Pronomes relativos", b: "qui: sujeito. que: objeto. dont: de que, cujo. où: onde, quando.", ex: [["C'est le livre dont je t'ai parlé.", "É o livro de que te falei."], ["la ville où je suis né", "a cidade onde nasci"]] },
        { t: "Gérondif e conectores", b: "en + particípio presente: modo ou simultaneidade. cependant (no entanto), bien que + subjuntivo (embora), donc (portanto).", ex: [["J'apprends en travaillant.", "Aprendo trabalhando."], ["Bien qu'il soit fatigué, il travaille.", "Embora esteja cansado, ele trabalha."]] }
      ], q: [
        m("Se eu soubesse, teria vindo: Si j'（　） su, je serais venu.", ["avais", "aurais", "ai", "avoir"]),
        m("O livro de que te falei: le livre （　） je t'ai parlé", ["dont", "que", "qui", "où"]),
        m("A cidade onde nasci: la ville （　） je suis né", ["où", "dont", "que", "qui"]),
        m("O homem que fala: l'homme （　） parle", ["qui", "que", "dont", "où"]),
        m("Embora esteja cansado: （　） il soit fatigué", ["Bien qu'", "Parce qu'", "Puisqu'", "Dès qu'"]),
        m("Aprendo trabalhando: J'apprends （　）.", ["en travaillant", "à travailler", "travaillé", "pour travaille"]),
        m("No entanto:", ["cependant", "donc", "parce que", "puisque"]),
        o("Se eu soubesse, teria vindo.", ["Si", "j'avais", "su", "je serais venu"], [["je serais venu", "Si", "j'avais", "su"]]),
        o("É o livro de que te falei.", ["C'est", "le livre", "dont", "je t'ai parlé"])
      ] },
      { id: "fr7", t: "C1: registros e expressões", sub: "Passé simple, ne expletivo, expressões idiomáticas, fala informal", g: [
        { t: "Passé simple", b: "Tempo da narrativa escrita: il fut, elle alla, ils dirent. Na fala, usa-se o passé composé.", ex: [["Il fut roi pendant dix ans.", "Ele foi rei durante dez anos."]] },
        { t: "ne expletivo", b: "Depois de avant que e à moins que, a escrita cuidada põe um ne sem valor negativo.", ex: [["Appelle-le avant qu'il ne parte.", "Ligue para ele antes que ele parta."]] },
        { t: "Expressões e fala informal", b: "poser un lapin: faltar a um encontro marcado. avoir le cafard: estar deprimido. tomber dans les pommes: desmaiar. Fala informal: boulot (trabalho), bouquin (livro), bagnole (carro).", ex: [["Il m'a posé un lapin.", "Ele me deixou esperando."]] }
      ], q: [
        m("Poser un lapin significa", ["faltar a um encontro marcado", "dar um coelho de presente", "fazer uma pergunta difícil", "enganar no preço"]),
        m("Avoir le cafard significa", ["estar deprimido", "ter barata em casa", "estar com fome", "estar atrasado"]),
        m("Tomber dans les pommes significa", ["desmaiar", "cair da macieira", "apaixonar-se", "tropeçar"]),
        m("Ele foi (passé simple): il （　）", ["fut", "était", "a été", "sera"]),
        m("Antes que ele parta: avant qu'il ne （　）", ["parte", "part", "partira", "partait"]),
        m("Na fala informal, boulot quer dizer", ["trabalho", "bola", "padaria", "bagunça"]),
        m("Na fala informal, bagnole quer dizer", ["carro", "banheira", "mala", "bagagem"]),
        o("Ele me deixou esperando.", ["Il", "m'a", "posé", "un lapin"]),
        o("Antes que ele parta.", ["Avant", "qu'il", "ne", "parte"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Bonjour ! Je m'appelle Ana. Et vous ?", "Olá! Eu me chamo Ana. E o senhor?"], ["B", "Je m'appelle Pedro. Enchanté.", "Eu me chamo Pedro. Prazer."], ["A", "Vous venez d'où ?", "De onde o senhor vem?"], ["B", "Je viens du Brésil. Et vous ?", "Venho do Brasil. E a senhora?"], ["A", "Je suis française. Vous parlez bien français !", "Sou francesa. O senhor fala bem francês!"], ["B", "Merci, j'apprends depuis un an.", "Obrigado, estou aprendendo há um ano."]] },
      { t: "No café", l: [["A", "Bonjour, vous désirez ?", "Bom dia, o que deseja?"], ["B", "Un café et un croissant, s'il vous plaît.", "Um café e um croissant, por favor."], ["A", "Sur place ou à emporter ?", "Para comer aqui ou para levar?"], ["B", "Sur place. C'est combien ?", "Aqui. Quanto é?"], ["A", "Ça fait quatre euros.", "São quatro euros."], ["B", "Voilà. Merci, bonne journée !", "Aqui está. Obrigado, tenha um bom dia!"]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "Nível inicial do Quadro Europeu; corresponde ao DELF A1.", can: "Apresentar-se, falar de si, perguntar e pedir coisas simples.", u: ["fr1", "fr2", "fr3"] },
      { id: "A2", t: "CEFR A2", spec: "DELF A2.", can: "Contar o que aconteceu e falar de planos próximos.", u: ["fr4"] },
      { id: "B1", t: "CEFR B1", spec: "DELF B1.", can: "Falar do futuro, formular hipóteses e expressar necessidade.", u: ["fr5"] },
      { id: "B2", t: "CEFR B2", spec: "DELF B2, exigido por muitas universidades.", can: "Argumentar, relacionar ideias e lamentar hipóteses do passado.", u: ["fr6"] },
      { id: "C1", t: "CEFR C1", spec: "DALF C1.", can: "Ler narrativa literária e transitar entre registros.", u: ["fr7"] }
    ],
    culture: [
      { id: "fr-c1", lv: 0, cat: "lingua", t: "A francofonia", b: "O francês é língua oficial em cerca de trinta países, na Europa, na África, na América e na Oceania. A maior parte dos seus falantes vive hoje na África. A Organização Internacional da Francofonia reúne os Estados que o têm como língua de uso ou de ensino." },
      { id: "fr-c2", lv: 0, cat: "lingua", t: "Tu, vous e falsos amigos", b: "Passar de vous a tu é uma decisão social, que costuma partir da pessoa mais velha. Alguns falsos amigos para o brasileiro: attendre é esperar, entendre é ouvir, quitter é deixar, monnaie é troco e sale é sujo." },
      { id: "fr-c3", lv: 0, cat: "regioes", t: "Francês da Bélgica, da Suíça e do Québec", b: "Na Bélgica e na Suíça, setenta e noventa são septante e nonante; na França, soixante-dix e quatre-vingt-dix. No Québec, o francês conserva pronúncias e palavras próprias e evita anglicismos comuns na França. Dentro da França sobrevivem línguas regionais, como o bretão, o occitano, o alsaciano e o corso." },
      { id: "fr-c4", lv: 0, cat: "folclore", t: "Fábulas e festas", b: "As fábulas de La Fontaine, do século XVII, são aprendidas de cor na escola. No dia 6 de janeiro come-se a galette des rois, com uma fève escondida, a figurinha que dá a coroa a quem a encontra. Em 21 de junho, a Fête de la musique leva músicos às ruas, e em 1º de abril as crianças colam peixes de papel nas costas dos outros: é o poisson d'avril." },
      { id: "fr-c5", lv: 0, cat: "religiao", t: "Laicidade", b: "A lei de 1905 separou as Igrejas do Estado na França, e a laïcité tornou-se princípio da República: o Estado não reconhece nem financia cultos, com exceções como a Alsácia-Mosela. A tradição católica segue visível no calendário de feriados e nas catedrais góticas, como as de Chartres e de Reims." },
      { id: "fr-c6", lv: 0, cat: "historia", t: "A língua e o Estado", b: "Em 1539, a Ordenança de Villers-Cotterêts impôs o francês, em lugar do latim, nos atos da justiça e da administração. A Academia Francesa foi fundada em 1635 para fixar a língua. A Revolução de 1789 fez do francês a língua da nação, e a expansão colonial dos séculos XIX e XX levou-o à África e à Ásia." }
    ]
  };
})();
