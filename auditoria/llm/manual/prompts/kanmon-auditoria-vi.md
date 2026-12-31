# Auditoria do conteúdo de vietnamita do Kanmon

Você vai auditar o material de uma ferramenta de ensino de vietnamita para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 157 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 157.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"vi1.q0","A1","Cumprimentos e là","completar","là","","Sou estudante: Tôi （　） sinh viên.","erradas: có | ở | không","","","","","",""
"vi1.q1","A1","Cumprimentos e là","completar","tên","","Eu me chamo Ana: Tôi （　） là Ana.","erradas: là | khỏe | bạn","","","","","",""
"vi1.q2","A1","Cumprimentos e là","completar","Đây","","Isto é um livro: （　） là sách.","erradas: Tôi | Bạn | Gì","","","","","",""
"vi1.q3","A1","Cumprimentos e là","completar","khỏe","","Estou bem: Tôi （　）.","erradas: là khỏe | có khỏe | ở khỏe","","","","","",""
"vi1.q4","A1","Cumprimentos e là","completar","chị","","Para falar com uma mulher um pouco mais velha, você usa","erradas: anh | em | tôi","","","","","",""
"vi1.q5","A1","Cumprimentos e là","completar","em","","Para falar com alguém mais jovem, você usa","erradas: chị | anh | ông","","","","","",""
"vi1.q6","A1","Cumprimentos e là","montar a frase","Tôi là sinh viên","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"vi1.q7","A1","Cumprimentos e là","montar a frase","Tôi tên là Ana","","Eu me chamo Ana.","há outra ordem aceitável? · já aceitas também: tên Tôi là Ana","","","","","",""
"vi1.g0.ex0","A1","Cumprimentos e là","exemplo","Xin chào! Bạn khỏe không?","","Olá! Você está bem?","Cumprimentos","","","","","",""
"vi1.g0.ex1","A1","Cumprimentos e là","exemplo","Tôi khỏe, cảm ơn.","","Estou bem, obrigado.","Cumprimentos","","","","","",""
"vi1.g0","A1","Cumprimentos e là","explicação","Cumprimentos","","Xin chào serve a qualquer hora. Para perguntar como vai, usa-se khỏe không?","","","","","","",""
"vi1.g1.ex0","A1","Cumprimentos e là","exemplo","Tôi là sinh viên.","","Sou estudante.","là liga dois nomes","","","","","",""
"vi1.g1.ex1","A1","Cumprimentos e là","exemplo","Đây là sách.","","Isto é um livro.","là liga dois nomes","","","","","",""
"vi1.g1","A1","Cumprimentos e là","explicação","là liga dois nomes","","là faz o papel de ser entre substantivos. Com adjetivo não se usa: Tôi khỏe.","","","","","","",""
"vi1.g2.ex0","A1","Cumprimentos e là","exemplo","Tôi tên là Ana.","","Eu me chamo Ana.","Pronomes de parentesco","","","","","",""
"vi1.g2","A1","Cumprimentos e là","explicação","Pronomes de parentesco","","tôi é eu neutro. Para você, escolhe-se pela idade e pelo sexo: anh (homem um pouco mais velho), chị (mulher um pouco mais velha), em (mais jovem), bạn (amigo, da mesma idade). Entre conhecidos, anh, chị e em servem também para dizer eu.","","","","","","",""
"vi2.q0","A1","Negação, posse e classificadores","completar","không","","Não sei: Tôi （　） biết.","erradas: là | có | của","","","","","",""
"vi2.q1","A1","Negação, posse e classificadores","completar","không phải là","","Não sou professor: Tôi （　） giáo viên.","erradas: không | có | của","","","","","",""
"vi2.q2","A1","Negação, posse e classificadores","completar","có","","Tenho carro: Tôi （　） xe hơi.","erradas: là | ở | của","","","","","",""
"vi2.q3","A1","Negação, posse e classificadores","completar","của","","Meu livro: sách （　） tôi","erradas: là | có | ở","","","","","",""
"vi2.q4","A1","Negação, posse e classificadores","completar","quyển","","Um livro: một （　） sách","erradas: con | người | là","","","","","",""
"vi2.q5","A1","Negação, posse e classificadores","completar","con","","Um cachorro: một （　） chó","erradas: quyển | cái | của","","","","","",""
"vi2.q6","A1","Negação, posse e classificadores","completar","nhà lớn","","Casa grande:","erradas: lớn nhà | nhà của | có nhà","","","","","",""
"vi2.q7","A1","Negação, posse e classificadores","montar a frase","Tôi ở nhà","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"vi2.q8","A1","Negação, posse e classificadores","montar a frase","Tôi có xe hơi","","Tenho carro.","há outra ordem aceitável?","","","","","",""
"vi2.g0.ex0","A1","Negação, posse e classificadores","exemplo","Tôi không biết.","","Não sei.","Negação","","","","","",""
"vi2.g0.ex1","A1","Negação, posse e classificadores","exemplo","Tôi không phải là giáo viên.","","Não sou professor.","Negação","","","","","",""
"vi2.g0","A1","Negação, posse e classificadores","explicação","Negação","","không vem antes do verbo ou do adjetivo. Com substantivo, usa-se không phải là.","","","","","","",""
"vi2.g1.ex0","A1","Negação, posse e classificadores","exemplo","Tôi có xe hơi.","","Tenho carro.","Ter, posse e adjetivo","","","","","",""
"vi2.g1.ex1","A1","Negação, posse e classificadores","exemplo","sách của tôi","","meu livro","Ter, posse e adjetivo","","","","","",""
"vi2.g1.ex2","A1","Negação, posse e classificadores","exemplo","nhà lớn","","casa grande","Ter, posse e adjetivo","","","","","",""
"vi2.g1","A1","Negação, posse e classificadores","explicação","Ter, posse e adjetivo","","có é ter. của marca o dono. O adjetivo vem depois do substantivo.","","","","","","",""
"vi2.g2.ex0","A1","Negação, posse e classificadores","exemplo","một quyển sách","","um livro","Classificadores e lugar","","","","","",""
"vi2.g2.ex1","A1","Negação, posse e classificadores","exemplo","Tôi ở nhà.","","Estou em casa.","Classificadores e lugar","","","","","",""
"vi2.g2","A1","Negação, posse e classificadores","explicação","Classificadores e lugar","","Para contar, entra um classificador: cái (coisas), con (animais), quyển (livros), người (pessoas), chiếc (veículos e peças avulsas). ở indica onde.","","","","","","",""
"vi3.q0","A1","Perguntas e gostos","completar","ở đâu","","Onde você mora? Bạn sống （　）?","erradas: khi nào | tại sao | là gì","","","","","",""
"vi3.q1","A1","Perguntas e gostos","completar","gì","","Como você se chama? Bạn tên là （　）?","erradas: ai | đâu | không","","","","","",""
"vi3.q2","A1","Perguntas e gostos","completar","ai","","Quem?","erradas: gì | ở đâu | khi nào","","","","","",""
"vi3.q3","A1","Perguntas e gostos","completar","tại sao","","Por quê?","erradas: khi nào | ở đâu | ai","","","","","",""
"vi3.q4","A1","Perguntas e gostos","completar","thích","","Gosto de chá: Tôi （　） trà.","erradas: nói | hiểu | sống","","","","","",""
"vi3.q5","A1","Perguntas e gostos","completar","hiểu","","Não entendo: Tôi không （　）.","erradas: thích | nói | có","","","","","",""
"vi3.q6","A1","Perguntas e gostos","completar","nói","","Falo vietnamita: Tôi （　） tiếng Việt.","erradas: hiểu | sống | là","","","","","",""
"vi3.q7","A1","Perguntas e gostos","montar a frase","Tôi thích trà","","Gosto de chá.","há outra ordem aceitável?","","","","","",""
"vi3.q8","A1","Perguntas e gostos","montar a frase","Tôi không hiểu","","Não entendo.","há outra ordem aceitável?","","","","","",""
"vi3.g0.ex0","A1","Perguntas e gostos","exemplo","Bạn sống ở đâu?","","Onde você mora?","Palavras interrogativas","","","","","",""
"vi3.g0.ex1","A1","Perguntas e gostos","exemplo","Bạn tên là gì?","","Como você se chama?","Palavras interrogativas","","","","","",""
"vi3.g0","A1","Perguntas e gostos","explicação","Palavras interrogativas","","Ficam no lugar da resposta: gì (o quê), ai (quem), ở đâu (onde), khi nào (quando), tại sao (por quê).","","","","","","",""
"vi3.g1.ex0","A1","Perguntas e gostos","exemplo","Bạn có nói tiếng Việt không?","","Você fala vietnamita?","Pergunta de sim ou não","","","","","",""
"vi3.g1","A1","Perguntas e gostos","explicação","Pergunta de sim ou não","","có … không? em volta do verbo, ou só không no fim.","","","","","","",""
"vi3.g2.ex0","A1","Perguntas e gostos","exemplo","Tôi nói tiếng Việt.","","Falo vietnamita.","Falar, gostar e entender","","","","","",""
"vi3.g2.ex1","A1","Perguntas e gostos","exemplo","Tôi thích trà.","","Gosto de chá.","Falar, gostar e entender","","","","","",""
"vi3.g2.ex2","A1","Perguntas e gostos","exemplo","Tôi không hiểu.","","Não entendo.","Falar, gostar e entender","","","","","",""
"vi3.g2","A1","Perguntas e gostos","explicação","Falar, gostar e entender","","nói (falar), thích (gostar), hiểu (entender).","","","","","","",""
"vi4.q0","A2","A2: marcas de tempo","completar","đã","","Já comi: Tôi （　） ăn rồi.","erradas: sẽ | đang | chưa","","","","","",""
"vi4.q1","A2","A2: marcas de tempo","completar","chưa","","Ainda não comi: Tôi （　） ăn.","erradas: đã | sẽ | rồi","","","","","",""
"vi4.q2","A2","A2: marcas de tempo","completar","đang","","Estou lendo um livro: Tôi （　） đọc sách.","erradas: đã | sẽ | chưa","","","","","",""
"vi4.q3","A2","A2: marcas de tempo","completar","sẽ","","Amanhã eu irei: Ngày mai tôi （　） đi.","erradas: đã | đang | rồi","","","","","",""
"vi4.q4","A2","A2: marcas de tempo","completar","hôm qua","","Ontem:","erradas: hôm nay | ngày mai | bây giờ","","","","","",""
"vi4.q5","A2","A2: marcas de tempo","completar","rồi","","A palavra que indica já, no fim da frase:","erradas: chưa | sẽ | đang","","","","","",""
"vi4.q6","A2","A2: marcas de tempo","montar a frase","Tôi chưa ăn","","Ainda não comi.","há outra ordem aceitável?","","","","","",""
"vi4.q7","A2","A2: marcas de tempo","montar a frase","Ngày mai tôi sẽ đi","","Amanhã eu irei.","há outra ordem aceitável? · já aceitas também: tôi sẽ đi Ngày mai","","","","","",""
"vi4.g0.ex0","A2","A2: marcas de tempo","exemplo","Tôi đã ăn rồi.","","Já comi.","Passado e já","","","","","",""
"vi4.g0","A2","A2: marcas de tempo","explicação","Passado e já","","đã antes do verbo indica passado; rồi no fim indica já. Na conversa, muitas vezes basta rồi: Tôi ăn rồi (já comi).","","","","","","",""
"vi4.g1.ex0","A2","A2: marcas de tempo","exemplo","Tôi chưa ăn.","","Ainda não comi.","Ainda não","","","","","",""
"vi4.g1","A2","A2: marcas de tempo","explicação","Ainda não","","chưa antes do verbo.","","","","","","",""
"vi4.g2.ex0","A2","A2: marcas de tempo","exemplo","Tôi đang đọc sách.","","Estou lendo um livro.","Agora e depois","","","","","",""
"vi4.g2.ex1","A2","A2: marcas de tempo","exemplo","Ngày mai tôi sẽ đi.","","Amanhã eu irei.","Agora e depois","","","","","",""
"vi4.g2","A2","A2: marcas de tempo","explicação","Agora e depois","","đang: ação em curso. sẽ: futuro.","","","","","","",""
"vi5.q0","B1","B1: poder, dever e condição","completar","có thể","","Posso vir: Tôi （　） đến.","erradas: phải | nếu | vì","","","","","",""
"vi5.q1","B1","B1: poder, dever e condição","completar","phải","","Tenho de ir: Tôi （　） đi.","erradas: có thể | muốn | thì","","","","","",""
"vi5.q2","B1","B1: poder, dever e condição","completar","muốn","","Quero ir: Tôi （　） đi.","erradas: phải | nếu | vì","","","","","",""
"vi5.q3","B1","B1: poder, dever e condição","completar","Nếu","","Se chover, não vou: （　） trời mưa thì tôi không đi.","erradas: Vì | Nhưng | Rồi","","","","","",""
"vi5.q4","B1","B1: poder, dever e condição","completar","vì","","Porque:","erradas: nhưng | nếu | thì","","","","","",""
"vi5.q5","B1","B1: poder, dever e condição","completar","nhưng","","Mas:","erradas: vì | nếu | rất","","","","","",""
"vi5.q6","B1","B1: poder, dever e condição","montar a frase","Tôi phải đi","","Tenho de ir.","há outra ordem aceitável?","","","","","",""
"vi5.q7","B1","B1: poder, dever e condição","montar a frase","Nếu trời mưa thì tôi không đi","","Se chover, não vou.","há outra ordem aceitável?","","","","","",""
"vi5.g0.ex0","B1","B1: poder, dever e condição","exemplo","Tôi có thể đến.","","Posso vir.","Poder e querer","","","","","",""
"vi5.g0.ex1","B1","B1: poder, dever e condição","exemplo","Tôi muốn đi.","","Quero ir.","Poder e querer","","","","","",""
"vi5.g0","B1","B1: poder, dever e condição","explicação","Poder e querer","","có thể (poder), muốn (querer).","","","","","","",""
"vi5.g1.ex0","B1","B1: poder, dever e condição","exemplo","Tôi phải đi.","","Tenho de ir.","Dever","","","","","",""
"vi5.g1.ex1","B1","B1: poder, dever e condição","exemplo","Bạn nên nghỉ.","","Você deveria descansar.","Dever","","","","","",""
"vi5.g1","B1","B1: poder, dever e condição","explicação","Dever","","phải (ter de), nên (dever, como conselho). Atenção: không phải + verbo quer dizer não precisar; không phải là quer dizer não é.","","","","","","",""
"vi5.g2.ex0","B1","B1: poder, dever e condição","exemplo","Nếu trời mưa thì tôi không đi.","","Se chover, não vou.","Condição e conectores","","","","","",""
"vi5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","nếu (se) … thì (então); na fala, um dos dois pode cair. vì (porque), nhưng (mas), nên (por isso).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Xin chào! Tôi tên là Ana. Bạn tên là gì?","","Olá! Eu me chamo Ana. Como você se chama?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Tôi tên là Pedro. Rất vui được gặp bạn.","","Eu me chamo Pedro. Muito prazer em conhecer você.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Bạn đến từ đâu?","","De onde você vem?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Tôi đến từ Brazil. Còn bạn?","","Venho do Brasil. E você?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Tôi đến từ Hà Nội. Bạn có nói tiếng Việt không?","","Venho de Hanói. Você fala vietnamita?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Có, một chút.","","Sim, um pouco.","fala B","","","","","",""
"deck.voc.xin chào","A1","Primeiras palavras","palavra","xin chào","","olá","","","","","","",""
"deck.voc.cảm ơn","A1","Primeiras palavras","palavra","cảm ơn","","obrigado","","","","","","",""
"deck.voc.vâng","A1","Primeiras palavras","palavra","vâng","","sim","","","","","","",""
"deck.voc.không","A1","Primeiras palavras","palavra","không","","não","","","","","","",""
"deck.voc.nhà","A1","Primeiras palavras","palavra","nhà","","casa","","","","","","",""
"deck.voc.nước","A1","Primeiras palavras","palavra","nước","","água","","","","","","",""
"deck.voc.bánh mì","A1","Primeiras palavras","palavra","bánh mì","","pão","","","","","","",""
"deck.voc.bạn bè","A1","Primeiras palavras","palavra","bạn bè","","amigos","","","","","","",""
"deck.voc.công việc","A1","Primeiras palavras","palavra","công việc","","trabalho","","","","","","",""
"deck.voc.trường học","A1","Primeiras palavras","palavra","trường học","","escola","","","","","","",""
"deck.voc.hôm nay","A1","Primeiras palavras","palavra","hôm nay","","hoje","","","","","","",""
"deck.voc.ngày mai","A1","Primeiras palavras","palavra","ngày mai","","amanhã","","","","","","",""
"deck.voc.hôm qua","A1","Primeiras palavras","palavra","hôm qua","","ontem","","","","","","",""
"deck.voc.đường phố","A1","Primeiras palavras","palavra","đường phố","","rua","","","","","","",""
"deck.voc.tiền","A1","Primeiras palavras","palavra","tiền","","dinheiro","","","","","","",""
"deck.voc.thời gian","A1","Primeiras palavras","palavra","thời gian","","tempo","","","","","","",""
"deck.voc.trẻ em","A1","Primeiras palavras","palavra","trẻ em","","criança","","","","","","",""
"deck.voc.phụ nữ","A1","Primeiras palavras","palavra","phụ nữ","","mulher","","","","","","",""
"deck.voc.đàn ông","A1","Primeiras palavras","palavra","đàn ông","","homem","","","","","","",""
"deck.voc.thành phố","A1","Primeiras palavras","palavra","thành phố","","cidade","","","","","","",""
"deck.voc.sách","A1","Primeiras palavras","palavra","sách","","livro","","","","","","",""
"deck.voc.xe hơi","A1","Primeiras palavras","palavra","xe hơi","","carro","","","","","","",""
"deck.voc.nhưng","A1","Primeiras palavras","palavra","nhưng","","mas","","","","","","",""
"deck.voc.rất","A1","Primeiras palavras","palavra","rất","","muito","","","","","","",""
"deck.voc-A2.bữa sáng","A2","Vocabulário A2","palavra","bữa sáng","","café da manhã","","","","","","",""
"deck.voc-A2.thức ăn","A2","Vocabulário A2","palavra","thức ăn","","comida","","","","","","",""
"deck.voc-A2.cửa hàng","A2","Vocabulário A2","palavra","cửa hàng","","loja","","","","","","",""
"deck.voc-A2.vé","A2","Vocabulário A2","palavra","vé","","passagem, ingresso","","","","","","",""
"deck.voc-A2.chuyến đi","A2","Vocabulário A2","palavra","chuyến đi","","viagem","","","","","","",""
"deck.voc-A2.kỳ nghỉ","A2","Vocabulário A2","palavra","kỳ nghỉ","","férias","","","","","","",""
"deck.voc-A2.nhà bếp","A2","Vocabulário A2","palavra","nhà bếp","","cozinha","","","","","","",""
"deck.voc-A2.chợ","A2","Vocabulário A2","palavra","chợ","","mercado","","","","","","",""
"deck.voc-A2.bên trái","A2","Vocabulário A2","palavra","bên trái","","à esquerda","","","","","","",""
"deck.voc-A2.bên phải","A2","Vocabulário A2","palavra","bên phải","","à direita","","","","","","",""
"deck.voc-A2.gần","A2","Vocabulário A2","palavra","gần","","perto","","","","","","",""
"deck.voc-A2.xa","A2","Vocabulário A2","palavra","xa","","longe","","","","","","",""
"deck.voc-B1.sự phát triển","B1","Vocabulário B1","palavra","sự phát triển","","desenvolvimento","","","","","","",""
"deck.voc-B1.công ty","B1","Vocabulário B1","palavra","công ty","","empresa","","","","","","",""
"deck.voc-B1.lương","B1","Vocabulário B1","palavra","lương","","salário","","","","","","",""
"deck.voc-B1.lời khuyên","B1","Vocabulário B1","palavra","lời khuyên","","conselho","","","","","","",""
"deck.voc-B1.thành công","B1","Vocabulário B1","palavra","thành công","","sucesso","","","","","","",""
"deck.voc-B1.thất bại","B1","Vocabulário B1","palavra","thất bại","","fracasso","","","","","","",""
"deck.voc-B1.nỗ lực","B1","Vocabulário B1","palavra","nỗ lực","","esforço","","","","","","",""
"deck.voc-B1.có lẽ","B1","Vocabulário B1","palavra","có lẽ","","talvez","","","","","","",""
"deck.voc-B1.vẫn","B1","Vocabulário B1","palavra","vẫn","","ainda","","","","","","",""
"deck.voc-B1.môi trường","B1","Vocabulário B1","palavra","môi trường","","ambiente","","","","","","",""
"deck.voc-B1.cần thiết","B1","Vocabulário B1","palavra","cần thiết","","necessário","","","","","","",""
"deck.voc-B1.khó","B1","Vocabulário B1","palavra","khó","","difícil","","","","","","",""
"alfa.vi-tons.ma","A1","Alfabeto e tons: Os seis tons","alfabetização","ma","tom plano, sem sinal","fantasma","","","","","","",""
"alfa.vi-tons.má","A1","Alfabeto e tons: Os seis tons","alfabetização","má","tom que sobe","mãe, no sul; bochecha","","","","","","",""
"alfa.vi-tons.mà","A1","Alfabeto e tons: Os seis tons","alfabetização","mà","tom que desce","mas; que","","","","","","",""
"alfa.vi-tons.mả","A1","Alfabeto e tons: Os seis tons","alfabetização","mả","tom que desce e volta a subir","túmulo","","","","","","",""
"alfa.vi-tons.mã","A1","Alfabeto e tons: Os seis tons","alfabetização","mã","tom que sobe com quebra na voz","código","","","","","","",""
"alfa.vi-tons.mạ","A1","Alfabeto e tons: Os seis tons","alfabetização","mạ","tom baixo e curto, cortado","muda de arroz","","","","","","",""
"alfa.vi-son1.đ","A1","Alfabeto e tons: Letras que enganam","alfabetização","đ","d do português","đi: ir","","","","","","",""
"alfa.vi-son1.d","A1","Alfabeto e tons: Letras que enganam","alfabetização","d","z, no norte; i, no sul","da: pele","","","","","","",""
"alfa.vi-son1.x","A1","Alfabeto e tons: Letras que enganam","alfabetização","x","s","xa: longe","","","","","","",""
"alfa.vi-son1.ph","A1","Alfabeto e tons: Letras que enganam","alfabetização","ph","f","phở: sopa de macarrão de arroz","","","","","","",""
"alfa.vi-son1.nh","A1","Alfabeto e tons: Letras que enganam","alfabetização","nh","nh do português","nhà: casa","","","","","","",""
"alfa.vi-son1.ng","A1","Alfabeto e tons: Letras que enganam","alfabetização","ng","nasal único, pode começar a palavra","ngủ: dormir","","","","","","",""
"alfa.vi-son1.ư","A1","Alfabeto e tons: Letras que enganam","alfabetização","ư","u com os lábios abertos","tư: quatro, em números compostos","","","","","","",""
"alfa.vi-son1.ơ","A1","Alfabeto e tons: Letras que enganam","alfabetização","ơ","o com os lábios abertos","mơ: sonhar","","","","","","",""
"cult.vi-c1","","Língua e sociedade","nota cultural","","","Do chữ Nôm ao alfabeto latino: Durante séculos, o vietnamita se escreveu com caracteres chineses e com o chữ Nôm, caracteres adaptados à língua. O alfabeto atual, o chữ Quốc ngữ, foi criado por missionários no século XVII, com participação de portugueses, e se tornou a escrita corrente no início do século XX. Por isso a grafia nh é a mesma do português.","","","","","","",""
"cult.vi-c2","","Regiões","nota cultural","","","Norte, centro e sul: Hanói, Huế e a Cidade de Ho Chi Minh têm pronúncias bem distintas. O norte distingue seis tons; o sul junta dois deles. A letra d soa z no norte e i no sul, e várias palavras do dia a dia mudam.","","","","","","",""
"cult.vi-c3","","Folclore","nota cultural","","","O Tết e os bonecos na água: O Tết, Ano-Novo lunar, é a festa mais importante: a família se reúne, come bánh chưng e visita parentes. No teatro de marionetes aquáticas, os bonecos se movem sobre um tanque, manejados por artistas escondidos atrás de uma cortina.","","","","","","",""
"cult.vi-c4","","Religião","nota cultural","","","Culto aos antepassados: Quase toda casa tem um altar para os antepassados, qualquer que seja a religião da família. Convivem o budismo, o catolicismo e religiões nascidas no país, como o caodaísmo. Boa parte da população se declara sem religião e ainda assim mantém esses ritos.","","","","","","",""
"cult.vi-c5","","História","nota cultural","","","Mil anos de domínio chinês e o século XX: O norte do Vietnã esteve sob domínio chinês por cerca de mil anos, até 938. A França colonizou o país no século XIX. Ho Chi Minh declarou a independência em 2 de setembro de 1945, e o país, dividido em 1954, foi reunificado em 1976, depois do fim da guerra, em 1975.","","","","","","",""
```
