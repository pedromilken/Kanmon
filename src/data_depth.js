/* Kanmon - segundo portão de cada nível acima do inicial (18 portões).
   Cada um cobre estruturas que o primeiro portão do nível não trata. Conteúdo ainda sem revisão de falante nativo:
   o pacote de revisão (tools/gerar_planilhas.js) lista cada frase com o seu identificador. */
(() => {
  const add = (l, level, u) => { DATA[l].units.push(u); DATA[l].levels.find(L => L.id === level).u.push(u.id); };
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});

  /* ---------------- japonês ---------------- */
  add("ja", "N4", { id: "ja6b", t: "N4: intenção e obrigação", sub: "Volitivo, つもり, dever e permissão, conselho, razão e finalidade", g: [
    { t: "Forma volitiva e つもり", b: "A forma volitiva (行こう, 食べよう) com と思います indica intenção que se forma agora ou há pouco. つもりです indica plano já decidido.", ex: [["来年日本へ行こうと思っています。", "Estou pensando em ir ao Japão no ano que vem."], ["夏休みは国へ帰るつもりです。", "Pretendo voltar ao meu país nas férias de verão."]] },
    { t: "Obrigação e permissão", b: "〜なければなりません: ter de. 〜なくてもいいです: não precisar. 〜てもいいです: poder. 〜てはいけません: não poder.", ex: [["薬を飲まなければなりません。", "Tenho de tomar o remédio."], ["ここで写真を撮ってもいいですか。", "Posso tirar foto aqui?"]] },
    { t: "Conselho e experiência", b: "〜たほうがいい: é melhor fazer. 〜たことがある: já fiz alguma vez.", ex: [["早く寝たほうがいいですよ。", "É melhor dormir cedo."], ["富士山に登ったことがあります。", "Já subi o Monte Fuji."]] },
    { t: "Razão e finalidade", b: "〜ので: como, porque (mais suave que から). 〜のに: apesar de. 〜ために: para, com verbo de vontade. 〜ように: para que, com verbo de capacidade ou de mudança.", ex: [["雨が降っているので、出かけません。", "Como está chovendo, não vou sair."], ["日本語を勉強するために、日本へ来ました。", "Vim ao Japão para estudar japonês."]] }
  ], q: [
    m("Pretendo voltar ao meu país: 国へ帰る（　）です。", ["つもり", "はず", "ため", "よう"]),
    m("Tenho de tomar o remédio: 薬を飲ま（　）。", ["なければなりません", "なくてもいいです", "ないでください", "ないつもりです"]),
    m("Posso tirar foto aqui? ここで写真を撮っ（　）。", ["てもいいですか", "てはいけません", "たことがあります", "たほうがいいです"]),
    m("É melhor dormir cedo: 早く寝た（　）ですよ。", ["ほうがいい", "ことがある", "つもり", "ばかり"]),
    m("Já subi o Monte Fuji: 富士山に登った（　）。", ["ことがあります", "ほうがいいです", "つもりです", "ためです"]),
    m("Como está chovendo, não vou sair: 雨が降っている（　）、出かけません。", ["ので", "のに", "ために", "ように"]),
    m("Vim ao Japão para estudar japonês: 日本語を勉強する（　）、日本へ来ました。", ["ために", "ので", "のに", "たら"]),
    o("Estou pensando em ir ao Japão no ano que vem.", ["来年", "日本へ", "行こう", "と思っています"], [["日本へ", "来年", "行こう", "と思っています"]]),
    o("É melhor dormir cedo.", ["早く", "寝た", "ほうが", "いいです"])
  ] });
  add("ja", "N3", { id: "ja7b", t: "N3: avaliação do falante", sub: "らしい, ばかり, おかげで e せいで, ながら e まま, negação parcial", g: [
    { t: "らしい e っぽい", b: "〜らしい: parece que, pelo que ouvi ou vejo; também: típico de. 〜っぽい: com jeito de, com tendência a.", ex: [["彼は学生らしいです。", "Parece que ele é estudante."], ["子どもっぽい考え方です。", "É um jeito infantil de pensar."]] },
    { t: "ばかり, だけでなく e さえ", b: "〜ばかり: só, o tempo todo. 〜だけでなく: não só. 〜さえ: até mesmo.", ex: [["ゲームばかりしています。", "Só fica jogando."], ["英語だけでなく、日本語も話せます。", "Falo não só inglês, mas também japonês."]] },
    { t: "おかげで e せいで", b: "〜おかげで: graças a, com resultado bom (mas também usado com ironia para resultado ruim, ex.: おかげで遅刻しました). 〜せいで: por culpa de, com resultado ruim.", ex: [["先生のおかげで、合格しました。", "Graças ao professor, fui aprovado."], ["雨のせいで、試合は中止になりました。", "Por causa da chuva, o jogo foi cancelado."]] },
    { t: "ながら e まま", b: "〜ながら: duas ações ao mesmo tempo. 〜たまま: deixar um estado como está.", ex: [["音楽を聞きながら、勉強します。", "Estudo ouvindo música."], ["電気をつけたまま、寝てしまいました。", "Acabei dormindo com a luz acesa."]] },
    { t: "Negação parcial", b: "〜わけではない: não é que. 〜とは限らない: nem sempre, não necessariamente.", ex: [["嫌いなわけではありません。", "Não é que eu não goste."], ["高いものがいいとは限りません。", "Nem sempre o caro é bom."]] }
  ], q: [
    m("Graças ao professor, fui aprovado: 先生の（　）、合格しました。", ["おかげで", "せいで", "まま", "ばかり"]),
    m("Por causa da chuva, o jogo foi cancelado: 雨の（　）、試合は中止になりました。", ["せいで", "おかげで", "ながら", "らしく"]),
    m("Só fica jogando: ゲーム（　）しています。", ["ばかり", "さえ", "らしい", "まま"]),
    m("Estudo ouvindo música: 音楽を聞き（　）、勉強します。", ["ながら", "まま", "ばかり", "らしく"]),
    m("Dormi com a luz acesa: 電気をつけた（　）、寝てしまいました。", ["まま", "ながら", "ばかり", "せいで"]),
    m("Nem sempre o caro é bom: 高いものがいい（　）。", ["とは限りません", "わけです", "らしいです", "ばかりです"]),
    m("Não é que eu não goste: 嫌いな（　）。", ["わけではありません", "ばかりです", "らしいです", "おかげです"]),
    o("Falo não só inglês, mas também japonês.", ["英語", "だけでなく", "日本語も", "話せます"]),
    o("Parece que ele é estudante.", ["彼は", "学生", "らしい", "です"])
  ] });
  add("ja", "N2", { id: "ja8b", t: "N2: premissa e limite", sub: "からには, ながら e つつ, にすぎない, どころか, をめぐって e に応じて", g: [
    { t: "からには e 以上", b: "Já que, uma vez que: a premissa obriga à conclusão.", ex: [["やるからには、最後までやります。", "Já que vou fazer, faço até o fim."], ["約束した以上、守らなければなりません。", "Uma vez que prometi, tenho de cumprir."]] },
    { t: "ながら e つつ concessivos", b: "〜ながら(も) e 〜つつ(も): embora, mesmo sabendo.", ex: [["残念ながら、参加できません。", "Infelizmente, não posso participar."], ["悪いと知りつつ、やってしまいました。", "Mesmo sabendo que era errado, acabei fazendo."]] },
    { t: "にすぎない e にほかならない", b: "〜にすぎない: não passa de. 〜にほかならない: não é outra coisa senão.", ex: [["それは噂にすぎません。", "Isso não passa de boato."], ["成功は努力の結果にほかなりません。", "O sucesso não é outra coisa senão o resultado do esforço."]] },
    { t: "どころか e ばかりか", b: "〜どころか: longe de, muito pelo contrário. 〜ばかりか: não só, como ainda.", ex: [["涼しいどころか、寒いくらいです。", "Longe de estar fresco, está até frio."], ["彼は英語ばかりか、中国語も話せます。", "Ele fala não só inglês, como ainda chinês."]] },
    { t: "をめぐって, に沿って e に応じて", b: "〜をめぐって: em torno de (disputa). 〜に沿って: de acordo com, ao longo de. 〜に応じて: conforme, na medida de.", ex: [["その問題をめぐって、議論が続いています。", "A discussão continua em torno desse problema."], ["予算に応じて、計画を立てます。", "Faço o plano conforme o orçamento."]] }
  ], q: [
    m("Já que vou fazer, faço até o fim: やる（　）、最後までやります。", ["からには", "どころか", "ばかりか", "にすぎず"]),
    m("Infelizmente, não posso participar: 残念（　）、参加できません。", ["ながら", "どころか", "以上", "に応じて"]),
    m("Isso não passa de boato: それは噂（　）。", ["にすぎません", "にわたります", "に応じます", "をめぐります"]),
    m("O sucesso não é outra coisa senão o resultado do esforço: 成功は努力の結果（　）。", ["にほかなりません", "にこたえます", "とは限りません", "どころではありません"]),
    m("Longe de estar fresco, está até frio: 涼しい（　）、寒いくらいです。", ["どころか", "からには", "以上", "つつ"]),
    m("A discussão continua em torno desse problema: その問題（　）、議論が続いています。", ["をめぐって", "に応じて", "に沿って", "ばかりか"]),
    m("Faço o plano conforme o orçamento: 予算（　）、計画を立てます。", ["に応じて", "をめぐって", "どころか", "ながら"]),
    o("Uma vez que prometi, tenho de cumprir.", ["約束した", "以上", "守らなければ", "なりません"]),
    o("Infelizmente, não posso participar.", ["残念ながら", "参加", "できません"])
  ] });
  add("ja", "N1", { id: "ja9b", t: "N1: juízo formal", sub: "を余儀なくされる, にかたくない, いかん, までもない, や否や", g: [
    { t: "を余儀なくされる", b: "Ser forçado a, sem escolha, por circunstância externa.", ex: [["台風で中止を余儀なくされました。", "Por causa do tufão, fomos forçados a cancelar."]] },
    { t: "にかたくない, に足る e に値する", b: "〜にかたくない: não é difícil (imaginar, compreender). 〜に足る: suficiente para, digno de. 〜に値する: merecer.", ex: [["彼の苦労は想像にかたくありません。", "Não é difícil imaginar o sofrimento dele."], ["信頼に足る人物です。", "É uma pessoa digna de confiança."]] },
    { t: "いかんで e いかんによらず", b: "〜いかんで: dependendo de. 〜いかんによらず: seja qual for.", ex: [["結果いかんで、方針を変えます。", "Dependendo do resultado, mudamos a diretriz."], ["理由のいかんによらず、欠席は認めません。", "Seja qual for o motivo, a falta não é aceita."]] },
    { t: "までもない e には及ばない", b: "〜までもない: nem é preciso. 〜には及ばない: não há necessidade de.", ex: [["言うまでもありません。", "Nem é preciso dizer."], ["わざわざ来るには及びません。", "Não há necessidade de vir até aqui."]] },
    { t: "や否や e なり", b: "Mal uma ação acontece, outra se segue. 〜なり costuma descrever a ação inesperada de outra pessoa.", ex: [["ベルが鳴るや否や、教室を飛び出しました。", "Mal o sinal tocou, saiu correndo da sala."], ["帰ってくるなり、寝てしまいました。", "Mal chegou em casa, caiu no sono."]] }
  ], q: [
    m("Fomos forçados a cancelar: 中止を（　）。", ["余儀なくされました", "禁じ得ませんでした", "言うまでもありません", "想像にかたくありません"]),
    m("Não é difícil imaginar o sofrimento dele: 彼の苦労は想像（　）。", ["にかたくありません", "に足りません", "には及びません", "いかんです"]),
    m("É uma pessoa digna de confiança: 信頼（　）人物です。", ["に足る", "いかんの", "や否やの", "までもない"]),
    m("Dependendo do resultado, mudamos a diretriz: 結果（　）、方針を変えます。", ["いかんで", "に足って", "なり", "までもなく"]),
    m("Nem é preciso dizer: 言う（　）。", ["までもありません", "にかたくありません", "に値します", "を余儀なくされます"]),
    m("Não há necessidade de vir até aqui: わざわざ来る（　）。", ["には及びません", "にかたくありません", "に足ります", "いかんです"]),
    m("Mal o sinal tocou, saiu correndo: ベルが鳴る（　）、教室を飛び出しました。", ["や否や", "いかんで", "に足り", "までもなく"]),
    o("Seja qual for o motivo, a falta não é aceita.", ["理由の", "いかんによらず", "欠席は", "認めません"], [["欠席は", "理由の", "いかんによらず", "認めません"]]),
    o("Mal chegou em casa, caiu no sono.", ["帰ってくる", "なり", "寝てしまいました"])
  ] });

  /* ---------------- mandarim ---------------- */
  add("zh", "HSK3", { id: "zh5b", t: "HSK 3: igualdade e ênfase", sub: "跟…一样, 又…又, 除了…以外, 一点儿也不, dever", g: [
    { t: "跟…一样 e 没有…那么", b: "A 跟 B 一样 + adjetivo: tão quanto. A 没有 B 那么 + adjetivo: não tão quanto.", ex: [["我跟他一样高。", "Sou tão alto quanto ele.", "Wǒ gēn tā yíyàng gāo."], ["今天没有昨天那么冷。", "Hoje não está tão frio quanto ontem.", "Jīntiān méiyǒu zuótiān nàme lěng."]] },
    { t: "又…又", b: "Duas qualidades ao mesmo tempo.", ex: [["这个菜又好吃又便宜。", "Este prato é gostoso e barato.", "Zhège cài yòu hǎochī yòu piányi."]] },
    { t: "除了…以外", b: "Com 还 ou 也: além de. Com 都: exceto.", ex: [["除了汉语以外，我还学日语。", "Além de chinês, também estudo japonês.", "Chúle Hànyǔ yǐwài, wǒ hái xué Rìyǔ."], ["除了他以外，大家都来了。", "Exceto ele, todos vieram.", "Chúle tā yǐwài, dàjiā dōu lái le."]] },
    { t: "一点儿也不 e pronome interrogativo com 都", b: "一点儿也不 ou 一点儿都不: nem um pouco. 谁, 什么, 哪儿 seguidos de 都: todo mundo, tudo, em todo lugar.", ex: [["我一点儿也不累。", "Não estou nem um pouco cansado.", "Wǒ yìdiǎnr yě bú lèi."], ["谁都知道。", "Todo mundo sabe.", "Shéi dōu zhīdào."]] },
    { t: "应该, 必须 e 得", b: "应该: deveria. 必须: é obrigatório. 得 (lê-se děi): ter de, na fala.", ex: [["你应该多休息。", "Você deveria descansar mais.", "Nǐ yīnggāi duō xiūxi."], ["我得走了。", "Tenho de ir.", "Wǒ děi zǒu le."]] }
  ], q: [
    m("Sou tão alto quanto ele: 我（　）他一样高。", ["跟", "比", "把", "被"]),
    m("Hoje não está tão frio quanto ontem: 今天（　）昨天那么冷。", ["没有", "除了", "把", "被"]),
    m("Além de chinês, também estudo japonês: （　）汉语以外，我还学日语。", ["除了", "为了", "关于", "对于"]),
    m("Não estou nem um pouco cansado: 我（　）也不累。", ["一点儿", "有点儿", "一下儿", "一会儿"]),
    m("Todo mundo sabe: 谁（　）知道。", ["都", "才", "就", "还"]),
    m("Tenho de ir (fala do dia a dia): 我（　）走了。", ["得", "的", "地", "过"], "Aqui 得 se lê děi."),
    m("Este prato é gostoso e barato: 这个菜（　）好吃（　）便宜。", ["又…又", "越…越", "因为…所以", "虽然…但是"]),
    o("Sou tão alto quanto ele.", ["我", "跟他", "一样", "高"]),
    o("Você deveria descansar mais.", ["你", "应该", "多", "休息"])
  ] });
  add("zh", "HSK4", { id: "zh6b", t: "HSK 4: ponto de vista e grau", sub: "不仅…还, 对…来说, 以为 e 原来, 只好 e 千万, complementos de grau", g: [
    { t: "不仅…还 e 既…又", b: "不仅…还/也: não só, como também. 既…又: tanto quanto.", ex: [["他不仅会说汉语，还会写汉字。", "Ele não só fala chinês, como também escreve caracteres.", "Tā bùjǐn huì shuō Hànyǔ, hái huì xiě Hànzì."], ["这件衣服既漂亮又便宜。", "Esta roupa é bonita e barata.", "Zhè jiàn yīfu jì piàoliang yòu piányi."]] },
    { t: "对…来说 e 在…看来", b: "对…来说: para (alguém). 在…看来: na visão de.", ex: [["对我来说，汉语不难。", "Para mim, chinês não é difícil.", "Duì wǒ lái shuō, Hànyǔ bù nán."], ["在我看来，这个办法不错。", "A meu ver, esta solução é boa.", "Zài wǒ kànlái, zhège bànfǎ búcuò."]] },
    { t: "以为, 原来 e 怪不得", b: "以为: pensar algo que se revela errado. 原来: afinal, na verdade. 怪不得: não é à toa que.", ex: [["我以为他是老师，原来他是学生。", "Achei que ele fosse professor; na verdade, é estudante.", "Wǒ yǐwéi tā shì lǎoshī, yuánlái tā shì xuésheng."], ["怪不得你这么累。", "Não é à toa que você está tão cansado.", "Guàibude nǐ zhème lèi."]] },
    { t: "只好 e 千万", b: "只好: só resta. 千万: absolutamente, partícula de ênfase em pedidos e avisos; com 别/不要 = de jeito nenhum (千万别忘了 = não esqueça de jeito nenhum), mas também em pedidos afirmativos (千万要小心 = tome muito cuidado).", ex: [["没有车了，我只好走路回家。", "Não havia mais ônibus; só me restou voltar a pé.", "Méiyǒu chē le, wǒ zhǐhǎo zǒulù huí jiā."], ["你千万别忘了。", "Não esqueça de jeito nenhum.", "Nǐ qiānwàn bié wàng le."]] },
    { t: "Complementos de grau", b: "极了 e 得不得了 depois do adjetivo: extremamente.", ex: [["好吃极了。", "Delicioso demais.", "Hǎochī jí le."], ["我累得不得了。", "Estou cansado demais.", "Wǒ lèi de bùdéliǎo."]] }
  ], q: [
    m("Para mim, chinês não é difícil: （　）我来说，汉语不难。", ["对", "向", "往", "从"]),
    m("Eu achava, por engano, que ele fosse professor: 我（　）他是老师。", ["以为", "只好", "千万", "不仅"]),
    m("Não é à toa que você está tão cansado: （　）你这么累。", ["怪不得", "不得不", "只好", "千万"]),
    m("Não havia ônibus; só me restou ir a pé: 没有车了，我（　）走路回家。", ["只好", "千万", "原来", "以为"]),
    m("Não esqueça de jeito nenhum: 你（　）别忘了。", ["千万", "只好", "原来", "怪不得"]),
    m("Delicioso demais: 好吃（　）。", ["极了", "很了", "太了", "非常了"]),
    m("Ele não só fala chinês, como também escreve caracteres: 他（　）会说汉语，还会写汉字。", ["不仅", "不管", "尽管", "既然"]),
    o("Para mim, chinês não é difícil.", ["对我来说", "汉语", "不难"], [["汉语", "对我来说", "不难"]]),
    o("Estou cansado demais.", ["我", "累得", "不得了"])
  ] });
  add("zh", "HSK5", { id: "zh7b", t: "HSK 5: lógica do texto", sub: "从而, 否则, 以及, 所谓 e 总之, 趁 e 随着", g: [
    { t: "从而", b: "E assim, com isso: liga a ação ao resultado que ela produz.", ex: [["他努力学习，从而提高了成绩。", "Ele estudou muito e, com isso, melhorou as notas.", "Tā nǔlì xuéxí, cóng'ér tígāo le chéngjì."]] },
    { t: "否则", b: "Senão, caso contrário. Na fala: 不然, 要不然.", ex: [["快走吧，否则会迟到。", "Vamos logo, senão nos atrasamos.", "Kuài zǒu ba, fǒuzé huì chídào."]] },
    { t: "以及", b: "E também, bem como: junta o último item de uma lista, em estilo escrito.", ex: [["老师、学生以及家长都参加了。", "Professores, alunos e também os pais participaram.", "Lǎoshī, xuésheng yǐjí jiāzhǎng dōu cānjiā le."]] },
    { t: "所谓, 可见 e 总之", b: "所谓: o chamado. 可见: vê-se que. 总之: em resumo.", ex: [["所谓成功，就是不放弃。", "O chamado sucesso é não desistir.", "Suǒwèi chénggōng, jiù shì bú fàngqì."], ["总之，我们要努力。", "Em resumo, precisamos nos esforçar.", "Zǒngzhī, wǒmen yào nǔlì."]] },
    { t: "趁 e 随着", b: "趁: aproveitando que. 随着: à medida que, com.", ex: [["趁年轻，多学习。", "Aproveite enquanto é jovem e estude mais.", "Chèn niánqīng, duō xuéxí."], ["随着经济的发展，生活越来越好。", "Com o desenvolvimento da economia, a vida melhora cada vez mais.", "Suízhe jīngjì de fāzhǎn, shēnghuó yuè lái yuè hǎo."]] }
  ], q: [
    m("Vamos logo, senão nos atrasamos: 快走吧，（　）会迟到。", ["否则", "从而", "以及", "随着"]),
    m("Ele estudou muito e, com isso, melhorou as notas: 他努力学习，（　）提高了成绩。", ["从而", "否则", "所谓", "趁"]),
    m("Professores, alunos e também os pais participaram: 老师、学生（　）家长都参加了。", ["以及", "否则", "总之", "可见"]),
    m("Aproveite enquanto é jovem: （　）年轻，多学习。", ["趁", "凭", "随着", "所谓"]),
    m("Com o desenvolvimento da economia: （　）经济的发展，生活越来越好。", ["随着", "趁", "否则", "以及"]),
    m("Em resumo, precisamos nos esforçar: （　），我们要努力。", ["总之", "否则", "从而", "所谓"]),
    m("O chamado sucesso é não desistir: （　）成功，就是不放弃。", ["所谓", "可见", "总之", "从而"]),
    o("Vamos logo, senão nos atrasamos.", ["快走吧", "否则", "会", "迟到"]),
    o("Aproveite enquanto é jovem e estude mais.", ["趁", "年轻", "多", "学习"])
  ] });
  add("zh", "HSK6", { id: "zh8b", t: "HSK 6: argumentação", sub: "与其说…不如说, 不妨 e 何尝, 归根结底, 倘若, 反而", g: [
    { t: "与其说…不如说", b: "Mais do que A, o certo é dizer B.", ex: [["与其说他聪明，不如说他努力。", "Mais do que inteligente, ele é esforçado.", "Yǔqí shuō tā cōngming, bùrú shuō tā nǔlì."]] },
    { t: "不妨 e 何尝", b: "不妨: não custa, que tal. 何尝 em pergunta retórica: e por acaso não?", ex: [["你不妨试一试。", "Não custa experimentar.", "Nǐ bùfáng shì yi shì."], ["我何尝不想去？", "E eu por acaso não quero ir?", "Wǒ hécháng bù xiǎng qù?"]] },
    { t: "归根结底, 换句话说 e 由此可见", b: "归根结底: no fim das contas. 换句话说: em outras palavras. 由此可见: daí se vê.", ex: [["归根结底，这是态度问题。", "No fim das contas, é uma questão de atitude.", "Guīgēn jiédǐ, zhè shì tàidu wèntí."], ["换句话说，他不来了。", "Em outras palavras, ele não vem mais.", "Huàn jù huà shuō, tā bù lái le."]] },
    { t: "倘若 e 假如", b: "倘若: se, caso (registro escrito). 假如: se, caso (neutro, também na fala).", ex: [["倘若明天下雨，活动就取消。", "Se chover amanhã, o evento será cancelado.", "Tǎngruò míngtiān xià yǔ, huódòng jiù qǔxiāo."]] },
    { t: "反而", b: "Pelo contrário: o resultado é o oposto do esperado.", ex: [["吃了药，病反而更重了。", "Tomei o remédio e, pelo contrário, a doença piorou.", "Chī le yào, bìng fǎn'ér gèng zhòng le."]] }
  ], q: [
    m("Não custa experimentar: 你（　）试一试。", ["不妨", "何尝", "反而", "倘若"]),
    m("E eu por acaso não quero ir? 我（　）不想去？", ["何尝", "不妨", "反而", "假如"]),
    m("No fim das contas, é uma questão de atitude: （　），这是态度问题。", ["归根结底", "倘若", "反而", "不妨"]),
    m("Se chover amanhã, o evento será cancelado: （　）明天下雨，活动就取消。", ["倘若", "反而", "不妨", "何尝"]),
    m("Tomei o remédio e, pelo contrário, piorei: 吃了药，病（　）更重了。", ["反而", "从而", "倘若", "不妨"]),
    m("Mais do que inteligente, ele é esforçado: （　）他聪明，不如说他努力。", ["与其说", "换句话说", "归根结底", "由此可见"]),
    m("Em outras palavras, ele não vem mais: （　），他不来了。", ["换句话说", "倘若", "何尝", "反而"]),
    o("Não custa experimentar.", ["你", "不妨", "试一试"]),
    o("Se chover amanhã, o evento será cancelado.", ["倘若", "明天下雨", "活动", "就取消"])
  ] });
  add("zh", "HSK79", { id: "zh9b", t: "HSK 7 a 9: expressões fixas", sub: "Chengyu, 而, 予以 e 加以, 堪称 e 可谓, 与否 e 之际", g: [
    { t: "Quatro chengyu frequentes", b: "一举两得: um gesto, dois ganhos. 半途而废: desistir no meio do caminho. 画蛇添足: desenhar pés na cobra, estragar por acréscimo desnecessário. 守株待兔: esperar a lebre junto ao toco, contar com a sorte sem esforço.", ex: [["这样做可谓一举两得。", "Fazer assim é, pode-se dizer, ganhar duas vezes com um gesto.", "Zhèyàng zuò kěwèi yì jǔ liǎng dé."]] },
    { t: "而", b: "Liga adjetivos (e), marca contraste (mas) ou une finalidade ao verbo (为…而…).", ex: [["他聪明而勤奋。", "Ele é inteligente e diligente.", "Tā cōngming ér qínfèn."], ["为和平而努力。", "Esforçar-se pela paz.", "Wèi hépíng ér nǔlì."]] },
    { t: "予以 e 加以", b: "Verbos de apoio da escrita formal, seguidos de um verbo de duas sílabas: 予以 = dar, conceder (予以批准, aprovar; 予以支持, dar apoio); 加以 = aplicar, proceder a (加以分析, proceder à análise).", ex: [["对这个问题加以分析。", "Proceder à análise desta questão.", "Duì zhège wèntí jiāyǐ fēnxī."], ["申请已予以批准。", "O pedido foi aprovado.", "Shēnqǐng yǐ yǔyǐ pīzhǔn."]] },
    { t: "堪称 e 可谓", b: "堪称: pode ser chamado de. 可谓: pode-se dizer que.", ex: [["这部作品堪称经典。", "Esta obra pode ser chamada de clássico.", "Zhè bù zuòpǐn kānchēng jīngdiǎn."]] },
    { t: "与否 e 之际", b: "与否: ou não. 之际: por ocasião de.", ex: [["成功与否，取决于努力。", "O sucesso ou não depende do esforço.", "Chénggōng yǔfǒu, qǔjué yú nǔlì."], ["新年之际，祝您健康。", "Por ocasião do Ano-Novo, desejo-lhe saúde.", "Xīnnián zhījì, zhù nín jiànkāng."]] }
  ], q: [
    m("Desistir no meio do caminho:", ["半途而废", "一举两得", "画蛇添足", "守株待兔"]),
    m("Estragar algo por acrescentar o desnecessário:", ["画蛇添足", "半途而废", "一举两得", "守株待兔"]),
    m("Contar com a sorte, sem esforço:", ["守株待兔", "画蛇添足", "半途而废", "一举两得"]),
    m("Esta obra pode ser chamada de clássico: 这部作品（　）经典。", ["堪称", "予以", "加以", "与否"]),
    m("Proceder à análise desta questão: 对这个问题（　）分析。", ["加以", "堪称", "之际", "可谓"]),
    m("O sucesso ou não depende do esforço: 成功（　），取决于努力。", ["与否", "之际", "加以", "堪称"]),
    m("Esforçar-se pela paz: 为和平（　）努力。", ["而", "则", "乃", "亦"]),
    o("Ele é inteligente e diligente.", ["他", "聪明", "而", "勤奋"], [["他", "勤奋", "而", "聪明"]]),
    o("Por ocasião do Ano-Novo, desejo-lhe saúde.", ["新年之际", "祝您", "健康"])
  ] });

  /* ---------------- coreano ---------------- */
  add("ko", "T2", { id: "ko5b", t: "TOPIK 2: ligar frases e pedir", sub: "-고 e -지만, pedidos, desejo e convite, antes e depois, comparação", g: [
    { t: "-고 e -지만", b: "-고: e. -지만: mas.", ex: [["저는 학생이고 동생은 회사원이에요.", "Eu sou estudante e meu irmão mais novo trabalha em empresa."], ["비가 오지만 가요.", "Está chovendo, mas eu vou."]] },
    { t: "Pedir e proibir", b: "-(으)세요: faça, por favor. -지 마세요: não faça. -아/어 주세요: faça para mim.", ex: [["여기 앉으세요.", "Sente-se aqui, por favor."], ["사진을 찍지 마세요.", "Não tire fotos, por favor."]] },
    { t: "Desejo e convite", b: "-고 싶다: querer. -(으)ㄹ까요?: vamos?, que tal? -(으)ㅂ시다: vamos (formal).", ex: [["한국에 가고 싶어요.", "Quero ir à Coreia."], ["같이 갈까요?", "Vamos juntos?"]] },
    { t: "Em curso, antes e depois", b: "-고 있다: estar fazendo. -기 전에: antes de. -(으)ㄴ 후에: depois de.", ex: [["지금 공부하고 있어요.", "Estou estudando agora."], ["밥을 먹기 전에 손을 씻어요.", "Lavo as mãos antes de comer."]] },
    { t: "Comparação e negação", b: "보다: do que. 안: não. 못: não conseguir.", ex: [["버스보다 지하철이 빨라요.", "O metrô é mais rápido que o ônibus."], ["저는 술을 못 마셔요.", "Não consigo beber álcool."]] }
  ], q: [
    m("Está chovendo, mas eu vou: 비가 오（　） 가요.", ["지만", "보다", "기 전에", "세요"]),
    m("Sente-se aqui, por favor: 여기 앉（　）.", ["으세요", "지 마세요", "고 싶어요", "고 있어요"]),
    m("Não tire fotos, por favor: 사진을 찍（　）.", ["지 마세요", "으세요", "고 싶어요", "고 있어요"]),
    m("Quero ir à Coreia: 한국에 가（　）.", ["고 싶어요", "지 마세요", "기 전에", "보다"]),
    m("Lavo as mãos antes de comer: 밥을 먹（　） 손을 씻어요.", ["기 전에", "은 후에", "고 싶어", "지 마세요"]),
    m("O metrô é mais rápido que o ônibus: 버스（　） 지하철이 빨라요.", ["보다", "부터", "까지", "한테"]),
    m("Não consigo beber álcool: 저는 술을 （　） 마셔요.", ["못", "잘", "더", "또"]),
    o("Estou estudando agora.", ["지금", "공부하고", "있어요"]),
    o("O metrô é mais rápido que o ônibus.", ["버스보다", "지하철이", "빨라요"], [["지하철이", "버스보다", "빨라요"]])
  ] });
  add("ko", "T3", { id: "ko6b", t: "TOPIK 3: vontade e permissão", sub: "-(으)ㄹ게요, permissão e proibição, contraste, tempo, saber fazer", g: [
    { t: "-(으)ㄹ게요 e -(으)ㄹ래요", b: "-(으)ㄹ게요: eu faço, como promessa ao ouvinte. -(으)ㄹ래요: quero, vou querer; em pergunta: você quer?", ex: [["제가 할게요.", "Eu faço."], ["뭐 먹을래요?", "O que você quer comer?"]] },
    { t: "Permissão e proibição", b: "-아/어도 되다: poder. -(으)면 안 되다: não poder.", ex: [["여기 앉아도 돼요?", "Posso me sentar aqui?"], ["여기서 담배를 피우면 안 돼요.", "Não pode fumar aqui."]] },
    { t: "Contraste e troca", b: "-(으)ㄴ/는 반면에: por outro lado. 대신에: em vez de.", ex: [["값이 싼 반면에 품질이 안 좋아요.", "O preço é baixo; por outro lado, a qualidade não é boa."], ["밥 대신에 빵을 먹었어요.", "Comi pão em vez de arroz."]] },
    { t: "Momento da ação", b: "-자마자: assim que. -는 동안: enquanto. -(으)ㄹ 때: quando.", ex: [["집에 도착하자마자 잤어요.", "Assim que cheguei em casa, dormi."], ["한국에 있는 동안 많이 배웠어요.", "Aprendi muito enquanto estive na Coreia."]] },
    { t: "Saber fazer e ação acabada", b: "-(으)ㄹ 줄 알다: saber fazer. -아/어 버리다: fazer até o fim, muitas vezes com alívio ou pena.", ex: [["운전할 줄 알아요.", "Sei dirigir."], ["다 먹어 버렸어요.", "Comi tudo; não sobrou nada."]] }
  ], q: [
    m("Eu faço, pode deixar: 제가 할（　）.", ["게요", "수록", "뻔했어요", "줄"]),
    m("Posso me sentar aqui? 여기 앉아（　）?", ["도 돼요", "버렸어요", "자마자", "는 동안"]),
    m("Não pode fumar aqui: 여기서 담배를 피우（　）.", ["면 안 돼요", "는 대신에", "자마자", "는 동안"]),
    m("Assim que cheguei em casa, dormi: 집에 도착하（　） 잤어요.", ["자마자", "면 안 돼서", "는 반면에", "ㄹ 줄"]),
    m("Aprendi muito enquanto estive na Coreia: 한국에 있는 （　） 많이 배웠어요.", ["동안", "대신에", "반면에", "줄"]),
    m("Sei dirigir: 운전할 （　） 알아요.", ["줄", "때", "게", "뻔"]),
    m("Comi pão em vez de arroz: 밥 （　） 빵을 먹었어요.", ["대신에", "동안", "자마자", "줄"]),
    o("O preço é baixo; por outro lado, a qualidade não é boa.", ["값이", "싼 반면에", "품질이", "안 좋아요"]),
    o("Assim que cheguei em casa, dormi.", ["집에", "도착하자마자", "잤어요"])
  ] });
  add("ko", "T4", { id: "ko7b", t: "TOPIK 4: opinião e relato", sub: "-는 편이다, -(으)ㄹ 수밖에 없다, acréscimo, -(으)ㄴ/는 줄, -았/었더니", g: [
    { t: "-(으)ㄴ/는 편이다 e -(으)ㄹ 만하다", b: "-(으)ㄴ/는 편이다: tender a, ser mais para. -(으)ㄹ 만하다: valer a pena.", ex: [["저는 일찍 일어나는 편이에요.", "Costumo acordar cedo."], ["이 영화는 볼 만해요.", "Este filme vale a pena ver."]] },
    { t: "-(으)ㄹ 수밖에 없다", b: "Não ter outra opção senão.", ex: [["비가 와서 취소할 수밖에 없어요.", "Chove, então só resta cancelar."]] },
    { t: "Acréscimo", b: "-(으)ㄴ/는 데다가: além de. 뿐만 아니라: não só, mas também.", ex: [["값이 싼 데다가 맛도 좋아요.", "Além de barato, é gostoso."], ["그는 영어뿐만 아니라 일본어도 해요.", "Ele fala não só inglês, mas também japonês."]] },
    { t: "-(으)ㄴ/는 줄 알았다 e 몰랐다", b: "Achava que; não sabia que.", ex: [["한국어가 이렇게 어려운 줄 몰랐어요.", "Não sabia que coreano era tão difícil."]] },
    { t: "-았/었더니", b: "Fiz algo e, como resultado, notei.", ex: [["약을 먹었더니 좋아졌어요.", "Tomei o remédio e melhorei."]] }
  ], q: [
    m("Costumo acordar cedo: 저는 일찍 일어나는 （　）.", ["편이에요", "만해요", "더니요", "데다가요"]),
    m("Este filme vale a pena ver: 이 영화는 볼 （　）.", ["만해요", "편이에요", "뿐이에요", "더니요"]),
    m("Chove, então só resta cancelar: 비가 와서 취소할 （　）.", ["수밖에 없어요", "만해요", "편이에요", "줄 몰랐어요"]),
    m("Além de barato, é gostoso: 값이 싼 （　） 맛도 좋아요.", ["데다가", "편이라", "줄 알고", "더니"]),
    m("Não sabia que coreano era tão difícil: 한국어가 이렇게 어려운 （　）.", ["줄 몰랐어요", "편이에요", "만해요", "수밖에 없어요"]),
    m("Tomei o remédio e melhorei: 약을 먹（　） 좋아졌어요.", ["었더니", "을 만해서", "는 편이라", "을 수밖에"]),
    m("Ele fala não só inglês, mas também japonês: 그는 영어（　） 일본어도 해요.", ["뿐만 아니라", "밖에", "보다", "마저"]),
    o("Além de barato, é gostoso.", ["값이", "싼 데다가", "맛도", "좋아요"]),
    o("Este filme vale a pena ver.", ["이 영화는", "볼", "만해요"])
  ] });
  add("ko", "T5", { id: "ko8b", t: "TOPIK 5: argumentar por escrito", sub: "Causa e fonte, 은커녕, 만큼 e 정도로, -다시피 e -듯이", g: [
    { t: "Meio e causa", b: "-(으)ㅁ으로써: por meio de. (으)로 인해: por causa de.", ex: [["꾸준히 연습함으로써 실력이 늘었다.", "Por meio da prática constante, a habilidade cresceu."], ["폭우로 인해 길이 막혔다.", "Por causa da chuva forte, o trânsito parou."]] },
    { t: "Fonte e comparação", b: "에 따르면: segundo. 에 비해: em comparação com.", ex: [["뉴스에 따르면 내일 눈이 온다고 한다.", "Segundo o noticiário, amanhã neva."], ["작년에 비해 물가가 올랐다.", "Em comparação com o ano passado, os preços subiram."]] },
    { t: "은/는커녕", b: "Longe de; em vez de A, nem B.", ex: [["칭찬은커녕 야단만 맞았다.", "Em vez de elogio, só levei bronca."]] },
    { t: "만큼 e 정도로", b: "-(으)ㄴ/는 만큼: na medida em que. -(으)ㄹ 정도로: a ponto de.", ex: [["노력한 만큼 결과가 나온다.", "O resultado vem na medida do esforço."], ["눈물이 날 정도로 웃었다.", "Ri a ponto de chorar."]] },
    { t: "-다시피 e -듯이", b: "-다시피: como (se sabe, se vê). -듯이: como se.", ex: [["아시다시피 시간이 없습니다.", "Como o senhor sabe, não há tempo."], ["돈을 물 쓰듯이 쓴다.", "Gasta dinheiro como quem gasta água."]] }
  ], q: [
    m("Por causa da chuva forte, o trânsito parou: 폭우（　） 길이 막혔다.", ["로 인해", "에 따르면", "에 비해", "는커녕"]),
    m("Segundo o noticiário, amanhã neva: 뉴스（　） 내일 눈이 온다고 한다.", ["에 따르면", "로 인해", "에 비해", "만큼"]),
    m("Em comparação com o ano passado, os preços subiram: 작년（　） 물가가 올랐다.", ["에 비해", "에 따르면", "은커녕", "다시피"]),
    m("Em vez de elogio, só levei bronca: 칭찬（　） 야단만 맞았다.", ["은커녕", "에 비해", "만큼", "으로써"]),
    m("O resultado vem na medida do esforço: 노력한 （　） 결과가 나온다.", ["만큼", "다시피", "커녕", "따르면"]),
    m("Como o senhor sabe, não há tempo: 아시（　） 시간이 없습니다.", ["다시피", "는 만큼", "기는커녕", "ㅁ으로써"]),
    m("Ri a ponto de chorar: 눈물이 날 （　） 웃었다.", ["정도로", "다시피", "은커녕", "에 비해"]),
    o("Em comparação com o ano passado, os preços subiram.", ["작년에 비해", "물가가", "올랐다"], [["물가가", "작년에 비해", "올랐다"]]),
    o("O resultado vem na medida do esforço.", ["노력한", "만큼", "결과가", "나온다"], [["결과가", "노력한", "만큼", "나온다"]])
  ] });
  add("ko", "T6", { id: "ko9b", t: "TOPIK 6: registro formal e provérbios", sub: "Antes e apesar, partículas de limite, hábito e regra geral, provérbios", g: [
    { t: "-기에 앞서 e -(으)ㅁ에도 불구하고", b: "-기에 앞서 ou 에 앞서: antes de, em fala formal. -(으)ㅁ에도 불구하고: apesar de.", ex: [["발표에 앞서 감사의 말씀을 드립니다.", "Antes da apresentação, deixo meu agradecimento."], ["노력했음에도 불구하고 실패했다.", "Apesar de ter se esforçado, fracassou."]] },
    { t: "(이)나마, 조차 e 마저", b: "(이)나마: ainda que só. 조차: nem mesmo. 마저: até o último.", ex: [["잠시나마 쉴 수 있었다.", "Pude descansar, ainda que só por um momento."], ["이름조차 모른다.", "Não sabe nem o nome."], ["막내마저 떠났다.", "Até o caçula foi embora."]] },
    { t: "-기 일쑤이다 e -는 법이다", b: "-기 일쑤이다: viver fazendo (algo ruim). -는 법이다: é da natureza das coisas.", ex: [["그는 약속을 잊기 일쑤이다.", "Ele vive esquecendo compromissos."], ["노력하면 성공하는 법이다.", "Quem se esforça acaba tendo sucesso."]] },
    { t: "Quatro provérbios (속담)", b: "티끌 모아 태산: juntando poeira, faz-se uma montanha. 원숭이도 나무에서 떨어진다: até o macaco cai da árvore. 가는 말이 고와야 오는 말이 곱다: a palavra que vai gentil volta gentil. 낮말은 새가 듣고 밤말은 쥐가 듣는다: de dia os pássaros ouvem, de noite os ratos ouvem.", ex: [["티끌 모아 태산이라고 하잖아요.", "Dizem que, de grão em grão, faz-se a montanha."]] }
  ], q: [
    m("Apesar de ter se esforçado, fracassou: 노력했음（　） 실패했다.", ["에도 불구하고", "에 앞서", "이나마", "조차"]),
    m("Antes da apresentação, deixo meu agradecimento: 발표（　） 감사의 말씀을 드립니다.", ["에 앞서", "에도 불구하고", "마저", "조차"]),
    m("Não sabe nem o nome: 이름（　） 모른다.", ["조차", "이나마", "에 앞서", "일쑤"]),
    m("Até o caçula foi embora: 막내（　） 떠났다.", ["마저", "나마", "에 앞서", "일쑤"]),
    m("De grão em grão se chega longe:", ["티끌 모아 태산", "원숭이도 나무에서 떨어진다", "가는 말이 고와야 오는 말이 곱다", "낮말은 새가 듣고 밤말은 쥐가 듣는다"]),
    m("Até o especialista erra:", ["원숭이도 나무에서 떨어진다", "티끌 모아 태산", "가는 말이 고와야 오는 말이 곱다", "낮말은 새가 듣고 밤말은 쥐가 듣는다"]),
    m("Ele vive esquecendo compromissos: 그는 약속을 잊（　）.", ["기 일쑤이다", "는 법이다", "음에도 불구하고", "기에 앞서"]),
    o("Pude descansar, ainda que só por um momento.", ["잠시나마", "쉴 수", "있었다"]),
    o("Apesar de ter se esforçado, fracassou.", ["노력했음에도", "불구하고", "실패했다"])
  ] });

  /* ---------------- tagalo ---------------- */
  add("fil", "A2", { id: "fil5b", t: "A2: perguntar, localizar e pedir", sub: "Interrogativos, nasa e wala, paki-, dapat e puwede, frequência", g: [
    { t: "Interrogativos", b: "sino (quem), ano (o quê), saan (onde), nasaan (onde está), kailan (quando), bakit (por quê), paano (como), ilan (quantos).", ex: [["Saan ka nakatira?", "Onde você mora?"], ["Kailan ang kaarawan mo?", "Quando é o seu aniversário?"]] },
    { t: "nasa e wala sa", b: "nasa indica onde algo está; wala … sa indica que não está.", ex: [["Nasa bahay ako.", "Estou em casa."], ["Wala siya sa opisina.", "Ele não está no escritório."]] },
    { t: "Pedidos com paki-", b: "paki- antes da raiz faz o pedido educado; nga suaviza.", ex: [["Pakiabot ng asin.", "Passe o sal, por favor."], ["Pakisara nga ang pinto.", "Feche a porta, por favor."]] },
    { t: "dapat, puwede e bawal", b: "dapat: dever. puwede: poder. bawal: proibido.", ex: [["Dapat kang magpahinga.", "Você deve descansar."], ["Puwede ba akong pumasok?", "Posso entrar?"]] },
    { t: "Frequência", b: "araw-araw (todo dia), palagi (sempre), minsan (às vezes), tuwing (toda vez que, todo).", ex: [["Nag-eehersisyo ako araw-araw.", "Faço exercício todo dia."], ["Tuwing Linggo, nagsisimba sila.", "Todo domingo, eles vão à igreja."]] }
  ], q: [
    m("Onde você mora? （　） ka nakatira?", ["Saan", "Sino", "Kailan", "Ilan"]),
    m("Quando é o seu aniversário? （　） ang kaarawan mo?", ["Kailan", "Sino", "Paano", "Ilan"]),
    m("Estou em casa: （　） bahay ako.", ["Nasa", "Wala", "May", "Ang"]),
    m("Ele não está no escritório: （　） siya sa opisina.", ["Wala", "Nasa", "Huwag", "May"]),
    m("Passe o sal, por favor: （　）abot ng asin.", ["Paki", "Mag", "Nag", "Ipa"]),
    m("Posso entrar? （　） ba akong pumasok?", ["Puwede", "Bawal", "Kailan", "Saan"]),
    m("Faço exercício todo dia: Nag-eehersisyo ako （　）.", ["araw-araw", "minsan", "kahapon", "bukas"]),
    o("Onde você mora?", ["Saan", "ka", "nakatira"]),
    o("Estou em casa.", ["Nasa", "bahay", "ako"])
  ] });
  add("fil", "B1", { id: "fil6b", t: "B1: narrar e opinar", sub: "Sequência, opinião, verbos recíprocos, entender, kapag e noong", g: [
    { t: "Sequência no tempo", b: "bago (antes de), pagkatapos (depois de), noong (quando, no passado), saka (e então).", ex: [["Bago ako kumain, naghugas ako ng kamay.", "Antes de comer, lavei as mãos."], ["Noong bata ako, mahilig akong lumangoy.", "Quando eu era criança, gostava de nadar."]] },
    { t: "Dar opinião", b: "sa tingin ko, sa palagay ko: na minha opinião. para sa akin: para mim.", ex: [["Sa tingin ko, tama ka.", "Na minha opinião, você está certo."]] },
    { t: "Ações em conjunto", b: "mag-…-an indica ação recíproca (e mag- com certas raízes, como em nag-usap); makipag- indica fazer algo com alguém.", ex: [["Nag-usap sila.", "Eles conversaram."], ["Nakipagkita ako sa kaibigan ko.", "Encontrei-me com meu amigo."]] },
    { t: "Entender e sentir", b: "Verbos em ma-…-an para percepção: maintindihan (entender), maramdaman (sentir).", ex: [["Naiintindihan mo ba ako?", "Você me entende?"]] },
    { t: "kapag e noong", b: "kapag: sempre que, quando (hábito ou futuro). noong: quando (passado).", ex: [["Kapag umuulan, hindi ako lumalabas.", "Quando chove, não saio."]] }
  ], q: [
    m("Antes de comer, lavei as mãos: （　） ako kumain, naghugas ako ng kamay.", ["Bago", "Noong", "Kapag", "Saka"]),
    m("Quando eu era criança, gostava de nadar: （　） bata ako, mahilig akong lumangoy.", ["Noong", "Kapag", "Kung", "Bago"]),
    m("Na minha opinião, você está certo: Sa （　） ko, tama ka.", ["tingin", "gusto", "bahay", "araw"]),
    m("Eles conversaram (ação concluída): （　） sila.", ["Nag-usap", "Nag-uusap", "Mag-uusap", "Usapan"]),
    m("Encontrei-me com meu amigo: （　） ako sa kaibigan ko.", ["Nakipagkita", "Kumita", "Tumingin", "Nag-usap"]),
    m("Você me entende? （　） mo ba ako?", ["Naiintindihan", "Nakalimutan", "Narinig", "Nakita"]),
    m("Quando chove, não saio: （　） umuulan, hindi ako lumalabas.", ["Kapag", "Noong", "Bago", "Kaya"]),
    o("Na minha opinião, você está certo.", ["Sa tingin ko", "tama", "ka"]),
    o("Você me entende?", ["Naiintindihan", "mo", "ba", "ako"])
  ] });
  add("fil", "B2", { id: "fil7b", t: "B2: relato e contraste", sub: "sabi ni e ayon sa, na lang e pa lang, dahil sa, imbes na, mismo e pati", g: [
    { t: "Relatar o que alguém disse", b: "sabi ni + pessoa: fulano disse. ayon sa ou ayon kay: segundo.", ex: [["Sabi ni Ana, darating siya bukas.", "A Ana disse que chega amanhã."], ["Ayon sa balita, tataas ang presyo.", "Segundo o noticiário, o preço vai subir."]] },
    { t: "na lang e pa lang", b: "na lang: deixa que, melhor assim (solução). pa lang: ainda só.", ex: [["Ako na lang ang magluluto.", "Deixa que eu cozinho."], ["Alas-sais pa lang.", "Ainda são só seis horas."]] },
    { t: "dahil sa", b: "Por causa de: dahil sa + substantivo; dahil kay + nome de pessoa (dahil kay Ana).", ex: [["Dahil sa trapik, nahuli ako.", "Por causa do trânsito, me atrasei."]] },
    { t: "imbes na e sa halip", b: "imbes na / sa halip na + verbo ou substantivo: em vez de. Sa halip sozinho significa 'em vez disso'.", ex: [["Imbes na magreklamo, tumulong siya.", "Em vez de reclamar, ele ajudou."]] },
    { t: "mismo e pati", b: "mismo: o próprio. pati: até, inclusive.", ex: [["Ikaw mismo ang nagsabi.", "Foi você mesmo quem disse."], ["Pati ang guro ay natawa.", "Até o professor riu."]] }
  ], q: [
    m("Segundo o noticiário, o preço vai subir: （　） sa balita, tataas ang presyo.", ["Ayon", "Sabi", "Imbes", "Pati"]),
    m("A Ana disse que chega amanhã: （　） ni Ana, darating siya bukas.", ["Sabi", "Ayon", "Dahil", "Pati"]),
    m("Por causa do trânsito, me atrasei: （　） sa trapik, nahuli ako.", ["Dahil", "Sabi", "Imbes", "Pati"]),
    m("Em vez de reclamar, ele ajudou: （　） na magreklamo, tumulong siya.", ["Imbes", "Dahil", "Ayon", "Sabi"]),
    m("Deixa que eu cozinho: Ako （　） ang magluluto.", ["na lang", "pa lang", "daw", "kasi"]),
    m("Ainda são só seis horas: Alas-sais （　）.", ["pa lang", "na lang", "mismo", "pati"]),
    m("Foi você mesmo quem disse: Ikaw （　） ang nagsabi.", ["mismo", "pati", "sana", "baka"]),
    o("Por causa do trânsito, me atrasei.", ["Dahil sa trapik", "nahuli", "ako"], [["nahuli", "ako", "Dahil sa trapik"]]),
    o("Foi você mesmo quem disse.", ["Ikaw", "mismo", "ang", "nagsabi"])
  ] });
  add("fil", "C1", { id: "fil8b", t: "C1: provérbios e precisão", sub: "Salawikain, nang e ng, din e rin, conectores formais", g: [
    { t: "Quatro provérbios (salawikain)", b: "Kung may tiyaga, may nilaga: quem tem paciência tem cozido. Kapag may isinuksok, may mabubunot: quem guardou tem de onde tirar. Daig ng maagap ang masipag: o precavido vence o esforçado. Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan: quem não olha de onde veio não chega aonde vai.", ex: [["Kung may tiyaga, may nilaga.", "Quem persevera colhe o resultado."]] },
    { t: "nang e ng", b: "ng marca posse, objeto e o ator em frases de foco no paciente; como ligação depois de palavra terminada em vogal (magandang umaga = maganda + ng) equivale a 'na'. nang liga o verbo ao modo (como), indica quando em oração temporal (Nang dumating siya...) e para que; também intensifica com verbo repetido (kumain nang kumain).", ex: [["Tumakbo siya nang mabilis.", "Ele correu depressa."], ["Bumili siya ng aklat.", "Ele comprou um livro."]] },
    { t: "din e rin, daw e raw", b: "Depois de vogal, w ou y usa-se rin e raw; depois de consoante, din e daw.", ex: [["Maganda rin ang bahay.", "A casa também é bonita."], ["Mabait din siya.", "Ele também é bondoso."]] },
    { t: "Conectores formais", b: "samakatuwid (portanto), bukod dito (além disso), sa madaling salita (em outras palavras), gayunpaman (no entanto).", ex: [["Samakatuwid, kailangan nating kumilos.", "Portanto, precisamos agir."]] }
  ], q: [
    m("Quem persevera colhe o resultado:", ["Kung may tiyaga, may nilaga", "Kapag may isinuksok, may mabubunot", "Daig ng maagap ang masipag", "Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan"]),
    m("Quem guardou tem de onde tirar:", ["Kapag may isinuksok, may mabubunot", "Kung may tiyaga, may nilaga", "Daig ng maagap ang masipag", "Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan"]),
    m("Ele correu depressa: Tumakbo siya （　） mabilis.", ["nang", "ng", "ang", "sa"]),
    m("Ele comprou um livro: Bumili siya （　） aklat.", ["ng", "nang", "si", "kay"]),
    m("A casa também é bonita: Maganda （　） ang bahay.", ["rin", "din", "nang", "mga"]),
    m("Ele também é bondoso: Mabait （　） siya.", ["din", "rin", "nang", "mga"]),
    m("Portanto, precisamos agir: （　）, kailangan nating kumilos.", ["Samakatuwid", "Gayunpaman", "Bukod dito", "Sa madaling salita"]),
    o("Ele correu depressa.", ["Tumakbo", "siya", "nang", "mabilis"]),
    o("Portanto, precisamos agir.", ["Samakatuwid", "kailangan", "nating", "kumilos"])
  ] });
})();
