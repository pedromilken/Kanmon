/* Kanmon - pacote de hindi (indo-europeia, indo-árica). Escada: CEFR A1 a C1; o hindi não tem exame internacional de proficiência.
   DEVANAGARI é usado também pelo pacote de marati. Conteúdo ainda sem revisão de falante nativo. */
const DEVANAGARI = [["अ", "a", "vogal"], ["आ", "aa", "vogal"], ["इ", "i", "vogal"], ["ई", "ii", "vogal"], ["उ", "u", "vogal"], ["ऊ", "uu", "vogal"], ["ए", "e", "vogal"], ["ऐ", "ai", "vogal"], ["ओ", "o", "vogal"], ["औ", "au", "vogal"],
  ["क", "ka", "consoante"], ["ख", "kha", "aspirada"], ["ग", "ga", "consoante"], ["घ", "gha", "aspirada"], ["च", "cha", "consoante"], ["छ", "chha", "aspirada"], ["ज", "ja", "consoante"], ["झ", "jha", "aspirada"],
  ["ट", "ṭa", "consoante retroflexa"], ["ठ", "ṭha", "aspirada retroflexa"], ["ड", "ḍa", "consoante retroflexa"], ["ढ", "ḍha", "aspirada retroflexa"], ["ण", "ṇa", "consoante retroflexa"],
  ["त", "ta", "consoante"], ["थ", "tha", "aspirada"], ["द", "da", "consoante"], ["ध", "dha", "aspirada"], ["न", "na", "consoante"],
  ["प", "pa", "consoante"], ["फ", "pha", "aspirada"], ["ब", "ba", "consoante"], ["भ", "bha", "aspirada"], ["म", "ma", "consoante"],
  ["य", "ya", "consoante"], ["र", "ra", "consoante"], ["ल", "la", "consoante"], ["व", "va", "consoante"], ["श", "sha", "consoante"], ["स", "sa", "consoante"], ["ह", "ha", "consoante"]];
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.hi = {
    name: "Hindi", native: "हिन्दी", tts: "hi-IN", goal: "CEFR C1", gate: "द्वार", group: "ie", sub: "indo-árica", re: "[\\u0900-\\u097F]",
    menu: { alfabeto: "Devanágari", trilha: "Trilha A1 a C1", escrita: "Escrita: devanágari" },
    alphaIntro: "O hindi se escreve em devanágari, da esquerda para a direita, com uma linha no topo que une as letras. Cada consoante já traz a vogal a; as outras vogais se escrevem como sinais presos à consoante. Há pares de consoantes com e sem sopro (क ka, ख kha) e uma série retroflexa, feita com a ponta da língua voltada para trás.",
    alpha: [["matra", "Sinais de vogal", "A vogal que segue a consoante vira um sinal: antes, depois, acima ou abaixo dela. O sinal ् tira a vogal.", [["का", "kaa", "sinal de आ", "का"], ["कि", "ki", "sinal de इ, escrito antes", "कि"], ["की", "kii", "sinal de ई", "की"], ["कु", "ku", "sinal de उ, embaixo", "कु"], ["के", "ke", "sinal de ए, em cima", "के"], ["को", "ko", "sinal de ओ", "को"], ["कं", "kan", "ponto em cima: som nasal", "कं"], ["क्", "k", "traço embaixo: sem vogal", "क"]]]],
    decks: [
      { id: "deva", t: "Devanágari", c: DEVANAGARI },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["नमस्ते", "olá", "namaste"], ["धन्यवाद", "obrigado", "dhanyavad"], ["हाँ", "sim", "han"], ["नहीं", "não", "nahin"], ["घर", "casa", "ghar"], ["पानी", "água", "pani"], ["रोटी", "pão", "roti"], ["दोस्त", "amigo", "dost"], ["काम", "trabalho", "kam"], ["स्कूल", "escola", "skul"], ["आज", "hoje", "aj"], ["कल", "amanhã; ontem", "kal"], ["सड़क", "rua", "sarak"], ["पैसा", "dinheiro", "paisa"], ["समय", "tempo", "samay"], ["बच्चा", "criança", "bachcha"], ["औरत", "mulher", "aurat"], ["आदमी", "homem", "admi"], ["शहर", "cidade", "shahar"], ["किताब", "livro", "kitab"], ["गाड़ी", "carro", "gari"], ["लेकिन", "mas", "lekin"], ["भी", "também", "bhi"], ["बहुत", "muito", "bahut"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["नाश्ता", "café da manhã", "nashta"], ["खाना", "comida, refeição", "khana"], ["दुकान", "loja", "dukan"], ["टिकट", "passagem", "tikat"], ["यात्रा", "viagem", "yatra"], ["छुट्टी", "folga, férias", "chhutti"], ["रसोई", "cozinha", "rasoi"], ["बाज़ार", "mercado", "bazar"], ["बाएँ", "à esquerda", "baen"], ["दाएँ", "à direita", "daen"], ["पास", "perto", "pas"], ["दूर", "longe", "dur"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["विकास", "desenvolvimento", "vikas"], ["कंपनी", "empresa", "kampani"], ["वेतन", "salário", "vetan"], ["सलाह", "conselho", "salah"], ["सफलता", "sucesso", "saphalta"], ["असफलता", "fracasso", "asaphalta"], ["कोशिश", "tentativa, esforço", "koshish"], ["शायद", "talvez", "shayad"], ["अभी", "agora, ainda", "abhi"], ["वातावरण", "ambiente", "vatavaran"], ["ज़रूरी", "necessário", "zaruri"], ["मुश्किल", "difícil", "mushkil"]] },
      { id: "voc-B2", t: "Vocabulário B2", word: true, lv: 3, c: [["चुनौती", "desafio", "chunauti"], ["समय सीमा", "prazo", "samay sima"], ["क्षेत्र", "área, campo", "kshetra"], ["टिकाऊ", "sustentável, durável", "tikau"], ["उपयोग", "uso", "upyog"], ["ज़ोर देना", "enfatizar", "zor dena"], ["अस्वीकार करना", "rejeitar", "asvikar karna"], ["शर्त", "condição", "shart"], ["अनिवार्य", "obrigatório, indispensável", "anivarya"], ["फिर भी", "mesmo assim", "phir bhi"], ["मुश्किल से", "mal, dificilmente", "mushkil se"], ["अक्सर", "com frequência", "aksar"]] },
      { id: "voc-C1", t: "Vocabulário C1", word: true, lv: 4, c: [["बारीकी", "nuance, detalhe fino", "bariki"], ["परिणाम", "resultado", "parinam"], ["उछाल", "alta súbita", "uchhal"], ["दायित्व", "obrigação, responsabilidade", "dayitva"], ["टालना", "evitar, adiar", "talna"], ["कमज़ोर करना", "enfraquecer", "kamzor karna"], ["अत्यावश्यक", "urgente, imprescindível", "atyavashyak"], ["तुच्छ", "insignificante", "tuchchh"], ["प्राचीन काल में", "outrora, em tempos antigos", "prachin kal men"], ["के फलस्वरूप", "em consequência de", "ke phalsvarup"], ["के हित में", "em prol de", "ke hit men"], ["अतः", "portanto", "atah"]] }
    ],
    units: [
      { id: "hi1", t: "Cumprimentos e होना", sub: "Saudações, verbo ser, ordem da frase, níveis de respeito", g: [
        { t: "Cumprimentos e apresentação", b: "नमस्ते vale para chegar e para sair.", ex: [["नमस्ते! आप कैसे हैं?", "Olá! Como vai o senhor?", "Namaste! Ap kaise hain?"], ["मेरा नाम अना है।", "Meu nome é Ana.", "Mera nam Ana hai."]] },
        { t: "Verbo होना e a ordem da frase", b: "मैं हूँ, तुम हो, आप हैं, वह है, हम हैं, वे हैं. O verbo fica no fim: sujeito, complemento, verbo.", ex: [["मैं छात्र हूँ।", "Sou estudante.", "Main chhatr hun."], ["वह अध्यापक है।", "Ele é professor.", "Vah adhyapak hai."]] },
        { t: "Três níveis de você", b: "तू: íntimo. तुम: informal. आप: respeitoso, com o verbo no plural.", ex: [["आप डॉक्टर हैं।", "O senhor é médico.", "Ap daktar hain."]] }
      ], q: [
        m("Eu sou estudante: मैं छात्र （　）।", ["हूँ", "है", "हैं", "हो"]),
        m("Ele é professor: वह अध्यापक （　）।", ["है", "हूँ", "हो", "हैं"]),
        m("O senhor é médico: आप डॉक्टर （　）।", ["हैं", "है", "हूँ", "हो"]),
        m("Meu nome é Ana: （　） नाम अना है।", ["मेरा", "मैं", "मुझे", "मेरी"]),
        m("Tratamento respeitoso:", ["आप", "तुम", "तू", "वह"]),
        m("Em hindi, o verbo fica", ["no fim da frase", "no começo da frase", "antes do sujeito", "logo depois do sujeito"]),
        o("Sou estudante.", ["मैं", "छात्र", "हूँ"]),
        o("Meu nome é Ana.", ["मेरा", "नाम", "अना", "है"])
      ] },
      { id: "hi2", t: "Gênero, plural e posposições", sub: "Masculino e feminino, plural, में, पर, का", g: [
        { t: "Gênero e plural", b: "Masculino em -ा faz plural em -े: लड़का, लड़के. Feminino em -ी faz plural em -ियाँ: लड़की, लड़कियाँ. O adjetivo concorda. Alguns masculinos em -ा não mudam: पिता (pai), राजा (rei).", ex: [["अच्छा लड़का, अच्छी लड़की", "menino bom, menina boa", "achchha larka, achchhi larki"]] },
        { t: "Posposições", b: "Vêm depois do substantivo: में (em), पर (sobre), से (de, com), को (a, para).", ex: [["किताब मेज़ पर है।", "O livro está sobre a mesa.", "Kitab mez par hai."], ["मैं शहर में रहता हूँ।", "Moro na cidade.", "Main shahar men rahta hun."]] },
        { t: "Posse com का, की, के", b: "Concorda com a coisa possuída: का (masculino), की (feminino), के (plural, ou masculino seguido de posposição: राम के घर में).", ex: [["राम का घर", "a casa de Ram", "Ram ka ghar"], ["राम की बहन", "a irmã de Ram", "Ram ki bahan"]] }
      ], q: [
        m("Meninos:", ["लड़के", "लड़का", "लड़की", "लड़कियाँ"]),
        m("Meninas:", ["लड़कियाँ", "लड़की", "लड़के", "लड़का"]),
        m("Menina boa: （　） लड़की", ["अच्छी", "अच्छा", "अच्छे", "अच्छों"]),
        m("Na cidade: शहर （　）", ["में", "से", "को", "का"]),
        m("Sobre a mesa: मेज़ （　）", ["पर", "से", "को", "का"]),
        m("A casa de Ram: राम （　） घर", ["का", "की", "के", "को"]),
        m("A irmã de Ram: राम （　） बहन", ["की", "का", "के", "को"]),
        o("O livro está sobre a mesa.", ["किताब", "मेज़", "पर", "है"]),
        o("Esta é a casa de Ram.", ["यह", "राम", "का", "घर", "है"])
      ] },
      { id: "hi3", t: "Presente habitual e perguntas", sub: "-ता e -ती, नहीं, palavras interrogativas, gostar", g: [
        { t: "Presente habitual", b: "Radical + ता (masculino singular), ती (feminino, singular ou plural) ou ते (masculino plural e respeito), mais होना.", ex: [["मैं हिंदी बोलता हूँ।", "Falo hindi (homem).", "Main Hindi bolta hun."], ["मैं हिंदी बोलती हूँ।", "Falo hindi (mulher).", "Main Hindi bolti hun."]] },
        { t: "Perguntas e negação", b: "क्या no início faz pergunta de sim ou não; sozinho, também quer dizer o quê: क्या हुआ? (o que aconteceu?). कौन (quem), कहाँ (onde), कब (quando), क्यों (por quê), कैसे (como). नहीं vem antes do verbo, e o auxiliar costuma cair.", ex: [["आप कहाँ रहते हैं?", "Onde o senhor mora?", "Ap kahan rahte hain?"], ["मैं नहीं समझता।", "Não entendo.", "Main nahin samajhta."]] },
        { t: "Gostar", b: "Quem gosta leva को: मुझे é a forma de मैं.", ex: [["मुझे चाय पसंद है।", "Gosto de chá.", "Mujhe chay pasand hai."]] }
      ], q: [
        m("Falo hindi (homem): मैं हिंदी （　） हूँ।", ["बोलता", "बोलती", "बोलते", "बोलना"]),
        m("Falo hindi (mulher): मैं हिंदी （　） हूँ।", ["बोलती", "बोलता", "बोलते", "बोलो"]),
        m("Onde o senhor mora? आप （　） रहते हैं?", ["कहाँ", "कब", "कौन", "क्यों"]),
        m("Não entendo: मैं （　） समझता।", ["नहीं", "मत", "क्या", "भी"]),
        m("Gosto de chá: मुझे चाय （　） है।", ["पसंद", "अच्छा", "पीना", "चाहता"]),
        m("A pergunta de sim ou não começa com", ["क्या", "कौन", "कहाँ", "कब"]),
        o("Falo hindi.", ["मैं", "हिंदी", "बोलता", "हूँ"]),
        o("Onde o senhor mora?", ["आप", "कहाँ", "रहते", "हैं"])
      ] },
      { id: "hi4", t: "A2: agora, passado e futuro", sub: "रहा है, passado com ने, futuro", g: [
        { t: "Ação em curso", b: "Radical + रहा, रही ou रहे, mais होना.", ex: [["मैं पढ़ रहा हूँ।", "Estou lendo (homem).", "Main parh raha hun."]] },
        { t: "Passado e a partícula ने", b: "No passado perfectivo (ação concluída), com verbo transitivo, o sujeito leva ने e o verbo concorda com o objeto; se o objeto leva को, o verbo fica no masculino singular. Com intransitivo, concorda com o sujeito. No passado habitual (imperfeito), não se usa ने: मैं किताब पढ़ता था.", ex: [["मैंने किताब पढ़ी।", "Li o livro.", "Mainne kitab parhi."], ["मैं गया। मैं गई।", "Fui (homem). Fui (mulher).", "Main gaya. Main gai."]] },
        { t: "Futuro", b: "मैं जाऊँगा (homem), जाऊँगी (mulher); वह जाएगा, जाएगी.", ex: [["मैं कल जाऊँगा।", "Irei amanhã.", "Main kal jaunga."]] }
      ], q: [
        m("Estou lendo (homem): मैं पढ़ （　） हूँ।", ["रहा", "रही", "रहे", "रहता"]),
        m("Li o livro: （　） किताब पढ़ी।", ["मैंने", "मैं", "मुझे", "मेरा"]),
        m("Fui (homem): मैं （　）।", ["गया", "गई", "गए", "जाता"]),
        m("Fui (mulher): मैं （　）।", ["गई", "गया", "गए", "जाती"]),
        m("Irei (homem): मैं （　）।", ["जाऊँगा", "जाऊँगी", "जाएगा", "जाएँगे"]),
        m("Ela irá: वह （　）।", ["जाएगी", "जाएगा", "जाऊँगी", "जाएँगे"]),
        o("Li o livro.", ["मैंने", "किताब", "पढ़ी"]),
        o("Irei amanhã.", ["मैं", "कल", "जाऊँगा"], [["कल", "मैं", "जाऊँगा"]])
      ] },
      { id: "hi5", t: "B1: poder, dever e condição", sub: "सकना, चाहिए, पड़ना, अगर … तो", g: [
        { t: "Poder", b: "O verbo principal fica na forma de radical (sem -ना) e सकना é conjugado conforme o sujeito: सकता/सकती/सकते + होना. Ex.: मैं आ सकता हूँ; वह आ सकती है.", ex: [["मैं आ सकता हूँ।", "Posso vir.", "Main a sakta hun."]] },
        { t: "Dever e precisar", b: "चाहिए com infinitivo: deveria. चाहिए com substantivo: precisar de. पड़ना: ser obrigado a.", ex: [["मुझे जाना चाहिए।", "Eu deveria ir.", "Mujhe jana chahie."], ["मुझे जाना पड़ेगा।", "Terei de ir.", "Mujhe jana parega."]] },
        { t: "Condição", b: "अगर abre a condição e तो abre a consequência.", ex: [["अगर बारिश हुई, तो मैं नहीं जाऊँगा।", "Se chover, não irei.", "Agar barish hui, to main nahin jaunga."]] }
      ], q: [
        m("Posso vir (homem): मैं आ （　） हूँ।", ["सकता", "सकती", "सकते", "सकना"]),
        m("Eu deveria ir: मुझे जाना （　）।", ["चाहिए", "सकता", "रहा", "पसंद"]),
        m("Preciso de água: मुझे पानी （　）।", ["चाहिए", "सकता", "रहा", "गया"]),
        m("Terei de ir: मुझे जाना （　）।", ["पड़ेगा", "सकता", "चाहता", "रहा"]),
        m("Se chover, não irei: （　） बारिश हुई, तो मैं नहीं जाऊँगा।", ["अगर", "क्योंकि", "लेकिन", "इसलिए"]),
        m("Porque:", ["क्योंकि", "लेकिन", "अगर", "और"]),
        o("Eu deveria ir.", ["मुझे", "जाना", "चाहिए"]),
        o("Posso vir.", ["मैं", "आ", "सकता", "हूँ"])
      ] },
      { id: "hi6", t: "B2: passiva, causativos e subjuntivo", sub: "जाना como passiva, कराना, subjuntivo, conectores", g: [
        { t: "Voz passiva", b: "Particípio + जाना.", ex: [["यह काम किया गया।", "Este trabalho foi feito.", "Yah kam kiya gaya."]] },
        { t: "Causativos", b: "सीखना (aprender) dá सिखाना (ensinar). करना (fazer) dá कराना ou करवाना (mandar fazer).", ex: [["वह मुझे हिंदी सिखाता है।", "Ele me ensina hindi.", "Vah mujhe Hindi sikhata hai."]] },
        { t: "Subjuntivo e conectores", b: "Depois de चाहना कि, o verbo vai no subjuntivo. हालाँकि (embora), फिर भी (mesmo assim), इसलिए (por isso).", ex: [["मैं चाहता हूँ कि तुम आओ।", "Quero que você venha.", "Main chahta hun ki tum ao."]] }
      ], q: [
        m("Este trabalho foi feito: यह काम किया （　）।", ["गया", "गई", "गए", "जाना"]),
        m("Ensinar:", ["सिखाना", "सीखना", "पढ़ना", "समझना"]),
        m("Mandar fazer:", ["करवाना", "करना", "किया", "करता"]),
        m("Quero que você venha: मैं चाहता हूँ कि तुम （　）।", ["आओ", "आया", "आता", "आना"]),
        m("Embora:", ["हालाँकि", "इसलिए", "क्योंकि", "अगर"]),
        m("Mesmo assim:", ["फिर भी", "इसलिए", "क्योंकि", "जबकि"]),
        m("Por isso:", ["इसलिए", "हालाँकि", "लेकिन", "अगर"]),
        o("Este trabalho foi feito.", ["यह", "काम", "किया", "गया"]),
        o("Quero que você venha.", ["मैं", "चाहता", "हूँ", "कि", "तुम", "आओ"])
      ] },
      { id: "hi7", t: "C1: registros e expressões", sub: "Hindi de base sânscrita e de base persa, partícula जी, expressões idiomáticas", g: [
        { t: "Duas camadas do vocabulário", b: "O registro formal prefere palavras do sânscrito (धन्यवाद, विश्वविद्यालय); a fala do dia a dia usa muitas de origem persa e árabe (शुक्रिया, किताब), além do inglês.", ex: [["धन्यवाद। शुक्रिया।", "Obrigado (formal). Obrigado (coloquial).", "Dhanyavad. Shukriya."]] },
        { t: "Respeito", b: "जी depois do nome, ou junto de हाँ (जी हाँ, हाँ जी), marca respeito; verbos e pronomes vão para o plural.", ex: [["जी हाँ, शर्मा जी आए हैं।", "Sim, senhor, o sr. Sharma chegou.", "Ji han, Sharma ji ae hain."]] },
        { t: "Expressões idiomáticas", b: "नौ दो ग्यारह होना: fugir. आँखों का तारा: pessoa muito querida. दाल में कुछ काला है: há algo suspeito. ईद का चाँद होना: aparecer muito raramente.", ex: [["दाल में कुछ काला है।", "Aí tem coisa.", "Dal men kuchh kala hai."]] }
      ], q: [
        m("नौ दो ग्यारह होना significa", ["fugir", "somar errado", "chegar atrasado", "ficar rico"]),
        m("आँखों का तारा significa", ["pessoa muito querida", "estrela cadente", "pessoa vaidosa", "vista cansada"]),
        m("दाल में कुछ काला है significa", ["há algo suspeito", "a comida queimou", "falta tempero", "está tudo certo"]),
        m("ईद का चाँद होना significa", ["aparecer muito raramente", "ser muito bonito", "jejuar", "chegar cedo"]),
        m("Obrigado, em palavra de origem sânscrita:", ["धन्यवाद", "शुक्रिया", "नमस्ते", "स्वागत"]),
        m("Obrigado, em palavra de origem persa e árabe:", ["शुक्रिया", "धन्यवाद", "नमस्ते", "स्वागत"]),
        m("A partícula de respeito depois do nome é", ["जी", "भी", "ही", "तो"]),
        o("Aí tem coisa.", ["दाल", "में", "कुछ", "काला", "है"]),
        o("Ele é a menina dos meus olhos.", ["वह", "मेरी", "आँखों", "का", "तारा", "है"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "नमस्ते! मेरा नाम अना है। आपका नाम क्या है?", "Olá! Meu nome é Ana. Qual é o seu nome?", "Namaste! Mera nam Ana hai. Apka nam kya hai?"], ["B", "मेरा नाम पेद्रो है। आपसे मिलकर ख़ुशी हुई।", "Meu nome é Pedro. Prazer em conhecê-la.", "Mera nam Pedro hai. Apse milkar khushi hui."], ["A", "आप कहाँ से हैं?", "De onde o senhor é?", "Ap kahan se hain?"], ["B", "मैं ब्राज़ील से हूँ। और आप?", "Sou do Brasil. E a senhora?", "Main Brazil se hun. Aur ap?"], ["A", "मैं दिल्ली से हूँ। क्या आप हिंदी बोलते हैं?", "Sou de Déli. O senhor fala hindi?", "Main Dilli se hun. Kya ap Hindi bolte hain?"], ["B", "जी हाँ, थोड़ी-थोड़ी।", "Sim, um pouco.", "Ji han, thori-thori."]] },
      { t: "Na loja de chá", l: [["A", "नमस्ते, आपको क्या चाहिए?", "Olá, o que o senhor deseja?", "Namaste, apko kya chahie?"], ["B", "एक चाय और दो समोसे, कृपया।", "Um chá e duas samosas, por favor.", "Ek chay aur do samose, kripaya."], ["A", "और कुछ?", "Mais alguma coisa?", "Aur kuchh?"], ["B", "नहीं, बस। कितने पैसे हुए?", "Não, só isso. Quanto deu?", "Nahin, bas. Kitne paise hue?"], ["A", "पचास रुपये।", "Cinquenta rúpias.", "Pachas rupaye."], ["B", "यह लीजिए। धन्यवाद!", "Aqui está. Obrigado!", "Yah lijie. Dhanyavad!"]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O hindi não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler o devanágari, apresentar-se, descrever e perguntar o básico.", u: ["hi1", "hi2", "hi3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado, futuro e ação em curso.", can: "Contar o que fez e o que vai fazer.", u: ["hi4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição.", can: "Dizer o que pode, deve e precisa fazer.", u: ["hi5"] },
      { id: "B2", t: "CEFR B2", spec: "Passiva, causativos e subjuntivo.", can: "Ler notícias e expressar desejo e concessão.", u: ["hi6"] },
      { id: "C1", t: "CEFR C1", spec: "Registros e expressões.", can: "Distinguir o registro formal do coloquial e entender expressões idiomáticas.", u: ["hi7"] }
    ],
    culture: [
      { id: "hi-c1", lv: 0, cat: "lingua", t: "Hindi e urdu", b: "Na fala do dia a dia, hindi e urdu são a mesma língua, o hindustâni. Diferem na escrita, devanágari de um lado e escrita de base árabe do outro, e no vocabulário culto, que o hindi busca no sânscrito e o urdu, no persa e no árabe. O hindi é língua oficial da União Indiana, ao lado do inglês." },
      { id: "hi-c2", lv: 0, cat: "lingua", t: "Respeito na fala", b: "Escolher entre तू, तुम e आप diz muito da relação entre as pessoas. Aos mais velhos acrescenta-se जी ao nome, e o cumprimento नमस्ते vem com as mãos unidas diante do peito." },
      { id: "hi-c3", lv: 0, cat: "regioes", t: "O cinturão do hindi", b: "O hindi predomina no norte e no centro da Índia, em estados como Uttar Pradesh, Bihar, Madhya Pradesh e Rajastão, e convive com falares regionais como o braj, o awadhi e o bhojpuri. A Constituição indiana lista 22 línguas, e no sul predominam as dravídicas, como o tâmil e o télugo." },
      { id: "hi-c4", lv: 0, cat: "folclore", t: "Epopeias, fábulas e festas", b: "O Ramáiana e o Mahabárata são contados e encenados em todo o país. O Panchatantra reúne fábulas de animais com lições práticas. O Diwali, festa das luzes, e o Holi, festa das cores, são as celebrações mais conhecidas." },
      { id: "hi-c5", lv: 0, cat: "religiao", t: "Muitas religiões", b: "No censo de 2011, cerca de 80% dos indianos se declararam hindus e 14%, muçulmanos; há também cristãos, siques, budistas e jainistas. Daí a variedade de cumprimentos: नमस्ते, सलाम e सत श्री अकाल." },
      { id: "hi-c6", lv: 0, cat: "historia", t: "Do sânscrito à independência", b: "O hindi descende do sânscrito por meio das línguas faladas da Índia medieval. O Sultanato de Déli e o Império Mogol trouxeram o persa para a corte. A Índia tornou-se independente em 15 de agosto de 1947, ano da Partição, e a adoção do hindi como língua oficial é lembrada em 14 de setembro." }
    ]
  };
})();
