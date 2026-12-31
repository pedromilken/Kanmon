/* Kanmon - alfabetização: o primeiro passo de cada idioma, antes dos portões.
   Cada lição apresenta poucos sinais (de 3 a 8), com som e observação, e depois pratica em três etapas de dificuldade crescente:
   reconhecer (sinal -> leitura), lembrar (leitura -> sinal) e produzir (digitar a leitura, ouvir e escolher).
   Lições curtas e prática de recuperação logo após a apresentação seguem a lógica do exemplo resolvido seguido de prática.
   As respostas entram no log e no modelo do aluno como evidência de "escrita e sons" do primeiro portão do idioma.
   Uma lição é dada por concluída com 80% de acerto. */
const ALPHA = (() => {
  const chunk = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n)); return o; };
  const up = s => [...s].map(c => String.fromCharCode(c.charCodeAt(0) + 0x60)).join("");
  const CACHE = {};

  /* ---------- japonês ---------- */
  const ROWN = ["a", "ka", "sa", "ta", "na", "ha", "ma", "ya", "ra"];
  const VOICED = [["g", 1, 1, "ga gi gu ge go"], ["z", 2, 1, "za ji zu ze zo"], ["d", 3, 1, "da ji zu de do"], ["b", 5, 1, "ba bi bu be bo"], ["p", 5, 2, "pa pi pu pe po"]];
  const YOON = [["き", "ky"], ["し", "sh"], ["ち", "ch"], ["に", "ny"], ["ひ", "hy"], ["み", "my"], ["り", "ry"], ["ぎ", "gy"], ["じ", "j"], ["び", "by"], ["ぴ", "py"]];
  function kana(deckId, name, kata) {
    const rows = DATA[deckId], rd = i => DATA.kanaRows[i].split(" "), out = [];
    const cards = i => [...rows[i]].map((c, j) => c === "-" ? null : [c, rd(i)[j], ""]).filter(Boolean);
    for (let i = 0; i < 9; i++) out.push({ id: deckId + i, grp: deckId, sec: name, t: `Linha ${ROWN[i]}`, cards: cards(i), deck: deckId });
    out.push({ id: deckId + 9, grp: deckId, sec: name, t: "wa, o e n", cards: cards(9).concat(cards(10)), deck: deckId });
    VOICED.forEach(([v, ri, off, r]) => out.push({ id: deckId + "-" + v, grp: deckId + "v", sec: name + ": sons sonoros", t: `Linha ${v}a`, note: v === "p" ? "O círculo (handakuten) transforma h em p." : "Os dois tracinhos (dakuten) deixam o som sonoro.",
      cards: [...rows[ri]].map((c, j) => [String.fromCharCode(c.charCodeAt(0) + off), r.split(" ")[j], "vem de " + c]) }));
    const yo = YOON.map(([b, p]) => ["ゃ", "ゅ", "ょ"].map((s, j) => [kata ? up(b + s) : b + s, p + "auo"[j], ""])).flat();
    [[0, 12, "k, s, t, n"], [12, 21, "h, m, r"], [21, 33, "g, j, b, p"]].forEach(([a, b, t], k) => out.push({ id: deckId + "-y" + k, grp: deckId + "y", sec: name + ": sons combinados", t: `Com ${kata ? "ャ ュ ョ" : "ゃ ゅ ょ"}: ${t}`, note: "Um sinal da coluna i seguido de ya, yu ou yo pequeno forma uma sílaba só.", cards: yo.slice(a, b) }));
    return out;
  }
  function ja() {
    const kj = DATA.ja.decks.find(d => d.id === "kanji");
    return kana("hira", "Hiragana").concat(kana("kata", "Katakana", true), chunk(kj.c, 6).map((cs, i) => ({ id: "kanji" + i, grp: "kanji", sec: "Primeiros kanji", t: cs.map(c => c[0]).join(" "), cards: cs, deck: "kanji", ideo: true })));
  }

  /* ---------- mandarim: pinyin (tons, iniciais, finais) e primeiros caracteres ---------- */
  const PY = [
    ["tons", "Os quatro tons e o tom neutro", "A mesma sílaba muda de sentido conforme a melodia. Ouça os quatro e repita com a mão desenhando a curva no ar.", [["mā", "1º tom: alto e plano", "妈, mãe", "妈"], ["má", "2º tom: sobe, como numa pergunta", "麻, cânhamo", "麻"], ["mǎ", "3º tom: desce e volta a subir", "马, cavalo", "马"], ["mà", "4º tom: cai seco, como uma ordem", "骂, xingar", "骂"], ["ma", "tom neutro: curto e leve", "吗, partícula de pergunta", "吗"]]],
    ["ini1", "Iniciais: b p m f d t n l", "b, d e g não vibram como em português: soam como p, t e c sem sopro. p, t e k levam um sopro de ar.", [["b", "p de pato, sem sopro", "八 bā, oito", "八"], ["p", "p com sopro de ar", "怕 pà, temer", "怕"], ["m", "m de mãe", "妈 mā, mãe", "妈"], ["f", "f de faca", "饭 fàn, refeição", "饭"], ["d", "t de tatu, sem sopro", "大 dà, grande", "大"], ["t", "t com sopro de ar", "他 tā, ele", "他"], ["n", "n de nada", "你 nǐ, você", "你"], ["l", "l de lado", "来 lái, vir", "来"]]],
    ["ini2", "Iniciais: g k h j q x", "j, q e x se fazem com a língua plana atrás dos dentes de baixo e os lábios abertos.", [["g", "c de casa, sem sopro", "高 gāo, alto", "高"], ["k", "c de casa, com sopro", "看 kàn, ver", "看"], ["h", "rr de carro, mais suave", "好 hǎo, bom", "好"], ["j", "dj de dia, com a língua plana", "家 jiā, casa", "家"], ["q", "tch de tia, com sopro", "七 qī, sete", "七"], ["x", "x de xícara, com a língua plana e os lábios abertos", "小 xiǎo, pequeno", "小"]]],
    ["ini3", "Iniciais: zh ch sh r z c s", "zh, ch, sh e r se fazem com a ponta da língua enrolada para trás. Depois dessas e de z, c, s, a letra i não soa como i: só prolonga a consoante.", [["zh", "dj com a língua enrolada para trás", "中 zhōng, meio", "中"], ["ch", "tch com a língua enrolada e sopro", "吃 chī, comer", "吃"], ["sh", "x com a língua enrolada", "是 shì, ser", "是"], ["r", "r do inglês red, com a língua enrolada", "人 rén, pessoa", "人"], ["z", "dz, sem sopro", "在 zài, estar em", "在"], ["c", "ts, com sopro", "菜 cài, prato de comida", "菜"], ["s", "s de sapo", "三 sān, três", "三"]]],
    ["fin1", "Finais simples: a o e i u ü", "ü se escreve u depois de j, q, x e y.", [["a", "a aberto", "八 bā, oito", "八"], ["o", "ô fechado", "波 bō, onda", "波"], ["e", "entre ê e â, feito na garganta", "喝 hē, beber", "喝"], ["i", "i", "你 nǐ, você", "你"], ["u", "u", "不 bù, não", "不"], ["ü", "i com os lábios de u", "女 nǚ, mulher", "女"]]],
    ["fin2", "Finais: ai ei ao ou an en ang eng ong er", "n final encosta a língua nos dentes; ng final soa atrás, no fundo da boca.", [["ai", "ai", "爱 ài, amar", "爱"], ["ei", "ei", "北 běi, norte", "北"], ["ao", "au", "好 hǎo, bom", "好"], ["ou", "ou", "走 zǒu, andar", "走"], ["an", "an, com a língua nos dentes", "看 kàn, ver", "看"], ["en", "ân, com a língua nos dentes", "很 hěn, muito", "很"], ["ang", "ang, nasal do fundo da boca", "上 shàng, em cima", "上"], ["eng", "âng, nasal do fundo da boca", "朋 péng, amigo", "朋"], ["ong", "ung", "中 zhōng, meio", "中"], ["er", "ar com a língua enrolada", "二 èr, dois", "二"]]],
    ["fin3", "Finais com i: ia ie iu ian in ing iang iong", "iu se pronuncia iou; ian soa ien.", [["ia", "ia", "家 jiā, casa", "家"], ["ie", "ié", "谢 xiè, agradecer", "谢"], ["iu", "iou", "六 liù, seis", "六"], ["ian", "ien", "天 tiān, céu, dia", "天"], ["in", "in", "新 xīn, novo", "新"], ["ing", "ing", "听 tīng, ouvir", "听"], ["iang", "iang", "想 xiǎng, pensar, querer", "想"], ["iong", "iung", "用 yòng, usar", "用"]]],
    ["fin4", "Finais com u e ü: ua uo ui uan un uang üe", "ui se pronuncia uei; un se pronuncia uen.", [["ua", "ua", "花 huā, flor", "花"], ["uo", "uô", "多 duō, muito", "多"], ["ui", "uei", "对 duì, certo", "对"], ["uan", "uan", "欢 huān, alegre", "欢"], ["un", "uen", "春 chūn, primavera", "春"], ["uang", "uang", "黄 huáng, amarelo", "黄"], ["üe", "üé", "学 xué, estudar", "学"]]]
  ];
  function zh() {
    const hz = DATA.zh.decks.find(d => d.id === "hanzi");
    return PY.map(([id, t, note, cards]) => ({ id: "py-" + id, grp: id === "tons" ? "tons" : id.slice(0, 3), sec: "Pinyin", t, note, cards, say: 3 }))
      .concat(chunk(hz.c, 5).map((cs, i) => ({ id: "hanzi" + i, grp: "hanzi", sec: "Primeiros caracteres", t: cs.map(c => c[0]).join(" "), cards: cs, deck: "hanzi", ideo: true, note: i ? "" : "Ordem dos traços: de cima para baixo, da esquerda para a direita, horizontal antes de vertical, fora antes de dentro, e o traço que fecha a caixa por último." })));
  }

  /* ---------- coreano: letras e montagem dos blocos ---------- */
  const LI = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", VI = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ", TI = { "ㄱ": 1, "ㄴ": 4, "ㄹ": 8, "ㅁ": 16, "ㅂ": 17, "ㅇ": 21 };
  const LR = { "ㄱ": "g", "ㄴ": "n", "ㄷ": "d", "ㄹ": "r", "ㅁ": "m", "ㅂ": "b", "ㅅ": "s", "ㅇ": "", "ㅈ": "j", "ㅎ": "h" }, VR = { "ㅏ": "a", "ㅓ": "eo", "ㅗ": "o", "ㅜ": "u", "ㅡ": "eu", "ㅣ": "i" }, TR = { "ㄱ": "k", "ㄴ": "n", "ㄹ": "l", "ㅁ": "m", "ㅂ": "p", "ㅇ": "ng" };
  const syl = (l, v, t) => String.fromCharCode(0xAC00 + (LI.indexOf(l) * 21 + VI.indexOf(v)) * 28 + (t ? TI[t] : 0));
  function ko() {
    const jm = DATA.ko.decks.find(d => d.id === "jamo").c, by = k => jm.filter(c => k.includes(c[2]));
    const out = [];
    chunk(by(["consoante"]), 5).forEach((cs, i) => out.push({ id: "jc" + i, grp: "jamo", sec: "Letras do hangul", t: "Consoantes: " + cs.map(c => c[0]).join(" "), cards: cs, deck: "jamo", note: i ? "" : "As consoantes desenham a posição da língua e dos lábios. ㄱ, ㄷ, ㅂ e ㅈ soam mais fracas no começo da palavra e mais sonoras no meio." }));
    chunk(by(["vogal"]), 5).forEach((cs, i) => out.push({ id: "jv" + i, grp: "jamo", sec: "Letras do hangul", t: "Vogais: " + cs.map(c => c[0]).join(" "), cards: cs, deck: "jamo", note: i ? "Um segundo tracinho acrescenta o som de y: ㅏ a, ㅑ ya." : "Traço vertical: a vogal fica à direita da consoante. Traço horizontal: fica embaixo." }));
    out.push({ id: "jx", grp: "jamo", sec: "Letras do hangul", t: "Aspiradas, tensas e compostas", cards: by(["aspirada", "tensa", "vogal composta"]), deck: "jamo", note: "Aspirada: com sopro de ar. Tensa: letra dobrada, som seco e sem sopro." });
    const A = [["ㄱ", "ㅏ"], ["ㄴ", "ㅏ"], ["ㄷ", "ㅏ"], ["ㅁ", "ㅏ"], ["ㅂ", "ㅣ"], ["ㅅ", "ㅣ"], ["ㅈ", "ㅣ"], ["ㅎ", "ㅏ"], ["ㄹ", "ㅣ"], ["ㅇ", "ㅏ"], ["ㅇ", "ㅣ"], ["ㄴ", "ㅓ"]];
    const B = [["ㄱ", "ㅗ"], ["ㄴ", "ㅜ"], ["ㄷ", "ㅗ"], ["ㅁ", "ㅜ"], ["ㅂ", "ㅜ"], ["ㅅ", "ㅗ"], ["ㅈ", "ㅜ"], ["ㅎ", "ㅗ"], ["ㄹ", "ㅗ"], ["ㅇ", "ㅜ"], ["ㄱ", "ㅡ"], ["ㅇ", "ㅡ"]];
    const C = [["ㅎ", "ㅏ", "ㄴ"], ["ㄱ", "ㅜ", "ㄱ"], ["ㅁ", "ㅏ", "ㄹ"], ["ㅂ", "ㅏ", "ㅂ"], ["ㅅ", "ㅏ", "ㅁ"], ["ㄱ", "ㅏ", "ㅇ"], ["ㄴ", "ㅜ", "ㄴ"], ["ㅈ", "ㅣ", "ㅂ"], ["ㅁ", "ㅜ", "ㄹ"], ["ㅇ", "ㅣ", "ㄹ"], ["ㄷ", "ㅗ", "ㄴ"], ["ㅅ", "ㅓ", "ㅇ"]];
    const mk = p => [syl(...p), LR[p[0]] + VR[p[1]] + (p[2] ? TR[p[2]] : ""), p.join(" + ")];
    out.push({ id: "blk1", grp: "blk1", sec: "Montar sílabas", t: "Vogal à direita", cards: A.map(mk), parts: true, note: "Toda sílaba é um bloco que começa por consoante. Com vogal de traço vertical, a consoante fica à esquerda e a vogal à direita. ㅇ no início é mudo." });
    out.push({ id: "blk2", grp: "blk2", sec: "Montar sílabas", t: "Vogal embaixo", cards: B.map(mk), parts: true, note: "Com vogal de traço horizontal, a consoante fica em cima e a vogal embaixo." });
    out.push({ id: "blk3", grp: "blk3", sec: "Montar sílabas", t: "Com consoante final", cards: C.map(mk), parts: true, note: "A terceira peça (batchim) fica embaixo do bloco. ㅇ no fim soa ng; ㄹ no fim soa l; ㄱ e ㅂ no fim soam k e p sem soltar o ar." });
    return out;
  }

  /* ---------- tagalo: particularidades do alfabeto latino e o Baybayin ---------- */
  function fil() {
    const bb = DATA.fil.decks.find(d => d.id === "bayb").c, out = [];
    out.push({ id: "abc", grp: "abc", sec: "Alfabeto latino", t: "O que muda em relação ao português", audio: false, note: "O tagalo se lê como se escreve. Estas são as poucas convenções que fogem do esperado.", cards: [["ng", "nasal único, como o ng de sing", "dígrafo; pode começar a palavra: ngayon"], ["ng (palavra)", "lê-se nang", "partícula de posse e de objeto"], ["mga", "lê-se ma-ngá, com o ng de sing", "marca de plural"], ["ñ", "nh", "em palavras vindas do espanhol"], ["h", "sempre aspirado, como o r de rato na maior parte do Brasil", "hindi, bahay"], ["c f j q v x z", "só em empréstimos e nomes", "não fazem parte das palavras nativas"]] });
    out.push({ id: "bb0", grp: "bayb", sec: "Baybayin", t: "Vogais", cards: bb.slice(0, 3), deck: "bayb", note: "O Baybayin tem só três sinais de vogal: a, e/i e o/u." });
    chunk(bb.slice(3), 5).forEach((cs, i) => out.push({ id: "bb" + (i + 1), grp: "bayb", sec: "Baybayin", t: "Consoantes: " + cs.map(c => c[1].split(",")[0]).join(" "), cards: cs, deck: "bayb", note: i ? "" : "Cada consoante já traz a vogal a." }));
    const K = [["\u1703", "k"], ["\u170A", "b"], ["\u170B", "m"], ["\u170E", "l"]], kd = [];
    K.forEach(([g, r]) => { kd.push([g + "\u1712", r + "i", "sinal em cima"], [g + "\u1713", r + "u", "sinal embaixo"], [g + "\u1714", r, "cruz: sem vogal"]); });
    out.push({ id: "bbk", grp: "bbk", sec: "Baybayin", t: "O kudlit: trocar ou cancelar a vogal", cards: kd, audio: false, note: "Um sinal em cima da consoante troca o a por e ou i; embaixo, por o ou u; a cruz cancela a vogal." });
    return out;
  }
  /* pacotes novos: lições declaradas em DATA[l].alpha como [id, título, nota, cartões] e baralhos de sinais em blocos de 5 */
  const even = cs => { if (cs.length > 1 && cs[cs.length - 1].length < 2) cs[cs.length - 2] = cs[cs.length - 2].concat(cs.pop()); return cs; };
  function generic(l) { const D = DATA[l], out = (D.alpha || []).map(([id, t, note, cards]) => ({ id: l + "-" + id, grp: l + "-son", sec: (D.menu && D.menu.alfabeto) || "Alfabeto", t, note, cards, say: 3 }));
    D.decks.filter(d => !d.word).forEach(dk => even(chunk(dk.c, 5)).forEach((cs, i) => out.push({ id: dk.id + i, grp: dk.id, sec: dk.t, t: cs.map(c => c[0]).join(" "), cards: cs, deck: dk.id, ideo: !ENGINE.alphaDeck(dk) }))); return out; }
  const BUILD = { ja, zh, ko, fil };
  const INTRO = {
    ja: "O japonês usa três escritas ao mesmo tempo. O hiragana (46 sinais) escreve terminações e palavras nativas; o katakana (46) escreve palavras estrangeiras; os kanji carregam o sentido. Comece pelo hiragana: cada sinal é uma sílaba inteira. Vogais longas dobram a duração, e o っ pequeno dobra a consoante seguinte.",
    zh: "O mandarim não tem alfabeto: cada caractere é uma sílaba com sentido. A porta de entrada é o pinyin, a escrita dos sons em letras latinas. Toda sílaba tem inicial, final e tom. Domine os tons e os sons antes de memorizar caracteres.",
    ko: "O hangul é um alfabeto de verdade: 14 consoantes e 10 vogais básicas, criadas no século XV para serem aprendidas depressa. As letras não ficam em fila: são montadas em blocos, um por sílaba. Aprenda as letras e, em seguida, a montar os blocos.",
    fil: "O tagalo usa o alfabeto latino, então você já lê. A alfabetização aqui cobre as poucas convenções próprias (ng, mga) e o Baybayin, a escrita anterior à chegada dos espanhóis, hoje usada em cédulas, logotipos e arte."
  };
  const lessons = l => CACHE[l] || (CACHE[l] = (BUILD[l] || (() => generic(l)))());

  /* prática de uma lição, em três etapas */
  function items(l, L, caps) {
    const uid = DATA[l].levels[0].u[0], pool = lessons(l).filter(x => x.grp === L.grp).flatMap(x => x.cards), wide = lessons(l).filter(x => !!x.ideo === !!L.ideo && !!x.say === !!L.say).flatMap(x => x.cards);
    const B = { skill: uid, tl: l, lv: 1, dim: "script", src: "alpha" }, sayOf = c => L.say ? c[L.say] : c[0], S1 = [], S2 = [], S3 = [];
    const mc = (id, type, q, ans, f, d, c, extra) => { const o = ENGINE.distract(id, ans, [pool.filter(x => f(x) !== ans), wide.filter(x => f(x) !== ans)], f); return o.length === 3 ? { id, ...B, type, d, c: .25, card: c, say: sayOf(c), q: { q, o: [ans, ...o], e: "" }, ...extra } : null; };
    L.cards.forEach(c => {
      const k = `${uid}:A:${L.id}:${c[0]}`;
      if (L.ideo) { S1.push(mc(k + ":m", "read", c[0], c[2], x => x[2], 1, c)); S1.push(mc(k + ":s", "script", c[0], c[1], x => x[1], 1, c)); S2.push(mc(k + ":v", "rev", c[2], c[0], x => x[0], 2, c)); }
      else if (L.parts) { S1.push(mc(k + ":s", "script", c[0], c[1], x => x[1], 1, c)); S2.push(mc(k + ":b", "rev", c[2], c[0], x => x[0], 2, c, { label: "build" })); }
      else { S1.push(mc(k + ":s", "script", c[0], c[1], x => x[1], 1, c)); S2.push(mc(k + ":v", "rev", c[1], c[0], x => x[0], 2, c)); }
      if (!L.say && ENGINE.typeClean(c[1])) S3.push({ id: k + ":t", ...B, type: "type", d: 3, c: .02, card: c, say: sayOf(c), acc: ENGINE.typeAcc(c[1]) });
      if (caps && caps.voice && L.audio !== false) S3.push(mc(k + ":l", "listen", "", c[0], x => x[0], 2, c, { dim: "listen" }));
    });
    const r = ENGINE.rng(L.id + ":" + Date.now()), sh = a => ENGINE.shuffle(a.filter(Boolean), r);
    return sh(S1).concat(sh(S2), sh(S3).slice(0, Math.max(6, 30 - S1.length - S2.length)));
  }
  /* revisão geral: mistura das lições já concluídas */
  function review(l, done, caps, n) { const r = Math.random; return ENGINE.shuffle(lessons(l).filter(x => done[x.id] >= .8).flatMap(x => items(l, x, caps)), r).slice(0, n); }
  const intro = l => INTRO[l] || DATA[l].alphaIntro || "";
  return { lessons, items, review, INTRO, intro };
})();
