# Auditoria do conteúdo de marati do Kanmon

Você vai auditar o material de uma ferramenta de ensino de marati para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 178 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 178.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"mr1.q0","A1","Cumprimentos e असणे","completar","आहे","","Eu sou estudante: मी विद्यार्थी （　）.","erradas: आहेस | आहात | आहेत","","","","","",""
"mr1.q1","A1","Cumprimentos e असणे","completar","आहात","","O senhor é médico: तुम्ही डॉक्टर （　）.","erradas: आहे | आहेस | आहोत","","","","","",""
"mr1.q2","A1","Cumprimentos e असणे","completar","माझे","","Meu nome é Ana: （　） नाव अना आहे.","erradas: मी | मला | माझा","","","","","",""
"mr1.q3","A1","Cumprimentos e असणे","completar","आहोत","","Nós somos: आम्ही （　）.","erradas: आहात | आहे | आहेत","","","","","",""
"mr1.q4","A1","Cumprimentos e असणे","completar","ती","","Aquela menina: （　） मुलगी","erradas: तो | ते | त्या","","","","","",""
"mr1.q5","A1","Cumprimentos e असणे","completar","três gêneros","","O marati tem","erradas: dois gêneros | nenhum gênero | quatro gêneros","","","","","",""
"mr1.q6","A1","Cumprimentos e असणे","montar a frase","मी विद्यार्थी आहे","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"mr1.q7","A1","Cumprimentos e असणे","montar a frase","माझे नाव अना आहे","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"mr1.g0.ex0","A1","Cumprimentos e असणे","exemplo","नमस्कार! तुम्ही कसे आहात?","Namaskar! Tumhi kase ahat?","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"mr1.g0.ex1","A1","Cumprimentos e असणे","exemplo","माझे नाव अना आहे.","Majhe nav Ana ahe.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"mr1.g0","A1","Cumprimentos e असणे","explicação","Cumprimentos e apresentação","","नमस्कार vale para chegar e para sair.","","","","","","",""
"mr1.g1.ex0","A1","Cumprimentos e असणे","exemplo","मी विद्यार्थी आहे.","Mi vidyarthi ahe.","Sou estudante.","Verbo असणे","","","","","",""
"mr1.g1.ex1","A1","Cumprimentos e असणे","exemplo","तुम्ही डॉक्टर आहात.","Tumhi doktar ahat.","O senhor é médico.","Verbo असणे","","","","","",""
"mr1.g1","A1","Cumprimentos e असणे","explicação","Verbo असणे","","मी आहे, तू आहेस, तो आहे, आम्ही आहोत, तुम्ही आहात, ते आहेत. O verbo fica no fim.","","","","","","",""
"mr1.g2.ex0","A1","Cumprimentos e असणे","exemplo","तो मुलगा, ती मुलगी, ते मूल","to mulga, ti mulgi, te mul","aquele menino, aquela menina, aquela criança","Três gêneros","","","","","",""
"mr1.g2","A1","Cumprimentos e असणे","explicação","Três gêneros","","Masculino, feminino e neutro, com um pronome para cada: तो, ती, ते.","","","","","","",""
"mr2.q0","A1","Lugar e posse","completar","घरात","","Em casa: （　）","erradas: घरावर | घरचा | घरला","","","","","",""
"mr2.q1","A1","Lugar e posse","completar","टेबलावर","","Sobre a mesa: （　）","erradas: टेबलात | टेबलचा | टेबलला","","","","","",""
"mr2.q2","A1","Lugar e posse","completar","रामाचा","","O irmão de Ram (भाऊ é masculino): （　） भाऊ","erradas: रामाची | रामाचे | रामला","","","","","",""
"mr2.q3","A1","Lugar e posse","completar","रामाची","","A irmã de Ram: （　） बहीण","erradas: रामाचा | रामाचे | रामला","","","","","",""
"mr2.q4","A1","Lugar e posse","completar","रामाचे","","A casa de Ram (घर é neutro): （　） घर","erradas: रामाचा | रामाची | रामला","","","","","",""
"mr2.q5","A1","Lugar e posse","completar","मुली","","Meninas:","erradas: मुलगी | मुलगे | मुलगा","","","","","",""
"mr2.q6","A1","Lugar e posse","montar a frase","पुस्तक टेबलावर आहे","","O livro está sobre a mesa.","há outra ordem aceitável?","","","","","",""
"mr2.q7","A1","Lugar e posse","montar a frase","मी घरात आहे","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"mr2.g0.ex0","A1","Lugar e posse","exemplo","पुस्तक टेबलावर आहे.","Pustak tebalavar ahe.","O livro está sobre a mesa.","Posposições presas","","","","","",""
"mr2.g0.ex1","A1","Lugar e posse","exemplo","मी घरात आहे.","Mi gharat ahe.","Estou em casa.","Posposições presas","","","","","",""
"mr2.g0","A1","Lugar e posse","explicação","Posposições presas","","A posposição se escreve junto da palavra: -त (em), -वर (sobre), -ला (a, para). Antes dela, a palavra pode mudar de forma: घर, घरात; टेबल, टेबलावर.","","","","","","",""
"mr2.g1.ex0","A1","Lugar e posse","exemplo","रामाचा भाऊ","Ramacha bhau","o irmão de Ram","Posse com चा, ची, चे","","","","","",""
"mr2.g1.ex1","A1","Lugar e posse","exemplo","रामाची बहीण","Ramachi bahin","a irmã de Ram","Posse com चा, ची, चे","","","","","",""
"mr2.g1.ex2","A1","Lugar e posse","exemplo","रामाचे घर","Ramache ghar","a casa de Ram","Posse com चा, ची, चे","","","","","",""
"mr2.g1","A1","Lugar e posse","explicação","Posse com चा, ची, चे","","Concorda com a coisa possuída: चा (masculino), ची (feminino), चे (neutro). Se o possuído está no plural, a forma muda conforme o gênero (चे no masculino, ची no neutro, च्या no feminino); se leva posposição, usa-se च्या (por exemplo, रामाच्या घरात).","","","","","","",""
"mr2.g2.ex0","A1","Lugar e posse","exemplo","दोन मुली","don muli","duas meninas","Plural","","","","","",""
"mr2.g2","A1","Lugar e posse","explicação","Plural","","मुलगा, मुलगे (meninos); मुलगी, मुली (meninas).","","","","","","",""
"mr3.q0","A1","Presente e perguntas","completar","बोलतो","","Falo marati (homem): मी मराठी （　）.","erradas: बोलते | बोलता | बोलतात","","","","","",""
"mr3.q1","A1","Presente e perguntas","completar","बोलते","","Falo marati (mulher): मी मराठी （　）.","erradas: बोलतो | बोलता | बोलतात","","","","","",""
"mr3.q2","A1","Presente e perguntas","completar","कुठे","","Onde o senhor mora? तुम्ही （　） राहता?","erradas: केव्हा | कोण | काय","","","","","",""
"mr3.q3","A1","Presente e perguntas","completar","नाही","","Não entendo: मला समजत （　）.","erradas: नको | नाहीत | नये","","","","","",""
"mr3.q4","A1","Presente e perguntas","completar","मला","","Gosto de chá: （　） चहा आवडतो.","erradas: मी | माझा | माझे","","","","","",""
"mr3.q5","A1","Presente e perguntas","completar","कोण","","Quem?","erradas: काय | कुठे | केव्हा","","","","","",""
"mr3.q6","A1","Presente e perguntas","montar a frase","मी मराठी बोलतो","","Falo marati.","há outra ordem aceitável?","","","","","",""
"mr3.q7","A1","Presente e perguntas","montar a frase","तुम्ही कुठे राहता","","Onde o senhor mora?","há outra ordem aceitável?","","","","","",""
"mr3.g0.ex0","A1","Presente e perguntas","exemplo","मी मराठी बोलतो.","Mi Marathi bolto.","Falo marati (homem).","Presente","","","","","",""
"mr3.g0.ex1","A1","Presente e perguntas","exemplo","मी मराठी बोलते.","Mi Marathi bolte.","Falo marati (mulher).","Presente","","","","","",""
"mr3.g0","A1","Presente e perguntas","explicação","Presente","","मी बोलतो (homem), मी बोलते (mulher); तुम्ही बोलता.","","","","","","",""
"mr3.g1.ex0","A1","Presente e perguntas","exemplo","तुम्ही कुठे राहता?","Tumhi kuthe rahta?","Onde o senhor mora?","Perguntas e negação","","","","","",""
"mr3.g1.ex1","A1","Presente e perguntas","exemplo","मला समजत नाही.","Mala samjat nahi.","Não entendo.","Perguntas e negação","","","","","",""
"mr3.g1","A1","Presente e perguntas","explicação","Perguntas e negação","","कोण (quem), काय (o quê), कुठे (onde), केव्हा (quando), का (por quê). Na negação, o verbo fica em -त e vem नाही (ex.: मी जात नाही); com आहे, a negação é só नाही (मी विद्यार्थी नाही).","","","","","","",""
"mr3.g2.ex0","A1","Presente e perguntas","exemplo","मला चहा आवडतो.","Mala chaha avadto.","Gosto de chá.","Gostar","","","","","",""
"mr3.g2","A1","Presente e perguntas","explicação","Gostar","","Quem gosta vai na forma मला; o verbo concorda com a coisa.","","","","","","",""
"mr4.q0","A2","A2: agora, passado e futuro","completar","आहे","","Estou lendo: मी वाचत （　）.","erradas: आहात | होते | जाईन","","","","","",""
"mr4.q1","A2","A2: agora, passado e futuro","completar","गेलो","","Fui (homem): मी （　）.","erradas: गेले | जाईन | जातो","","","","","",""
"mr4.q2","A2","A2: agora, passado e futuro","completar","गेले","","Fui (mulher): मी （　）.","erradas: गेलो | जाईन | जाते","","","","","",""
"mr4.q3","A2","A2: agora, passado e futuro","completar","वाचले","","Li o livro: मी पुस्तक （　）.","erradas: वाचतो | वाचीन | वाचत","","","","","",""
"mr4.q4","A2","A2: agora, passado e futuro","completar","जाईन","","Irei amanhã: मी उद्या （　）.","erradas: जाईल | गेलो | जातो","","","","","",""
"mr4.q5","A2","A2: agora, passado e futuro","completar","जाईल","","Ele irá: तो （　）.","erradas: जाईन | गेला | जातो","","","","","",""
"mr4.q6","A2","A2: agora, passado e futuro","montar a frase","मी उद्या जाईन","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: उद्या मी जाईन","","","","","",""
"mr4.q7","A2","A2: agora, passado e futuro","montar a frase","मी पुस्तक वाचले","","Li o livro.","há outra ordem aceitável?","","","","","",""
"mr4.g0.ex0","A2","A2: agora, passado e futuro","exemplo","मी वाचत आहे.","Mi vachat ahe.","Estou lendo.","Ação em curso","","","","","",""
"mr4.g0","A2","A2: agora, passado e futuro","explicação","Ação em curso","","Verbo em -त + आहे.","","","","","","",""
"mr4.g1.ex0","A2","A2: agora, passado e futuro","exemplo","मी पुस्तक वाचले.","Mi pustak vachle.","Li o livro.","Passado","","","","","",""
"mr4.g1","A2","A2: agora, passado e futuro","explicação","Passado","","Com verbo intransitivo, concorda com o sujeito: मी गेलो (homem), मी गेले (mulher). Com transitivo, o sujeito em 3ª pessoa leva ने (त्याने पुस्तक वाचले; com मी, तू, आम्ही, तुम्ही não se usa ने) e o verbo concorda com o objeto; se o objeto leva -ला, o verbo fica no neutro singular.","","","","","","",""
"mr4.g2.ex0","A2","A2: agora, passado e futuro","exemplo","मी उद्या जाईन.","Mi udya jain.","Irei amanhã.","Futuro","","","","","",""
"mr4.g2","A2","A2: agora, passado e futuro","explicação","Futuro","","मी जाईन, तो जाईल.","","","","","","",""
"mr5.q0","B1","B1: poder, dever e condição","completar","शकतो","","Posso vir (homem): मी येऊ （　）.","erradas: शकते | हवे | लागेल","","","","","",""
"mr5.q1","B1","B1: poder, dever e condição","completar","हवे","","Eu deveria ir: मला जायला （　）.","erradas: शकतो | आहे | गेले","","","","","",""
"mr5.q2","B1","B1: poder, dever e condição","completar","लागेल","","Terei de ir: मला जावे （　）.","erradas: शकतो | हवे | आहे","","","","","",""
"mr5.q3","B1","B1: poder, dever e condição","completar","जर","","Se chover, não virei: （　） पाऊस पडला, तर मी येणार नाही.","erradas: कारण | पण | आणि","","","","","",""
"mr5.q4","B1","B1: poder, dever e condição","completar","पण","","Mas:","erradas: कारण | जर | आणि","","","","","",""
"mr5.q5","B1","B1: poder, dever e condição","completar","कारण","","Porque:","erradas: पण | जर | तर","","","","","",""
"mr5.q6","B1","B1: poder, dever e condição","montar a frase","मी येऊ शकतो","","Posso vir.","há outra ordem aceitável?","","","","","",""
"mr5.q7","B1","B1: poder, dever e condição","montar a frase","मला जायला हवे","","Eu deveria ir.","há outra ordem aceitável?","","","","","",""
"mr5.g0.ex0","B1","B1: poder, dever e condição","exemplo","मी येऊ शकतो.","Mi yeu shakto.","Posso vir.","Poder","","","","","",""
"mr5.g0","B1","B1: poder, dever e condição","explicação","Poder","","Verbo em -ऊ + शकणे.","","","","","","",""
"mr5.g1.ex0","B1","B1: poder, dever e condição","exemplo","मला जायला हवे.","Mala jayla have.","Eu deveria ir.","Dever e precisar","","","","","",""
"mr5.g1.ex1","B1","B1: poder, dever e condição","exemplo","मला जावे लागेल.","Mala jave lagel.","Terei de ir.","Dever e precisar","","","","","",""
"mr5.g1","B1","B1: poder, dever e condição","explicação","Dever e precisar","","हवे: deveria, quero. लागणे: ser obrigado a.","","","","","","",""
"mr5.g2.ex0","B1","B1: poder, dever e condição","exemplo","जर पाऊस पडला, तर मी येणार नाही.","Jar paus padla, tar mi yenar nahi.","Se chover, não virei.","Condição e conectores","","","","","",""
"mr5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","जर (se) … तर (então). पण (mas), कारण (porque).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","नमस्कार! माझे नाव अना आहे. तुमचे नाव काय आहे?","Namaskar! Majhe nav Ana ahe. Tumche nav kay ahe?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","माझे नाव पेद्रो आहे.","Majhe nav Pedro ahe.","Meu nome é Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","तुम्ही कुठून आला आहात?","Tumhi kuthun ala ahat?","De onde o senhor veio?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","मी ब्राझीलहून आलो आहे. आणि तुम्ही?","Mi Brazilhun alo ahe. Ani tumhi?","Vim do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","मी पुण्याची आहे. तुम्ही मराठी बोलता का?","Mi Punyachi ahe. Tumhi Marathi bolta ka?","Sou de Pune. O senhor fala marati?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","हो, थोडी थोडी.","Ho, thodi thodi.","Sim, um pouco.","fala B","","","","","",""
"deck.deva.अ","A1","Devanágari","sinal","अ","a","vogal","","","","","","",""
"deck.deva.आ","A1","Devanágari","sinal","आ","aa","vogal","","","","","","",""
"deck.deva.इ","A1","Devanágari","sinal","इ","i","vogal","","","","","","",""
"deck.deva.ई","A1","Devanágari","sinal","ई","ii","vogal","","","","","","",""
"deck.deva.उ","A1","Devanágari","sinal","उ","u","vogal","","","","","","",""
"deck.deva.ऊ","A1","Devanágari","sinal","ऊ","uu","vogal","","","","","","",""
"deck.deva.ए","A1","Devanágari","sinal","ए","e","vogal","","","","","","",""
"deck.deva.ऐ","A1","Devanágari","sinal","ऐ","ai","vogal","","","","","","",""
"deck.deva.ओ","A1","Devanágari","sinal","ओ","o","vogal","","","","","","",""
"deck.deva.औ","A1","Devanágari","sinal","औ","au","vogal","","","","","","",""
"deck.deva.क","A1","Devanágari","sinal","क","ka","consoante","","","","","","",""
"deck.deva.ख","A1","Devanágari","sinal","ख","kha","aspirada","","","","","","",""
"deck.deva.ग","A1","Devanágari","sinal","ग","ga","consoante","","","","","","",""
"deck.deva.घ","A1","Devanágari","sinal","घ","gha","aspirada","","","","","","",""
"deck.deva.च","A1","Devanágari","sinal","च","cha","consoante","","","","","","",""
"deck.deva.छ","A1","Devanágari","sinal","छ","chha","aspirada","","","","","","",""
"deck.deva.ज","A1","Devanágari","sinal","ज","ja","consoante","","","","","","",""
"deck.deva.झ","A1","Devanágari","sinal","झ","jha","aspirada","","","","","","",""
"deck.deva.ट","A1","Devanágari","sinal","ट","ṭa","consoante retroflexa","","","","","","",""
"deck.deva.ठ","A1","Devanágari","sinal","ठ","ṭha","aspirada retroflexa","","","","","","",""
"deck.deva.ड","A1","Devanágari","sinal","ड","ḍa","consoante retroflexa","","","","","","",""
"deck.deva.ढ","A1","Devanágari","sinal","ढ","ḍha","aspirada retroflexa","","","","","","",""
"deck.deva.ण","A1","Devanágari","sinal","ण","ṇa","consoante retroflexa","","","","","","",""
"deck.deva.त","A1","Devanágari","sinal","त","ta","consoante","","","","","","",""
"deck.deva.थ","A1","Devanágari","sinal","थ","tha","aspirada","","","","","","",""
"deck.deva.द","A1","Devanágari","sinal","द","da","consoante","","","","","","",""
"deck.deva.ध","A1","Devanágari","sinal","ध","dha","aspirada","","","","","","",""
"deck.deva.न","A1","Devanágari","sinal","न","na","consoante","","","","","","",""
"deck.deva.प","A1","Devanágari","sinal","प","pa","consoante","","","","","","",""
"deck.deva.फ","A1","Devanágari","sinal","फ","pha","aspirada","","","","","","",""
"deck.deva.ब","A1","Devanágari","sinal","ब","ba","consoante","","","","","","",""
"deck.deva.भ","A1","Devanágari","sinal","भ","bha","aspirada","","","","","","",""
"deck.deva.म","A1","Devanágari","sinal","म","ma","consoante","","","","","","",""
"deck.deva.य","A1","Devanágari","sinal","य","ya","consoante","","","","","","",""
"deck.deva.र","A1","Devanágari","sinal","र","ra","consoante","","","","","","",""
"deck.deva.ल","A1","Devanágari","sinal","ल","la","consoante","","","","","","",""
"deck.deva.व","A1","Devanágari","sinal","व","va","consoante","","","","","","",""
"deck.deva.श","A1","Devanágari","sinal","श","sha","consoante","","","","","","",""
"deck.deva.स","A1","Devanágari","sinal","स","sa","consoante","","","","","","",""
"deck.deva.ह","A1","Devanágari","sinal","ह","ha","consoante","","","","","","",""
"deck.deva.ळ","A1","Devanágari","sinal","ळ","ḷa","consoante retroflexa: l com a língua para trás","","","","","","",""
"deck.voc.नमस्कार","A1","Primeiras palavras","palavra","नमस्कार","namaskar","olá","","","","","","",""
"deck.voc.धन्यवाद","A1","Primeiras palavras","palavra","धन्यवाद","dhanyavad","obrigado","","","","","","",""
"deck.voc.हो","A1","Primeiras palavras","palavra","हो","ho","sim","","","","","","",""
"deck.voc.नाही","A1","Primeiras palavras","palavra","नाही","nahi","não","","","","","","",""
"deck.voc.घर","A1","Primeiras palavras","palavra","घर","ghar","casa","","","","","","",""
"deck.voc.पाणी","A1","Primeiras palavras","palavra","पाणी","pani","água","","","","","","",""
"deck.voc.भाकरी","A1","Primeiras palavras","palavra","भाकरी","bhakri","pão","","","","","","",""
"deck.voc.मित्र","A1","Primeiras palavras","palavra","मित्र","mitra","amigo","","","","","","",""
"deck.voc.काम","A1","Primeiras palavras","palavra","काम","kam","trabalho","","","","","","",""
"deck.voc.शाळा","A1","Primeiras palavras","palavra","शाळा","shala","escola","","","","","","",""
"deck.voc.आज","A1","Primeiras palavras","palavra","आज","aj","hoje","","","","","","",""
"deck.voc.उद्या","A1","Primeiras palavras","palavra","उद्या","udya","amanhã","","","","","","",""
"deck.voc.काल","A1","Primeiras palavras","palavra","काल","kal","ontem","","","","","","",""
"deck.voc.रस्ता","A1","Primeiras palavras","palavra","रस्ता","rasta","rua","","","","","","",""
"deck.voc.पैसा","A1","Primeiras palavras","palavra","पैसा","paisa","dinheiro","","","","","","",""
"deck.voc.वेळ","A1","Primeiras palavras","palavra","वेळ","vel","tempo","","","","","","",""
"deck.voc.मूल","A1","Primeiras palavras","palavra","मूल","mul","criança","","","","","","",""
"deck.voc.स्त्री","A1","Primeiras palavras","palavra","स्त्री","stri","mulher","","","","","","",""
"deck.voc.पुरुष","A1","Primeiras palavras","palavra","पुरुष","purush","homem","","","","","","",""
"deck.voc.शहर","A1","Primeiras palavras","palavra","शहर","shahar","cidade","","","","","","",""
"deck.voc.पुस्तक","A1","Primeiras palavras","palavra","पुस्तक","pustak","livro","","","","","","",""
"deck.voc.गाडी","A1","Primeiras palavras","palavra","गाडी","gadi","carro","","","","","","",""
"deck.voc.पण","A1","Primeiras palavras","palavra","पण","pan","mas","","","","","","",""
"deck.voc.खूप","A1","Primeiras palavras","palavra","खूप","khup","muito","","","","","","",""
"deck.voc-A2.नाश्ता","A2","Vocabulário A2","palavra","नाश्ता","nashta","café da manhã","","","","","","",""
"deck.voc-A2.जेवण","A2","Vocabulário A2","palavra","जेवण","jevan","refeição","","","","","","",""
"deck.voc-A2.दुकान","A2","Vocabulário A2","palavra","दुकान","dukan","loja","","","","","","",""
"deck.voc-A2.तिकीट","A2","Vocabulário A2","palavra","तिकीट","tikit","passagem","","","","","","",""
"deck.voc-A2.प्रवास","A2","Vocabulário A2","palavra","प्रवास","pravas","viagem","","","","","","",""
"deck.voc-A2.सुट्टी","A2","Vocabulário A2","palavra","सुट्टी","sutti","folga, férias","","","","","","",""
"deck.voc-A2.स्वयंपाकघर","A2","Vocabulário A2","palavra","स्वयंपाकघर","svayampakghar","cozinha","","","","","","",""
"deck.voc-A2.बाजार","A2","Vocabulário A2","palavra","बाजार","bajar","mercado","","","","","","",""
"deck.voc-A2.डावीकडे","A2","Vocabulário A2","palavra","डावीकडे","davikade","à esquerda","","","","","","",""
"deck.voc-A2.उजवीकडे","A2","Vocabulário A2","palavra","उजवीकडे","ujvikade","à direita","","","","","","",""
"deck.voc-A2.जवळ","A2","Vocabulário A2","palavra","जवळ","javal","perto","","","","","","",""
"deck.voc-A2.लांब","A2","Vocabulário A2","palavra","लांब","lamb","longe; comprido","","","","","","",""
"deck.voc-B1.विकास","B1","Vocabulário B1","palavra","विकास","vikas","desenvolvimento","","","","","","",""
"deck.voc-B1.कंपनी","B1","Vocabulário B1","palavra","कंपनी","kampani","empresa","","","","","","",""
"deck.voc-B1.पगार","B1","Vocabulário B1","palavra","पगार","pagar","salário","","","","","","",""
"deck.voc-B1.सल्ला","B1","Vocabulário B1","palavra","सल्ला","salla","conselho","","","","","","",""
"deck.voc-B1.यश","B1","Vocabulário B1","palavra","यश","yash","sucesso","","","","","","",""
"deck.voc-B1.अपयश","B1","Vocabulário B1","palavra","अपयश","apayash","fracasso","","","","","","",""
"deck.voc-B1.प्रयत्न","B1","Vocabulário B1","palavra","प्रयत्न","prayatna","tentativa, esforço","","","","","","",""
"deck.voc-B1.कदाचित","B1","Vocabulário B1","palavra","कदाचित","kadachit","talvez","","","","","","",""
"deck.voc-B1.अजून","B1","Vocabulário B1","palavra","अजून","ajun","ainda","","","","","","",""
"deck.voc-B1.वातावरण","B1","Vocabulário B1","palavra","वातावरण","vatavaran","ambiente","","","","","","",""
"deck.voc-B1.आवश्यक","B1","Vocabulário B1","palavra","आवश्यक","avashyak","necessário","","","","","","",""
"deck.voc-B1.कठीण","B1","Vocabulário B1","palavra","कठीण","kathin","difícil","","","","","","",""
"cult.mr-c1","","Língua e sociedade","nota cultural","","","A língua de Maharashtra: O marati é a língua oficial do estado de Maharashtra, onde ficam Mumbai e Pune, e uma das mais faladas da Índia. Hoje se escreve em devanágari; até meados do século XX, usava-se também a escrita cursiva modi em documentos.","","","","","","",""
"cult.mr-c2","","Regiões","nota cultural","","","Do litoral ao interior: O padrão escrito vem da região de Pune. No interior, o falar varhadi tem traços próprios, e no litoral o concani, falado em Goa e arredores, é parente próximo. Goa foi território português até 1961, e por isso o concani guarda palavras do português.","","","","","","",""
"cult.mr-c3","","Folclore","nota cultural","","","Ganesh e o lavani: O festival de Ganesh, em agosto ou setembro, leva imagens do deus de cabeça de elefante em cortejo até o mar ou o rio. O lavani junta canto e dança em ritmo rápido, e o Gudi Padwa marca o Ano-Novo marati.","","","","","","",""
"cult.mr-c4","","Religião","nota cultural","","","Os poetas santos: Entre os séculos XIII e XVII, poetas como Dnyaneshwar e Tukaram escreveram versos de devoção em marati, e não em sânscrito, para que todos entendessem. Todos os anos, peregrinos caminham até Pandharpur cantando esses versos.","","","","","","",""
"cult.mr-c5","","História","nota cultural","","","Shivaji e o estado linguístico: Shivaji foi coroado em 1674 e fundou o reino marata, que no século XVIII dominou boa parte da Índia. O estado de Maharashtra foi criado em 1º de maio de 1960, reunindo as áreas de língua marati.","","","","","","",""
```
