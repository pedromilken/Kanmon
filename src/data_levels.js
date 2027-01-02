/* Kanmon - escada de níveis de cada idioma, do básico ao avançado, segundo o nivelamento da própria língua:
   japonês pelo JLPT (N5 a N1), mandarim pelo HSK 3.0 (1 a 6 e faixa 7-9), coreano pelo TOPIK (1 a 6).
   Cada nível acima do inicial traz um portão com os pontos de gramática centrais e questões-semente.
   O banco autoral cresce por pacotes; o tutor de IA gera prática extra, que não altera o modelo do aluno. */
(() => {
  const U = (l, u) => DATA[l].units.push(u);

  /* ------------------------------------------------------------------ japonês */
  U("ja", { id: "ja5", t: "Lições 5 a 25", sub: "O restante do N5: movimento, adjetivos, existência, forma て", g: [
    { t: "Ir, vir e voltar", b: "Lugar + へ + いきます, きます ou かえります. O meio de transporte leva で e a companhia leva と.", ex: [["バスで がっこうへ いきます。", "Vou à escola de ônibus."]] },
    { t: "Objeto e lugar da ação", b: "を marca o objeto direto e で marca o lugar onde a ação acontece. Convite: ～ませんか; proposta: ～ましょう.", ex: [["としょかんで ほんを よみます。", "Leio um livro na biblioteca."]] },
    { t: "Adjetivos em い e em な", b: "Os em い negam com くない (たかくない). Exceção: いい nega como よくない (e かっこいい → かっこよくない). Os em な pedem な antes de substantivo (しずかな まち) e negam com じゃ ありません.", ex: [["この ほんは おもしろい です。", "Este livro é interessante."]] },
    { t: "Existência: あります e います", b: "あります para coisas, います para pessoas e animais. O lugar leva に e o que existe leva が.", ex: [["つくえの うえに ほんが あります。", "Há um livro em cima da mesa."]] },
    { t: "Desejo e a forma て", b: "Radical + たい expressa vontade. A forma て pede (～て ください), descreve ação em curso (～て います) e liga ações em sequência.", ex: [["みずを のみたい です。", "Quero beber água."], ["ちょっと まって ください。", "Espere um pouco, por favor."]] },
    { t: "Formas ない, dicionário e た", b: "ない: negativa informal e obrigação (～なければ なりません). Dicionário: habilidade (～ことが できます). た: experiência (～た ことが あります).", ex: [["にほんへ いった ことが あります。", "Já fui ao Japão."]] }
  ], q: [
    { k: "m", q: "Vou à escola de ônibus: バス（　）がっこうへ いきます。", o: ["で", "を", "に", "が"], e: "O meio de transporte leva で." },
    { k: "m", q: "Há um gato embaixo da cadeira: いすの したに ねこが（　）。", o: ["います", "あります", "です", "します"], e: "Animais e pessoas pedem います." },
    { k: "m", q: "Quero beber água: みずを（　）です。", o: ["のみたい", "のみます", "のんで", "のまない"], e: "" },
    { k: "m", q: "Uma cidade tranquila: しずか（　）まち", o: ["な", "い", "の", "に"], e: "Adjetivo em な antes de substantivo." },
    { k: "o", q: "Leio um livro na biblioteca.", w: ["としょかん", "で", "ほん", "を", "よみます"], a: [["ほん", "を", "としょかん", "で", "よみます"]] }
  ] });
  U("ja", { id: "ja6", t: "N4", sub: "Formas compostas, potencial, condicionais, passiva e causativa", g: [
    { t: "Verbos auxiliares com て", b: "～てしまう: concluir ou lamentar. ～ておく: deixar preparado. ～てみる: experimentar.", ex: [["財布を忘れてしまいました。", "Acabei esquecendo a carteira."]] },
    { t: "Forma potencial", b: "Expressa capacidade: 読む vira 読める, 食べる vira 食べられる. O objeto costuma levar が.", ex: [["漢字が読めます。", "Consigo ler kanji."]] },
    { t: "Condicionais たら, ば e なら", b: "～たら: quando ou se, o mais geral. ～ば: condição lógica. ～なら: retoma o que o outro disse.", ex: [["雨が降ったら、行きません。", "Se chover, não vou."]] },
    { t: "Favores: てあげる, てくれる, てもらう", b: "A direção do favor define o verbo: faço para alguém (あげる), alguém faz para mim (くれる), recebo de alguém (もらう).", ex: [["友だちが手伝ってくれました。", "Meu amigo me ajudou."]] },
    { t: "Passiva e causativa", b: "Passiva (～られる): receber a ação. Causativa (～させる): fazer ou deixar alguém agir.", ex: [["先生にほめられました。", "Fui elogiado pelo professor."]] },
    { t: "Aparência e relato", b: "Radical + そう: parece, pelo que vejo. Forma comum + そうだ: ouvi dizer. ～ようだ e ～みたい: parece, por indícios.", ex: [["雨が降りそうです。", "Parece que vai chover."]] }
  ], q: [
    { k: "m", q: "Consigo ler este kanji: この漢字が（　）。", o: ["読めます", "読まれます", "読ませます", "読みましょう"], e: "Forma potencial de 読む." },
    { k: "m", q: "Fui elogiado pelo professor: 先生に（　）。", o: ["ほめられました", "ほめさせました", "ほめてあげました", "ほめておきました"], e: "Passiva: quem age leva に." },
    { k: "m", q: "Acabei esquecendo a carteira: 財布を忘れて（　）。", o: ["しまいました", "おきました", "みました", "あげました"], e: "" },
    { k: "m", q: "Parece que vai chover (olhando o céu): 雨が降り（　）です。", o: ["そう", "よう", "らしい", "みたい"], e: "Só そう se liga ao radical do verbo." }
  ] });
  U("ja", { id: "ja7", t: "N3", sub: "Mudança, decisão, dedução e as primeiras formas de respeito", g: [
    { t: "ようになる, ことにする, ことになる", b: "ようになる: mudança gradual de estado ou capacidade. ことにする: decisão própria. ことになる: decisão de fora.", ex: [["新聞が読めるようになりました。", "Passei a conseguir ler jornal."]] },
    { t: "はずだ, わけだ, べきだ", b: "はず: expectativa fundada. わけ: conclusão lógica (é por isso que). べき: dever moral.", ex: [["彼はもう着いたはずです。", "Ele já deve ter chegado."]] },
    { t: "Relações: について, によって, に対して, として", b: "について: sobre. によって: por meio de, conforme. に対して: em relação a, em contraste com. として: na qualidade de.", ex: [["日本の文化について調べました。", "Pesquisei sobre a cultura japonesa."]] },
    { t: "Proporção e tempo", b: "～ば～ほど: quanto mais, mais. ～うちに: enquanto ainda. ～たびに: toda vez que. ～ところだ: estar prestes a, no meio de ou ter acabado de.", ex: [["勉強すればするほど、おもしろくなります。", "Quanto mais estudo, mais interessante fica."]] },
    { t: "Linguagem de respeito (敬語)", b: "Sonkeigo eleva o outro (いらっしゃる, おっしゃる, ご覧になる). Kenjōgo rebaixa a si mesmo (参る, 申す, 拝見する).", ex: [["お手紙を拝見しました。", "Li a sua carta (forma humilde)."]] }
  ], q: [
    { k: "m", q: "Passei a conseguir ler jornal: 新聞が読める（　）なりました。", o: ["ように", "ことに", "はずに", "わけに"], e: "" },
    { k: "m", q: "Quanto mais estudo, mais interessante fica: 勉強すれば（　）ほど、おもしろくなる。", o: ["する", "した", "して", "しよう"], e: "Repete-se o verbo na forma dicionário." },
    { k: "m", q: "Pesquisei sobre a cultura japonesa: 日本の文化（　）調べました。", o: ["について", "によって", "に対して", "として"], e: "" },
    { k: "m", q: "Li a carta do senhor (forma humilde): お手紙を（　）。", o: ["拝見しました", "ご覧になりました", "召し上がりました", "いらっしゃいました"], e: "拝見する é a forma humilde de 見る." }
  ] });
  U("ja", { id: "ja8", t: "N2", sub: "Concessão, inevitabilidade, probabilidade e escrita formal", g: [
    { t: "Concessão", b: "～にもかかわらず: apesar de (formal). ～ものの: embora. ～くせに: apesar de, com tom de crítica.", ex: [["雨にもかかわらず、試合は行われた。", "Apesar da chuva, o jogo aconteceu."]] },
    { t: "Sem alternativa", b: "～ざるを得ない: não ter escolha senão (liga-se à forma ない: 行かざるを得ない; する → せざるを得ない). ～わけにはいかない: não poder, por dever social. ～ないわけにはいかない: ter de.", ex: [["行かざるを得ない。", "Não tenho escolha senão ir."]] },
    { t: "Probabilidade e risco", b: "～に違いない: com certeza. ～かねない: é bem capaz de (algo ruim). ～おそれがある: há risco de.", ex: [["彼は知っているに違いない。", "Ele com certeza sabe."]] },
    { t: "Base, alcance e ponto de partida", b: "～に基づいて: com base em. ～にわたって: ao longo de. ～を通じて: por meio de; também durante todo o período (一年を通じて). ～をきっかけに: a partir de.", ex: [["データに基づいて判断する。", "Decidir com base nos dados."]] },
    { t: "Tendência e processo", b: "～つつある: estar em processo de. ～一方だ: só faz (aumentar, piorar). ～次第: assim que; depende de.", ex: [["人口が増えつつある。", "A população está aumentando."]] }
  ], q: [
    { k: "m", q: "Apesar da chuva, o jogo aconteceu: 雨（　）、試合は行われた。", o: ["にもかかわらず", "に基づいて", "をきっかけに", "にわたって"], e: "" },
    { k: "m", q: "Não tenho escolha senão ir: 行か（　）。", o: ["ざるを得ない", "かねない", "つつある", "次第だ"], e: "" },
    { k: "m", q: "Decidir com base nos dados: データ（　）判断する。", o: ["に基づいて", "にもかかわらず", "のくせに", "につつ"], e: "" },
    { k: "m", q: "A população está aumentando: 人口が増え（　）。", o: ["つつある", "にわたる", "を通じる", "ものの"], e: "" }
  ] });
  U("ja", { id: "ja9", t: "N1", sub: "Registro literário, ênfase e resquícios do japonês clássico", g: [
    { t: "Ênfase extrema", b: "～たりとも: nem sequer. ～すら: até mesmo. ～極まりない: ao extremo.", ex: [["一秒たりとも無駄にできない。", "Não posso desperdiçar nem um segundo."]] },
    { t: "Exclusividade e condição especial", b: "～ならでは: só possível em ou para. ～ともなると: quando se chega a. ～とあって: por ser.", ex: [["この店ならではの味だ。", "É um sabor que só esta casa tem."]] },
    { t: "Emoção incontida", b: "～を禁じ得ない: não conseguir conter. ～てやまない: desejar sem cessar. ～ずにはおかない: não deixar de provocar.", ex: [["涙を禁じ得ない。", "Não consigo conter as lágrimas."]] },
    { t: "Marcos formais", b: "～をもって: por meio de; com isto; a partir de (data), na data de (em avisos formais). ～を皮切りに: começando por. ～に至って: ao chegar ao ponto de.", ex: [["本日をもって閉店いたします。", "Encerramos as atividades na data de hoje."]] },
    { t: "Heranças do japonês clássico", b: "～ごとく (como), ～まじき (inadmissível em), ～べからず (não se deve), ～ゆえに (por causa de) aparecem em textos formais e avisos.", ex: [["立ち入るべからず。", "Proibida a entrada."]] }
  ], q: [
    { k: "m", q: "Não posso desperdiçar nem um segundo: 一秒（　）無駄にできない。", o: ["たりとも", "ならでは", "とあって", "をもって"], e: "" },
    { k: "m", q: "Um sabor que só esta casa tem: この店（　）の味だ。", o: ["ならでは", "たりとも", "ゆえに", "ごとく"], e: "" },
    { k: "m", q: "Não consigo conter as lágrimas: 涙を（　）。", o: ["禁じ得ない", "皮切りにする", "極まりない", "もってする"], e: "" },
    { k: "m", q: "Proibida a entrada: 立ち入る（　）。", o: ["べからず", "ごとく", "まじき", "すら"], e: "" }
  ] });
  DATA.ja.levels = [
    { id: "N5", t: "JLPT N5", spec: "Cerca de 800 palavras e 100 kanji (estimativa; o JLPT não publica listas oficiais).", can: "Entender frases básicas em hiragana, katakana e kanji simples; acompanhar conversas lentas do cotidiano.", u: ["ja1", "ja2", "ja3", "ja4", "ja5"] },
    { id: "N4", t: "JLPT N4", spec: "Cerca de 1.500 palavras e 300 kanji.", can: "Ler textos sobre temas familiares e acompanhar conversas do dia a dia em velocidade moderada.", u: ["ja6"] },
    { id: "N3", t: "JLPT N3", spec: "Cerca de 3.750 palavras e 650 kanji.", can: "Entender o japonês de situações cotidianas e captar o essencial de manchetes e conversas em ritmo quase natural.", u: ["ja7"] },
    { id: "N2", t: "JLPT N2", spec: "Cerca de 6.000 palavras e 1.000 kanji.", can: "Ler artigos e comentários claros sobre temas variados e acompanhar noticiários em velocidade natural.", u: ["ja8"] },
    { id: "N1", t: "JLPT N1", spec: "Cerca de 10.000 palavras e 2.000 kanji.", can: "Ler editoriais e textos abstratos e acompanhar palestras e debates em velocidade natural.", u: ["ja9"] }
  ];

  /* ------------------------------------------------------------------ mandarim */
  U("zh", { id: "zh5", t: "HSK 3", sub: "把 e 被, complementos compostos, conectores de condição", g: [
    { t: "把: o que se faz com o objeto", b: "Sujeito + 把 + objeto + verbo + resultado. O objeto é definido e o verbo nunca vem sozinho.", ex: [["我把书放在桌子上了。", "Coloquei o livro na mesa.", "Wǒ bǎ shū fàng zài zhuōzi shang le."]] },
    { t: "被: a passiva", b: "Quem sofre + 被 + (quem faz) + verbo + resultado. Tradicionalmente usada para algo indesejado.", ex: [["我的钱包被偷了。", "Minha carteira foi roubada.", "Wǒ de qiánbāo bèi tōu le."]] },
    { t: "Complementos de direção e de possibilidade", b: "Direção composta: 走上来, 拿下去, 跑回来. Possibilidade: 得 ou 不 entre o verbo e o complemento.", ex: [["我听不懂。", "Não consigo entender (ouvindo).", "Wǒ tīng bu dǒng."]] },
    { t: "越来越 e 越…越", b: "越来越 + adjetivo: cada vez mais. 越 A 越 B: quanto mais A, mais B.", ex: [["天气越来越冷了。", "Está cada vez mais frio.", "Tiānqì yuè lái yuè lěng le."]] },
    { t: "Condição e sequência", b: "如果…就: se. 只要…就: basta que. 只有…才: só se. 先…再/然后: primeiro, depois. 一边…一边: ao mesmo tempo.", ex: [["只要努力，就会进步。", "Basta se esforçar para progredir.", "Zhǐyào nǔlì, jiù huì jìnbù."]] },
    { t: "才 e 就", b: "就 indica que algo foi cedo, rápido ou fácil; 才 indica que foi tarde, lento ou difícil.", ex: [["他十点才来。", "Ele só chegou às dez.", "Tā shí diǎn cái lái."]] }
  ], q: [
    { k: "m", q: "Coloquei o livro na mesa: 我（　）书放在桌子上了。", o: ["把", "被", "让", "给"], e: "" },
    { k: "m", q: "Minha carteira foi roubada: 我的钱包（　）偷了。", o: ["被", "把", "比", "对"], e: "" },
    { k: "m", q: "Não consigo entender (ouvindo): 我听（　）懂。", o: ["不", "别", "无", "非"], e: "Complemento de possibilidade negativo." },
    { k: "m", q: "Está cada vez mais frio: 天气（　）冷了。", o: ["越来越", "一边", "除了", "只要"], e: "" },
    { k: "o", q: "Basta se esforçar para progredir.", w: ["只要", "努力", "就", "会", "进步"] }
  ] });
  U("zh", { id: "zh6", t: "HSK 4", sub: "Ênfase, concessão e conectores de discurso", g: [
    { t: "连…都/也", b: "Até mesmo: destaca um caso extremo.", ex: [["连孩子都知道。", "Até criança sabe.", "Lián háizi dōu zhīdào."]] },
    { t: "Concessão e causa: 即使, 尽管, 既然", b: "即使…也: mesmo que (hipótese). 尽管…但是: embora (fato). 既然…就: já que.", ex: [["即使下雨，我也去。", "Mesmo que chova, eu vou.", "Jíshǐ xià yǔ, wǒ yě qù."]] },
    { t: "无论 e 不管", b: "无论/不管 + pergunta + 都: não importa quem, o quê ou como.", ex: [["无论谁来，我们都欢迎。", "Não importa quem venha, é bem-vindo.", "Wúlùn shéi lái, wǒmen dōu huānyíng."]] },
    { t: "Adição, causa e finalidade", b: "不但…而且: não só, mas também. 由于…因此: devido a, por isso. 为了: para.", ex: [["他不但会说中文，而且会写。", "Ele não só fala chinês como escreve.", "Tā búdàn huì shuō Zhōngwén, érqiě huì xiě."]] },
    { t: "Pergunta retórica, surpresa e por pouco", b: "难道…吗: será que. 竟然: para surpresa de todos. 差点儿: por pouco.", ex: [["难道你不知道吗？", "Será que você não sabe?", "Nándào nǐ bù zhīdào ma?"]] }
  ], q: [
    { k: "m", q: "Até criança sabe: （　）孩子都知道。", o: ["连", "把", "被", "从"], e: "" },
    { k: "m", q: "Mesmo que chova, eu vou: （　）下雨，我也去。", o: ["即使", "既然", "由于", "为了"], e: "" },
    { k: "m", q: "Não importa quem venha: （　）谁来，我们都欢迎。", o: ["无论", "尽管", "既然", "由于"], e: "" },
    { k: "m", q: "Será que você não sabe? （　）你不知道吗？", o: ["难道", "竟然", "差点儿", "随着"], e: "" }
  ] });
  U("zh", { id: "zh7", t: "HSK 5", sub: "Escolha, condição extrema e chinês escrito", g: [
    { t: "Preferência: 宁可 e 与其", b: "宁可 A 也不 B: prefiro A a B. 与其 A 不如 B: em vez de A, melhor B.", ex: [["与其等他，不如自己去。", "Em vez de esperar por ele, melhor ir sozinho.", "Yǔqí děng tā, bùrú zìjǐ qù."]] },
    { t: "Condição: 哪怕, 除非, 一旦", b: "哪怕…也: nem que. 除非…否则: a menos que, senão. 一旦…就: assim que…, logo que…", ex: [["除非他道歉，否则我不原谅他。", "A menos que ele peça desculpas, não o perdoo.", "Chúfēi tā dàoqiàn, fǒuzé wǒ bù yuánliàng tā."]] },
    { t: "之所以…是因为", b: "Apresenta primeiro o resultado e depois a causa.", ex: [["我之所以来，是因为想见你。", "Se vim, foi porque queria ver você.", "Wǒ zhīsuǒyǐ lái, shì yīnwèi xiǎng jiàn nǐ."]] },
    { t: "Advérbios de avaliação", b: "未必: não necessariamente. 何必: para quê. 简直: simplesmente. 倒: ao contrário do esperado.", ex: [["他未必知道这件事。", "Ele não necessariamente sabe disso.", "Tā wèibì zhīdào zhè jiàn shì."]] },
    { t: "Marcas do chinês escrito", b: "将 no lugar de 把, 于 para lugar e tempo (位于, 成立于), 以…为…: tomar algo como.", ex: [["公司成立于2001年。", "A empresa foi fundada em 2001.", "Gōngsī chénglì yú èr líng líng yī nián."]] }
  ], q: [
    { k: "m", q: "Em vez de esperar por ele, melhor ir sozinho: （　）等他，不如自己去。", o: ["与其", "宁可", "哪怕", "除非"], e: "" },
    { k: "m", q: "A menos que ele peça desculpas: （　）他道歉，否则我不原谅他。", o: ["除非", "哪怕", "与其", "一旦"], e: "" },
    { k: "m", q: "Se vim, foi porque queria ver você: 我（　）来，是因为想见你。", o: ["之所以", "从而", "未必", "何必"], e: "" },
    { k: "m", q: "Ele não necessariamente sabe disso: 他（　）知道这件事。", o: ["未必", "何必", "简直", "宁可"], e: "" }
  ] });
  U("zh", { id: "zh8", t: "HSK 6", sub: "Argumentação, finalidade negativa e passiva formal", g: [
    { t: "Concessão formal", b: "固然…但是: é verdade que, mas. 即便…也 e 纵然…也: ainda que.", ex: [["这个办法固然好，但是太贵了。", "O método é bom, é verdade, mas caro demais.", "Zhège bànfǎ gùrán hǎo, dànshì tài guì le."]] },
    { t: "Enquadrar o assunto", b: "鉴于: em vista de. 至于: quanto a. 就…而言: no que diz respeito a.", ex: [["鉴于目前的情况，会议推迟了。", "Em vista da situação atual, a reunião foi adiada.", "Jiànyú mùqián de qíngkuàng, huìyì tuīchí le."]] },
    { t: "Evitar e provocar", b: "以免 e 免得: para evitar. 以致 e 致使: a ponto de causar (resultado ruim).", ex: [["早点儿出发，以免迟到。", "Saia mais cedo para não se atrasar.", "Zǎo diǎnr chūfā, yǐmiǎn chídào."]] },
    { t: "Advérbios de juízo", b: "难免: é inevitável. 未免: um tanto (crítica suave). 无非: nada além de. 莫非: será que.", ex: [["学外语难免会出错。", "Ao aprender uma língua é inevitável errar.", "Xué wàiyǔ nánmiǎn huì chū cuò."]] },
    { t: "Passiva formal", b: "为…所 + verbo: passiva literária. 受到 e 遭到 + substantivo: receber, sofrer.", ex: [["他的作品为大家所喜爱。", "A obra dele é querida por todos.", "Tā de zuòpǐn wéi dàjiā suǒ xǐ'ài."]] }
  ], q: [
    { k: "m", q: "Saia mais cedo para não se atrasar: 早点儿出发，（　）迟到。", o: ["以免", "以致", "鉴于", "至于"], e: "" },
    { k: "m", q: "Em vista da situação atual: （　）目前的情况，会议推迟了。", o: ["鉴于", "以免", "无非", "未免"], e: "" },
    { k: "m", q: "Ao aprender uma língua é inevitável errar: 学外语（　）会出错。", o: ["难免", "莫非", "无非", "固然"], e: "" },
    { k: "m", q: "Quanto ao preço, falamos depois: （　）价格，我们以后再谈。", o: ["至于", "鉴于", "以致", "纵然"], e: "" }
  ] });
  U("zh", { id: "zh9", t: "HSK 7 a 9", sub: "Chinês clássico em uso, retórica e registros", g: [
    { t: "Partículas clássicas ainda vivas", b: "之 (de), 其 (seu, isso), 者 (aquele que), 所 (o que se), 乃 (é, então), 亦 (também), 则 (então).", ex: [["学而不思则罔。", "Estudar sem refletir é inútil (Analectos).", "Xué ér bù sī zé wǎng."]] },
    { t: "Dupla negação e totalidade", b: "非…不可: tem de ser. 无不 e 莫不: sem exceção. 凡是…皆: todo aquele que.", ex: [["在场的人无不称赞。", "Todos os presentes, sem exceção, elogiaram.", "Zàichǎng de rén wú bù chēngzàn."]] },
    { t: "Conectores de alto registro", b: "何况: quanto mais. 况且: além do mais. 诚然: é certo que. 姑且: por ora. 反之: do contrário.", ex: [["大人都搬不动，何况孩子呢？", "Nem um adulto consegue carregar, quanto mais uma criança.", "Dàrén dōu bān bu dòng, hékuàng háizi ne?"]] },
    { t: "Figuras de retórica", b: "排比 (paralelismo de três ou mais membros), 对偶 (pares simétricos) e 反问 (pergunta retórica) estruturam discursos e ensaios.", ex: [["读万卷书，行万里路。", "Ler dez mil livros, viajar dez mil li.", "Dú wàn juàn shū, xíng wàn lǐ lù."]] },
    { t: "Três registros", b: "口语 (fala), 书面语 (escrita) e 公文 (documento oficial) usam vocabulário diferente para a mesma ideia: 买 e 购买, 给 e 给予, 看 e 阅读.", ex: [["请予以批准。", "Solicita-se aprovação (documento oficial).", "Qǐng yǔyǐ pīzhǔn."]] }
  ], q: [
    { k: "m", q: "Todos os presentes, sem exceção, elogiaram: 在场的人（　）称赞。", o: ["无不", "姑且", "况且", "反之"], e: "" },
    { k: "m", q: "Tem de ser você: 这件事非你去（　）。", o: ["不可", "不免", "不如", "不仅"], e: "非…不可 é dupla negação." },
    { k: "m", q: "Nem um adulto consegue, quanto mais uma criança: 大人都搬不动，（　）孩子呢？", o: ["何况", "姑且", "诚然", "反之"], e: "" },
    { k: "m", q: "É certo que ele se esforça, mas o método está errado: （　）他很努力，可是方法不对。", o: ["诚然", "何况", "姑且", "无不"], e: "" }
  ] });
  DATA.zh.levels = [
    { id: "HSK1", t: "HSK 1", spec: "300 palavras, 246 caracteres de leitura.", can: "Entender e usar palavras e frases muito simples para necessidades concretas.", u: ["zh1", "zh2"] },
    { id: "HSK2", t: "HSK 2", spec: "500 palavras acumuladas, 371 caracteres de leitura, 100 de escrita à mão.", can: "Trocar informações simples e diretas sobre assuntos familiares.", u: ["zh3", "zh4"] },
    { id: "HSK3", t: "HSK 3", spec: "1.000 palavras acumuladas, 655 caracteres de leitura, 250 de escrita à mão.", can: "Resolver as situações básicas da vida, do estudo e do trabalho; viajar pela China.", u: ["zh5"] },
    { id: "HSK4", t: "HSK 4", spec: "2.000 palavras acumuladas.", can: "Conversar com fluência razoável sobre temas variados com falantes nativos.", u: ["zh6"] },
    { id: "HSK5", t: "HSK 5", spec: "3.600 palavras acumuladas.", can: "Ler jornais e revistas, acompanhar filmes e fazer uma exposição completa.", u: ["zh7"] },
    { id: "HSK6", t: "HSK 6", spec: "5.400 palavras acumuladas.", can: "Entender com facilidade o que lê e ouve e expressar-se com fluência, por escrito e oralmente.", u: ["zh8"] },
    { id: "HSK79", t: "HSK 7 a 9", spec: "11.000 palavras; uma só prova e uma só lista para a faixa.", can: "Usar o chinês em contextos acadêmicos e profissionais, com tradução e argumentação.", u: ["zh9"] }
  ];

  /* ------------------------------------------------------------------ coreano */
  U("ko", { id: "ko5", t: "TOPIK 2", sub: "Tempos, possibilidade, causa, condição e respeito", g: [
    { t: "Passado e futuro", b: "Passado: radical + 았어요 ou 었어요 (하다 vira 했어요). Futuro e intenção: radical + (으)ㄹ 거예요.", ex: [["어제 학교에 갔어요.", "Fui à escola ontem."], ["내일 영화를 볼 거예요.", "Amanhã vou ver um filme."]] },
    { t: "Poder e dever", b: "-(으)ㄹ 수 있어요: conseguir, poder. -아/어야 해요: ter de.", ex: [["수영할 수 있어요.", "Sei nadar."]] },
    { t: "Três causas", b: "-아서/어서: causa natural (não aceita pedido nem ordem depois). -(으)니까: causa que justifica pedido ou proposta. -기 때문에: causa enfática.", ex: [["비가 와서 안 갔어요.", "Não fui porque choveu."]] },
    { t: "Condição e intenção", b: "-(으)면: se, quando. -(으)려고: com a intenção de.", ex: [["비가 오면 안 가요.", "Se chover, não vou."]] },
    { t: "Experiência e tentativa", b: "-아/어 보다: experimentar. -(으)ㄴ 적이 있다: já ter feito alguma vez.", ex: [["김치를 먹은 적이 있어요.", "Já comi kimchi."]] },
    { t: "O honorífico -(으)시-", b: "Eleva o sujeito da frase: 가요 vira 가세요, 읽어요 vira 읽으세요. Alguns verbos têm forma própria: 먹다 vira 드시다, 자다 vira 주무시다.", ex: [["선생님이 책을 읽으세요.", "O professor lê um livro."]] }
  ], q: [
    { k: "m", q: "Fui à escola ontem: 어제 학교에 （　）.", o: ["갔어요", "가요", "갈 거예요", "가세요"], e: "" },
    { k: "m", q: "Sei nadar: 수영할 （　） 있어요.", o: ["수", "것", "데", "지"], e: "" },
    { k: "m", q: "Se chover, não vou: 비가 （　） 안 가요.", o: ["오면", "와서", "오려고", "오지만"], e: "" },
    { k: "m", q: "Já comi kimchi: 김치를 먹은 （　） 있어요.", o: ["적이", "수가", "데가", "지가"], e: "" },
    { k: "o", q: "Amanhã vou ver um filme.", w: ["내일", "영화를", "볼", "거예요"], a: [["영화를", "내일", "볼", "거예요"]] }
  ] });
  U("ko", { id: "ko6", t: "TOPIK 3", sub: "Orações que qualificam, conjectura, decisão e discurso indireto", g: [
    { t: "Orações antes do substantivo", b: "Verbo no passado: -(으)ㄴ. No presente: -는. No futuro: -(으)ㄹ. Adjetivo no presente: -(으)ㄴ. Atenção: 있다/없다 usam -는 (있는, 없는).", ex: [["어제 읽은 책", "o livro que li ontem"], ["지금 읽는 책", "o livro que estou lendo"]] },
    { t: "Conjectura", b: "-는 것 같다 (verbo no presente) e -(으)ㄴ 것 같다 (adjetivo ou passado): parece que. -나 보다 (depois de verbo) e -(으)ㄴ가 보다 (depois de adjetivo): pelo que vejo, deve ser.", ex: [["비가 오는 것 같아요.", "Parece que está chovendo."]] },
    { t: "Mudança e decisão", b: "-게 되다: acabar por, passar a. -기로 하다: decidir. -도록: de modo que.", ex: [["운동하기로 했어요.", "Decidi fazer exercício."]] },
    { t: "Discurso indireto", b: "Afirmação: verbo -ㄴ/는다고 하다 (adjetivo -다고 하다; passado -았/었다고 하다). Pergunta: -냐고 하다. Ordem: -(으)라고 하다. Proposta: -자고 하다.", ex: [["내일 온다고 했어요.", "Disse que vem amanhã."]] },
    { t: "Passiva e causativa", b: "Os sufixos -이-, -히-, -리-, -기- formam passivas (보다 vira 보이다) e causativas (먹다 vira 먹이다).", ex: [["산이 보여요.", "A montanha está visível."]] }
  ], q: [
    { k: "m", q: "O livro que li ontem: 어제 （　） 책", o: ["읽은", "읽는", "읽을", "읽고"], e: "" },
    { k: "m", q: "Parece que está chovendo: 비가 오는 것 （　）.", o: ["같아요", "있어요", "했어요", "돼요"], e: "" },
    { k: "m", q: "Disse que vem amanhã: 내일 （　） 했어요.", o: ["온다고", "오냐고", "오라고", "오자고"], e: "" },
    { k: "m", q: "Decidi fazer exercício: 운동하기로 （　）.", o: ["했어요", "있어요", "봤어요", "같아요"], e: "" }
  ] });
  U("ko", { id: "ko7", t: "TOPIK 4", sub: "Proporção, causa com avaliação e finais de fala", g: [
    { t: "Proporção e descoberta", b: "-(으)ㄹ수록: quanto mais. -다 보니: de tanto fazer, percebi. -다가: no meio de uma ação, outra.", ex: [["공부하면 할수록 어려워요.", "Quanto mais estudo, mais difícil fica."]] },
    { t: "Quase e fingimento", b: "-(으)ㄹ 뻔하다: quase aconteceu. -(으)ㄴ/는 척하다: fingir. -기 마련이다: é natural que.", ex: [["넘어질 뻔했어요.", "Quase caí."]] },
    { t: "Causa com avaliação", b: "-덕분에: graças a (bom). -탓에: por culpa de (ruim). -는 바람에: por causa de algo inesperado (ruim).", ex: [["도와주신 덕분에 잘 끝났어요.", "Graças à sua ajuda, terminou bem."]] },
    { t: "Finais de fala", b: "-거든요: é que (dá a razão). -잖아요: você sabe que. -더라고요: constatei que.", ex: [["지금 바쁘거든요.", "É que estou ocupado agora."]] },
    { t: "Concessão e suposição", b: "-(으)ㄴ/는데도: mesmo assim. -기는 하지만: até é, mas. -(으)ㄹ 텐데: deve ser que, e isso preocupa.", ex: [["비가 오는데도 갔어요.", "Fui mesmo com chuva."]] }
  ], q: [
    { k: "m", q: "Quanto mais estudo, mais difícil fica: 공부하면 （　） 어려워요.", o: ["할수록", "하다가", "하더니", "하느라"], e: "" },
    { k: "m", q: "Quase caí: 넘어질 （　）.", o: ["뻔했어요", "척했어요", "마련이에요", "텐데요"], e: "" },
    { k: "m", q: "Graças à sua ajuda, terminou bem: 도와주신 （　） 잘 끝났어요.", o: ["덕분에", "탓에", "바람에", "대신에"], e: "덕분에 é para causa boa." },
    { k: "m", q: "Cheguei tarde por causa do trânsito inesperado: 길이 막히는 （　） 늦었어요.", o: ["바람에", "덕분에", "척에", "수록"], e: "" }
  ] });
  U("ko", { id: "ko8", t: "TOPIK 5", sub: "Juízo, limite e estilo escrito", g: [
    { t: "Avaliar uma situação", b: "-(으)ㄴ/는 셈이다: equivale a. -(으)ㄹ 따름이다: resta apenas. -(으)ㄹ 지경이다: chegar ao ponto de.", ex: [["거의 다 한 셈이에요.", "Dá para dizer que está quase tudo feito."]] },
    { t: "Limite e concessão forte", b: "-는 한: enquanto. -(으)ㄹ지라도: ainda que. -(으)ㄴ들: mesmo que, de nada adianta.", ex: [["내가 살아 있는 한 잊지 않겠다.", "Enquanto eu viver, não esquecerei."]] },
    { t: "Probabilidade", b: "-(으)ㄹ 리가 없다: não é possível que. -(으)ㄹ 법하다: é plausível que. -기 십상이다: é fácil acontecer.", ex: [["그럴 리가 없어요.", "Não é possível que seja assim."]] },
    { t: "Acréscimo", b: "-(으)ㄹ뿐더러: além de. -거니와: não só, como também. -는가 하면: há quem faça uma coisa e quem faça outra.", ex: [["값이 쌀뿐더러 품질도 좋다.", "Além de barato, é de boa qualidade."]] },
    { t: "Estilo escrito", b: "-(으)며: e (escrito). -고자: com o propósito de. -(으)나: mas (escrito). -(으)므로: porque (escrito).", ex: [["여러분께 알려 드리고자 합니다.", "Venho informar a todos."]] }
  ], q: [
    { k: "m", q: "Não é possível que ele tenha feito isso: 그 사람이 그랬을 （　） 없어요.", o: ["리가", "셈이", "따름이", "지경이"], e: "" },
    { k: "m", q: "Enquanto eu viver, não esquecerei: 내가 살아 있는 （　） 잊지 않겠다.", o: ["한", "들", "셈", "법"], e: "" },
    { k: "m", q: "Quem se apressa erra com facilidade: 서두르면 실수하기 （　）.", o: ["십상이다", "따름이다", "셈이다", "법하다"], e: "" },
    { k: "m", q: "Venho informar a todos (formal): 여러분께 알려 드리（　） 합니다.", o: ["고자", "므로", "거니와", "나"], e: "" }
  ] });
  U("ko", { id: "ko9", t: "TOPIK 6", sub: "Registro literário, ênfase e vocabulário sino-coreano", g: [
    { t: "Concessão literária", b: "-(으)ㄹ망정 e -(으)ㄹ지언정: ainda que, antes isso do que. -건만: embora, com tom de lamento.", ex: [["굶을지언정 훔치지는 않겠다.", "Prefiro passar fome a roubar."]] },
    { t: "Ênfase", b: "-(이)야말로: é justamente. -(으)ㄴ/는 바: aquilo que (formal).", ex: [["이것이야말로 우리가 찾던 답이다.", "É justamente esta a resposta que procurávamos."]] },
    { t: "Grau máximo", b: "-기 그지없다 e -기 이를 데 없다: sem limite. 더할 나위 없다: nada a acrescentar.", ex: [["감사하기 그지없습니다.", "Sou imensamente grato."]] },
    { t: "Causa formal", b: "-(으)로 말미암아: em decorrência de. -(으)ㄴ/는 까닭에: pela razão de. -(으)ㅁ에 따라: à medida que.", ex: [["폭우로 말미암아 피해가 컸다.", "Em decorrência da chuva forte, os danos foram grandes."]] },
    { t: "Hanja e expressões de quatro caracteres", b: "O registro acadêmico e jornalístico apoia-se em palavras sino-coreanas e em 사자성어, como 일석이조 (dois coelhos com uma cajadada) e 동문서답 (resposta que não tem a ver com a pergunta).", ex: [["그야말로 일석이조다.", "É mesmo matar dois coelhos com uma cajadada."]] }
  ], q: [
    { k: "m", q: "Sou imensamente grato: 감사하기 （　）.", o: ["그지없습니다", "십상입니다", "마련입니다", "뻔했습니다"], e: "" },
    { k: "m", q: "Nada a acrescentar, de tão bom: 더할 （　） 없이 좋다.", o: ["나위", "까닭", "바", "망정"], e: "" },
    { k: "m", q: "É justamente esta a resposta: 이것（　） 우리가 찾던 답이다.", o: ["이야말로", "으로 말미암아", "일망정", "이건만"], e: "" },
    { k: "m", q: "Em decorrência da chuva forte: 폭우（　） 피해가 컸다.", o: ["로 말미암아", "야말로", "ㄹ지언정", "기 그지없이"], e: "" }
  ] });
  DATA.ko.levels = [
    { id: "T1", t: "TOPIK 1", spec: "TOPIK I, 80 pontos ou mais em 200; cerca de 800 palavras.", can: "Apresentar-se, comprar, pedir comida e entender frases simples sobre o cotidiano.", u: ["ko1", "ko2", "ko3", "ko4"] },
    { id: "T2", t: "TOPIK 2", spec: "TOPIK I, 140 pontos ou mais em 200; de 1.500 a 2.000 palavras.", can: "Telefonar, pedir favores e usar serviços públicos; distinguir fala formal e informal.", u: ["ko5"] },
    { id: "T3", t: "TOPIK 3", spec: "TOPIK II, 120 pontos ou mais em 300.", can: "Viver sem grandes dificuldades e manter relações sociais; entender textos em parágrafos.", u: ["ko6"] },
    { id: "T4", t: "TOPIK 4", spec: "TOPIK II, 150 pontos ou mais em 300.", can: "Entender notícias e artigos simples e trabalhar em ambiente coreano.", u: ["ko7"] },
    { id: "T5", t: "TOPIK 5", spec: "TOPIK II, 190 pontos ou mais em 300.", can: "Atuar em pesquisa e trabalho na própria área; lidar com temas de política, economia e cultura.", u: ["ko8"] },
    { id: "T6", t: "TOPIK 6", spec: "TOPIK II, 230 pontos ou mais em 300.", can: "Usar o idioma com precisão e fluência em pesquisa e trabalho, perto de um falante nativo.", u: ["ko9"] }
  ];
})();
