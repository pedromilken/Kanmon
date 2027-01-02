# Auditoria do conteúdo de indonésio do Kanmon

Você vai auditar o material de uma ferramenta de ensino de indonésio para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 159 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 159.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"id1.q0","A1","Cumprimentos e frases sem verbo","completar","Selamat pagi","","Bom dia (de manhã):","erradas: Selamat malam | Selamat sore | Selamat siang","","","","","",""
"id1.q1","A1","Cumprimentos e frases sem verbo","completar","Selamat malam","","Boa noite:","erradas: Selamat pagi | Selamat siang | Terima kasih","","","","","",""
"id1.q2","A1","Cumprimentos e frases sem verbo","completar","saya","","Meu nome é Ana: Nama （　） Ana.","erradas: dia | mereka | kita","","","","","",""
"id1.q3","A1","Cumprimentos e frases sem verbo","completar","Ini","","Isto é um livro: （　） buku.","erradas: Itu | Dia | Apa","","","","","",""
"id1.q4","A1","Cumprimentos e frases sem verbo","completar","kita","","Nós, incluindo quem ouve:","erradas: kami | mereka | kamu","","","","","",""
"id1.q5","A1","Cumprimentos e frases sem verbo","completar","dia","","Ele ou ela:","erradas: saya | Anda | kami","","","","","",""
"id1.q6","A1","Cumprimentos e frases sem verbo","montar a frase","Saya mahasiswa","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"id1.q7","A1","Cumprimentos e frases sem verbo","montar a frase","Nama saya Ana","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"id1.g0.ex0","A1","Cumprimentos e frases sem verbo","exemplo","Selamat pagi! Apa kabar?","","Bom dia! Como vai?","Cumprimentos","","","","","",""
"id1.g0.ex1","A1","Cumprimentos e frases sem verbo","exemplo","Baik, terima kasih.","","Bem, obrigado.","Cumprimentos","","","","","",""
"id1.g0","A1","Cumprimentos e frases sem verbo","explicação","Cumprimentos","","Selamat pagi (manhã), siang (meio do dia), sore (tarde), malam (noite).","","","","","","",""
"id1.g1.ex0","A1","Cumprimentos e frases sem verbo","exemplo","Saya mahasiswa.","","Sou estudante universitário.","Sem verbo ser","","","","","",""
"id1.g1.ex1","A1","Cumprimentos e frases sem verbo","exemplo","Ini buku.","","Isto é um livro.","Sem verbo ser","","","","","",""
"id1.g1","A1","Cumprimentos e frases sem verbo","explicação","Sem verbo ser","","Basta pôr lado a lado. Não há artigo, gênero nem conjugação. ini (isto), itu (aquilo). Na escrita formal, adalah pode ligar dois nomes: Ini adalah buku.","","","","","","",""
"id1.g2.ex0","A1","Cumprimentos e frases sem verbo","exemplo","Nama saya Ana.","","Meu nome é Ana.","Pronomes","","","","","",""
"id1.g2","A1","Cumprimentos e frases sem verbo","explicação","Pronomes","","saya (eu, formal), aku (eu, íntimo), Anda (o senhor), kamu (você), dia (ele, ela), kami (nós, sem você), kita (nós, com você), mereka (eles).","","","","","","",""
"id2.q0","A1","Negação, posse e lugar","completar","tidak","","Não sei: Saya （　） tahu.","erradas: bukan | belum | jangan","","","","","",""
"id2.q1","A1","Negação, posse e lugar","completar","bukan","","Não sou professor: Saya （　） guru.","erradas: tidak | ada | punya","","","","","",""
"id2.q2","A1","Negação, posse e lugar","completar","rumah saya","","Minha casa:","erradas: saya rumah | rumah dia | saya punya","","","","","",""
"id2.q3","A1","Negação, posse e lugar","completar","rumah besar","","Casa grande:","erradas: besar rumah | rumah kecil | kota besar","","","","","",""
"id2.q4","A1","Negação, posse e lugar","completar","punya","","Tenho um carro: Saya （　） mobil.","erradas: bukan | di | ke","","","","","",""
"id2.q5","A1","Negação, posse e lugar","completar","ke","","Vou à escola: Saya pergi （　） sekolah.","erradas: di | dari | ini","","","","","",""
"id2.q6","A1","Negação, posse e lugar","completar","dari","","Sou do Brasil: Saya （　） Brasil.","erradas: ke | di | itu","","","","","",""
"id2.q7","A1","Negação, posse e lugar","montar a frase","Saya di rumah","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"id2.q8","A1","Negação, posse e lugar","montar a frase","Saya pergi ke sekolah","","Vou à escola.","há outra ordem aceitável?","","","","","",""
"id2.g0.ex0","A1","Negação, posse e lugar","exemplo","Saya tidak tahu.","","Não sei.","Duas negações","","","","","",""
"id2.g0.ex1","A1","Negação, posse e lugar","exemplo","Saya bukan guru.","","Não sou professor.","Duas negações","","","","","",""
"id2.g0","A1","Negação, posse e lugar","explicação","Duas negações","","tidak nega verbos e adjetivos; bukan nega substantivos e também corrige: bukan X, melainkan Y (não X, e sim Y).","","","","","","",""
"id2.g1.ex0","A1","Negação, posse e lugar","exemplo","rumah saya","","minha casa","Posse e adjetivo","","","","","",""
"id2.g1.ex1","A1","Negação, posse e lugar","exemplo","rumah besar","","casa grande","Posse e adjetivo","","","","","",""
"id2.g1.ex2","A1","Negação, posse e lugar","exemplo","Saya punya mobil.","","Tenho um carro.","Posse e adjetivo","","","","","",""
"id2.g1","A1","Negação, posse e lugar","explicação","Posse e adjetivo","","O dono e o adjetivo vêm depois do substantivo. punya é ter; ada é haver.","","","","","","",""
"id2.g2.ex0","A1","Negação, posse e lugar","exemplo","Saya di rumah.","","Estou em casa.","Lugar","","","","","",""
"id2.g2.ex1","A1","Negação, posse e lugar","exemplo","Saya pergi ke sekolah.","","Vou à escola.","Lugar","","","","","",""
"id2.g2","A1","Negação, posse e lugar","explicação","Lugar","","di (em), ke (para), dari (de).","","","","","","",""
"id3.q0","A1","Verbos e perguntas","completar","berbicara","","Falo indonésio: Saya （　） bahasa Indonesia.","erradas: membaca | tinggal | suka","","","","","",""
"id3.q1","A1","Verbos e perguntas","completar","di mana","","Onde o senhor mora? Anda tinggal （　）?","erradas: kapan | siapa | mengapa","","","","","",""
"id3.q2","A1","Verbos e perguntas","completar","siapa","","Quem?","erradas: apa | kapan | bagaimana","","","","","",""
"id3.q3","A1","Verbos e perguntas","completar","kapan","","Quando?","erradas: siapa | di mana | apa","","","","","",""
"id3.q4","A1","Verbos e perguntas","completar","suka","","Gosto de chá: Saya （　） teh.","erradas: tidak | punya | pergi","","","","","",""
"id3.q5","A1","Verbos e perguntas","completar","mengerti","","Não entendo: Saya tidak （　）.","erradas: membaca | menulis | tinggal","","","","","",""
"id3.q6","A1","Verbos e perguntas","completar","membaca","","Ele lê um livro: Dia （　） buku.","erradas: menulis | berbicara | pergi","","","","","",""
"id3.q7","A1","Verbos e perguntas","montar a frase","Saya suka teh","","Gosto de chá.","há outra ordem aceitável?","","","","","",""
"id3.q8","A1","Verbos e perguntas","montar a frase","Saya tidak mengerti","","Não entendo.","há outra ordem aceitável?","","","","","",""
"id3.g0.ex0","A1","Verbos e perguntas","exemplo","Saya berbicara bahasa Indonesia.","","Falo indonésio.","Verbos","","","","","",""
"id3.g0.ex1","A1","Verbos e perguntas","exemplo","Dia membaca buku.","","Ele lê um livro.","Verbos","","","","","",""
"id3.g0","A1","Verbos e perguntas","explicação","Verbos","","O verbo não muda com a pessoa. Muitos verbos ativos levam me-, que muda conforme o início da raiz: baca, membaca (ler); tulis, menulis (escrever); kirim, mengirim (enviar).","","","","","","",""
"id3.g1.ex0","A1","Verbos e perguntas","exemplo","Anda tinggal di mana?","","Onde o senhor mora?","Perguntas","","","","","",""
"id3.g1.ex1","A1","Verbos e perguntas","exemplo","Siapa nama Anda?","","Qual é o seu nome?","Perguntas","","","","","",""
"id3.g1","A1","Verbos e perguntas","explicação","Perguntas","","apa (o quê), siapa (quem), di mana (onde), kapan (quando), mengapa (por quê), bagaimana (como).","","","","","","",""
"id3.g2.ex0","A1","Verbos e perguntas","exemplo","Saya suka teh.","","Gosto de chá.","Gostar e entender","","","","","",""
"id3.g2.ex1","A1","Verbos e perguntas","exemplo","Saya tidak mengerti.","","Não entendo.","Gostar e entender","","","","","",""
"id3.g2","A1","Verbos e perguntas","explicação","Gostar e entender","","suka (gostar), mengerti (entender).","","","","","","",""
"id4.q0","A2","A2: marcas de tempo","completar","sudah","","Já comi: Saya （　） makan.","erradas: belum | akan | sedang","","","","","",""
"id4.q1","A2","A2: marcas de tempo","completar","belum","","Ainda não comi: Saya （　） makan.","erradas: sudah | akan | pernah","","","","","",""
"id4.q2","A2","A2: marcas de tempo","completar","sedang","","Estou lendo: Saya （　） membaca.","erradas: sudah | akan | belum","","","","","",""
"id4.q3","A2","A2: marcas de tempo","completar","akan","","Irei amanhã: Saya （　） pergi besok.","erradas: sudah | sedang | pernah","","","","","",""
"id4.q4","A2","A2: marcas de tempo","completar","pernah","","Já estive em Bali: Saya （　） ke Bali.","erradas: akan | sedang | bukan","","","","","",""
"id4.q5","A2","A2: marcas de tempo","completar","kemarin","","Ontem:","erradas: besok | hari ini | nanti","","","","","",""
"id4.q6","A2","A2: marcas de tempo","montar a frase","Saya sudah makan","","Já comi.","há outra ordem aceitável?","","","","","",""
"id4.q7","A2","A2: marcas de tempo","montar a frase","Saya akan pergi besok","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: Besok saya akan pergi | Saya besok akan pergi","","","","","",""
"id4.g0.ex0","A2","A2: marcas de tempo","exemplo","Saya sudah makan.","","Já comi.","Já e ainda não","","","","","",""
"id4.g0.ex1","A2","A2: marcas de tempo","exemplo","Saya belum makan.","","Ainda não comi.","Já e ainda não","","","","","",""
"id4.g0","A2","A2: marcas de tempo","explicação","Já e ainda não","","sudah: já. belum: ainda não.","","","","","","",""
"id4.g1.ex0","A2","A2: marcas de tempo","exemplo","Saya sedang membaca.","","Estou lendo.","Agora e depois","","","","","",""
"id4.g1.ex1","A2","A2: marcas de tempo","exemplo","Saya akan pergi besok.","","Irei amanhã.","Agora e depois","","","","","",""
"id4.g1","A2","A2: marcas de tempo","explicação","Agora e depois","","sedang: ação em curso. akan: futuro.","","","","","","",""
"id4.g2.ex0","A2","A2: marcas de tempo","exemplo","Saya pernah ke Bali.","","Já estive em Bali.","Experiência","","","","","",""
"id4.g2","A2","A2: marcas de tempo","explicação","Experiência","","pernah: já alguma vez.","","","","","","",""
"id5.q0","B1","B1: poder, dever, condição e passiva","completar","bisa","","Posso vir: Saya （　） datang.","erradas: harus | kalau | karena","","","","","",""
"id5.q1","B1","B1: poder, dever, condição e passiva","completar","harus","","Tenho de ir: Saya （　） pergi.","erradas: bisa | mau | sudah","","","","","",""
"id5.q2","B1","B1: poder, dever, condição e passiva","completar","Kalau","","Se chover, não vou: （　） hujan, saya tidak pergi.","erradas: Karena | Tetapi | Jadi","","","","","",""
"id5.q3","B1","B1: poder, dever, condição e passiva","completar","karena","","Porque:","erradas: tetapi | kalau | jadi","","","","","",""
"id5.q4","B1","B1: poder, dever, condição e passiva","completar","dibaca","","Aquele livro é lido por Ana: Buku itu （　） oleh Ana.","erradas: membaca | baca | bacaan","","","","","",""
"id5.q5","B1","B1: poder, dever, condição e passiva","completar","yang","","A pessoa que mora aqui: orang （　） tinggal di sini","erradas: apa | siapa | di","","","","","",""
"id5.q6","B1","B1: poder, dever, condição e passiva","completar","mau","","Quero ir: Saya （　） pergi.","erradas: bukan | kalau | yang","","","","","",""
"id5.q7","B1","B1: poder, dever, condição e passiva","montar a frase","Saya harus pergi","","Tenho de ir.","há outra ordem aceitável?","","","","","",""
"id5.q8","B1","B1: poder, dever, condição e passiva","montar a frase","Kalau hujan saya tidak pergi","","Se chover, não vou.","há outra ordem aceitável? · já aceitas também: Saya tidak pergi kalau hujan","","","","","",""
"id5.g0.ex0","B1","B1: poder, dever, condição e passiva","exemplo","Saya bisa datang.","","Posso vir.","Poder, dever e querer","","","","","",""
"id5.g0.ex1","B1","B1: poder, dever, condição e passiva","exemplo","Saya harus pergi.","","Tenho de ir.","Poder, dever e querer","","","","","",""
"id5.g0","B1","B1: poder, dever, condição e passiva","explicação","Poder, dever e querer","","bisa (poder), harus (ter de), mau ou ingin (querer).","","","","","","",""
"id5.g1.ex0","B1","B1: poder, dever, condição e passiva","exemplo","Kalau hujan, saya tidak pergi.","","Se chover, não vou.","Condição e conectores","","","","","",""
"id5.g1","B1","B1: poder, dever, condição e passiva","explicação","Condição e conectores","","kalau (se), karena (porque), tetapi (mas), jadi (por isso).","","","","","","",""
"id5.g2.ex0","B1","B1: poder, dever, condição e passiva","exemplo","Buku itu dibaca oleh Ana.","","Aquele livro é lido por Ana.","Passiva e oração relativa","","","","","",""
"id5.g2.ex1","B1","B1: poder, dever, condição e passiva","exemplo","orang yang tinggal di sini","","a pessoa que mora aqui","Passiva e oração relativa","","","","","",""
"id5.g2","B1","B1: poder, dever, condição e passiva","explicação","Passiva e oração relativa","","di- forma a passiva, muito usada. Com eu ou você como agente, não se usa di-: buku itu saya baca (esse livro, eu li). yang liga a oração relativa.","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Selamat pagi! Nama saya Ana. Siapa nama Anda?","","Bom dia! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Nama saya Pedro. Senang bertemu dengan Anda.","","Meu nome é Pedro. Prazer em conhecê-la.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Anda berasal dari mana?","","De onde o senhor é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Saya dari Brasil. Dan Anda?","","Sou do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Saya dari Jakarta. Anda bisa berbahasa Indonesia?","","Sou de Jacarta. O senhor fala indonésio?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Ya, sedikit.","","Sim, um pouco.","fala B","","","","","",""
"deck.voc.halo","A1","Primeiras palavras","palavra","halo","","olá","","","","","","",""
"deck.voc.terima kasih","A1","Primeiras palavras","palavra","terima kasih","","obrigado","","","","","","",""
"deck.voc.ya","A1","Primeiras palavras","palavra","ya","","sim","","","","","","",""
"deck.voc.tidak","A1","Primeiras palavras","palavra","tidak","","não","","","","","","",""
"deck.voc.rumah","A1","Primeiras palavras","palavra","rumah","","casa","","","","","","",""
"deck.voc.air","A1","Primeiras palavras","palavra","air","","água","","","","","","",""
"deck.voc.roti","A1","Primeiras palavras","palavra","roti","","pão","","","","","","",""
"deck.voc.teman","A1","Primeiras palavras","palavra","teman","","amigo","","","","","","",""
"deck.voc.pekerjaan","A1","Primeiras palavras","palavra","pekerjaan","","trabalho","","","","","","",""
"deck.voc.sekolah","A1","Primeiras palavras","palavra","sekolah","","escola","","","","","","",""
"deck.voc.hari ini","A1","Primeiras palavras","palavra","hari ini","","hoje","","","","","","",""
"deck.voc.besok","A1","Primeiras palavras","palavra","besok","","amanhã","","","","","","",""
"deck.voc.kemarin","A1","Primeiras palavras","palavra","kemarin","","ontem","","","","","","",""
"deck.voc.jalan","A1","Primeiras palavras","palavra","jalan","","rua","","","","","","",""
"deck.voc.uang","A1","Primeiras palavras","palavra","uang","","dinheiro","","","","","","",""
"deck.voc.waktu","A1","Primeiras palavras","palavra","waktu","","tempo","","","","","","",""
"deck.voc.anak","A1","Primeiras palavras","palavra","anak","","criança","","","","","","",""
"deck.voc.perempuan","A1","Primeiras palavras","palavra","perempuan","","mulher","","","","","","",""
"deck.voc.laki-laki","A1","Primeiras palavras","palavra","laki-laki","","homem","","","","","","",""
"deck.voc.kota","A1","Primeiras palavras","palavra","kota","","cidade","","","","","","",""
"deck.voc.buku","A1","Primeiras palavras","palavra","buku","","livro","","","","","","",""
"deck.voc.mobil","A1","Primeiras palavras","palavra","mobil","","carro","","","","","","",""
"deck.voc.tetapi","A1","Primeiras palavras","palavra","tetapi","","mas","","","","","","",""
"deck.voc.sangat","A1","Primeiras palavras","palavra","sangat","","muito","","","","","","",""
"deck.voc-A2.sarapan","A2","Vocabulário A2","palavra","sarapan","","café da manhã","","","","","","",""
"deck.voc-A2.makanan","A2","Vocabulário A2","palavra","makanan","","comida","","","","","","",""
"deck.voc-A2.toko","A2","Vocabulário A2","palavra","toko","","loja","","","","","","",""
"deck.voc-A2.tiket","A2","Vocabulário A2","palavra","tiket","","passagem, ingresso","","","","","","",""
"deck.voc-A2.perjalanan","A2","Vocabulário A2","palavra","perjalanan","","viagem","","","","","","",""
"deck.voc-A2.liburan","A2","Vocabulário A2","palavra","liburan","","férias","","","","","","",""
"deck.voc-A2.dapur","A2","Vocabulário A2","palavra","dapur","","cozinha","","","","","","",""
"deck.voc-A2.pasar","A2","Vocabulário A2","palavra","pasar","","mercado","","","","","","",""
"deck.voc-A2.kiri","A2","Vocabulário A2","palavra","kiri","","esquerda","","","","","","",""
"deck.voc-A2.kanan","A2","Vocabulário A2","palavra","kanan","","direita","","","","","","",""
"deck.voc-A2.dekat","A2","Vocabulário A2","palavra","dekat","","perto","","","","","","",""
"deck.voc-A2.jauh","A2","Vocabulário A2","palavra","jauh","","longe","","","","","","",""
"deck.voc-B1.perkembangan","B1","Vocabulário B1","palavra","perkembangan","","desenvolvimento","","","","","","",""
"deck.voc-B1.perusahaan","B1","Vocabulário B1","palavra","perusahaan","","empresa","","","","","","",""
"deck.voc-B1.gaji","B1","Vocabulário B1","palavra","gaji","","salário","","","","","","",""
"deck.voc-B1.nasihat","B1","Vocabulário B1","palavra","nasihat","","conselho","","","","","","",""
"deck.voc-B1.keberhasilan","B1","Vocabulário B1","palavra","keberhasilan","","sucesso","","","","","","",""
"deck.voc-B1.kegagalan","B1","Vocabulário B1","palavra","kegagalan","","fracasso","","","","","","",""
"deck.voc-B1.usaha","B1","Vocabulário B1","palavra","usaha","","esforço; negócio","","","","","","",""
"deck.voc-B1.mungkin","B1","Vocabulário B1","palavra","mungkin","","talvez","","","","","","",""
"deck.voc-B1.masih","B1","Vocabulário B1","palavra","masih","","ainda","","","","","","",""
"deck.voc-B1.lingkungan","B1","Vocabulário B1","palavra","lingkungan","","ambiente","","","","","","",""
"deck.voc-B1.perlu","B1","Vocabulário B1","palavra","perlu","","necessário","","","","","","",""
"deck.voc-B1.sulit","B1","Vocabulário B1","palavra","sulit","","difícil","","","","","","",""
"alfa.id-son1.c","A1","Alfabeto e afixos: Letras e combinações","alfabetização","c","tch","cinta: amor","","","","","","",""
"alfa.id-son1.ng","A1","Alfabeto e afixos: Letras e combinações","alfabetização","ng","nasal único, como em inglês sing","bunga: flor","","","","","","",""
"alfa.id-son1.ny","A1","Alfabeto e afixos: Letras e combinações","alfabetização","ny","nh","nyanyi: cantar","","","","","","",""
"alfa.id-son1.sy","A1","Alfabeto e afixos: Letras e combinações","alfabetização","sy","x de xícara","syarat: condição","","","","","","",""
"alfa.id-son1.kh","A1","Alfabeto e afixos: Letras e combinações","alfabetização","kh","rr forte de carro","khusus: especial","","","","","","",""
"alfa.id-son1.k final","A1","Alfabeto e afixos: Letras e combinações","alfabetização","k final","corte seco na garganta","tidak: não","","","","","","",""
"alfa.id-son1.j","A1","Alfabeto e afixos: Letras e combinações","alfabetização","j","dj","jalan: rua","","","","","","",""
"alfa.id-son1.h","A1","Alfabeto e afixos: Letras e combinações","alfabetização","h","sempre aspirado","hari: dia","","","","","","",""
"alfa.id-son2.membaca","A1","Alfabeto e afixos: Afixos frequentes","alfabetização","membaca","me-: verbo ativo","ler, da raiz baca","","","","","","",""
"alfa.id-son2.bekerja","A1","Alfabeto e afixos: Afixos frequentes","alfabetização","bekerja","ber-: verbo sem objeto","trabalhar, da raiz kerja","","","","","","",""
"alfa.id-son2.dibaca","A1","Alfabeto e afixos: Afixos frequentes","alfabetização","dibaca","di-: voz passiva","ser lido","","","","","","",""
"alfa.id-son2.makanan","A1","Alfabeto e afixos: Afixos frequentes","alfabetização","makanan","-an: forma substantivo","comida, da raiz makan","","","","","","",""
"alfa.id-son2.bukunya","A1","Alfabeto e afixos: Afixos frequentes","alfabetização","bukunya","-nya: dele, dela; o tal","o livro dele","","","","","","",""
"alfa.id-son2.kesehatan","A1","Alfabeto e afixos: Afixos frequentes","alfabetização","kesehatan","ke- e -an: substantivo abstrato","saúde, da raiz sehat","","","","","","",""
"cult.id-c1","","Língua e sociedade","nota cultural","","","Uma língua para unir um arquipélago: O indonésio é uma forma padronizada do malaio, língua de comércio da região havia séculos. Em 1928, o Juramento da Juventude o declarou língua da nação que ainda ia nascer. A maioria dos indonésios o aprende como segunda língua, depois do javanês, do sundanês ou de outra das centenas de línguas do país.","","","","","","",""
"cult.id-c2","","Regiões","nota cultural","","","Indonésio e malaio: Indonésio e malaio da Malásia são mutuamente compreensíveis, com diferenças de vocabulário: o indonésio tem muitos empréstimos do holandês e do javanês. A fala informal de Jacarta, com gue para eu e lu para você, é bem distante do padrão dos livros.","","","","","","",""
"cult.id-c3","","Folclore","nota cultural","","","Wayang, batik e gamelão: No wayang kulit, bonecos de couro projetam sombras numa tela enquanto um só narrador conta episódios do Ramáiana e do Mahabárata, ao som do gamelão. O batik, tecido tingido com cera, tem padrões que identificam região e ocasião.","","","","","","",""
"cult.id-c4","","Religião","nota cultural","","","O maior país muçulmano e Bali hindu: A Indonésia tem a maior população muçulmana do mundo, e o Estado reconhece seis religiões: islamismo, protestantismo, catolicismo, hinduísmo, budismo e confucionismo. Bali é de maioria hindu e celebra o Nyepi, dia de silêncio em que a ilha inteira para.","","","","","","",""
"cult.id-c5","","História","nota cultural","","","De Srivijaya à independência: O reino de Srivijaya, em Sumatra, e depois o de Majapahit, em Java, dominaram o comércio marítimo. Os holandeses controlaram o arquipélago por cerca de três séculos. Sukarno e Hatta proclamaram a independência em 17 de agosto de 1945.","","","","","","",""
```
