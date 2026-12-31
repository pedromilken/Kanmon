# Auditoria do conteúdo de japonês do Kanmon (parte 2 de 3)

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
"ja7b.g3.ex1","N3","N3: avaliação do falante","exemplo","電気をつけたまま、寝てしまいました。","","Acabei dormindo com a luz acesa.","ながら e まま","","","","","",""
"ja7b.g3","N3","N3: avaliação do falante","explicação","ながら e まま","","〜ながら: duas ações ao mesmo tempo. 〜たまま: deixar um estado como está.","","","","","","",""
"ja7b.g4.ex0","N3","N3: avaliação do falante","exemplo","嫌いなわけではありません。","","Não é que eu não goste.","Negação parcial","","","","","",""
"ja7b.g4.ex1","N3","N3: avaliação do falante","exemplo","高いものがいいとは限りません。","","Nem sempre o caro é bom.","Negação parcial","","","","","",""
"ja7b.g4","N3","N3: avaliação do falante","explicação","Negação parcial","","〜わけではない: não é que. 〜とは限らない: nem sempre, não necessariamente.","","","","","","",""
"ja8.q0","N2","N2","completar","にもかかわらず","","Apesar da chuva, o jogo aconteceu: 雨（　）、試合は行われた。","erradas: に基づいて | をきっかけに | にわたって","","","","","",""
"ja8.q1","N2","N2","completar","ざるを得ない","","Não tenho escolha senão ir: 行か（　）。","erradas: かねない | つつある | 次第だ","","","","","",""
"ja8.q2","N2","N2","completar","に基づいて","","Decidir com base nos dados: データ（　）判断する。","erradas: にもかかわらず | のくせに | につつ","","","","","",""
"ja8.q3","N2","N2","completar","つつある","","A população está aumentando: 人口が増え（　）。","erradas: にわたる | を通じる | ものの","","","","","",""
"ja8.q4","N2","N2","completar","に違いない","","Ele com certeza sabe: 彼は知っている（　）。","erradas: にわたる | に基づく | 次第だ","","","","","",""
"ja8.q5","N2","N2","completar","おそれ","","Há risco de vir um tufão: 台風が来る（　）がある。","erradas: つつ | ものの | くせ","","","","","",""
"ja8.q6","N2","N2","completar","次第","","Aviso assim que souber: わかり（　）、ご連絡します。","erradas: 一方 | かねて | ものの · nota: Forma ます sem o ます + 次第: assim que.","","","","","",""
"ja8.q7","N2","N2","montar a frase","行か ざるを 得ない","","Não tenho escolha senão ir.","há outra ordem aceitável?","","","","","",""
"ja8.q8","N2","N2","montar a frase","データ に基づいて 判断する","","Decidir com base nos dados.","há outra ordem aceitável?","","","","","",""
"ja8.g0.ex0","N2","N2","exemplo","雨にもかかわらず、試合は行われた。","","Apesar da chuva, o jogo aconteceu.","Concessão","","","","","",""
"ja8.g0","N2","N2","explicação","Concessão","","～にもかかわらず: apesar de (formal). ～ものの: embora. ～くせに: apesar de, com tom de crítica.","","","","","","",""
"ja8.g1.ex0","N2","N2","exemplo","行かざるを得ない。","","Não tenho escolha senão ir.","Sem alternativa","","","","","",""
"ja8.g1","N2","N2","explicação","Sem alternativa","","～ざるを得ない: não ter escolha senão (liga-se à forma ない: 行かざるを得ない; する → せざるを得ない). ～わけにはいかない: não poder, por dever social. ～ないわけにはいかない: ter de.","","","","","","",""
"ja8.g2.ex0","N2","N2","exemplo","彼は知っているに違いない。","","Ele com certeza sabe.","Probabilidade e risco","","","","","",""
"ja8.g2","N2","N2","explicação","Probabilidade e risco","","～に違いない: com certeza. ～かねない: é bem capaz de (algo ruim). ～おそれがある: há risco de.","","","","","","",""
"ja8.g3.ex0","N2","N2","exemplo","データに基づいて判断する。","","Decidir com base nos dados.","Base, alcance e ponto de partida","","","","","",""
"ja8.g3","N2","N2","explicação","Base, alcance e ponto de partida","","～に基づいて: com base em. ～にわたって: ao longo de. ～を通じて: por meio de; também durante todo o período (一年を通じて). ～をきっかけに: a partir de.","","","","","","",""
"ja8.g4.ex0","N2","N2","exemplo","人口が増えつつある。","","A população está aumentando.","Tendência e processo","","","","","",""
"ja8.g4","N2","N2","explicação","Tendência e processo","","～つつある: estar em processo de. ～一方だ: só faz (aumentar, piorar). ～次第: assim que; depende de.","","","","","","",""
"ja8b.q0","N2","N2: premissa e limite","completar","からには","","Já que vou fazer, faço até o fim: やる（　）、最後までやります。","erradas: どころか | ばかりか | にすぎず","","","","","",""
"ja8b.q1","N2","N2: premissa e limite","completar","ながら","","Infelizmente, não posso participar: 残念（　）、参加できません。","erradas: どころか | 以上 | に応じて","","","","","",""
"ja8b.q2","N2","N2: premissa e limite","completar","にすぎません","","Isso não passa de boato: それは噂（　）。","erradas: にわたります | に応じます | をめぐります","","","","","",""
"ja8b.q3","N2","N2: premissa e limite","completar","にほかなりません","","O sucesso não é outra coisa senão o resultado do esforço: 成功は努力の結果（　）。","erradas: にこたえます | とは限りません | どころではありません","","","","","",""
"ja8b.q4","N2","N2: premissa e limite","completar","どころか","","Longe de estar fresco, está até frio: 涼しい（　）、寒いくらいです。","erradas: からには | 以上 | つつ","","","","","",""
"ja8b.q5","N2","N2: premissa e limite","completar","をめぐって","","A discussão continua em torno desse problema: その問題（　）、議論が続いています。","erradas: に応じて | に沿って | ばかりか","","","","","",""
"ja8b.q6","N2","N2: premissa e limite","completar","に応じて","","Faço o plano conforme o orçamento: 予算（　）、計画を立てます。","erradas: をめぐって | どころか | ながら","","","","","",""
"ja8b.q7","N2","N2: premissa e limite","montar a frase","約束した 以上 守らなければ なりません","","Uma vez que prometi, tenho de cumprir.","há outra ordem aceitável?","","","","","",""
"ja8b.q8","N2","N2: premissa e limite","montar a frase","残念ながら 参加 できません","","Infelizmente, não posso participar.","há outra ordem aceitável?","","","","","",""
"ja8b.g0.ex0","N2","N2: premissa e limite","exemplo","やるからには、最後までやります。","","Já que vou fazer, faço até o fim.","からには e 以上","","","","","",""
"ja8b.g0.ex1","N2","N2: premissa e limite","exemplo","約束した以上、守らなければなりません。","","Uma vez que prometi, tenho de cumprir.","からには e 以上","","","","","",""
"ja8b.g0","N2","N2: premissa e limite","explicação","からには e 以上","","Já que, uma vez que: a premissa obriga à conclusão.","","","","","","",""
"ja8b.g1.ex0","N2","N2: premissa e limite","exemplo","残念ながら、参加できません。","","Infelizmente, não posso participar.","ながら e つつ concessivos","","","","","",""
"ja8b.g1.ex1","N2","N2: premissa e limite","exemplo","悪いと知りつつ、やってしまいました。","","Mesmo sabendo que era errado, acabei fazendo.","ながら e つつ concessivos","","","","","",""
"ja8b.g1","N2","N2: premissa e limite","explicação","ながら e つつ concessivos","","〜ながら(も) e 〜つつ(も): embora, mesmo sabendo.","","","","","","",""
"ja8b.g2.ex0","N2","N2: premissa e limite","exemplo","それは噂にすぎません。","","Isso não passa de boato.","にすぎない e にほかならない","","","","","",""
"ja8b.g2.ex1","N2","N2: premissa e limite","exemplo","成功は努力の結果にほかなりません。","","O sucesso não é outra coisa senão o resultado do esforço.","にすぎない e にほかならない","","","","","",""
"ja8b.g2","N2","N2: premissa e limite","explicação","にすぎない e にほかならない","","〜にすぎない: não passa de. 〜にほかならない: não é outra coisa senão.","","","","","","",""
"ja8b.g3.ex0","N2","N2: premissa e limite","exemplo","涼しいどころか、寒いくらいです。","","Longe de estar fresco, está até frio.","どころか e ばかりか","","","","","",""
"ja8b.g3.ex1","N2","N2: premissa e limite","exemplo","彼は英語ばかりか、中国語も話せます。","","Ele fala não só inglês, como ainda chinês.","どころか e ばかりか","","","","","",""
"ja8b.g3","N2","N2: premissa e limite","explicação","どころか e ばかりか","","〜どころか: longe de, muito pelo contrário. 〜ばかりか: não só, como ainda.","","","","","","",""
"ja8b.g4.ex0","N2","N2: premissa e limite","exemplo","その問題をめぐって、議論が続いています。","","A discussão continua em torno desse problema.","をめぐって, に沿って e に応じて","","","","","",""
"ja8b.g4.ex1","N2","N2: premissa e limite","exemplo","予算に応じて、計画を立てます。","","Faço o plano conforme o orçamento.","をめぐって, に沿って e に応じて","","","","","",""
"ja8b.g4","N2","N2: premissa e limite","explicação","をめぐって, に沿って e に応じて","","〜をめぐって: em torno de (disputa). 〜に沿って: de acordo com, ao longo de. 〜に応じて: conforme, na medida de.","","","","","","",""
"ja9.q0","N1","N1","completar","たりとも","","Não posso desperdiçar nem um segundo: 一秒（　）無駄にできない。","erradas: ならでは | とあって | をもって","","","","","",""
"ja9.q1","N1","N1","completar","ならでは","","Um sabor que só esta casa tem: この店（　）の味だ。","erradas: たりとも | ゆえに | ごとく","","","","","",""
"ja9.q2","N1","N1","completar","禁じ得ない","","Não consigo conter as lágrimas: 涙を（　）。","erradas: 皮切りにする | 極まりない | もってする","","","","","",""
"ja9.q3","N1","N1","completar","べからず","","Proibida a entrada: 立ち入る（　）。","erradas: ごとく | まじき | すら","","","","","",""
"ja9.q4","N1","N1","completar","をもって","","Encerramos as atividades na data de hoje: 本日（　）閉店いたします。","erradas: たりとも | ならでは | すら","","","","","",""
"ja9.q5","N1","N1","completar","すら","","Até uma criança sabe: 子ども（　）知っている。","erradas: をもって | ならでは | ごとく","","","","","",""
"ja9.q6","N1","N1","completar","やまない","","Desejo sem cessar o seu sucesso: ご成功を願って（　）。","erradas: 極まりない | 禁じ得ない | べからず · nota: Só やまない se liga à forma て.","","","","","",""
"ja9.q7","N1","N1","montar a frase","涙を 禁じ 得ない","","Não consigo conter as lágrimas.","há outra ordem aceitável?","","","","","",""
"ja9.q8","N1","N1","montar a frase","この店 ならでは の 味だ","","É um sabor que só esta casa tem.","há outra ordem aceitável?","","","","","",""
"ja9.g0.ex0","N1","N1","exemplo","一秒たりとも無駄にできない。","","Não posso desperdiçar nem um segundo.","Ênfase extrema","","","","","",""
"ja9.g0","N1","N1","explicação","Ênfase extrema","","～たりとも: nem sequer. ～すら: até mesmo. ～極まりない: ao extremo.","","","","","","",""
"ja9.g1.ex0","N1","N1","exemplo","この店ならではの味だ。","","É um sabor que só esta casa tem.","Exclusividade e condição especial","","","","","",""
"ja9.g1","N1","N1","explicação","Exclusividade e condição especial","","～ならでは: só possível em ou para. ～ともなると: quando se chega a. ～とあって: por ser.","","","","","","",""
"ja9.g2.ex0","N1","N1","exemplo","涙を禁じ得ない。","","Não consigo conter as lágrimas.","Emoção incontida","","","","","",""
"ja9.g2","N1","N1","explicação","Emoção incontida","","～を禁じ得ない: não conseguir conter. ～てやまない: desejar sem cessar. ～ずにはおかない: não deixar de provocar.","","","","","","",""
"ja9.g3.ex0","N1","N1","exemplo","本日をもって閉店いたします。","","Encerramos as atividades na data de hoje.","Marcos formais","","","","","",""
"ja9.g3","N1","N1","explicação","Marcos formais","","～をもって: por meio de; com isto; a partir de (data), na data de (em avisos formais). ～を皮切りに: começando por. ～に至って: ao chegar ao ponto de.","","","","","","",""
"ja9.g4.ex0","N1","N1","exemplo","立ち入るべからず。","","Proibida a entrada.","Heranças do japonês clássico","","","","","",""
"ja9.g4","N1","N1","explicação","Heranças do japonês clássico","","～ごとく (como), ～まじき (inadmissível em), ～べからず (não se deve), ～ゆえに (por causa de) aparecem em textos formais e avisos.","","","","","","",""
"ja9b.q0","N1","N1: juízo formal","completar","余儀なくされました","","Fomos forçados a cancelar: 中止を（　）。","erradas: 禁じ得ませんでした | 言うまでもありません | 想像にかたくありません","","","","","",""
"ja9b.q1","N1","N1: juízo formal","completar","にかたくありません","","Não é difícil imaginar o sofrimento dele: 彼の苦労は想像（　）。","erradas: に足りません | には及びません | いかんです","","","","","",""
"ja9b.q2","N1","N1: juízo formal","completar","に足る","","É uma pessoa digna de confiança: 信頼（　）人物です。","erradas: いかんの | や否やの | までもない","","","","","",""
"ja9b.q3","N1","N1: juízo formal","completar","いかんで","","Dependendo do resultado, mudamos a diretriz: 結果（　）、方針を変えます。","erradas: に足って | なり | までもなく","","","","","",""
"ja9b.q4","N1","N1: juízo formal","completar","までもありません","","Nem é preciso dizer: 言う（　）。","erradas: にかたくありません | に値します | を余儀なくされます","","","","","",""
"ja9b.q5","N1","N1: juízo formal","completar","には及びません","","Não há necessidade de vir até aqui: わざわざ来る（　）。","erradas: にかたくありません | に足ります | いかんです","","","","","",""
"ja9b.q6","N1","N1: juízo formal","completar","や否や","","Mal o sinal tocou, saiu correndo: ベルが鳴る（　）、教室を飛び出しました。","erradas: いかんで | に足り | までもなく","","","","","",""
"ja9b.q7","N1","N1: juízo formal","montar a frase","理由の いかんによらず 欠席は 認めません","","Seja qual for o motivo, a falta não é aceita.","há outra ordem aceitável? · já aceitas também: 欠席は 理由の いかんによらず 認めません","","","","","",""
"ja9b.q8","N1","N1: juízo formal","montar a frase","帰ってくる なり 寝てしまいました","","Mal chegou em casa, caiu no sono.","há outra ordem aceitável?","","","","","",""
"ja9b.g0.ex0","N1","N1: juízo formal","exemplo","台風で中止を余儀なくされました。","","Por causa do tufão, fomos forçados a cancelar.","を余儀なくされる","","","","","",""
"ja9b.g0","N1","N1: juízo formal","explicação","を余儀なくされる","","Ser forçado a, sem escolha, por circunstância externa.","","","","","","",""
"ja9b.g1.ex0","N1","N1: juízo formal","exemplo","彼の苦労は想像にかたくありません。","","Não é difícil imaginar o sofrimento dele.","にかたくない, に足る e に値する","","","","","",""
"ja9b.g1.ex1","N1","N1: juízo formal","exemplo","信頼に足る人物です。","","É uma pessoa digna de confiança.","にかたくない, に足る e に値する","","","","","",""
"ja9b.g1","N1","N1: juízo formal","explicação","にかたくない, に足る e に値する","","〜にかたくない: não é difícil (imaginar, compreender). 〜に足る: suficiente para, digno de. 〜に値する: merecer.","","","","","","",""
"ja9b.g2.ex0","N1","N1: juízo formal","exemplo","結果いかんで、方針を変えます。","","Dependendo do resultado, mudamos a diretriz.","いかんで e いかんによらず","","","","","",""
"ja9b.g2.ex1","N1","N1: juízo formal","exemplo","理由のいかんによらず、欠席は認めません。","","Seja qual for o motivo, a falta não é aceita.","いかんで e いかんによらず","","","","","",""
"ja9b.g2","N1","N1: juízo formal","explicação","いかんで e いかんによらず","","〜いかんで: dependendo de. 〜いかんによらず: seja qual for.","","","","","","",""
"ja9b.g3.ex0","N1","N1: juízo formal","exemplo","言うまでもありません。","","Nem é preciso dizer.","までもない e には及ばない","","","","","",""
"ja9b.g3.ex1","N1","N1: juízo formal","exemplo","わざわざ来るには及びません。","","Não há necessidade de vir até aqui.","までもない e には及ばない","","","","","",""
"ja9b.g3","N1","N1: juízo formal","explicação","までもない e には及ばない","","〜までもない: nem é preciso. 〜には及ばない: não há necessidade de.","","","","","","",""
"ja9b.g4.ex0","N1","N1: juízo formal","exemplo","ベルが鳴るや否や、教室を飛び出しました。","","Mal o sinal tocou, saiu correndo da sala.","や否や e なり","","","","","",""
"ja9b.g4.ex1","N1","N1: juízo formal","exemplo","帰ってくるなり、寝てしまいました。","","Mal chegou em casa, caiu no sono.","や否や e なり","","","","","",""
"ja9b.g4","N1","N1: juízo formal","explicação","や否や e なり","","Mal uma ação acontece, outra se segue. 〜なり costuma descrever a ação inesperada de outra pessoa.","","","","","","",""
"dlg0.0","N5","Primeiro encontro","diálogo","はじめまして。ミラー です。","","Muito prazer. Sou Miller.","fala A","","","","","",""
"dlg0.1","N5","Primeiro encontro","diálogo","はじめまして。ペドロ です。ブラジルから きました。","","Muito prazer. Sou Pedro. Vim do Brasil.","fala B","","","","","",""
"dlg0.2","N5","Primeiro encontro","diálogo","ペドロさんは かいしゃいん ですか。","","Você é funcionário de empresa?","fala A","","","","","",""
"dlg0.3","N5","Primeiro encontro","diálogo","いいえ、だいがくの がくせい です。","","Não, sou estudante de universidade.","fala B","","","","","",""
"dlg0.4","N5","Primeiro encontro","diálogo","そうですか。どうぞ よろしく。","","Ah, é? Prazer em conhecer.","fala A","","","","","",""
"dlg0.5","N5","Primeiro encontro","diálogo","どうぞ よろしく おねがいします。","","Conto com você.","fala B","","","","","",""
"dlg1.0","N5","Na loja de departamentos","diálogo","すみません。とけいうりばは どこ ですか。","","Com licença, onde fica a seção de relógios?","fala B","","","","","",""
"dlg1.1","N5","Na loja de departamentos","diálogo","3がい です。","","No 3º andar.","fala A","","","","","",""
"dlg1.2","N5","Na loja de departamentos","diálogo","この とけいは いくら ですか。","","Quanto custa este relógio?","fala B","","","","","",""
"dlg1.3","N5","Na loja de departamentos","diálogo","18,600えん です。","","18.600 ienes.","fala A","","","","","",""
"dlg1.4","N5","Na loja de departamentos","diálogo","じゃ、これを ください。","","Então, vou levar este.","fala B","","","","","",""
"dlg1.5","N5","Na loja de departamentos","diálogo","ありがとう ございます。","","Muito obrigado.","fala A","","","","","",""
"dlg2.0","N5","A rotina","diálogo","ペドロさんは まいあさ なんじに おきますか。","","A que horas você acorda todo dia?","fala A","","","","","",""
"dlg2.1","N5","A rotina","diálogo","4じに おきます。","","Acordo às 4h.","fala B","","","","","",""
"dlg2.2","N5","A rotina","diálogo","はやい ですね。なんじから べんきょうしますか。","","Que cedo! A partir de que horas você estuda?","fala A","","","","","",""
"dlg2.3","N5","A rotina","diálogo","5じから 11じまで べんきょうします。","","Estudo das 5h às 11h.","fala B","","","","","",""
"dlg2.4","N5","A rotina","diálogo","にちようびも べんきょうしますか。","","Estuda no domingo também?","fala A","","","","","",""
"dlg2.5","N5","A rotina","diálogo","いいえ、にちようびは やすみます。","","Não, no domingo eu descanso.","fala B","","","","","",""
"deck.kanji.一","N5","Primeiros kanji","sinal","一","いち","um","","","","","","",""
"deck.kanji.二","N5","Primeiros kanji","sinal","二","に","dois","","","","","","",""
"deck.kanji.三","N5","Primeiros kanji","sinal","三","さん","três","","","","","","",""
"deck.kanji.四","N5","Primeiros kanji","sinal","四","よん","quatro","","","","","","",""
"deck.kanji.五","N5","Primeiros kanji","sinal","五","ご","cinco","","","","","","",""
"deck.kanji.六","N5","Primeiros kanji","sinal","六","ろく","seis","","","","","","",""
"deck.kanji.七","N5","Primeiros kanji","sinal","七","なな","sete","","","","","","",""
"deck.kanji.八","N5","Primeiros kanji","sinal","八","はち","oito","","","","","","",""
"deck.kanji.九","N5","Primeiros kanji","sinal","九","きゅう","nove","","","","","","",""
"deck.kanji.十","N5","Primeiros kanji","sinal","十","じゅう","dez","","","","","","",""
"deck.kanji.百","N5","Primeiros kanji","sinal","百","ひゃく","cem","","","","","","",""
"deck.kanji.千","N5","Primeiros kanji","sinal","千","せん","mil","","","","","","",""
"deck.kanji.万","N5","Primeiros kanji","sinal","万","まん","dez mil","","","","","","",""
"deck.kanji.円","N5","Primeiros kanji","sinal","円","えん","iene","","","","","","",""
"deck.kanji.時","N5","Primeiros kanji","sinal","時","じ","hora","","","","","","",""
"deck.kanji.分","N5","Primeiros kanji","sinal","分","ふん","minuto","","","","","","",""
"deck.kanji.半","N5","Primeiros kanji","sinal","半","はん","meia","","","","","","",""
"deck.kanji.日","N5","Primeiros kanji","sinal","日","にち","dia, sol","","","","","","",""
"deck.kanji.月","N5","Primeiros kanji","sinal","月","げつ","lua, mês","","","","","","",""
"deck.kanji.火","N5","Primeiros kanji","sinal","火","か","fogo","","","","","","",""
"deck.kanji.水","N5","Primeiros kanji","sinal","水","すい","água","","","","","","",""
"deck.kanji.木","N5","Primeiros kanji","sinal","木","もく","árvore","","","","","","",""
"deck.kanji.金","N5","Primeiros kanji","sinal","金","きん","ouro","","","","","","",""
"deck.kanji.土","N5","Primeiros kanji","sinal","土","ど","terra","","","","","","",""
"deck.voc.わたし","N5","Vocabulário das lições 1 a 4","palavra","わたし","","eu","","","","","","",""
"deck.voc.がくせい","N5","Vocabulário das lições 1 a 4","palavra","がくせい","","estudante","","","","","","",""
"deck.voc.せんせい","N5","Vocabulário das lições 1 a 4","palavra","せんせい","","professor","","","","","","",""
"deck.voc.かいしゃいん","N5","Vocabulário das lições 1 a 4","palavra","かいしゃいん","","funcionário de empresa","","","","","","",""
"deck.voc.いしゃ","N5","Vocabulário das lições 1 a 4","palavra","いしゃ","","médico","","","","","","",""
"deck.voc.だいがく","N5","Vocabulário das lições 1 a 4","palavra","だいがく","","universidade","","","","","","",""
"deck.voc.びょういん","N5","Vocabulário das lições 1 a 4","palavra","びょういん","","hospital","","","","","","",""
"deck.voc.ほん","N5","Vocabulário das lições 1 a 4","palavra","ほん","","livro","","","","","","",""
"deck.voc.じしょ","N5","Vocabulário das lições 1 a 4","palavra","じしょ","","dicionário","","","","","","",""
"deck.voc.ざっし","N5","Vocabulário das lições 1 a 4","palavra","ざっし","","revista","","","","","","",""
"deck.voc.かさ","N5","Vocabulário das lições 1 a 4","palavra","かさ","","guarda-chuva","","","","","","",""
"deck.voc.かばん","N5","Vocabulário das lições 1 a 4","palavra","かばん","","bolsa","","","","","","",""
"deck.voc.とけい","N5","Vocabulário das lições 1 a 4","palavra","とけい","","relógio","","","","","","",""
"deck.voc.くるま","N5","Vocabulário das lições 1 a 4","palavra","くるま","","carro","","","","","","",""
"deck.voc.きょうしつ","N5","Vocabulário das lições 1 a 4","palavra","きょうしつ","","sala de aula","","","","","","",""
"deck.voc.しょくどう","N5","Vocabulário das lições 1 a 4","palavra","しょくどう","","refeitório","","","","","","",""
"deck.voc.うけつけ","N5","Vocabulário das lições 1 a 4","palavra","うけつけ","","recepção","","","","","","",""
"deck.voc.ぎんこう","N5","Vocabulário das lições 1 a 4","palavra","ぎんこう","","banco","","","","","","",""
"deck.voc.としょかん","N5","Vocabulário das lições 1 a 4","palavra","としょかん","","biblioteca","","","","","","",""
"deck.voc.おきます","N5","Vocabulário das lições 1 a 4","palavra","おきます","","acordar","","","","","","",""
"deck.voc.ねます","N5","Vocabulário das lições 1 a 4","palavra","ねます","","dormir","","","","","","",""
"deck.voc.はたらきます","N5","Vocabulário das lições 1 a 4","palavra","はたらきます","","trabalhar","","","","","","",""
"deck.voc.やすみます","N5","Vocabulário das lições 1 a 4","palavra","やすみます","","descansar","","","","","","",""
"deck.voc.べんきょうします","N5","Vocabulário das lições 1 a 4","palavra","べんきょうします","","estudar","","","","","","",""
"deck.voc-N4.経験","N4","Vocabulário JLPT N4","palavra","経験","けいけん","experiência","","","","","","",""
"deck.voc-N4.予定","N4","Vocabulário JLPT N4","palavra","予定","よてい","plano, previsão","","","","","","",""
"deck.voc-N4.準備","N4","Vocabulário JLPT N4","palavra","準備","じゅんび","preparação","","","","","","",""
"deck.voc-N4.説明","N4","Vocabulário JLPT N4","palavra","説明","せつめい","explicação","","","","","","",""
"deck.voc-N4.約束","N4","Vocabulário JLPT N4","palavra","約束","やくそく","promessa, compromisso","","","","","","",""
"deck.voc-N4.意見","N4","Vocabulário JLPT N4","palavra","意見","いけん","opinião","","","","","","",""
"deck.voc-N4.理由","N4","Vocabulário JLPT N4","palavra","理由","りゆう","motivo","","","","","","",""
"deck.voc-N4.場合","N4","Vocabulário JLPT N4","palavra","場合","ばあい","caso, situação","","","","","","",""
"deck.voc-N4.最近","N4","Vocabulário JLPT N4","palavra","最近","さいきん","ultimamente","","","","","","",""
"deck.voc-N4.必要","N4","Vocabulário JLPT N4","palavra","必要","ひつよう","necessário","","","","","","",""
"deck.voc-N4.複雑","N4","Vocabulário JLPT N4","palavra","複雑","ふくざつ","complicado","","","","","","",""
"deck.voc-N4.丁寧","N4","Vocabulário JLPT N4","palavra","丁寧","ていねい","educado, cuidadoso","","","","","","",""
"deck.voc-N4.決める","N4","Vocabulário JLPT N4","palavra","決める","きめる","decidir","","","","","","",""
"deck.voc-N4.調べる","N4","Vocabulário JLPT N4","palavra","調べる","しらべる","pesquisar, verificar","","","","","","",""
"deck.voc-N4.伝える","N4","Vocabulário JLPT N4","palavra","伝える","つたえる","transmitir, avisar","","","","","","",""
"deck.voc-N4.比べる","N4","Vocabulário JLPT N4","palavra","比べる","くらべる","comparar","","","","","","",""
"deck.voc-N3.影響","N3","Vocabulário JLPT N3","palavra","影響","えいきょう","influência","","","","","","",""
"deck.voc-N3.原因","N3","Vocabulário JLPT N3","palavra","原因","げんいん","causa","","","","","","",""
"deck.voc-N3.結果","N3","Vocabulário JLPT N3","palavra","結果","けっか","resultado","","","","","","",""
"deck.voc-N3.関係","N3","Vocabulário JLPT N3","palavra","関係","かんけい","relação","","","","","","",""
"deck.voc-N3.環境","N3","Vocabulário JLPT N3","palavra","環境","かんきょう","meio ambiente","","","","","","",""
```
