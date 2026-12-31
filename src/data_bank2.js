/* Kanmon - pacote 2 do banco de questões: amplia os portões dos níveis acima do inicial para que o teste adaptativo
   e a regra de evidência mínima tenham itens suficientes de gramática (lacuna) e de produção (montar a frase).
   Toda lacuna traz a frase em português: a opção certa é a única que produz esse sentido. */
(() => {
  const ADD = {
    ja5: [
      { k: "m", q: "Já fui ao Japão: にほんへ いった（　）が あります。", o: ["こと", "もの", "とき", "ところ"], e: "～た ことが あります: experiência." },
      { k: "m", q: "Espere um pouco, por favor: ちょっと まって（　）。", o: ["ください", "います", "あります", "ましょう"], e: "" },
      { k: "o", q: "Há um livro em cima da mesa.", w: ["つくえの うえ", "に", "ほん", "が", "あります"], a: [["ほん", "が", "つくえの うえ", "に", "あります"]] }
    ],
    ja6: [
      { k: "m", q: "Deixei a passagem comprada com antecedência: 切符を買って（　）。", o: ["おきました", "みました", "くれました", "もらいました"], e: "～ておく: deixar preparado." },
      { k: "m", q: "Meu amigo me ajudou: 友だちが手伝って（　）。", o: ["くれました", "あげました", "もらいました", "やりました"], e: "Quem faz o favor é o sujeito: くれる." },
      { k: "m", q: "Se você vai a Kyoto, recomendo este templo: 京都に行く（　）、この寺がいいですよ。", o: ["なら", "たら", "ば", "ても"], e: "Só なら se liga à forma dicionário." },
      { k: "o", q: "Consigo ler kanji.", w: ["漢字", "が", "読めます"] },
      { k: "o", q: "Fui elogiado pelo professor.", w: ["先生", "に", "ほめられました"] }
    ],
    ja7: [
      { k: "m", q: "Ele já deve ter chegado: 彼はもう着いた（　）です。", o: ["はず", "べき", "たび", "うち"], e: "" },
      { k: "m", q: "Toda vez que vejo esta foto, eu me lembro: この写真を見る（　）、思い出します。", o: ["たびに", "ほど", "はずに", "ことに"], e: "" },
      { k: "m", q: "Decidi parar de fumar: たばこをやめる（　）しました。", o: ["ことに", "ことが", "はずに", "わけに"], e: "ことにする: decisão própria." },
      { k: "o", q: "Pesquisei sobre a cultura japonesa.", w: ["日本の文化", "について", "調べました"] },
      { k: "o", q: "Ele já deve ter chegado.", w: ["彼は", "もう", "着いた", "はずです"], a: [["もう", "彼は", "着いた", "はずです"]] }
    ],
    ja8: [
      { k: "m", q: "Ele com certeza sabe: 彼は知っている（　）。", o: ["に違いない", "にわたる", "に基づく", "次第だ"], e: "" },
      { k: "m", q: "Há risco de vir um tufão: 台風が来る（　）がある。", o: ["おそれ", "つつ", "ものの", "くせ"], e: "" },
      { k: "m", q: "Aviso assim que souber: わかり（　）、ご連絡します。", o: ["次第", "一方", "かねて", "ものの"], e: "Forma ます sem o ます + 次第: assim que." },
      { k: "o", q: "Não tenho escolha senão ir.", w: ["行か", "ざるを", "得ない"] },
      { k: "o", q: "Decidir com base nos dados.", w: ["データ", "に基づいて", "判断する"] }
    ],
    ja9: [
      { k: "m", q: "Encerramos as atividades na data de hoje: 本日（　）閉店いたします。", o: ["をもって", "たりとも", "ならでは", "すら"], e: "" },
      { k: "m", q: "Até uma criança sabe: 子ども（　）知っている。", o: ["すら", "をもって", "ならでは", "ごとく"], e: "" },
      { k: "m", q: "Desejo sem cessar o seu sucesso: ご成功を願って（　）。", o: ["やまない", "極まりない", "禁じ得ない", "べからず"], e: "Só やまない se liga à forma て." },
      { k: "o", q: "Não consigo conter as lágrimas.", w: ["涙を", "禁じ", "得ない"] },
      { k: "o", q: "É um sabor que só esta casa tem.", w: ["この店", "ならでは", "の", "味だ"] }
    ],
    zh5: [
      { k: "m", q: "Ele só chegou às dez, tarde: 他十点（　）来。", o: ["才", "就", "也", "都"], e: "才 marca o que acontece tarde." },
      { k: "m", q: "Ele estuda ouvindo música: 他（　）学习（　）听音乐。", o: ["一边 … 一边", "越 … 越", "因为 … 所以", "虽然 … 但是"], e: "" },
      { k: "o", q: "Coloquei o livro na mesa.", w: ["我", "把", "书", "放在", "桌子上", "了"], a: [["我", "把", "书", "放在", "了", "桌子上"]] }
    ],
    zh6: [
      { k: "m", q: "Ele não só fala chinês como escreve: 他（　）会说中文，而且会写。", o: ["不但", "尽管", "即使", "无论"], e: "" },
      { k: "m", q: "Já que você veio, fique para jantar: （　）你来了，就留下吃饭吧。", o: ["既然", "即使", "无论", "难道"], e: "" },
      { k: "m", q: "Quase não consegui pegar o trem: 我（　）没赶上火车。", o: ["差点儿", "竟然", "难道", "连"], e: "" },
      { k: "o", q: "Mesmo que chova, eu vou.", w: ["即使", "下雨", "我", "也", "去"] },
      { k: "o", q: "Até criança sabe.", w: ["连", "孩子", "都", "知道"] }
    ],
    zh7: [
      { k: "m", q: "Prefiro ir a pé a pegar um ônibus tão cheio: 我（　）走路，也不坐那么挤的车。", o: ["宁可", "与其", "除非", "未必"], e: "" },
      { k: "m", q: "Para que ficar bravo? 你（　）生气呢？", o: ["何必", "未必", "简直", "一旦"], e: "" },
      { k: "m", q: "A empresa foi fundada em 2001: 公司成立（　）2001年。", o: ["于", "以", "将", "被"], e: "于 marca tempo e lugar no chinês escrito." },
      { k: "o", q: "Em vez de esperar por ele, melhor ir sozinho.", w: ["与其", "等他", "不如", "自己去"] },
      { k: "o", q: "Ele não necessariamente sabe disso.", w: ["他", "未必", "知道", "这件事"] }
    ],
    zh8: [
      { k: "m", q: "O método é bom, é verdade, mas caro demais: 这个办法（　）好，但是太贵了。", o: ["固然", "难免", "以免", "莫非"], e: "" },
      { k: "m", q: "A obra dele é querida por todos: 他的作品为大家（　）喜爱。", o: ["所", "被", "把", "以"], e: "为…所: passiva formal." },
      { k: "m", q: "Será que ele esqueceu? （　）他忘了？", o: ["莫非", "无非", "未免", "难免"], e: "" },
      { k: "o", q: "Saia mais cedo para não se atrasar.", w: ["早点儿", "出发", "以免", "迟到"] },
      { k: "o", q: "Ao aprender uma língua é inevitável errar.", w: ["学外语", "难免", "会", "出错"] }
    ],
    zh9: [
      { k: "m", q: "Estudar sem refletir é inútil: 学而不思（　）罔。", o: ["则", "之", "者", "所"], e: "" },
      { k: "m", q: "Por ora, vamos acreditar nele uma vez: 我们（　）相信他一次。", o: ["姑且", "何况", "无不", "反之"], e: "" },
      { k: "m", q: "Solicita-se aprovação (documento oficial): 请（　）批准。", o: ["予以", "把", "被", "让"], e: "" },
      { k: "o", q: "Todos os presentes, sem exceção, elogiaram.", w: ["在场的人", "无不", "称赞"] },
      { k: "o", q: "Tem de ser você a ir.", w: ["这件事", "非", "你去", "不可"] }
    ],
    ko5: [
      { k: "m", q: "Tenho de ir para casa: 집에 （　）.", o: ["가야 해요", "간 적이 있어요", "갈 수 없어요", "가 봤어요"], e: "-아/어야 해요: ter de." },
      { k: "m", q: "Não fui porque choveu: 비가 （　） 안 갔어요.", o: ["와서", "오면", "오려고", "올 수"], e: "" },
      { k: "o", q: "Já comi kimchi.", w: ["김치를", "먹은", "적이", "있어요"] }
    ],
    ko6: [
      { k: "m", q: "O livro que estou lendo agora: 지금 （　） 책", o: ["읽는", "읽은", "읽을", "읽고"], e: "Presente: -는." },
      { k: "m", q: "Mandou que eu viesse cedo: 일찍 （　） 했어요.", o: ["오라고", "온다고", "오냐고", "오자고"], e: "Ordem indireta: -(으)라고." },
      { k: "m", q: "A montanha está visível: 산이 （　）.", o: ["보여요", "봐요", "보게 해요", "보라고 해요"], e: "Passiva de 보다." },
      { k: "o", q: "Parece que está chovendo.", w: ["비가", "오는", "것", "같아요"] },
      { k: "o", q: "Eu decidi fazer exercício.", w: ["저는", "운동하기로", "했어요"] }
    ],
    ko7: [
      { k: "m", q: "É que estou ocupado agora: 지금 （　）.", o: ["바쁘거든요", "바쁠 뻔했어요", "바쁜 척해요", "바쁠수록요"], e: "" },
      { k: "m", q: "Fingiu que não sabia: 모르는 （　）.", o: ["척했어요", "뻔했어요", "덕분이에요", "마련이에요"], e: "" },
      { k: "m", q: "Fui mesmo com chuva: 비가 （　） 갔어요.", o: ["오는데도", "올수록", "오거든", "올 뻔"], e: "" },
      { k: "o", q: "Quase caí na rua.", w: ["길에서", "넘어질", "뻔했어요"] },
      { k: "o", q: "Graças à sua ajuda, terminou bem.", w: ["도와주신", "덕분에", "잘", "끝났어요"] }
    ],
    ko8: [
      { k: "m", q: "Dá para dizer que está quase tudo feito: 거의 다 한 （　）.", o: ["셈이에요", "리가 없어요", "한이에요", "고자 해요"], e: "" },
      { k: "m", q: "Além de barato, é de boa qualidade: 값이 （　） 품질도 좋다.", o: ["쌀뿐더러", "싼들", "싸고자", "쌀 리가"], e: "" },
      { k: "m", q: "Ainda que seja difícil, não desistirei: （　） 포기하지 않겠다.", o: ["어려울지라도", "어려우므로", "어렵고자", "어려운 셈이라"], e: "" },
      { k: "o", q: "Não é possível que seja assim.", w: ["그럴", "리가", "없어요"] },
      { k: "o", q: "Enquanto eu viver, não esquecerei.", w: ["내가", "살아 있는", "한", "잊지 않겠다"], a: [["살아 있는", "한", "내가", "잊지 않겠다"]] }
    ],
    ko9: [
      { k: "m", q: "Prefiro passar fome a roubar: （　） 훔치지는 않겠다.", o: ["굶을지언정", "굶기 그지없이", "굶음에 따라", "굶는 까닭에"], e: "" },
      { k: "m", q: "À medida que a tecnologia avança, a vida também muda: 기술이 （　） 생활도 변한다.", o: ["발전함에 따라", "발전할망정", "발전하기 그지없이", "발전이야말로"], e: "" },
      { k: "m", q: "É mesmo matar dois coelhos com uma cajadada: 그야말로 （　）다.", o: ["일석이조", "동문서답", "사자성어", "훈민정음"], e: "" },
      { k: "o", q: "Sou imensamente grato.", w: ["정말", "감사하기", "그지없습니다"] },
      { k: "o", q: "É justamente esta a resposta que procurávamos.", w: ["이것이야말로", "우리가", "찾던", "답이다"] }
    ]
  };
  ["ja", "zh", "ko"].forEach(l => DATA[l].units.forEach(u => { if (ADD[u.id]) u.q.push(...ADD[u.id]); }));
})();
