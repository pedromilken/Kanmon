/* Kanmon - pacote de espanhol (indo-europeia, românica). Escada: CEFR A1 a C1 (exames DELE e SIELE).
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.es = {
    name: "Espanhol", native: "Español", tts: "es-ES", goal: "CEFR C1 (DELE)", gate: "puerta", group: "ie", latin: true,
    menu: { alfabeto: "Alfabeto e pronúncia", trilha: "Trilha A1 a C1", escrita: "Escrita" },
    alphaIntro: "O espanhol usa o alfabeto latino e se lê quase como se escreve, então você já decifra boa parte. A alfabetização aqui cobre os sons que diferem do português: j, ll, ñ, z, h e rr, e as vogais, que são sempre fechadas.",
    alpha: [
      ["son1", "Letras que mudam de som", "Em espanhol cada letra tem quase sempre o mesmo som. Estas são as que enganam o brasileiro.", [["j", "como o rr de carro", "jamón: presunto", "jamón"], ["ll", "lh ou i, conforme a região; na Argentina e no Uruguai, como j ou ch de chá", "calle: rua", "calle"], ["ñ", "nh", "niño: criança", "niño"], ["h", "mudo", "hola: olá", "hola"], ["z", "th do inglês na Espanha; s na América", "zapato: sapato", "zapato"], ["v", "soa como b", "vaso: copo", "vaso"]]],
      ["son2", "Combinações e vogais", "Não há vogais abertas nem nasais: e e o são sempre fechados.", [["ch", "tch", "chico: menino", "chico"], ["rr", "r vibrante forte", "perro: cachorro", "perro"], ["ge, gi", "g com o som do j espanhol, o rr de carro", "gente: gente", "gente"], ["gue, gui", "g duro, com u mudo", "guitarra: violão", "guitarra"], ["qu", "k, com u mudo", "queso: queijo", "queso"], ["e, o", "sempre fechados, nunca como em pé e pó", "café: café", "café"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["hola", "olá"], ["gracias", "obrigado"], ["sí", "sim"], ["no", "não"], ["casa", "casa"], ["agua", "água"], ["comida", "comida"], ["amigo", "amigo"], ["trabajo", "trabalho"], ["escuela", "escola"], ["hoy", "hoje"], ["mañana", "amanhã; manhã"], ["ayer", "ontem"], ["calle", "rua"], ["dinero", "dinheiro"], ["tiempo", "tempo"], ["niño", "criança, menino"], ["mujer", "mulher"], ["hombre", "homem"], ["ciudad", "cidade"], ["libro", "livro"], ["coche", "carro"], ["pero", "mas"], ["también", "também"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["desayuno", "café da manhã"], ["cena", "jantar"], ["barrio", "bairro"], ["tienda", "loja"], ["billete", "passagem, bilhete"], ["viaje", "viagem"], ["vacaciones", "férias"], ["cocina", "cozinha"], ["izquierda", "esquerda"], ["derecha", "direita"], ["cerca", "perto"], ["lejos", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["desarrollo", "desenvolvimento"], ["sueldo", "salário"], ["herramienta", "ferramenta"], ["consejo", "conselho"], ["éxito", "sucesso"], ["fracaso", "fracasso"], ["ahorrar", "economizar"], ["lograr", "conseguir"], ["quizás", "talvez"], ["todavía", "ainda"], ["además", "além disso"], ["mientras", "enquanto"]] },
      { id: "voc-B2", t: "Vocabulário B2", word: true, lv: 3, c: [["reto", "desafio"], ["plazo", "prazo"], ["ámbito", "âmbito, área"], ["sostenible", "sustentável"], ["aprovechar", "aproveitar"], ["destacar", "destacar"], ["plantear", "propor, levantar uma questão"], ["rechazar", "rejeitar"], ["imprescindible", "indispensável"], ["no obstante", "não obstante"], ["apenas", "mal, quase não"], ["a menudo", "com frequência"]] },
      { id: "voc-C1", t: "Vocabulário C1", word: true, lv: 4, c: [["matiz", "nuance"], ["desempeño", "desempenho"], ["índole", "natureza, caráter"], ["quehacer", "afazer, tarefa"], ["soslayar", "contornar, evitar"], ["menoscabar", "prejudicar, diminuir"], ["acuciante", "premente"], ["baladí", "trivial"], ["otrora", "outrora"], ["a raíz de", "em consequência de"], ["en aras de", "em prol de"], ["por ende", "portanto"]] }
    ],
    units: [
      { id: "es1", t: "Cumprimentos e ser", sub: "Saudações, verbo ser, artigos e gênero", g: [
        { t: "Cumprimentos e apresentação", b: "Perguntas e exclamações abrem com o sinal invertido: ¿ e ¡.", ex: [["¡Hola! ¿Cómo estás?", "Olá! Como você está?"], ["Me llamo Ana.", "Eu me chamo Ana."]] },
        { t: "Verbo ser", b: "soy, eres, es, somos, sois, son. O pronome costuma ser omitido.", ex: [["Soy estudiante.", "Sou estudante."], ["Somos de Brasil.", "Somos do Brasil."]] },
        { t: "Artigos e gênero", b: "el, la, los, las; un, una. O artigo lo não acompanha substantivo: o livro é el libro.", ex: [["el libro, la casa", "o livro, a casa"], ["los amigos, las calles", "os amigos, as ruas"]] }
      ], q: [
        m("Eu sou estudante: Yo （　） estudiante.", ["soy", "eres", "es", "estoy"]),
        m("Nós somos brasileiros: Nosotros （　） brasileños.", ["somos", "son", "sois", "soy"]),
        m("O livro: （　） libro", ["el", "lo", "la", "los"], "lo não é artigo de substantivo."),
        m("As casas: （　） casas", ["las", "los", "la", "les"]),
        m("Como você se chama? ¿Cómo te （　）?", ["llamas", "llamo", "llama", "llaman"]),
        m("Boa tarde:", ["Buenas tardes", "Buenos días", "Buenas noches", "Buen tarde"]),
        o("Eu me chamo Ana.", ["Me", "llamo", "Ana"]),
        o("Eu sou do Brasil.", ["Yo", "soy", "de", "Brasil"])
      ] },
      { id: "es2", t: "Presente e estar", sub: "estar, presente regular, hay, tener e ir", g: [
        { t: "Verbo estar e hay", b: "estoy, estás, está, estamos, estáis, están. hay indica existência: há.", ex: [["Estoy en casa.", "Estou em casa."], ["Hay un libro en la mesa.", "Há um livro na mesa."]] },
        { t: "Presente regular", b: "-ar: hablo, hablas, habla, hablamos, habláis, hablan. -er: como, comes, come, comemos, coméis, comen. -ir: vivo, vives, vive, vivimos, vivís, viven.", ex: [["Hablo español.", "Falo espanhol."], ["Vivimos en Madrid.", "Moramos em Madri."]] },
        { t: "tener e ir", b: "tengo, tienes, tiene, tenemos, tenéis, tienen; voy, vas, va, vamos, vais, van. A idade se diz com tener.", ex: [["Tengo veinte años.", "Tenho vinte anos."], ["Voy a la escuela.", "Vou à escola."]] }
      ], q: [
        m("Estou em casa: （　） en casa.", ["Estoy", "Soy", "Está", "Hay"]),
        m("Eu falo espanhol: Yo （　） español.", ["hablo", "habla", "hablas", "hablamos"]),
        m("Há um livro na mesa: （　） un libro en la mesa.", ["Hay", "Está", "Es", "Tiene"]),
        m("Tenho vinte anos: （　） veinte años.", ["Tengo", "Soy", "Estoy", "Hago"]),
        m("Vou à escola: （　） a la escuela.", ["Voy", "Va", "Vamos", "Ir"]),
        m("Nós moramos em Madri: Nosotros （　） en Madrid.", ["vivimos", "vivemos", "viven", "vivo"], "vivemos é português."),
        o("Tenho vinte anos.", ["Tengo", "veinte", "años"]),
        o("Ela mora em Madri.", ["Ella", "vive", "en", "Madrid"])
      ] },
      { id: "es3", t: "Gostos, perguntas e falsos amigos", sub: "gustar, interrogativos, muy e mucho, falsos amigos", g: [
        { t: "gustar", b: "O verbo concorda com a coisa de que se gosta: me gusta (singular), me gustan (plural).", ex: [["Me gusta la música.", "Gosto de música."], ["Me gustan los libros.", "Gosto dos livros."]] },
        { t: "Interrogativos e muy, mucho", b: "qué, quién, dónde, cuándo, cómo, cuánto. muy vem antes de adjetivo e advérbio; mucho acompanha verbo e, antes de substantivo, concorda com ele (muchos libros, mucha gente).", ex: [["¿Dónde vives?", "Onde você mora?"], ["Es muy bonito. Trabajo mucho.", "É muito bonito. Trabalho muito."]] },
        { t: "Falsos amigos", b: "apellido: sobrenome. embarazada: grávida. exquisito: delicioso. oficina: escritório. vaso: copo. largo: comprido. rato: momento.", ex: [["Un vaso de agua, por favor.", "Um copo de água, por favor."], ["¿Cuál es tu apellido?", "Qual é o seu sobrenome?"]] }
      ], q: [
        m("Gosto de música: Me （　） la música.", ["gusta", "gusto", "gustan", "gustas"]),
        m("Gosto dos livros: Me （　） los libros.", ["gustan", "gusta", "gusto", "gustamos"]),
        m("Onde você mora? ¿（　） vives?", ["Dónde", "Cuándo", "Quién", "Cuánto"]),
        m("Apellido significa", ["sobrenome", "apelido", "apelo", "pele"]),
        m("Embarazada significa", ["grávida", "envergonhada", "atrapalhada", "embrulhada"]),
        m("Muito bonito: （　） bonito", ["muy", "mucho", "mucha", "más"]),
        m("Trabalho muito: Trabajo （　）.", ["mucho", "muy", "muchos", "más"]),
        o("Gosto de música.", ["Me", "gusta", "la", "música"]),
        o("Um copo de água, por favor.", ["Un", "vaso", "de", "agua", "por favor"], [["por favor", "Un", "vaso", "de", "agua"]])
      ] },
      { id: "es4", t: "A2: passado e planos", sub: "Indefinido, perfecto, imperfecto e ir a", g: [
        { t: "Pretérito indefinido", b: "Ação concluída: hablé, comí, viví. Irregulares: fui, tuve, hice, estuve.", ex: [["Ayer comí paella.", "Ontem comi paella."], ["Fui al cine.", "Fui ao cinema."]] },
        { t: "Pretérito perfecto e imperfecto", b: "he hablado: passado ligado ao presente, comum na Espanha com hoy e esta semana. hablaba, comía, era, iba: hábito e descrição no passado.", ex: [["Hoy he trabajado mucho.", "Hoje trabalhei muito."], ["Cuando era niño, jugaba en la calle.", "Quando eu era criança, brincava na rua."]] },
        { t: "ir a + infinitivo", b: "Futuro próximo.", ex: [["Voy a estudiar español.", "Vou estudar espanhol."]] }
      ], q: [
        m("Ontem comi paella: Ayer （　） paella.", ["comí", "comía", "como", "comeré"]),
        m("Hoje trabalhei muito (uso da Espanha): Hoy （　） mucho.", ["he trabajado", "trabajaba", "trabajo", "trabajaré"]),
        m("Quando era criança, eu brincava na rua: Cuando era niño, （　） en la calle.", ["jugaba", "jugué", "he jugado", "juego"]),
        m("Fiz os deveres: （　） los deberes.", ["Hice", "Hací", "Hizo", "Hago"]),
        m("Vou viajar amanhã: （　） a viajar mañana.", ["Voy", "Fui", "Iba", "Ir"]),
        m("Estive em casa: （　） en casa.", ["Estuve", "Estaré", "Estoy", "Estar"]),
        o("Ontem fui ao cinema.", ["Ayer", "fui", "al", "cine"], [["fui", "al", "cine", "Ayer"]]),
        o("Vou estudar espanhol.", ["Voy", "a", "estudiar", "español"])
      ] },
      { id: "es5", t: "B1: desejo, ordem e futuro", sub: "Subjuntivo presente, imperativo, futuro e condicional, pronomes", g: [
        { t: "Subjuntivo presente", b: "hable, coma, viva. Vem depois de querer que, esperar que e ojalá.", ex: [["Quiero que vengas mañana.", "Quero que você venha amanhã."], ["Ojalá llueva.", "Tomara que chova."]] },
        { t: "Imperativo", b: "Afirmativo: habla, come; há irregulares frequentes, como haz, ve, pon, sal, ten, ven. Negativo, com as formas do subjuntivo: no hables, no comas.", ex: [["No hables tan alto.", "Não fale tão alto."]] },
        { t: "Futuro, condicional e pronomes", b: "hablaré, hablaría. Pronomes de objeto: lo, la, le; le e les viram se antes de lo, la, los e las.", ex: [["Mañana hablaré con él.", "Amanhã falarei com ele."], ["Se lo doy.", "Eu o dou a ele."]] }
      ], q: [
        m("Quero que você venha: Quiero que （　）.", ["vengas", "vienes", "vendrás", "venir"]),
        m("Tomara que chova: Ojalá （　）.", ["llueva", "llueve", "lloverá", "llover"]),
        m("Não fale tão alto: No （　） tan alto.", ["hables", "habla", "hablas", "hablar"]),
        m("Amanhã falarei com ele: Mañana （　） con él.", ["hablaré", "hablaría", "hablé", "hable"]),
        m("Eu o dou a ela (o livro): （　） doy.", ["Se lo", "Le lo", "Lo le", "Se le"]),
        m("Eu gostaria de um café: Me （　） un café.", ["gustaría", "gustará", "gustó", "guste"]),
        o("Quero que você venha amanhã.", ["Quiero", "que", "vengas", "mañana"]),
        o("Não fale tão alto.", ["No", "hables", "tan", "alto"])
      ] },
      { id: "es6", t: "B2: hipótese e relato", sub: "Condicionais, discurso indireto e conectores", g: [
        { t: "Hipótese no presente e no passado", b: "Si + imperfeito do subjuntivo + condicional. Si + hubiera + particípio + habría + particípio.", ex: [["Si tuviera tiempo, viajaría.", "Se eu tivesse tempo, viajaria."], ["Si hubiera estudiado, habría aprobado.", "Se eu tivesse estudado, teria passado."]] },
        { t: "Discurso indireto", b: "Quando o relato é feito no passado (dijo que), o verbo recua no tempo: vendrá passa a vendría. Se a ação ainda está por acontecer no momento da fala, o futuro pode ser mantido: Dijo que vendrá mañana.", ex: [["Dijo que vendría mañana.", "Ele disse que viria amanhã."]] },
        { t: "Conectores", b: "aunque (embora), sin embargo (no entanto), a pesar de (apesar de), por lo tanto (portanto).", ex: [["Aunque llueva, voy a salir.", "Mesmo que chova, vou sair."]] }
      ], q: [
        m("Se eu tivesse tempo, viajaria: Si （　） tiempo, viajaría.", ["tuviera", "tengo", "tendría", "tuve"]),
        m("Se eu tivesse dinheiro, compraria uma casa: Si tuviera dinero, （　） una casa.", ["compraría", "compraré", "compraba", "comprara"]),
        m("Se eu tivesse estudado, teria passado: Si （　） estudiado, habría aprobado.", ["hubiera", "había", "habría", "he"]),
        m("Ele disse que viria: Dijo que （　）.", ["vendría", "venir", "viene", "venga"]),
        m("Mesmo que chova, vou sair: （　） llueva, voy a salir.", ["Aunque", "Sin embargo", "Por lo tanto", "A pesar"]),
        m("No entanto:", ["sin embargo", "por lo tanto", "aunque", "mientras"]),
        o("Se eu tivesse tempo, viajaria.", ["Si", "tuviera", "tiempo", "viajaría"], [["viajaría", "Si", "tuviera", "tiempo"]]),
        o("Ele disse que viria amanhã.", ["Dijo", "que", "vendría", "mañana"], [["Dijo", "que", "mañana", "vendría"]])
      ] },
      { id: "es7", t: "C1: perífrases e expressões", sub: "Perífrases verbais, se impessoal, expressões idiomáticas e voseo", g: [
        { t: "Perífrases", b: "llevar + gerúndio: fazer algo há certo tempo. dejar de: parar de. volver a: fazer de novo. acabar de: ter acabado de.", ex: [["Llevo tres años estudiando español.", "Estudo espanhol há três anos."], ["Dejé de fumar.", "Parei de fumar."]] },
        { t: "se impessoal e passiva reflexa", b: "Na passiva reflexa, o verbo concorda com o substantivo que vem depois: se venden casas, se vende una casa. Com o se impessoal, o verbo fica sempre na 3ª pessoa do singular: se dice que lloverá, se vive bien, se recibió a los invitados.", ex: [["Se venden casas.", "Vendem-se casas."], ["Se dice que lloverá.", "Dizem que vai chover."]] },
        { t: "Expressões e variação", b: "tomar el pelo: zombar de alguém. costar un ojo de la cara: custar muito caro. no tener pelos en la lengua: falar sem rodeios. No Rio da Prata usa-se vos: vos tenés.", ex: [["Me estás tomando el pelo.", "Você está zombando de mim."]] }
      ], q: [
        m("Estudo espanhol há três anos: （　） tres años estudiando español.", ["Llevo", "Hago", "Tengo", "Dejo"]),
        m("Vendem-se casas: Se （　） casas.", ["venden", "vende", "vendan", "vendió"]),
        m("Tomar el pelo significa", ["zombar de alguém", "cortar o cabelo", "pegar pelo braço", "ficar irritado"]),
        m("Costar un ojo de la cara significa", ["custar muito caro", "machucar o olho", "ser difícil de ver", "custar pouco"]),
        m("Parei de fumar: （　） de fumar.", ["Dejé", "Volví", "Llevé", "Tomé"]),
        m("Tentei de novo: （　） a intentarlo.", ["Volví", "Dejé", "Llevé", "Acabé"]),
        m("No tener pelos en la lengua significa", ["falar sem rodeios", "ser careca", "falar pouco", "mentir"]),
        o("Estudo há três anos.", ["Llevo", "tres", "años", "estudiando"]),
        o("Dizem que vai chover.", ["Se", "dice", "que", "lloverá"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "¡Hola! Me llamo Ana. ¿Y tú?", "Olá! Eu me chamo Ana. E você?"], ["B", "Me llamo Pedro. Mucho gusto.", "Eu me chamo Pedro. Muito prazer."], ["A", "¿De dónde eres?", "De onde você é?"], ["B", "Soy de Brasil. ¿Y tú?", "Sou do Brasil. E você?"], ["A", "Soy de México. ¿Qué haces aquí?", "Sou do México. O que você faz aqui?"], ["B", "Estudio español en la universidad.", "Estudo espanhol na universidade."]] },
      { t: "No restaurante", l: [["A", "Buenas noches. ¿Qué van a tomar?", "Boa noite. O que vão pedir?"], ["B", "Para mí, una sopa y un vaso de agua.", "Para mim, uma sopa e um copo de água."], ["A", "¿Algo más?", "Mais alguma coisa?"], ["B", "No, gracias. ¿Cuánto es?", "Não, obrigado. Quanto é?"], ["A", "Son doce euros.", "São doze euros."], ["B", "Aquí tiene. Muchas gracias.", "Aqui está. Muito obrigado."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "Nível inicial do Quadro Europeu; corresponde ao DELE A1.", can: "Apresentar-se, falar da rotina e dos gostos, fazer perguntas simples.", u: ["es1", "es2", "es3"] },
      { id: "A2", t: "CEFR A2", spec: "DELE A2.", can: "Contar o que aconteceu e falar de planos.", u: ["es4"] },
      { id: "B1", t: "CEFR B1", spec: "DELE B1.", can: "Expressar desejos, dar ordens e conselhos, falar do futuro.", u: ["es5"] },
      { id: "B2", t: "CEFR B2", spec: "DELE B2.", can: "Formular hipóteses, relatar falas e argumentar.", u: ["es6"] },
      { id: "C1", t: "CEFR C1", spec: "DELE C1.", can: "Usar perífrases e expressões idiomáticas e reconhecer variedades regionais.", u: ["es7"] }
    ],
    culture: [
      { id: "es-c1", lv: 0, cat: "lingua", t: "O espanhol no mundo", b: "É língua oficial em cerca de vinte países e uma das mais faladas do mundo como língua materna. A Real Academia Española, fundada em 1713, trabalha com as academias dos demais países para manter uma norma comum. Chama-se também castellano, nome preferido em parte da Espanha e da América do Sul." },
      { id: "es-c2", lv: 0, cat: "lingua", t: "Tú, usted e vos", b: "tú é o tratamento informal e usted o formal. Na América, o plural é sempre ustedes; vosotros só se usa na Espanha. Na Argentina e no Uruguai, o informal é vos, com formas próprias: vos tenés, vos sos." },
      { id: "es-c3", lv: 0, cat: "regioes", t: "As línguas da Espanha e os sotaques da América", b: "Na Espanha, o castelhano convive com o catalão, o galego e o basco, que são oficiais nas suas regiões. Na maior parte da Espanha, z e c (antes de e, i) soam como o th inglês; na América e nas Canárias, soam como s. No Caribe e no sul da Espanha, o s final costuma ser aspirado." },
      { id: "es-c4", lv: 0, cat: "folclore", t: "Día de Muertos e La Llorona", b: "No México, nos dias 1 e 2 de novembro, as famílias montam altares com flores, velas e comida para receber os mortos; a festa une tradições indígenas e católicas. La Llorona é a lenda, conhecida em toda a América hispânica, da mulher que chora pelos filhos à beira dos rios." },
      { id: "es-c5", lv: 0, cat: "religiao", t: "Semana Santa, Guadalupe e o Caminho de Santiago", b: "O catolicismo marca o calendário: as procissões da Semana Santa em Sevilha, a devoção à Virgem de Guadalupe no México, celebrada em 12 de dezembro, e o Caminho de Santiago, rota de peregrinação medieval até Santiago de Compostela." },
      { id: "es-c6", lv: 0, cat: "historia", t: "De 711 a 1492 e depois", b: "Em 711, muçulmanos vindos do norte da África ocuparam a maior parte da Península Ibérica; o árabe deixou centenas de palavras, como almohada e ojalá. Em 1492, caiu Granada, Colombo chegou à América e Antonio de Nebrija publicou a primeira gramática do castelhano. As colônias americanas tornaram-se independentes, na sua maioria, entre 1810 e 1825." }
    ]
  };
})();
