# Auditoria do conteúdo de tagalo do Kanmon (parte 1 de 2)

Você vai auditar o material de uma ferramenta de ensino de tagalo para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 204 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 204.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"fil1.q0","A1","Sons e Baybayin","completar","manga","","Como se lê mga?","erradas: maga | em-gê-a | miga","","","","","",""
"fil1.q1","A1","Sons e Baybayin","completar","nang","","Como se lê a partícula ng?","erradas: eng | nag | en-gê","","","","","",""
"fil1.q2","A1","Sons e Baybayin","completar","e ou i","","No Baybayin, o sinal acima da consoante troca a vogal para","erradas: o ou u | a | nenhuma vogal · nota: Abaixo da consoante, a vogal vira o ou u.","","","","","",""
"fil1.q3","A1","Sons e Baybayin","completar","Magandang gabi","","Boa noite:","erradas: Magandang umaga | Magandang hapon | Magandang tanghali · nota: umaga: manhã; tanghali: meio-dia; hapon: tarde; gabi: noite.","","","","","",""
"fil1.q4","A1","Sons e Baybayin","completar","Walang anuman","","De nada:","erradas: Magandang araw | Mabuti naman | Paalam","","","","","",""
"fil1.q5","A1","Sons e Baybayin","completar","28","","Quantas letras tem o alfabeto filipino moderno?","erradas: 20 | 26 | 31 · nota: O antigo Abakada tinha 20.","","","","","",""
"fil1.q6","A1","Sons e Baybayin","completar","um som nasal único, como em sing","","O ng de ngayon soa como","erradas: n e g separados | nh | g","","","","","",""
"fil1.q7","A1","Sons e Baybayin","montar a frase","Kumusta ka","","Como vai você?","há outra ordem aceitável?","","","","","",""
"fil1.g0.ex0","A1","Sons e Baybayin","exemplo","ngayon","","agora, hoje","O alfabeto e os sons","","","","","",""
"fil1.g0.ex1","A1","Sons e Baybayin","exemplo","mga bahay","","casas (lê-se manga bahay)","O alfabeto e os sons","","","","","",""
"fil1.g0","A1","Sons e Baybayin","explicação","O alfabeto e os sons","","O alfabeto filipino moderno tem 28 letras: as 26 do alfabeto latino, mais ñ e ng. Lê-se como se escreve. O dígrafo ng é um som nasal único, como o de sing em inglês, e pode começar a palavra. Duas grafias fogem da regra: a partícula ng se lê nang, e mga, a marca de plural, se lê manga.","","","","","","",""
"fil1.g1.ex0","A1","Sons e Baybayin","exemplo","basa","","ler, com acento na primeira sílaba; molhado, com acento e parada na última","Acento e parada glotal","","","","","",""
"fil1.g1","A1","Sons e Baybayin","explicação","Acento e parada glotal","","A posição do acento e a parada brusca no fim da palavra mudam o sentido, embora a escrita comum não as marque.","","","","","","",""
"fil1.g2.ex0","A1","Sons e Baybayin","exemplo","Magandang umaga!","","Bom dia!","Cumprimentos","","","","","",""
"fil1.g2.ex1","A1","Sons e Baybayin","exemplo","Kumusta ka?","","Como vai você?","Cumprimentos","","","","","",""
"fil1.g2.ex2","A1","Sons e Baybayin","exemplo","Salamat. Walang anuman.","","Obrigado. De nada.","Cumprimentos","","","","","",""
"fil1.g2","A1","Sons e Baybayin","explicação","Cumprimentos","","Magandang + parte do dia. Kumusta vem do espanhol cómo está. A resposta habitual é Mabuti (bem).","","","","","","",""
"fil1.g3.ex0","A1","Sons e Baybayin","exemplo","ᜃ ᜃᜒ ᜃᜓ ᜃ᜔","","ka, ki, ku, k","Baybayin","","","","","",""
"fil1.g3","A1","Sons e Baybayin","explicação","Baybayin","","A escrita tagala anterior aos espanhóis é um abugida: cada consoante já traz a vogal a. Um sinal acima, o kudlit, troca a vogal para e ou i; abaixo, para o ou u. Um sinal em cruz, criado por um frade espanhol em 1620, cancela a vogal.","","","","","","",""
"fil2.q0","A1","A frase básica","completar","ang","","A casa é bonita: Maganda （　） bahay.","erradas: ng | sa | si","","","","","",""
"fil2.q1","A1","A frase básica","completar","si","","Maria é professora: Guro （　） Maria.","erradas: ang | ni | kay · nota: Com nome de pessoa, o tópico leva si.","","","","","",""
"fil2.q2","A1","A frase básica","completar","sa","","Vou à escola: Pupunta ako （　） paaralan.","erradas: ng | ang | si","","","","","",""
"fil2.q3","A1","A frase básica","completar","ni","","O livro de Pedro: aklat （　） Pedro","erradas: si | kay | ang","","","","","",""
"fil2.q4","A1","A frase básica","completar","ba","","Você é estudante? Estudyante ka （　）?","erradas: na | pa | ng","","","","","",""
"fil2.q5","A1","A frase básica","completar","magandang bahay","","Casa bonita:","erradas: maganda bahay | magandang na bahay | maganda ang bahay · nota: Depois de vogal, a ligadura é -ng.","","","","","",""
"fil2.q6","A1","A frase básica","completar","Wala","","Não tenho dinheiro: （　） akong pera.","erradas: Hindi | Huwag | May","","","","","",""
"fil2.q7","A1","A frase básica","montar a frase","Maganda ang bahay","","A casa é bonita.","há outra ordem aceitável?","","","","","",""
"fil2.q8","A1","A frase básica","montar a frase","Hindi ako guro","","Eu não sou professor.","há outra ordem aceitável?","","","","","",""
"fil2.g0.ex0","A1","A frase básica","exemplo","Maganda ang bahay.","","A casa é bonita.","O predicado vem primeiro","","","","","",""
"fil2.g0.ex1","A1","A frase básica","exemplo","Ang bahay ay maganda.","","A casa é bonita (formal).","O predicado vem primeiro","","","","","",""
"fil2.g0","A1","A frase básica","explicação","O predicado vem primeiro","","A ordem normal é predicado e depois tópico: bonita a casa. Não há verbo ser. Na escrita formal, ay inverte a ordem.","","","","","","",""
"fil2.g1.ex0","A1","A frase básica","exemplo","Guro si Maria.","","Maria é professora.","Três marcadores","","","","","",""
"fil2.g1.ex1","A1","A frase básica","exemplo","aklat ni Pedro","","livro de Pedro","Três marcadores","","","","","",""
"fil2.g1.ex2","A1","A frase básica","exemplo","Pupunta ako sa paaralan.","","Vou à escola.","Três marcadores","","","","","",""
"fil2.g1","A1","A frase básica","explicação","Três marcadores","","ang marca o tópico, aquilo de que se fala. ng (lê-se nang) marca posse, objeto fora de foco ou agente. sa marca lugar, direção e destinatário. Com nomes de pessoa, usam-se si, ni e kay.","","","","","","",""
"fil2.g2.ex0","A1","A frase básica","exemplo","magandang bahay","","casa bonita","A ligadura","","","","","",""
"fil2.g2.ex1","A1","A frase básica","exemplo","mabait na bata","","criança bondosa","A ligadura","","","","","",""
"fil2.g2","A1","A frase básica","explicação","A ligadura","","Entre o adjetivo e o substantivo entra uma ligadura: -ng depois de vogal (magandang bahay); depois de n, a ligadura é -g (bayang magiliw, de bayan 'pátria'); depois das demais consoantes, na (mabait na bata).","","","","","","",""
"fil2.g3.ex0","A1","A frase básica","exemplo","Hindi ako guro.","","Não sou professor.","Negar, perguntar, ter","","","","","",""
"fil2.g3.ex1","A1","A frase básica","exemplo","Estudyante ka ba?","","Você é estudante?","Negar, perguntar, ter","","","","","",""
"fil2.g3.ex2","A1","A frase básica","exemplo","Wala akong pera.","","Não tenho dinheiro.","Negar, perguntar, ter","","","","","",""
"fil2.g3","A1","A frase básica","explicação","Negar, perguntar, ter","","hindi nega predicados. ba marca pergunta de sim ou não. may e mayroon indicam ter ou haver; wala indica não ter ou não haver.","","","","","","",""
"fil3.q0","A1","Pronomes e respeito","completar","tayo","","Nós, incluindo você:","erradas: kami | sila | kayo","","","","","",""
"fil3.q1","A1","Pronomes e respeito","completar","ko","","Meu livro: aklat （　）","erradas: ako | akin | mo · nota: Posse depois do substantivo: série ng.","","","","","",""
"fil3.q2","A1","Pronomes e respeito","completar","Opo","","Sim, com respeito:","erradas: Oo | Hindi po | Sige","","","","","",""
"fil3.q3","A1","Pronomes e respeito","completar","ito","","Isto, perto de mim:","erradas: iyan | iyon | doon","","","","","",""
"fil3.q4","A1","Pronomes e respeito","completar","akin","","Para mim: para sa （　）","erradas: ko | ako | namin","","","","","",""
"fil3.q5","A1","Pronomes e respeito","completar","doon","","Lá, longe dos dois:","erradas: dito | diyan | ito","","","","","",""
"fil3.q6","A1","Pronomes e respeito","completar","po","","Como vai o senhor? Kumusta （　） kayo?","erradas: ba | na | pa","","","","","",""
"fil3.q7","A1","Pronomes e respeito","montar a frase","Ito ang aklat ko","","Este é o meu livro.","há outra ordem aceitável?","","","","","",""
"fil3.g0.ex0","A1","Pronomes e respeito","exemplo","aklat ko","","meu livro","Três séries de pronomes","","","","","",""
"fil3.g0.ex1","A1","Pronomes e respeito","exemplo","para sa akin","","para mim","Três séries de pronomes","","","","","",""
"fil3.g0","A1","Pronomes e respeito","explicação","Três séries de pronomes","","Série ang (tópico): ako, ikaw ou ka, siya, kami, tayo, kayo, sila. Série ng (posse e agente): ko, mo, niya, namin, natin, ninyo, nila. Série sa (para, de): akin, iyo, kaniya, amin, atin, inyo, kanila.","","","","","","",""
"fil3.g1.ex0","A1","Pronomes e respeito","exemplo","Kakain tayo.","","Vamos comer (você também).","Dois nós","","","","","",""
"fil3.g1.ex1","A1","Pronomes e respeito","exemplo","Kakain kami.","","Nós vamos comer (você não).","Dois nós","","","","","",""
"fil3.g1","A1","Pronomes e respeito","explicação","Dois nós","","kami exclui quem ouve; tayo inclui. A diferença é obrigatória.","","","","","","",""
"fil3.g2.ex0","A1","Pronomes e respeito","exemplo","Kumusta po kayo?","","Como vai o senhor?","po e opo","","","","","",""
"fil3.g2.ex1","A1","Pronomes e respeito","exemplo","Opo.","","Sim, senhor.","po e opo","","","","","",""
"fil3.g2","A1","Pronomes e respeito","explicação","po e opo","","po marca respeito a mais velhos, clientes e desconhecidos; opo é o sim respeitoso. Para um só interlocutor respeitado, usa-se o plural kayo.","","","","","","",""
"fil3.g3.ex0","A1","Pronomes e respeito","exemplo","Ito ang aklat ko.","","Este é o meu livro.","Demonstrativos","","","","","",""
"fil3.g3","A1","Pronomes e respeito","explicação","Demonstrativos","","ito: perto de quem fala. iyan: perto de quem ouve. iyon: longe dos dois. Lugares: dito, diyan, doon.","","","","","","",""
"fil4.q0","A1","Verbos em -um-","completar","kumain","","Comi (raiz kain):","erradas: kumakain | kakain | kainin","","","","","",""
"fil4.q1","A1","Verbos em -um-","completar","kumakain","","Estou comendo:","erradas: kumain | kakain | kain","","","","","",""
"fil4.q2","A1","Verbos em -um-","completar","bibili","","Vou comprar (raiz bili):","erradas: bumili | bumibili | bilhin","","","","","",""
"fil4.q3","A1","Verbos em -um-","completar","umalis","","Saí (raiz alis):","erradas: aalis | umaalis | alisin","","","","","",""
"fil4.q4","A1","Verbos em -um-","completar","Aalis siya","","Ele vai sair:","erradas: Umalis siya | Umaalis siya | Alis siya","","","","","",""
"fil4.q5","A1","Verbos em -um-","completar","si","","Maria comprou um livro: Bumili （　） Maria ng aklat.","erradas: ni | kay | ang · nota: O agente em foco leva si.","","","","","",""
"fil4.q6","A1","Verbos em -um-","montar a frase","Kumakain ako ng kanin","","Estou comendo arroz.","há outra ordem aceitável?","","","","","",""
"fil4.q7","A1","Verbos em -um-","montar a frase","Bibili si Maria ng isda","","Maria vai comprar peixe.","há outra ordem aceitável? · já aceitas também: Bibili ng isda si Maria","","","","","",""
"fil4.g0.ex0","A1","Verbos em -um-","exemplo","Kumain ako.","","Comi.","Aspecto, não tempo","","","","","",""
"fil4.g0.ex1","A1","Verbos em -um-","exemplo","Kumakain ako.","","Estou comendo.","Aspecto, não tempo","","","","","",""
"fil4.g0.ex2","A1","Verbos em -um-","exemplo","Kakain ako.","","Vou comer.","Aspecto, não tempo","","","","","",""
"fil4.g0","A1","Verbos em -um-","explicação","Aspecto, não tempo","","O verbo tagalo marca se a ação está concluída, em curso ou ainda por começar. O momento vem do contexto ou de palavras como kahapon e bukas.","","","","","","",""
"fil4.g1.ex0","A1","Verbos em -um-","exemplo","bili: bumili, bumibili, bibili","","comprar: comprou, está comprando, vai comprar","Como se forma","","","","","",""
"fil4.g1","A1","Verbos em -um-","explicação","Como se forma","","O infixo -um- entra depois da primeira consoante da raiz: kain, kumain. Em curso: -um- mais a primeira sílaba repetida: kumakain. Por começar: só a repetição: kakain. Em raiz que começa por vogal, um- vai à frente: alis, umalis, umaalis, aalis.","","","","","","",""
"fil4.g2.ex0","A1","Verbos em -um-","exemplo","Bumili si Maria ng aklat.","","Maria comprou um livro.","Quem faz leva ang","","","","","",""
"fil4.g2","A1","Verbos em -um-","explicação","Quem faz leva ang","","Nos verbos em -um-, o foco está em quem age: o agente leva ang ou si, e o objeto leva ng.","","","","","","",""
"fil5.q0","A2","A2","completar","nag-aral","","Estudei (mag-aral):","erradas: mag-aaral | nag-aaral | aralin","","","","","",""
"fil5.q1","A2","A2","completar","nagluluto","","Estou cozinhando (magluto):","erradas: nagluto | magluluto | lutuin","","","","","",""
"fil5.q2","A2","A2","completar","Kinain","","Comi a manga: （　） ko ang mangga.","erradas: Kumain | Kakain | Kumakain · nota: ko com ang no objeto pede foco no objeto.","","","","","",""
"fil5.q3","A2","A2","completar","Gusto","","Quero café: （　） ko ng kape.","erradas: Ayaw | Wala | Hindi","","","","","",""
"fil5.q4","A2","A2","completar","Mayroon","","Tenho um carro: （　） akong kotse.","erradas: May | Hindi | Gusto · nota: Antes do pronome usa-se mayroon; may vem direto antes do substantivo.","","","","","",""
"fil5.q5","A2","A2","completar","alas dos","","São duas horas (no relógio):","erradas: dalawang oras | ikalawa | dos pesos","","","","","",""
"fil5.q6","A2","A2","montar a frase","Kinain ko ang mangga","","Eu comi a manga.","há outra ordem aceitável?","","","","","",""
"fil5.q7","A2","A2","montar a frase","Nag-aaral ako ng Tagalog","","Estou estudando tagalo.","há outra ordem aceitável?","","","","","",""
"fil5.g0.ex0","A2","A2","exemplo","mag-aral: nag-aral, nag-aaral, mag-aaral","","estudar: estudou, está estudando, vai estudar","Verbos em mag-","","","","","",""
"fil5.g0","A2","A2","explicação","Verbos em mag-","","Concluído: nag-. Em curso: nag- mais repetição. Por começar: mag- mais repetição.","","","","","","",""
"fil5.g1.ex0","A2","A2","exemplo","Kinain ko ang mangga.","","Comi a manga.","Foco no objeto: -in","","","","","",""
"fil5.g1.ex1","A2","A2","exemplo","Kakainin ko ang mangga.","","Vou comer a manga.","Foco no objeto: -in","","","","","",""
"fil5.g1","A2","A2","explicação","Foco no objeto: -in","","Quando o objeto é específico, ele vira o tópico e leva ang; o agente passa para a série ng. Concluído: infixo -in-. Em curso: -in- mais repetição. Por começar: repetição mais -in.","","","","","","",""
"fil5.g2.ex0","A2","A2","exemplo","Ibinigay ko ang aklat.","","Dei o livro.","i- e -an","","","","","",""
"fil5.g2.ex1","A2","A2","exemplo","Binigyan ko siya ng aklat.","","Dei um livro a ele.","i- e -an","","","","","",""
"fil5.g2","A2","A2","explicação","i- e -an","","i- põe em foco a coisa transferida; -an põe em foco o lugar ou quem recebe.","","","","","","",""
"fil5.g3.ex0","A2","A2","exemplo","Gusto ko ng kape.","","Quero café.","Querer, precisar, ter","","","","","",""
"fil5.g3.ex1","A2","A2","exemplo","Mayroon akong kotse.","","Tenho um carro.","Querer, precisar, ter","","","","","",""
"fil5.g3","A2","A2","explicação","Querer, precisar, ter","","gusto (querer), ayaw (não querer) e kailangan (precisar) pedem o agente na série ng. Em mayroon e wala, o pronome que vem logo depois recebe a ligadura -ng antes do substantivo: mayroon akong kotse, wala akong pera.","","","","","","",""
"fil5.g4.ex0","A2","A2","exemplo","alas dos","","duas horas (no relógio)","Dois sistemas de números","","","","","",""
"fil5.g4.ex1","A2","A2","exemplo","dalawang oras","","duas horas (de duração)","Dois sistemas de números","","","","","",""
"fil5.g4","A2","A2","explicação","Dois sistemas de números","","Os números nativos (isa, dalawa, tatlo) contam coisas. Os de origem espanhola (uno, dos, tres) dizem horas, datas e, muitas vezes, preços.","","","","","","",""
"fil5b.q0","A2","A2: perguntar, localizar e pedir","completar","Saan","","Onde você mora? （　） ka nakatira?","erradas: Sino | Kailan | Ilan","","","","","",""
"fil5b.q1","A2","A2: perguntar, localizar e pedir","completar","Kailan","","Quando é o seu aniversário? （　） ang kaarawan mo?","erradas: Sino | Paano | Ilan","","","","","",""
"fil5b.q2","A2","A2: perguntar, localizar e pedir","completar","Nasa","","Estou em casa: （　） bahay ako.","erradas: Wala | May | Ang","","","","","",""
"fil5b.q3","A2","A2: perguntar, localizar e pedir","completar","Wala","","Ele não está no escritório: （　） siya sa opisina.","erradas: Nasa | Huwag | May","","","","","",""
"fil5b.q4","A2","A2: perguntar, localizar e pedir","completar","Paki","","Passe o sal, por favor: （　）abot ng asin.","erradas: Mag | Nag | Ipa","","","","","",""
"fil5b.q5","A2","A2: perguntar, localizar e pedir","completar","Puwede","","Posso entrar? （　） ba akong pumasok?","erradas: Bawal | Kailan | Saan","","","","","",""
"fil5b.q6","A2","A2: perguntar, localizar e pedir","completar","araw-araw","","Faço exercício todo dia: Nag-eehersisyo ako （　）.","erradas: minsan | kahapon | bukas","","","","","",""
"fil5b.q7","A2","A2: perguntar, localizar e pedir","montar a frase","Saan ka nakatira","","Onde você mora?","há outra ordem aceitável?","","","","","",""
"fil5b.q8","A2","A2: perguntar, localizar e pedir","montar a frase","Nasa bahay ako","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"fil5b.g0.ex0","A2","A2: perguntar, localizar e pedir","exemplo","Saan ka nakatira?","","Onde você mora?","Interrogativos","","","","","",""
"fil5b.g0.ex1","A2","A2: perguntar, localizar e pedir","exemplo","Kailan ang kaarawan mo?","","Quando é o seu aniversário?","Interrogativos","","","","","",""
"fil5b.g0","A2","A2: perguntar, localizar e pedir","explicação","Interrogativos","","sino (quem), ano (o quê), saan (onde), nasaan (onde está), kailan (quando), bakit (por quê), paano (como), ilan (quantos).","","","","","","",""
"fil5b.g1.ex0","A2","A2: perguntar, localizar e pedir","exemplo","Nasa bahay ako.","","Estou em casa.","nasa e wala sa","","","","","",""
"fil5b.g1.ex1","A2","A2: perguntar, localizar e pedir","exemplo","Wala siya sa opisina.","","Ele não está no escritório.","nasa e wala sa","","","","","",""
"fil5b.g1","A2","A2: perguntar, localizar e pedir","explicação","nasa e wala sa","","nasa indica onde algo está; wala … sa indica que não está.","","","","","","",""
"fil5b.g2.ex0","A2","A2: perguntar, localizar e pedir","exemplo","Pakiabot ng asin.","","Passe o sal, por favor.","Pedidos com paki-","","","","","",""
"fil5b.g2.ex1","A2","A2: perguntar, localizar e pedir","exemplo","Pakisara nga ang pinto.","","Feche a porta, por favor.","Pedidos com paki-","","","","","",""
"fil5b.g2","A2","A2: perguntar, localizar e pedir","explicação","Pedidos com paki-","","paki- antes da raiz faz o pedido educado; nga suaviza.","","","","","","",""
"fil5b.g3.ex0","A2","A2: perguntar, localizar e pedir","exemplo","Dapat kang magpahinga.","","Você deve descansar.","dapat, puwede e bawal","","","","","",""
"fil5b.g3.ex1","A2","A2: perguntar, localizar e pedir","exemplo","Puwede ba akong pumasok?","","Posso entrar?","dapat, puwede e bawal","","","","","",""
"fil5b.g3","A2","A2: perguntar, localizar e pedir","explicação","dapat, puwede e bawal","","dapat: dever. puwede: poder. bawal: proibido.","","","","","","",""
"fil5b.g4.ex0","A2","A2: perguntar, localizar e pedir","exemplo","Nag-eehersisyo ako araw-araw.","","Faço exercício todo dia.","Frequência","","","","","",""
"fil5b.g4.ex1","A2","A2: perguntar, localizar e pedir","exemplo","Tuwing Linggo, nagsisimba sila.","","Todo domingo, eles vão à igreja.","Frequência","","","","","",""
"fil5b.g4","A2","A2: perguntar, localizar e pedir","explicação","Frequência","","araw-araw (todo dia), palagi (sempre), minsan (às vezes), tuwing (toda vez que, todo).","","","","","","",""
"fil6.q0","B1","B1","completar","daw","","Dizem que vai chover: Uulan （　）.","erradas: pala | nga | lang","","","","","",""
"fil6.q1","B1","B1","completar","pala","","Ah, então você está aqui! Nandito ka （　）!","erradas: daw | lang | pa","","","","","",""
"fil6.q2","B1","B1","completar","Mas","","Ele é mais alto que eu: （　） matangkad siya kaysa sa akin.","erradas: Pinaka | Kasing | Napaka","","","","","",""
"fil6.q3","B1","B1","completar","pinakamaganda","","A mais bonita:","erradas: mas maganda | kasingganda | napakaganda","","","","","",""
"fil6.q4","B1","B1","completar","Nakalimutan ko","","Esqueci, sem querer:","erradas: Kinalimutan ko | Kalimutan ko | Kakalimutan ko · nota: Kinalimutan é esquecer de propósito.","","","","","",""
"fil6.q5","B1","B1","completar","lang","","Só um: isa （　）","erradas: din | daw | pa","","","","","",""
"fil6.q6","B1","B1","completar","pa","","Ainda não comi: Hindi （　） ako kumakain.","erradas: na | nga | daw","","","","","",""
"fil6.q7","B1","B1","montar a frase","Mayaman daw siya","","Dizem que ele é rico.","há outra ordem aceitável?","","","","","",""
"fil6.q8","B1","B1","montar a frase","Mas matangkad siya kaysa sa akin","","Ela é mais alta que eu.","há outra ordem aceitável?","","","","","",""
"fil6.g0.ex0","B1","B1","exemplo","Natulog ako.","","Dormi.","ma-, maka- e naka-","","","","","",""
"fil6.g0.ex1","B1","B1","exemplo","Nakalimutan ko.","","Esqueci (sem querer).","ma-, maka- e naka-","","","","","",""
"fil6.g0.ex2","B1","B1","exemplo","Nakakita ako ng ibon.","","Consegui ver um pássaro.","ma-, maka- e naka-","","","","","",""
"fil6.g0","B1","B1","explicação","ma-, maka- e naka-","","ma-, maka- e naka-: ma- forma verbos de estado ou de ação involuntária (mawala, masira) e também verbos de ação como matulog; maka-/naka- indicam capacidade, oportunidade ou ação acidental (nakakita, nakalimutan).","","","","","","",""
"fil6.g1.ex0","B1","B1","exemplo","Magpapagupit ako.","","Vou cortar o cabelo (mandar cortar).","Causativo","","","","","",""
"fil6.g1","B1","B1","explicação","Causativo","","magpa- e ipa- indicam mandar ou deixar fazer.","","","","","","",""
"fil6.g2.ex0","B1","B1","exemplo","Uulan daw.","","Dizem que vai chover.","Partículas de atitude","","","","","",""
"fil6.g2.ex1","B1","B1","exemplo","Hindi pa ako kumakain.","","Ainda não comi.","Partículas de atitude","","","","","",""
"fil6.g2","B1","B1","explicação","Partículas de atitude","","Vêm depois da primeira palavra do predicado, em ordem fixa; em frases com ay, contam a partir do predicado, não do começo da frase. daw e din viram raw e rin depois de vogal.","","","","","","",""
"fil6.g3.ex0","B1","B1","exemplo","Mas matangkad siya kaysa sa akin.","","Ele é mais alto que eu.","Comparação","","","","","",""
"fil6.g3.ex1","B1","B1","exemplo","pinakamaganda","","a mais bonita","Comparação","","","","","",""
"fil6.g3","B1","B1","explicação","Comparação","","mas … kaysa sa: mais que. pinaka-: o mais. kasing-: tão quanto.","","","","","","",""
"fil6.g4.ex0","B1","B1","exemplo","Hindi ako pumunta dahil umulan.","","Não fui porque choveu.","Conectores","","","","","",""
"fil6.g4","B1","B1","explicação","Conectores","","dahil (porque), kaya (por isso), pero e ngunit (mas), kung (se), kapag (quando, sempre que), habang (enquanto).","","","","","","",""
"fil6b.q0","B1","B1: narrar e opinar","completar","Bago","","Antes de comer, lavei as mãos: （　） ako kumain, naghugas ako ng kamay.","erradas: Noong | Kapag | Saka","","","","","",""
"fil6b.q1","B1","B1: narrar e opinar","completar","Noong","","Quando eu era criança, gostava de nadar: （　） bata ako, mahilig akong lumangoy.","erradas: Kapag | Kung | Bago","","","","","",""
"fil6b.q2","B1","B1: narrar e opinar","completar","tingin","","Na minha opinião, você está certo: Sa （　） ko, tama ka.","erradas: gusto | bahay | araw","","","","","",""
"fil6b.q3","B1","B1: narrar e opinar","completar","Nag-usap","","Eles conversaram (ação concluída): （　） sila.","erradas: Nag-uusap | Mag-uusap | Usapan","","","","","",""
"fil6b.q4","B1","B1: narrar e opinar","completar","Nakipagkita","","Encontrei-me com meu amigo: （　） ako sa kaibigan ko.","erradas: Kumita | Tumingin | Nag-usap","","","","","",""
"fil6b.q5","B1","B1: narrar e opinar","completar","Naiintindihan","","Você me entende? （　） mo ba ako?","erradas: Nakalimutan | Narinig | Nakita","","","","","",""
"fil6b.q6","B1","B1: narrar e opinar","completar","Kapag","","Quando chove, não saio: （　） umuulan, hindi ako lumalabas.","erradas: Noong | Bago | Kaya","","","","","",""
"fil6b.q7","B1","B1: narrar e opinar","montar a frase","Sa tingin ko tama ka","","Na minha opinião, você está certo.","há outra ordem aceitável?","","","","","",""
"fil6b.q8","B1","B1: narrar e opinar","montar a frase","Naiintindihan mo ba ako","","Você me entende?","há outra ordem aceitável?","","","","","",""
"fil6b.g0.ex0","B1","B1: narrar e opinar","exemplo","Bago ako kumain, naghugas ako ng kamay.","","Antes de comer, lavei as mãos.","Sequência no tempo","","","","","",""
"fil6b.g0.ex1","B1","B1: narrar e opinar","exemplo","Noong bata ako, mahilig akong lumangoy.","","Quando eu era criança, gostava de nadar.","Sequência no tempo","","","","","",""
"fil6b.g0","B1","B1: narrar e opinar","explicação","Sequência no tempo","","bago (antes de), pagkatapos (depois de), noong (quando, no passado), saka (e então).","","","","","","",""
"fil6b.g1.ex0","B1","B1: narrar e opinar","exemplo","Sa tingin ko, tama ka.","","Na minha opinião, você está certo.","Dar opinião","","","","","",""
"fil6b.g1","B1","B1: narrar e opinar","explicação","Dar opinião","","sa tingin ko, sa palagay ko: na minha opinião. para sa akin: para mim.","","","","","","",""
"fil6b.g2.ex0","B1","B1: narrar e opinar","exemplo","Nag-usap sila.","","Eles conversaram.","Ações em conjunto","","","","","",""
"fil6b.g2.ex1","B1","B1: narrar e opinar","exemplo","Nakipagkita ako sa kaibigan ko.","","Encontrei-me com meu amigo.","Ações em conjunto","","","","","",""
"fil6b.g2","B1","B1: narrar e opinar","explicação","Ações em conjunto","","mag-…-an indica ação recíproca (e mag- com certas raízes, como em nag-usap); makipag- indica fazer algo com alguém.","","","","","","",""
"fil6b.g3.ex0","B1","B1: narrar e opinar","exemplo","Naiintindihan mo ba ako?","","Você me entende?","Entender e sentir","","","","","",""
"fil6b.g3","B1","B1: narrar e opinar","explicação","Entender e sentir","","Verbos em ma-…-an para percepção: maintindihan (entender), maramdaman (sentir).","","","","","","",""
"fil6b.g4.ex0","B1","B1: narrar e opinar","exemplo","Kapag umuulan, hindi ako lumalabas.","","Quando chove, não saio.","kapag e noong","","","","","",""
"fil6b.g4","B1","B1: narrar e opinar","explicação","kapag e noong","","kapag: sempre que, quando (hábito ou futuro). noong: quando (passado).","","","","","","",""
"fil7.q0","B2","B2","completar","na","","O livro que comprei: ang aklat （　） binili ko","erradas: ng | ang | sa · nota: Depois de consoante, a ligadura é na.","","","","","",""
"fil7.q1","B2","B2","completar","ang lalaking kumakain","","O homem que está comendo:","erradas: ang lalaki sa kumakain | ang lalaki ay ng kumakain | ang lalaki ni kumakain","","","","","",""
"fil7.q2","B2","B2","completar","Kakakain","","Acabei de comer: （　） ko lang.","erradas: Kumain | Kakain | Kumakain","","","","","",""
"fil7.q3","B2","B2","completar","napakaganda","","Muito bonita:","erradas: pinakamaganda | kasingganda | mas maganda","","","","","",""
"fil7.q4","B2","B2","completar","Kahit","","Mesmo que chova, eu vou: （　） umulan, pupunta ako.","erradas: Dahil | Kaya | Sana","","","","","",""
"fil7.q5","B2","B2","completar","Sana","","Tomara que você venha: （　） dumating ka.","erradas: Baka | Kahit | Daw","","","","","",""
"fil7.q6","B2","B2","completar","Baka","","Talvez chova: （　） umulan.","erradas: Sana | Kasi | Pala","","","","","",""
"fil7.q7","B2","B2","montar a frase","Kararating ko lang","","Acabei de chegar.","há outra ordem aceitável?","","","","","",""
"fil7.q8","B2","B2","montar a frase","Kahit umulan pupunta ako","","Mesmo que chova, eu vou.","há outra ordem aceitável? · já aceitas também: pupunta ako Kahit umulan","","","","","",""
"fil7.g0.ex0","B2","B2","exemplo","ang aklat na binili ko","","o livro que comprei","Orações relativas com ligadura","","","","","",""
"fil7.g0.ex1","B2","B2","exemplo","ang lalaking kumakain","","o homem que está comendo","Orações relativas com ligadura","","","","","",""
"fil7.g0","B2","B2","explicação","Orações relativas com ligadura","","A mesma ligadura do adjetivo une o substantivo à oração que o descreve.","","","","","","",""
"fil7.g1.ex0","B2","B2","exemplo","Kakakain ko lang.","","Acabei de comer.","Acabar de","","","","","",""
"fil7.g1.ex1","B2","B2","exemplo","Kararating ko lang.","","Acabei de chegar.","Acabar de","","","","","",""
"fil7.g1","B2","B2","explicação","Acabar de","","ka- mais a primeira sílaba repetida indica ação recém-concluída; o agente vai para a série ng e costuma vir lang.","","","","","","",""
"fil7.g2.ex0","B2","B2","exemplo","Napakaganda ng dagat.","","O mar é muito bonito.","Intensidade","","","","","",""
"fil7.g2.ex1","B2","B2","exemplo","Ang ganda-ganda!","","Que lindo!","Intensidade","","","","","",""
"fil7.g2","B2","B2","explicação","Intensidade","","napaka- mais a raiz: muito. A raiz repetida depois de ang exprime admiração.","","","","","","",""
"fil7.g3.ex0","B2","B2","exemplo","Kahit umulan, pupunta ako.","","Mesmo que chova, eu vou.","Condição, concessão, desejo","","","","","",""
"fil7.g3.ex1","B2","B2","exemplo","Sana dumating ka.","","Tomara que você venha.","Condição, concessão, desejo","","","","","",""
"fil7.g3","B2","B2","explicação","Condição, concessão, desejo","","kung (se), kahit (mesmo que), bagaman (embora, formal), sana (tomara), baka (talvez).","","","","","","",""
"fil7.g4.ex0","B2","B2","exemplo","pag-aaral","","o estudo","Nomes de ação","","","","","",""
"fil7.g4.ex1","B2","B2","exemplo","Pagkakain niya, umalis siya.","","Depois de comer, ele saiu.","Nomes de ação","","","","","",""
"fil7.g4","B2","B2","explicação","Nomes de ação","","pag- mais a raiz forma o nome da ação; pagka- indica logo depois de.","","","","","","",""
"fil7b.q0","B2","B2: relato e contraste","completar","Ayon","","Segundo o noticiário, o preço vai subir: （　） sa balita, tataas ang presyo.","erradas: Sabi | Imbes | Pati","","","","","",""
"fil7b.q1","B2","B2: relato e contraste","completar","Sabi","","A Ana disse que chega amanhã: （　） ni Ana, darating siya bukas.","erradas: Ayon | Dahil | Pati","","","","","",""
"fil7b.q2","B2","B2: relato e contraste","completar","Dahil","","Por causa do trânsito, me atrasei: （　） sa trapik, nahuli ako.","erradas: Sabi | Imbes | Pati","","","","","",""
"fil7b.q3","B2","B2: relato e contraste","completar","Imbes","","Em vez de reclamar, ele ajudou: （　） na magreklamo, tumulong siya.","erradas: Dahil | Ayon | Sabi","","","","","",""
"fil7b.q4","B2","B2: relato e contraste","completar","na lang","","Deixa que eu cozinho: Ako （　） ang magluluto.","erradas: pa lang | daw | kasi","","","","","",""
"fil7b.q5","B2","B2: relato e contraste","completar","pa lang","","Ainda são só seis horas: Alas-sais （　）.","erradas: na lang | mismo | pati","","","","","",""
"fil7b.q6","B2","B2: relato e contraste","completar","mismo","","Foi você mesmo quem disse: Ikaw （　） ang nagsabi.","erradas: pati | sana | baka","","","","","",""
"fil7b.q7","B2","B2: relato e contraste","montar a frase","Dahil sa trapik nahuli ako","","Por causa do trânsito, me atrasei.","há outra ordem aceitável? · já aceitas também: nahuli ako Dahil sa trapik","","","","","",""
"fil7b.q8","B2","B2: relato e contraste","montar a frase","Ikaw mismo ang nagsabi","","Foi você mesmo quem disse.","há outra ordem aceitável?","","","","","",""
"fil7b.g0.ex0","B2","B2: relato e contraste","exemplo","Sabi ni Ana, darating siya bukas.","","A Ana disse que chega amanhã.","Relatar o que alguém disse","","","","","",""
"fil7b.g0.ex1","B2","B2: relato e contraste","exemplo","Ayon sa balita, tataas ang presyo.","","Segundo o noticiário, o preço vai subir.","Relatar o que alguém disse","","","","","",""
"fil7b.g0","B2","B2: relato e contraste","explicação","Relatar o que alguém disse","","sabi ni + pessoa: fulano disse. ayon sa ou ayon kay: segundo.","","","","","","",""
"fil7b.g1.ex0","B2","B2: relato e contraste","exemplo","Ako na lang ang magluluto.","","Deixa que eu cozinho.","na lang e pa lang","","","","","",""
```
