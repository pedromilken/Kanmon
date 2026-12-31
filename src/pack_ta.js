/* Kanmon - pacote de tâmil (dravídica). Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.ta = {
    name: "Tâmil", native: "தமிழ்", tts: "ta-IN", goal: "CEFR B1", gate: "வாசல்", group: "ot", sub: "dravídica", re: "[\\u0B80-\\u0BFF]",
    menu: { alfabeto: "Escrita tâmil", trilha: "Trilha A1 a B1", escrita: "Escrita tâmil" },
    alphaIntro: "O tâmil tem escrita própria, da esquerda para a direita, com 12 vogais e 18 consoantes. Cada consoante já traz a vogal a, e um ponto em cima (்) tira essa vogal. Diferente do hindi, não há letras separadas para sons com sopro, e a mesma letra க pode soar k ou g conforme a posição. O conteúdo segue o tâmil formal, o da escrita; a fala do dia a dia encurta muitas formas. Na leitura em letras latinas, vogal dobrada é vogal longa (aa, ii, uu, ee, oo) e ponto embaixo marca consoante retroflexa (ṭ, ḍ, ṇ, ḷ). Como a escrita não separa k de g, t de d nem p de b, a leitura segue a pronúncia: som surdo no começo da palavra e quando a letra vem dobrada, sonoro entre vogais e depois de nasal; ச soa s, e ch quando dobrada.",
    decks: [
      { id: "tam", t: "Escrita tâmil", c: [["அ", "a", "vogal"], ["ஆ", "aa", "vogal"], ["இ", "i", "vogal"], ["ஈ", "ii", "vogal"], ["உ", "u", "vogal"], ["ஊ", "uu", "vogal"], ["எ", "e", "vogal"], ["ஏ", "ee", "vogal"], ["ஐ", "ai", "vogal"], ["ஒ", "o", "vogal"], ["ஓ", "oo", "vogal"], ["ஔ", "au", "vogal"], ["க", "ka", "consoante"], ["ங", "nga", "consoante"], ["ச", "cha", "consoante"], ["ஞ", "nya", "consoante"], ["ட", "ṭa", "consoante retroflexa"], ["ண", "ṇa", "consoante retroflexa"], ["த", "ta", "consoante"], ["ந", "na", "consoante"], ["ப", "pa", "consoante"], ["ம", "ma", "consoante"], ["ய", "ya", "consoante"], ["ர", "ra", "consoante"], ["ல", "la", "consoante"], ["வ", "va", "consoante"], ["ழ", "zha", "consoante retroflexa: som próprio do tâmil, entre r e l"], ["ள", "ḷa", "consoante retroflexa"], ["ற", "ṟa", "consoante: r forte"], ["ன", "ṉa", "consoante: n do fim de palavra"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["வணக்கம்", "olá", "vanakkam"], ["நன்றி", "obrigado", "nandri"], ["ஆம்", "sim", "am"], ["இல்லை", "não", "illai"], ["வீடு", "casa", "vidu"], ["தண்ணீர்", "água", "tannir"], ["ரொட்டி", "pão", "rotti"], ["நண்பன்", "amigo", "nanban"], ["வேலை", "trabalho", "velai"], ["பள்ளி", "escola", "palli"], ["இன்று", "hoje", "indru"], ["நாளை", "amanhã", "nalai"], ["நேற்று", "ontem", "netru"], ["தெரு", "rua", "teru"], ["பணம்", "dinheiro", "panam"], ["நேரம்", "tempo", "neram"], ["குழந்தை", "criança", "kuzhandai"], ["பெண்", "mulher", "pen"], ["ஆண்", "homem", "an"], ["நகரம்", "cidade", "nagaram"], ["புத்தகம்", "livro", "puttagam"], ["வண்டி", "carro, veículo", "vandi"], ["ஆனால்", "mas", "anal"], ["மிகவும்", "muito", "migavum"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["காலை உணவு", "café da manhã", "kalai unavu"], ["உணவு", "comida", "unavu"], ["கடை", "loja", "kadai"], ["பயணச்சீட்டு", "passagem (de viagem)", "chittu"], ["பயணம்", "viagem", "payanam"], ["விடுமுறை", "férias, feriado", "vidumurai"], ["சமையலறை", "cozinha", "samaiyalarai"], ["சந்தை", "mercado", "sandai"], ["இடது", "esquerda", "idadu"], ["வலது", "direita", "valadu"], ["அருகில்", "perto", "arugil"], ["தூரம்", "longe, distância", "turam"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["வளர்ச்சி", "desenvolvimento", "valarchi"], ["நிறுவனம்", "empresa", "niruvanam"], ["சம்பளம்", "salário", "sambalam"], ["அறிவுரை", "conselho", "arivurai"], ["வெற்றி", "sucesso, vitória", "vetri"], ["தோல்வி", "fracasso, derrota", "tolvi"], ["முயற்சி", "tentativa, esforço", "muyarchi"], ["ஒருவேளை", "talvez", "oruvelai"], ["இன்னும்", "ainda", "innum"], ["சூழல்", "ambiente", "suzhal"], ["அவசியம்", "necessidade; necessário", "avasiyam"], ["கடினம்", "dificuldade; difícil", "kadinam"]] }
    ],
    units: [
      { id: "ta1", t: "Cumprimentos e frases sem verbo", sub: "Saudações, pronomes, ausência de ser, இல்லை", g: [
        { t: "Cumprimentos e apresentação", b: "வணக்கம் vale para chegar e para sair.", ex: [["வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?", "Olá! Como vai o senhor?", "Vanakkam! Ningal eppadi irukkirirgal?"], ["என் பெயர் அனா.", "Meu nome é Ana.", "En peyar Ana."]] },
        { t: "Sem verbo ser", b: "Basta pôr lado a lado. A negação é இல்லை, no fim.", ex: [["நான் மாணவன்.", "Sou estudante (homem).", "Nan manavan."], ["நான் மாணவி.", "Sou estudante (mulher).", "Nan manavi."], ["இது புத்தகம் இல்லை.", "Isto não é um livro.", "Idu puttagam illai."]] },
        { t: "Pronomes", b: "நான் (eu), நீ (você, íntimo), நீங்கள் (o senhor; vocês), அவன் (ele), அவள் (ela), அவர் (ele ou ela, com respeito), நாங்கள் (nós, sem quem ouve), நாம் (nós, com quem ouve). இது (isto), அது (aquilo).", ex: [["அது வீடு.", "Aquilo é uma casa.", "Adu vidu."]] }
      ], q: [
        m("Sou estudante (homem): நான் （　）.", ["மாணவன்", "மாணவி", "புத்தகம்", "வீடு"]),
        m("Sou estudante (mulher): நான் （　）.", ["மாணவி", "மாணவன்", "பெயர்", "ஆண்"]),
        m("Meu nome é Ana: （　） பெயர் அனா.", ["என்", "நான்", "நீ", "அது"]),
        m("Isto não é um livro: இது புத்தகம் （　）.", ["இல்லை", "ஆம்", "என்", "அது"]),
        m("Tratamento respeitoso para você:", ["நீங்கள்", "நீ", "நான்", "அவன்"]),
        m("Ela:", ["அவள்", "அவன்", "நான்", "நீ"]),
        m("Aquilo:", ["அது", "இது", "என்", "நீ"]),
        o("Meu nome é Ana.", ["என்", "பெயர்", "அனா"]),
        o("Aquilo é uma casa.", ["அது", "வீடு"])
      ] },
      { id: "ta2", t: "Casos, posse e plural", sub: "Lugar em -இல், posse, dativo, ter, plural -கள்", g: [
        { t: "Lugar", b: "O sufixo -இல் indica onde; depois de vogal, a forma pode ser -யில் (மேசை → மேசையில்), mas vários nomes mudam de radical (வீடு → வீட்டில், மரம் → மரத்தில்). மேல் depois do nome quer dizer em cima de.", ex: [["நான் வீட்டில் இருக்கிறேன்.", "Estou em casa.", "Nan vittil irukkiren."], ["புத்தகம் மேசை மேல் இருக்கிறது.", "O livro está em cima da mesa.", "Puttagam mesai mel irukkiradu."]] },
        { t: "Posse e ter", b: "என் (meu), உங்கள் (seu). Para ter algo consigo, usa-se -இடம் com இருக்கிறது; para parentes, usa-se o dativo (எனக்கு), visto a seguir.", ex: [["என் வீடு", "minha casa", "en vidu"], ["என்னிடம் புத்தகம் இருக்கிறது.", "Tenho um livro.", "Ennidam puttagam irukkiradu."]] },
        { t: "Plural e dativo", b: "O plural leva -கள்; o -ம் final vira -ங்: புத்தகம், புத்தகங்கள். O dativo, -க்கு, marca para quem: எனக்கு (a mim).", ex: [["புத்தகங்கள்", "livros", "puttagangal"], ["எனக்கு", "a mim, para mim", "enakku"]] }
      ], q: [
        m("Estou em casa: நான் （　） இருக்கிறேன்.", ["வீட்டில்", "வீடு", "வீடுகள்", "வீட்டுக்கு"]),
        m("Minha casa: （　） வீடு", ["என்", "நான்", "எனக்கு", "என்னிடம்"]),
        m("Tenho um livro: （　） புத்தகம் இருக்கிறது.", ["என்னிடம்", "என்", "நான்", "என்னை"]),
        m("Livros:", ["புத்தகங்கள்", "புத்தகம்", "புத்தகத்தில்", "புத்தகத்துக்கு"]),
        m("A mim:", ["எனக்கு", "என்", "நான்", "என்னிடம்"]),
        m("Em cima da mesa: மேசை （　）", ["மேல்", "இல்லை", "என்", "அது"]),
        o("Estou em casa.", ["நான்", "வீட்டில்", "இருக்கிறேன்"]),
        o("Tenho um livro.", ["என்னிடம்", "புத்தகம்", "இருக்கிறது"])
      ] },
      { id: "ta3", t: "Presente e perguntas", sub: "Terminações de pessoa, palavras interrogativas, gostar e entender", g: [
        { t: "Presente", b: "O verbo termina conforme a pessoa: பேசுகிறேன் (falo), பேசுகிறீர்கள் (o senhor fala), பேசுகிறான் (ele fala), பேசுகிறாள் (ela fala). O verbo fica no fim.", ex: [["நான் தமிழ் பேசுகிறேன்.", "Falo tâmil.", "Nan Tamizh pesugiren."]] },
        { t: "Perguntas", b: "யார் (quem), என்ன (o quê), எங்கே (onde), எப்போது (quando), ஏன் (por quê).", ex: [["நீங்கள் எங்கே வசிக்கிறீர்கள்?", "Onde o senhor mora?", "Ningal enge vasikkirirgal?"]] },
        { t: "Gostar e entender", b: "Quem sente vai no dativo: எனக்கு. பிடிக்கும் (agrada), புரியவில்லை (não se entende).", ex: [["எனக்கு தேநீர் பிடிக்கும்.", "Gosto de chá.", "Enakku tenir pidikkum."], ["எனக்கு புரியவில்லை.", "Não entendo.", "Enakku puriyavillai."]] }
      ], q: [
        m("Falo tâmil: நான் தமிழ் （　）.", ["பேசுகிறேன்", "பேசுகிறான்", "பேசுகிறாள்", "பேசுகிறீர்கள்"]),
        m("Ele fala: அவன் （　）.", ["பேசுகிறான்", "பேசுகிறேன்", "பேசுகிறாள்", "பேசுகிறீர்கள்"]),
        m("Ela fala: அவள் （　）.", ["பேசுகிறாள்", "பேசுகிறான்", "பேசுகிறேன்", "பேசுகிறீர்கள்"]),
        m("Onde o senhor mora? நீங்கள் （　） வசிக்கிறீர்கள்?", ["எங்கே", "எப்போது", "யார்", "ஏன்"]),
        m("Gosto de chá: （　） தேநீர் பிடிக்கும்.", ["எனக்கு", "நான்", "என்", "என்னிடம்"]),
        m("Quem?", ["யார்", "என்ன", "எங்கே", "ஏன்"]),
        m("Por quê?", ["ஏன்", "யார்", "என்ன", "எப்போது"]),
        o("Falo tâmil.", ["நான்", "தமிழ்", "பேசுகிறேன்"]),
        o("Gosto de chá.", ["எனக்கு", "தேநீர்", "பிடிக்கும்"])
      ] },
      { id: "ta4", t: "A2: passado e futuro", sub: "Passado, futuro e negação do passado", g: [
        { t: "Passado", b: "நான் போனேன் (fui), நான் படித்தேன் (li, estudei).", ex: [["நான் நேற்று பள்ளிக்கு போனேன்.", "Ontem fui à escola.", "Nan netru pallikku ponen."]] },
        { t: "Futuro", b: "நான் போவேன் (irei), நான் படிப்பேன் (lerei).", ex: [["நான் நாளை போவேன்.", "Irei amanhã.", "Nan nalai poven."]] },
        { t: "Negar o passado", b: "O infinitivo mais -வில்லை, igual para todas as pessoas.", ex: [["நான் போகவில்லை.", "Não fui.", "Nan pogavillai."]] }
      ], q: [
        m("Fui: நான் （　）.", ["போனேன்", "போவேன்", "போகிறேன்", "போகவில்லை"]),
        m("Irei amanhã: நான் நாளை （　）.", ["போவேன்", "போனேன்", "போகவில்லை", "படித்தேன்"]),
        m("Não fui: நான் （　）.", ["போகவில்லை", "போனேன்", "போவேன்", "போகிறேன்"]),
        m("Li: நான் （　）.", ["படித்தேன்", "படிப்பேன்", "போனேன்", "போவேன்"]),
        m("Lerei: நான் （　）.", ["படிப்பேன்", "படித்தேன்", "போவேன்", "போனேன்"]),
        m("Ontem:", ["நேற்று", "நாளை", "இன்று", "இன்னும்"]),
        o("Irei amanhã.", ["நான்", "நாளை", "போவேன்"], [["நாளை", "நான்", "போவேன்"]]),
        o("Não fui.", ["நான்", "போகவில்லை"])
      ] },
      { id: "ta5", t: "B1: poder, dever e condição", sub: "முடியும், வேண்டும், -ஆல், conectores", g: [
        { t: "Poder", b: "A pessoa que pode recebe -ஆல்: என்னால் … முடியும்.", ex: [["என்னால் வர முடியும்.", "Posso vir.", "Ennal vara mudiyum."]] },
        { t: "Dever e querer", b: "O infinitivo mais வேண்டும்.", ex: [["நான் போக வேண்டும்.", "Preciso ir.", "Nan poga vendum."]] },
        { t: "Condição e conectores", b: "-ஆல் preso à forma do passado marca o se: பெய்தது (choveu), பெய்தால் (se chover). ஆனால் (mas), ஏனென்றால் (porque).", ex: [["மழை பெய்தால், நான் வர மாட்டேன்.", "Se chover, não virei.", "Mazhai peydal, nan vara matten."]] }
      ], q: [
        m("Posso vir: என்னால் வர （　）.", ["முடியும்", "வேண்டும்", "இல்லை", "மாட்டேன்"]),
        m("Preciso ir: நான் போக （　）.", ["வேண்டும்", "முடியும்", "பிடிக்கும்", "இல்லை"]),
        m("Se chover, não virei: மழை （　）, நான் வர மாட்டேன்.", ["பெய்தால்", "பெய்தது", "பெய்யும்", "பெய்கிறது"]),
        m("Mas:", ["ஆனால்", "ஏனென்றால்", "இன்னும்", "ஒருவேளை"]),
        m("Porque:", ["ஏனென்றால்", "ஆனால்", "இன்னும்", "மிகவும்"]),
        m("Não virei: நான் வர （　）.", ["மாட்டேன்", "முடியும்", "வேண்டும்", "பிடிக்கும்"]),
        o("Posso vir.", ["என்னால்", "வர", "முடியும்"]),
        o("Preciso ir.", ["நான்", "போக", "வேண்டும்"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "வணக்கம்! என் பெயர் அனா. உங்கள் பெயர் என்ன?", "Olá! Meu nome é Ana. Qual é o seu nome?", "Vanakkam! En peyar Ana. Ungal peyar enna?"], ["B", "என் பெயர் பெட்ரோ.", "Meu nome é Pedro.", "En peyar Pedro."], ["A", "நீங்கள் எங்கிருந்து வருகிறீர்கள்?", "De onde o senhor vem?", "Ningal engirundu varugirirgal?"], ["B", "நான் பிரேசிலிலிருந்து வருகிறேன்.", "Venho do Brasil.", "Nan Bresililirundu varugiren."], ["A", "நீங்கள் தமிழ் பேசுகிறீர்களா?", "O senhor fala tâmil?", "Ningal Tamizh pesugirirgala?"], ["B", "ஆம், கொஞ்சம்.", "Sim, um pouco.", "Am, konjam."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O tâmil não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler a escrita, apresentar-se, dizer onde está e do que gosta.", u: ["ta1", "ta2", "ta3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado e futuro.", can: "Contar o que fez e o que vai fazer.", u: ["ta4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode e precisa fazer.", u: ["ta5"] }
    ],
    culture: [
      { id: "ta-c1", lv: 0, cat: "lingua", t: "Uma língua clássica viva", b: "O tâmil tem a literatura mais antiga entre as línguas dravídicas, com textos de cerca de dois mil anos, e foi a primeira a receber da Índia o título de língua clássica, em 2004. É oficial no estado de Tamil Nadu, no Sri Lanka e em Singapura." },
      { id: "ta-c2", lv: 0, cat: "lingua", t: "Escrito e falado", b: "O tâmil dos livros e dos discursos é bem diferente do tâmil da conversa, que encurta terminações e muda sons. Quem aprende pelo formal é entendido por todos, mas precisa de tempo para acompanhar a fala rápida." },
      { id: "ta-c3", lv: 0, cat: "regioes", t: "Da Índia à diáspora", b: "Além de Tamil Nadu e do norte e leste do Sri Lanka, há comunidades antigas na Malásia, em Singapura, nas ilhas Maurício e na África do Sul. Chennai, Madurai e Jaffna têm sotaques e vocabulário próprios." },
      { id: "ta-c4", lv: 0, cat: "folclore", t: "Pongal e o Tirukkural", b: "O Pongal, em meados de janeiro, é a festa da colheita: cozinha-se arroz novo com leite até transbordar, sinal de fartura. O Tirukkural, de Tiruvalluvar, reúne 1.330 dísticos sobre virtude, governo e amor e é citado no dia a dia." },
      { id: "ta-c5", lv: 0, cat: "historia", t: "Reinos do sul e comércio marítimo", b: "Os reinos Chera, Chola e Pandya dominaram o sul da Índia. No século XI, os Chola levaram expedições navais até o Sudeste Asiático e ergueram o grande templo de Thanjavur. O estado de Madras passou a se chamar Tamil Nadu em 1969." }
    ]
  };
  /* Leitura em letras latinas gerada da escrita, por regra: vogal longa dobrada, retroflexas com ponto embaixo,
     oclusivas sonoras entre vogais e depois de nasal, ற்ற = tr, ன்ற = ndr. */
  const V = { "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ii", "உ": "u", "ஊ": "uu", "எ": "e", "ஏ": "ee", "ஐ": "ai", "ஒ": "o", "ஓ": "oo", "ஔ": "au" },
    M = { "ா": "aa", "ி": "i", "ீ": "ii", "ு": "u", "ூ": "uu", "ெ": "e", "ே": "ee", "ை": "ai", "ொ": "o", "ோ": "oo", "ௌ": "au" },
    C = { "ங": "ng", "ஞ": "ny", "ண": "ṇ", "ந": "n", "ம": "m", "ன": "n", "ய": "y", "ர": "r", "ல": "l", "வ": "v", "ழ": "zh", "ள": "ḷ", "ற": "r", "ஜ": "j", "ஷ": "ṣh", "ஸ": "s", "ஹ": "h", "ஶ": "sh" },
    S = { "க": ["k", "g"], "ச": ["s", "s"], "ட": ["ṭ", "ḍ"], "த": ["t", "d"], "ப": ["p", "b"] }, NAS = "ஙஞணநமன",
    NAMES = { anaa: "Anaa", "peḍroo": "Peṭroo", tamizh: "Tamizh", pireesililirundu: "Pireesililirundu" };
  function word(t) { const a = [...t], k = []; /* k: [letra, vogal ou null] */
    for (let i = 0; i < a.length; i++) { const ch = a[i], nx = a[i + 1];
      if (V[ch]) k.push([null, V[ch]]);
      else if (C[ch] || S[ch]) { if (nx === "்") { k.push([ch, null]); i++; } else if (M[nx]) { k.push([ch, M[nx]]); i++; } else k.push([ch, "a"]); }
      else k.push([null, ch]); }
    let out = "";
    for (let i = 0; i < k.length; i++) { const [c, v] = k[i], p = k[i - 1], n = k[i + 1]; let x = "";
      if (!c) { out += v; continue; }
      const gem = (p && p[0] === c && p[1] === null) || (v === null && n && n[0] === c);
      if (c === "ற") x = gem ? (v === null ? "t" : "r") : p && p[0] === "ன" && p[1] === null ? "dr" : "r";
      else if (c === "ச") x = gem ? "ch" : p && p[0] === "ஞ" && p[1] === null ? "j" : p && p[1] === null && "டற".includes(p[0]) ? "ch" : "s";
      else if (S[c]) { const afterNasal = p && p[1] === null && NAS.includes(p[0]), afterStop = p && p[1] === null && (S[p[0]] || p[0] === "ற");
        x = S[c][!p || gem || afterStop || (v === null && n && (S[n[0]] || n[0] === "ற")) ? 0 : (afterNasal || p[1] !== null || p[1] === null) ? 1 : 0]; }
      else if (c === "ங" && v === null && n && n[0] === "க") x = "n";
      else if (c === "ஞ" && v === null && n && n[0] === "ச") x = "n";
      else x = C[c];
      out += x + (v || ""); }
    return out; }
  function rom(t, sentence) { let out = t.replace(/[\u0B80-\u0BFF]+/g, word).replace(/[a-zṭḍṇḷṣ]+/g, w => NAMES[w] || w);
    return sentence ? out.replace(/(^|[.!?] )([a-zṭḍṇḷṣ])/g, (x, p, c) => p + c.toUpperCase()) : out; }
  const D = DATA.ta;
  D.decks.filter(d => d.word).forEach(d => d.c.forEach(c => { c[2] = rom(c[0]); }));
  D.units.forEach(u => u.g.forEach(g => g.ex.forEach(e => { e[2] = rom(e[0], /[.!?]$/.test(e[0])); })));
  D.dialogs.forEach(d => d.l.forEach(x => { x[3] = rom(x[1], true); }));
})();
