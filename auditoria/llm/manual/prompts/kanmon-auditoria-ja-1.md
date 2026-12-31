# Auditoria do conteúdo de japonês do Kanmon (parte 1 de 3)

Você vai auditar o material de uma ferramenta de ensino de japonês para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 177 linhas. As colunas que importam:

- `id`: identificador da linha. Copie-o sem alterar.
- `nivel` e `portao`: nível e lição a que a linha pertence.
- `tipo`: o que a linha é (frase de exemplo, pergunta de completar, pergunta de ordenar, palavra, sinal da escrita, fala de diálogo, nota cultural).
- `texto_no_idioma`: o texto a conferir. Em perguntas de completar, é a resposta dada como certa.
- `leitura`: transcrição em letras latinas, quando há.
- `portugues`: tradução ou enunciado em português. Em perguntas de completar, a lacuna aparece como （　）.
- `contexto`: informação de apoio. Em perguntas, lista as opções erradas depois de "erradas:".

## O que conferir em cada linha

1. O texto no idioma está correto: ortografia, sinais diacríticos, gramática, concordância e escolha de palavras.
2. Um falante nativo diria isso assim, no registro indicado.
3. A transcrição em letras latinas corresponde ao texto.
4. A tradução em português corresponde ao texto.
5. Em perguntas: a resposta dada como certa é de fato certa, e nenhuma das opções erradas também serve.
6. O conteúdo cabe no nível indicado.
7. Em notas culturais e históricas: datas, nomes e afirmações estão corretos.

## Regras

- Aponte só o que você consegue justificar. Se não tem certeza, use o veredito `duvida` e diga o que precisaria ser verificado.
- Não reescreva linhas corretas e não proponha mudanças só de gosto.
- Transcrição em letras latinas que não corresponde à pronúncia real, ou que foge do padrão usado nas outras linhas, é problema, não gosto: aponte.
- Explicação simplificada demais, que um aluno levaria como regra sem exceção, também é problema: aponte como `duvida`.
- Se você notou algo e ficou em dúvida entre apontar e calar, aponte como `duvida`. Quem decide é o revisor humano.
- Não invente linhas nem identificadores.
- Variedades regionais aceitas não são erro; se a forma é regional, diga de onde.
- Campo vazio não é problema. As colunas `ok`, `correcao`, `comentario`, `veredito`, `tambem_serve` e `revisor` vêm vazias de propósito, e `leitura`, `portugues` e `contexto` ficam vazias quando não se aplicam (por exemplo, em sinais da escrita). Nunca aponte uma linha por ter campo vazio.
- A auditoria é de língua e de fatos, não de formato da planilha. Leia o texto de cada linha.
- Audite só as linhas desta planilha. Não use nem cite linhas de outros arquivos ou de outras conversas.

## Formato da resposta

Responda só com um bloco CSV, sem texto antes ou depois, com este cabeçalho:

```
"id","veredito","correcao","tambem_serve","comentario"
```

