# Auditoria do conteúdo de francês do Kanmon

Você vai auditar o material de uma ferramenta de ensino de francês para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 215 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 215.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"fr1.q0","A1","Cumprimentos e être","completar","suis","","Eu sou estudante: Je （　） étudiant.","erradas: es | est | sommes","","","","","",""
"fr1.q1","A1","Cumprimentos e être","completar","sommes","","Nós somos brasileiros: Nous （　） brésiliens.","erradas: sont | êtes | suis","","","","","",""
"fr1.q2","A1","Cumprimentos e être","completar","l'","","A escola: （　）école","erradas: la | le | les","","","","","",""
"fr1.q3","A1","Cumprimentos e être","completar","les","","Os amigos: （　） amis","erradas: le | la | l'","","","","","",""
"fr1.q4","A1","Cumprimentos e être","completar","appelle","","Eu me chamo Ana: Je m'（　） Ana.","erradas: appelles | appelons | appeler","","","","","",""
"fr1.q5","A1","Cumprimentos e être","completar","vous","","Para falar com um adulto desconhecido, usa-se","erradas: tu | il | on","","","","","",""
"fr1.q6","A1","Cumprimentos e être","montar a frase","Je suis brésilien","","Eu sou brasileiro.","há outra ordem aceitável?","","","","","",""
"fr1.q7","A1","Cumprimentos e être","montar a frase","Je m'appelle Ana","","Eu me chamo Ana.","há outra ordem aceitável?","","","","","",""
"fr1.g0.ex0","A1","Cumprimentos e être","exemplo","Bonjour ! Comment ça va ?","","Olá! Como vai?","Cumprimentos e apresentação","","","","","",""
"fr1.g0.ex1","A1","Cumprimentos e être","exemplo","Je m'appelle Ana.","","Eu me chamo Ana.","Cumprimentos e apresentação","","","","","",""
"fr1.g0","A1","Cumprimentos e être","explicação","Cumprimentos e apresentação","","Bonjour vale da manhã ao fim da tarde; Bonsoir, para a noite; Salut é informal.","","","","","","",""
"fr1.g1.ex0","A1","Cumprimentos e être","exemplo","Je suis étudiant.","","Sou estudante.","Verbo être","","","","","",""
"fr1.g1.ex1","A1","Cumprimentos e être","exemplo","Nous sommes brésiliens.","","Somos brasileiros.","Verbo être","","","","","",""
"fr1.g1","A1","Cumprimentos e être","explicação","Verbo être","","je suis, tu es, il ou elle est, nous sommes, vous êtes, ils ou elles sont. O pronome é obrigatório.","","","","","","",""
"fr1.g2.ex0","A1","Cumprimentos e être","exemplo","le livre, la maison, l'école","","o livro, a casa, a escola","Artigos, tu e vous","","","","","",""
"fr1.g2.ex1","A1","Cumprimentos e être","exemplo","Vous êtes professeur ?","","O senhor é professor?","Artigos, tu e vous","","","","","",""
"fr1.g2","A1","Cumprimentos e être","explicação","Artigos, tu e vous","","le, la, l' (antes de vogal ou h mudo), les; un, une, des. tu é informal; vous é formal ou plural.","","","","","","",""
"fr2.q0","A1","Presente, avoir e negação","completar","ai","","Tenho vinte anos: J'（　） vingt ans.","erradas: suis | as | a","","","","","",""
"fr2.q1","A1","Presente, avoir e negação","completar","parlons","","Nós falamos francês: Nous （　） français.","erradas: parlez | parlent | parle","","","","","",""
"fr2.q2","A1","Presente, avoir e negação","completar","pas","","Eu não falo alemão: Je ne parle （　） allemand.","erradas: non | ne | rien","","","","","",""
"fr2.q3","A1","Presente, avoir e negação","completar","au","","Vou ao cinema: Je vais （　） cinéma.","erradas: à la | à le | aux","","","","","",""
"fr2.q4","A1","Presente, avoir e negação","completar","ont","","Eles têm um cachorro: Ils （　） un chien.","erradas: sont | a | avons","","","","","",""
"fr2.q5","A1","Presente, avoir e negação","completar","parlez","","O senhor fala inglês? Vous （　） anglais ?","erradas: parles | parlons | parlent","","","","","",""
"fr2.q6","A1","Presente, avoir e negação","montar a frase","Je ne parle pas allemand","","Eu não falo alemão.","há outra ordem aceitável?","","","","","",""
"fr2.q7","A1","Presente, avoir e negação","montar a frase","J'ai vingt ans","","Tenho vinte anos.","há outra ordem aceitável?","","","","","",""
"fr2.g0.ex0","A1","Presente, avoir e negação","exemplo","J'ai vingt ans.","","Tenho vinte anos.","Verbo avoir","","","","","",""
"fr2.g0.ex1","A1","Presente, avoir e negação","exemplo","Ils ont un chien.","","Eles têm um cachorro.","Verbo avoir","","","","","",""
"fr2.g0","A1","Presente, avoir e negação","explicação","Verbo avoir","","j'ai, tu as, il a, nous avons, vous avez, ils ont. A idade se diz com avoir.","","","","","","",""
"fr2.g1.ex0","A1","Presente, avoir e negação","exemplo","Nous parlons français.","","Falamos francês.","Verbos em -er e negação","","","","","",""
"fr2.g1.ex1","A1","Presente, avoir e negação","exemplo","Je ne parle pas allemand.","","Não falo alemão.","Verbos em -er e negação","","","","","",""
"fr2.g1","A1","Presente, avoir e negação","explicação","Verbos em -er e negação","","je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. A negação envolve o verbo: ne … pas. Antes de vogal, ne vira n': je n'ai pas.","","","","","","",""
"fr2.g2.ex0","A1","Presente, avoir e negação","exemplo","Je vais au cinéma.","","Vou ao cinema.","aller e as contrações com à","","","","","",""
"fr2.g2.ex1","A1","Presente, avoir e negação","exemplo","Elle va à la plage.","","Ela vai à praia.","aller e as contrações com à","","","","","",""
"fr2.g2","A1","Presente, avoir e negação","explicação","aller e as contrações com à","","je vais, tu vas, il ou elle va, nous allons, vous allez, ils ou elles vont. à + le = au; à + les = aux.","","","","","","",""
"fr3.q0","A1","Perguntas, gostos e partitivos","completar","Où","","Onde você mora? （　） habites-tu ?","erradas: Quand | Comment | Combien","","","","","",""
"fr3.q1","A1","Perguntas, gostos e partitivos","completar","le","","Gosto de café: J'aime （　） café.","erradas: du | de | un","","","","","",""
"fr3.q2","A1","Perguntas, gostos e partitivos","completar","de l'","","Bebo água: Je bois （　）eau.","erradas: du | de la | des","","","","","",""
"fr3.q3","A1","Perguntas, gostos e partitivos","completar","de","","Não bebo café: Je ne bois pas （　） café.","erradas: du | le | des","","","","","",""
"fr3.q4","A1","Perguntas, gostos e partitivos","completar","ma","","Minha irmã: （　） sœur","erradas: mon | mes | sa","","","","","",""
"fr3.q5","A1","Perguntas, gostos e partitivos","completar","mon","","Minha amiga: （　） amie","erradas: ma | mes | m' · nota: Antes de vogal, o feminino usa mon.","","","","","",""
"fr3.q6","A1","Perguntas, gostos e partitivos","montar a frase","Est-ce que tu parles français","","Você fala francês?","há outra ordem aceitável?","","","","","",""
"fr3.q7","A1","Perguntas, gostos e partitivos","montar a frase","J'aime le café","","Gosto de café.","há outra ordem aceitável?","","","","","",""
"fr3.g0.ex0","A1","Perguntas, gostos e partitivos","exemplo","Est-ce que tu parles français ?","","Você fala francês?","Perguntas","","","","","",""
"fr3.g0.ex1","A1","Perguntas, gostos e partitivos","exemplo","Où habites-tu ?","","Onde você mora?","Perguntas","","","","","",""
"fr3.g0","A1","Perguntas, gostos e partitivos","explicação","Perguntas","","est-ce que abre a pergunta de sim ou não. où (onde), quand (quando), comment (como), pourquoi (por que), combien (quanto).","","","","","","",""
"fr3.g1.ex0","A1","Perguntas, gostos e partitivos","exemplo","J'aime le café.","","Gosto de café.","Gostar e o partitivo","","","","","",""
"fr3.g1.ex1","A1","Perguntas, gostos e partitivos","exemplo","Je bois de l'eau. Je ne bois pas de café.","","Bebo água. Não bebo café.","Gostar e o partitivo","","","","","",""
"fr3.g1","A1","Perguntas, gostos e partitivos","explicação","Gostar e o partitivo","","aimer pede artigo definido. Quantidade indefinida pede du, de la, de l', des; na negação, o partitivo normalmente vira de (je ne bois pas de café), mas continua du, de la, de l' depois de être (ce n'est pas du café).","","","","","","",""
"fr3.g2.ex0","A1","Perguntas, gostos e partitivos","exemplo","ma sœur, mon ami, mon amie","","minha irmã, meu amigo, minha amiga","Possessivos","","","","","",""
"fr3.g2","A1","Perguntas, gostos e partitivos","explicação","Possessivos","","mon, ma, mes; ton, ta, tes; son, sa, ses. Antes de feminino que começa por vogal usa-se mon, ton, son.","","","","","","",""
"fr4.q0","A2","A2: passado e futuro próximo","completar","ai mangé","","Ontem comi uma pizza: Hier, j'（　） une pizza.","erradas: suis mangé | mangeais | vais manger","","","","","",""
"fr4.q1","A2","A2: passado e futuro próximo","completar","est allée","","Ela foi a Paris: Elle （　） à Paris.","erradas: a allé | est allé | a allée","","","","","",""
"fr4.q2","A2","A2: passado e futuro próximo","completar","étais","","Quando eu era pequeno: Quand j'（　） petit","erradas: ai été | suis | serai","","","","","",""
"fr4.q3","A2","A2: passado e futuro próximo","completar","vais","","Vou partir amanhã: Je （　） partir demain.","erradas: suis | ai | irai","","","","","",""
"fr4.q4","A2","A2: passado e futuro próximo","completar","fait","","Fizemos os deveres: Nous avons （　） les devoirs.","erradas: faire | faisons | fais","","","","","",""
"fr4.q5","A2","A2: passado e futuro próximo","completar","sont","","Eles chegaram: Ils （　） arrivés.","erradas: ont | est | avons","","","","","",""
"fr4.q6","A2","A2: passado e futuro próximo","montar a frase","Hier j'ai mangé une pizza","","Ontem comi uma pizza.","há outra ordem aceitável? · já aceitas também: J'ai mangé une pizza hier","","","","","",""
"fr4.q7","A2","A2: passado e futuro próximo","montar a frase","Je vais partir demain","","Vou partir amanhã.","há outra ordem aceitável? · já aceitas também: Demain je vais partir","","","","","",""
"fr4.g0.ex0","A2","A2: passado e futuro próximo","exemplo","Hier, j'ai mangé une pizza.","","Ontem comi uma pizza.","Passé composé","","","","","",""
"fr4.g0.ex1","A2","A2: passado e futuro próximo","exemplo","Elle est allée à Paris.","","Ela foi a Paris.","Passé composé","","","","","",""
"fr4.g0","A2","A2: passado e futuro próximo","explicação","Passé composé","","avoir + particípio: j'ai mangé. Os verbos de movimento do grupo aller, venir, arriver, partir, entrer, sortir, etc. e os reflexivos usam être, e o particípio concorda: elle est allée. Outros verbos de movimento, como courir, voyager e nager, usam avoir.","","","","","","",""
"fr4.g1.ex0","A2","A2: passado e futuro próximo","exemplo","Quand j'étais petit, je jouais dans la rue.","","Quando eu era pequeno, brincava na rua.","Imparfait","","","","","",""
"fr4.g1","A2","A2: passado e futuro próximo","explicação","Imparfait","","Descrição e hábito no passado: je parlais, j'étais, j'avais.","","","","","","",""
"fr4.g2.ex0","A2","A2: passado e futuro próximo","exemplo","Je vais partir demain.","","Vou partir amanhã.","Futur proche","","","","","",""
"fr4.g2","A2","A2: passado e futuro próximo","explicação","Futur proche","","aller + infinitivo.","","","","","","",""
"fr5.q0","B1","B1: futuro, hipótese e subjuntivo","completar","irai","","Amanhã irei a Lyon: Demain, j'（　） à Lyon.","erradas: irais | allais | suis allé","","","","","",""
"fr5.q1","B1","B1: futuro, hipótese e subjuntivo","completar","voudrais","","Eu queria um café, por favor: Je （　） un café, s'il vous plaît.","erradas: voudrai | voudra | vouloir","","","","","",""
"fr5.q2","B1","B1: futuro, hipótese e subjuntivo","completar","avais","","Se eu tivesse tempo, viajaria: Si j'（　） le temps, je voyagerais.","erradas: aurais | ai | aurai","","","","","",""
"fr5.q3","B1","B1: futuro, hipótese e subjuntivo","completar","y","","Vou lá: J'（　） vais.","erradas: en | le | lui","","","","","",""
"fr5.q4","B1","B1: futuro, hipótese e subjuntivo","completar","en","","Quero dois: J'（　） veux deux.","erradas: y | les | leur","","","","","",""
"fr5.q5","B1","B1: futuro, hipótese e subjuntivo","completar","viennes","","É preciso que você venha: Il faut que tu （　）.","erradas: viens | viendras | venir","","","","","",""
"fr5.q6","B1","B1: futuro, hipótese e subjuntivo","montar a frase","Il faut que tu viennes","","É preciso que você venha.","há outra ordem aceitável?","","","","","",""
"fr5.q7","B1","B1: futuro, hipótese e subjuntivo","montar a frase","J'en veux deux","","Quero dois.","há outra ordem aceitável?","","","","","",""
"fr5.g0.ex0","B1","B1: futuro, hipótese e subjuntivo","exemplo","Demain, j'irai à Lyon.","","Amanhã irei a Lyon.","Futur simple e conditionnel","","","","","",""
"fr5.g0.ex1","B1","B1: futuro, hipótese e subjuntivo","exemplo","Si j'avais le temps, je voyagerais.","","Se eu tivesse tempo, viajaria.","Futur simple e conditionnel","","","","","",""
"fr5.g0","B1","B1: futuro, hipótese e subjuntivo","explicação","Futur simple e conditionnel","","je parlerai, j'irai, je serai. Condicional: je voudrais, j'aimerais. Hipótese: si + imparfait + conditionnel.","","","","","","",""
"fr5.g1.ex0","B1","B1: futuro, hipótese e subjuntivo","exemplo","J'y vais.","","Vou lá.","Pronomes y e en","","","","","",""
"fr5.g1.ex1","B1","B1: futuro, hipótese e subjuntivo","exemplo","J'en veux deux.","","Quero dois.","Pronomes y e en","","","","","",""
"fr5.g1","B1","B1: futuro, hipótese e subjuntivo","explicação","Pronomes y e en","","y substitui um lugar ou à + coisa. en substitui de + coisa ou uma quantidade.","","","","","","",""
"fr5.g2.ex0","B1","B1: futuro, hipótese e subjuntivo","exemplo","Il faut que tu viennes.","","É preciso que você venha.","Subjonctif","","","","","",""
"fr5.g2","B1","B1: futuro, hipótese e subjuntivo","explicação","Subjonctif","","O subjuntivo aparece depois de il faut que e de vouloir que quando os sujeitos são diferentes: il faut que tu viennes, je veux qu'il vienne. Com o mesmo sujeito usa-se o infinitivo: je veux venir, il faut partir.","","","","","","",""
"fr6.q0","B2","B2: hipótese no passado e relativos","completar","avais","","Se eu soubesse, teria vindo: Si j'（　） su, je serais venu.","erradas: aurais | ai | avoir","","","","","",""
"fr6.q1","B2","B2: hipótese no passado e relativos","completar","dont","","O livro de que te falei: le livre （　） je t'ai parlé","erradas: que | qui | où","","","","","",""
"fr6.q2","B2","B2: hipótese no passado e relativos","completar","où","","A cidade onde nasci: la ville （　） je suis né","erradas: dont | que | qui","","","","","",""
"fr6.q3","B2","B2: hipótese no passado e relativos","completar","qui","","O homem que fala: l'homme （　） parle","erradas: que | dont | où","","","","","",""
"fr6.q4","B2","B2: hipótese no passado e relativos","completar","Bien qu'","","Embora esteja cansado: （　） il soit fatigué","erradas: Parce qu' | Puisqu' | Dès qu'","","","","","",""
"fr6.q5","B2","B2: hipótese no passado e relativos","completar","en travaillant","","Aprendo trabalhando: J'apprends （　）.","erradas: à travailler | travaillé | pour travaille","","","","","",""
"fr6.q6","B2","B2: hipótese no passado e relativos","completar","cependant","","No entanto:","erradas: donc | parce que | puisque","","","","","",""
"fr6.q7","B2","B2: hipótese no passado e relativos","montar a frase","Si j'avais su je serais venu","","Se eu soubesse, teria vindo.","há outra ordem aceitável? · já aceitas também: Je serais venu si j'avais su","","","","","",""
"fr6.q8","B2","B2: hipótese no passado e relativos","montar a frase","C'est le livre dont je t'ai parlé","","É o livro de que te falei.","há outra ordem aceitável?","","","","","",""
"fr6.g0.ex0","B2","B2: hipótese no passado e relativos","exemplo","Si j'avais su, je serais venu.","","Se eu soubesse, teria vindo.","Hipótese no passado","","","","","",""
"fr6.g0","B2","B2: hipótese no passado e relativos","explicação","Hipótese no passado","","si + plus-que-parfait + conditionnel passé.","","","","","","",""
"fr6.g1.ex0","B2","B2: hipótese no passado e relativos","exemplo","C'est le livre dont je t'ai parlé.","","É o livro de que te falei.","Pronomes relativos","","","","","",""
"fr6.g1.ex1","B2","B2: hipótese no passado e relativos","exemplo","la ville où je suis né","","a cidade onde nasci","Pronomes relativos","","","","","",""
"fr6.g1","B2","B2: hipótese no passado e relativos","explicação","Pronomes relativos","","qui: sujeito. que: objeto. dont: de que, cujo. où: onde, quando.","","","","","","",""
"fr6.g2.ex0","B2","B2: hipótese no passado e relativos","exemplo","J'apprends en travaillant.","","Aprendo trabalhando.","Gérondif e conectores","","","","","",""
"fr6.g2.ex1","B2","B2: hipótese no passado e relativos","exemplo","Bien qu'il soit fatigué, il travaille.","","Embora esteja cansado, ele trabalha.","Gérondif e conectores","","","","","",""
"fr6.g2","B2","B2: hipótese no passado e relativos","explicação","Gérondif e conectores","","en + particípio presente: modo ou simultaneidade. cependant (no entanto), bien que + subjuntivo (embora), donc (portanto).","","","","","","",""
"fr7.q0","C1","C1: registros e expressões","completar","faltar a um encontro marcado","","Poser un lapin significa","erradas: dar um coelho de presente | fazer uma pergunta difícil | enganar no preço","","","","","",""
"fr7.q1","C1","C1: registros e expressões","completar","estar deprimido","","Avoir le cafard significa","erradas: ter barata em casa | estar com fome | estar atrasado","","","","","",""
"fr7.q2","C1","C1: registros e expressões","completar","desmaiar","","Tomber dans les pommes significa","erradas: cair da macieira | apaixonar-se | tropeçar","","","","","",""
"fr7.q3","C1","C1: registros e expressões","completar","fut","","Ele foi (passé simple): il （　）","erradas: était | a été | sera","","","","","",""
"fr7.q4","C1","C1: registros e expressões","completar","parte","","Antes que ele parta: avant qu'il ne （　）","erradas: part | partira | partait","","","","","",""
"fr7.q5","C1","C1: registros e expressões","completar","trabalho","","Na fala informal, boulot quer dizer","erradas: bola | padaria | bagunça","","","","","",""
"fr7.q6","C1","C1: registros e expressões","completar","carro","","Na fala informal, bagnole quer dizer","erradas: banheira | mala | bagagem","","","","","",""
"fr7.q7","C1","C1: registros e expressões","montar a frase","Il m'a posé un lapin","","Ele me deixou esperando.","há outra ordem aceitável?","","","","","",""
"fr7.q8","C1","C1: registros e expressões","montar a frase","Avant qu'il ne parte","","Antes que ele parta.","há outra ordem aceitável?","","","","","",""
"fr7.g0.ex0","C1","C1: registros e expressões","exemplo","Il fut roi pendant dix ans.","","Ele foi rei durante dez anos.","Passé simple","","","","","",""
"fr7.g0","C1","C1: registros e expressões","explicação","Passé simple","","Tempo da narrativa escrita: il fut, elle alla, ils dirent. Na fala, usa-se o passé composé.","","","","","","",""
"fr7.g1.ex0","C1","C1: registros e expressões","exemplo","Appelle-le avant qu'il ne parte.","","Ligue para ele antes que ele parta.","ne expletivo","","","","","",""
"fr7.g1","C1","C1: registros e expressões","explicação","ne expletivo","","Depois de avant que e à moins que, a escrita cuidada põe um ne sem valor negativo.","","","","","","",""
"fr7.g2.ex0","C1","C1: registros e expressões","exemplo","Il m'a posé un lapin.","","Ele me deixou esperando.","Expressões e fala informal","","","","","",""
"fr7.g2","C1","C1: registros e expressões","explicação","Expressões e fala informal","","poser un lapin: faltar a um encontro marcado. avoir le cafard: estar deprimido. tomber dans les pommes: desmaiar. Fala informal: boulot (trabalho), bouquin (livro), bagnole (carro).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Bonjour ! Je m'appelle Ana. Et vous ?","","Olá! Eu me chamo Ana. E o senhor?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Je m'appelle Pedro. Enchanté.","","Eu me chamo Pedro. Prazer.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Vous venez d'où ?","","De onde o senhor vem?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Je viens du Brésil. Et vous ?","","Venho do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Je suis française. Vous parlez bien français !","","Sou francesa. O senhor fala bem francês!","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Merci, j'apprends depuis un an.","","Obrigado, estou aprendendo há um ano.","fala B","","","","","",""
"dlg1.0","A1","No café","diálogo","Bonjour, vous désirez ?","","Bom dia, o que deseja?","fala A","","","","","",""
"dlg1.1","A1","No café","diálogo","Un café et un croissant, s'il vous plaît.","","Um café e um croissant, por favor.","fala B","","","","","",""
"dlg1.2","A1","No café","diálogo","Sur place ou à emporter ?","","Para comer aqui ou para levar?","fala A","","","","","",""
"dlg1.3","A1","No café","diálogo","Sur place. C'est combien ?","","Aqui. Quanto é?","fala B","","","","","",""
"dlg1.4","A1","No café","diálogo","Ça fait quatre euros.","","São quatro euros.","fala A","","","","","",""
"dlg1.5","A1","No café","diálogo","Voilà. Merci, bonne journée !","","Aqui está. Obrigado, tenha um bom dia!","fala B","","","","","",""
"deck.voc.bonjour","A1","Primeiras palavras","palavra","bonjour","","olá, bom dia","","","","","","",""
"deck.voc.merci","A1","Primeiras palavras","palavra","merci","","obrigado","","","","","","",""
"deck.voc.oui","A1","Primeiras palavras","palavra","oui","","sim","","","","","","",""
"deck.voc.non","A1","Primeiras palavras","palavra","non","","não","","","","","","",""
"deck.voc.maison","A1","Primeiras palavras","palavra","maison","","casa","","","","","","",""
"deck.voc.eau","A1","Primeiras palavras","palavra","eau","","água","","","","","","",""
"deck.voc.pain","A1","Primeiras palavras","palavra","pain","","pão","","","","","","",""
"deck.voc.ami","A1","Primeiras palavras","palavra","ami","","amigo","","","","","","",""
"deck.voc.travail","A1","Primeiras palavras","palavra","travail","","trabalho","","","","","","",""
"deck.voc.école","A1","Primeiras palavras","palavra","école","","escola","","","","","","",""
"deck.voc.aujourd'hui","A1","Primeiras palavras","palavra","aujourd'hui","","hoje","","","","","","",""
"deck.voc.demain","A1","Primeiras palavras","palavra","demain","","amanhã","","","","","","",""
"deck.voc.hier","A1","Primeiras palavras","palavra","hier","","ontem","","","","","","",""
"deck.voc.rue","A1","Primeiras palavras","palavra","rue","","rua","","","","","","",""
"deck.voc.argent","A1","Primeiras palavras","palavra","argent","","dinheiro","","","","","","",""
"deck.voc.temps","A1","Primeiras palavras","palavra","temps","","tempo","","","","","","",""
"deck.voc.enfant","A1","Primeiras palavras","palavra","enfant","","criança","","","","","","",""
"deck.voc.femme","A1","Primeiras palavras","palavra","femme","","mulher","","","","","","",""
"deck.voc.homme","A1","Primeiras palavras","palavra","homme","","homem","","","","","","",""
"deck.voc.ville","A1","Primeiras palavras","palavra","ville","","cidade","","","","","","",""
"deck.voc.livre","A1","Primeiras palavras","palavra","livre","","livro","","","","","","",""
"deck.voc.voiture","A1","Primeiras palavras","palavra","voiture","","carro","","","","","","",""
"deck.voc.mais","A1","Primeiras palavras","palavra","mais","","mas","","","","","","",""
"deck.voc.aussi","A1","Primeiras palavras","palavra","aussi","","também","","","","","","",""
"deck.voc-A2.petit-déjeuner","A2","Vocabulário A2","palavra","petit-déjeuner","","café da manhã","","","","","","",""
"deck.voc-A2.dîner","A2","Vocabulário A2","palavra","dîner","","jantar","","","","","","",""
"deck.voc-A2.quartier","A2","Vocabulário A2","palavra","quartier","","bairro","","","","","","",""
"deck.voc-A2.magasin","A2","Vocabulário A2","palavra","magasin","","loja","","","","","","",""
"deck.voc-A2.billet","A2","Vocabulário A2","palavra","billet","","passagem, bilhete","","","","","","",""
"deck.voc-A2.voyage","A2","Vocabulário A2","palavra","voyage","","viagem","","","","","","",""
"deck.voc-A2.vacances","A2","Vocabulário A2","palavra","vacances","","férias","","","","","","",""
"deck.voc-A2.cuisine","A2","Vocabulário A2","palavra","cuisine","","cozinha","","","","","","",""
"deck.voc-A2.gauche","A2","Vocabulário A2","palavra","gauche","","esquerda","","","","","","",""
"deck.voc-A2.droite","A2","Vocabulário A2","palavra","droite","","direita","","","","","","",""
"deck.voc-A2.près","A2","Vocabulário A2","palavra","près","","perto","","","","","","",""
"deck.voc-A2.loin","A2","Vocabulário A2","palavra","loin","","longe","","","","","","",""
"deck.voc-B1.développement","B1","Vocabulário B1","palavra","développement","","desenvolvimento","","","","","","",""
"deck.voc-B1.entreprise","B1","Vocabulário B1","palavra","entreprise","","empresa","","","","","","",""
"deck.voc-B1.salaire","B1","Vocabulário B1","palavra","salaire","","salário","","","","","","",""
"deck.voc-B1.outil","B1","Vocabulário B1","palavra","outil","","ferramenta","","","","","","",""
"deck.voc-B1.conseil","B1","Vocabulário B1","palavra","conseil","","conselho","","","","","","",""
"deck.voc-B1.réussite","B1","Vocabulário B1","palavra","réussite","","sucesso","","","","","","",""
"deck.voc-B1.échec","B1","Vocabulário B1","palavra","échec","","fracasso","","","","","","",""
"deck.voc-B1.économiser","B1","Vocabulário B1","palavra","économiser","","economizar","","","","","","",""
"deck.voc-B1.réussir","B1","Vocabulário B1","palavra","réussir","","conseguir, ter êxito","","","","","","",""
"deck.voc-B1.peut-être","B1","Vocabulário B1","palavra","peut-être","","talvez","","","","","","",""
"deck.voc-B1.encore","B1","Vocabulário B1","palavra","encore","","ainda","","","","","","",""
"deck.voc-B1.d'ailleurs","B1","Vocabulário B1","palavra","d'ailleurs","","aliás","","","","","","",""
"deck.voc-B2.défi","B2","Vocabulário B2","palavra","défi","","desafio","","","","","","",""
"deck.voc-B2.délai","B2","Vocabulário B2","palavra","délai","","prazo","","","","","","",""
"deck.voc-B2.domaine","B2","Vocabulário B2","palavra","domaine","","área, âmbito","","","","","","",""
"deck.voc-B2.durable","B2","Vocabulário B2","palavra","durable","","sustentável, duradouro","","","","","","",""
"deck.voc-B2.profiter","B2","Vocabulário B2","palavra","profiter","","aproveitar","","","","","","",""
"deck.voc-B2.souligner","B2","Vocabulário B2","palavra","souligner","","destacar","","","","","","",""
"deck.voc-B2.soulever","B2","Vocabulário B2","palavra","soulever","","levantar (uma questão)","","","","","","",""
"deck.voc-B2.rejeter","B2","Vocabulário B2","palavra","rejeter","","rejeitar","","","","","","",""
"deck.voc-B2.indispensable","B2","Vocabulário B2","palavra","indispensable","","indispensável","","","","","","",""
"deck.voc-B2.néanmoins","B2","Vocabulário B2","palavra","néanmoins","","não obstante","","","","","","",""
"deck.voc-B2.à peine","B2","Vocabulário B2","palavra","à peine","","mal, quase não","","","","","","",""
"deck.voc-B2.souvent","B2","Vocabulário B2","palavra","souvent","","com frequência","","","","","","",""
"deck.voc-C1.nuance","C1","Vocabulário C1","palavra","nuance","","nuance","","","","","","",""
"deck.voc-C1.enjeu","C1","Vocabulário C1","palavra","enjeu","","o que está em jogo","","","","","","",""
"deck.voc-C1.essor","C1","Vocabulário C1","palavra","essor","","expansão, ascensão","","","","","","",""
"deck.voc-C1.tâche","C1","Vocabulário C1","palavra","tâche","","tarefa","","","","","","",""
"deck.voc-C1.contourner","C1","Vocabulário C1","palavra","contourner","","contornar","","","","","","",""
"deck.voc-C1.entraver","C1","Vocabulário C1","palavra","entraver","","entravar","","","","","","",""
"deck.voc-C1.pressant","C1","Vocabulário C1","palavra","pressant","","premente","","","","","","",""
"deck.voc-C1.anodin","C1","Vocabulário C1","palavra","anodin","","banal, inofensivo","","","","","","",""
"deck.voc-C1.jadis","C1","Vocabulário C1","palavra","jadis","","outrora","","","","","","",""
"deck.voc-C1.à la suite de","C1","Vocabulário C1","palavra","à la suite de","","na sequência de, em consequência de","","","","","","",""
"deck.voc-C1.au profit de","C1","Vocabulário C1","palavra","au profit de","","em prol de","","","","","","",""
"deck.voc-C1.par conséquent","C1","Vocabulário C1","palavra","par conséquent","","portanto","","","","","","",""
"alfa.fr-son1.u","A1","Alfabeto e pronúncia: Vogais e nasais","alfabetização","u","i com os lábios de u","tu: você","","","","","","",""
"alfa.fr-son1.ou","A1","Alfabeto e pronúncia: Vogais e nasais","alfabetização","ou","u","vous: vocês, o senhor","","","","","","",""
"alfa.fr-son1.eu","A1","Alfabeto e pronúncia: Vogais e nasais","alfabetização","eu","ê com os lábios arredondados","deux: dois","","","","","","",""
"alfa.fr-son1.an, en","A1","Alfabeto e pronúncia: Vogais e nasais","alfabetização","an, en","ã, de boca bem aberta","enfant: criança","","","","","","",""
"alfa.fr-son1.on","A1","Alfabeto e pronúncia: Vogais e nasais","alfabetização","on","õ","bonjour: bom dia","","","","","","",""
"alfa.fr-son1.in, ain","A1","Alfabeto e pronúncia: Vogais e nasais","alfabetização","in, ain","é nasal","pain: pão","","","","","","",""
"alfa.fr-son2.r","A1","Alfabeto e pronúncia: Consoantes e letras mudas","alfabetização","r","r feito na garganta","rue: rua","","","","","","",""
"alfa.fr-son2.ch","A1","Alfabeto e pronúncia: Consoantes e letras mudas","alfabetização","ch","x de xícara","chat: gato","","","","","","",""
"alfa.fr-son2.j","A1","Alfabeto e pronúncia: Consoantes e letras mudas","alfabetização","j","j de janela","jour: dia","","","","","","",""
"alfa.fr-son2.gn","A1","Alfabeto e pronúncia: Consoantes e letras mudas","alfabetização","gn","nh","montagne: montanha","","","","","","",""
"alfa.fr-son2.oi","A1","Alfabeto e pronúncia: Consoantes e letras mudas","alfabetização","oi","uá","moi: eu, mim","","","","","","",""
"alfa.fr-son2.consoante final","A1","Alfabeto e pronúncia: Consoantes e letras mudas","alfabetização","consoante final","em geral não se pronuncia","petit: pequeno","","","","","","",""
"cult.fr-c1","","Língua e sociedade","nota cultural","","","A francofonia: O francês é língua oficial em cerca de trinta países, na Europa, na África, na América e na Oceania. A maior parte dos seus falantes vive hoje na África. A Organização Internacional da Francofonia reúne os Estados que o têm como língua de uso ou de ensino.","","","","","","",""
"cult.fr-c2","","Língua e sociedade","nota cultural","","","Tu, vous e falsos amigos: Passar de vous a tu é uma decisão social, que costuma partir da pessoa mais velha. Alguns falsos amigos para o brasileiro: attendre é esperar, entendre é ouvir, quitter é deixar, monnaie é troco e sale é sujo.","","","","","","",""
"cult.fr-c3","","Regiões","nota cultural","","","Francês da Bélgica, da Suíça e do Québec: Na Bélgica e na Suíça, setenta e noventa são septante e nonante; na França, soixante-dix e quatre-vingt-dix. No Québec, o francês conserva pronúncias e palavras próprias e evita anglicismos comuns na França. Dentro da França sobrevivem línguas regionais, como o bretão, o occitano, o alsaciano e o corso.","","","","","","",""
"cult.fr-c4","","Folclore","nota cultural","","","Fábulas e festas: As fábulas de La Fontaine, do século XVII, são aprendidas de cor na escola. No dia 6 de janeiro come-se a galette des rois, com uma fève escondida, a figurinha que dá a coroa a quem a encontra. Em 21 de junho, a Fête de la musique leva músicos às ruas, e em 1º de abril as crianças colam peixes de papel nas costas dos outros: é o poisson d'avril.","","","","","","",""
"cult.fr-c5","","Religião","nota cultural","","","Laicidade: A lei de 1905 separou as Igrejas do Estado na França, e a laïcité tornou-se princípio da República: o Estado não reconhece nem financia cultos, com exceções como a Alsácia-Mosela. A tradição católica segue visível no calendário de feriados e nas catedrais góticas, como as de Chartres e de Reims.","","","","","","",""
"cult.fr-c6","","História","nota cultural","","","A língua e o Estado: Em 1539, a Ordenança de Villers-Cotterêts impôs o francês, em lugar do latim, nos atos da justiça e da administração. A Academia Francesa foi fundada em 1635 para fixar a língua. A Revolução de 1789 fez do francês a língua da nação, e a expansão colonial dos séculos XIX e XX levou-o à África e à Ásia.","","","","","","",""
```
