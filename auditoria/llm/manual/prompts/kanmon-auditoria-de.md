# Auditoria do conteúdo de alemão do Kanmon

Você vai auditar o material de uma ferramenta de ensino de alemão para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 218 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 218.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"de1.q0","A1","Cumprimentos e sein","completar","bin","","Eu sou estudante: Ich （　） Student.","erradas: bist | ist | sind","","","","","",""
"de1.q1","A1","Cumprimentos e sein","completar","sind","","Nós somos brasileiros: Wir （　） Brasilianer.","erradas: seid | bin | ist","","","","","",""
"de1.q2","A1","Cumprimentos e sein","completar","das","","A casa: （　） Haus","erradas: der | die | den","","","","","",""
"de1.q3","A1","Cumprimentos e sein","completar","die","","A mulher: （　） Frau","erradas: der | das | dem","","","","","",""
"de1.q4","A1","Cumprimentos e sein","completar","der","","O homem: （　） Mann","erradas: die | das | dem","","","","","",""
"de1.q5","A1","Cumprimentos e sein","completar","heiße","","Eu me chamo Ana: Ich （　） Ana.","erradas: heißt | heißen | heiß","","","","","",""
"de1.q6","A1","Cumprimentos e sein","completar","Sie","","Para falar com um adulto desconhecido, usa-se","erradas: du | ihr | er","","","","","",""
"de1.q7","A1","Cumprimentos e sein","montar a frase","Ich bin Student","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"de1.q8","A1","Cumprimentos e sein","montar a frase","Wie geht es Ihnen","","Como vai o senhor?","há outra ordem aceitável?","","","","","",""
"de1.g0.ex0","A1","Cumprimentos e sein","exemplo","Guten Tag! Wie geht es Ihnen?","","Bom dia! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"de1.g0.ex1","A1","Cumprimentos e sein","exemplo","Ich heiße Ana.","","Eu me chamo Ana.","Cumprimentos e apresentação","","","","","",""
"de1.g0","A1","Cumprimentos e sein","explicação","Cumprimentos e apresentação","","Hallo é informal; Guten Morgen, Guten Tag e Guten Abend seguem a hora do dia.","","","","","","",""
"de1.g1.ex0","A1","Cumprimentos e sein","exemplo","Ich bin Student.","","Sou estudante.","Verbo sein","","","","","",""
"de1.g1.ex1","A1","Cumprimentos e sein","exemplo","Wir sind Brasilianer.","","Somos brasileiros.","Verbo sein","","","","","",""
"de1.g1","A1","Cumprimentos e sein","explicação","Verbo sein","","ich bin, du bist, er ou sie ou es ist, wir sind, ihr seid, sie sind.","","","","","","",""
"de1.g2.ex0","A1","Cumprimentos e sein","exemplo","der Mann, die Frau, das Haus","","o homem, a mulher, a casa","Três gêneros, du e Sie","","","","","",""
"de1.g2.ex1","A1","Cumprimentos e sein","exemplo","Sind Sie Lehrer?","","O senhor é professor?","Três gêneros, du e Sie","","","","","",""
"de1.g2","A1","Cumprimentos e sein","explicação","Três gêneros, du e Sie","","der (masculino), die (feminino), das (neutro); no plural, sempre die. du é informal; Sie, com maiúscula, é formal.","","","","","","",""
"de2.q0","A1","Presente, haben e a posição do verbo","completar","habe","","Tenho um cachorro: Ich （　） einen Hund.","erradas: hast | hat | bin","","","","","",""
"de2.q1","A1","Presente, haben e a posição do verbo","completar","lernt","","Ele aprende alemão: Er （　） Deutsch.","erradas: lerne | lernst | lernen","","","","","",""
"de2.q2","A1","Presente, haben e a posição do verbo","completar","lerne","","Hoje aprendo alemão: Heute （　） ich Deutsch.","erradas: lernst | lernt | lernen","","","","","",""
"de2.q3","A1","Presente, haben e a posição do verbo","completar","keine","","Não tenho tempo: Ich habe （　） Zeit.","erradas: nicht | kein | nein","","","","","",""
"de2.q4","A1","Presente, haben e a posição do verbo","completar","nicht","","Não moro em Berlim: Ich wohne （　） in Berlin.","erradas: kein | keine | nein","","","","","",""
"de2.q5","A1","Presente, haben e a posição do verbo","completar","Hast","","Você tem irmãos? （　） du Geschwister?","erradas: Habe | Hat | Bist","","","","","",""
"de2.q6","A1","Presente, haben e a posição do verbo","montar a frase","Heute lerne ich Deutsch","","Hoje aprendo alemão.","há outra ordem aceitável? · já aceitas também: Ich lerne heute Deutsch","","","","","",""
"de2.q7","A1","Presente, haben e a posição do verbo","montar a frase","Ich habe keine Zeit","","Não tenho tempo.","há outra ordem aceitável?","","","","","",""
"de2.g0.ex0","A1","Presente, haben e a posição do verbo","exemplo","Ich habe einen Hund.","","Tenho um cachorro.","Verbo haben e presente regular","","","","","",""
"de2.g0.ex1","A1","Presente, haben e a posição do verbo","exemplo","Er lernt Deutsch.","","Ele aprende alemão.","Verbo haben e presente regular","","","","","",""
"de2.g0","A1","Presente, haben e a posição do verbo","explicação","Verbo haben e presente regular","","ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Regular: ich lerne, du lernst, er lernt, wir lernen, ihr lernt, sie lernen.","","","","","","",""
"de2.g1.ex0","A1","Presente, haben e a posição do verbo","exemplo","Heute lerne ich Deutsch.","","Hoje aprendo alemão.","O verbo fica em segundo lugar","","","","","",""
"de2.g1","A1","Presente, haben e a posição do verbo","explicação","O verbo fica em segundo lugar","","Na frase declarativa, o verbo conjugado ocupa a segunda posição, mesmo quando a frase começa por outro elemento.","","","","","","",""
"de2.g2.ex0","A1","Presente, haben e a posição do verbo","exemplo","Ich habe keine Zeit.","","Não tenho tempo.","nicht e kein","","","","","",""
"de2.g2.ex1","A1","Presente, haben e a posição do verbo","exemplo","Ich wohne nicht in Berlin.","","Não moro em Berlim.","nicht e kein","","","","","",""
"de2.g2","A1","Presente, haben e a posição do verbo","explicação","nicht e kein","","kein nega substantivo sem artigo definido; nicht nega o resto.","","","","","","",""
"de3.q0","A1","Acusativo, perguntas e números","completar","den","","Vejo o homem: Ich sehe （　） Mann.","erradas: der | dem | das","","","","","",""
"de3.q1","A1","Acusativo, perguntas e números","completar","einen","","Eu queria um café: Ich möchte （　） Kaffee.","erradas: ein | eine | einem","","","","","",""
"de3.q2","A1","Acusativo, perguntas e números","completar","Woher","","De onde você vem? （　） kommst du?","erradas: Wohin | Wer | Wann","","","","","",""
"de3.q3","A1","Acusativo, perguntas e números","completar","Wo","","Onde você mora? （　） wohnst du?","erradas: Woher | Wohin | Wer","","","","","",""
"de3.q4","A1","Acusativo, perguntas e números","completar","einundzwanzig","","Vinte e um:","erradas: zwanzigeins | zwanzigundein | einzwanzig","","","","","",""
"de3.q5","A1","Acusativo, perguntas e números","completar","Wer","","Quem é? （　） ist das?","erradas: Wo | Wann | Wohin","","","","","",""
"de3.q6","A1","Acusativo, perguntas e números","montar a frase","Ich möchte einen Kaffee","","Eu queria um café.","há outra ordem aceitável?","","","","","",""
"de3.q7","A1","Acusativo, perguntas e números","montar a frase","Woher kommst du","","De onde você vem?","há outra ordem aceitável?","","","","","",""
"de3.g0.ex0","A1","Acusativo, perguntas e números","exemplo","Ich sehe den Mann.","","Vejo o homem.","Acusativo","","","","","",""
"de3.g0.ex1","A1","Acusativo, perguntas e números","exemplo","Ich möchte einen Kaffee.","","Eu queria um café.","Acusativo","","","","","",""
"de3.g0","A1","Acusativo, perguntas e números","explicação","Acusativo","","O objeto direto masculino muda: der vira den; ein vira einen. Feminino e neutro não mudam.","","","","","","",""
"de3.g1.ex0","A1","Acusativo, perguntas e números","exemplo","Woher kommst du?","","De onde você vem?","Perguntas","","","","","",""
"de3.g1.ex1","A1","Acusativo, perguntas e números","exemplo","Wo wohnst du?","","Onde você mora?","Perguntas","","","","","",""
"de3.g1","A1","Acusativo, perguntas e números","explicação","Perguntas","","wer (quem), was (o quê), wo (onde), woher (de onde), wohin (para onde), wann (quando), wie (como), warum (por quê).","","","","","","",""
"de3.g2.ex0","A1","Acusativo, perguntas e números","exemplo","einundzwanzig","","vinte e um","Números","","","","","",""
"de3.g2.ex1","A1","Acusativo, perguntas e números","exemplo","fünfunddreißig","","trinta e cinco","Números","","","","","",""
"de3.g2","A1","Acusativo, perguntas e números","explicação","Números","","De 21 a 99, a unidade vem antes da dezena, ligada por und.","","","","","","",""
"de4.q0","A2","A2: passado, dativo e verbos modais","completar","gelernt","","Aprendi alemão: Ich habe Deutsch （　）.","erradas: lernen | lernte | gelernen","","","","","",""
"de4.q1","A2","A2: passado, dativo e verbos modais","completar","bin","","Fui para casa: Ich （　） nach Hause gegangen.","erradas: habe | hat | sein","","","","","",""
"de4.q2","A2","A2: passado, dativo e verbos modais","completar","dem","","Vou de ônibus: Ich fahre mit （　） Bus.","erradas: den | der | das","","","","","",""
"de4.q3","A2","A2: passado, dativo e verbos modais","completar","kann","","Sei falar alemão: Ich （　） Deutsch sprechen.","erradas: kannst | können | könnt","","","","","",""
"de4.q4","A2","A2: passado, dativo e verbos modais","completar","auf","","Levanto-me às sete: Ich stehe um sieben （　）.","erradas: an | aus | zu","","","","","",""
"de4.q5","A2","A2: passado, dativo e verbos modais","completar","muss","","Tenho de trabalhar: Ich （　） arbeiten.","erradas: musst | müssen | müsst","","","","","",""
"de4.q6","A2","A2: passado, dativo e verbos modais","montar a frase","Ich kann Deutsch sprechen","","Sei falar alemão.","há outra ordem aceitável?","","","","","",""
"de4.q7","A2","A2: passado, dativo e verbos modais","montar a frase","Ich habe Deutsch gelernt","","Aprendi alemão.","há outra ordem aceitável?","","","","","",""
"de4.g0.ex0","A2","A2: passado, dativo e verbos modais","exemplo","Ich habe Deutsch gelernt.","","Aprendi alemão.","Perfekt","","","","","",""
"de4.g0.ex1","A2","A2: passado, dativo e verbos modais","exemplo","Ich bin nach Hause gegangen.","","Fui para casa.","Perfekt","","","","","",""
"de4.g0","A2","A2: passado, dativo e verbos modais","explicação","Perfekt","","haben ou sein + particípio no fim da frase. Usam sein os verbos de movimento (gehen, fahren, kommen) e os de mudança de estado (einschlafen, aufwachen), além de bleiben, sein e werden.","","","","","","",""
"de4.g1.ex0","A2","A2: passado, dativo e verbos modais","exemplo","Ich fahre mit dem Bus.","","Vou de ônibus.","Dativo","","","","","",""
"de4.g1","A2","A2: passado, dativo e verbos modais","explicação","Dativo","","dem (masculino e neutro), der (feminino), den (plural). Pedem dativo: mit, bei, nach, von, zu, aus.","","","","","","",""
"de4.g2.ex0","A2","A2: passado, dativo e verbos modais","exemplo","Ich kann Deutsch sprechen.","","Sei falar alemão.","Modais e verbos separáveis","","","","","",""
"de4.g2.ex1","A2","A2: passado, dativo e verbos modais","exemplo","Ich stehe um sieben auf.","","Levanto-me às sete.","Modais e verbos separáveis","","","","","",""
"de4.g2","A2","A2: passado, dativo e verbos modais","explicação","Modais e verbos separáveis","","können, müssen, wollen, dürfen: o infinitivo vai para o fim. No verbo separável, o prefixo vai para o fim.","","","","","","",""
"de5.q0","B1","B1: subordinadas e hipótese","completar","bin","","…porque estou cansado: …, weil ich müde （　）.","erradas: bist | sein | ist","","","","","",""
"de5.q1","B1","B1: subordinadas e hipótese","completar","dass","","Acho que ele vem: Ich glaube, （　） er kommt.","erradas: weil | obwohl | denn","","","","","",""
"de5.q2","B1","B1: subordinadas e hipótese","completar","Obwohl","","Embora chova: （　） es regnet","erradas: Weil | Dass | Denn","","","","","",""
"de5.q3","B1","B1: subordinadas e hipótese","completar","würde","","Eu gostaria de viajar: Ich （　） gern reisen.","erradas: wurde | wäre | werden","","","","","",""
"de5.q4","B1","B1: subordinadas e hipótese","completar","hätte","","Se eu tivesse tempo: Wenn ich Zeit （　）","erradas: habe | hatte | wäre","","","","","",""
"de5.q5","B1","B1: subordinadas e hipótese","completar","der","","O homem que está ali: der Mann, （　） dort steht","erradas: den | das | dem","","","","","",""
"de5.q6","B1","B1: subordinadas e hipótese","montar a frase","Ich würde gern reisen","","Eu gostaria de viajar.","há outra ordem aceitável?","","","","","",""
"de5.q7","B1","B1: subordinadas e hipótese","montar a frase","Ich glaube dass er kommt","","Acho que ele vem.","há outra ordem aceitável?","","","","","",""
"de5.g0.ex0","B1","B1: subordinadas e hipótese","exemplo","Ich bleibe zu Hause, weil ich müde bin.","","Fico em casa porque estou cansado.","Orações subordinadas","","","","","",""
"de5.g0.ex1","B1","B1: subordinadas e hipótese","exemplo","Ich glaube, dass er kommt.","","Acho que ele vem.","Orações subordinadas","","","","","",""
"de5.g0","B1","B1: subordinadas e hipótese","explicação","Orações subordinadas","","Depois de weil, dass, wenn e obwohl, o verbo conjugado vai para o fim.","","","","","","",""
"de5.g1.ex0","B1","B1: subordinadas e hipótese","exemplo","Er war zu Hause.","","Ele estava em casa.","Präteritum","","","","","",""
"de5.g1","B1","B1: subordinadas e hipótese","explicação","Präteritum","","Passado da escrita; na fala, é comum com sein, haben e os modais: war, hatte, konnte.","","","","","","",""
"de5.g2.ex0","B1","B1: subordinadas e hipótese","exemplo","Ich würde gern reisen.","","Eu gostaria de viajar.","Konjunktiv II e relativas","","","","","",""
"de5.g2.ex1","B1","B1: subordinadas e hipótese","exemplo","der Mann, der dort steht","","o homem que está ali","Konjunktiv II e relativas","","","","","",""
"de5.g2","B1","B1: subordinadas e hipótese","explicação","Konjunktiv II e relativas","","würde + infinitivo, wäre, hätte, könnte: hipótese e polidez. O pronome relativo tem o gênero e o número do substantivo antecedente (der, die, das), mas o caso depende da função dele na oração relativa: der Mann, der dort steht (nominativo) / der Mann, den ich kenne (acusativo).","","","","","","",""
"de6.q0","B2","B2: passiva, genitivo e conectores","completar","wird","","A casa está sendo construída: Das Haus （　） gebaut.","erradas: hat | werde | sein","","","","","",""
"de6.q1","B2","B2: passiva, genitivo e conectores","completar","wurde","","A casa foi construída em 1900: Das Haus （　） 1900 gebaut.","erradas: würde | werden | hat","","","","","",""
"de6.q2","B2","B2: passiva, genitivo e conectores","completar","Wegen","","Por causa do tempo: （　） des Wetters","erradas: Trotz | Während | Mit","","","","","",""
"de6.q3","B2","B2: passiva, genitivo e conectores","completar","Trotz","","Apesar da chuva: （　） des Regens","erradas: Wegen | Während | Für","","","","","",""
"de6.q4","B2","B2: passiva, genitivo e conectores","completar","sondern","","Não só, mas também: nicht nur …, （　） auch","erradas: aber | oder | noch","","","","","",""
"de6.q5","B2","B2: passiva, genitivo e conectores","completar","noch","","Nem, nem: weder … （　）","erradas: oder | auch | sondern","","","","","",""
"de6.q6","B2","B2: passiva, genitivo e conectores","completar","um","","Aprendo alemão para trabalhar em Berlim: Ich lerne Deutsch, （　） in Berlin zu arbeiten.","erradas: für | weil | dass","","","","","",""
"de6.q7","B2","B2: passiva, genitivo e conectores","montar a frase","Das Haus wurde 1900 gebaut","","A casa foi construída em 1900.","há outra ordem aceitável? · já aceitas também: 1900 wurde das Haus gebaut","","","","","",""
"de6.q8","B2","B2: passiva, genitivo e conectores","montar a frase","Trotz des Regens komme ich","","Apesar da chuva, eu venho.","há outra ordem aceitável? · já aceitas também: Ich komme trotz des Regens","","","","","",""
"de6.g0.ex0","B2","B2: passiva, genitivo e conectores","exemplo","Das Haus wird gebaut.","","A casa está sendo construída.","Voz passiva","","","","","",""
"de6.g0.ex1","B2","B2: passiva, genitivo e conectores","exemplo","Das Haus wurde 1900 gebaut.","","A casa foi construída em 1900.","Voz passiva","","","","","",""
"de6.g0","B2","B2: passiva, genitivo e conectores","explicação","Voz passiva","","werden + particípio. No passado: wurde + particípio.","","","","","","",""
"de6.g1.ex0","B2","B2: passiva, genitivo e conectores","exemplo","wegen des Wetters","","por causa do tempo","Genitivo","","","","","",""
"de6.g1.ex1","B2","B2: passiva, genitivo e conectores","exemplo","trotz des Regens","","apesar da chuva","Genitivo","","","","","",""
"de6.g1","B2","B2: passiva, genitivo e conectores","explicação","Genitivo","","des Mannes, der Frau. Pedem genitivo: wegen (por causa de), trotz (apesar de), während (durante).","","","","","","",""
"de6.g2.ex0","B2","B2: passiva, genitivo e conectores","exemplo","Ich lerne Deutsch, um in Berlin zu arbeiten.","","Aprendo alemão para trabalhar em Berlim.","Conectores duplos e finalidade","","","","","",""
"de6.g2","B2","B2: passiva, genitivo e conectores","explicação","Conectores duplos e finalidade","","nicht nur … sondern auch (não só, mas também); weder … noch (nem, nem); je … desto (quanto mais, mais). um … zu + infinitivo: para.","","","","","","",""
"de7.q0","C1","C1: estilo formal e expressões","completar","sei","","Ele disse que estava doente (escrita formal): Er sagte, er （　） krank.","erradas: bist | seid | sein","","","","","",""
"de7.q1","C1","C1: estilo formal e expressões","completar","treffen","","Tomar uma decisão: eine Entscheidung （　）","erradas: nehmen | tun | stellen","","","","","",""
"de7.q2","C1","C1: estilo formal e expressões","completar","não entendo nada","","Ich verstehe nur Bahnhof significa","erradas: só conheço a estação | estou perdido na cidade | perdi o trem","","","","","",""
"de7.q3","C1","C1: estilo formal e expressões","completar","torcer por alguém","","Die Daumen drücken significa","erradas: apertar a mão | machucar o dedo | pedir carona","","","","","",""
"de7.q4","C1","C1: estilo formal e expressões","completar","stehen","","Estar à disposição: zur Verfügung （　）","erradas: sitzen | gehen | treffen","","","","","",""
"de7.q5","C1","C1: estilo formal e expressões","completar","stellen","","Pôr em dúvida: in Frage （　）","erradas: legen | treffen | machen","","","","","",""
"de7.q6","C1","C1: estilo formal e expressões","completar","acertar em cheio","","Den Nagel auf den Kopf treffen significa","erradas: bater a cabeça | pregar um quadro | ser teimoso","","","","","",""
"de7.q7","C1","C1: estilo formal e expressões","montar a frase","Er sagte er habe keine Zeit","","Ele disse que não tinha tempo.","há outra ordem aceitável?","","","","","",""
"de7.q8","C1","C1: estilo formal e expressões","montar a frase","Ich verstehe nur Bahnhof","","Não entendo nada.","há outra ordem aceitável?","","","","","",""
"de7.g0.ex0","C1","C1: estilo formal e expressões","exemplo","Er sagte, er sei krank.","","Ele disse que estava doente.","Konjunktiv I no discurso indireto","","","","","",""
"de7.g0.ex1","C1","C1: estilo formal e expressões","exemplo","Er sagte, er habe keine Zeit.","","Ele disse que não tinha tempo.","Konjunktiv I no discurso indireto","","","","","",""
"de7.g0","C1","C1: estilo formal e expressões","explicação","Konjunktiv I no discurso indireto","","Na imprensa e na escrita formal, a fala relatada vai no Konjunktiv I: er sei, er habe, er komme. Quando a forma do Konjunktiv I coincide com o indicativo (ex.: sie kommen, sie haben), usa-se o Konjunktiv II: sie kämen, sie hätten.","","","","","","",""
"de7.g1.ex0","C1","C1: estilo formal e expressões","exemplo","Wir müssen eine Entscheidung treffen.","","Precisamos tomar uma decisão.","Verbos de apoio","","","","","",""
"de7.g1","C1","C1: estilo formal e expressões","explicação","Verbos de apoio","","O estilo formal prefere substantivo + verbo: eine Entscheidung treffen (tomar uma decisão), in Frage stellen (pôr em dúvida), zur Verfügung stehen (estar à disposição).","","","","","","",""
"de7.g2.ex0","C1","C1: estilo formal e expressões","exemplo","Ich drücke dir die Daumen.","","Estou torcendo por você.","Expressões idiomáticas","","","","","",""
"de7.g2","C1","C1: estilo formal e expressões","explicação","Expressões idiomáticas","","Ich verstehe nur Bahnhof: não entendo nada. die Daumen drücken: torcer por alguém. den Nagel auf den Kopf treffen: acertar em cheio.","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Guten Tag! Ich heiße Ana. Und Sie?","","Bom dia! Eu me chamo Ana. E o senhor?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Ich heiße Pedro. Freut mich.","","Eu me chamo Pedro. Prazer.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Woher kommen Sie?","","De onde o senhor vem?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Ich komme aus Brasilien. Und Sie?","","Venho do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Ich komme aus Österreich. Was machen Sie hier?","","Venho da Áustria. O que o senhor faz aqui?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Ich lerne Deutsch an der Universität.","","Aprendo alemão na universidade.","fala B","","","","","",""
"dlg1.0","A1","No café","diálogo","Guten Tag, was möchten Sie?","","Bom dia, o que deseja?","fala A","","","","","",""
"dlg1.1","A1","No café","diálogo","Einen Kaffee und ein Stück Kuchen, bitte.","","Um café e um pedaço de bolo, por favor.","fala B","","","","","",""
"dlg1.2","A1","No café","diálogo","Zum Hieressen oder zum Mitnehmen?","","Para comer aqui ou para levar?","fala A","","","","","",""
"dlg1.3","A1","No café","diálogo","Zum Hieressen. Was kostet das?","","Para comer aqui. Quanto custa?","fala B","","","","","",""
"dlg1.4","A1","No café","diálogo","Das macht sechs Euro.","","São seis euros.","fala A","","","","","",""
"dlg1.5","A1","No café","diálogo","Bitte schön. Vielen Dank!","","Aqui está. Muito obrigado!","fala B","","","","","",""
"deck.voc.Hallo","A1","Primeiras palavras","palavra","Hallo","","olá","","","","","","",""
"deck.voc.danke","A1","Primeiras palavras","palavra","danke","","obrigado","","","","","","",""
"deck.voc.bitte","A1","Primeiras palavras","palavra","bitte","","por favor; de nada","","","","","","",""
"deck.voc.ja","A1","Primeiras palavras","palavra","ja","","sim","","","","","","",""
"deck.voc.nein","A1","Primeiras palavras","palavra","nein","","não","","","","","","",""
"deck.voc.Haus","A1","Primeiras palavras","palavra","Haus","","casa","","","","","","",""
"deck.voc.Wasser","A1","Primeiras palavras","palavra","Wasser","","água","","","","","","",""
"deck.voc.Brot","A1","Primeiras palavras","palavra","Brot","","pão","","","","","","",""
"deck.voc.Freund","A1","Primeiras palavras","palavra","Freund","","amigo","","","","","","",""
"deck.voc.Arbeit","A1","Primeiras palavras","palavra","Arbeit","","trabalho","","","","","","",""
"deck.voc.Schule","A1","Primeiras palavras","palavra","Schule","","escola","","","","","","",""
"deck.voc.heute","A1","Primeiras palavras","palavra","heute","","hoje","","","","","","",""
"deck.voc.morgen","A1","Primeiras palavras","palavra","morgen","","amanhã","","","","","","",""
"deck.voc.gestern","A1","Primeiras palavras","palavra","gestern","","ontem","","","","","","",""
"deck.voc.Straße","A1","Primeiras palavras","palavra","Straße","","rua","","","","","","",""
"deck.voc.Geld","A1","Primeiras palavras","palavra","Geld","","dinheiro","","","","","","",""
"deck.voc.Zeit","A1","Primeiras palavras","palavra","Zeit","","tempo","","","","","","",""
"deck.voc.Kind","A1","Primeiras palavras","palavra","Kind","","criança","","","","","","",""
"deck.voc.Frau","A1","Primeiras palavras","palavra","Frau","","mulher","","","","","","",""
"deck.voc.Mann","A1","Primeiras palavras","palavra","Mann","","homem","","","","","","",""
"deck.voc.Stadt","A1","Primeiras palavras","palavra","Stadt","","cidade","","","","","","",""
"deck.voc.Buch","A1","Primeiras palavras","palavra","Buch","","livro","","","","","","",""
"deck.voc.Auto","A1","Primeiras palavras","palavra","Auto","","carro","","","","","","",""
"deck.voc.aber","A1","Primeiras palavras","palavra","aber","","mas","","","","","","",""
"deck.voc-A2.Frühstück","A2","Vocabulário A2","palavra","Frühstück","","café da manhã","","","","","","",""
"deck.voc-A2.Abendessen","A2","Vocabulário A2","palavra","Abendessen","","jantar","","","","","","",""
"deck.voc-A2.Geschäft","A2","Vocabulário A2","palavra","Geschäft","","loja","","","","","","",""
"deck.voc-A2.Fahrkarte","A2","Vocabulário A2","palavra","Fahrkarte","","passagem","","","","","","",""
"deck.voc-A2.Reise","A2","Vocabulário A2","palavra","Reise","","viagem","","","","","","",""
"deck.voc-A2.Urlaub","A2","Vocabulário A2","palavra","Urlaub","","férias","","","","","","",""
"deck.voc-A2.Küche","A2","Vocabulário A2","palavra","Küche","","cozinha","","","","","","",""
"deck.voc-A2.Wohnung","A2","Vocabulário A2","palavra","Wohnung","","apartamento","","","","","","",""
"deck.voc-A2.links","A2","Vocabulário A2","palavra","links","","à esquerda","","","","","","",""
"deck.voc-A2.rechts","A2","Vocabulário A2","palavra","rechts","","à direita","","","","","","",""
"deck.voc-A2.nah","A2","Vocabulário A2","palavra","nah","","perto","","","","","","",""
"deck.voc-A2.weit","A2","Vocabulário A2","palavra","weit","","longe","","","","","","",""
"deck.voc-B1.Entwicklung","B1","Vocabulário B1","palavra","Entwicklung","","desenvolvimento","","","","","","",""
"deck.voc-B1.Unternehmen","B1","Vocabulário B1","palavra","Unternehmen","","empresa","","","","","","",""
"deck.voc-B1.Gehalt","B1","Vocabulário B1","palavra","Gehalt","","salário","","","","","","",""
"deck.voc-B1.Werkzeug","B1","Vocabulário B1","palavra","Werkzeug","","ferramenta","","","","","","",""
"deck.voc-B1.Rat","B1","Vocabulário B1","palavra","Rat","","conselho","","","","","","",""
"deck.voc-B1.Erfolg","B1","Vocabulário B1","palavra","Erfolg","","sucesso","","","","","","",""
"deck.voc-B1.Misserfolg","B1","Vocabulário B1","palavra","Misserfolg","","fracasso","","","","","","",""
"deck.voc-B1.sparen","B1","Vocabulário B1","palavra","sparen","","economizar","","","","","","",""
"deck.voc-B1.schaffen","B1","Vocabulário B1","palavra","schaffen","","conseguir","","","","","","",""
"deck.voc-B1.vielleicht","B1","Vocabulário B1","palavra","vielleicht","","talvez","","","","","","",""
"deck.voc-B1.noch","B1","Vocabulário B1","palavra","noch","","ainda","","","","","","",""
"deck.voc-B1.außerdem","B1","Vocabulário B1","palavra","außerdem","","além disso","","","","","","",""
"deck.voc-B2.Herausforderung","B2","Vocabulário B2","palavra","Herausforderung","","desafio","","","","","","",""
"deck.voc-B2.Frist","B2","Vocabulário B2","palavra","Frist","","prazo","","","","","","",""
"deck.voc-B2.Bereich","B2","Vocabulário B2","palavra","Bereich","","área, âmbito","","","","","","",""
"deck.voc-B2.Voraussetzung","B2","Vocabulário B2","palavra","Voraussetzung","","pré-requisito","","","","","","",""
"deck.voc-B2.nachhaltig","B2","Vocabulário B2","palavra","nachhaltig","","sustentável","","","","","","",""
"deck.voc-B2.nutzen","B2","Vocabulário B2","palavra","nutzen","","usar, aproveitar","","","","","","",""
"deck.voc-B2.betonen","B2","Vocabulário B2","palavra","betonen","","destacar","","","","","","",""
"deck.voc-B2.ablehnen","B2","Vocabulário B2","palavra","ablehnen","","rejeitar","","","","","","",""
"deck.voc-B2.unverzichtbar","B2","Vocabulário B2","palavra","unverzichtbar","","indispensável","","","","","","",""
"deck.voc-B2.dennoch","B2","Vocabulário B2","palavra","dennoch","","não obstante","","","","","","",""
"deck.voc-B2.kaum","B2","Vocabulário B2","palavra","kaum","","mal, quase não","","","","","","",""
"deck.voc-B2.häufig","B2","Vocabulário B2","palavra","häufig","","com frequência","","","","","","",""
"deck.voc-C1.Nuance","C1","Vocabulário C1","palavra","Nuance","","nuance","","","","","","",""
"deck.voc-C1.Auswirkung","C1","Vocabulário C1","palavra","Auswirkung","","efeito, impacto","","","","","","",""
"deck.voc-C1.Aufschwung","C1","Vocabulário C1","palavra","Aufschwung","","retomada, ascensão","","","","","","",""
"deck.voc-C1.Auseinandersetzung","C1","Vocabulário C1","palavra","Auseinandersetzung","","debate, confronto (com um tema)","","","","","","",""
"deck.voc-C1.umgehen","C1","Vocabulário C1","palavra","umgehen","","contornar","","","","","","",""
"deck.voc-C1.beeinträchtigen","C1","Vocabulário C1","palavra","beeinträchtigen","","prejudicar","","","","","","",""
"deck.voc-C1.dringend","C1","Vocabulário C1","palavra","dringend","","urgente","","","","","","",""
"deck.voc-C1.belanglos","C1","Vocabulário C1","palavra","belanglos","","irrelevante, banal","","","","","","",""
"deck.voc-C1.einst","C1","Vocabulário C1","palavra","einst","","outrora","","","","","","",""
"deck.voc-C1.infolge","C1","Vocabulário C1","palavra","infolge","","em consequência de","","","","","","",""
"deck.voc-C1.zugunsten","C1","Vocabulário C1","palavra","zugunsten","","em prol de","","","","","","",""
"deck.voc-C1.folglich","C1","Vocabulário C1","palavra","folglich","","portanto","","","","","","",""
"alfa.de-son1.ä","A1","Alfabeto e pronúncia: Vogais com trema e ditongos","alfabetização","ä","é aberto","Mädchen: menina","","","","","","",""
"alfa.de-son1.ö","A1","Alfabeto e pronúncia: Vogais com trema e ditongos","alfabetização","ö","ê com os lábios arredondados","schön: bonito","","","","","","",""
"alfa.de-son1.ü","A1","Alfabeto e pronúncia: Vogais com trema e ditongos","alfabetização","ü","i com os lábios de u","Tür: porta","","","","","","",""
"alfa.de-son1.ei","A1","Alfabeto e pronúncia: Vogais com trema e ditongos","alfabetização","ei","ai","nein: não","","","","","","",""
"alfa.de-son1.ie","A1","Alfabeto e pronúncia: Vogais com trema e ditongos","alfabetização","ie","i longo","Liebe: amor","","","","","","",""
"alfa.de-son1.eu, äu","A1","Alfabeto e pronúncia: Vogais com trema e ditongos","alfabetização","eu, äu","ói","heute: hoje","","","","","","",""
"alfa.de-son2.ch","A1","Alfabeto e pronúncia: Consoantes","alfabetização","ch","depois de a, o, u: rr suave; depois de e, i, ä, ö, ü, ei, eu e äu: um chiado suave","ich: eu","","","","","","",""
"alfa.de-son2.sch","A1","Alfabeto e pronúncia: Consoantes","alfabetização","sch","x de xícara","Schule: escola","","","","","","",""
"alfa.de-son2.w","A1","Alfabeto e pronúncia: Consoantes","alfabetização","w","v","Wasser: água","","","","","","",""
"alfa.de-son2.v","A1","Alfabeto e pronúncia: Consoantes","alfabetização","v","f, na maioria das palavras","Vater: pai","","","","","","",""
"alfa.de-son2.z","A1","Alfabeto e pronúncia: Consoantes","alfabetização","z","ts","Zeit: tempo","","","","","","",""
"alfa.de-son2.ß","A1","Alfabeto e pronúncia: Consoantes","alfabetização","ß","ss","Straße: rua","","","","","","",""
"cult.de-c1","","Língua e sociedade","nota cultural","","","Onde se fala alemão: O alemão é língua oficial na Alemanha, na Áustria, na Suíça, em Liechtenstein, em Luxemburgo e na Bélgica. É a língua com mais falantes nativos na União Europeia. Forma palavras longas juntando outras: Handschuh, luva, é literalmente sapato de mão.","","","","","","",""
"cult.de-c2","","Língua e sociedade","nota cultural","","","du, Sie e falsos amigos: Sie é o tratamento entre adultos que não se conhecem; passar a du costuma ser proposto pela pessoa mais velha. Cuidado com palavras parecidas com o inglês: bekommen é receber, also é portanto e Gift é veneno.","","","","","","",""
"cult.de-c3","","Regiões","nota cultural","","","Alemão padrão e dialetos: O Hochdeutsch é a norma da escola e da imprensa. Na fala convivem dialetos fortes, como o bávaro, o suábio e o baixo-alemão do norte. O alemão suíço falado é difícil até para alemães, e na Áustria há palavras próprias: Jänner para janeiro e Grüß Gott como cumprimento.","","","","","","",""
"cult.de-c4","","Folclore","nota cultural","","","Contos dos Grimm e festas: Jacob e Wilhelm Grimm publicaram em 1812 a coletânea de contos populares que inclui Branca de Neve e João e Maria. O ano tem o Carnaval de Colônia, a Oktoberfest de Munique e os mercados de Natal; em 6 de dezembro, São Nicolau traz doces às crianças.","","","","","","",""
"cult.de-c5","","Religião","nota cultural","","","A Reforma e a língua: Em 1517, Martinho Lutero divulgou suas teses em Wittenberg. A sua tradução da Bíblia, concluída em 1534, ajudou a fixar o alemão escrito comum. Desde então, o norte é de maioria protestante e o sul, de maioria católica.","","","","","","",""
"cult.de-c6","","História","nota cultural","","","Da unificação à reunificação: Os Estados alemães se unificaram em 1871. Depois da Segunda Guerra, o país foi dividido em 1949 em República Federal e República Democrática; o Muro de Berlim ficou de pé de 1961 a 1989. A reunificação é comemorada em 3 de outubro, data de 1990.","","","","","","",""
```
