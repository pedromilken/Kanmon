/* Kanmon - pacote de punjabi (indo-europeia, indo-árica), na escrita gurmukhi. Escada: CEFR A1 a B1 nesta primeira versão.
   Conteúdo ainda sem revisão de falante nativo. */
(() => {
  const m = (q, o, e) => ({ k: "m", q, o, e: e || "" }), o = (q, w, a) => Object.assign({ k: "o", q, w }, a ? { a } : {});
  DATA.pa = {
    name: "Punjabi", native: "ਪੰਜਾਬੀ", tts: "pa-IN", goal: "CEFR B1", gate: "ਦਰਵਾਜ਼ਾ", group: "ie", sub: "indo-árica", re: "[\\u0A00-\\u0A7F]",
    menu: { alfabeto: "Gurmukhi", trilha: "Trilha A1 a B1", escrita: "Escrita: gurmukhi" },
    alphaIntro: "Na Índia, o punjabi se escreve em gurmukhi, da esquerda para a direita, com uma linha no topo das letras. Cada consoante já traz a vogal a. O punjabi é uma língua de tons: as letras ਘ, ਝ, ਢ, ਧ e ਭ não soam com sopro, como no hindi, e sim mudam o tom da sílaba.",
    decks: [
      { id: "gur", t: "Gurmukhi", c: [["ਅ", "a", "vogal"], ["ਆ", "aa", "vogal"], ["ਇ", "i", "vogal"], ["ਈ", "ii", "vogal"], ["ਉ", "u", "vogal"], ["ਊ", "uu", "vogal"], ["ਏ", "e", "vogal"], ["ਓ", "o", "vogal"], ["ਸ", "sa", "consoante"], ["ਹ", "ha", "consoante"], ["ਕ", "ka", "consoante"], ["ਖ", "kha", "aspirada"], ["ਗ", "ga", "consoante"], ["ਘ", "gha", "consoante de tom"], ["ਚ", "cha", "consoante"], ["ਛ", "chha", "aspirada"], ["ਜ", "ja", "consoante"], ["ਝ", "jha", "consoante de tom"], ["ਟ", "ṭa", "consoante retroflexa"], ["ਡ", "ḍa", "consoante retroflexa"], ["ਤ", "ta", "consoante"], ["ਥ", "tha", "aspirada"], ["ਦ", "da", "consoante"], ["ਧ", "dha", "consoante de tom"], ["ਨ", "na", "consoante"], ["ਪ", "pa", "consoante"], ["ਫ", "pha", "aspirada"], ["ਬ", "ba", "consoante"], ["ਭ", "bha", "consoante de tom"], ["ਮ", "ma", "consoante"], ["ਯ", "ya", "consoante"], ["ਰ", "ra", "consoante"], ["ਲ", "la", "consoante"], ["ਵ", "va", "consoante"], ["ੜ", "ṛa", "consoante retroflexa: r com a língua para trás"]] },
      { id: "voc", t: "Primeiras palavras", word: true, c: [["ਸਤ ਸ੍ਰੀ ਅਕਾਲ", "olá", "sat sri akal"], ["ਧੰਨਵਾਦ", "obrigado", "dhannvad"], ["ਹਾਂ", "sim", "han"], ["ਨਹੀਂ", "não", "nahin"], ["ਘਰ", "casa", "ghar"], ["ਪਾਣੀ", "água", "pani"], ["ਰੋਟੀ", "pão", "roti"], ["ਦੋਸਤ", "amigo", "dost"], ["ਕੰਮ", "trabalho", "kamm"], ["ਸਕੂਲ", "escola", "sakul"], ["ਅੱਜ", "hoje", "ajj"], ["ਕੱਲ੍ਹ", "amanhã; ontem", "kallh"], ["ਸੜਕ", "rua", "sarak"], ["ਪੈਸਾ", "dinheiro", "paisa"], ["ਸਮਾਂ", "tempo", "saman"], ["ਬੱਚਾ", "criança", "bachcha"], ["ਔਰਤ", "mulher", "aurat"], ["ਆਦਮੀ", "homem", "admi"], ["ਸ਼ਹਿਰ", "cidade", "shahir"], ["ਕਿਤਾਬ", "livro", "kitab"], ["ਗੱਡੀ", "carro", "gaddi"], ["ਪਰ", "mas", "par"], ["ਵੀ", "também", "vi"], ["ਬਹੁਤ", "muito", "bahut"]] },
      { id: "voc-A2", t: "Vocabulário A2", word: true, lv: 1, c: [["ਨਾਸ਼ਤਾ", "café da manhã", "nashta"], ["ਖਾਣਾ", "comida, refeição", "khana"], ["ਦੁਕਾਨ", "loja", "dukan"], ["ਟਿਕਟ", "passagem", "tikat"], ["ਸਫ਼ਰ", "viagem", "safar"], ["ਛੁੱਟੀ", "folga, férias", "chhutti"], ["ਰਸੋਈ", "cozinha", "rasoi"], ["ਬਾਜ਼ਾਰ", "mercado", "bazar"], ["ਖੱਬੇ", "à esquerda", "khabbe"], ["ਸੱਜੇ", "à direita", "sajje"], ["ਨੇੜੇ", "perto", "nere"], ["ਦੂਰ", "longe", "dur"]] },
      { id: "voc-B1", t: "Vocabulário B1", word: true, lv: 2, c: [["ਵਿਕਾਸ", "desenvolvimento", "vikas"], ["ਕੰਪਨੀ", "empresa", "kampani"], ["ਤਨਖ਼ਾਹ", "salário", "tankhah"], ["ਸਲਾਹ", "conselho", "salah"], ["ਸਫਲਤਾ", "sucesso", "saphalta"], ["ਅਸਫਲਤਾ", "fracasso", "asaphalta"], ["ਕੋਸ਼ਿਸ਼", "tentativa, esforço", "koshish"], ["ਸ਼ਾਇਦ", "talvez", "shayad"], ["ਅਜੇ", "ainda", "aje"], ["ਮਾਹੌਲ", "ambiente", "mahaul"], ["ਜ਼ਰੂਰੀ", "necessário", "zaruri"], ["ਔਖਾ", "difícil", "aukha"]] }
    ],
    units: [
      { id: "pa1", t: "Cumprimentos e ਹੋਣਾ", sub: "Saudações, verbo ser, ordem da frase, respeito", g: [
        { t: "Cumprimentos e apresentação", b: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ é o cumprimento dos siques e vale para chegar e para sair.", ex: [["ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?", "Olá! Como vai o senhor?", "Sat sri akal! Tuhada ki hal hai?"], ["ਮੇਰਾ ਨਾਮ ਅਨਾ ਹੈ।", "Meu nome é Ana.", "Mera nam Ana hai."]] },
        { t: "Verbo ਹੋਣਾ e a ordem da frase", b: "ਮੈਂ ਹਾਂ, ਤੂੰ ਹੈਂ, ਉਹ ਹੈ, ਅਸੀਂ ਹਾਂ, ਤੁਸੀਂ ਹੋ, ਉਹ ਹਨ. O verbo fica no fim.", ex: [["ਮੈਂ ਵਿਦਿਆਰਥੀ ਹਾਂ।", "Sou estudante.", "Main vidiarthi han."], ["ਉਹ ਅਧਿਆਪਕ ਹੈ।", "Ele é professor.", "Uh adhiapak hai."]] },
        { t: "Respeito", b: "ਤੂੰ é íntimo; ਤੁਸੀਂ é respeitoso e também plural.", ex: [["ਤੁਸੀਂ ਡਾਕਟਰ ਹੋ।", "O senhor é médico.", "Tusin daktar ho."]] }
      ], q: [
        m("Eu sou estudante: ਮੈਂ ਵਿਦਿਆਰਥੀ （　）।", ["ਹਾਂ", "ਹੈ", "ਹੋ", "ਹਨ"]),
        m("Ele é professor: ਉਹ ਅਧਿਆਪਕ （　）।", ["ਹੈ", "ਹਾਂ", "ਹੋ", "ਹੈਂ"]),
        m("O senhor é médico: ਤੁਸੀਂ ਡਾਕਟਰ （　）।", ["ਹੋ", "ਹੈ", "ਹਾਂ", "ਹਨ"]),
        m("Meu nome é Ana: （　） ਨਾਮ ਅਨਾ ਹੈ।", ["ਮੇਰਾ", "ਮੈਂ", "ਮੈਨੂੰ", "ਮੇਰੀ"]),
        m("Tratamento respeitoso:", ["ਤੁਸੀਂ", "ਤੂੰ", "ਉਹ", "ਅਸੀਂ"]),
        m("Eles são: ਉਹ （　）।", ["ਹਨ", "ਹੈ", "ਹੋ", "ਹਾਂ"]),
        o("Sou estudante.", ["ਮੈਂ", "ਵਿਦਿਆਰਥੀ", "ਹਾਂ"]),
        o("Meu nome é Ana.", ["ਮੇਰਾ", "ਨਾਮ", "ਅਨਾ", "ਹੈ"])
      ] },
      { id: "pa2", t: "Gênero, plural e posposições", sub: "Masculino e feminino, plural, ਵਿੱਚ, ਉੱਤੇ, ਦਾ", g: [
        { t: "Gênero e plural", b: "Masculino em ਾ faz plural em ੇ: ਮੁੰਡਾ, ਮੁੰਡੇ. Feminino em ੀ faz plural em ੀਆਂ: ਕੁੜੀ, ਕੁੜੀਆਂ. O adjetivo concorda.", ex: [["ਚੰਗਾ ਮੁੰਡਾ, ਚੰਗੀ ਕੁੜੀ", "menino bom, menina boa", "changa munda, changi kuri"]] },
        { t: "Posposições", b: "Vêm depois do substantivo: ਵਿੱਚ (em), ਉੱਤੇ (sobre), ਤੋਂ (de), ਨੂੰ (a, para).", ex: [["ਕਿਤਾਬ ਮੇਜ਼ ਉੱਤੇ ਹੈ।", "O livro está sobre a mesa.", "Kitab mez utte hai."]] },
        { t: "Posse com ਦਾ, ਦੀ, ਦੇ", b: "Concorda com a coisa possuída.", ex: [["ਰਾਮ ਦਾ ਘਰ", "a casa de Ram", "Ram da ghar"], ["ਰਾਮ ਦੀ ਭੈਣ", "a irmã de Ram", "Ram di bhain"]] }
      ], q: [
        m("Meninos:", ["ਮੁੰਡੇ", "ਮੁੰਡਾ", "ਕੁੜੀ", "ਕੁੜੀਆਂ"]),
        m("Meninas:", ["ਕੁੜੀਆਂ", "ਕੁੜੀ", "ਮੁੰਡੇ", "ਮੁੰਡਾ"]),
        m("Menina boa: （　） ਕੁੜੀ", ["ਚੰਗੀ", "ਚੰਗਾ", "ਚੰਗੇ", "ਚੰਗੀਆਂ"]),
        m("Na cidade: ਸ਼ਹਿਰ （　）", ["ਵਿੱਚ", "ਤੋਂ", "ਨੂੰ", "ਦਾ"]),
        m("Sobre a mesa: ਮੇਜ਼ （　）", ["ਉੱਤੇ", "ਤੋਂ", "ਨੂੰ", "ਦਾ"]),
        m("A casa de Ram: ਰਾਮ （　） ਘਰ", ["ਦਾ", "ਦੀ", "ਦੇ", "ਨੂੰ"]),
        m("A irmã de Ram: ਰਾਮ （　） ਭੈਣ", ["ਦੀ", "ਦਾ", "ਦੇ", "ਨੂੰ"]),
        o("O livro está sobre a mesa.", ["ਕਿਤਾਬ", "ਮੇਜ਼", "ਉੱਤੇ", "ਹੈ"]),
        o("Esta é a casa de Ram.", ["ਇਹ", "ਰਾਮ", "ਦਾ", "ਘਰ", "ਹੈ"])
      ] },
      { id: "pa3", t: "Presente habitual e perguntas", sub: "-ਦਾ e -ਦੀ, ਨਹੀਂ, palavras interrogativas, gostar", g: [
        { t: "Presente habitual", b: "Radical + ਦਾ (homem), ਦੀ (mulher) ou ਦੇ (plural e respeito), mais o presente de ਹੋਣਾ (ਹਾਂ, ਹੈ, ਹੋ, ਹਨ); verbos cujo radical termina em vogal levam ਂ antes de ਦ: ਜਾਣਾ → ਜਾਂਦਾ, ਆਉਣਾ → ਆਉਂਦਾ. Exceções frequentes: ਹੋਣਾ → ਹੁੰਦਾ, ਦੇਣਾ → ਦਿੰਦਾ.", ex: [["ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਦਾ ਹਾਂ।", "Falo punjabi (homem).", "Main Panjabi bolda han."], ["ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਦੀ ਹਾਂ।", "Falo punjabi (mulher).", "Main Panjabi boldi han."]] },
        { t: "Perguntas e negação", b: "ਕੀ no início faz pergunta de sim ou não. ਕੌਣ (quem), ਕਿੱਥੇ (onde), ਕਦੋਂ (quando), ਕਿਉਂ (por quê). ਨਹੀਂ vem antes do verbo, e o auxiliar costuma cair: ਮੈਂ ਨਹੀਂ ਸਮਝਦਾ.", ex: [["ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?", "Onde o senhor mora?", "Tusin kitthe rahinde ho?"], ["ਮੈਂ ਨਹੀਂ ਸਮਝਦਾ।", "Não entendo.", "Main nahin samajhda."]] },
        { t: "Gostar", b: "Quem gosta vai na forma com ਨੂੰ: ਮੈਨੂੰ (eu), ਤੈਨੂੰ (tu), ਉਸਨੂੰ (ele, ela).", ex: [["ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ।", "Gosto de chá.", "Mainu chah pasand hai."]] }
      ], q: [
        m("Falo punjabi (homem): ਮੈਂ ਪੰਜਾਬੀ （　） ਹਾਂ।", ["ਬੋਲਦਾ", "ਬੋਲਦੀ", "ਬੋਲਦੇ", "ਬੋਲਣਾ"]),
        m("Falo punjabi (mulher): ਮੈਂ ਪੰਜਾਬੀ （　） ਹਾਂ।", ["ਬੋਲਦੀ", "ਬੋਲਦਾ", "ਬੋਲਦੇ", "ਬੋਲੋ"]),
        m("Onde o senhor mora? ਤੁਸੀਂ （　） ਰਹਿੰਦੇ ਹੋ?", ["ਕਿੱਥੇ", "ਕਦੋਂ", "ਕੌਣ", "ਕਿਉਂ"]),
        m("Não entendo: ਮੈਂ （　） ਸਮਝਦਾ।", ["ਨਹੀਂ", "ਨਾ", "ਕੀ", "ਵੀ"]),
        m("Gosto de chá: （　） ਚਾਹ ਪਸੰਦ ਹੈ।", ["ਮੈਨੂੰ", "ਮੈਂ", "ਮੇਰਾ", "ਮੇਰੀ"]),
        m("Quem?", ["ਕੌਣ", "ਕਿੱਥੇ", "ਕਦੋਂ", "ਕਿਉਂ"]),
        o("Falo punjabi.", ["ਮੈਂ", "ਪੰਜਾਬੀ", "ਬੋਲਦਾ", "ਹਾਂ"]),
        o("Onde o senhor mora?", ["ਤੁਸੀਂ", "ਕਿੱਥੇ", "ਰਹਿੰਦੇ", "ਹੋ"])
      ] },
      { id: "pa4", t: "A2: agora, passado e futuro", sub: "ਰਿਹਾ ਹੈ, passado e futuro", g: [
        { t: "Ação em curso", b: "Radical + ਰਿਹਾ, ਰਹੀ ou ਰਹੇ, mais ਹੋਣਾ.", ex: [["ਮੈਂ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।", "Estou lendo (homem).", "Main parh riha han."]] },
        { t: "Passado", b: "Com verbo transitivo, o verbo concorda com o objeto: ਕਿਤਾਬ é feminino, daí ਪੜ੍ਹੀ. Com intransitivo, concorda com o sujeito. Na terceira pessoa, o sujeito do transitivo leva ਨੇ: ਉਸ ਨੇ ਕਿਤਾਬ ਪੜ੍ਹੀ (ele leu o livro); com ਮੈਂ, não.", ex: [["ਮੈਂ ਕਿਤਾਬ ਪੜ੍ਹੀ।", "Li o livro.", "Main kitab parhi."], ["ਮੈਂ ਗਿਆ। ਮੈਂ ਗਈ।", "Fui (homem). Fui (mulher).", "Main gia. Main gai."]] },
        { t: "Futuro", b: "ਮੈਂ ਜਾਵਾਂਗਾ (homem), ਜਾਵਾਂਗੀ (mulher); ਉਹ ਜਾਵੇਗਾ, ਜਾਵੇਗੀ.", ex: [["ਮੈਂ ਕੱਲ੍ਹ ਜਾਵਾਂਗਾ।", "Irei amanhã.", "Main kallh javanga."]] }
      ], q: [
        m("Estou lendo (homem): ਮੈਂ ਪੜ੍ਹ （　） ਹਾਂ।", ["ਰਿਹਾ", "ਰਹੀ", "ਰਹੇ", "ਰਹਿੰਦਾ"]),
        m("Li o livro: ਮੈਂ ਕਿਤਾਬ （　）।", ["ਪੜ੍ਹੀ", "ਪੜ੍ਹਿਆ", "ਪੜ੍ਹਦਾ", "ਪੜ੍ਹਾਂਗਾ"]),
        m("Fui (homem): ਮੈਂ （　）।", ["ਗਿਆ", "ਗਈ", "ਗਏ", "ਜਾਂਦਾ"]),
        m("Fui (mulher): ਮੈਂ （　）।", ["ਗਈ", "ਗਿਆ", "ਗਏ", "ਜਾਂਦੀ"]),
        m("Irei (homem): ਮੈਂ （　）।", ["ਜਾਵਾਂਗਾ", "ਜਾਵਾਂਗੀ", "ਜਾਵੇਗਾ", "ਜਾਣਗੇ"]),
        m("Ela irá: ਉਹ （　）।", ["ਜਾਵੇਗੀ", "ਜਾਵੇਗਾ", "ਜਾਵਾਂਗੀ", "ਜਾਣਗੇ"]),
        o("Li o livro.", ["ਮੈਂ", "ਕਿਤਾਬ", "ਪੜ੍ਹੀ"]),
        o("Irei amanhã.", ["ਮੈਂ", "ਕੱਲ੍ਹ", "ਜਾਵਾਂਗਾ"], [["ਕੱਲ੍ਹ", "ਮੈਂ", "ਜਾਵਾਂਗਾ"]])
      ] },
      { id: "pa5", t: "B1: poder, dever e condição", sub: "ਸਕਣਾ, ਚਾਹੀਦਾ, ਪੈਣਾ, ਜੇ … ਤਾਂ", g: [
        { t: "Poder", b: "Radical + ਸਕਦਾ (homem), ਸਕਦੀ (mulher) ou ਸਕਦੇ (plural e respeito), mais ਹੋਣਾ.", ex: [["ਮੈਂ ਆ ਸਕਦਾ ਹਾਂ।", "Posso vir.", "Main a sakda han."]] },
        { t: "Dever e precisar", b: "ਚਾਹੀਦਾ: deveria, precisar de. ਪੈਣਾ: ser obrigado a.", ex: [["ਮੈਨੂੰ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।", "Eu deveria ir.", "Mainu jana chahida hai."], ["ਮੈਨੂੰ ਜਾਣਾ ਪਵੇਗਾ।", "Terei de ir.", "Mainu jana pavega."]] },
        { t: "Condição e conectores", b: "ਜੇ (se) … ਤਾਂ (então). ਪਰ (mas), ਕਿਉਂਕਿ (porque).", ex: [["ਜੇ ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਜਾਵਾਂਗਾ।", "Se chover, não irei.", "Je minh pia, tan main nahin javanga."]] }
      ], q: [
        m("Posso vir (homem): ਮੈਂ ਆ （　） ਹਾਂ।", ["ਸਕਦਾ", "ਸਕਦੀ", "ਸਕਦੇ", "ਸਕਣਾ"]),
        m("Eu deveria ir: ਮੈਨੂੰ ਜਾਣਾ （　） ਹੈ।", ["ਚਾਹੀਦਾ", "ਸਕਦਾ", "ਰਿਹਾ", "ਪਸੰਦ"]),
        m("Terei de ir: ਮੈਨੂੰ ਜਾਣਾ （　）।", ["ਪਵੇਗਾ", "ਸਕਦਾ", "ਚਾਹੁੰਦਾ", "ਰਿਹਾ"]),
        m("Se chover, não irei: （　） ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਜਾਵਾਂਗਾ।", ["ਜੇ", "ਕਿਉਂਕਿ", "ਪਰ", "ਅਤੇ"]),
        m("Mas:", ["ਪਰ", "ਕਿਉਂਕਿ", "ਜੇ", "ਅਤੇ"]),
        m("Porque:", ["ਕਿਉਂਕਿ", "ਪਰ", "ਜੇ", "ਤਾਂ"]),
        o("Eu deveria ir.", ["ਮੈਨੂੰ", "ਜਾਣਾ", "ਚਾਹੀਦਾ", "ਹੈ"]),
        o("Posso vir.", ["ਮੈਂ", "ਆ", "ਸਕਦਾ", "ਹਾਂ"])
      ] }
    ],
    dialogs: [
      { t: "Apresentação", l: [["A", "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੇਰਾ ਨਾਮ ਅਨਾ ਹੈ। ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?", "Olá! Meu nome é Ana. Qual é o seu nome?", "Sat sri akal! Mera nam Ana hai. Tuhada nam ki hai?"], ["B", "ਮੇਰਾ ਨਾਮ ਪੇਦਰੋ ਹੈ।", "Meu nome é Pedro.", "Mera nam Pedro hai."], ["A", "ਤੁਸੀਂ ਕਿੱਥੋਂ ਹੋ?", "De onde o senhor é?", "Tusin kitthon ho?"], ["B", "ਮੈਂ ਬ੍ਰਾਜ਼ੀਲ ਤੋਂ ਹਾਂ। ਅਤੇ ਤੁਸੀਂ?", "Sou do Brasil. E a senhora?", "Main Brazil ton han. Ate tusin?"], ["A", "ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਤੋਂ ਹਾਂ। ਕੀ ਤੁਸੀਂ ਪੰਜਾਬੀ ਬੋਲਦੇ ਹੋ?", "Sou de Amritsar. O senhor fala punjabi?", "Main Amritsar ton han. Ki tusin Panjabi bolde ho?"], ["B", "ਹਾਂ ਜੀ, ਥੋੜ੍ਹੀ ਥੋੜ੍ਹੀ।", "Sim, um pouco.", "Han ji, thoṛhi thoṛhi."]] }
    ],
    levels: [
      { id: "A1", t: "CEFR A1", spec: "O punjabi não tem exame internacional de proficiência; a escada usa o Quadro Europeu.", can: "Ler o gurmukhi, apresentar-se, descrever e perguntar o básico.", u: ["pa1", "pa2", "pa3"] },
      { id: "A2", t: "CEFR A2", spec: "Passado, futuro e ação em curso.", can: "Contar o que fez e o que vai fazer.", u: ["pa4"] },
      { id: "B1", t: "CEFR B1", spec: "Modalidade e condição. Os níveis B2 e C1 entram depois da revisão.", can: "Dizer o que pode, deve e precisa fazer.", u: ["pa5"] }
    ],
    culture: [
      { id: "pa-c1", lv: 0, cat: "lingua", t: "Uma língua, duas escritas", b: "Na Índia, o punjabi se escreve em gurmukhi; no Paquistão, onde vive a maioria dos falantes, em shahmukhi, de base árabe e persa. É uma das poucas línguas indo-europeias com tons: a mesma sequência de sons muda de sentido conforme a melodia da sílaba." },
      { id: "pa-c2", lv: 0, cat: "regioes", t: "O Punjab dividido", b: "Punjab quer dizer cinco rios. Em 1947, a região foi dividida entre a Índia e o Paquistão: Lahore ficou de um lado, Amritsar do outro. O falar majhi, dessa área central, é a base do padrão. Há grandes comunidades no Reino Unido e no Canadá." },
      { id: "pa-c3", lv: 0, cat: "folclore", t: "Bhangra, giddha e Heer Ranjha", b: "O bhangra, dos homens, e a giddha, das mulheres, nasceram como danças de colheita. O Vaisakhi, em abril, marca a colheita e o Ano-Novo. A história de amor de Heer e Ranjha, versificada por Waris Shah no século XVIII, é o poema mais conhecido da língua." },
      { id: "pa-c4", lv: 0, cat: "religiao", t: "O siquismo", b: "O siquismo foi fundado por Guru Nanak, nascido em 1469. O nome gurmukhi quer dizer da boca do guru, e é nessa escrita que está o livro sagrado, o Guru Granth Sahib. No Templo Dourado, em Amritsar, a cozinha comunitária serve refeições gratuitas a qualquer visitante." },
      { id: "pa-c5", lv: 0, cat: "historia", t: "De Ranjit Singh à Partição", b: "O marajá Ranjit Singh unificou o Punjab em 1799 e governou até 1839; dez anos depois, os britânicos anexaram o reino. A Partição de 1947 deslocou milhões de pessoas nos dois sentidos da nova fronteira." }
    ]
  };
})();