- Inclua apenas as linhas com problema.
- `veredito`: `erro` (está errado), `duvida` (pode estar errado, precisa de verificação) ou `estilo` (correto, mas pouco natural).
- `correcao`: o texto corrigido, no idioma. Vazio se não houver.
- `tambem_serve`: em perguntas, a opção errada que também seria aceita. Vazio se não houver.
- `comentario`: uma frase em português com o motivo.
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 177.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"ja1.q0","N5","Kana","completar","シ","","Qual destes é o katakana de shi?","erradas: ツ | ソ | ン · nota: Em シ os tracinhos ficam deitados e o traço longo sobe. Em ツ eles ficam em pé e o traço desce.","","","","","",""
"ja1.q1","N5","Kana","completar","wa","","Como se lê は em わたしは?","erradas: ha | ba | e · nota: É a partícula de tópico.","","","","","",""
"ja1.q2","N5","Kana","completar","びょういん","","Qual é a grafia de hospital?","erradas: びよういん | びょいん | ひょういん · nota: O ょ é pequeno; びよういん é salão de beleza.","","","","","",""
"ja1.q3","N5","Kana","completar","4","","Quantos tempos tem がっこう?","erradas: 3 | 2 | 5 · nota: が・っ・こ・う. O っ e a vogal longa contam um tempo cada.","","","","","",""
"ja1.q4","N5","Kana","completar","computador","","O que significa コンピューター?","erradas: companhia | cupom | compasso","","","","","",""
"ja1.q5","N5","Kana","completar","がくせい","","Qual é o hiragana de gakusei?","erradas: かくせい | がくせえ | がっせい · nota: ē se escreve えい.","","","","","",""
"ja1.q6","N5","Kana","completar","ぬ","","Qual destes é nu?","erradas: め | ね | れ · nota: ぬ tem a volta no fim; め não tem.","","","","","",""
"ja1.q7","N5","Kana","completar","ブラジル","","Como se escreve Brasil?","erradas: プラジル | ブラシル | ブラジレ","","","","","",""
"ja1.g0.ex0","N5","Kana","exemplo","わたしは ブラジルの 学生 です。","","Eu sou um estudante do Brasil.","Três escritas em uma frase","","","","","",""
"ja1.g0","N5","Kana","explicação","Três escritas em uma frase","","Hiragana escreve a gramática (partículas e terminações), katakana escreve o que é estrangeiro e kanji carrega o significado. Hiragana e katakana têm os mesmos sons.","","","","","","",""
"ja1.g1.ex0","N5","Kana","exemplo","きょう","","hoje (kyō)","Sons sonoros e contraídos","","","","","",""
"ja1.g1.ex1","N5","Kana","exemplo","びょういん","","hospital (byōin)","Sons sonoros e contraídos","","","","","",""
"ja1.g1","N5","Kana","explicação","Sons sonoros e contraídos","","Dois tracinhos tornam a consoante sonora (か vira が). O círculo só existe na linha do h e faz p (は vira ぱ). Um sinal da coluna i mais や, ゆ ou よ pequeno forma uma sílaba só.","","","","","","",""
"ja1.g2.ex0","N5","Kana","exemplo","ざっし","","revista (zasshi)","Consoante dupla e vogal longa","","","","","",""
"ja1.g2.ex1","N5","Kana","exemplo","せんせい","","professor (sensē)","Consoante dupla e vogal longa","","","","","",""
"ja1.g2.ex2","N5","Kana","exemplo","コーヒー","","café","Consoante dupla e vogal longa","","","","","",""
"ja1.g2","N5","Kana","explicação","Consoante dupla e vogal longa","","O っ pequeno é uma pausa de um tempo que dobra a consoante seguinte. A vogal longa dura dois tempos: em hiragana, em geral ō se escreve おう e ē se escreve えい, mas há também おお (おおきい) e ええ (おねえさん). No katakana, a vogal longa é geralmente escrita com ー.","","","","","","",""
"ja1.g3.ex0","N5","Kana","exemplo","こんにちは。","","Olá. (konnichiwa)","は, へ e を como partículas","","","","","",""
"ja1.g3","N5","Kana","explicação","は, へ e を como partículas","","Como partícula, は se lê wa, へ se lê e, e を se lê o. Em こんにちは, o は também se lê wa, mas é uma saudação fixa, não uma partícula.","","","","","","",""
"ja2.q0","N5","Lição 1","completar","は","","わたし（　）ブラジルじん です。","erradas: の | か | を · nota: は marca o tópico.","","","","","",""
"ja2.q1","N5","Lição 1","completar","も","","サントスさん（　）かいしゃいん です。 [ele também]","erradas: は | の | か","","","","","",""
"ja2.q2","N5","Lição 1","completar","の","","ワンさんは びょういん（　）いしゃ です。","erradas: は | も | に · nota: Médico do hospital: o lugar especifica.","","","","","",""
"ja2.q3","N5","Lição 1","completar","わたしは いしゃ じゃ ありません。","","Negue: わたしは いしゃ です。","erradas: わたしは いしゃ ません。 | わたしは いしゃ ですか。 | わたしも いしゃ です。","","","","","",""
"ja2.q4","N5","Lição 1","completar","わたしは ペドロさん です。","","Qual frase está errada?","erradas: あの ひとは ミラーさん です。 | わたしは ペドロ です。 | ミラーさんは アメリカじん です。 · nota: さん não se usa com o próprio nome.","","","","","",""
"ja2.q5","N5","Lição 1","montar a frase","あの ひと は だれ です か","","Quem é aquela pessoa?","há outra ordem aceitável?","","","","","",""
"ja2.q6","N5","Lição 1","montar a frase","ミラーさん は IMC の しゃいん です","","O Sr. Miller é funcionário da IMC.","há outra ordem aceitável?","","","","","",""
"ja2.q7","N5","Lição 1","montar a frase","ブラジル から きました","","Vim do Brasil.","há outra ordem aceitável?","","","","","",""
"ja2.g0.ex0","N5","Lição 1","exemplo","わたしは がくせい です。","","Eu sou estudante.","N1 は N2 です","","","","","",""
"ja2.g0.ex1","N5","Lição 1","exemplo","サントスさんは がくせい じゃ ありません。","","O Sr. Santos não é estudante.","N1 は N2 です","","","","","",""
"ja2.g0.ex2","N5","Lição 1","exemplo","あの ひとは だれ ですか。","","Quem é aquela pessoa?","N1 は N2 です","","","","","",""
"ja2.g0","N5","Lição 1","explicação","N1 は N2 です","","は marca o tópico e です fecha a frase em estilo polido. Não há flexão de pessoa. Negação: じゃ ありません. Pergunta: acrescente か.","","","","","","",""
"ja2.g1.ex0","N5","Lição 1","exemplo","ミラーさんも かいしゃいん です。","","O Sr. Miller também é funcionário de empresa.","も (também)","","","","","",""
"ja2.g1","N5","Lição 1","explicação","も (também)","","も substitui は quando a informação se repete.","","","","","","",""
"ja2.g2.ex0","N5","Lição 1","exemplo","ミラーさんは IMCの しゃいん です。","","O Sr. Miller é funcionário da IMC.","N1 の N2","","","","","",""
"ja2.g2","N5","Lição 1","explicação","N1 の N2","","O que especifica vem antes: empresa の funcionário.","","","","","","",""
"ja2.g3.ex0","N5","Lição 1","exemplo","ブラジルから きました。","","Vim do Brasil.","さん, idade e origem","","","","","",""
"ja2.g3.ex1","N5","Lição 1","exemplo","なんさい ですか。","","Quantos anos você tem?","さん, idade e origem","","","","","",""
"ja2.g3","N5","Lição 1","explicação","さん, idade e origem","","さん acompanha o nome dos outros, nunca o seu. Idade: número + さい (mas 20 anos é はたち). Nacionalidade: país + じん.","","","","","","",""
"ja3.q0","N5","Lições 2 e 3","completar","これ","","[na sua mão]（　）は わたしの かばん です。","erradas: それ | あれ | この","","","","","",""
"ja3.q1","N5","Lições 2 e 3","completar","この","","[perto de você]（　）ほんは わたしの です。","erradas: これ | それ | あれ · nota: Antes de substantivo usa-se この.","","","","","",""
"ja3.q2","N5","Lições 2 e 3","completar","なんの","","それは（　）ほん ですか。 … くるまの ほん です。","erradas: だれの | どこ | なん · nota: なんの pergunta o assunto.","","","","","",""
"ja3.q3","N5","Lições 2 e 3","completar","さんびゃく","","Como se lê 300?","erradas: さんひゃく | さんぴゃく | みひゃく","","","","","",""
"ja3.q4","N5","Lições 2 e 3","completar","はっせん","","Como se lê 8.000?","erradas: はちせん | はっぜん | やせん","","","","","",""
"ja3.q5","N5","Lições 2 e 3","completar","どちら","","おくには（　）ですか。","erradas: だれ | なん | いくら","","","","","",""
"ja3.q6","N5","Lições 2 e 3","montar a frase","この とけい は いくら です か","","Quanto custa este relógio?","há outra ordem aceitável?","","","","","",""
"ja3.q7","N5","Lições 2 e 3","montar a frase","トイレ は あそこ です","","O banheiro é lá.","há outra ordem aceitável?","","","","","",""
"ja3.g0.ex0","N5","Lições 2 e 3","exemplo","これは じしょ です。","","Isto é um dicionário.","こ, そ, あ, ど","","","","","",""
"ja3.g0.ex1","N5","Lições 2 e 3","exemplo","この ほんは わたしの です。","","Este livro é meu.","こ, そ, あ, ど","","","","","",""
"ja3.g0","N5","Lições 2 e 3","explicação","こ, そ, あ, ど","","こ: perto de quem fala. そ: perto de quem ouve. あ: longe dos dois. ど: pergunta. これ fica sozinho; この exige substantivo.","","","","","","",""
"ja3.g1.ex0","N5","Lições 2 e 3","exemplo","これは コンピューターの ほん です。","","Este é um livro de informática.","の para assunto e para dono","","","","","",""
"ja3.g1.ex1","N5","Lições 2 e 3","exemplo","この かばんは だれの ですか。","","De quem é esta bolsa?","の para assunto e para dono","","","","","",""
"ja3.g1","N5","Lições 2 e 3","explicação","の para assunto e para dono","","なんの pergunta o assunto; だれの pergunta o dono. O substantivo pode ser omitido depois de の.","","","","","","",""
"ja3.g2.ex0","N5","Lições 2 e 3","exemplo","トイレは あそこ です。","","O banheiro é lá.","ここ, そこ, あそこ, どこ","","","","","",""
"ja3.g2.ex1","N5","Lições 2 e 3","exemplo","おくには どちら ですか。","","De que país você é?","ここ, そこ, あそこ, どこ","","","","","",""
"ja3.g2","N5","Lições 2 e 3","explicação","ここ, そこ, あそこ, どこ","","N は lugar です localiza coisas e pessoas. どちら é a forma polida e também pergunta país e empresa.","","","","","","",""
"ja3.g3.ex0","N5","Lições 2 e 3","exemplo","この とけいは いくら ですか。","","Quanto custa este relógio?","Números grandes e preços","","","","","",""
"ja3.g3.ex1","N5","Lições 2 e 3","exemplo","じゃ、これを ください。","","Então, vou levar este.","Números grandes e preços","","","","","",""
"ja3.g3","N5","Lições 2 e 3","explicação","Números grandes e preços","","300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3.000 さんぜん, 8.000 はっせん. 10.000 é いちまん.","","","","","","",""
"ja4.q0","N5","Lição 4","completar","よじ","","Como se lê 4h?","erradas: よんじ | しじ | よっじ","","","","","",""
"ja4.q1","N5","Lição 4","completar","くじ","","Como se lê 9h?","erradas: きゅうじ | ここのじ | くうじ","","","","","",""
"ja4.q2","N5","Lição 4","completar","はたらきませんでした","","Passado negativo de はたらきます:","erradas: はたらきません | はたらきました | はたらきませんでしたか","","","","","",""
"ja4.q3","N5","Lição 4","completar","に","","まいあさ 4じ（　）おきます。","erradas: から | と | は","","","","","",""
"ja4.q4","N5","Lição 4","completar","nada","","あした（　）はたらきません。","erradas: に | まで | と · nota: あした é tempo relativo e não leva に.","","","","","",""
"ja4.q5","N5","Lição 4","completar","じゅっぷん","","Como se lê 10 minutos?","erradas: じゅうふん | じゅうぷん | とおふん","","","","","",""
"ja4.q6","N5","Lição 4","montar a frase","9じ から 5じ まで はたらきます","","Trabalho das 9h às 5h.","há outra ordem aceitável?","","","","","",""
"ja4.q7","N5","Lição 4","montar a frase","きのう べんきょうしません でした","","Ontem eu não estudei.","há outra ordem aceitável?","","","","","",""
"ja4.g0.ex0","N5","Lição 4","exemplo","いま なんじ ですか。","","Que horas são agora?","As horas","","","","","",""
"ja4.g0.ex1","N5","Lição 4","exemplo","しちじはん です。","","São 7h30.","As horas","","","","","",""
"ja4.g0","N5","Lição 4","explicação","As horas","","4h よじ, 7h しちじ, 9h くじ. Minutos: ふん vira ぷん depois de 1, 3, 4, 6, 8 e 10. Meia hora: はん.","","","","","","",""
"ja4.g1.ex0","N5","Lição 4","exemplo","きのう べんきょうしました。","","Ontem estudei.","O verbo em ます","","","","","",""
"ja4.g1.ex1","N5","Lição 4","exemplo","あした はたらきません。","","Amanhã não trabalho.","O verbo em ます","","","","","",""
"ja4.g1","N5","Lição 4","explicação","O verbo em ます","","Quatro terminações: ます (presente e futuro), ません (negativo), ました (passado), ませんでした (passado negativo). O radical não muda.","","","","","","",""
"ja4.g2.ex0","N5","Lição 4","exemplo","6じに おきます。","","Acordo às 6h.","に, から, まで, と","","","","","",""
"ja4.g2.ex1","N5","Lição 4","exemplo","9じから 5じまで はたらきます。","","Trabalho das 9h às 5h.","に, から, まで, と","","","","","",""
"ja4.g2.ex2","N5","Lição 4","exemplo","やすみは どようびと にちようび です。","","A folga é sábado e domingo.","に, から, まで, と","","","","","",""
"ja4.g2","N5","Lição 4","explicação","に, から, まで, と","","に marca a hora exata e não se usa com きょう, あした, きのう, まいあさ. から e まで marcam início e fim. と une dois substantivos.","","","","","","",""
"ja5.q0","N5","Lições 5 a 25","completar","で","","Vou à escola de ônibus: バス（　）がっこうへ いきます。","erradas: を | に | が · nota: O meio de transporte leva で.","","","","","",""
"ja5.q1","N5","Lições 5 a 25","completar","います","","Há um gato embaixo da cadeira: いすの したに ねこが（　）。","erradas: あります | です | します · nota: Animais e pessoas pedem います.","","","","","",""
"ja5.q2","N5","Lições 5 a 25","completar","のみたい","","Quero beber água: みずを（　）です。","erradas: のみます | のんで | のまない","","","","","",""
"ja5.q3","N5","Lições 5 a 25","completar","な","","Uma cidade tranquila: しずか（　）まち","erradas: い | の | に · nota: Adjetivo em な antes de substantivo.","","","","","",""
"ja5.q4","N5","Lições 5 a 25","montar a frase","としょかん で ほん を よみます","","Leio um livro na biblioteca.","há outra ordem aceitável? · já aceitas também: ほん を としょかん で よみます","","","","","",""
"ja5.q5","N5","Lições 5 a 25","completar","こと","","Já fui ao Japão: にほんへ いった（　）が あります。","erradas: もの | とき | ところ · nota: ～た ことが あります: experiência.","","","","","",""
"ja5.q6","N5","Lições 5 a 25","completar","ください","","Espere um pouco, por favor: ちょっと まって（　）。","erradas: います | あります | ましょう","","","","","",""
"ja5.q7","N5","Lições 5 a 25","montar a frase","つくえの うえ に ほん が あります","","Há um livro em cima da mesa.","há outra ordem aceitável? · já aceitas também: ほん が つくえの うえ に あります","","","","","",""
"ja5.g0.ex0","N5","Lições 5 a 25","exemplo","バスで がっこうへ いきます。","","Vou à escola de ônibus.","Ir, vir e voltar","","","","","",""
"ja5.g0","N5","Lições 5 a 25","explicação","Ir, vir e voltar","","Lugar + へ + いきます, きます ou かえります. O meio de transporte leva で e a companhia leva と.","","","","","","",""
"ja5.g1.ex0","N5","Lições 5 a 25","exemplo","としょかんで ほんを よみます。","","Leio um livro na biblioteca.","Objeto e lugar da ação","","","","","",""
"ja5.g1","N5","Lições 5 a 25","explicação","Objeto e lugar da ação","","を marca o objeto direto e で marca o lugar onde a ação acontece. Convite: ～ませんか; proposta: ～ましょう.","","","","","","",""
"ja5.g2.ex0","N5","Lições 5 a 25","exemplo","この ほんは おもしろい です。","","Este livro é interessante.","Adjetivos em い e em な","","","","","",""
"ja5.g2","N5","Lições 5 a 25","explicação","Adjetivos em い e em な","","Os em い negam com くない (たかくない). Exceção: いい nega como よくない (e かっこいい → かっこよくない). Os em な pedem な antes de substantivo (しずかな まち) e negam com じゃ ありません.","","","","","","",""
"ja5.g3.ex0","N5","Lições 5 a 25","exemplo","つくえの うえに ほんが あります。","","Há um livro em cima da mesa.","Existência: あります e います","","","","","",""
"ja5.g3","N5","Lições 5 a 25","explicação","Existência: あります e います","","あります para coisas, います para pessoas e animais. O lugar leva に e o que existe leva が.","","","","","","",""
"ja5.g4.ex0","N5","Lições 5 a 25","exemplo","みずを のみたい です。","","Quero beber água.","Desejo e a forma て","","","","","",""
"ja5.g4.ex1","N5","Lições 5 a 25","exemplo","ちょっと まって ください。","","Espere um pouco, por favor.","Desejo e a forma て","","","","","",""
"ja5.g4","N5","Lições 5 a 25","explicação","Desejo e a forma て","","Radical + たい expressa vontade. A forma て pede (～て ください), descreve ação em curso (～て います) e liga ações em sequência.","","","","","","",""
"ja5.g5.ex0","N5","Lições 5 a 25","exemplo","にほんへ いった ことが あります。","","Já fui ao Japão.","Formas ない, dicionário e た","","","","","",""
"ja5.g5","N5","Lições 5 a 25","explicação","Formas ない, dicionário e た","","ない: negativa informal e obrigação (～なければ なりません). Dicionário: habilidade (～ことが できます). た: experiência (～た ことが あります).","","","","","","",""
"ja6.q0","N4","N4","completar","読めます","","Consigo ler este kanji: この漢字が（　）。","erradas: 読まれます | 読ませます | 読みましょう · nota: Forma potencial de 読む.","","","","","",""
"ja6.q1","N4","N4","completar","ほめられました","","Fui elogiado pelo professor: 先生に（　）。","erradas: ほめさせました | ほめてあげました | ほめておきました · nota: Passiva: quem age leva に.","","","","","",""
"ja6.q2","N4","N4","completar","しまいました","","Acabei esquecendo a carteira: 財布を忘れて（　）。","erradas: おきました | みました | あげました","","","","","",""
"ja6.q3","N4","N4","completar","そう","","Parece que vai chover (olhando o céu): 雨が降り（　）です。","erradas: よう | らしい | みたい · nota: Só そう se liga ao radical do verbo.","","","","","",""
"ja6.q4","N4","N4","completar","おきました","","Deixei a passagem comprada com antecedência: 切符を買って（　）。","erradas: みました | くれました | もらいました · nota: ～ておく: deixar preparado.","","","","","",""
"ja6.q5","N4","N4","completar","くれました","","Meu amigo me ajudou: 友だちが手伝って（　）。","erradas: あげました | もらいました | やりました · nota: Quem faz o favor é o sujeito: くれる.","","","","","",""
"ja6.q6","N4","N4","completar","なら","","Se você vai a Kyoto, recomendo este templo: 京都に行く（　）、この寺がいいですよ。","erradas: たら | ば | ても · nota: Só なら se liga à forma dicionário.","","","","","",""
"ja6.q7","N4","N4","montar a frase","漢字 が 読めます","","Consigo ler kanji.","há outra ordem aceitável?","","","","","",""
"ja6.q8","N4","N4","montar a frase","先生 に ほめられました","","Fui elogiado pelo professor.","há outra ordem aceitável?","","","","","",""
"ja6.g0.ex0","N4","N4","exemplo","財布を忘れてしまいました。","","Acabei esquecendo a carteira.","Verbos auxiliares com て","","","","","",""
"ja6.g0","N4","N4","explicação","Verbos auxiliares com て","","～てしまう: concluir ou lamentar. ～ておく: deixar preparado. ～てみる: experimentar.","","","","","","",""
"ja6.g1.ex0","N4","N4","exemplo","漢字が読めます。","","Consigo ler kanji.","Forma potencial","","","","","",""
"ja6.g1","N4","N4","explicação","Forma potencial","","Expressa capacidade: 読む vira 読める, 食べる vira 食べられる. O objeto costuma levar が.","","","","","","",""
"ja6.g2.ex0","N4","N4","exemplo","雨が降ったら、行きません。","","Se chover, não vou.","Condicionais たら, ば e なら","","","","","",""
"ja6.g2","N4","N4","explicação","Condicionais たら, ば e なら","","～たら: quando ou se, o mais geral. ～ば: condição lógica. ～なら: retoma o que o outro disse.","","","","","","",""
"ja6.g3.ex0","N4","N4","exemplo","友だちが手伝ってくれました。","","Meu amigo me ajudou.","Favores: てあげる, てくれる, てもらう","","","","","",""
"ja6.g3","N4","N4","explicação","Favores: てあげる, てくれる, てもらう","","A direção do favor define o verbo: faço para alguém (あげる), alguém faz para mim (くれる), recebo de alguém (もらう).","","","","","","",""
"ja6.g4.ex0","N4","N4","exemplo","先生にほめられました。","","Fui elogiado pelo professor.","Passiva e causativa","","","","","",""
"ja6.g4","N4","N4","explicação","Passiva e causativa","","Passiva (～られる): receber a ação. Causativa (～させる): fazer ou deixar alguém agir.","","","","","","",""
"ja6.g5.ex0","N4","N4","exemplo","雨が降りそうです。","","Parece que vai chover.","Aparência e relato","","","","","",""
"ja6.g5","N4","N4","explicação","Aparência e relato","","Radical + そう: parece, pelo que vejo. Forma comum + そうだ: ouvi dizer. ～ようだ e ～みたい: parece, por indícios.","","","","","","",""
"ja6b.q0","N4","N4: intenção e obrigação","completar","つもり","","Pretendo voltar ao meu país: 国へ帰る（　）です。","erradas: はず | ため | よう","","","","","",""
"ja6b.q1","N4","N4: intenção e obrigação","completar","なければなりません","","Tenho de tomar o remédio: 薬を飲ま（　）。","erradas: なくてもいいです | ないでください | ないつもりです","","","","","",""
"ja6b.q2","N4","N4: intenção e obrigação","completar","てもいいですか","","Posso tirar foto aqui? ここで写真を撮っ（　）。","erradas: てはいけません | たことがあります | たほうがいいです","","","","","",""
"ja6b.q3","N4","N4: intenção e obrigação","completar","ほうがいい","","É melhor dormir cedo: 早く寝た（　）ですよ。","erradas: ことがある | つもり | ばかり","","","","","",""
"ja6b.q4","N4","N4: intenção e obrigação","completar","ことがあります","","Já subi o Monte Fuji: 富士山に登った（　）。","erradas: ほうがいいです | つもりです | ためです","","","","","",""
"ja6b.q5","N4","N4: intenção e obrigação","completar","ので","","Como está chovendo, não vou sair: 雨が降っている（　）、出かけません。","erradas: のに | ために | ように","","","","","",""
"ja6b.q6","N4","N4: intenção e obrigação","completar","ために","","Vim ao Japão para estudar japonês: 日本語を勉強する（　）、日本へ来ました。","erradas: ので | のに | たら","","","","","",""
"ja6b.q7","N4","N4: intenção e obrigação","montar a frase","来年 日本へ 行こう と思っています","","Estou pensando em ir ao Japão no ano que vem.","há outra ordem aceitável? · já aceitas também: 日本へ 来年 行こう と思っています","","","","","",""
"ja6b.q8","N4","N4: intenção e obrigação","montar a frase","早く 寝た ほうが いいです","","É melhor dormir cedo.","há outra ordem aceitável?","","","","","",""
"ja6b.g0.ex0","N4","N4: intenção e obrigação","exemplo","来年日本へ行こうと思っています。","","Estou pensando em ir ao Japão no ano que vem.","Forma volitiva e つもり","","","","","",""
"ja6b.g0.ex1","N4","N4: intenção e obrigação","exemplo","夏休みは国へ帰るつもりです。","","Pretendo voltar ao meu país nas férias de verão.","Forma volitiva e つもり","","","","","",""
"ja6b.g0","N4","N4: intenção e obrigação","explicação","Forma volitiva e つもり","","A forma volitiva (行こう, 食べよう) com と思います indica intenção que se forma agora ou há pouco. つもりです indica plano já decidido.","","","","","","",""
"ja6b.g1.ex0","N4","N4: intenção e obrigação","exemplo","薬を飲まなければなりません。","","Tenho de tomar o remédio.","Obrigação e permissão","","","","","",""
"ja6b.g1.ex1","N4","N4: intenção e obrigação","exemplo","ここで写真を撮ってもいいですか。","","Posso tirar foto aqui?","Obrigação e permissão","","","","","",""
"ja6b.g1","N4","N4: intenção e obrigação","explicação","Obrigação e permissão","","〜なければなりません: ter de. 〜なくてもいいです: não precisar. 〜てもいいです: poder. 〜てはいけません: não poder.","","","","","","",""
"ja6b.g2.ex0","N4","N4: intenção e obrigação","exemplo","早く寝たほうがいいですよ。","","É melhor dormir cedo.","Conselho e experiência","","","","","",""
"ja6b.g2.ex1","N4","N4: intenção e obrigação","exemplo","富士山に登ったことがあります。","","Já subi o Monte Fuji.","Conselho e experiência","","","","","",""
"ja6b.g2","N4","N4: intenção e obrigação","explicação","Conselho e experiência","","〜たほうがいい: é melhor fazer. 〜たことがある: já fiz alguma vez.","","","","","","",""
"ja6b.g3.ex0","N4","N4: intenção e obrigação","exemplo","雨が降っているので、出かけません。","","Como está chovendo, não vou sair.","Razão e finalidade","","","","","",""
"ja6b.g3.ex1","N4","N4: intenção e obrigação","exemplo","日本語を勉強するために、日本へ来ました。","","Vim ao Japão para estudar japonês.","Razão e finalidade","","","","","",""
"ja6b.g3","N4","N4: intenção e obrigação","explicação","Razão e finalidade","","〜ので: como, porque (mais suave que から). 〜のに: apesar de. 〜ために: para, com verbo de vontade. 〜ように: para que, com verbo de capacidade ou de mudança.","","","","","","",""
"ja7.q0","N3","N3","completar","ように","","Passei a conseguir ler jornal: 新聞が読める（　）なりました。","erradas: ことに | はずに | わけに","","","","","",""
"ja7.q1","N3","N3","completar","する","","Quanto mais estudo, mais interessante fica: 勉強すれば（　）ほど、おもしろくなる。","erradas: した | して | しよう · nota: Repete-se o verbo na forma dicionário.","","","","","",""
"ja7.q2","N3","N3","completar","について","","Pesquisei sobre a cultura japonesa: 日本の文化（　）調べました。","erradas: によって | に対して | として","","","","","",""
"ja7.q3","N3","N3","completar","拝見しました","","Li a carta do senhor (forma humilde): お手紙を（　）。","erradas: ご覧になりました | 召し上がりました | いらっしゃいました · nota: 拝見する é a forma humilde de 見る.","","","","","",""
"ja7.q4","N3","N3","completar","はず","","Ele já deve ter chegado: 彼はもう着いた（　）です。","erradas: べき | たび | うち","","","","","",""
"ja7.q5","N3","N3","completar","たびに","","Toda vez que vejo esta foto, eu me lembro: この写真を見る（　）、思い出します。","erradas: ほど | はずに | ことに","","","","","",""
"ja7.q6","N3","N3","completar","ことに","","Decidi parar de fumar: たばこをやめる（　）しました。","erradas: ことが | はずに | わけに · nota: ことにする: decisão própria.","","","","","",""
"ja7.q7","N3","N3","montar a frase","日本の文化 について 調べました","","Pesquisei sobre a cultura japonesa.","há outra ordem aceitável?","","","","","",""
"ja7.q8","N3","N3","montar a frase","彼は もう 着いた はずです","","Ele já deve ter chegado.","há outra ordem aceitável? · já aceitas também: もう 彼は 着いた はずです","","","","","",""
"ja7.g0.ex0","N3","N3","exemplo","新聞が読めるようになりました。","","Passei a conseguir ler jornal.","ようになる, ことにする, ことになる","","","","","",""
"ja7.g0","N3","N3","explicação","ようになる, ことにする, ことになる","","ようになる: mudança gradual de estado ou capacidade. ことにする: decisão própria. ことになる: decisão de fora.","","","","","","",""
"ja7.g1.ex0","N3","N3","exemplo","彼はもう着いたはずです。","","Ele já deve ter chegado.","はずだ, わけだ, べきだ","","","","","",""
"ja7.g1","N3","N3","explicação","はずだ, わけだ, べきだ","","はず: expectativa fundada. わけ: conclusão lógica (é por isso que). べき: dever moral.","","","","","","",""
"ja7.g2.ex0","N3","N3","exemplo","日本の文化について調べました。","","Pesquisei sobre a cultura japonesa.","Relações: について, によって, に対して, として","","","","","",""
"ja7.g2","N3","N3","explicação","Relações: について, によって, に対して, として","","について: sobre. によって: por meio de, conforme. に対して: em relação a, em contraste com. として: na qualidade de.","","","","","","",""
"ja7.g3.ex0","N3","N3","exemplo","勉強すればするほど、おもしろくなります。","","Quanto mais estudo, mais interessante fica.","Proporção e tempo","","","","","",""
"ja7.g3","N3","N3","explicação","Proporção e tempo","","～ば～ほど: quanto mais, mais. ～うちに: enquanto ainda. ～たびに: toda vez que. ～ところだ: estar prestes a, no meio de ou ter acabado de.","","","","","","",""
"ja7.g4.ex0","N3","N3","exemplo","お手紙を拝見しました。","","Li a sua carta (forma humilde).","Linguagem de respeito (敬語)","","","","","",""
"ja7.g4","N3","N3","explicação","Linguagem de respeito (敬語)","","Sonkeigo eleva o outro (いらっしゃる, おっしゃる, ご覧になる). Kenjōgo rebaixa a si mesmo (参る, 申す, 拝見する).","","","","","","",""
"ja7b.q0","N3","N3: avaliação do falante","completar","おかげで","","Graças ao professor, fui aprovado: 先生の（　）、合格しました。","erradas: せいで | まま | ばかり","","","","","",""
"ja7b.q1","N3","N3: avaliação do falante","completar","せいで","","Por causa da chuva, o jogo foi cancelado: 雨の（　）、試合は中止になりました。","erradas: おかげで | ながら | らしく","","","","","",""
"ja7b.q2","N3","N3: avaliação do falante","completar","ばかり","","Só fica jogando: ゲーム（　）しています。","erradas: さえ | らしい | まま","","","","","",""
"ja7b.q3","N3","N3: avaliação do falante","completar","ながら","","Estudo ouvindo música: 音楽を聞き（　）、勉強します。","erradas: まま | ばかり | らしく","","","","","",""
"ja7b.q4","N3","N3: avaliação do falante","completar","まま","","Dormi com a luz acesa: 電気をつけた（　）、寝てしまいました。","erradas: ながら | ばかり | せいで","","","","","",""
"ja7b.q5","N3","N3: avaliação do falante","completar","とは限りません","","Nem sempre o caro é bom: 高いものがいい（　）。","erradas: わけです | らしいです | ばかりです","","","","","",""
"ja7b.q6","N3","N3: avaliação do falante","completar","わけではありません","","Não é que eu não goste: 嫌いな（　）。","erradas: ばかりです | らしいです | おかげです","","","","","",""
"ja7b.q7","N3","N3: avaliação do falante","montar a frase","英語 だけでなく 日本語も 話せます","","Falo não só inglês, mas também japonês.","há outra ordem aceitável?","","","","","",""
"ja7b.q8","N3","N3: avaliação do falante","montar a frase","彼は 学生 らしい です","","Parece que ele é estudante.","há outra ordem aceitável?","","","","","",""
"ja7b.g0.ex0","N3","N3: avaliação do falante","exemplo","彼は学生らしいです。","","Parece que ele é estudante.","らしい e っぽい","","","","","",""
"ja7b.g0.ex1","N3","N3: avaliação do falante","exemplo","子どもっぽい考え方です。","","É um jeito infantil de pensar.","らしい e っぽい","","","","","",""
"ja7b.g0","N3","N3: avaliação do falante","explicação","らしい e っぽい","","〜らしい: parece que, pelo que ouvi ou vejo; também: típico de. 〜っぽい: com jeito de, com tendência a.","","","","","","",""
"ja7b.g1.ex0","N3","N3: avaliação do falante","exemplo","ゲームばかりしています。","","Só fica jogando.","ばかり, だけでなく e さえ","","","","","",""
"ja7b.g1.ex1","N3","N3: avaliação do falante","exemplo","英語だけでなく、日本語も話せます。","","Falo não só inglês, mas também japonês.","ばかり, だけでなく e さえ","","","","","",""
"ja7b.g1","N3","N3: avaliação do falante","explicação","ばかり, だけでなく e さえ","","〜ばかり: só, o tempo todo. 〜だけでなく: não só. 〜さえ: até mesmo.","","","","","","",""
"ja7b.g2.ex0","N3","N3: avaliação do falante","exemplo","先生のおかげで、合格しました。","","Graças ao professor, fui aprovado.","おかげで e せいで","","","","","",""
"ja7b.g2.ex1","N3","N3: avaliação do falante","exemplo","雨のせいで、試合は中止になりました。","","Por causa da chuva, o jogo foi cancelado.","おかげで e せいで","","","","","",""
"ja7b.g2","N3","N3: avaliação do falante","explicação","おかげで e せいで","","〜おかげで: graças a, com resultado bom (mas também usado com ironia para resultado ruim, ex.: おかげで遅刻しました). 〜せいで: por culpa de, com resultado ruim.","","","","","","",""
"ja7b.g3.ex0","N3","N3: avaliação do falante","exemplo","音楽を聞きながら、勉強します。","","Estudo ouvindo música.","ながら e まま","","","","","",""
```
