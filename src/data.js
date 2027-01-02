/* Kanmon - conteúdo-base de japonês, mandarim e coreano (nível inicial): decks, portões, questões e diálogos.
   Questão "m": a primeira opção é a correta (o motor embaralha). Questão "o": palavras na ordem correta. */
const DATA = {
  start: "2027-01-04",
  weeks: [
    ["Hiragana: leitura cronometrada, sons sonoros e contraídos", "Novo Curso HSK 1, lições 1 a 8", "Vogais e consoantes básicas"],
    ["Katakana; revisão das lições 1 e 2", "Novo Curso HSK 1, lições 9 a 15", "Aspiradas, tensas e vogais compostas"],
    ["Revisão das lições 3 e 4; teste das lições 1 a 4", "Novo Curso HSK 2, lições 1 a 4", "Consoante final e ligação de sons"],
    ["Lição 5; primeiros kanji", "Novo Curso HSK 2, lições 5 a 8", "Teste de leitura; 이에요/예요 e 은/는"],
    ["Lição 6", "Novo Curso HSK 2, lições 9 a 12", "이/가; 있어요/없어요; 이, 그, 저"],
    ["Lição 7", "Novo Curso HSK 2, lições 13 a 15; teste do HSK 2", "을/를 e o presente polido"],
    ["Lição 8", "HSK 3: 60 palavras; 把 e complementos de direção", "Lugar com 에 e 에서; ir e vir"],
    ["Lição 9", "HSK 3: 60 palavras; 越来越, 一边…一边", "Números sino-coreanos, datas e preços"],
    ["Revisão das lições 5 a 9", "Revisão das 120 palavras e dos erros", "Revisão e leitura em voz alta"],
    ["Lição 10", "HSK 3: 60 palavras; 如果…就, 只要…就", "Números nativos, contadores e horas"],
    ["Lição 11", "HSK 3: 60 palavras; 才 e 就, 一…就", "Negação com 안; 하고"],
    ["Lição 12; teste das lições 1 a 12", "HSK 3: 60 palavras; 被; teste parcial", "Passado; teste final do ciclo"]
  ],
  kanaRows: ["a i u e o", "ka ki ku ke ko", "sa shi su se so", "ta chi tsu te to", "na ni nu ne no", "ha hi fu he ho", "ma mi mu me mo", "ya - yu - yo", "ra ri ru re ro", "wa - - - o", "n - - - -"],
  hira: ["あいうえお", "かきくけこ", "さしすせそ", "たちつてと", "なにぬねの", "はひふへほ", "まみむめも", "や-ゆ-よ", "らりるれろ", "わ---を", "ん----"],
  kata: ["アイウエオ", "カキクケコ", "サシスセソ", "タチツテト", "ナニヌネノ", "ハヒフヘホ", "マミムメモ", "ヤ-ユ-ヨ", "ラリルレロ", "ワ---ヲ", "ン----"],

  ja: {
    name: "Japonês", native: "日本語", tts: "ja-JP", goal: "JLPT N5", gate: "かんもん",
    decks: [
      { id: "hira", t: "Hiragana", kana: "hira" },
      { id: "kata", t: "Katakana", kana: "kata" },
      { id: "kanji", t: "Primeiros kanji", c: [["一", "いち", "um"], ["二", "に", "dois"], ["三", "さん", "três"], ["四", "よん", "quatro"], ["五", "ご", "cinco"], ["六", "ろく", "seis"], ["七", "なな", "sete"], ["八", "はち", "oito"], ["九", "きゅう", "nove"], ["十", "じゅう", "dez"], ["百", "ひゃく", "cem"], ["千", "せん", "mil"], ["万", "まん", "dez mil"], ["円", "えん", "iene"], ["時", "じ", "hora"], ["分", "ふん", "minuto"], ["半", "はん", "meia"], ["日", "にち", "dia, sol"], ["月", "げつ", "lua, mês"], ["火", "か", "fogo"], ["水", "すい", "água"], ["木", "もく", "árvore"], ["金", "きん", "ouro"], ["土", "ど", "terra"]] },
      { id: "voc", t: "Vocabulário das lições 1 a 4", word: true, c: [["わたし", "eu"], ["がくせい", "estudante"], ["せんせい", "professor"], ["かいしゃいん", "funcionário de empresa"], ["いしゃ", "médico"], ["だいがく", "universidade"], ["びょういん", "hospital"], ["ほん", "livro"], ["じしょ", "dicionário"], ["ざっし", "revista"], ["かさ", "guarda-chuva"], ["かばん", "bolsa"], ["とけい", "relógio"], ["くるま", "carro"], ["きょうしつ", "sala de aula"], ["しょくどう", "refeitório"], ["うけつけ", "recepção"], ["ぎんこう", "banco"], ["としょかん", "biblioteca"], ["おきます", "acordar"], ["ねます", "dormir"], ["はたらきます", "trabalhar"], ["やすみます", "descansar"], ["べんきょうします", "estudar"]] }
    ],
    units: [
      { id: "ja1", t: "Kana", sub: "Os dois silabários e seus sinais derivados", g: [
        { t: "Três escritas em uma frase", b: "Hiragana escreve a gramática (partículas e terminações), katakana escreve o que é estrangeiro e kanji carrega o significado. Hiragana e katakana têm os mesmos sons.", ex: [["わたしは ブラジルの 学生 です。", "Eu sou um estudante do Brasil."]] },
        { t: "Sons sonoros e contraídos", b: "Dois tracinhos tornam a consoante sonora (か vira が). O círculo só existe na linha do h e faz p (は vira ぱ). Um sinal da coluna i mais や, ゆ ou よ pequeno forma uma sílaba só.", ex: [["きょう", "hoje (kyō)"], ["びょういん", "hospital (byōin)"]] },
        { t: "Consoante dupla e vogal longa", b: "O っ pequeno é uma pausa de um tempo que dobra a consoante seguinte. A vogal longa dura dois tempos: em hiragana, em geral ō se escreve おう e ē se escreve えい, mas há também おお (おおきい) e ええ (おねえさん). No katakana, a vogal longa é geralmente escrita com ー.", ex: [["ざっし", "revista (zasshi)"], ["せんせい", "professor (sensē)"], ["コーヒー", "café"]] },
        { t: "は, へ e を como partículas", b: "Como partícula, は se lê wa, へ se lê e, e を se lê o. Em こんにちは, o は também se lê wa, mas é uma saudação fixa, não uma partícula.", ex: [["こんにちは。", "Olá. (konnichiwa)"]] }
      ], q: [
        { k: "m", q: "Qual destes é o katakana de shi?", o: ["シ", "ツ", "ソ", "ン"], e: "Em シ os tracinhos ficam deitados e o traço longo sobe. Em ツ eles ficam em pé e o traço desce." },
        { k: "m", q: "Como se lê は em わたしは?", o: ["wa", "ha", "ba", "e"], e: "É a partícula de tópico." },
        { k: "m", q: "Qual é a grafia de hospital?", o: ["びょういん", "びよういん", "びょいん", "ひょういん"], e: "O ょ é pequeno; びよういん é salão de beleza." },
        { k: "m", q: "Quantos tempos tem がっこう?", o: ["4", "3", "2", "5"], e: "が・っ・こ・う. O っ e a vogal longa contam um tempo cada." },
        { k: "m", q: "O que significa コンピューター?", o: ["computador", "companhia", "cupom", "compasso"], e: "" },
        { k: "m", q: "Qual é o hiragana de gakusei?", o: ["がくせい", "かくせい", "がくせえ", "がっせい"], e: "ē se escreve えい." },
        { k: "m", q: "Qual destes é nu?", o: ["ぬ", "め", "ね", "れ"], e: "ぬ tem a volta no fim; め não tem." },
        { k: "m", q: "Como se escreve Brasil?", o: ["ブラジル", "プラジル", "ブラシル", "ブラジレ"], e: "" }
      ] },
      { id: "ja2", t: "Lição 1", sub: "Apresentar-se: N1 は N2 です", g: [
        { t: "N1 は N2 です", b: "は marca o tópico e です fecha a frase em estilo polido. Não há flexão de pessoa. Negação: じゃ ありません. Pergunta: acrescente か.", ex: [["わたしは がくせい です。", "Eu sou estudante."], ["サントスさんは がくせい じゃ ありません。", "O Sr. Santos não é estudante."], ["あの ひとは だれ ですか。", "Quem é aquela pessoa?"]] },
        { t: "も (também)", b: "も substitui は quando a informação se repete.", ex: [["ミラーさんも かいしゃいん です。", "O Sr. Miller também é funcionário de empresa."]] },
        { t: "N1 の N2", b: "O que especifica vem antes: empresa の funcionário.", ex: [["ミラーさんは IMCの しゃいん です。", "O Sr. Miller é funcionário da IMC."]] },
        { t: "さん, idade e origem", b: "さん acompanha o nome dos outros, nunca o seu. Idade: número + さい (mas 20 anos é はたち). Nacionalidade: país + じん.", ex: [["ブラジルから きました。", "Vim do Brasil."], ["なんさい ですか。", "Quantos anos você tem?"]] }
      ], q: [
        { k: "m", q: "わたし（　）ブラジルじん です。", o: ["は", "の", "か", "を"], e: "は marca o tópico." },
        { k: "m", q: "サントスさん（　）かいしゃいん です。 [ele também]", o: ["も", "は", "の", "か"], e: "" },
        { k: "m", q: "ワンさんは びょういん（　）いしゃ です。", o: ["の", "は", "も", "に"], e: "Médico do hospital: o lugar especifica." },
        { k: "m", q: "Negue: わたしは いしゃ です。", o: ["わたしは いしゃ じゃ ありません。", "わたしは いしゃ ません。", "わたしは いしゃ ですか。", "わたしも いしゃ です。"], e: "" },
        { k: "m", q: "Qual frase está errada?", o: ["わたしは ペドロさん です。", "あの ひとは ミラーさん です。", "わたしは ペドロ です。", "ミラーさんは アメリカじん です。"], e: "さん não se usa com o próprio nome." },
        { k: "o", q: "Quem é aquela pessoa?", w: ["あの ひと", "は", "だれ", "です", "か"] },
        { k: "o", q: "O Sr. Miller é funcionário da IMC.", w: ["ミラーさん", "は", "IMC", "の", "しゃいん", "です"] },
        { k: "o", q: "Vim do Brasil.", w: ["ブラジル", "から", "きました"] }
      ] },
      { id: "ja3", t: "Lições 2 e 3", sub: "Isto, isso, aquilo; lugares e preços", g: [
        { t: "こ, そ, あ, ど", b: "こ: perto de quem fala. そ: perto de quem ouve. あ: longe dos dois. ど: pergunta. これ fica sozinho; この exige substantivo.", ex: [["これは じしょ です。", "Isto é um dicionário."], ["この ほんは わたしの です。", "Este livro é meu."]] },
        { t: "の para assunto e para dono", b: "なんの pergunta o assunto; だれの pergunta o dono. O substantivo pode ser omitido depois de の.", ex: [["これは コンピューターの ほん です。", "Este é um livro de informática."], ["この かばんは だれの ですか。", "De quem é esta bolsa?"]] },
        { t: "ここ, そこ, あそこ, どこ", b: "N は lugar です localiza coisas e pessoas. どちら é a forma polida e também pergunta país e empresa.", ex: [["トイレは あそこ です。", "O banheiro é lá."], ["おくには どちら ですか。", "De que país você é?"]] },
        { t: "Números grandes e preços", b: "300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3.000 さんぜん, 8.000 はっせん. 10.000 é いちまん.", ex: [["この とけいは いくら ですか。", "Quanto custa este relógio?"], ["じゃ、これを ください。", "Então, vou levar este."]] }
      ], q: [
        { k: "m", q: "[na sua mão]（　）は わたしの かばん です。", o: ["これ", "それ", "あれ", "この"], e: "" },
        { k: "m", q: "[perto de você]（　）ほんは わたしの です。", o: ["この", "これ", "それ", "あれ"], e: "Antes de substantivo usa-se この." },
        { k: "m", q: "それは（　）ほん ですか。 … くるまの ほん です。", o: ["なんの", "だれの", "どこ", "なん"], e: "なんの pergunta o assunto." },
        { k: "m", q: "Como se lê 300?", o: ["さんびゃく", "さんひゃく", "さんぴゃく", "みひゃく"], e: "" },
        { k: "m", q: "Como se lê 8.000?", o: ["はっせん", "はちせん", "はっぜん", "やせん"], e: "" },
        { k: "m", q: "おくには（　）ですか。", o: ["どちら", "だれ", "なん", "いくら"], e: "" },
        { k: "o", q: "Quanto custa este relógio?", w: ["この", "とけい", "は", "いくら", "です", "か"] },
        { k: "o", q: "O banheiro é lá.", w: ["トイレ", "は", "あそこ", "です"] }
      ] },
      { id: "ja4", t: "Lição 4", sub: "Horas e os primeiros verbos", g: [
        { t: "As horas", b: "4h よじ, 7h しちじ, 9h くじ. Minutos: ふん vira ぷん depois de 1, 3, 4, 6, 8 e 10. Meia hora: はん.", ex: [["いま なんじ ですか。", "Que horas são agora?"], ["しちじはん です。", "São 7h30."]] },
        { t: "O verbo em ます", b: "Quatro terminações: ます (presente e futuro), ません (negativo), ました (passado), ませんでした (passado negativo). O radical não muda.", ex: [["きのう べんきょうしました。", "Ontem estudei."], ["あした はたらきません。", "Amanhã não trabalho."]] },
        { t: "に, から, まで, と", b: "に marca a hora exata e não se usa com きょう, あした, きのう, まいあさ. から e まで marcam início e fim. と une dois substantivos.", ex: [["6じに おきます。", "Acordo às 6h."], ["9じから 5じまで はたらきます。", "Trabalho das 9h às 5h."], ["やすみは どようびと にちようび です。", "A folga é sábado e domingo."]] }
      ], q: [
        { k: "m", q: "Como se lê 4h?", o: ["よじ", "よんじ", "しじ", "よっじ"], e: "" },
        { k: "m", q: "Como se lê 9h?", o: ["くじ", "きゅうじ", "ここのじ", "くうじ"], e: "" },
        { k: "m", q: "Passado negativo de はたらきます:", o: ["はたらきませんでした", "はたらきません", "はたらきました", "はたらきませんでしたか"], e: "" },
        { k: "m", q: "まいあさ 4じ（　）おきます。", o: ["に", "から", "と", "は"], e: "" },
        { k: "m", q: "あした（　）はたらきません。", o: ["nada", "に", "まで", "と"], e: "あした é tempo relativo e não leva に." },
        { k: "m", q: "Como se lê 10 minutos?", o: ["じゅっぷん", "じゅうふん", "じゅうぷん", "とおふん"], e: "" },
        { k: "o", q: "Trabalho das 9h às 5h.", w: ["9じ", "から", "5じ", "まで", "はたらきます"] },
        { k: "o", q: "Ontem eu não estudei.", w: ["きのう", "べんきょうしません", "でした"] }
      ] }
    ],
    dialogs: [
      { t: "Primeiro encontro", l: [["A", "はじめまして。ミラー です。", "Muito prazer. Sou Miller."], ["B", "はじめまして。ペドロ です。ブラジルから きました。", "Muito prazer. Sou Pedro. Vim do Brasil."], ["A", "ペドロさんは かいしゃいん ですか。", "Você é funcionário de empresa?"], ["B", "いいえ、だいがくの がくせい です。", "Não, sou estudante de universidade."], ["A", "そうですか。どうぞ よろしく。", "Ah, é? Prazer em conhecer."], ["B", "どうぞ よろしく おねがいします。", "Conto com você."]] },
      { t: "Na loja de departamentos", l: [["B", "すみません。とけいうりばは どこ ですか。", "Com licença, onde fica a seção de relógios?"], ["A", "3がい です。", "No 3º andar."], ["B", "この とけいは いくら ですか。", "Quanto custa este relógio?"], ["A", "18,600えん です。", "18.600 ienes."], ["B", "じゃ、これを ください。", "Então, vou levar este."], ["A", "ありがとう ございます。", "Muito obrigado."]] },
      { t: "A rotina", l: [["A", "ペドロさんは まいあさ なんじに おきますか。", "A que horas você acorda todo dia?"], ["B", "4じに おきます。", "Acordo às 4h."], ["A", "はやい ですね。なんじから べんきょうしますか。", "Que cedo! A partir de que horas você estuda?"], ["B", "5じから 11じまで べんきょうします。", "Estudo das 5h às 11h."], ["A", "にちようびも べんきょうしますか。", "Estuda no domingo também?"], ["B", "いいえ、にちようびは やすみます。", "Não, no domingo eu descanso."]] }
    ]
  },

  zh: {
    name: "Mandarim", native: "中文", tts: "zh-CN", goal: "HSK 3 (formato 3.0)", gate: "guānmén",
    decks: [
      { id: "hanzi", t: "Caracteres do nível 1", c: [["我", "wǒ", "eu"], ["你", "nǐ", "você"], ["他", "tā", "ele"], ["她", "tā", "ela"], ["们", "men", "plural de pessoas"], ["是", "shì", "ser"], ["不", "bù", "não"], ["有", "yǒu", "ter"], ["在", "zài", "estar em"], ["人", "rén", "pessoa"], ["中", "zhōng", "meio"], ["国", "guó", "país"], ["大", "dà", "grande"], ["小", "xiǎo", "pequeno"], ["好", "hǎo", "bom"], ["学", "xué", "estudar"], ["生", "shēng", "nascer, aluno"], ["老", "lǎo", "velho"], ["师", "shī", "mestre"], ["文", "wén", "escrita"], ["叫", "jiào", "chamar-se"], ["吗", "ma", "partícula de pergunta"], ["的", "de", "partícula de posse"], ["了", "le", "partícula de mudança"], ["很", "hěn", "muito"], ["想", "xiǎng", "querer"], ["去", "qù", "ir"], ["来", "lái", "vir"], ["吃", "chī", "comer"], ["喝", "hē", "beber"], ["看", "kàn", "ver"], ["说", "shuō", "falar"], ["今", "jīn", "atual"], ["天", "tiān", "dia, céu"], ["年", "nián", "ano"], ["月", "yuè", "mês"], ["日", "rì", "dia"], ["家", "jiā", "casa"], ["钱", "qián", "dinheiro"], ["多", "duō", "muito, quanto"]] },
      { id: "voc", t: "Vocabulário básico", word: true, c: [["你好", "olá", "nǐ hǎo"], ["谢谢", "obrigado", "xièxie"], ["再见", "tchau", "zàijiàn"], ["老师", "professor", "lǎoshī"], ["学生", "estudante", "xuésheng"], ["朋友", "amigo", "péngyou"], ["中国", "China", "Zhōngguó"], ["巴西", "Brasil", "Bāxī"], ["中文", "língua chinesa", "Zhōngwén"], ["名字", "nome", "míngzi"], ["今天", "hoje", "jīntiān"], ["明天", "amanhã", "míngtiān"], ["昨天", "ontem", "zuótiān"], ["现在", "agora", "xiànzài"], ["学校", "escola", "xuéxiào"], ["医院", "hospital", "yīyuàn"], ["手机", "celular", "shǒujī"], ["电影", "filme", "diànyǐng"], ["工作", "trabalhar", "gōngzuò"], ["学习", "estudar", "xuéxí"], ["喜欢", "gostar", "xǐhuan"], ["便宜", "barato", "piányi"], ["奶茶", "chá com leite", "nǎichá"], ["多少钱", "quanto custa", "duōshao qián"]] }
    ],
    units: [
      { id: "zh1", t: "HSK 1: a frase básica", sub: "是, 的, 吗, 有, 呢 e classificadores", g: [
        { t: "Ordem da frase", b: "Sujeito, verbo, objeto, como em português. O verbo não se flexiona. A negação com 不 vem antes do verbo.", ex: [["我是巴西人。", "Eu sou brasileiro.", "Wǒ shì Bāxī rén."], ["我不是老师。", "Eu não sou professor.", "Wǒ bú shì lǎoshī."]] },
        { t: "吗 e 呢", b: "吗 no fim transforma a frase em pergunta de sim ou não. 呢 devolve a pergunta: e você?", ex: [["你是学生吗？", "Você é estudante?", "Nǐ shì xuésheng ma?"], ["我很好，你呢？", "Estou bem, e você?", "Wǒ hěn hǎo, nǐ ne?"]] },
        { t: "的 e 有", b: "的 marca posse: dono + 的 + coisa. 有 é ter; sua negação é 没有, nunca 不有.", ex: [["这是我的手机。", "Este é o meu celular.", "Zhè shì wǒ de shǒujī."], ["我没有孩子。", "Não tenho filhos.", "Wǒ méiyǒu háizi."]] },
        { t: "Classificadores", b: "Entre o número e o substantivo entra um classificador: 个 é o geral, 杯 para copos, 本 para livros, 块 para dinheiro. Dois, antes de classificador, é 两.", ex: [["我有两个孩子。", "Tenho dois filhos.", "Wǒ yǒu liǎng ge háizi."], ["一杯茶", "um copo de chá", "yì bēi chá"]] }
      ], q: [
        { k: "m", q: "你是中国人（　）？", o: ["吗", "呢", "的", "了"], e: "" },
        { k: "m", q: "我很好，你（　）？", o: ["呢", "吗", "吧", "的"], e: "" },
        { k: "m", q: "这是我（　）手机。", o: ["的", "了", "是", "有"], e: "" },
        { k: "m", q: "Negação correta de 我有手机:", o: ["我没有手机。", "我不有手机。", "我有不手机。", "我没是手机。"], e: "有 se nega com 没." },
        { k: "m", q: "三（　）书", o: ["本", "个", "杯", "块"], e: "本 conta livros." },
        { k: "m", q: "Como se diz dois filhos?", o: ["两个孩子", "二个孩子", "两孩子", "二孩子个"], e: "Antes de classificador usa-se 两." },
        { k: "o", q: "Eu não sou professor.", w: ["我", "不", "是", "老师"] },
        { k: "o", q: "Como você se chama?", w: ["你", "叫", "什么", "名字"], a: [["你", "名字", "叫", "什么"]] }
      ] },
      { id: "zh2", t: "HSK 1: tempo, lugar e vontade", sub: "Ordem dos advérbios, 在, verbos modais, 了", g: [
        { t: "Tempo e lugar antes do verbo", b: "A ordem básica é sujeito + tempo + lugar + verbo, mas o tempo também pode abrir a frase, antes do sujeito (ex.: 明天我在学校学习). Tempo e lugar normalmente vêm antes do verbo; há exceções, como 住 + 在 + lugar (ex.: 我住在北京).", ex: [["我明天上午在学校学习。", "Amanhã de manhã estudo na escola.", "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí."]] },
        { t: "会, 想, 能, 要, 可以", b: "会: saber fazer, porque aprendeu. 想: ter vontade. 能: ter condição. 要: querer com decisão; pedir. 可以: ser permitido.", ex: [["我会说中文。", "Sei falar chinês.", "Wǒ huì shuō Zhōngwén."], ["这儿可以打电话吗？", "Pode telefonar aqui?", "Zhèr kěyǐ dǎ diànhuà ma?"]] },
        { t: "了", b: "No fim da frase, 了 marca mudança de situação. Depois do verbo, marca ação concluída. 太…了 intensifica.", ex: [["昨天下雪了。", "Ontem nevou.", "Zuótiān xià xuě le."], ["我看了一个电影。", "Assisti a um filme.", "Wǒ kàn le yí ge diànyǐng."], ["太贵了！", "Caro demais!", "Tài guì le!"]] },
        { t: "在 e 正在", b: "在 + lugar localiza. 在 ou 正在 antes do verbo indica ação em andamento.", ex: [["我爸爸在医院工作。", "Meu pai trabalha no hospital.", "Wǒ bàba zài yīyuàn gōngzuò."], ["我在看书呢。", "Estou lendo.", "Wǒ zài kàn shū ne."]] }
      ], q: [
        { k: "m", q: "我（　）说中文。 [aprendi]", o: ["会", "想", "要", "在"], e: "" },
        { k: "m", q: "这儿（　）打电话吗？ [é permitido?]", o: ["可以", "会", "想", "太"], e: "" },
        { k: "m", q: "太贵（　）！", o: ["了", "吗", "的", "呢"], e: "" },
        { k: "m", q: "Qual ordem está correta?", o: ["我明天在学校学习。", "我学习在学校明天。", "我在学校学习明天。", "明天学习我在学校。"], e: "Tempo e lugar vêm antes do verbo." },
        { k: "m", q: "我们（　）是学生。 [todos]", o: ["都", "也", "很", "太"], e: "也 seria também." },
        { k: "o", q: "Saio do trabalho às 6h30 da noite.", w: ["我", "晚上", "六点半", "下班"], a: [["晚上", "我", "六点半", "下班"]] },
        { k: "o", q: "Meu pai também trabalha no hospital.", w: ["我爸爸", "也", "在", "医院", "工作"] },
        { k: "o", q: "Assisti a um filme.", w: ["我", "看", "了", "一个", "电影"] }
      ] },
      { id: "zh3", t: "HSK 2: experiência e comparação", sub: "过, 比, 没有, 最, 离, conectores", g: [
        { t: "过: já fiz alguma vez", b: "Verbo + 过 fala de experiência. A negação é 没 + verbo + 过.", ex: [["我去过北京。", "Já fui a Pequim.", "Wǒ qù guo Běijīng."], ["我没吃过北京烤鸭。", "Nunca comi pato de Pequim.", "Wǒ méi chī guo Běijīng kǎoyā."]] },
        { t: "Comparação", b: "A 比 B + adjetivo: A é mais que B (sem 很, 非常 ou 太 antes do adjetivo). Para muito mais, adjetivo + 多了. A 没有 B + adjetivo: A não é tão quanto B. 最 é o superlativo.", ex: [["今天比昨天冷。", "Hoje está mais frio que ontem.", "Jīntiān bǐ zuótiān lěng."], ["这里比北京冷多了。", "Aqui é muito mais frio que em Pequim.", "Zhèlǐ bǐ Běijīng lěng duō le."], ["他没有我高。", "Ele não é tão alto quanto eu.", "Tā méiyǒu wǒ gāo."]] },
        { t: "离: distância", b: "A 离 B + 近 ou 远.", ex: [["我家离大学很近。", "Minha casa fica perto da universidade.", "Wǒ jiā lí dàxué hěn jìn."]] },
        { t: "因为…所以 e 虽然…但是", b: "Causa e consequência; concessão e contraste. Os dois membros de cada par costumam aparecer juntos.", ex: [["因为下雨，所以我没去。", "Como choveu, não fui.", "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù."], ["虽然中文很难，但是我很喜欢。", "Embora o chinês seja difícil, eu gosto muito.", "Suīrán Zhōngwén hěn nán, dànshì wǒ hěn xǐhuan."]] }
      ], q: [
        { k: "m", q: "我去（　）北京。 [experiência]", o: ["过", "着", "的", "得"], e: "" },
        { k: "m", q: "今天（　）昨天冷。", o: ["比", "没", "离", "最"], e: "" },
        { k: "m", q: "我家（　）大学很近。", o: ["离", "比", "从", "在"], e: "" },
        { k: "m", q: "（　）下雨，所以我没去。", o: ["因为", "虽然", "但是", "还是"], e: "" },
        { k: "m", q: "Qual frase está correta?", o: ["他没有我高。", "他不比高我。", "他没有高我。", "他比我不高很。"], e: "" },
        { k: "m", q: "你喝茶（　）喝咖啡？", o: ["还是", "或者", "因为", "比"], e: "Em pergunta de alternativa usa-se 还是." },
        { k: "o", q: "Aqui é muito mais frio que em Pequim.", w: ["这里", "比", "北京", "冷", "多了"] },
        { k: "o", q: "O que eu mais gosto é de comer comida chinesa.", w: ["我", "最", "喜欢", "吃", "中国菜"] }
      ] },
      { id: "zh4", t: "HSK 2: complementos", sub: "得, resultado, direção, duração, 一…就, 是…的", g: [
        { t: "得: como a ação é feita", b: "Verbo + 得 + adjetivo. Com objeto, repete-se o verbo ou adianta-se o objeto.", ex: [["他跑得很快。", "Ele corre rápido.", "Tā pǎo de hěn kuài."], ["他篮球打得很好。", "Ele joga basquete muito bem.", "Tā lánqiú dǎ de hěn hǎo."]] },
        { t: "Resultado e direção", b: "Um segundo verbo ou adjetivo diz no que a ação deu: 听懂 (ouvir e entender), 吃完 (acabar de comer). 来 e 去 dizem para onde: 进来 (entrar, vindo), 出去 (sair, indo).", ex: [["我听懂了。", "Entendi.", "Wǒ tīng dǒng le."], ["他进来了。", "Ele entrou.", "Tā jìnlái le."]] },
        { t: "Duração e frequência", b: "A duração e o número de vezes vêm depois do verbo.", ex: [["我学了一年中文。", "Estudei chinês por um ano.", "Wǒ xué le yì nián Zhōngwén."], ["我想再去一次中国。", "Quero ir à China mais uma vez.", "Wǒ xiǎng zài qù yí cì Zhōngguó."]] },
        { t: "一…就, 是…的, 着, 要…了", b: "一…就: assim que. 是…的: destaca quando, onde ou como algo já aconteceu. 着: estado que continua. 要…了: algo está para acontecer.", ex: [["我一下课就回家。", "Assim que a aula acaba, vou para casa.", "Wǒ yí xià kè jiù huí jiā."], ["我是去年开始学中文的。", "Foi no ano passado que comecei a estudar chinês.", "Wǒ shì qùnián kāishǐ xué Zhōngwén de."], ["就要考试了。", "A prova está chegando.", "Jiù yào kǎoshì le."]] }
      ], q: [
        { k: "m", q: "他跑（　）很快。", o: ["得", "的", "地", "了"], e: "" },
        { k: "m", q: "门开（　）。 [estado que continua]", o: ["着", "过", "得", "吗"], e: "" },
        { k: "m", q: "我（　）下课（　）回家。", o: ["一 … 就", "是 … 的", "因为 … 所以", "虽然 … 但是"], e: "" },
        { k: "m", q: "我（　）去年开始学中文（　）。", o: ["是 … 的", "一 … 就", "要 … 了", "比 … 多"], e: "" },
        { k: "m", q: "Entendi (ao ouvir):", o: ["我听懂了。", "我懂听了。", "我听了懂。", "我听得了。"], e: "O resultado vem logo depois do verbo." },
        { k: "o", q: "Estudei chinês por um ano.", w: ["我", "学", "了", "一年", "中文"] },
        { k: "o", q: "Quero ir à China mais uma vez.", w: ["我", "想", "再", "去", "一次", "中国"], a: [["我", "想", "再", "去", "中国", "一次"]] },
        { k: "o", q: "Ele joga basquete muito bem.", w: ["他", "篮球", "打", "得", "很好"] }
      ] }
    ],
    dialogs: [
      { t: "Conhecendo alguém", l: [["A", "你好！你叫什么名字？", "Olá! Como você se chama?", "Nǐ hǎo! Nǐ jiào shénme míngzi?"], ["B", "我叫佩德罗。你呢？", "Eu me chamo Pedro. E você?", "Wǒ jiào Pèidéluó. Nǐ ne?"], ["A", "我叫李文。你是哪国人？", "Eu me chamo Li Wen. De que país você é?", "Wǒ jiào Lǐ Wén. Nǐ shì nǎ guó rén?"], ["B", "我是巴西人。", "Sou brasileiro.", "Wǒ shì Bāxī rén."], ["A", "你是学生吗？", "Você é estudante?", "Nǐ shì xuésheng ma?"], ["B", "是，我是大学生。", "Sim, sou universitário.", "Shì, wǒ shì dàxuéshēng."]] },
      { t: "Pedindo um chá com leite", l: [["A", "你好，你要什么？", "Olá, o que você vai querer?", "Nǐ hǎo, nǐ yào shénme?"], ["B", "我要一杯奶茶。", "Quero um chá com leite.", "Wǒ yào yì bēi nǎichá."], ["A", "大杯还是小杯？", "Grande ou pequeno?", "Dà bēi háishi xiǎo bēi?"], ["B", "大杯。多少钱？", "Grande. Quanto custa?", "Dà bēi. Duōshao qián?"], ["A", "十五块。", "Quinze yuans.", "Shíwǔ kuài."], ["B", "给你。谢谢！", "Aqui está. Obrigado!", "Gěi nǐ. Xièxie!"]] },
      { t: "Plano para o fim de semana", l: [["A", "周末你想做什么？", "O que você quer fazer no fim de semana?", "Zhōumò nǐ xiǎng zuò shénme?"], ["B", "我想去看电影。你去过那个电影院吗？", "Quero ir ao cinema. Você já foi àquele cinema?", "Wǒ xiǎng qù kàn diànyǐng. Nǐ qù guo nàge diànyǐngyuàn ma?"], ["A", "去过，离这儿很近。", "Já fui, fica bem perto daqui.", "Qù guo, lí zhèr hěn jìn."], ["B", "那我们一起去吧。", "Então vamos juntos.", "Nà wǒmen yìqǐ qù ba."], ["A", "好，几点见？", "Certo, a que horas nos encontramos?", "Hǎo, jǐ diǎn jiàn?"], ["B", "下午三点，在学校门口见。", "Às 3h da tarde, na entrada da escola.", "Xiàwǔ sān diǎn, zài xuéxiào ménkǒu jiàn."]] }
    ]
  },

  ko: {
    name: "Coreano", native: "한국어", tts: "ko-KR", goal: "TOPIK I, nível 1", gate: "관문",
    decks: [
      { id: "jamo", t: "As letras do hangul", c: [["ㄱ", "g, k", "consoante"], ["ㄴ", "n", "consoante"], ["ㄷ", "d, t", "consoante"], ["ㄹ", "r, l", "consoante"], ["ㅁ", "m", "consoante"], ["ㅂ", "b, p", "consoante"], ["ㅅ", "s", "consoante"], ["ㅇ", "mudo no início, ng no fim", "consoante"], ["ㅈ", "j", "consoante"], ["ㅊ", "ch", "aspirada"], ["ㅋ", "k forte", "aspirada"], ["ㅌ", "t forte", "aspirada"], ["ㅍ", "p forte", "aspirada"], ["ㅎ", "h", "consoante"], ["ㅏ", "a", "vogal"], ["ㅑ", "ya", "vogal"], ["ㅓ", "ó aberto (eo)", "vogal"], ["ㅕ", "yó (yeo)", "vogal"], ["ㅗ", "ô (o)", "vogal"], ["ㅛ", "yo", "vogal"], ["ㅜ", "u", "vogal"], ["ㅠ", "yu", "vogal"], ["ㅡ", "u sem arredondar (eu)", "vogal"], ["ㅣ", "i", "vogal"], ["ㅐ", "é (ae)", "vogal composta"], ["ㅔ", "ê (e)", "vogal composta"], ["ㄲ", "k tenso", "tensa"], ["ㄸ", "t tenso", "tensa"], ["ㅃ", "p tenso", "tensa"], ["ㅆ", "s tenso", "tensa"], ["ㅉ", "j tenso", "tensa"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["저", "eu (polido)", "jeo"], ["나무", "árvore", "namu"], ["어머니", "mãe", "eomeoni"], ["아버지", "pai", "abeoji"], ["우유", "leite", "uyu"], ["나라", "país", "nara"], ["사람", "pessoa", "saram"], ["학생", "estudante", "haksaeng"], ["선생님", "professor", "seonsaengnim"], ["친구", "amigo", "chingu"], ["한국", "Coreia", "hanguk"], ["브라질", "Brasil", "beurajil"], ["한국어", "língua coreana", "hangugeo"], ["이름", "nome", "ireum"], ["물", "água", "mul"], ["밥", "arroz cozido, refeição", "bap"], ["책", "livro", "chaek"], ["커피", "café", "keopi"], ["학교", "escola", "hakgyo"], ["집", "casa", "jip"], ["오늘", "hoje", "oneul"], ["내일", "amanhã", "naeil"], ["네", "sim", "ne"], ["아니요", "não", "aniyo"]] }
    ],
    units: [
      { id: "ko1", t: "Hangul: letras e sílabas", sub: "Vogais, consoantes e montagem do bloco", g: [
        { t: "Peças de montar", b: "Cada letra é uma peça, e cada sílaba é um bloco quadrado de 2 a 4 peças. Toda sílaba começa por consoante; quando o som começa por vogal, entra o ㅇ mudo.", ex: [["ㅎ + ㅏ + ㄴ = 한", "han"], ["ㅇ + ㅏ = 아", "a"]] },
        { t: "Onde a vogal fica", b: "Vogais em pé (ㅏ, ㅓ, ㅣ) ficam à direita da consoante. Vogais deitadas (ㅗ, ㅜ, ㅡ) ficam embaixo.", ex: [["가, 너, 미", "ga, neo, mi"], ["고, 누, 므", "go, nu, meu"]] },
        { t: "Três séries de consoantes", b: "Simples (ㄱ, ㄷ, ㅂ, ㅅ, ㅈ), aspiradas com sopro (ㅋ, ㅌ, ㅍ, ㅊ) e tensas, sem sopro e com a garganta presa (ㄲ, ㄸ, ㅃ, ㅉ, ㅆ).", ex: [["가, 카, 까", "ga, ka com sopro, kka tenso"]] },
        { t: "Sem romanização", b: "Ler pela romanização é como aprender a nadar sem soltar a borda. Desde o primeiro dia, leia só o hangul; use a leitura em letras latinas apenas para conferir.", ex: [] }
      ], q: [
        { k: "m", q: "ㄱ + ㅏ =", o: ["가", "거", "고", "구"], e: "" },
        { k: "m", q: "ㅁ + ㅗ =", o: ["모", "마", "무", "머"], e: "ㅗ é vogal deitada e fica embaixo." },
        { k: "m", q: "Qual é a sílaba a (só vogal)?", o: ["아", "ㅏ", "하", "가"], e: "O ㅇ mudo ocupa o lugar da consoante." },
        { k: "m", q: "Qual destas é aspirada (com sopro)?", o: ["ㅋ", "ㄱ", "ㄲ", "ㄴ"], e: "" },
        { k: "m", q: "O que significa 커피?", o: ["café", "cópia", "copo", "capa"], e: "Do inglês coffee." },
        { k: "m", q: "O que significa 바나나?", o: ["banana", "panela", "bandeira", "babá"], e: "" },
        { k: "m", q: "Qual é o som de ㅓ?", o: ["ó aberto", "ô fechado", "u", "a"], e: "ㅗ é o ô fechado." },
        { k: "m", q: "ㅈ + ㅜ =", o: ["주", "자", "저", "조"], e: "" }
      ] },
      { id: "ko2", t: "Consoante final e ligação", sub: "받침, os 7 sons finais e a leitura contínua", g: [
        { t: "A consoante final (받침)", b: "No fim da sílaba só existem 7 sons: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ e ㅇ. Por isso ㅅ, ㅆ, ㅈ, ㅊ e ㅌ finais soam todos como ㄷ.", ex: [["옷 soa [옫]", "roupa"], ["꽃 soa [꼳]", "flor"], ["밖 soa [박]", "fora"]] },
        { t: "Ligação", b: "Quando a sílaba seguinte começa com ㅇ mudo, a consoante final escorrega para o lugar dele.", ex: [["책은 soa [채근]", "o livro (tópico)"], ["이름이 soa [이르미]", "o nome (sujeito)"], ["한국어 soa [한구거]", "língua coreana"]] },
        { t: "O ㅇ final não migra", b: "No fim da sílaba o ㅇ soa ng e fica onde está.", ex: [["학생이에요", "é estudante"]] }
      ], q: [
        { k: "m", q: "Como soa 옷?", o: ["[옫]", "[옷스]", "[오]", "[옥]"], e: "ㅅ final soa como ㄷ." },
        { k: "m", q: "Como soa 책은?", o: ["[채근]", "[책근]", "[채은]", "[책은]"], e: "" },
        { k: "m", q: "Como soa 이름이?", o: ["[이르미]", "[이름미]", "[이르이]", "[이믈이]"], e: "" },
        { k: "m", q: "Como soa 꽃?", o: ["[꼳]", "[꼬츠]", "[꼬]", "[꼭]"], e: "" },
        { k: "m", q: "O que significa 한국?", o: ["Coreia", "China", "Japão", "Brasil"], e: "" },
        { k: "m", q: "O que significa 물?", o: ["água", "arroz", "livro", "casa"], e: "" },
        { k: "m", q: "Como soa 한국어?", o: ["[한구거]", "[한국거]", "[한구어]", "[항구거]"], e: "" },
        { k: "m", q: "O que significa 선생님?", o: ["professor", "estudante", "amigo", "pessoa"], e: "" }
      ] },
      { id: "ko3", t: "Primeiras frases", sub: "이에요/예요 e a partícula de tópico 은/는", g: [
        { t: "이에요 e 예요 (ser)", b: "Depois de consoante final vem 이에요; depois de vogal, 예요. O verbo fica no fim e não muda conforme a pessoa.", ex: [["저는 학생이에요.", "Eu sou estudante."], ["저는 페드로예요.", "Eu sou Pedro."]] },
        { t: "은 e 는 (tópico)", b: "Depois de consoante final, 은; depois de vogal, 는. A escolha depende só do som anterior; é uma troca por som, como a de a e an em inglês. Corresponde ao は do japonês.", ex: [["저는 브라질 사람이에요.", "Eu sou brasileiro."], ["이름은 민수예요.", "O nome é Minsu."]] },
        { t: "Cumprimentos", b: "안녕하세요? serve para qualquer hora do dia. 만나서 반가워요 é prazer em conhecer. 감사합니다 é obrigado.", ex: [["안녕하세요?", "Olá."], ["만나서 반가워요.", "Prazer em conhecer."]] }
      ], q: [
        { k: "m", q: "저는 학생（　）.", o: ["이에요", "예요", "은", "는"], e: "학생 termina em consoante." },
        { k: "m", q: "저는 페드로（　）.", o: ["예요", "이에요", "을", "이"], e: "페드로 termina em vogal." },
        { k: "m", q: "저（　）브라질 사람이에요.", o: ["는", "은", "를", "이"], e: "" },
        { k: "m", q: "이름（　）민수예요.", o: ["은", "는", "가", "를"], e: "" },
        { k: "m", q: "이것은 커피（　）.", o: ["예요", "이에요", "는", "가"], e: "" },
        { k: "o", q: "Eu sou brasileiro.", w: ["저는", "브라질", "사람이에요"] },
        { k: "o", q: "Eu sou estudante.", w: ["저는", "학생이에요"] },
        { k: "m", q: "Prazer em conhecer:", o: ["만나서 반가워요.", "감사합니다.", "안녕히 가세요.", "얼마예요?"], e: "" }
      ] },
      { id: "ko4", t: "Sujeito, objeto e presente", sub: "이/가, 을/를, 있어요 e -아요/-어요", g: [
        { t: "이 e 가 (sujeito)", b: "Depois de consoante final, 이; depois de vogal, 가. Marca quem faz ou o que existe. Corresponde ao が do japonês.", ex: [["친구가 와요.", "O amigo vem."], ["선생님이 책을 읽어요.", "O professor lê um livro."]] },
        { t: "을 e 를 (objeto)", b: "Depois de consoante final, 을; depois de vogal, 를. Corresponde ao を do japonês.", ex: [["물을 마셔요.", "Bebo água."], ["커피를 마셔요.", "Bebo café."]] },
        { t: "있어요 e 없어요", b: "Ter ou existir, e não ter ou não existir. O que se tem leva 이 ou 가.", ex: [["시간이 있어요.", "Tenho tempo."], ["돈이 없어요.", "Não tenho dinheiro."]] },
        { t: "Presente polido", b: "Se a última vogal do radical é ㅏ ou ㅗ, acrescenta-se 아요; nos outros casos, 어요. 하다 vira 해요. Havendo encontro de vogais, há contração: 오다 → 와요, 보다 → 봐요, 주다 → 줘요. Radicais terminados em ㅡ perdem o ㅡ, e a vogal que fica depende da sílaba anterior: 바쁘다 → 바빠요, 예쁘다 → 예뻐요, 쓰다 → 써요.", ex: [["가다 → 가요", "ir"], ["먹다 → 먹어요", "comer"], ["공부하다 → 공부해요", "estudar"]] }
      ], q: [
        { k: "m", q: "친구（　）와요.", o: ["가", "이", "을", "는데"], e: "친구 termina em vogal." },
        { k: "m", q: "선생님（　）책을 읽어요.", o: ["이", "가", "를", "예요"], e: "" },
        { k: "m", q: "물（　）마셔요.", o: ["을", "를", "이", "에"], e: "" },
        { k: "m", q: "커피（　）마셔요.", o: ["를", "을", "이", "에"], e: "" },
        { k: "m", q: "Presente polido de 먹다:", o: ["먹어요", "먹아요", "먹해요", "먹요"], e: "A vogal do radical é ㅓ, então 어요." },
        { k: "m", q: "Presente polido de 공부하다:", o: ["공부해요", "공부하요", "공부아요", "공부어요"], e: "" },
        { k: "o", q: "Eu estudo coreano.", w: ["저는", "한국어를", "공부해요"] },
        { k: "o", q: "Tenho tempo.", w: ["시간이", "있어요"] }
      ] }
    ],
    dialogs: [
      { t: "Cumprimento", l: [["A", "안녕하세요? 저는 민수예요.", "Olá. Eu sou Minsu.", "Annyeonghaseyo? Jeoneun Minsuyeyo."], ["B", "안녕하세요? 저는 페드로예요.", "Olá. Eu sou Pedro.", "Annyeonghaseyo? Jeoneun Pedeuroyeyo."], ["A", "페드로 씨는 어느 나라 사람이에요?", "Pedro, de que país você é?", "Pedeuro ssineun eoneu nara saramieyo?"], ["B", "저는 브라질 사람이에요.", "Sou brasileiro.", "Jeoneun Beurajil saramieyo."], ["A", "만나서 반가워요.", "Prazer em conhecer.", "Mannaseo bangawoyo."], ["B", "저도 반가워요.", "O prazer é meu.", "Jeodo bangawoyo."]] },
      { t: "No café", l: [["A", "어서 오세요.", "Seja bem-vindo.", "Eoseo oseyo."], ["B", "커피 하나 주세요.", "Um café, por favor.", "Keopi hana juseyo."], ["A", "여기 있어요.", "Aqui está.", "Yeogi isseoyo."], ["B", "얼마예요?", "Quanto custa?", "Eolmayeyo?"], ["A", "사천 원이에요.", "São 4.000 wons.", "Sacheon wonieyo."], ["B", "감사합니다.", "Obrigado.", "Gamsahamnida."]] },
      { t: "O que você está fazendo?", l: [["A", "지금 뭐 해요?", "O que você está fazendo agora?", "Jigeum mwo haeyo?"], ["B", "한국어를 공부해요.", "Estou estudando coreano.", "Hangugeoreul gongbuhaeyo."], ["A", "한국어가 재미있어요?", "O coreano é interessante?", "Hangugeoga jaemiisseoyo?"], ["B", "네, 아주 재미있어요.", "Sim, muito interessante.", "Ne, aju jaemiisseoyo."], ["A", "내일 시간 있어요?", "Você tem tempo amanhã?", "Naeil sigan isseoyo?"], ["B", "네, 있어요.", "Sim, tenho.", "Ne, isseoyo."]] }
    ]
  }
};
