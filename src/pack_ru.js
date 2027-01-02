/* Kanmon - pacote de russo (indo-europeia, balto-eslava). Escada: CEFR A1 a C1 (exame TORFL, ТРКИ).
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.ru = {
    name: "Russo", native: "Русский", tts: "ru-RU", goal: "CEFR C1 (TORFL)", gate: "ворота", group: "ie", sub: "balto-eslava", re: "[\\u0400-\\u04FF]",
    menu: { alfabeto: "Alfabeto cirílico", trilha: "Trilha A1 a C1", escrita: "Escrita: cirílico" },
    alphaIntro: "O russo usa o alfabeto cirílico, com 33 letras. Algumas são iguais às latinas (А, К, М, О, Т), outras enganam: В soa v, Н soa n, Р soa r, С soa s, У soa u, Х soa como o rr de carro. O o sem acento tônico soa a. Os sinais ъ e ь não têm som próprio: o segundo abranda a consoante anterior.",
    decks: [
      { id: "cyr", t: "Alfabeto cirílico", c: [["А", "a", "vogal"], ["Б", "b", "consoante"], ["В", "v", "consoante"], ["Г", "g", "consoante"], ["Д", "d", "consoante"], ["Е", "ye", "vogal"], ["Ё", "yo", "vogal"], ["Ж", "zh", "consoante: j de janela"], ["З", "z", "consoante"], ["И", "i", "vogal"], ["Й", "y breve", "consoante: i breve"], ["К", "k", "consoante"], ["Л", "l", "consoante"], ["М", "m", "consoante"], ["Н", "n", "consoante"], ["О", "o", "vogal"], ["П", "p", "consoante"], ["Р", "r", "consoante: r vibrante"], ["С", "s", "consoante"], ["Т", "t", "consoante"], ["У", "u", "vogal"], ["Ф", "f", "consoante"], ["Х", "kh", "consoante: rr de carro"], ["Ц", "ts", "consoante"], ["Ч", "ch", "consoante: tch"], ["Ш", "sh", "consoante: x de xícara"], ["Щ", "shch", "consoante: x longo e brando"], ["Ы", "y", "vogal: i feito no fundo da boca"], ["Э", "e", "vogal: é aberto"], ["Ю", "yu", "vogal"], ["Я", "ya", "vogal"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["привет", "olá", "privet"], ["спасибо", "obrigado", "spasibo"], ["пожалуйста", "por favor; de nada", "pozhaluysta"], ["да", "sim", "da"], ["нет", "não", "net"], ["дом", "casa", "dom"], ["вода", "água", "voda"], ["хлеб", "pão", "khleb"], ["друг", "amigo", "drug"], ["работа", "trabalho", "rabota"], ["школа", "escola", "shkola"], ["сегодня", "hoje (o г soa v)", "sevodnya"], ["завтра", "amanhã", "zavtra"], ["вчера", "ontem", "vchera"], ["улица", "rua", "ulitsa"], ["деньги", "dinheiro", "dengi"], ["время", "tempo", "vremya"], ["ребёнок", "criança", "rebyonok"], ["женщина", "mulher", "zhenshchina"], ["мужчина", "homem", "muzhchina"], ["город", "cidade", "gorod"], ["книга", "livro", "kniga"], ["машина", "carro", "mashina"], ["но", "mas", "no"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["завтрак", "café da manhã", "zavtrak"], ["ужин", "jantar", "uzhin"], ["магазин", "loja", "magazin"], ["билет", "passagem, ingresso", "bilet"], ["поездка", "viagem", "poyezdka"], ["отпуск", "férias", "otpusk"], ["кухня", "cozinha", "kukhnya"], ["квартира", "apartamento", "kvartira"], ["слева", "à esquerda", "sleva"], ["справа", "à direita", "sprava"], ["близко", "perto", "blizko"], ["далеко", "longe", "daleko"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["развитие", "desenvolvimento", "razvitiye"], ["компания", "empresa", "kompaniya"], ["зарплата", "salário", "zarplata"], ["инструмент", "ferramenta", "instrument"], ["совет", "conselho", "sovet"], ["успех", "sucesso", "uspekh"], ["неудача", "fracasso", "neudacha"], ["экономить", "economizar", "ekonomit"], ["добиться", "conseguir, alcançar", "dobitsya"], ["может быть", "talvez", "mozhet byt"], ["ещё", "ainda", "yeshchyo"], ["кроме того", "além disso", "krome togo"]] },
      { id: "voc-B2", t: "Vocabulário B2", word: true, lv: 3, c: [["вызов", "desafio", "vyzov"], ["срок", "prazo", "srok"], ["область", "área, campo", "oblast"], ["условие", "condição", "usloviye"], ["устойчивый", "sustentável, estável", "ustoychivyy"], ["использовать", "usar", "ispolzovat"], ["подчеркнуть", "destacar", "podcherknut"], ["отклонить", "rejeitar", "otklonit"], ["необходимый", "necessário", "neobkhodimyy"], ["тем не менее", "não obstante", "tem ne meneye"], ["едва", "mal, quase não", "yedva"], ["часто", "com frequência", "chasto"]] },
      { id: "voc-C1", t: "Vocabulário C1", word: true, lv: 4, c: [["оттенок", "nuance, matiz", "ottenok"], ["последствие", "consequência", "posledstviye"], ["подъём", "ascensão, alta", "podyom"], ["задача", "tarefa", "zadacha"], ["обойти", "contornar", "oboyti"], ["подорвать", "minar", "podorvat"], ["насущный", "premente", "nasushchnyy"], ["незначительный", "insignificante", "neznachitelnyy"], ["некогда", "outrora", "nekogda"], ["вследствие", "em consequência de", "vsledstviye"], ["в пользу", "em prol de", "v polzu"], ["следовательно", "portanto", "sledovatelno"]] }
    ],
    units: [
      { id: "ru1", t: "Cumprimentos e frases sem verbo", sub: "Saudações, ausência de ser e de artigos, gênero", g: [
        { t: "Cumprimentos e apresentação", b: "Здравствуйте é formal; Привет é entre amigos.", ex: [["Здравствуйте! Как дела?", "Olá! Como vai?", "Zdravstvuyte! Kak dela?"], ["Меня зовут Ана.", "Eu me chamo Ana.", "Menya zovut Ana."]] },
        { t: "Sem verbo ser e sem artigos", b: "No presente, o verbo ser não aparece, e não existem artigos. Это apresenta algo: isto é.", ex: [["Я студент.", "Sou estudante.", "Ya student."], ["Это книга.", "Isto é um livro.", "Eto kniga."]] },
        { t: "Gênero pelo final da palavra", b: "Consoante no fim: masculino. -а ou -я: feminino. -о ou -е: neutro. O possessivo concorda: мой, моя, моё. Há exceções: папа (pai) e дядя (tio) são masculinos, e as palavras em -ь podem ser masculinas ou femininas.", ex: [["мой дом, моя книга, моё окно", "minha casa, meu livro, minha janela", "moy dom, moya kniga, moyo okno"]] }
      ], q: [
        m("Eu sou estudante: Я （　）.", ["студент", "есть студент", "быть студент", "студента"]),
        m("Isto é um livro: （　） книга.", ["Это", "Этот", "Эти", "Есть"]),
        m("Eu me chamo Ana: Меня （　） Ана.", ["зовут", "зову", "зовёт", "звать"]),
        m("Meu livro (книга é feminino): （　） книга", ["моя", "мой", "моё", "мои"]),
        m("Minha casa (дом é masculino): （　） дом", ["мой", "моя", "моё", "мои"]),
        m("Cumprimento formal:", ["Здравствуйте", "Привет", "Пока", "Спасибо"]),
        m("Palavra neutra:", ["окно", "книга", "дом", "мама"]),
        o("Eu me chamo Ana.", ["Меня", "зовут", "Ана"]),
        o("Esta é a minha casa.", ["Это", "мой", "дом"])
      ] },
      { id: "ru2", t: "Presente, negação e posse", sub: "Conjugação, не, perguntas, у меня есть", g: [
        { t: "Presente", b: "читать: читаю, читаешь, читает, читаем, читаете, читают. говорить: говорю, говоришь, говорит, говорим, говорите, говорят.", ex: [["Я читаю.", "Eu leio.", "Ya chitayu."], ["Ты говоришь по-русски?", "Você fala russo?", "Ty govorish po-russki?"]] },
        { t: "Negação e perguntas", b: "не vem antes do verbo. кто (quem), что (o quê), где (onde), когда (quando), как (como), почему (por quê).", ex: [["Я не понимаю.", "Não entendo.", "Ya ne ponimayu."], ["Где ты живёшь?", "Onde você mora?", "Gde ty zhivyosh?"]] },
        { t: "Ter", b: "у меня есть: em mim há. Na negação, нет pede genitivo.", ex: [["У меня есть машина.", "Tenho um carro.", "U menya yest mashina."]] }
      ], q: [
        m("Eu leio: Я （　）.", ["читаю", "читаешь", "читает", "читать"]),
        m("Você fala russo? Ты （　） по-русски?", ["говоришь", "говорю", "говорит", "говорят"]),
        m("Não entendo: Я （　） понимаю.", ["не", "нет", "ни", "без"]),
        m("Tenho um carro: У （　） есть машина.", ["меня", "я", "мне", "мой"]),
        m("Onde você mora? （　） ты живёшь?", ["Где", "Кто", "Когда", "Что"]),
        m("Eles leem: Они （　）.", ["читают", "читает", "читаем", "читаете"]),
        o("Não entendo.", ["Я", "не", "понимаю"]),
        o("Tenho um carro.", ["У", "меня", "есть", "машина"])
      ] },
      { id: "ru3", t: "Primeiros casos", sub: "Prepositivo de lugar, acusativo, verbos de movimento", g: [
        { t: "Prepositivo: onde", b: "Depois de в (em) e на (sobre, em), o substantivo termina em -е; as palavras em -ия, -ие e -ий terminam em -ии: в России (na Rússia), в санатории (no sanatório); as em -ь feminino terminam em -и: в тетради (no caderno).", ex: [["Я живу в Москве.", "Moro em Moscou.", "Ya zhivu v Moskve."], ["Я на работе.", "Estou no trabalho.", "Ya na rabote."]] },
        { t: "Acusativo: objeto direto", b: "O feminino em -а passa a -у; o masculino inanimado não muda; o de pessoas e animais fica como o genitivo: я вижу брата (vejo o irmão).", ex: [["Я читаю книгу.", "Leio um livro.", "Ya chitayu knigu."]] },
        { t: "Ir", b: "идти: ir a pé. ехать: ir de transporte. Com в + acusativo, indicam o destino.", ex: [["Я иду в школу.", "Vou à escola.", "Ya idu v shkolu."]] }
      ], q: [
        m("Moro em Moscou: Я живу в （　）.", ["Москве", "Москва", "Москву", "Москвы"]),
        m("Leio um livro: Я читаю （　）.", ["книгу", "книга", "книге", "книги"]),
        m("Vou à escola: Я иду в （　）.", ["школу", "школе", "школа", "школы"]),
        m("Estou na escola: Я в （　）.", ["школе", "школу", "школа", "школы"]),
        m("Ir a pé:", ["идти", "ехать", "жить", "читать"]),
        m("Estou no trabalho: Я на （　）.", ["работе", "работу", "работа", "работы"]),
        o("Moro em Moscou.", ["Я", "живу", "в", "Москве"]),
        o("Leio um livro.", ["Я", "читаю", "книгу"])
      ] },
      { id: "ru4", t: "A2: passado, futuro e aspecto", sub: "Passado em -л, aspecto, буду, dativo", g: [
        { t: "Passado", b: "Concorda em gênero e número: читал (ele), читала (ela), читали (plural).", ex: [["Она читала.", "Ela lia, ela leu.", "Ona chitala."]] },
        { t: "Aspecto e futuro", b: "Imperfectivo: processo ou hábito (читать). Perfectivo: resultado (прочитать). Futuro do imperfectivo: буду + infinitivo.", ex: [["Я прочитал книгу.", "Li o livro até o fim.", "Ya prochital knigu."], ["Я буду читать.", "Vou ler.", "Ya budu chitat."]] },
        { t: "Dativo: gostar e idade", b: "мне (a mim), тебе (a você).", ex: [["Мне нравится музыка.", "Gosto de música.", "Mne nravitsya muzyka."], ["Мне двадцать лет.", "Tenho vinte anos.", "Mne dvadtsat let."]] }
      ], q: [
        m("Ela leu: Она （　）.", ["читала", "читал", "читали", "читает"]),
        m("Li o livro até o fim: Я （　） книгу.", ["прочитал", "читаю", "буду читать", "читать"]),
        m("Vou ler: Я （　） читать.", ["буду", "был", "есть", "будет"]),
        m("Gosto de música: （　） нравится музыка.", ["Мне", "Я", "Меня", "Мой"]),
        m("Tenho vinte anos: Мне двадцать （　）.", ["лет", "год", "года", "годы"]),
        m("Eles trabalharam: Они （　）.", ["работали", "работал", "работала", "работают"]),
        o("Gosto de música.", ["Мне", "нравится", "музыка"], [["музыка", "Мне", "нравится"]]),
        o("Vou ler.", ["Я", "буду", "читать"])
      ] },
      { id: "ru5", t: "B1: genitivo, instrumental e prefixos", sub: "нет + genitivo, с + instrumental, verbos de movimento com prefixo", g: [
        { t: "Genitivo", b: "Ausência (нет), posse e números: 2 a 4 pedem genitivo singular; de 5 em diante, genitivo plural — mas os números terminados em 1 pedem nominativo singular (двадцать один год) e os terminados em 2, 3, 4, genitivo singular (двадцать два года, двадцать три года); já 11 a 14 pedem genitivo plural (одиннадцать лет, двенадцать лет).", ex: [["У меня нет времени.", "Não tenho tempo.", "U menya net vremeni."], ["книга брата", "o livro do irmão", "kniga brata"]] },
        { t: "Instrumental", b: "Companhia, com с, e profissão.", ex: [["Я иду с другом.", "Vou com um amigo.", "Ya idu s drugom."], ["Я работаю врачом.", "Trabalho como médico.", "Ya rabotayu vrachom."]] },
        { t: "Prefixos de movimento", b: "при-: chegar. у-: ir embora. в-: entrar. вы-: sair.", ex: [["Он пришёл.", "Ele chegou.", "On prishyol."], ["Он ушёл.", "Ele foi embora.", "On ushyol."]] }
      ], q: [
        m("Não tenho tempo: У меня нет （　）.", ["времени", "время", "временем", "времена"]),
        m("O livro do irmão: книга （　）", ["брата", "брат", "брату", "братом"]),
        m("Com um amigo: с （　）", ["другом", "друга", "другу", "друг"]),
        m("Cinco irmãos: пять （　）", ["братьев", "брата", "брат", "братья"]),
        m("Ele foi embora: Он （　）.", ["ушёл", "пришёл", "вошёл", "шёл"]),
        m("Ele chegou: Он （　）.", ["пришёл", "ушёл", "вышел", "шёл"]),
        m("Trabalho como médico: Я работаю （　）.", ["врачом", "врач", "врача", "врачу"]),
        o("Não tenho tempo.", ["У", "меня", "нет", "времени"]),
        o("Vou com um amigo.", ["Я", "иду", "с", "другом"])
      ] },
      { id: "ru6", t: "B2: hipótese e orações", sub: "бы, particípios, который, conectores", g: [
        { t: "Hipótese com бы", b: "если бы + passado, … бы + passado.", ex: [["Если бы я знал, я бы пришёл.", "Se eu soubesse, teria vindo.", "Yesli by ya znal, ya by prishyol."]] },
        { t: "который e particípios", b: "который concorda em gênero e número com o antecedente; o caso depende da função na oração relativa. O particípio em -ющий equivale a que + verbo; o gerúndio em -в, a tendo feito; o gerúndio em -я (читая), a fazendo.", ex: [["человек, который живёт здесь", "o homem que mora aqui", "chelovek, kotoryy zhivyot zdes"], ["читающий студент", "o estudante que lê", "chitayushchiy student"]] },
        { t: "Conectores", b: "хотя (embora), несмотря на (apesar de), поэтому (por isso), однако (no entanto).", ex: [["Хотя шёл дождь, мы гуляли.", "Embora chovesse, passeamos.", "Khotya shyol dozhd, my gulyali."]] }
      ], q: [
        m("Se eu soubesse, teria vindo: Если бы я знал, я （　） пришёл.", ["бы", "был", "буду", "же"]),
        m("Embora chovesse: （　） шёл дождь", ["Хотя", "Поэтому", "Чтобы", "Потому"]),
        m("Apesar da chuva: （　） на дождь", ["Несмотря", "Хотя", "Поэтому", "Потому"]),
        m("O homem que mora aqui: человек, （　） живёт здесь", ["который", "которая", "которое", "которые"]),
        m("O estudante que lê: （　） студент", ["читающий", "читая", "читал", "читать"]),
        m("Tendo lido o livro: （　） книгу", ["Прочитав", "Читающий", "Прочитал", "Читать"]),
        m("Por isso:", ["поэтому", "хотя", "однако", "если"]),
        o("O homem que mora aqui.", ["Человек", "который", "живёт", "здесь"], [["Человек", "который", "здесь", "живёт"]]),
        o("Embora chovesse, passeamos.", ["Хотя", "шёл", "дождь", "мы", "гуляли"], [["мы", "гуляли", "Хотя", "шёл", "дождь"]])
      ] },
      { id: "ru7", t: "C1: registro e expressões", sub: "Frases impessoais, diminutivos, estilo oficial, expressões idiomáticas", g: [
        { t: "Frases impessoais", b: "O estado vai no dativo, sem sujeito.", ex: [["Мне холодно.", "Estou com frio.", "Mne kholodno."], ["Мне не спится.", "Não consigo dormir.", "Mne ne spitsya."]] },
        { t: "Diminutivos e estilo oficial", b: "Os sufixos -ик e -ичк- dão tom afetivo: домик, водичка. Em documentos: в соответствии с (de acordo com), в связи с (em razão de).", ex: [["в соответствии с законом", "de acordo com a lei", "v sootvetstvii s zakonom"]] },
        { t: "Expressões idiomáticas", b: "Ни пуха ни пера: boa sorte; responde-se К чёрту! Делать из мухи слона: fazer tempestade em copo d'água. Когда рак на горе свистнет: nunca.", ex: [["Он делает из мухи слона.", "Ele faz tempestade em copo d'água.", "On delayet iz mukhi slona."]] }
      ], q: [
        m("Ни пуха ни пера significa", ["boa sorte", "sem penas", "que pena", "nada feito"]),
        m("Делать из мухи слона significa", ["fazer tempestade em copo d'água", "treinar um elefante", "matar moscas", "trabalhar muito"]),
        m("Когда рак на горе свистнет significa", ["nunca", "ao amanhecer", "quando chover", "muito cedo"]),
        m("Estou com frio: （　） холодно.", ["Мне", "Я", "Меня", "Мой"]),
        m("Diminutivo de дом:", ["домик", "дома", "домой", "домовой"]),
        m("De acordo com a lei: в （　） с законом", ["соответствии", "связи", "течение", "виду"]),
        m("Resposta tradicional a «Ни пуха ни пера»:", ["К чёрту!", "Спасибо!", "Пожалуйста!", "На здоровье!"]),
        o("Não consigo dormir.", ["Мне", "не", "спится"]),
        o("Ele faz tempestade em copo d'água.", ["Он", "делает", "из мухи", "слона"], [["Он", "из мухи", "делает", "слона"]])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "Здравствуйте! Меня зовут Ана. А вас?", "Olá! Eu me chamo Ana. E o senhor?", "Zdravstvuyte! Menya zovut Ana. A vas?"], ["B", "Меня зовут Педро. Очень приятно.", "Eu me chamo Pedro. Muito prazer.", "Menya zovut Pedro. Ochen priyatno."], ["A", "Откуда вы?", "De onde o senhor é?", "Otkuda vy?"], ["B", "Я из Бразилии. А вы?", "Sou do Brasil. E a senhora?", "Ya iz Brazilii. A vy?"], ["A", "Я из России. Вы хорошо говорите по-русски!", "Sou da Rússia. O senhor fala bem russo!", "Ya iz Rossii. Vy khorosho govorite po-russki!"], ["B", "Спасибо. Я учу русский язык.", "Obrigado. Estou aprendendo russo.", "Spasibo. Ya uchu russkiy yazyk."]] },
      { t: "No café", l: [["A", "Добрый день! Что вы хотите?", "Boa tarde! O que deseja?", "Dobryy den! Chto vy khotite?"], ["B", "Кофе и пирожок, пожалуйста.", "Um café e um pãozinho recheado, por favor.", "Kofe i pirozhok, pozhaluysta."], ["A", "Что-нибудь ещё?", "Mais alguma coisa?", "Chto-nibud yeshchyo?"], ["B", "Нет, спасибо. Сколько стоит?", "Não, obrigado. Quanto custa?", "Net, spasibo. Skolko stoit?"], ["A", "Триста рублей.", "Trezentos rublos.", "Trista rubley."], ["B", "Вот, пожалуйста. Спасибо!", "Aqui está. Obrigado!", "Vot, pozhaluysta. Spasibo!"]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "Nível elementar do TORFL (ТЭУ).", can: "Ler o cirílico, apresentar-se e dizer onde mora e o que tem.", u: ["ru1", "ru2", "ru3"] },
      { id: "A2", t: "CEFR A2", spec: "Nível básico do TORFL (ТБУ).", can: "Falar do passado e do futuro e dizer do que gosta.", u: ["ru4"] },
      { id: "B1", t: "CEFR B1", spec: "TORFL-I, pedido para estudar em universidades russas.", can: "Usar os casos mais frequentes e os verbos de movimento.", u: ["ru5"] },
      { id: "B2", t: "CEFR B2", spec: "TORFL-II.", can: "Formular hipóteses e ligar orações.", u: ["ru6"] },
      { id: "C1", t: "CEFR C1", spec: "TORFL-III.", can: "Reconhecer registros e expressões idiomáticas.", u: ["ru7"] }
    ],
    culture: [
      { id: "ru-c1", lv: 0, cat: "lingua", t: "O russo e o cirílico", b: "O russo é a língua eslava com mais falantes e serve de língua comum em boa parte da Ásia Central e do Cáucaso. O alfabeto cirílico surgiu no fim do século IX, no Império Búlgaro, entre os discípulos de Cirilo e Metódio." },
      { id: "ru-c2", lv: 0, cat: "lingua", t: "ты, вы e o patronímico", b: "вы é o tratamento formal e também o plural. Em situação formal, chama-se a pessoa pelo nome e pelo patronímico, formado do nome do pai: Иван Петрович é Ivan, filho de Pyotr." },
      { id: "ru-c3", lv: 0, cat: "regioes", t: "Um país de onze fusos", b: "A Rússia se estende por onze fusos horários, mas o russo varia pouco de região para região. No norte, o o átono se pronuncia o; no centro e no sul, soa a, como no padrão de Moscou. Dentro do país falam-se mais de cem outras línguas, como o tártaro e o checheno." },
      { id: "ru-c4", lv: 0, cat: "folclore", t: "Baba-Iagá e o Ano-Novo", b: "Nos contos russos, Baba-Iagá é a bruxa que mora numa cabana sobre pés de galinha, e o Pássaro de Fogo traz sorte e perigo a quem o captura. A maior festa do ano é o Ano-Novo, com o Vovô Gelo e a neta Snegúrotchka; a Máslenitsa, com panquecas, despede o inverno." },
      { id: "ru-c5", lv: 0, cat: "religiao", t: "Ortodoxia e diversidade", b: "Em 988, o príncipe Vladimir adotou o cristianismo de Bizâncio. A Igreja Ortodoxa Russa segue o calendário juliano, e o Natal cai em 7 de janeiro. O país tem também regiões de maioria muçulmana, como o Tartaristão, e de forte tradição budista, como a Buriácia." },
      { id: "ru-c6", lv: 0, cat: "historia", t: "Da Rus a 1991", b: "A Rus de Kiev formou-se no século IX. O domínio mongol durou de cerca de 1240 a 1480. Pedro, o Grande, simplificou o alfabeto em 1708. A Revolução de 1917 levou à União Soviética, que existiu de 1922 a 1991." }
    ]
  };
})();
