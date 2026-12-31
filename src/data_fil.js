/* Kanmon - tagalo (filipino), no mesmo molde dos outros idiomas: decks, portões, questões, diálogos, níveis e cultura.
   O filipino não tem um exame internacional de proficiência; a escada usa os níveis do Quadro Europeu Comum (CEFR), de A1 a C1.
   Chave "fil" (ISO 639-2), para não colidir com o campo `tl` do log (idioma estudado). */
DATA.fil = {
  name: "Tagalo", native: "Tagalog", tts: "fil-PH", goal: "CEFR C1", gate: "tarangkahan",
  decks: [
    { id: "bayb", t: "Baybayin", c: [["\u1700", "a", "vogal"], ["\u1701", "e, i", "vogal"], ["\u1702", "o, u", "vogal"], ["\u1703", "ka", ""], ["\u1704", "ga", ""], ["\u1705", "nga", ""], ["\u1706", "ta", ""], ["\u1707", "da, ra", ""], ["\u1708", "na", ""], ["\u1709", "pa", ""], ["\u170A", "ba", ""], ["\u170B", "ma", ""], ["\u170C", "ya", ""], ["\u170E", "la", ""], ["\u170F", "wa", ""], ["\u1710", "sa", ""], ["\u1711", "ha", ""]] },
    { id: "voc", t: "Primeiras palavras", word: true, c: [["ako", "eu"], ["ikaw", "você"], ["siya", "ele, ela"], ["kami", "nós (sem você)"], ["tayo", "nós (com você)"], ["sila", "eles, elas"], ["oo", "sim"], ["hindi", "não"], ["salamat", "obrigado"], ["kumusta", "como vai"], ["pangalan", "nome"], ["bahay", "casa"], ["tubig", "água"], ["kanin", "arroz cozido"], ["pagkain", "comida"], ["kaibigan", "amigo"], ["guro", "professor"], ["estudyante", "estudante"], ["paaralan", "escola"], ["ngayon", "agora, hoje"], ["bukas", "amanhã"], ["kahapon", "ontem"], ["magkano", "quanto custa"], ["maganda", "bonito"]] }
  ],
  units: [
    { id: "fil1", t: "Sons e Baybayin", sub: "Alfabeto, pronúncia, cumprimentos e a escrita antiga", g: [
      { t: "O alfabeto e os sons", b: "O alfabeto filipino moderno tem 28 letras: as 26 do alfabeto latino, mais ñ e ng. Lê-se como se escreve. O dígrafo ng é um som nasal único, como o de sing em inglês, e pode começar a palavra. Duas grafias fogem da regra: a partícula ng se lê nang, e mga, a marca de plural, se lê manga.", ex: [["ngayon", "agora, hoje"], ["mga bahay", "casas (lê-se manga bahay)"]] },
      { t: "Acento e parada glotal", b: "A posição do acento e a parada brusca no fim da palavra mudam o sentido, embora a escrita comum não as marque.", ex: [["basa", "ler, com acento na primeira sílaba; molhado, com acento e parada na última"]] },
      { t: "Cumprimentos", b: "Magandang + parte do dia. Kumusta vem do espanhol cómo está. A resposta habitual é Mabuti (bem).", ex: [["Magandang umaga!", "Bom dia!"], ["Kumusta ka?", "Como vai você?"], ["Salamat. Walang anuman.", "Obrigado. De nada."]] },
      { t: "Baybayin", b: "A escrita tagala anterior aos espanhóis é um abugida: cada consoante já traz a vogal a. Um sinal acima, o kudlit, troca a vogal para e ou i; abaixo, para o ou u. Um sinal em cruz, criado por um frade espanhol em 1620, cancela a vogal.", ex: [["\u1703 \u1703\u1712 \u1703\u1713 \u1703\u1714", "ka, ki, ku, k"]] }
    ], q: [
      { k: "m", q: "Como se lê mga?", o: ["manga", "maga", "em-gê-a", "miga"], e: "" },
      { k: "m", q: "Como se lê a partícula ng?", o: ["nang", "eng", "nag", "en-gê"], e: "" },
      { k: "m", q: "No Baybayin, o sinal acima da consoante troca a vogal para", o: ["e ou i", "o ou u", "a", "nenhuma vogal"], e: "Abaixo da consoante, a vogal vira o ou u." },
      { k: "m", q: "Boa noite:", o: ["Magandang gabi", "Magandang umaga", "Magandang hapon", "Magandang tanghali"], e: "umaga: manhã; tanghali: meio-dia; hapon: tarde; gabi: noite." },
      { k: "m", q: "De nada:", o: ["Walang anuman", "Magandang araw", "Mabuti naman", "Paalam"], e: "" },
      { k: "m", q: "Quantas letras tem o alfabeto filipino moderno?", o: ["28", "20", "26", "31"], e: "O antigo Abakada tinha 20." },
      { k: "m", q: "O ng de ngayon soa como", o: ["um som nasal único, como em sing", "n e g separados", "nh", "g"], e: "" },
      { k: "o", q: "Como vai você?", w: ["Kumusta", "ka"] }
    ] },
    { id: "fil2", t: "A frase básica", sub: "Predicado primeiro; ang, ng, sa; si, ni, kay; ligadura", g: [
      { t: "O predicado vem primeiro", b: "A ordem normal é predicado e depois tópico: bonita a casa. Não há verbo ser. Na escrita formal, ay inverte a ordem.", ex: [["Maganda ang bahay.", "A casa é bonita."], ["Ang bahay ay maganda.", "A casa é bonita (formal)."]] },
      { t: "Três marcadores", b: "ang marca o tópico, aquilo de que se fala. ng (lê-se nang) marca posse, objeto fora de foco ou agente. sa marca lugar, direção e destinatário. Com nomes de pessoa, usam-se si, ni e kay.", ex: [["Guro si Maria.", "Maria é professora."], ["aklat ni Pedro", "livro de Pedro"], ["Pupunta ako sa paaralan.", "Vou à escola."]] },
      { t: "A ligadura", b: "Entre o adjetivo e o substantivo entra uma ligadura: -ng depois de vogal (magandang bahay); depois de n, a ligadura é -g (bayang magiliw, de bayan 'pátria'); depois das demais consoantes, na (mabait na bata).", ex: [["magandang bahay", "casa bonita"], ["mabait na bata", "criança bondosa"]] },
      { t: "Negar, perguntar, ter", b: "hindi nega predicados. ba marca pergunta de sim ou não. may e mayroon indicam ter ou haver; wala indica não ter ou não haver.", ex: [["Hindi ako guro.", "Não sou professor."], ["Estudyante ka ba?", "Você é estudante?"], ["Wala akong pera.", "Não tenho dinheiro."]] }
    ], q: [
      { k: "m", q: "A casa é bonita: Maganda （　） bahay.", o: ["ang", "ng", "sa", "si"], e: "" },
      { k: "m", q: "Maria é professora: Guro （　） Maria.", o: ["si", "ang", "ni", "kay"], e: "Com nome de pessoa, o tópico leva si." },
      { k: "m", q: "Vou à escola: Pupunta ako （　） paaralan.", o: ["sa", "ng", "ang", "si"], e: "" },
      { k: "m", q: "O livro de Pedro: aklat （　） Pedro", o: ["ni", "si", "kay", "ang"], e: "" },
      { k: "m", q: "Você é estudante? Estudyante ka （　）?", o: ["ba", "na", "pa", "ng"], e: "" },
      { k: "m", q: "Casa bonita:", o: ["magandang bahay", "maganda bahay", "magandang na bahay", "maganda ang bahay"], e: "Depois de vogal, a ligadura é -ng." },
      { k: "m", q: "Não tenho dinheiro: （　） akong pera.", o: ["Wala", "Hindi", "Huwag", "May"], e: "" },
      { k: "o", q: "A casa é bonita.", w: ["Maganda", "ang", "bahay"] },
      { k: "o", q: "Eu não sou professor.", w: ["Hindi", "ako", "guro"] }
    ] },
    { id: "fil3", t: "Pronomes e respeito", sub: "Três séries de pronomes, demonstrativos, po e opo", g: [
      { t: "Três séries de pronomes", b: "Série ang (tópico): ako, ikaw ou ka, siya, kami, tayo, kayo, sila. Série ng (posse e agente): ko, mo, niya, namin, natin, ninyo, nila. Série sa (para, de): akin, iyo, kaniya, amin, atin, inyo, kanila.", ex: [["aklat ko", "meu livro"], ["para sa akin", "para mim"]] },
      { t: "Dois nós", b: "kami exclui quem ouve; tayo inclui. A diferença é obrigatória.", ex: [["Kakain tayo.", "Vamos comer (você também)."], ["Kakain kami.", "Nós vamos comer (você não)."]] },
      { t: "po e opo", b: "po marca respeito a mais velhos, clientes e desconhecidos; opo é o sim respeitoso. Para um só interlocutor respeitado, usa-se o plural kayo.", ex: [["Kumusta po kayo?", "Como vai o senhor?"], ["Opo.", "Sim, senhor."]] },
      { t: "Demonstrativos", b: "ito: perto de quem fala. iyan: perto de quem ouve. iyon: longe dos dois. Lugares: dito, diyan, doon.", ex: [["Ito ang aklat ko.", "Este é o meu livro."]] }
    ], q: [
      { k: "m", q: "Nós, incluindo você:", o: ["tayo", "kami", "sila", "kayo"], e: "" },
      { k: "m", q: "Meu livro: aklat （　）", o: ["ko", "ako", "akin", "mo"], e: "Posse depois do substantivo: série ng." },
      { k: "m", q: "Sim, com respeito:", o: ["Opo", "Oo", "Hindi po", "Sige"], e: "" },
      { k: "m", q: "Isto, perto de mim:", o: ["ito", "iyan", "iyon", "doon"], e: "" },
      { k: "m", q: "Para mim: para sa （　）", o: ["akin", "ko", "ako", "namin"], e: "" },
      { k: "m", q: "Lá, longe dos dois:", o: ["doon", "dito", "diyan", "ito"], e: "" },
      { k: "m", q: "Como vai o senhor? Kumusta （　） kayo?", o: ["po", "ba", "na", "pa"], e: "" },
      { k: "o", q: "Este é o meu livro.", w: ["Ito", "ang", "aklat", "ko"] }
    ] },
    { id: "fil4", t: "Verbos em -um-", sub: "Foco no agente e os três aspectos", g: [
      { t: "Aspecto, não tempo", b: "O verbo tagalo marca se a ação está concluída, em curso ou ainda por começar. O momento vem do contexto ou de palavras como kahapon e bukas.", ex: [["Kumain ako.", "Comi."], ["Kumakain ako.", "Estou comendo."], ["Kakain ako.", "Vou comer."]] },
      { t: "Como se forma", b: "O infixo -um- entra depois da primeira consoante da raiz: kain, kumain. Em curso: -um- mais a primeira sílaba repetida: kumakain. Por começar: só a repetição: kakain. Em raiz que começa por vogal, um- vai à frente: alis, umalis, umaalis, aalis.", ex: [["bili: bumili, bumibili, bibili", "comprar: comprou, está comprando, vai comprar"]] },
      { t: "Quem faz leva ang", b: "Nos verbos em -um-, o foco está em quem age: o agente leva ang ou si, e o objeto leva ng.", ex: [["Bumili si Maria ng aklat.", "Maria comprou um livro."]] }
    ], q: [
      { k: "m", q: "Comi (raiz kain):", o: ["kumain", "kumakain", "kakain", "kainin"], e: "" },
      { k: "m", q: "Estou comendo:", o: ["kumakain", "kumain", "kakain", "kain"], e: "" },
      { k: "m", q: "Vou comprar (raiz bili):", o: ["bibili", "bumili", "bumibili", "bilhin"], e: "" },
      { k: "m", q: "Saí (raiz alis):", o: ["umalis", "aalis", "umaalis", "alisin"], e: "" },
      { k: "m", q: "Ele vai sair:", o: ["Aalis siya", "Umalis siya", "Umaalis siya", "Alis siya"], e: "" },
      { k: "m", q: "Maria comprou um livro: Bumili （　） Maria ng aklat.", o: ["si", "ni", "kay", "ang"], e: "O agente em foco leva si." },
      { k: "o", q: "Estou comendo arroz.", w: ["Kumakain", "ako", "ng", "kanin"] },
      { k: "o", q: "Maria vai comprar peixe.", w: ["Bibili", "si Maria", "ng", "isda"], a: [["Bibili", "ng", "isda", "si Maria"]] }
    ] },
    { id: "fil5", t: "A2", sub: "Verbos em mag-, foco no objeto, querer e ter, números", g: [
      { t: "Verbos em mag-", b: "Concluído: nag-. Em curso: nag- mais repetição. Por começar: mag- mais repetição.", ex: [["mag-aral: nag-aral, nag-aaral, mag-aaral", "estudar: estudou, está estudando, vai estudar"]] },
      { t: "Foco no objeto: -in", b: "Quando o objeto é específico, ele vira o tópico e leva ang; o agente passa para a série ng. Concluído: infixo -in-. Em curso: -in- mais repetição. Por começar: repetição mais -in.", ex: [["Kinain ko ang mangga.", "Comi a manga."], ["Kakainin ko ang mangga.", "Vou comer a manga."]] },
      { t: "i- e -an", b: "i- põe em foco a coisa transferida; -an põe em foco o lugar ou quem recebe.", ex: [["Ibinigay ko ang aklat.", "Dei o livro."], ["Binigyan ko siya ng aklat.", "Dei um livro a ele."]] },
      { t: "Querer, precisar, ter", b: "gusto (querer), ayaw (não querer) e kailangan (precisar) pedem o agente na série ng. Em mayroon e wala, o pronome que vem logo depois recebe a ligadura -ng antes do substantivo: mayroon akong kotse, wala akong pera.", ex: [["Gusto ko ng kape.", "Quero café."], ["Mayroon akong kotse.", "Tenho um carro."]] },
      { t: "Dois sistemas de números", b: "Os números nativos (isa, dalawa, tatlo) contam coisas. Os de origem espanhola (uno, dos, tres) dizem horas, datas e, muitas vezes, preços.", ex: [["alas dos", "duas horas (no relógio)"], ["dalawang oras", "duas horas (de duração)"]] }
    ], q: [
      { k: "m", q: "Estudei (mag-aral):", o: ["nag-aral", "mag-aaral", "nag-aaral", "aralin"], e: "" },
      { k: "m", q: "Estou cozinhando (magluto):", o: ["nagluluto", "nagluto", "magluluto", "lutuin"], e: "" },
      { k: "m", q: "Comi a manga: （　） ko ang mangga.", o: ["Kinain", "Kumain", "Kakain", "Kumakain"], e: "ko com ang no objeto pede foco no objeto." },
      { k: "m", q: "Quero café: （　） ko ng kape.", o: ["Gusto", "Ayaw", "Wala", "Hindi"], e: "" },
      { k: "m", q: "Tenho um carro: （　） akong kotse.", o: ["Mayroon", "May", "Hindi", "Gusto"], e: "Antes do pronome usa-se mayroon; may vem direto antes do substantivo." },
      { k: "m", q: "São duas horas (no relógio):", o: ["alas dos", "dalawang oras", "ikalawa", "dos pesos"], e: "" },
      { k: "o", q: "Eu comi a manga.", w: ["Kinain", "ko", "ang", "mangga"] },
      { k: "o", q: "Estou estudando tagalo.", w: ["Nag-aaral", "ako", "ng", "Tagalog"] }
    ] },
    { id: "fil6", t: "B1", sub: "Verbos em ma-, causativo, partículas de atitude, comparação", g: [
      { t: "ma-, maka- e naka-", b: "ma-, maka- e naka-: ma- forma verbos de estado ou de ação involuntária (mawala, masira) e também verbos de ação como matulog; maka-/naka- indicam capacidade, oportunidade ou ação acidental (nakakita, nakalimutan).", ex: [["Natulog ako.", "Dormi."], ["Nakalimutan ko.", "Esqueci (sem querer)."], ["Nakakita ako ng ibon.", "Consegui ver um pássaro."]] },
      { t: "Causativo", b: "magpa- e ipa- indicam mandar ou deixar fazer.", ex: [["Magpapagupit ako.", "Vou cortar o cabelo (mandar cortar)."]] },
      { t: "Partículas de atitude", b: "Vêm depois da primeira palavra do predicado, em ordem fixa; em frases com ay, contam a partir do predicado, não do começo da frase. daw e din viram raw e rin depois de vogal.", ex: [["Uulan daw.", "Dizem que vai chover."], ["Hindi pa ako kumakain.", "Ainda não comi."]] },
      { t: "Comparação", b: "mas … kaysa sa: mais que. pinaka-: o mais. kasing-: tão quanto.", ex: [["Mas matangkad siya kaysa sa akin.", "Ele é mais alto que eu."], ["pinakamaganda", "a mais bonita"]] },
      { t: "Conectores", b: "dahil (porque), kaya (por isso), pero e ngunit (mas), kung (se), kapag (quando, sempre que), habang (enquanto).", ex: [["Hindi ako pumunta dahil umulan.", "Não fui porque choveu."]] }
    ], q: [
      { k: "m", q: "Dizem que vai chover: Uulan （　）.", o: ["daw", "pala", "nga", "lang"], e: "" },
      { k: "m", q: "Ah, então você está aqui! Nandito ka （　）!", o: ["pala", "daw", "lang", "pa"], e: "" },
      { k: "m", q: "Ele é mais alto que eu: （　） matangkad siya kaysa sa akin.", o: ["Mas", "Pinaka", "Kasing", "Napaka"], e: "" },
      { k: "m", q: "A mais bonita:", o: ["pinakamaganda", "mas maganda", "kasingganda", "napakaganda"], e: "" },
      { k: "m", q: "Esqueci, sem querer:", o: ["Nakalimutan ko", "Kinalimutan ko", "Kalimutan ko", "Kakalimutan ko"], e: "Kinalimutan é esquecer de propósito." },
      { k: "m", q: "Só um: isa （　）", o: ["lang", "din", "daw", "pa"], e: "" },
      { k: "m", q: "Ainda não comi: Hindi （　） ako kumakain.", o: ["pa", "na", "nga", "daw"], e: "" },
      { k: "o", q: "Dizem que ele é rico.", w: ["Mayaman", "daw", "siya"] },
      { k: "o", q: "Ela é mais alta que eu.", w: ["Mas", "matangkad", "siya", "kaysa sa akin"] }
    ] },
    { id: "fil7", t: "B2", sub: "Orações relativas, ação recém-concluída, intensidade, condição", g: [
      { t: "Orações relativas com ligadura", b: "A mesma ligadura do adjetivo une o substantivo à oração que o descreve.", ex: [["ang aklat na binili ko", "o livro que comprei"], ["ang lalaking kumakain", "o homem que está comendo"]] },
      { t: "Acabar de", b: "ka- mais a primeira sílaba repetida indica ação recém-concluída; o agente vai para a série ng e costuma vir lang.", ex: [["Kakakain ko lang.", "Acabei de comer."], ["Kararating ko lang.", "Acabei de chegar."]] },
      { t: "Intensidade", b: "napaka- mais a raiz: muito. A raiz repetida depois de ang exprime admiração.", ex: [["Napakaganda ng dagat.", "O mar é muito bonito."], ["Ang ganda-ganda!", "Que lindo!"]] },
      { t: "Condição, concessão, desejo", b: "kung (se), kahit (mesmo que), bagaman (embora, formal), sana (tomara), baka (talvez).", ex: [["Kahit umulan, pupunta ako.", "Mesmo que chova, eu vou."], ["Sana dumating ka.", "Tomara que você venha."]] },
      { t: "Nomes de ação", b: "pag- mais a raiz forma o nome da ação; pagka- indica logo depois de.", ex: [["pag-aaral", "o estudo"], ["Pagkakain niya, umalis siya.", "Depois de comer, ele saiu."]] }
    ], q: [
      { k: "m", q: "O livro que comprei: ang aklat （　） binili ko", o: ["na", "ng", "ang", "sa"], e: "Depois de consoante, a ligadura é na." },
      { k: "m", q: "O homem que está comendo:", o: ["ang lalaking kumakain", "ang lalaki sa kumakain", "ang lalaki ay ng kumakain", "ang lalaki ni kumakain"], e: "" },
      { k: "m", q: "Acabei de comer: （　） ko lang.", o: ["Kakakain", "Kumain", "Kakain", "Kumakain"], e: "" },
      { k: "m", q: "Muito bonita:", o: ["napakaganda", "pinakamaganda", "kasingganda", "mas maganda"], e: "" },
      { k: "m", q: "Mesmo que chova, eu vou: （　） umulan, pupunta ako.", o: ["Kahit", "Dahil", "Kaya", "Sana"], e: "" },
      { k: "m", q: "Tomara que você venha: （　） dumating ka.", o: ["Sana", "Baka", "Kahit", "Daw"], e: "" },
      { k: "m", q: "Talvez chova: （　） umulan.", o: ["Baka", "Sana", "Kasi", "Pala"], e: "" },
      { k: "o", q: "Acabei de chegar.", w: ["Kararating", "ko", "lang"] },
      { k: "o", q: "Mesmo que chova, eu vou.", w: ["Kahit", "umulan", "pupunta", "ako"], a: [["pupunta", "ako", "Kahit", "umulan"]] }
    ] },
    { id: "fil8", t: "C1", sub: "Registro formal, afixos de alto registro, expressões e provérbios", g: [
      { t: "Três registros", b: "O filipino formal de textos e discursos usa ngunit e subalit (mas), sapagkat (porque) e a inversão com ay. A fala comum usa pero e kasi. Nas cidades, mistura-se com inglês: é o Taglish.", ex: [["Mahirap siya ngunit masaya.", "Ele é pobre, mas feliz (formal)."]] },
      { t: "Afixos de alto registro", b: "maka-: a favor de. mang-: ofício ou hábito. ka-…-an: qualidade ou coletivo. pala-: quem tem o costume de.", ex: [["makabayan", "patriota"], ["mangingisda", "pescador"], ["kalayaan", "liberdade"], ["kabataan", "juventude"]] },
      { t: "Sawikain: expressões idiomáticas", b: "balat-sibuyas (pele de cebola): quem se ofende com facilidade. bukas-palad (palma aberta): generoso. butas ang bulsa (bolso furado): sem dinheiro.", ex: [["Balat-sibuyas siya.", "Ele se ofende com facilidade."]] },
      { t: "Camadas do vocabulário", b: "O tagalo guarda palavras do sânscrito e do malaio (guro, mukha), do hokkien (ate, kuya, pansit, susi), milhares do espanhol (mesa, silya, kutsara, Diyos) e, hoje, do inglês.", ex: [["kuya, ate", "irmão mais velho, irmã mais velha"]] }
    ], q: [
      { k: "m", q: "Mas, em registro formal:", o: ["ngunit", "pero", "kasi", "tapos"], e: "" },
      { k: "m", q: "Porque, em registro formal:", o: ["sapagkat", "kasi", "kaya", "pala"], e: "" },
      { k: "m", q: "Liberdade:", o: ["kalayaan", "kabataan", "kagandahan", "kaibigan"], e: "" },
      { k: "m", q: "Patriota, a favor da pátria:", o: ["makabayan", "kababayan", "bayani", "pambayan"], e: "bayani é herói; kababayan é conterrâneo." },
      { k: "m", q: "Pescador:", o: ["mangingisda", "palaisdaan", "isdaan", "mag-isda"], e: "" },
      { k: "m", q: "Balat-sibuyas descreve alguém", o: ["que se ofende com facilidade", "generoso", "sem dinheiro", "muito corajoso"], e: "" },
      { k: "m", q: "Bukas-palad descreve alguém", o: ["generoso", "que se ofende com facilidade", "preguiçoso", "sem dinheiro"], e: "" },
      { k: "o", q: "A casa é bonita (ordem formal).", w: ["Ang bahay", "ay", "maganda"] },
      { k: "o", q: "Ele é patriota, mas é pobre.", w: ["Makabayan", "siya", "ngunit", "mahirap"] }
    ] }
  ],
  dialogs: [
    { t: "Apresentação", l: [["A", "Magandang umaga! Ako si Ana. Ano ang pangalan mo?", "Bom dia! Eu sou Ana. Qual é o seu nome?"], ["B", "Magandang umaga! Ako si Pedro.", "Bom dia! Eu sou Pedro."], ["A", "Taga-saan ka, Pedro?", "De onde você é, Pedro?"], ["B", "Taga-Brazil ako.", "Sou do Brasil."], ["A", "Estudyante ka ba?", "Você é estudante?"], ["B", "Oo, estudyante ako. Ikinagagalak kitang makilala.", "Sim, sou estudante. Prazer em conhecê-la."]] },
    { t: "Na feira", l: [["A", "Magandang hapon po. Ano po ang sa inyo?", "Boa tarde. O que o senhor deseja?"], ["B", "Magkano po ang mangga?", "Quanto custa a manga?"], ["A", "Singkuwenta pesos po ang isang kilo.", "Cinquenta pesos o quilo."], ["B", "Pabili po ng dalawang kilo.", "Quero comprar dois quilos, por favor."], ["A", "Heto po. Salamat po!", "Aqui está. Obrigada!"], ["B", "Salamat din po.", "Obrigado também."]] },
    { t: "A rotina", l: [["A", "Anong oras ka gumigising?", "A que horas você acorda?"], ["B", "Gumigising ako nang alas-kuwatro.", "Acordo às quatro."], ["A", "Ang aga! Ano ang ginagawa mo sa umaga?", "Que cedo! O que você faz de manhã?"], ["B", "Nag-aaral ako ng Tagalog.", "Estudo tagalo."], ["A", "Mahirap ba ang Tagalog?", "O tagalo é difícil?"], ["B", "Medyo mahirap, pero masaya.", "Um pouco difícil, mas divertido."]] }
  ],
  levels: [
    { id: "A1", t: "CEFR A1", spec: "O filipino não tem exame internacional de proficiência; a escada usa o Quadro Europeu Comum. A1: cerca de 500 palavras.", can: "Cumprimentar, apresentar-se, comprar e entender frases simples; ler o alfabeto e reconhecer o Baybayin.", u: ["fil1", "fil2", "fil3", "fil4"] },
    { id: "A2", t: "CEFR A2", spec: "Cerca de 1.000 palavras; os focos verbais mais comuns.", can: "Falar da rotina e de fatos passados, pedir e oferecer, lidar com horas e preços.", u: ["fil5"] },
    { id: "B1", t: "CEFR B1", spec: "Cerca de 2.000 palavras; partículas de atitude e comparação.", can: "Conversar sobre temas conhecidos, contar o que ouviu dizer, explicar motivos.", u: ["fil6"] },
    { id: "B2", t: "CEFR B2", spec: "Cerca de 4.000 palavras; orações complexas.", can: "Acompanhar notícias e conversas em ritmo natural, inclusive com mistura de inglês.", u: ["fil7"] },
    { id: "C1", t: "CEFR C1", spec: "Registro formal e literário.", can: "Ler textos acadêmicos e literários em filipino e ajustar o registro à situação.", u: ["fil8"] }
  ],
  culture: [
    { id: "f1", lv: 0, cat: "lingua", t: "Tagalo, pilipino, filipino", b: "As Filipinas têm perto de 180 línguas. Em 1937, o tagalo, falado em Manila e arredores, foi escolhido como base da língua nacional, chamada Pilipino a partir de 1959 e Filipino na Constituição de 1987. Filipino e inglês são as línguas oficiais. Na prática, filipino é o tagalo padronizado e aberto a palavras das outras línguas do país." },
    { id: "f2", lv: 0, cat: "lingua", t: "Respeito: po, mano, kuya e ate", b: "Além de po e opo, o respeito aparece no gesto do mano: levar a mão do mais velho à própria testa. Chama-se de kuya (irmão mais velho) e ate (irmã mais velha) qualquer pessoa um pouco mais velha, do motorista à vendedora; as duas palavras vêm do hokkien. O espírito de ajuda mútua da comunidade tem nome: bayanihan." },
    { id: "f3", lv: 0, cat: "lingua", t: "Baybayin ontem e hoje", b: "O Baybayin pertence à família das escritas da Índia. A Doctrina Christiana, de 1593, um dos primeiros livros impressos nas Filipinas, traz o texto em espanhol, em tagalo com letras latinas e em Baybayin. A escrita caiu em desuso no período colonial e hoje volta em cédulas, logotipos e tatuagens." },
    { id: "f4", lv: 0, cat: "folclore", t: "Aswang, kapre e companhia", b: "O aswang é o ser que muda de forma e ataca à noite; a manananggal separa o tronco das pernas e voa. O kapre é um gigante que fuma charuto no alto das árvores, o tikbalang tem cabeça de cavalo e faz o viajante se perder, e os duwende vivem em montículos de terra: ao passar, pede-se licença com tabi-tabi po. Maria Makiling é a diwata, a fada protetora do monte Makiling." },
    { id: "f5", lv: 0, cat: "folclore", t: "Mitos de origem e epopeias", b: "No mito tagalo, o primeiro homem e a primeira mulher, Malakas (forte) e Maganda (bela), saem de um bambu partido por um pássaro. Bathala era a divindade suprema. Cada povo tem a sua epopeia cantada: Biag ni Lam-ang entre os ilocanos, Hinilawod em Panay e Darangen entre os maranaos, este reconhecido pela Unesco." },
    { id: "f6", lv: 0, cat: "folclore", t: "Fiestas e o Natal mais longo", b: "Cada cidade tem a festa do seu padroeiro. As mais conhecidas são o Sinulog, em Cebu, e o Ati-Atihan, em Kalibo, ambas em janeiro, e o Pahiyas, em Lucban, em maio. O Natal começa em setembro, o primeiro dos meses cujo nome em inglês termina em ber, e culmina no Simbang Gabi, nove missas de madrugada antes do dia 25." },
    { id: "f7", lv: 0, cat: "regioes", t: "Luzon, Visayas e Mindanao", b: "São mais de 7.600 ilhas em três grupos. Luzon, ao norte, tem Manila e a área tagala. As Visayas, no centro, falam sobretudo cebuano, hiligaynon e waray. Mindanao, ao sul, reúne cebuano, línguas de povos muçulmanos e muitas outras. Bom dia é Magandang umaga em tagalo, Maayong buntag em cebuano e Naimbag a bigat em ilocano." },
    { id: "f8", lv: 0, cat: "regioes", t: "Sotaques do tagalo e o chavacano", b: "O tagalo de Manila é a referência. O de Batangas é conhecido pela entonação forte e pela expressão ala eh; o de Bulacan é tido como o mais tradicional. Em Zamboanga, em Mindanao, fala-se chavacano, um crioulo de base espanhola que um falante de português entende em boa parte." },
    { id: "f9", lv: 0, cat: "regioes", t: "Bangsamoro e Cordillera", b: "No sul de Mindanao fica a Região Autônoma de Bangsamoro, de maioria muçulmana, criada em 2019. No norte de Luzon, os povos da Cordillera construíram os terraços de arroz de Banaue, patrimônio da Unesco, e resistiram em grande parte à colonização espanhola." },
    { id: "f10", lv: 0, cat: "religiao", t: "O maior país católico da Ásia", b: "No censo de 2020, cerca de 79% dos filipinos se declararam católicos e 6% muçulmanos. O catolicismo chegou com os espanhóis: a imagem do Santo Niño de Cebu foi um presente de Magalhães, em 1521. A procissão do Nazareno Negro, em Manila, reúne multidões em janeiro. O islã é anterior: chegou ao arquipélago de Sulu no século XIV." },
    { id: "f11", lv: 0, cat: "religiao", t: "Anitos e babaylan", b: "Antes dos espanhóis, cultuavam-se os anito, espíritos dos antepassados e da natureza, e a babaylan, quase sempre mulher, conduzia os rituais de cura. Essas crenças se misturaram ao catolicismo popular: amuletos (anting-anting), promessas e curandeiros seguem presentes." },
    { id: "f12", lv: 0, cat: "historia", t: "Uma linha do tempo", b: "Antes de 1521, comunidades chamadas barangay comerciavam com a China e o Sudeste Asiático. Fernão de Magalhães, navegador português a serviço da Espanha, chegou em 1521 e morreu em Mactan, enfrentando Lapulapu. A Espanha governou de 1565 a 1898 e deu ao país o nome de Filipe II. José Rizal foi executado em 1896; a independência foi proclamada em 12 de junho de 1898, mas seguiram-se o domínio dos Estados Unidos, a ocupação japonesa e, em 1946, a independência definitiva." },
    { id: "f13", lv: 0, cat: "historia", t: "Laços com a China", b: "O comércio com a China vem ao menos do século X. Os mercadores de Fujian deixaram palavras do hokkien no tagalo: pansit, lumpia, siopao, susi (chave), suki (freguês), ate e kuya. Binondo, em Manila, fundado em 1594, é considerado o bairro chinês mais antigo do mundo. Durante 250 anos, os galeões levaram seda e porcelana chinesas de Manila a Acapulco." },
    { id: "f14", lv: 0, cat: "historia", t: "Laços com o Japão", b: "Nos séculos XVI e XVII, mercadores e cristãos japoneses viviam em Dilao, hoje parte de Manila; o senhor feudal cristão Takayama Ukon se exilou ali em 1614. De 1942 a 1945, o Japão ocupou o país, período marcado pela Marcha da Morte de Bataan e pela destruição de Manila. O jogo de pedra, papel e tesoura se chama jack-en-poy, do japonês jan-ken-pon." },
    { id: "f15", lv: 0, cat: "historia", t: "Laços com a Coreia", b: "É o laço mais recente dos três. Cerca de 7.400 soldados filipinos lutaram na Guerra da Coreia, de 1950 a 1953, ao lado do Sul. Desde os anos 2000, muitos coreanos estudam inglês nas Filipinas, e a música e as séries coreanas estão entre as mais populares do país." }
  ]
};
DATA.shared.push({ id: "x8", t: "As Filipinas no mesmo mar", b: "O tagalo não usa caracteres chineses nem pertence à mesma família de nenhuma das outras três línguas: é austronésio, parente do malaio e do havaiano. O que o liga a elas é a história. Manila foi por séculos o porto onde se encontravam mercadores de Fujian, cristãos japoneses e galeões espanhóis; o país foi ocupado pelo Japão e lutou na Guerra da Coreia. Os laços com a China e o Japão são antigos e profundos; com a Coreia, são do século XX em diante." });
