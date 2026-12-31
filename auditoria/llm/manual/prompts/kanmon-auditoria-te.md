# Auditoria do conteúdo de télugo do Kanmon

Você vai auditar o material de uma ferramenta de ensino de télugo para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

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
"te1.q0","A1","Cumprimentos e frases sem verbo","completar","నా","","Meu nome é Ana: （　） పేరు అనా.","erradas: నేను | మీరు | అది","","","","","",""
"te1.q1","A1","Cumprimentos e frases sem verbo","completar","ఇది","","Isto é um livro: （　） పుస్తకం.","erradas: అది | నేను | ఆమె","","","","","",""
"te1.q2","A1","Cumprimentos e frases sem verbo","completar","కాదు","","Isto não é um livro: ఇది పుస్తకం （　）.","erradas: అవును | నా | అది","","","","","",""
"te1.q3","A1","Cumprimentos e frases sem verbo","completar","మీరు","","Tratamento respeitoso para você:","erradas: నువ్వు | నేను | అతను","","","","","",""
"te1.q4","A1","Cumprimentos e frases sem verbo","completar","ఆమె","","Ela:","erradas: అతను | నేను | మీరు","","","","","",""
"te1.q5","A1","Cumprimentos e frases sem verbo","completar","మనం","","Nós, incluindo quem ouve:","erradas: మేము | వాళ్ళు | మీరు","","","","","",""
"te1.q6","A1","Cumprimentos e frases sem verbo","completar","అది","","Aquilo:","erradas: ఇది | నా | ఆమె","","","","","",""
"te1.q7","A1","Cumprimentos e frases sem verbo","montar a frase","నా పేరు అనా","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"te1.q8","A1","Cumprimentos e frases sem verbo","montar a frase","అది ఇల్లు","","Aquilo é uma casa.","há outra ordem aceitável?","","","","","",""
"te1.g0.ex0","A1","Cumprimentos e frases sem verbo","exemplo","నమస్కారం! మీరు ఎలా ఉన్నారు?","Namaskaaram! Miiru elaa unnaaru?","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"te1.g0.ex1","A1","Cumprimentos e frases sem verbo","exemplo","నా పేరు అనా.","Naa peeru Anaa.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"te1.g0","A1","Cumprimentos e frases sem verbo","explicação","Cumprimentos e apresentação","","నమస్కారం vale para chegar e para sair.","","","","","","",""
"te1.g1.ex0","A1","Cumprimentos e frases sem verbo","exemplo","ఇది పుస్తకం.","Idi pustakam.","Isto é um livro.","Sem verbo ser","","","","","",""
"te1.g1.ex1","A1","Cumprimentos e frases sem verbo","exemplo","ఇది పుస్తకం కాదు.","Idi pustakam kaadu.","Isto não é um livro.","Sem verbo ser","","","","","",""
"te1.g1","A1","Cumprimentos e frases sem verbo","explicação","Sem verbo ser","","Basta pôr lado a lado. Para negar o que algo é, usa-se కాదు, no fim. Para negar que algo existe ou que alguém tem, usa-se లేదు, visto no portão seguinte.","","","","","","",""
"te1.g2.ex0","A1","Cumprimentos e frases sem verbo","exemplo","అది ఇల్లు.","Adi illu.","Aquilo é uma casa.","Pronomes","","","","","",""
"te1.g2","A1","Cumprimentos e frases sem verbo","explicação","Pronomes","","నేను (eu), నువ్వు (você, íntimo), మీరు (o senhor; vocês), అతను (ele), ఆమె (ela), మేము (nós, sem você), మనం (nós, com você), వాళ్ళు (eles). ఇది (isto), అది (aquilo).","","","","","","",""
"te2.q0","A1","Lugar, posse e plural","completar","ఇంట్లో","","Estou em casa: నేను （　） ఉన్నాను.","erradas: ఇల్లు | ఇళ్ళు | ఇంటికి","","","","","",""
"te2.q1","A1","Lugar, posse e plural","completar","నా","","Minha casa: （　） ఇల్లు","erradas: నేను | నాకు | మీరు","","","","","",""
"te2.q2","A1","Lugar, posse e plural","completar","నాకు","","Tenho um livro: （　） ఒక పుస్తకం ఉంది.","erradas: నా | నేను | మీ","","","","","",""
"te2.q3","A1","Lugar, posse e plural","completar","లేదు","","Não tenho dinheiro: నాకు డబ్బు （　）.","erradas: ఉంది | కాదు | అవును","","","","","",""
"te2.q4","A1","Lugar, posse e plural","completar","పుస్తకాలు","","Livros:","erradas: పుస్తకం | పుస్తకంలో | పుస్తకానికి","","","","","",""
"te2.q5","A1","Lugar, posse e plural","completar","మీద","","Em cima da mesa: బల్ల （　）","erradas: లేదు | నా | కాదు","","","","","",""
"te2.q6","A1","Lugar, posse e plural","montar a frase","నేను ఇంట్లో ఉన్నాను","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"te2.q7","A1","Lugar, posse e plural","montar a frase","నాకు డబ్బు లేదు","","Não tenho dinheiro.","há outra ordem aceitável?","","","","","",""
"te2.g0.ex0","A1","Lugar, posse e plural","exemplo","నేను ఇంట్లో ఉన్నాను.","Neenu inṭloo unnaanu.","Estou em casa.","Lugar","","","","","",""
"te2.g0.ex1","A1","Lugar, posse e plural","exemplo","పుస్తకం బల్ల మీద ఉంది.","Pustakam balla miida undi.","O livro está em cima da mesa.","Lugar","","","","","",""
"te2.g0","A1","Lugar, posse e plural","explicação","Lugar","","O sufixo -లో indica em ou dentro de. మీద depois do nome quer dizer em cima de.","","","","","","",""
"te2.g1.ex0","A1","Lugar, posse e plural","exemplo","నా ఇల్లు","naa illu","minha casa","Posse, ter e não ter","","","","","",""
"te2.g1.ex1","A1","Lugar, posse e plural","exemplo","నాకు ఒక పుస్తకం ఉంది.","Naaku oka pustakam undi.","Tenho um livro.","Posse, ter e não ter","","","","","",""
"te2.g1.ex2","A1","Lugar, posse e plural","exemplo","నాకు డబ్బు లేదు.","Naaku ḍabbu leedu.","Não tenho dinheiro.","Posse, ter e não ter","","","","","",""
"te2.g1","A1","Lugar, posse e plural","explicação","Posse, ter e não ter","","నా (meu), మీ (seu), antes do substantivo; sozinho, é meu se diz నాది. Ter: quem tem vai no dativo, com ఉంది; com mais de uma coisa, ఉన్నాయి (నాకు పుస్తకాలు ఉన్నాయి, tenho livros). Não ter: లేదు.","","","","","","",""
"te2.g2.ex0","A1","Lugar, posse e plural","exemplo","పుస్తకాలు","pustakaalu","livros","Plural","","","","","",""
"te2.g2","A1","Lugar, posse e plural","explicação","Plural","","O plural leva -లు. Palavras em -ం trocam o final por -ాలు: పుస్తకం, పుస్తకాలు. Algumas mudam mais: ఇల్లు, ఇళ్ళు (casas).","","","","","","",""
"te3.q0","A1","Presente e perguntas","completar","మాట్లాడతాను","","Falo télugo: నేను తెలుగు （　）.","erradas: మాట్లాడతాడు | మాట్లాడతారు | మాట్లాడటం","","","","","",""
"te3.q1","A1","Presente e perguntas","completar","మాట్లాడతాడు","","Ele fala: అతను （　）.","erradas: మాట్లాడతాను | మాట్లాడతారు | మాట్లాడటం","","","","","",""
"te3.q2","A1","Presente e perguntas","completar","ఎక్కడ","","Onde o senhor mora? మీరు （　） ఉంటారు?","erradas: ఎప్పుడు | ఎవరు | ఎందుకు","","","","","",""
"te3.q3","A1","Presente e perguntas","completar","నాకు","","Gosto de chá: （　） టీ ఇష్టం.","erradas: నేను | నా | మీ","","","","","",""
"te3.q4","A1","Presente e perguntas","completar","ఎవరు","","Quem?","erradas: ఏమిటి | ఎక్కడ | ఎందుకు","","","","","",""
"te3.q5","A1","Presente e perguntas","completar","ఎందుకు","","Por quê?","erradas: ఎవరు | ఎప్పుడు | ఏమిటి","","","","","",""
"te3.q6","A1","Presente e perguntas","completar","ఎప్పుడు","","Quando?","erradas: ఎక్కడ | ఎవరు | ఏమిటి","","","","","",""
"te3.q7","A1","Presente e perguntas","montar a frase","నేను తెలుగు మాట్లాడతాను","","Falo télugo.","há outra ordem aceitável?","","","","","",""
"te3.q8","A1","Presente e perguntas","montar a frase","నాకు టీ ఇష్టం","","Gosto de chá.","há outra ordem aceitável?","","","","","",""
"te3.g0.ex0","A1","Presente e perguntas","exemplo","నేను తెలుగు మాట్లాడతాను.","Neenu Telugu maaṭlaaḍataanu.","Falo télugo.","Presente","","","","","",""
"te3.g0","A1","Presente e perguntas","explicação","Presente","","O verbo termina conforme a pessoa e fica no fim: మాట్లాడతాను (falo), మాట్లాడతారు (o senhor fala), మాట్లాడతాడు (ele fala). A mesma forma serve para o hábito e para o futuro.","","","","","","",""
"te3.g1.ex0","A1","Presente e perguntas","exemplo","మీరు ఎక్కడ ఉంటారు?","Miiru ekkaḍa unṭaaru?","Onde o senhor mora?","Perguntas","","","","","",""
"te3.g1","A1","Presente e perguntas","explicação","Perguntas","","ఎవరు (quem), ఏమిటి (o quê), ఎక్కడ (onde), ఎప్పుడు (quando), ఎందుకు (por quê).","","","","","","",""
"te3.g2.ex0","A1","Presente e perguntas","exemplo","నాకు టీ ఇష్టం.","Naaku ṭii iṣhṭam.","Gosto de chá.","Gostar e entender","","","","","",""
"te3.g2.ex1","A1","Presente e perguntas","exemplo","నాకు అర్థం కాలేదు.","Naaku artham kaaleedu.","Não entendi.","Gostar e entender","","","","","",""
"te3.g2","A1","Presente e perguntas","explicação","Gostar e entender","","Quem sente vai no dativo: నాకు. ఇష్టం (do agrado), అర్థం కాలేదు (não se entendeu).","","","","","","",""
"te4.q0","A2","A2: passado, futuro e ação em curso","completar","వెళ్ళాను","","Fui: నేను （　）.","erradas: వెళ్తాను | వెళ్ళలేదు | చదివాను","","","","","",""
"te4.q1","A2","A2: passado, futuro e ação em curso","completar","వెళ్తాను","","Irei amanhã: నేను రేపు （　）.","erradas: వెళ్ళాను | వెళ్ళలేదు | చదివాను","","","","","",""
"te4.q2","A2","A2: passado, futuro e ação em curso","completar","వెళ్ళలేదు","","Não fui: నేను （　）.","erradas: వెళ్ళాను | వెళ్తాను | చదువుతున్నాను","","","","","",""
"te4.q3","A2","A2: passado, futuro e ação em curso","completar","చదివాను","","Li: నేను （　）.","erradas: చదువుతున్నాను | వెళ్ళాను | వెళ్తాను","","","","","",""
"te4.q4","A2","A2: passado, futuro e ação em curso","completar","చదువుతున్నాను","","Estou lendo: నేను （　）.","erradas: చదివాను | వెళ్ళాను | వెళ్ళలేదు","","","","","",""
"te4.q5","A2","A2: passado, futuro e ação em curso","completar","నిన్న","","Ontem:","erradas: రేపు | ఈరోజు | ఇంకా","","","","","",""
"te4.q6","A2","A2: passado, futuro e ação em curso","montar a frase","నేను రేపు వెళ్తాను","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: రేపు నేను వెళ్తాను","","","","","",""
"te4.q7","A2","A2: passado, futuro e ação em curso","montar a frase","నేను వెళ్ళలేదు","","Não fui.","há outra ordem aceitável?","","","","","",""
"te4.g0.ex0","A2","A2: passado, futuro e ação em curso","exemplo","నేను నిన్న బడికి వెళ్ళాను.","Neenu ninna baḍiki veḷḷaanu.","Ontem fui à escola.","Passado","","","","","",""
"te4.g0","A2","A2: passado, futuro e ação em curso","explicação","Passado","","నేను వెళ్ళాను (fui), నేను చదివాను (li).","","","","","","",""
"te4.g1.ex0","A2","A2: passado, futuro e ação em curso","exemplo","నేను రేపు వెళ్తాను.","Neenu reepu veḷtaanu.","Irei amanhã.","Futuro e ação em curso","","","","","",""
"te4.g1.ex1","A2","A2: passado, futuro e ação em curso","exemplo","నేను చదువుతున్నాను.","Neenu chaduvutunnaanu.","Estou lendo.","Futuro e ação em curso","","","","","",""
"te4.g1","A2","A2: passado, futuro e ação em curso","explicação","Futuro e ação em curso","","వెళ్తాను serve para o hábito e para o futuro. A ação em curso leva -తున్నా- e a terminação da pessoa: చదువుతున్నాను (estou lendo), చదువుతున్నాడు (ele está lendo).","","","","","","",""
"te4.g2.ex0","A2","A2: passado, futuro e ação em curso","exemplo","నేను వెళ్ళలేదు.","Neenu veḷḷaleedu.","Não fui.","Negar o passado","","","","","",""
"te4.g2","A2","A2: passado, futuro e ação em curso","explicação","Negar o passado","","A forma do verbo em -a mais లేదు, igual para todas as pessoas: వెళ్ళ + లేదు.","","","","","","",""
"te5.q0","B1","B1: poder, dever e condição","completar","రాగలను","","Posso vir: నేను （　）.","erradas: రాను | వెళ్ళాలి | వెళ్ళాను","","","","","",""
"te5.q1","B1","B1: poder, dever e condição","completar","వెళ్ళాలి","","Preciso ir: నేను （　）.","erradas: వెళ్ళాను | రాగలను | వెళ్ళలేదు","","","","","",""
"te5.q2","B1","B1: poder, dever e condição","completar","పడితే","","Se chover, não virei: వర్షం （　）, నేను రాను.","erradas: పడింది | పడుతుంది | పడాలి","","","","","",""
"te5.q3","B1","B1: poder, dever e condição","completar","కానీ","","Mas:","erradas: ఎందుకంటే | ఇంకా | బహుశా","","","","","",""
"te5.q4","B1","B1: poder, dever e condição","completar","ఎందుకంటే","","Porque:","erradas: కానీ | ఇంకా | చాలా","","","","","",""
"te5.q5","B1","B1: poder, dever e condição","completar","రాను","","Não virei: నేను （　）.","erradas: రాగలను | వెళ్ళాలి | వెళ్తాను","","","","","",""
"te5.q6","B1","B1: poder, dever e condição","montar a frase","నేను వెళ్ళాలి","","Preciso ir.","há outra ordem aceitável?","","","","","",""
"te5.q7","B1","B1: poder, dever e condição","montar a frase","వర్షం పడితే నేను రాను","","Se chover, não virei.","há outra ordem aceitável?","","","","","",""
"te5.g0.ex0","B1","B1: poder, dever e condição","exemplo","నేను రాగలను.","Neenu raagalanu.","Posso vir.","Poder","","","","","",""
"te5.g0","B1","B1: poder, dever e condição","explicação","Poder","","A forma do verbo em -a mais -గల e a terminação da pessoa: రాగలను (posso vir), రాగలడు (ele pode vir).","","","","","","",""
"te5.g1.ex0","B1","B1: poder, dever e condição","exemplo","నేను వెళ్ళాలి.","Neenu veḷḷaali.","Preciso ir.","Dever","","","","","",""
"te5.g1","B1","B1: poder, dever e condição","explicação","Dever","","O verbo leva -ాలి, igual para todas as pessoas: వెళ్ళాలి (preciso ir).","","","","","","",""
"te5.g2.ex0","B1","B1: poder, dever e condição","exemplo","వర్షం పడితే, నేను రాను.","Varṣham paḍitee, neenu raanu.","Se chover, não virei.","Condição e conectores","","","","","",""
"te5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","O verbo em -తే marca o se; a base muda conforme o verbo: పడితే (se cair), వస్తే (se vier). కానీ (mas), ఎందుకంటే (porque).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","నమస్కారం! నా పేరు అనా. మీ పేరు ఏమిటి?","Namaskaaram! Naa peeru Anaa. Mii peeru eemiṭi?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","నా పేరు పెడ్రో.","Naa peeru Peḍroo.","Meu nome é Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","మీరు ఎక్కడి నుండి వచ్చారు?","Miiru ekkaḍi nunḍi vachchaaru?","De onde o senhor veio?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","నేను బ్రెజిల్ నుండి వచ్చాను.","Neenu Brejil nunḍi vachchaanu.","Vim do Brasil.","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","మీరు తెలుగు మాట్లాడతారా?","Miiru Telugu maaṭlaaḍataaraa?","O senhor fala télugo?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","అవును, కొంచెం.","Avunu, konchem.","Sim, um pouco.","fala B","","","","","",""
"deck.tel.అ","A1","Escrita télugo","sinal","అ","a","vogal","","","","","","",""
"deck.tel.ఆ","A1","Escrita télugo","sinal","ఆ","aa","vogal","","","","","","",""
"deck.tel.ఇ","A1","Escrita télugo","sinal","ఇ","i","vogal","","","","","","",""
"deck.tel.ఈ","A1","Escrita télugo","sinal","ఈ","ii","vogal","","","","","","",""
"deck.tel.ఉ","A1","Escrita télugo","sinal","ఉ","u","vogal","","","","","","",""
"deck.tel.ఊ","A1","Escrita télugo","sinal","ఊ","uu","vogal","","","","","","",""
"deck.tel.ఎ","A1","Escrita télugo","sinal","ఎ","e","vogal","","","","","","",""
"deck.tel.ఏ","A1","Escrita télugo","sinal","ఏ","ee","vogal","","","","","","",""
"deck.tel.ఐ","A1","Escrita télugo","sinal","ఐ","ai","vogal","","","","","","",""
"deck.tel.ఒ","A1","Escrita télugo","sinal","ఒ","o","vogal","","","","","","",""
"deck.tel.ఓ","A1","Escrita télugo","sinal","ఓ","oo","vogal","","","","","","",""
"deck.tel.ఔ","A1","Escrita télugo","sinal","ఔ","au","vogal","","","","","","",""
"deck.tel.క","A1","Escrita télugo","sinal","క","ka","consoante","","","","","","",""
"deck.tel.ఖ","A1","Escrita télugo","sinal","ఖ","kha","aspirada","","","","","","",""
"deck.tel.గ","A1","Escrita télugo","sinal","గ","ga","consoante","","","","","","",""
"deck.tel.ఘ","A1","Escrita télugo","sinal","ఘ","gha","aspirada","","","","","","",""
"deck.tel.చ","A1","Escrita télugo","sinal","చ","cha","consoante","","","","","","",""
"deck.tel.జ","A1","Escrita télugo","sinal","జ","ja","consoante","","","","","","",""
"deck.tel.ట","A1","Escrita télugo","sinal","ట","ṭa","consoante retroflexa","","","","","","",""
"deck.tel.డ","A1","Escrita télugo","sinal","డ","ḍa","consoante retroflexa","","","","","","",""
"deck.tel.ణ","A1","Escrita télugo","sinal","ణ","ṇa","consoante retroflexa","","","","","","",""
"deck.tel.త","A1","Escrita télugo","sinal","త","ta","consoante","","","","","","",""
"deck.tel.థ","A1","Escrita télugo","sinal","థ","tha","aspirada","","","","","","",""
"deck.tel.ద","A1","Escrita télugo","sinal","ద","da","consoante","","","","","","",""
"deck.tel.ధ","A1","Escrita télugo","sinal","ధ","dha","aspirada","","","","","","",""
"deck.tel.న","A1","Escrita télugo","sinal","న","na","consoante","","","","","","",""
"deck.tel.ప","A1","Escrita télugo","sinal","ప","pa","consoante","","","","","","",""
"deck.tel.ఫ","A1","Escrita télugo","sinal","ఫ","pha","aspirada","","","","","","",""
"deck.tel.బ","A1","Escrita télugo","sinal","బ","ba","consoante","","","","","","",""
"deck.tel.భ","A1","Escrita télugo","sinal","భ","bha","aspirada","","","","","","",""
"deck.tel.మ","A1","Escrita télugo","sinal","మ","ma","consoante","","","","","","",""
"deck.tel.య","A1","Escrita télugo","sinal","య","ya","consoante","","","","","","",""
"deck.tel.ర","A1","Escrita télugo","sinal","ర","ra","consoante","","","","","","",""
"deck.tel.ల","A1","Escrita télugo","sinal","ల","la","consoante","","","","","","",""
"deck.tel.వ","A1","Escrita télugo","sinal","వ","va","consoante","","","","","","",""
"deck.tel.శ","A1","Escrita télugo","sinal","శ","sha","consoante","","","","","","",""
"deck.tel.స","A1","Escrita télugo","sinal","స","sa","consoante","","","","","","",""
"deck.tel.హ","A1","Escrita télugo","sinal","హ","ha","consoante","","","","","","",""
"deck.tel.ళ","A1","Escrita télugo","sinal","ళ","ḷa","consoante retroflexa","","","","","","",""
"deck.voc.నమస్కారం","A1","Primeiras palavras","palavra","నమస్కారం","namaskaaram","olá","","","","","","",""
"deck.voc.ధన్యవాదాలు","A1","Primeiras palavras","palavra","ధన్యవాదాలు","dhanyavaadaalu","obrigado","","","","","","",""
"deck.voc.అవును","A1","Primeiras palavras","palavra","అవును","avunu","sim","","","","","","",""
"deck.voc.కాదు","A1","Primeiras palavras","palavra","కాదు","kaadu","não","","","","","","",""
"deck.voc.ఇల్లు","A1","Primeiras palavras","palavra","ఇల్లు","illu","casa","","","","","","",""
"deck.voc.నీళ్ళు","A1","Primeiras palavras","palavra","నీళ్ళు","niiḷḷu","água","","","","","","",""
"deck.voc.రొట్టె","A1","Primeiras palavras","palavra","రొట్టె","roṭṭe","pão","","","","","","",""
"deck.voc.స్నేహితుడు","A1","Primeiras palavras","palavra","స్నేహితుడు","sneehituḍu","amigo","","","","","","",""
"deck.voc.పని","A1","Primeiras palavras","palavra","పని","pani","trabalho","","","","","","",""
"deck.voc.బడి","A1","Primeiras palavras","palavra","బడి","baḍi","escola","","","","","","",""
"deck.voc.ఈరోజు","A1","Primeiras palavras","palavra","ఈరోజు","iirooju","hoje","","","","","","",""
"deck.voc.రేపు","A1","Primeiras palavras","palavra","రేపు","reepu","amanhã","","","","","","",""
"deck.voc.నిన్న","A1","Primeiras palavras","palavra","నిన్న","ninna","ontem","","","","","","",""
"deck.voc.వీధి","A1","Primeiras palavras","palavra","వీధి","viidhi","rua","","","","","","",""
"deck.voc.డబ్బు","A1","Primeiras palavras","palavra","డబ్బు","ḍabbu","dinheiro","","","","","","",""
"deck.voc.సమయం","A1","Primeiras palavras","palavra","సమయం","samayam","tempo","","","","","","",""
"deck.voc.బిడ్డ","A1","Primeiras palavras","palavra","బిడ్డ","biḍḍa","criança","","","","","","",""
"deck.voc.స్త్రీ","A1","Primeiras palavras","palavra","స్త్రీ","strii","mulher","","","","","","",""
"deck.voc.పురుషుడు","A1","Primeiras palavras","palavra","పురుషుడు","puruṣhuḍu","homem","","","","","","",""
"deck.voc.నగరం","A1","Primeiras palavras","palavra","నగరం","nagaram","cidade","","","","","","",""
"deck.voc.పుస్తకం","A1","Primeiras palavras","palavra","పుస్తకం","pustakam","livro","","","","","","",""
"deck.voc.కారు","A1","Primeiras palavras","palavra","కారు","kaaru","carro","","","","","","",""
"deck.voc.కానీ","A1","Primeiras palavras","palavra","కానీ","kaanii","mas","","","","","","",""
"deck.voc.చాలా","A1","Primeiras palavras","palavra","చాలా","chaalaa","muito","","","","","","",""
"deck.voc-A2.అల్పాహారం","A2","Vocabulário A2","palavra","అల్పాహారం","alpaahaaram","café da manhã","","","","","","",""
"deck.voc-A2.భోజనం","A2","Vocabulário A2","palavra","భోజనం","bhoojanam","refeição","","","","","","",""
"deck.voc-A2.దుకాణం","A2","Vocabulário A2","palavra","దుకాణం","dukaaṇam","loja","","","","","","",""
"deck.voc-A2.టికెట్","A2","Vocabulário A2","palavra","టికెట్","ṭikeṭ","passagem, ingresso","","","","","","",""
"deck.voc-A2.ప్రయాణం","A2","Vocabulário A2","palavra","ప్రయాణం","prayaaṇam","viagem","","","","","","",""
"deck.voc-A2.సెలవు","A2","Vocabulário A2","palavra","సెలవు","selavu","folga, férias","","","","","","",""
"deck.voc-A2.వంటగది","A2","Vocabulário A2","palavra","వంటగది","vanṭagadi","cozinha","","","","","","",""
"deck.voc-A2.సంత","A2","Vocabulário A2","palavra","సంత","santa","mercado, feira","","","","","","",""
"deck.voc-A2.ఎడమ","A2","Vocabulário A2","palavra","ఎడమ","eḍama","esquerda","","","","","","",""
"deck.voc-A2.కుడి","A2","Vocabulário A2","palavra","కుడి","kuḍi","direita","","","","","","",""
"deck.voc-A2.దగ్గర","A2","Vocabulário A2","palavra","దగ్గర","daggara","perto","","","","","","",""
"deck.voc-A2.దూరం","A2","Vocabulário A2","palavra","దూరం","duuram","longe, distância","","","","","","",""
"deck.voc-B1.అభివృద్ధి","B1","Vocabulário B1","palavra","అభివృద్ధి","abhivruddhi","desenvolvimento","","","","","","",""
"deck.voc-B1.సంస్థ","B1","Vocabulário B1","palavra","సంస్థ","sanstha","empresa, organização","","","","","","",""
"deck.voc-B1.జీతం","B1","Vocabulário B1","palavra","జీతం","jiitam","salário","","","","","","",""
"deck.voc-B1.సలహా","B1","Vocabulário B1","palavra","సలహా","salahaa","conselho","","","","","","",""
"deck.voc-B1.విజయం","B1","Vocabulário B1","palavra","విజయం","vijayam","sucesso, vitória","","","","","","",""
"deck.voc-B1.ఓటమి","B1","Vocabulário B1","palavra","ఓటమి","ooṭami","fracasso, derrota","","","","","","",""
"deck.voc-B1.ప్రయత్నం","B1","Vocabulário B1","palavra","ప్రయత్నం","prayatnam","tentativa, esforço","","","","","","",""
"deck.voc-B1.బహుశా","B1","Vocabulário B1","palavra","బహుశా","bahushaa","talvez","","","","","","",""
"deck.voc-B1.ఇంకా","B1","Vocabulário B1","palavra","ఇంకా","inkaa","ainda","","","","","","",""
"deck.voc-B1.పర్యావరణం","B1","Vocabulário B1","palavra","పర్యావరణం","paryaavaraṇam","meio ambiente","","","","","","",""
"deck.voc-B1.అవసరం","B1","Vocabulário B1","palavra","అవసరం","avasaram","necessidade; necessário","","","","","","",""
"deck.voc-B1.కష్టం","B1","Vocabulário B1","palavra","కష్టం","kaṣhṭam","dificuldade; difícil","","","","","","",""
"cult.te-c1","","Língua e sociedade","nota cultural","","","O italiano do Oriente: O télugo é a língua dravídica com mais falantes e é oficial nos estados de Andhra Pradesh e Telangana. Como quase toda palavra termina em vogal, viajantes europeus o apelidaram de italiano do Oriente. Recebeu da Índia o título de língua clássica em 2008.","","","","","","",""
"cult.te-c2","","Regiões","nota cultural","","","Andhra e Telangana: Em 2014, Telangana se separou de Andhra Pradesh, com capital em Hyderabad. O télugo de Telangana tem mais empréstimos do urdu; o do litoral de Andhra serviu de base ao padrão escrito. No sul, a região de Rayalaseema tem sotaque próprio.","","","","","","",""
"cult.te-c3","","Folclore","nota cultural","","","Ugadi, Bathukamma e Kuchipudi: O Ugadi marca o Ano-Novo télugo e se festeja com um prato que mistura seis sabores, do doce ao amargo. Em Telangana, o Bathukamma reúne mulheres em volta de arranjos de flores. A dança clássica Kuchipudi leva o nome da aldeia onde nasceu.","","","","","","",""
"cult.te-c4","","Religião","nota cultural","","","Tirupati: O templo de Venkateswara, em Tirupati, é um dos lugares de peregrinação mais visitados do mundo. A maioria dos falantes é hindu, e Hyderabad tem uma tradição muçulmana antiga, visível na arquitetura e na cozinha.","","","","","","",""
"cult.te-c5","","História","nota cultural","","","Dos Satavahana a Vijayanagara: A dinastia Satavahana governou a região por volta do início da era cristã. No século XVI, o rei Krishnadevaraya, de Vijayanagara, foi patrono e autor de literatura em télugo. Andhra, criado em 1953, foi o primeiro estado indiano formado com base na língua.","","","","","","",""
```
