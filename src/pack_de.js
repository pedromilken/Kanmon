/* Kanmon - pacote de alemão (indo-europeia, germânica). Escada: CEFR A1 a C1 (exames do Goethe-Institut e TestDaF).
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.de = {
    name: "Alemão", native: "Deutsch", tts: "de-DE", goal: "CEFR C1 (Goethe)", gate: "Tor", group: "ie", latin: true,
    menu: { alfabeto: "Alfabeto e pronúncia", trilha: "Trilha A1 a C1", escrita: "Escrita" },
    alphaIntro: "O alemão usa o alfabeto latino com quatro letras a mais: ä, ö, ü e ß. A leitura é regular: aprendidas as combinações, toda palavra pode ser lida. Todo substantivo se escreve com inicial maiúscula.",
    alpha: [
      ["son1", "Vogais com trema e ditongos", "O trema muda o som da vogal. ei e ie se confundem: ei soa ai; ie soa i longo.", [["ä", "é aberto", "Mädchen: menina", "Mädchen"], ["ö", "ê com os lábios arredondados", "schön: bonito", "schön"], ["ü", "i com os lábios de u", "Tür: porta", "Tür"], ["ei", "ai", "nein: não", "nein"], ["ie", "i longo", "Liebe: amor", "Liebe"], ["eu, äu", "ói", "heute: hoje", "heute"]]],
      ["son2", "Consoantes", "w soa v e v soa f: Wasser começa com som de v; Vater, com som de f.", [["ch", "depois de a, o, u: rr suave; depois de e, i, ä, ö, ü, ei, eu e äu: um chiado suave", "ich: eu", "ich"], ["sch", "x de xícara", "Schule: escola", "Schule"], ["w", "v", "Wasser: água", "Wasser"], ["v", "f, na maioria das palavras", "Vater: pai", "Vater"], ["z", "ts", "Zeit: tempo", "Zeit"], ["ß", "ss", "Straße: rua", "Straße"]]]
    ],
    decks: [
      { id: "voc", t: "Primeiras palavras", word: true, c: [["Hallo", "olá"], ["danke", "obrigado"], ["bitte", "por favor; de nada"], ["ja", "sim"], ["nein", "não"], ["Haus", "casa"], ["Wasser", "água"], ["Brot", "pão"], ["Freund", "amigo"], ["Arbeit", "trabalho"], ["Schule", "escola"], ["heute", "hoje"], ["morgen", "amanhã"], ["gestern", "ontem"], ["Straße", "rua"], ["Geld", "dinheiro"], ["Zeit", "tempo"], ["Kind", "criança"], ["Frau", "mulher"], ["Mann", "homem"], ["Stadt", "cidade"], ["Buch", "livro"], ["Auto", "carro"], ["aber", "mas"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["Frühstück", "café da manhã"], ["Abendessen", "jantar"], ["Geschäft", "loja"], ["Fahrkarte", "passagem"], ["Reise", "viagem"], ["Urlaub", "férias"], ["Küche", "cozinha"], ["Wohnung", "apartamento"], ["links", "à esquerda"], ["rechts", "à direita"], ["nah", "perto"], ["weit", "longe"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["Entwicklung", "desenvolvimento"], ["Unternehmen", "empresa"], ["Gehalt", "salário"], ["Werkzeug", "ferramenta"], ["Rat", "conselho"], ["Erfolg", "sucesso"], ["Misserfolg", "fracasso"], ["sparen", "economizar"], ["schaffen", "conseguir"], ["vielleicht", "talvez"], ["noch", "ainda"], ["außerdem", "além disso"]] },
      { id: "voc-B2", t: "Vocabulário B2", word: true, lv: 3, c: [["Herausforderung", "desafio"], ["Frist", "prazo"], ["Bereich", "área, âmbito"], ["Voraussetzung", "pré-requisito"], ["nachhaltig", "sustentável"], ["nutzen", "usar, aproveitar"], ["betonen", "destacar"], ["ablehnen", "rejeitar"], ["unverzichtbar", "indispensável"], ["dennoch", "não obstante"], ["kaum", "mal, quase não"], ["häufig", "com frequência"]] },
      { id: "voc-C1", t: "Vocabulário C1", word: true, lv: 4, c: [["Nuance", "nuance"], ["Auswirkung", "efeito, impacto"], ["Aufschwung", "retomada, ascensão"], ["Auseinandersetzung", "debate, confronto (com um tema)"], ["umgehen", "contornar"], ["beeinträchtigen", "prejudicar"], ["dringend", "urgente"], ["belanglos", "irrelevante, banal"], ["einst", "outrora"], ["infolge", "em consequência de"], ["zugunsten", "em prol de"], ["folglich", "portanto"]] }
    ],
    units: [
      { id: "de1", t: "Cumprimentos e sein", sub: "Saudações, verbo sein, três gêneros, du e Sie", g: [
        { t: "Cumprimentos e apresentação", b: "Hallo é informal; Guten Morgen, Guten Tag e Guten Abend seguem a hora do dia.", ex: [["Guten Tag! Wie geht es Ihnen?", "Bom dia! Como vai o senhor?"], ["Ich heiße Ana.", "Eu me chamo Ana."]] },
        { t: "Verbo sein", b: "ich bin, du bist, er ou sie ou es ist, wir sind, ihr seid, sie sind.", ex: [["Ich bin Student.", "Sou estudante."], ["Wir sind Brasilianer.", "Somos brasileiros."]] },
        { t: "Três gêneros, du e Sie", b: "der (masculino), die (feminino), das (neutro); no plural, sempre die. du é informal; Sie, com maiúscula, é formal.", ex: [["der Mann, die Frau, das Haus", "o homem, a mulher, a casa"], ["Sind Sie Lehrer?", "O senhor é professor?"]] }
      ], q: [
        m("Eu sou estudante: Ich （　） Student.", ["bin", "bist", "ist", "sind"]),
        m("Nós somos brasileiros: Wir （　） Brasilianer.", ["sind", "seid", "bin", "ist"]),
        m("A casa: （　） Haus", ["das", "der", "die", "den"]),
        m("A mulher: （　） Frau", ["die", "der", "das", "dem"]),
        m("O homem: （　） Mann", ["der", "die", "das", "dem"]),
        m("Eu me chamo Ana: Ich （　） Ana.", ["heiße", "heißt", "heißen", "heiß"]),
        m("Para falar com um adulto desconhecido, usa-se", ["Sie", "du", "ihr", "er"]),
        o("Sou estudante.", ["Ich", "bin", "Student"]),
        o("Como vai o senhor?", ["Wie", "geht", "es", "Ihnen"])
      ] },
      { id: "de2", t: "Presente, haben e a posição do verbo", sub: "haben, presente regular, verbo em segundo lugar, nicht e kein", g: [
        { t: "Verbo haben e presente regular", b: "ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Regular: ich lerne, du lernst, er lernt, wir lernen, ihr lernt, sie lernen.", ex: [["Ich habe einen Hund.", "Tenho um cachorro."], ["Er lernt Deutsch.", "Ele aprende alemão."]] },
        { t: "O verbo fica em segundo lugar", b: "Na frase declarativa, o verbo conjugado ocupa a segunda posição, mesmo quando a frase começa por outro elemento.", ex: [["Heute lerne ich Deutsch.", "Hoje aprendo alemão."]] },
        { t: "nicht e kein", b: "kein nega substantivo sem artigo definido; nicht nega o resto.", ex: [["Ich habe keine Zeit.", "Não tenho tempo."], ["Ich wohne nicht in Berlin.", "Não moro em Berlim."]] }
      ], q: [
        m("Tenho um cachorro: Ich （　） einen Hund.", ["habe", "hast", "hat", "bin"]),
        m("Ele aprende alemão: Er （　） Deutsch.", ["lernt", "lerne", "lernst", "lernen"]),
        m("Hoje aprendo alemão: Heute （　） ich Deutsch.", ["lerne", "lernst", "lernt", "lernen"]),
        m("Não tenho tempo: Ich habe （　） Zeit.", ["keine", "nicht", "kein", "nein"]),
        m("Não moro em Berlim: Ich wohne （　） in Berlin.", ["nicht", "kein", "keine", "nein"]),
        m("Você tem irmãos? （　） du Geschwister?", ["Hast", "Habe", "Hat", "Bist"]),
        o("Hoje aprendo alemão.", ["Heute", "lerne", "ich", "Deutsch"], [["ich", "lerne", "Heute", "Deutsch"]]),
        o("Não tenho tempo.", ["Ich", "habe", "keine", "Zeit"])
      ] },
      { id: "de3", t: "Acusativo, perguntas e números", sub: "den e einen, palavras interrogativas, möchten, números", g: [
        { t: "Acusativo", b: "O objeto direto masculino muda: der vira den; ein vira einen. Feminino e neutro não mudam.", ex: [["Ich sehe den Mann.", "Vejo o homem."], ["Ich möchte einen Kaffee.", "Eu queria um café."]] },
        { t: "Perguntas", b: "wer (quem), was (o quê), wo (onde), woher (de onde), wohin (para onde), wann (quando), wie (como), warum (por quê).", ex: [["Woher kommst du?", "De onde você vem?"], ["Wo wohnst du?", "Onde você mora?"]] },
        { t: "Números", b: "De 21 a 99, a unidade vem antes da dezena, ligada por und.", ex: [["einundzwanzig", "vinte e um"], ["fünfunddreißig", "trinta e cinco"]] }
      ], q: [
        m("Vejo o homem: Ich sehe （　） Mann.", ["den", "der", "dem", "das"]),
        m("Eu queria um café: Ich möchte （　） Kaffee.", ["einen", "ein", "eine", "einem"]),
        m("De onde você vem? （　） kommst du?", ["Woher", "Wohin", "Wer", "Wann"]),
        m("Onde você mora? （　） wohnst du?", ["Wo", "Woher", "Wohin", "Wer"]),
        m("Vinte e um:", ["einundzwanzig", "zwanzigeins", "zwanzigundein", "einzwanzig"]),
        m("Quem é? （　） ist das?", ["Wer", "Wo", "Wann", "Wohin"]),
        o("Eu queria um café.", ["Ich", "möchte", "einen", "Kaffee"]),
        o("De onde você vem?", ["Woher", "kommst", "du"])
      ] },
      { id: "de4", t: "A2: passado, dativo e verbos modais", sub: "Perfekt, dativo, können e müssen, verbos separáveis", g: [
        { t: "Perfekt", b: "haben ou sein + particípio no fim da frase. Usam sein os verbos de movimento (gehen, fahren, kommen) e os de mudança de estado (einschlafen, aufwachen), além de bleiben, sein e werden.", ex: [["Ich habe Deutsch gelernt.", "Aprendi alemão."], ["Ich bin nach Hause gegangen.", "Fui para casa."]] },
        { t: "Dativo", b: "dem (masculino e neutro), der (feminino), den (plural). Pedem dativo: mit, bei, nach, von, zu, aus.", ex: [["Ich fahre mit dem Bus.", "Vou de ônibus."]] },
        { t: "Modais e verbos separáveis", b: "können, müssen, wollen, dürfen: o infinitivo vai para o fim. No verbo separável, o prefixo vai para o fim.", ex: [["Ich kann Deutsch sprechen.", "Sei falar alemão."], ["Ich stehe um sieben auf.", "Levanto-me às sete."]] }
      ], q: [
        m("Aprendi alemão: Ich habe Deutsch （　）.", ["gelernt", "lernen", "lernte", "gelernen"]),
        m("Fui para casa: Ich （　） nach Hause gegangen.", ["bin", "habe", "hat", "sein"]),
        m("Vou de ônibus: Ich fahre mit （　） Bus.", ["dem", "den", "der", "das"]),
        m("Sei falar alemão: Ich （　） Deutsch sprechen.", ["kann", "kannst", "können", "könnt"]),
        m("Levanto-me às sete: Ich stehe um sieben （　）.", ["auf", "an", "aus", "zu"]),
        m("Tenho de trabalhar: Ich （　） arbeiten.", ["muss", "musst", "müssen", "müsst"]),
        o("Sei falar alemão.", ["Ich", "kann", "Deutsch", "sprechen"]),
        o("Aprendi alemão.", ["Ich", "habe", "Deutsch", "gelernt"])
      ] },
      { id: "de5", t: "B1: subordinadas e hipótese", sub: "Verbo no fim, Präteritum, Konjunktiv II, relativas", g: [
        { t: "Orações subordinadas", b: "Depois de weil, dass, wenn e obwohl, o verbo conjugado vai para o fim.", ex: [["Ich bleibe zu Hause, weil ich müde bin.", "Fico em casa porque estou cansado."], ["Ich glaube, dass er kommt.", "Acho que ele vem."]] },
        { t: "Präteritum", b: "Passado da escrita; na fala, é comum com sein, haben e os modais: war, hatte, konnte.", ex: [["Er war zu Hause.", "Ele estava em casa."]] },
        { t: "Konjunktiv II e relativas", b: "würde + infinitivo, wäre, hätte, könnte: hipótese e polidez. O pronome relativo tem o gênero e o número do substantivo antecedente (der, die, das), mas o caso depende da função dele na oração relativa: der Mann, der dort steht (nominativo) / der Mann, den ich kenne (acusativo).", ex: [["Ich würde gern reisen.", "Eu gostaria de viajar."], ["der Mann, der dort steht", "o homem que está ali"]] }
      ], q: [
        m("…porque estou cansado: …, weil ich müde （　）.", ["bin", "bist", "sein", "ist"]),
        m("Acho que ele vem: Ich glaube, （　） er kommt.", ["dass", "weil", "obwohl", "denn"]),
        m("Embora chova: （　） es regnet", ["Obwohl", "Weil", "Dass", "Denn"]),
        m("Eu gostaria de viajar: Ich （　） gern reisen.", ["würde", "wurde", "wäre", "werden"]),
        m("Se eu tivesse tempo: Wenn ich Zeit （　）", ["hätte", "habe", "hatte", "wäre"]),
        m("O homem que está ali: der Mann, （　） dort steht", ["der", "den", "das", "dem"]),
        o("Eu gostaria de viajar.", ["Ich", "würde", "gern", "reisen"]),
        o("Acho que ele vem.", ["Ich", "glaube", "dass", "er", "kommt"])
      ] },
      { id: "de6", t: "B2: passiva, genitivo e conectores", sub: "Passiv, genitivo, conectores duplos, um … zu", g: [
        { t: "Voz passiva", b: "werden + particípio. No passado: wurde + particípio.", ex: [["Das Haus wird gebaut.", "A casa está sendo construída."], ["Das Haus wurde 1900 gebaut.", "A casa foi construída em 1900."]] },
        { t: "Genitivo", b: "des Mannes, der Frau. Pedem genitivo: wegen (por causa de), trotz (apesar de), während (durante).", ex: [["wegen des Wetters", "por causa do tempo"], ["trotz des Regens", "apesar da chuva"]] },
        { t: "Conectores duplos e finalidade", b: "nicht nur … sondern auch (não só, mas também); weder … noch (nem, nem); je … desto (quanto mais, mais). um … zu + infinitivo: para.", ex: [["Ich lerne Deutsch, um in Berlin zu arbeiten.", "Aprendo alemão para trabalhar em Berlim."]] }
      ], q: [
        m("A casa está sendo construída: Das Haus （　） gebaut.", ["wird", "hat", "werde", "sein"]),
        m("A casa foi construída em 1900: Das Haus （　） 1900 gebaut.", ["wurde", "würde", "werden", "hat"]),
        m("Por causa do tempo: （　） des Wetters", ["Wegen", "Trotz", "Während", "Mit"]),
        m("Apesar da chuva: （　） des Regens", ["Trotz", "Wegen", "Während", "Für"]),
        m("Não só, mas também: nicht nur …, （　） auch", ["sondern", "aber", "oder", "noch"]),
        m("Nem, nem: weder … （　）", ["noch", "oder", "auch", "sondern"]),
        m("Aprendo alemão para trabalhar em Berlim: Ich lerne Deutsch, （　） in Berlin zu arbeiten.", ["um", "für", "weil", "dass"]),
        o("A casa foi construída em 1900.", ["Das Haus", "wurde", "1900", "gebaut"], [["1900", "wurde", "Das Haus", "gebaut"]]),
        o("Apesar da chuva, eu venho.", ["Trotz", "des Regens", "komme", "ich"], [["ich", "komme", "Trotz", "des Regens"]])
      ] },
      { id: "de7", t: "C1: estilo formal e expressões", sub: "Konjunktiv I, verbos de apoio, expressões idiomáticas", g: [
        { t: "Konjunktiv I no discurso indireto", b: "Na imprensa e na escrita formal, a fala relatada vai no Konjunktiv I: er sei, er habe, er komme. Quando a forma do Konjunktiv I coincide com o indicativo (ex.: sie kommen, sie haben), usa-se o Konjunktiv II: sie kämen, sie hätten.", ex: [["Er sagte, er sei krank.", "Ele disse que estava doente."], ["Er sagte, er habe keine Zeit.", "Ele disse que não tinha tempo."]] },
        { t: "Verbos de apoio", b: "O estilo formal prefere substantivo + verbo: eine Entscheidung treffen (tomar uma decisão), in Frage stellen (pôr em dúvida), zur Verfügung stehen (estar à disposição).", ex: [["Wir müssen eine Entscheidung treffen.", "Precisamos tomar uma decisão."]] },
        { t: "Expressões idiomáticas", b: "Ich verstehe nur Bahnhof: não entendo nada. die Daumen drücken: torcer por alguém. den Nagel auf den Kopf treffen: acertar em cheio.", ex: [["Ich drücke dir die Daumen.", "Estou torcendo por você."]] }
      ], q: [
        m("Ele disse que estava doente (escrita formal): Er sagte, er （　） krank.", ["sei", "bist", "seid", "sein"]),
        m("Tomar uma decisão: eine Entscheidung （　）", ["treffen", "nehmen", "tun", "stellen"]),
        m("Ich verstehe nur Bahnhof significa", ["não entendo nada", "só conheço a estação", "estou perdido na cidade", "perdi o trem"]),
        m("Die Daumen drücken significa", ["torcer por alguém", "apertar a mão", "machucar o dedo", "pedir carona"]),
        m("Estar à disposição: zur Verfügung （　）", ["stehen", "sitzen", "gehen", "treffen"]),
        m("Pôr em dúvida: in Frage （　）", ["stellen", "legen", "treffen", "machen"]),
        m("Den Nagel auf den Kopf treffen significa", ["acertar em cheio", "bater a cabeça", "pregar um quadro", "ser teimoso"]),
        o("Ele disse que não tinha tempo.", ["Er", "sagte", "er", "habe", "keine", "Zeit"]),
        o("Não entendo nada.", ["Ich", "verstehe", "nur", "Bahnhof"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Guten Tag! Ich heiße Ana. Und Sie?", "Bom dia! Eu me chamo Ana. E o senhor?"], ["B", "Ich heiße Pedro. Freut mich.", "Eu me chamo Pedro. Prazer."], ["A", "Woher kommen Sie?", "De onde o senhor vem?"], ["B", "Ich komme aus Brasilien. Und Sie?", "Venho do Brasil. E a senhora?"], ["A", "Ich komme aus Österreich. Was machen Sie hier?", "Venho da Áustria. O que o senhor faz aqui?"], ["B", "Ich lerne Deutsch an der Universität.", "Aprendo alemão na universidade."]] },
      { t: "No café", l: [["A", "Guten Tag, was möchten Sie?", "Bom dia, o que deseja?"], ["B", "Einen Kaffee und ein Stück Kuchen, bitte.", "Um café e um pedaço de bolo, por favor."], ["A", "Zum Hieressen oder zum Mitnehmen?", "Para comer aqui ou para levar?"], ["B", "Zum Hieressen. Was kostet das?", "Para comer aqui. Quanto custa?"], ["A", "Das macht sechs Euro.", "São seis euros."], ["B", "Bitte schön. Vielen Dank!", "Aqui está. Muito obrigado!"]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "Nível inicial do Quadro Europeu; corresponde ao Goethe-Zertifikat A1.", can: "Apresentar-se, falar de si, perguntar e pedir coisas simples.", u: ["de1", "de2", "de3"] },
      { id: "A2", t: "CEFR A2", spec: "Goethe-Zertifikat A2.", can: "Contar o que aconteceu, falar de obrigação e de capacidade.", u: ["de4"] },
      { id: "B1", t: "CEFR B1", spec: "Goethe-Zertifikat B1.", can: "Justificar, formular hipóteses e descrever com orações relativas.", u: ["de5"] },
      { id: "B2", t: "CEFR B2", spec: "Goethe-Zertifikat B2.", can: "Ler e escrever textos com passiva, genitivo e conectores.", u: ["de6"] },
      { id: "C1", t: "CEFR C1", spec: "Goethe-Zertifikat C1 ou TestDaF, pedidos por universidades.", can: "Ler imprensa e textos formais e entender expressões idiomáticas.", u: ["de7"] }
    ],
    culture: [
      { id: "de-c1", lv: 0, cat: "lingua", t: "Onde se fala alemão", b: "O alemão é língua oficial na Alemanha, na Áustria, na Suíça, em Liechtenstein, em Luxemburgo e na Bélgica. É a língua com mais falantes nativos na União Europeia. Forma palavras longas juntando outras: Handschuh, luva, é literalmente sapato de mão." },
      { id: "de-c2", lv: 0, cat: "lingua", t: "du, Sie e falsos amigos", b: "Sie é o tratamento entre adultos que não se conhecem; passar a du costuma ser proposto pela pessoa mais velha. Cuidado com palavras parecidas com o inglês: bekommen é receber, also é portanto e Gift é veneno." },
      { id: "de-c3", lv: 0, cat: "regioes", t: "Alemão padrão e dialetos", b: "O Hochdeutsch é a norma da escola e da imprensa. Na fala convivem dialetos fortes, como o bávaro, o suábio e o baixo-alemão do norte. O alemão suíço falado é difícil até para alemães, e na Áustria há palavras próprias: Jänner para janeiro e Grüß Gott como cumprimento." },
      { id: "de-c4", lv: 0, cat: "folclore", t: "Contos dos Grimm e festas", b: "Jacob e Wilhelm Grimm publicaram em 1812 a coletânea de contos populares que inclui Branca de Neve e João e Maria. O ano tem o Carnaval de Colônia, a Oktoberfest de Munique e os mercados de Natal; em 6 de dezembro, São Nicolau traz doces às crianças." },
      { id: "de-c5", lv: 0, cat: "religiao", t: "A Reforma e a língua", b: "Em 1517, Martinho Lutero divulgou suas teses em Wittenberg. A sua tradução da Bíblia, concluída em 1534, ajudou a fixar o alemão escrito comum. Desde então, o norte é de maioria protestante e o sul, de maioria católica." },
      { id: "de-c6", lv: 0, cat: "historia", t: "Da unificação à reunificação", b: "Os Estados alemães se unificaram em 1871. Depois da Segunda Guerra, o país foi dividido em 1949 em República Federal e República Democrática; o Muro de Berlim ficou de pé de 1961 a 1989. A reunificação é comemorada em 3 de outubro, data de 1990." }
    ]
  };
})();
