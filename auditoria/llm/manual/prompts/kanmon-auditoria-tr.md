# Auditoria do conteúdo de turco do Kanmon

Você vai auditar o material de uma ferramenta de ensino de turco para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 152 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 152.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"tr1.q0","A1","Cumprimentos e o verbo ser como sufixo","completar","öğrenciyim","","Eu sou estudante: Ben （　）.","erradas: öğrencisin | öğrenci | öğrenciyiz","","","","","",""
"tr1.q1","A1","Cumprimentos e o verbo ser como sufixo","completar","öğrencisin","","Você é estudante: Sen （　）.","erradas: öğrenciyim | öğrenciyiz | öğrenciler","","","","","",""
"tr1.q2","A1","Cumprimentos e o verbo ser como sufixo","completar","öğrenciyiz","","Nós somos estudantes: Biz （　）.","erradas: öğrenciyim | öğrencisin | öğrenci","","","","","",""
"tr1.q3","A1","Cumprimentos e o verbo ser como sufixo","completar","adım","","Meu nome é Ana: Benim （　） Ana.","erradas: adın | adı | ad","","","","","",""
"tr1.q4","A1","Cumprimentos e o verbo ser como sufixo","completar","evler","","Casas:","erradas: evlar | evde | evim","","","","","",""
"tr1.q5","A1","Cumprimentos e o verbo ser como sufixo","completar","kitaplar","","Livros:","erradas: kitapler | kitapta | kitabım","","","","","",""
"tr1.q6","A1","Cumprimentos e o verbo ser como sufixo","montar a frase","Ben öğrenciyim","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"tr1.q7","A1","Cumprimentos e o verbo ser como sufixo","montar a frase","Benim adım Ana","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"tr1.g0.ex0","A1","Cumprimentos e o verbo ser como sufixo","exemplo","Merhaba! Nasılsınız?","","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"tr1.g0.ex1","A1","Cumprimentos e o verbo ser como sufixo","exemplo","Benim adım Ana.","","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"tr1.g0","A1","Cumprimentos e o verbo ser como sufixo","explicação","Cumprimentos e apresentação","","Merhaba serve a qualquer hora. Nasılsınız? é formal; Nasılsın? é entre amigos.","","","","","","",""
"tr1.g1.ex0","A1","Cumprimentos e o verbo ser como sufixo","exemplo","Ben öğrenciyim.","","Sou estudante.","Ser como sufixo","","","","","",""
"tr1.g1.ex1","A1","Cumprimentos e o verbo ser como sufixo","exemplo","Biz Brezilyalıyız.","","Somos brasileiros.","Ser como sufixo","","","","","",""
"tr1.g1","A1","Cumprimentos e o verbo ser como sufixo","explicação","Ser como sufixo","","Não há verbo ser separado: a pessoa vai colada ao fim. Ben öğrenciyim, sen öğrencisin, o öğrenci, biz öğrenciyiz, siz öğrencisiniz. O y só entra depois de vogal; depois de consoante vai só o sufixo, seguindo a harmonia (-ım/-im/-um/-üm): öğretmenim (sou professor), doktorum (sou médico).","","","","","","",""
"tr1.g2.ex0","A1","Cumprimentos e o verbo ser como sufixo","exemplo","evler, kitaplar","","casas, livros","Plural","","","","","",""
"tr1.g2","A1","Cumprimentos e o verbo ser como sufixo","explicação","Plural","","-ler depois de e, i, ö, ü; -lar depois de a, ı, o, u. Não há gênero nem artigo definido.","","","","","","",""
"tr2.q0","A1","Lugar, posse e negação","completar","evdeyim","","Estou em casa: Ben （　）.","erradas: evim | evler | eve","","","","","",""
"tr2.q1","A1","Lugar, posse e negação","completar","okulda","","Na escola:","erradas: okulde | okula | okulun","","","","","",""
"tr2.q2","A1","Lugar, posse e negação","completar","var","","Tenho carro: Arabam （　）.","erradas: yok | değil | mi","","","","","",""
"tr2.q3","A1","Lugar, posse e negação","completar","yok","","Não tenho dinheiro: Param （　）.","erradas: var | değil | mı","","","","","",""
"tr2.q4","A1","Lugar, posse e negação","completar","evim","","Minha casa:","erradas: evin | evi | evde","","","","","",""
"tr2.q5","A1","Lugar, posse e negação","completar","değilim","","Não sou estudante: Öğrenci （　）.","erradas: yokum | varım | misin","","","","","",""
"tr2.q6","A1","Lugar, posse e negação","completar","misin","","Você é estudante? Öğrenci （　）?","erradas: değil | var | yok","","","","","",""
"tr2.q7","A1","Lugar, posse e negação","montar a frase","Kitap masada","","O livro está na mesa.","há outra ordem aceitável?","","","","","",""
"tr2.q8","A1","Lugar, posse e negação","montar a frase","Param yok","","Não tenho dinheiro.","há outra ordem aceitável?","","","","","",""
"tr2.g0.ex0","A1","Lugar, posse e negação","exemplo","Ben evdeyim.","","Estou em casa.","Lugar","","","","","",""
"tr2.g0.ex1","A1","Lugar, posse e negação","exemplo","Kitap masada.","","O livro está na mesa.","Lugar","","","","","",""
"tr2.g0","A1","Lugar, posse e negação","explicação","Lugar","","-de ou -da (e -te, -ta depois de consoante surda) indica onde.","","","","","","",""
"tr2.g1.ex0","A1","Lugar, posse e negação","exemplo","Arabam var.","","Tenho carro.","Posse, ter e não ter","","","","","",""
"tr2.g1.ex1","A1","Lugar, posse e negação","exemplo","Param yok.","","Não tenho dinheiro.","Posse, ter e não ter","","","","","",""
"tr2.g1","A1","Lugar, posse e negação","explicação","Posse, ter e não ter","","A posse é um sufixo: evim (minha casa), evin (tua casa), evi (casa dele). Esses sufixos seguem a harmonia: kitabım (meu livro), okulum (minha escola). Ter se diz com var; não ter, com yok.","","","","","","",""
"tr2.g2.ex0","A1","Lugar, posse e negação","exemplo","Öğrenci değilim.","","Não sou estudante.","Negação e pergunta","","","","","",""
"tr2.g2.ex1","A1","Lugar, posse e negação","exemplo","Öğrenci misin?","","Você é estudante?","Negação e pergunta","","","","","",""
"tr2.g2","A1","Lugar, posse e negação","explicação","Negação e pergunta","","değil nega nomes e adjetivos. A partícula mi faz a pergunta de sim ou não e segue a harmonia: mi, mı, mu, mü.","","","","","","",""
"tr3.q0","A1","Presente e casos","completar","konuşuyorum","","Falo turco: Türkçe （　）.","erradas: konuşuyorsun | konuşuyor | konuşmak","","","","","",""
"tr3.q1","A1","Presente e casos","completar","Anlamıyorum","","Não entendo:","erradas: Anlıyorum | Anlamak | Anlıyorsun","","","","","",""
"tr3.q2","A1","Presente e casos","completar","Okula","","Vou à escola: （　） gidiyorum.","erradas: Okulda | Okuldan | Okulu","","","","","",""
"tr3.q3","A1","Presente e casos","completar","Kitabı","","Estou lendo o livro: （　） okuyorum.","erradas: Kitapta | Kitaba | Kitaptan","","","","","",""
"tr3.q4","A1","Presente e casos","completar","Nerede","","Onde o senhor mora? （　） oturuyorsunuz?","erradas: Ne zaman | Kim | Neden","","","","","",""
"tr3.q5","A1","Presente e casos","completar","geliyor","","Ele vem: O （　）.","erradas: geliyorum | geliyorsun | geliyoruz","","","","","",""
"tr3.q6","A1","Presente e casos","completar","okuldan","","Da escola:","erradas: okula | okulda | okulu","","","","","",""
"tr3.q7","A1","Presente e casos","montar a frase","Okula gidiyorum","","Vou à escola.","há outra ordem aceitável?","","","","","",""
"tr3.q8","A1","Presente e casos","montar a frase","Çayı seviyorum","","Gosto de chá.","há outra ordem aceitável?","","","","","",""
"tr3.g0.ex0","A1","Presente e casos","exemplo","Türkçe konuşuyorum.","","Falo turco.","Presente com -iyor","","","","","",""
"tr3.g0.ex1","A1","Presente e casos","exemplo","Anlamıyorum.","","Não entendo.","Presente com -iyor","","","","","",""
"tr3.g0","A1","Presente e casos","explicação","Presente com -iyor","","geliyorum (venho), geliyorsun, geliyor, geliyoruz. O verbo fica no fim da frase. A negação entra antes: gelmiyorum.","","","","","","",""
"tr3.g1.ex0","A1","Presente e casos","exemplo","Kitabı okuyorum.","","Estou lendo o livro.","Casos","","","","","",""
"tr3.g1.ex1","A1","Presente e casos","exemplo","Okula gidiyorum.","","Vou à escola.","Casos","","","","","",""
"tr3.g1","A1","Presente e casos","explicação","Casos","","Objeto definido leva -i (kitabı). Destino leva -e (okula). Origem leva -den (okuldan), que vira -tan/-ten depois de consoante surda (sokaktan, işten). As vogais seguem a harmonia: -ı/-i/-u/-ü, -a/-e, -dan/-den. Depois de vogal, o acusativo e o dativo recebem um y: kutu, kutuyu, kutuya (a origem não muda: kutudan). Antes de terminação que começa por vogal, p, ç, t, k finais viram b, c, d, ğ: kitap, kitabı; çocuk, çocuğu (mas muitos monossílabos não mudam: süt, sütü; et, eti; top, topu).","","","","","","",""
"tr3.g2.ex0","A1","Presente e casos","exemplo","Nerede oturuyorsunuz?","","Onde o senhor mora?","Perguntas","","","","","",""
"tr3.g2.ex1","A1","Presente e casos","exemplo","Ne zaman geliyorsun?","","Quando você vem?","Perguntas","","","","","",""
"tr3.g2","A1","Presente e casos","explicação","Perguntas","","kim (quem), ne (o quê), nerede (onde), ne zaman (quando), neden (por quê).","","","","","","",""
"tr4.q0","A2","A2: passado e futuro","completar","gittim","","Ontem fui à escola: Dün okula （　）.","erradas: gidiyorum | gideceğim | gitmiş","","","","","",""
"tr4.q1","A2","A2: passado e futuro","completar","geleceğim","","Virei amanhã: Yarın （　）.","erradas: geldim | geliyordum | gelmiş","","","","","",""
"tr4.q2","A2","A2: passado e futuro","completar","okudu","","Ele leu: O （　）.","erradas: okuyor | okuyacak | okudum","","","","","",""
"tr4.q3","A2","A2: passado e futuro","completar","gelmiş","","Parece que Ali veio: Ali （　）.","erradas: geldi | gelecek | geliyor","","","","","",""
"tr4.q4","A2","A2: passado e futuro","completar","gidecek","","Ele irá: O （　）.","erradas: gitti | gidiyor | gideceğim","","","","","",""
"tr4.q5","A2","A2: passado e futuro","completar","geldim","","Eu vim: Ben （　）.","erradas: geldin | geldi | geldik","","","","","",""
"tr4.q6","A2","A2: passado e futuro","montar a frase","Dün okula gittim","","Ontem fui à escola.","há outra ordem aceitável?","","","","","",""
"tr4.q7","A2","A2: passado e futuro","montar a frase","Yarın geleceğim","","Virei amanhã.","há outra ordem aceitável?","","","","","",""
"tr4.g0.ex0","A2","A2: passado e futuro","exemplo","Dün okula gittim.","","Ontem fui à escola.","Passado visto","","","","","",""
"tr4.g0","A2","A2: passado e futuro","explicação","Passado visto","","-di, com harmonia, e -ti depois de consoante surda: geldim (vim), gittin (você foi), okudu (ele leu).","","","","","","",""
"tr4.g1.ex0","A2","A2: passado e futuro","exemplo","Yarın geleceğim.","","Virei amanhã.","Futuro","","","","","",""
"tr4.g1","A2","A2: passado e futuro","explicação","Futuro","","-ecek ou -acak: gelecek (ele virá), geleceğim (virei), gidecek (ele irá). Antes de terminação que começa por vogal, o k final vira ğ: gelecek, mas geleceğim e geleceğiz.","","","","","","",""
"tr4.g2.ex0","A2","A2: passado e futuro","exemplo","Ali gelmiş.","","Parece que Ali veio.","Passado ouvido","","","","","",""
"tr4.g2","A2","A2: passado e futuro","explicação","Passado ouvido","","-miş indica o que a pessoa não presenciou: soube por outros ou deduziu.","","","","","","",""
"tr5.q0","B1","B1: poder, dever e condição","completar","gelebilirim","","Posso vir amanhã: Yarın （　）.","erradas: gelmeliyim | geldim | gelirsem","","","","","",""
"tr5.q1","B1","B1: poder, dever e condição","completar","gitmeliyim","","Preciso ir agora: Şimdi （　）.","erradas: gidebilirim | gittim | gidersem","","","","","",""
"tr5.q2","B1","B1: poder, dever e condição","completar","yağarsa","","Se chover, não irei: Yağmur （　） gitmeyeceğim.","erradas: yağdı | yağacak | yağmalı","","","","","",""
"tr5.q3","B1","B1: poder, dever e condição","completar","çünkü","","Porque:","erradas: ama | belki | veya","","","","","",""
"tr5.q4","B1","B1: poder, dever e condição","completar","ama","","Mas:","erradas: çünkü | eğer | bu yüzden","","","","","",""
"tr5.q5","B1","B1: poder, dever e condição","completar","bu yüzden","","Por isso:","erradas: çünkü | ama | belki","","","","","",""
"tr5.q6","B1","B1: poder, dever e condição","montar a frase","Şimdi gitmeliyim","","Preciso ir agora.","há outra ordem aceitável?","","","","","",""
"tr5.q7","B1","B1: poder, dever e condição","montar a frase","Yağmur yağarsa gitmeyeceğim","","Se chover, não irei.","há outra ordem aceitável?","","","","","",""
"tr5.g0.ex0","B1","B1: poder, dever e condição","exemplo","Yarın gelebilirim.","","Posso vir amanhã.","Poder","","","","","",""
"tr5.g0","B1","B1: poder, dever e condição","explicação","Poder","","-ebil ou -abil, mais o presente amplo: gelebilirim (posso vir). A negação tem forma própria, -eme ou -ama: gelemem (não posso vir).","","","","","","",""
"tr5.g1.ex0","B1","B1: poder, dever e condição","exemplo","Şimdi gitmeliyim.","","Preciso ir agora.","Dever","","","","","",""
"tr5.g1","B1","B1: poder, dever e condição","explicação","Dever","","-meli ou -malı: gitmeliyim (devo ir). Também se usa lazım: Gitmem lazım.","","","","","","",""
"tr5.g2.ex0","B1","B1: poder, dever e condição","exemplo","Yağmur yağarsa gitmeyeceğim.","","Se chover, não irei.","Condição e conectores","","","","","",""
"tr5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","-se ou -sa marca o se. çünkü (porque), ama (mas), bu yüzden (por isso).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Merhaba! Benim adım Ana. Sizin adınız ne?","","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Benim adım Pedro. Memnun oldum.","","Meu nome é Pedro. Muito prazer.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Nerelisiniz?","","De onde o senhor é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Brezilyalıyım. Ya siz?","","Sou brasileiro. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Ben İstanbulluyum. Türkçe biliyor musunuz?","","Sou de Istambul. O senhor sabe turco?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Evet, biraz.","","Sim, um pouco.","fala B","","","","","",""
"deck.voc.merhaba","A1","Primeiras palavras","palavra","merhaba","","olá","","","","","","",""
"deck.voc.teşekkürler","A1","Primeiras palavras","palavra","teşekkürler","","obrigado","","","","","","",""
"deck.voc.evet","A1","Primeiras palavras","palavra","evet","","sim","","","","","","",""
"deck.voc.hayır","A1","Primeiras palavras","palavra","hayır","","não","","","","","","",""
"deck.voc.ev","A1","Primeiras palavras","palavra","ev","","casa","","","","","","",""
"deck.voc.su","A1","Primeiras palavras","palavra","su","","água","","","","","","",""
"deck.voc.ekmek","A1","Primeiras palavras","palavra","ekmek","","pão","","","","","","",""
"deck.voc.arkadaş","A1","Primeiras palavras","palavra","arkadaş","","amigo","","","","","","",""
"deck.voc.iş","A1","Primeiras palavras","palavra","iş","","trabalho","","","","","","",""
"deck.voc.okul","A1","Primeiras palavras","palavra","okul","","escola","","","","","","",""
"deck.voc.bugün","A1","Primeiras palavras","palavra","bugün","","hoje","","","","","","",""
"deck.voc.yarın","A1","Primeiras palavras","palavra","yarın","","amanhã","","","","","","",""
"deck.voc.dün","A1","Primeiras palavras","palavra","dün","","ontem","","","","","","",""
"deck.voc.sokak","A1","Primeiras palavras","palavra","sokak","","rua","","","","","","",""
"deck.voc.para","A1","Primeiras palavras","palavra","para","","dinheiro","","","","","","",""
"deck.voc.zaman","A1","Primeiras palavras","palavra","zaman","","tempo","","","","","","",""
"deck.voc.çocuk","A1","Primeiras palavras","palavra","çocuk","","criança","","","","","","",""
"deck.voc.kadın","A1","Primeiras palavras","palavra","kadın","","mulher","","","","","","",""
"deck.voc.erkek","A1","Primeiras palavras","palavra","erkek","","homem","","","","","","",""
"deck.voc.şehir","A1","Primeiras palavras","palavra","şehir","","cidade","","","","","","",""
"deck.voc.kitap","A1","Primeiras palavras","palavra","kitap","","livro","","","","","","",""
"deck.voc.araba","A1","Primeiras palavras","palavra","araba","","carro","","","","","","",""
"deck.voc.ama","A1","Primeiras palavras","palavra","ama","","mas","","","","","","",""
"deck.voc.çok","A1","Primeiras palavras","palavra","çok","","muito","","","","","","",""
"deck.voc-A2.kahvaltı","A2","Vocabulário A2","palavra","kahvaltı","","café da manhã","","","","","","",""
"deck.voc-A2.yemek","A2","Vocabulário A2","palavra","yemek","","comida, refeição","","","","","","",""
"deck.voc-A2.dükkân","A2","Vocabulário A2","palavra","dükkân","","loja","","","","","","",""
"deck.voc-A2.bilet","A2","Vocabulário A2","palavra","bilet","","passagem, ingresso","","","","","","",""
"deck.voc-A2.yolculuk","A2","Vocabulário A2","palavra","yolculuk","","viagem","","","","","","",""
"deck.voc-A2.tatil","A2","Vocabulário A2","palavra","tatil","","férias","","","","","","",""
"deck.voc-A2.mutfak","A2","Vocabulário A2","palavra","mutfak","","cozinha","","","","","","",""
"deck.voc-A2.pazar","A2","Vocabulário A2","palavra","pazar","","mercado; domingo","","","","","","",""
"deck.voc-A2.solda","A2","Vocabulário A2","palavra","solda","","à esquerda","","","","","","",""
"deck.voc-A2.sağda","A2","Vocabulário A2","palavra","sağda","","à direita","","","","","","",""
"deck.voc-A2.yakın","A2","Vocabulário A2","palavra","yakın","","perto","","","","","","",""
"deck.voc-A2.uzak","A2","Vocabulário A2","palavra","uzak","","longe","","","","","","",""
"deck.voc-B1.gelişme","B1","Vocabulário B1","palavra","gelişme","","desenvolvimento","","","","","","",""
"deck.voc-B1.şirket","B1","Vocabulário B1","palavra","şirket","","empresa","","","","","","",""
"deck.voc-B1.maaş","B1","Vocabulário B1","palavra","maaş","","salário","","","","","","",""
"deck.voc-B1.tavsiye","B1","Vocabulário B1","palavra","tavsiye","","conselho","","","","","","",""
"deck.voc-B1.başarı","B1","Vocabulário B1","palavra","başarı","","sucesso","","","","","","",""
"deck.voc-B1.başarısızlık","B1","Vocabulário B1","palavra","başarısızlık","","fracasso","","","","","","",""
"deck.voc-B1.çaba","B1","Vocabulário B1","palavra","çaba","","esforço","","","","","","",""
"deck.voc-B1.belki","B1","Vocabulário B1","palavra","belki","","talvez","","","","","","",""
"deck.voc-B1.hâlâ","B1","Vocabulário B1","palavra","hâlâ","","ainda","","","","","","",""
"deck.voc-B1.çevre","B1","Vocabulário B1","palavra","çevre","","ambiente, entorno","","","","","","",""
"deck.voc-B1.gerekli","B1","Vocabulário B1","palavra","gerekli","","necessário","","","","","","",""
"deck.voc-B1.zor","B1","Vocabulário B1","palavra","zor","","difícil","","","","","","",""
"alfa.tr-son1.c","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","c","dj, como em adjetivo","cam: vidro","","","","","","",""
"alfa.tr-son1.ç","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","ç","tch","çay: chá","","","","","","",""
"alfa.tr-son1.ş","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","ş","x de xícara","şeker: açúcar","","","","","","",""
"alfa.tr-son1.ğ","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","ğ","não soa: alonga a vogal anterior","dağ: montanha","","","","","","",""
"alfa.tr-son1.ı","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","ı","i sem ponto, feito no fundo da boca","kız: menina","","","","","","",""
"alfa.tr-son1.ö","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","ö","e com os lábios arredondados","göz: olho","","","","","","",""
"alfa.tr-son1.ü","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","ü","i com os lábios arredondados","gün: dia","","","","","","",""
"alfa.tr-son1.j","A1","Alfabeto e harmonia vocálica: Letras próprias do turco","alfabetização","j","j de janela, em empréstimos","jilet: lâmina","","","","","","",""
"alfa.tr-son2.evler","A1","Alfabeto e harmonia vocálica: Harmonia vocálica nos sufixos","alfabetização","evler","plural -ler, depois de vogal anterior","casas","","","","","","",""
"alfa.tr-son2.kitaplar","A1","Alfabeto e harmonia vocálica: Harmonia vocálica nos sufixos","alfabetização","kitaplar","plural -lar, depois de vogal posterior","livros","","","","","","",""
"alfa.tr-son2.evde","A1","Alfabeto e harmonia vocálica: Harmonia vocálica nos sufixos","alfabetização","evde","lugar -de, depois de vogal anterior","em casa","","","","","","",""
"alfa.tr-son2.okulda","A1","Alfabeto e harmonia vocálica: Harmonia vocálica nos sufixos","alfabetização","okulda","lugar -da, depois de vogal posterior","na escola","","","","","","",""
"alfa.tr-son2.kitapta","A1","Alfabeto e harmonia vocálica: Harmonia vocálica nos sufixos","alfabetização","kitapta","lugar -ta, depois de consoante surda","no livro","","","","","","",""
"cult.tr-c1","","Língua e sociedade","nota cultural","","","Uma língua de sufixos: O turco pertence à família túrquica, como o azerbaijano, o uzbeque e o cazaque. Em 1928, a reforma de Atatürk trocou a escrita de base árabe pelo alfabeto latino, e nos anos seguintes muitas palavras árabes e persas foram substituídas por formas turcas.","","","","","","",""
"cult.tr-c2","","Regiões","nota cultural","","","Istambul e a Anatólia: O padrão se baseia na fala de Istambul. Na Anatólia há sotaques regionais marcados, como o do mar Negro e o do leste. No sudeste fala-se também o curdo, e há comunidades de língua turca nos Bálcãs, em Chipre e na Alemanha.","","","","","","",""
"cult.tr-c3","","Folclore","nota cultural","","","Nasreddin Hoca e o teatro de sombras: As anedotas de Nasreddin Hoca, sábio que responde com humor a qualquer aperto, são contadas de geração em geração. No teatro de sombras, Karagöz, homem do povo, discute com o pedante Hacivat.","","","","","","",""
"cult.tr-c4","","Religião","nota cultural","","","Maioria muçulmana, Estado laico: A maior parte da população é muçulmana, com uma minoria alevita expressiva. As festas maiores são a do fim do Ramadã, chamada Ramazan Bayramı ou Şeker Bayramı, e a do Sacrifício, Kurban Bayramı. O islã deixou de ser religião de Estado em 1928, e a laicidade entrou na constituição em 1937.","","","","","","",""
"cult.tr-c5","","História","nota cultural","","","Do Império Otomano à república: Os otomanos tomaram Constantinopla em 1453 e governaram por mais de seis séculos um império que ia dos Bálcãs à Arábia. A república foi proclamada em 29 de outubro de 1923, com capital em Ancara.","","","","","","",""
```
