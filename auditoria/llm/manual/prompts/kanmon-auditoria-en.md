# Auditoria do conteúdo de inglês do Kanmon

Você vai auditar o material de uma ferramenta de ensino de inglês para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 223 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 223.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"en1.q0","A1","Cumprimentos e to be","completar","am","","Eu sou estudante: I （　） a student.","erradas: is | are | be","","","","","",""
"en1.q1","A1","Cumprimentos e to be","completar","is","","Ela é brasileira: She （　） Brazilian.","erradas: are | am | be","","","","","",""
"en1.q2","A1","Cumprimentos e to be","completar","an","","Uma maçã: （　） apple","erradas: a | any | some","","","","","",""
"en1.q3","A1","Cumprimentos e to be","completar","books","","Dois livros: two （　）","erradas: book | bookes | book's","","","","","",""
"en1.q4","A1","Cumprimentos e to be","completar","It","","Está chovendo: （　） is raining.","erradas: He | There | This","","","","","",""
"en1.q5","A1","Cumprimentos e to be","completar","are","","Nós somos amigos: We （　） friends.","erradas: is | am | be","","","","","",""
"en1.q6","A1","Cumprimentos e to be","completar","is","","Qual é o seu nome? What （　） your name?","erradas: are | am | do","","","","","",""
"en1.q7","A1","Cumprimentos e to be","montar a frase","My name is Ana","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"en1.q8","A1","Cumprimentos e to be","montar a frase","She is a teacher","","Ela é professora.","há outra ordem aceitável?","","","","","",""
"en1.g0.ex0","A1","Cumprimentos e to be","exemplo","Hello! How are you?","","Olá! Como você está?","Cumprimentos e apresentação","","","","","",""
"en1.g0.ex1","A1","Cumprimentos e to be","exemplo","My name is Ana.","","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"en1.g0","A1","Cumprimentos e to be","explicação","Cumprimentos e apresentação","","Hello e Hi a qualquer hora; Good morning, Good afternoon e Good evening seguem a hora do dia.","","","","","","",""
"en1.g1.ex0","A1","Cumprimentos e to be","exemplo","I am a student.","","Sou estudante.","Verbo to be","","","","","",""
"en1.g1.ex1","A1","Cumprimentos e to be","exemplo","It is raining.","","Está chovendo.","Verbo to be","","","","","",""
"en1.g1","A1","Cumprimentos e to be","explicação","Verbo to be","","I am, you are, he ou she ou it is, we are, they are. O sujeito é obrigatório; para chuva e horas, usa-se it.","","","","","","",""
"en1.g2.ex0","A1","Cumprimentos e to be","exemplo","a book, an apple","","um livro, uma maçã","Artigos e plural","","","","","",""
"en1.g2.ex1","A1","Cumprimentos e to be","exemplo","two books","","dois livros","Artigos e plural","","","","","",""
"en1.g2","A1","Cumprimentos e to be","explicação","Artigos e plural","","a antes de som de consoante; an antes de som de vogal; the é o artigo definido. O plural leva -s na maioria dos casos; palavras terminadas em -s, -sh, -ch e -x levam -es (box, boxes; watch, watches), as terminadas em consoante + y trocam o y por -ies (city, cities) e as terminadas em -o podem levar -es (tomato, tomatoes; potato, potatoes) ou -s (photo, photos; piano, pianos).","","","","","","",""
"en2.q0","A1","Presente simples","completar","works","","Ela trabalha aqui: She （　） here.","erradas: work | working | is work","","","","","",""
"en2.q1","A1","Presente simples","completar","Do","","Você mora aqui? （　） you live here?","erradas: Does | Are | Is","","","","","",""
"en2.q2","A1","Presente simples","completar","doesn't","","Ele não fala português: He （　） speak Portuguese.","erradas: don't | isn't | not","","","","","",""
"en2.q3","A1","Presente simples","completar","are","","Há dois livros: There （　） two books.","erradas: is | have | has","","","","","",""
"en2.q4","A1","Presente simples","completar","has","","Ela tem um carro: She （　） a car.","erradas: have | is | haves","","","","","",""
"en2.q5","A1","Presente simples","completar","always","","Sempre tomo café: I （　） drink coffee.","erradas: all | ever | every","","","","","",""
"en2.q6","A1","Presente simples","montar a frase","He doesn't speak Portuguese","","Ele não fala português.","há outra ordem aceitável?","","","","","",""
"en2.q7","A1","Presente simples","montar a frase","Do you live here","","Você mora aqui?","há outra ordem aceitável?","","","","","",""
"en2.g0.ex0","A1","Presente simples","exemplo","I work here.","","Trabalho aqui.","Present simple","","","","","",""
"en2.g0.ex1","A1","Presente simples","exemplo","She works here.","","Ela trabalha aqui.","Present simple","","","","","",""
"en2.g0","A1","Presente simples","explicação","Present simple","","Hábitos e fatos. Na terceira pessoa do singular, o verbo recebe -s (ou -es depois de -s, -sh, -ch, -x e -o: go, goes; watch, watches) e as terminadas em consoante + y trocam o y por -ies (study, studies); have vira has e do vira does.","","","","","","",""
"en2.g1.ex0","A1","Presente simples","exemplo","Do you live here?","","Você mora aqui?","do e does","","","","","",""
"en2.g1.ex1","A1","Presente simples","exemplo","He doesn't speak Portuguese.","","Ele não fala português.","do e does","","","","","",""
"en2.g1","A1","Presente simples","explicação","do e does","","Perguntas e negativas usam do ou does, e o verbo principal volta à forma base.","","","","","","",""
"en2.g2.ex0","A1","Presente simples","exemplo","There are two books.","","Há dois livros.","have, there is e frequência","","","","","",""
"en2.g2.ex1","A1","Presente simples","exemplo","I always drink coffee.","","Sempre tomo café.","have, there is e frequência","","","","","",""
"en2.g2","A1","Presente simples","explicação","have, there is e frequência","","have, has. there is (singular), there are (plural). always, usually, often, sometimes e never vêm antes do verbo principal, mas depois de to be (He is always late); sometimes, usually e often também podem abrir a frase (Sometimes I drink coffee).","","","","","","",""
"en3.q0","A1","Agora, capacidade e perguntas","completar","am","","Estou estudando agora: I （　） studying now.","erradas: is | do | are","","","","","",""
"en3.q1","A1","Agora, capacidade e perguntas","completar","can","","Ela sabe nadar: She （　） swim.","erradas: cans | can to | is can","","","","","",""
"en3.q2","A1","Agora, capacidade e perguntas","completar","Where","","Onde você mora? （　） do you live?","erradas: When | Who | What","","","","","",""
"en3.q3","A1","Agora, capacidade e perguntas","completar","Ana's","","O livro da Ana: （　） book","erradas: Ana | Anas | of Ana","","","","","",""
"en3.q4","A1","Agora, capacidade e perguntas","completar","his","","O carro dele: （　） car","erradas: her | he | him","","","","","",""
"en3.q5","A1","Agora, capacidade e perguntas","completar","doing","","O que você está fazendo? What are you （　）?","erradas: do | does | to do","","","","","",""
"en3.q6","A1","Agora, capacidade e perguntas","montar a frase","I am studying now","","Estou estudando agora.","há outra ordem aceitável? · já aceitas também: Now I am studying","","","","","",""
"en3.q7","A1","Agora, capacidade e perguntas","montar a frase","Where do you live","","Onde você mora?","há outra ordem aceitável?","","","","","",""
"en3.g0.ex0","A1","Agora, capacidade e perguntas","exemplo","I am studying now.","","Estou estudando agora.","Present continuous e can","","","","","",""
"en3.g0.ex1","A1","Agora, capacidade e perguntas","exemplo","She can swim.","","Ela sabe nadar.","Present continuous e can","","","","","",""
"en3.g0","A1","Agora, capacidade e perguntas","explicação","Present continuous e can","","am, is ou are + verbo com -ing: ação em curso. can + verbo base: saber, poder.","","","","","","",""
"en3.g1.ex0","A1","Agora, capacidade e perguntas","exemplo","Where do you live?","","Onde você mora?","Perguntas com wh-","","","","","",""
"en3.g1.ex1","A1","Agora, capacidade e perguntas","exemplo","What are you doing?","","O que você está fazendo?","Perguntas com wh-","","","","","",""
"en3.g1","A1","Agora, capacidade e perguntas","explicação","Perguntas com wh-","","what (o quê), where (onde), when (quando), who (quem), why (por quê), how (como).","","","","","","",""
"en3.g2.ex0","A1","Agora, capacidade e perguntas","exemplo","Ana's book","","o livro da Ana","Posse","","","","","",""
"en3.g2.ex1","A1","Agora, capacidade e perguntas","exemplo","his car, her car","","o carro dele, o carro dela","Posse","","","","","",""
"en3.g2","A1","Agora, capacidade e perguntas","explicação","Posse","","my, your, his, her, its, our, their. Com nomes: 's.","","","","","","",""
"en4.q0","A2","A2: passado, futuro e comparação","completar","went","","Ontem fui ao cinema: Yesterday I （　） to the cinema.","erradas: go | gone | goed","","","","","",""
"en4.q1","A2","A2: passado, futuro e comparação","completar","Did","","Você viu o filme? （　） you see the film?","erradas: Do | Were | Was","","","","","",""
"en4.q2","A2","A2: passado, futuro e comparação","completar","didn't","","Não trabalhei ontem: I （　） work yesterday.","erradas: don't | wasn't | not","","","","","",""
"en4.q3","A2","A2: passado, futuro e comparação","completar","going to","","Vou viajar amanhã: I'm （　） travel tomorrow.","erradas: will | go to | going","","","","","",""
"en4.q4","A2","A2: passado, futuro e comparação","completar","bigger","","Maior que: （　） than","erradas: more big | biggest | big","","","","","",""
"en4.q5","A2","A2: passado, futuro e comparação","completar","many","","Quantos livros? How （　） books?","erradas: much | more | any","","","","","",""
"en4.q6","A2","A2: passado, futuro e comparação","completar","best","","O melhor: the （　）","erradas: better | goodest | most good","","","","","",""
"en4.q7","A2","A2: passado, futuro e comparação","montar a frase","I didn't work yesterday","","Não trabalhei ontem.","há outra ordem aceitável? · já aceitas também: Yesterday I didn't work","","","","","",""
"en4.q8","A2","A2: passado, futuro e comparação","montar a frase","I'm going to travel tomorrow","","Vou viajar amanhã.","há outra ordem aceitável? · já aceitas também: Tomorrow I'm going to travel","","","","","",""
"en4.g0.ex0","A2","A2: passado, futuro e comparação","exemplo","Yesterday I went to the cinema.","","Ontem fui ao cinema.","Past simple","","","","","",""
"en4.g0.ex1","A2","A2: passado, futuro e comparação","exemplo","I didn't work yesterday.","","Não trabalhei ontem.","Past simple","","","","","",""
"en4.g0","A2","A2: passado, futuro e comparação","explicação","Past simple","","Regulares recebem -ed. Irregulares: went, had, saw, did. Perguntas e negativas usam did.","","","","","","",""
"en4.g1.ex0","A2","A2: passado, futuro e comparação","exemplo","I'm going to travel tomorrow.","","Vou viajar amanhã.","going to e will","","","","","",""
"en4.g1","A2","A2: passado, futuro e comparação","explicação","going to e will","","going to: plano já feito. will: decisão do momento e previsão.","","","","","","",""
"en4.g2.ex0","A2","A2: passado, futuro e comparação","exemplo","This house is bigger than mine.","","Esta casa é maior que a minha.","Comparação e quantidade","","","","","",""
"en4.g2.ex1","A2","A2: passado, futuro e comparação","exemplo","How many books?","","Quantos livros?","Comparação e quantidade","","","","","",""
"en4.g2","A2","A2: passado, futuro e comparação","explicação","Comparação e quantidade","","bigger than, more interesting than, better; the best. many com contáveis; much com incontáveis.","","","","","","",""
"en5.q0","B1","B1: experiência, condição e conselho","completar","have lived","","Moro aqui há cinco anos: I （　） here for five years.","erradas: am living | live | has lived","","","","","",""
"en5.q1","B1","B1: experiência, condição e conselho","completar","ever","","Você já esteve em Londres? Have you （　） been to London?","erradas: never | since | for","","","","","",""
"en5.q2","B1","B1: experiência, condição e conselho","completar","will","","Se chover, fico em casa: If it rains, I （　） stay home.","erradas: would | did | am","","","","","",""
"en5.q3","B1","B1: experiência, condição e conselho","completar","had","","Se eu tivesse tempo, viajaria: If I （　） time, I would travel.","erradas: have | would have | has","","","","","",""
"en5.q4","B1","B1: experiência, condição e conselho","completar","should","","Você deveria descansar: You （　） rest.","erradas: shall | would | ought","","","","","",""
"en5.q5","B1","B1: experiência, condição e conselho","completar","give up","","Desistir:","erradas: get up | look for | find out","","","","","",""
"en5.q6","B1","B1: experiência, condição e conselho","completar","look for","","Procurar:","erradas: look at | give up | find out","","","","","",""
"en5.q7","B1","B1: experiência, condição e conselho","montar a frase","I have lived here for five years","","Moro aqui há cinco anos.","há outra ordem aceitável?","","","","","",""
"en5.q8","B1","B1: experiência, condição e conselho","montar a frase","If I had time I would travel","","Se eu tivesse tempo, viajaria.","há outra ordem aceitável? · já aceitas também: I would travel if I had time","","","","","",""
"en5.g0.ex0","B1","B1: experiência, condição e conselho","exemplo","I have lived here for five years.","","Moro aqui há cinco anos.","Present perfect","","","","","",""
"en5.g0.ex1","B1","B1: experiência, condição e conselho","exemplo","Have you ever been to London?","","Você já esteve em Londres?","Present perfect","","","","","",""
"en5.g0","B1","B1: experiência, condição e conselho","explicação","Present perfect","","have ou has + particípio: experiência e ação que começou no passado e continua. for indica duração; since, o início.","","","","","","",""
"en5.g1.ex0","B1","B1: experiência, condição e conselho","exemplo","If it rains, I will stay home.","","Se chover, fico em casa.","Condicionais","","","","","",""
"en5.g1.ex1","B1","B1: experiência, condição e conselho","exemplo","If I had time, I would travel.","","Se eu tivesse tempo, viajaria.","Condicionais","","","","","",""
"en5.g1","B1","B1: experiência, condição e conselho","explicação","Condicionais","","Real: if + presente, will. Hipotética: if + passado, would.","","","","","","",""
"en5.g2.ex0","B1","B1: experiência, condição e conselho","exemplo","You should rest.","","Você deveria descansar.","Modais e phrasal verbs","","","","","",""
"en5.g2.ex1","B1","B1: experiência, condição e conselho","exemplo","Don't give up.","","Não desista.","Modais e phrasal verbs","","","","","",""
"en5.g2","B1","B1: experiência, condição e conselho","explicação","Modais e phrasal verbs","","should (conselho), must e have to (obrigação), might (possibilidade). give up: desistir. look for: procurar. find out: descobrir.","","","","","","",""
"en6.q0","B2","B2: passiva, relato e relativas","completar","was","","A casa foi construída em 1900: The house （　） built in 1900.","erradas: is | has | were","","","","","",""
"en6.q1","B2","B2: passiva, relato e relativas","completar","was","","Ele disse que estava cansado: He said he （　） tired.","erradas: be | been | being","","","","","",""
"en6.q2","B2","B2: passiva, relato e relativas","completar","would have","","Se eu tivesse estudado, teria passado: If I had studied, I （　） passed.","erradas: will have | would | had","","","","","",""
"en6.q3","B2","B2: passiva, relato e relativas","completar","whose","","A mulher cujo carro foi roubado: the woman （　） car was stolen","erradas: who | which | that","","","","","",""
"en6.q4","B2","B2: passiva, relato e relativas","completar","Although","","Embora estivesse chovendo: （　） it was raining","erradas: However | Despite | Therefore","","","","","",""
"en6.q5","B2","B2: passiva, relato e relativas","completar","Despite","","Apesar da chuva: （　） the rain","erradas: Although | However | Because","","","","","",""
"en6.q6","B2","B2: passiva, relato e relativas","completar","therefore","","Portanto:","erradas: however | although | despite","","","","","",""
"en6.q7","B2","B2: passiva, relato e relativas","montar a frase","The house was built in 1900","","A casa foi construída em 1900.","há outra ordem aceitável?","","","","","",""
"en6.q8","B2","B2: passiva, relato e relativas","montar a frase","He said he was tired","","Ele disse que estava cansado.","há outra ordem aceitável?","","","","","",""
"en6.g0.ex0","B2","B2: passiva, relato e relativas","exemplo","The house was built in 1900.","","A casa foi construída em 1900.","Voz passiva","","","","","",""
"en6.g0","B2","B2: passiva, relato e relativas","explicação","Voz passiva","","be + particípio: is made, was built, has been done.","","","","","","",""
"en6.g1.ex0","B2","B2: passiva, relato e relativas","exemplo","He said he was tired.","","Ele disse que estava cansado.","Reported speech e third conditional","","","","","",""
"en6.g1.ex1","B2","B2: passiva, relato e relativas","exemplo","If I had studied, I would have passed.","","Se eu tivesse estudado, teria passado.","Reported speech e third conditional","","","","","",""
"en6.g1","B2","B2: passiva, relato e relativas","explicação","Reported speech e third conditional","","Ao relatar com verbo no passado (said), o verbo costuma recuar no tempo. Hipótese no passado: if + had + particípio, would have + particípio.","","","","","","",""
"en6.g2.ex0","B2","B2: passiva, relato e relativas","exemplo","the woman whose car was stolen","","a mulher cujo carro foi roubado","Relativas e conectores","","","","","",""
"en6.g2.ex1","B2","B2: passiva, relato e relativas","exemplo","Although it was raining, we went out.","","Embora estivesse chovendo, saímos.","Relativas e conectores","","","","","",""
"en6.g2","B2","B2: passiva, relato e relativas","explicação","Relativas e conectores","","who (pessoas), which (coisas), whose (cujo). although (embora), despite (apesar de), however (no entanto), therefore (portanto).","","","","","","",""
"en7.q0","C1","C1: ênfase e expressões","completar","have","","Nunca vi tal coisa: Never （　） I seen such a thing.","erradas: am | do | was","","","","","",""
"en7.q1","C1","C1: ênfase e expressões","completar","Had","","Se eu tivesse sabido (formal): （　） I known","erradas: Have | If | Did","","","","","",""
"en7.q2","C1","C1: ênfase e expressões","completar","muito fácil","","A piece of cake significa","erradas: um pedaço pequeno | uma sobremesa | um problema","","","","","",""
"en7.q3","C1","C1: ênfase e expressões","completar","muito raramente","","Once in a blue moon significa","erradas: à noite | uma vez por mês | com tristeza","","","","","",""
"en7.q4","C1","C1: ênfase e expressões","completar","indisposto","","Under the weather significa","erradas: debaixo de chuva | mal informado | com frio","","","","","",""
"en7.q5","C1","C1: ênfase e expressões","completar","What","","O que eu preciso é de tempo: （　） I need is time.","erradas: That | Which | It","","","","","",""
"en7.q6","C1","C1: ênfase e expressões","completar","who","","Foi a Ana que ligou: It was Ana （　） called.","erradas: what | whose | which","","","","","",""
"en7.q7","C1","C1: ênfase e expressões","montar a frase","Never have I seen such a thing","","Nunca vi tal coisa (com inversão, formal).","há outra ordem aceitável?","","","","","",""
"en7.q8","C1","C1: ênfase e expressões","montar a frase","What I need is time","","O que eu preciso é de tempo.","há outra ordem aceitável? · já aceitas também: Time is what I need","","","","","",""
"en7.g0.ex0","C1","C1: ênfase e expressões","exemplo","Never have I seen such a thing.","","Nunca vi tal coisa.","Inversão","","","","","",""
"en7.g0.ex1","C1","C1: ênfase e expressões","exemplo","Had I known, I would have come.","","Se eu tivesse sabido, teria vindo.","Inversão","","","","","",""
"en7.g0","C1","C1: ênfase e expressões","explicação","Inversão","","Com never ou not only no início da oração, e em condicionais formais sem if, o auxiliar vem antes do sujeito.","","","","","","",""
"en7.g1.ex0","C1","C1: ênfase e expressões","exemplo","What I need is time.","","O que eu preciso é de tempo.","Frases clivadas","","","","","",""
"en7.g1.ex1","C1","C1: ênfase e expressões","exemplo","It was Ana who called.","","Foi a Ana que ligou.","Frases clivadas","","","","","",""
"en7.g1","C1","C1: ênfase e expressões","explicação","Frases clivadas","","what … is e it was … who destacam uma parte da frase.","","","","","","",""
"en7.g2.ex0","C1","C1: ênfase e expressões","exemplo","The test was a piece of cake.","","A prova foi muito fácil.","Expressões idiomáticas","","","","","",""
"en7.g2","C1","C1: ênfase e expressões","explicação","Expressões idiomáticas","","a piece of cake: muito fácil. once in a blue moon: muito raramente. under the weather: indisposto. break the ice: quebrar o gelo.","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Hi! My name is Ana. What's your name?","","Oi! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","I'm Pedro. Nice to meet you.","","Sou o Pedro. Prazer em conhecê-la.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Where are you from?","","De onde você é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","I'm from Brazil. And you?","","Sou do Brasil. E você?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","I'm from Australia. What do you do?","","Sou da Austrália. O que você faz?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","I'm a student. I study computer science.","","Sou estudante. Estudo ciência da computação.","fala B","","","","","",""
"dlg1.0","A1","No café","diálogo","Hello, what can I get you?","","Olá, o que vai querer?","fala A","","","","","",""
"dlg1.1","A1","No café","diálogo","A coffee and a sandwich, please.","","Um café e um sanduíche, por favor.","fala B","","","","","",""
"dlg1.2","A1","No café","diálogo","For here or to go?","","Para comer aqui ou para levar?","fala A","","","","","",""
"dlg1.3","A1","No café","diálogo","For here. How much is it?","","Para comer aqui. Quanto é?","fala B","","","","","",""
"dlg1.4","A1","No café","diálogo","That's eight dollars.","","São oito dólares.","fala A","","","","","",""
"dlg1.5","A1","No café","diálogo","Here you are. Thank you!","","Aqui está. Obrigado!","fala B","","","","","",""
"deck.voc.hello","A1","Primeiras palavras","palavra","hello","","olá","","","","","","",""
"deck.voc.thanks","A1","Primeiras palavras","palavra","thanks","","obrigado","","","","","","",""
"deck.voc.please","A1","Primeiras palavras","palavra","please","","por favor","","","","","","",""
"deck.voc.yes","A1","Primeiras palavras","palavra","yes","","sim","","","","","","",""
"deck.voc.no","A1","Primeiras palavras","palavra","no","","não","","","","","","",""
"deck.voc.house","A1","Primeiras palavras","palavra","house","","casa","","","","","","",""
"deck.voc.water","A1","Primeiras palavras","palavra","water","","água","","","","","","",""
"deck.voc.bread","A1","Primeiras palavras","palavra","bread","","pão","","","","","","",""
"deck.voc.friend","A1","Primeiras palavras","palavra","friend","","amigo","","","","","","",""
"deck.voc.work","A1","Primeiras palavras","palavra","work","","trabalho","","","","","","",""
"deck.voc.school","A1","Primeiras palavras","palavra","school","","escola","","","","","","",""
"deck.voc.today","A1","Primeiras palavras","palavra","today","","hoje","","","","","","",""
"deck.voc.tomorrow","A1","Primeiras palavras","palavra","tomorrow","","amanhã","","","","","","",""
"deck.voc.yesterday","A1","Primeiras palavras","palavra","yesterday","","ontem","","","","","","",""
"deck.voc.street","A1","Primeiras palavras","palavra","street","","rua","","","","","","",""
"deck.voc.money","A1","Primeiras palavras","palavra","money","","dinheiro","","","","","","",""
"deck.voc.time","A1","Primeiras palavras","palavra","time","","tempo","","","","","","",""
"deck.voc.child","A1","Primeiras palavras","palavra","child","","criança","","","","","","",""
"deck.voc.woman","A1","Primeiras palavras","palavra","woman","","mulher","","","","","","",""
"deck.voc.man","A1","Primeiras palavras","palavra","man","","homem","","","","","","",""
"deck.voc.city","A1","Primeiras palavras","palavra","city","","cidade","","","","","","",""
"deck.voc.book","A1","Primeiras palavras","palavra","book","","livro","","","","","","",""
"deck.voc.car","A1","Primeiras palavras","palavra","car","","carro","","","","","","",""
"deck.voc.but","A1","Primeiras palavras","palavra","but","","mas","","","","","","",""
"deck.voc-A2.breakfast","A2","Vocabulário A2","palavra","breakfast","","café da manhã","","","","","","",""
"deck.voc-A2.dinner","A2","Vocabulário A2","palavra","dinner","","jantar","","","","","","",""
"deck.voc-A2.neighborhood","A2","Vocabulário A2","palavra","neighborhood","","bairro","","","","","","",""
"deck.voc-A2.shop","A2","Vocabulário A2","palavra","shop","","loja","","","","","","",""
"deck.voc-A2.ticket","A2","Vocabulário A2","palavra","ticket","","passagem, ingresso","","","","","","",""
"deck.voc-A2.trip","A2","Vocabulário A2","palavra","trip","","viagem","","","","","","",""
"deck.voc-A2.holiday","A2","Vocabulário A2","palavra","holiday","","férias, feriado","","","","","","",""
"deck.voc-A2.kitchen","A2","Vocabulário A2","palavra","kitchen","","cozinha","","","","","","",""
"deck.voc-A2.left","A2","Vocabulário A2","palavra","left","","esquerda","","","","","","",""
"deck.voc-A2.right","A2","Vocabulário A2","palavra","right","","direita","","","","","","",""
"deck.voc-A2.near","A2","Vocabulário A2","palavra","near","","perto","","","","","","",""
"deck.voc-A2.far","A2","Vocabulário A2","palavra","far","","longe","","","","","","",""
"deck.voc-B1.development","B1","Vocabulário B1","palavra","development","","desenvolvimento","","","","","","",""
"deck.voc-B1.company","B1","Vocabulário B1","palavra","company","","empresa","","","","","","",""
"deck.voc-B1.salary","B1","Vocabulário B1","palavra","salary","","salário","","","","","","",""
"deck.voc-B1.tool","B1","Vocabulário B1","palavra","tool","","ferramenta","","","","","","",""
"deck.voc-B1.advice","B1","Vocabulário B1","palavra","advice","","conselho","","","","","","",""
"deck.voc-B1.success","B1","Vocabulário B1","palavra","success","","sucesso","","","","","","",""
"deck.voc-B1.failure","B1","Vocabulário B1","palavra","failure","","fracasso","","","","","","",""
"deck.voc-B1.achieve","B1","Vocabulário B1","palavra","achieve","","alcançar, conseguir","","","","","","",""
"deck.voc-B1.maybe","B1","Vocabulário B1","palavra","maybe","","talvez","","","","","","",""
"deck.voc-B1.still","B1","Vocabulário B1","palavra","still","","ainda","","","","","","",""
"deck.voc-B1.besides","B1","Vocabulário B1","palavra","besides","","além disso","","","","","","",""
"deck.voc-B1.actually","B1","Vocabulário B1","palavra","actually","","na verdade","","","","","","",""
"deck.voc-B2.challenge","B2","Vocabulário B2","palavra","challenge","","desafio","","","","","","",""
"deck.voc-B2.deadline","B2","Vocabulário B2","palavra","deadline","","prazo","","","","","","",""
"deck.voc-B2.field","B2","Vocabulário B2","palavra","field","","área, campo","","","","","","",""
"deck.voc-B2.sustainable","B2","Vocabulário B2","palavra","sustainable","","sustentável","","","","","","",""
"deck.voc-B2.seize","B2","Vocabulário B2","palavra","seize","","aproveitar, agarrar","","","","","","",""
"deck.voc-B2.highlight","B2","Vocabulário B2","palavra","highlight","","destacar","","","","","","",""
"deck.voc-B2.raise","B2","Vocabulário B2","palavra","raise","","levantar (uma questão)","","","","","","",""
"deck.voc-B2.reject","B2","Vocabulário B2","palavra","reject","","rejeitar","","","","","","",""
"deck.voc-B2.requirement","B2","Vocabulário B2","palavra","requirement","","requisito","","","","","","",""
"deck.voc-B2.nevertheless","B2","Vocabulário B2","palavra","nevertheless","","não obstante","","","","","","",""
"deck.voc-B2.barely","B2","Vocabulário B2","palavra","barely","","mal, quase não","","","","","","",""
"deck.voc-B2.often","B2","Vocabulário B2","palavra","often","","com frequência","","","","","","",""
"deck.voc-C1.nuance","C1","Vocabulário C1","palavra","nuance","","nuance","","","","","","",""
"deck.voc-C1.outcome","C1","Vocabulário C1","palavra","outcome","","resultado, desfecho","","","","","","",""
"deck.voc-C1.surge","C1","Vocabulário C1","palavra","surge","","aumento súbito","","","","","","",""
"deck.voc-C1.endeavor","C1","Vocabulário C1","palavra","endeavor","","empenho, empreendimento","","","","","","",""
"deck.voc-C1.circumvent","C1","Vocabulário C1","palavra","circumvent","","contornar","","","","","","",""
"deck.voc-C1.undermine","C1","Vocabulário C1","palavra","undermine","","minar, enfraquecer","","","","","","",""
"deck.voc-C1.pressing","C1","Vocabulário C1","palavra","pressing","","premente","","","","","","",""
"deck.voc-C1.trivial","C1","Vocabulário C1","palavra","trivial","","trivial","","","","","","",""
"deck.voc-C1.erstwhile","C1","Vocabulário C1","palavra","erstwhile","","de outrora","","","","","","",""
"deck.voc-C1.in the wake of","C1","Vocabulário C1","palavra","in the wake of","","na esteira de","","","","","","",""
"deck.voc-C1.on behalf of","C1","Vocabulário C1","palavra","on behalf of","","em nome de","","","","","","",""
"deck.voc-C1.hence","C1","Vocabulário C1","palavra","hence","","portanto","","","","","","",""
"alfa.en-son1.th de think","A1","Alfabeto e pronúncia: Sons que não existem em português","alfabetização","th de think","língua entre os dentes, só com sopro","think: pensar","","","","","","",""
"alfa.en-son1.th de this","A1","Alfabeto e pronúncia: Sons que não existem em português","alfabetização","th de this","língua entre os dentes, com voz","this: este","","","","","","",""
"alfa.en-son1.r","A1","Alfabeto e pronúncia: Sons que não existem em português","alfabetização","r","língua enrolada para trás, sem vibrar","red: vermelho","","","","","","",""
"alfa.en-son1.h","A1","Alfabeto e pronúncia: Sons que não existem em português","alfabetização","h","sopro leve, como o r de rato na maior parte do Brasil","house: casa","","","","","","",""
"alfa.en-son1.w","A1","Alfabeto e pronúncia: Sons que não existem em português","alfabetização","w","u breve","water: água","","","","","","",""
"alfa.en-son1.ng","A1","Alfabeto e pronúncia: Sons que não existem em português","alfabetização","ng","nasal no fundo da boca, sem soltar o g","sing: cantar","","","","","","",""
"alfa.en-son2.ee, ea","A1","Alfabeto e pronúncia: Vogais e letras mudas","alfabetização","ee, ea","i longo","see: ver","","","","","","",""
"alfa.en-son2.i de sit","A1","Alfabeto e pronúncia: Vogais e letras mudas","alfabetização","i de sit","entre i e ê, breve","sit: sentar","","","","","","",""
"alfa.en-son2.a de cat","A1","Alfabeto e pronúncia: Vogais e letras mudas","alfabetização","a de cat","entre a e é","cat: gato","","","","","","",""
"alfa.en-son2.u de cup","A1","Alfabeto e pronúncia: Vogais e letras mudas","alfabetização","u de cup","â breve","cup: xícara","","","","","","",""
"alfa.en-son2.-ed","A1","Alfabeto e pronúncia: Vogais e letras mudas","alfabetização","-ed","t, d ou id, conforme o som anterior","worked: trabalhou","","","","","","",""
"alfa.en-son2.kn-","A1","Alfabeto e pronúncia: Vogais e letras mudas","alfabetização","kn-","o k não soa","know: saber","","","","","","",""
"cult.en-c1","","Língua e sociedade","nota cultural","","","Uma língua global: O inglês tem mais falantes como segunda língua do que como língua materna, e serve de língua comum na ciência, na aviação e na internet. É uma língua germânica que recebeu grande parte do vocabulário do francês e do latim, o que explica pares como freedom e liberty.","","","","","","",""
"cult.en-c2","","Língua e sociedade","nota cultural","","","Polidez e falsos amigos: Pedidos diretos soam rudes: usa-se please, could you e would you mind. Falsos amigos para o brasileiro: actually é na verdade, pretend é fingir, push é empurrar, parents são os pais e college é faculdade.","","","","","","",""
"cult.en-c3","","Regiões","nota cultural","","","Britânico, americano e os outros: As diferenças aparecem na grafia (colour e color), no vocabulário (lift e elevator, flat e apartment) e na pronúncia do r. Austrália, Irlanda, Índia, Nigéria e África do Sul têm variedades próprias, todas legítimas.","","","","","","",""
"cult.en-c4","","Folclore","nota cultural","","","Lendas e festas: O rei Arthur e Robin Hood são as lendas inglesas mais conhecidas. O Halloween vem da festa celta de Samhain. Nos Estados Unidos, o Thanksgiving, na quarta quinta-feira de novembro, reúne as famílias; no Reino Unido, em 5 de novembro, a Noite de Guy Fawkes tem fogueiras e fogos.","","","","","","",""
"cult.en-c5","","Religião","nota cultural","","","A Reforma inglesa e a Bíblia do rei Jaime: Em 1534, Henrique VIII rompeu com Roma e se declarou chefe da Igreja na Inglaterra, origem da Igreja Anglicana. A Bíblia do rei Jaime, de 1611, deixou no inglês expressões usadas até hoje, como the salt of the earth.","","","","","","",""
"cult.en-c6","","História","nota cultural","","","De 1066 ao mundo: Os anglo-saxões levaram a língua à Grã-Bretanha a partir do século V. A conquista normanda de 1066 trouxe o francês para a corte e a justiça. Shakespeare escreveu por volta de 1600. O Império Britânico e a independência dos Estados Unidos, em 1776, espalharam o inglês pelo mundo.","","","","","","",""
```
