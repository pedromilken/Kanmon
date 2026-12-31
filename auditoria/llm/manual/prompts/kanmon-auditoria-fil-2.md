# Auditoria do conteúdo de tagalo do Kanmon (parte 2 de 2)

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
"fil7b.g1.ex1","B2","B2: relato e contraste","exemplo","Alas-sais pa lang.","","Ainda são só seis horas.","na lang e pa lang","","","","","",""
"fil7b.g1","B2","B2: relato e contraste","explicação","na lang e pa lang","","na lang: deixa que, melhor assim (solução). pa lang: ainda só.","","","","","","",""
"fil7b.g2.ex0","B2","B2: relato e contraste","exemplo","Dahil sa trapik, nahuli ako.","","Por causa do trânsito, me atrasei.","dahil sa","","","","","",""
"fil7b.g2","B2","B2: relato e contraste","explicação","dahil sa","","Por causa de: dahil sa + substantivo; dahil kay + nome de pessoa (dahil kay Ana).","","","","","","",""
"fil7b.g3.ex0","B2","B2: relato e contraste","exemplo","Imbes na magreklamo, tumulong siya.","","Em vez de reclamar, ele ajudou.","imbes na e sa halip","","","","","",""
"fil7b.g3","B2","B2: relato e contraste","explicação","imbes na e sa halip","","imbes na / sa halip na + verbo ou substantivo: em vez de. Sa halip sozinho significa 'em vez disso'.","","","","","","",""
"fil7b.g4.ex0","B2","B2: relato e contraste","exemplo","Ikaw mismo ang nagsabi.","","Foi você mesmo quem disse.","mismo e pati","","","","","",""
"fil7b.g4.ex1","B2","B2: relato e contraste","exemplo","Pati ang guro ay natawa.","","Até o professor riu.","mismo e pati","","","","","",""
"fil7b.g4","B2","B2: relato e contraste","explicação","mismo e pati","","mismo: o próprio. pati: até, inclusive.","","","","","","",""
"fil8.q0","C1","C1","completar","ngunit","","Mas, em registro formal:","erradas: pero | kasi | tapos","","","","","",""
"fil8.q1","C1","C1","completar","sapagkat","","Porque, em registro formal:","erradas: kasi | kaya | pala","","","","","",""
"fil8.q2","C1","C1","completar","kalayaan","","Liberdade:","erradas: kabataan | kagandahan | kaibigan","","","","","",""
"fil8.q3","C1","C1","completar","makabayan","","Patriota, a favor da pátria:","erradas: kababayan | bayani | pambayan · nota: bayani é herói; kababayan é conterrâneo.","","","","","",""
"fil8.q4","C1","C1","completar","mangingisda","","Pescador:","erradas: palaisdaan | isdaan | mag-isda","","","","","",""
"fil8.q5","C1","C1","completar","que se ofende com facilidade","","Balat-sibuyas descreve alguém","erradas: generoso | sem dinheiro | muito corajoso","","","","","",""
"fil8.q6","C1","C1","completar","generoso","","Bukas-palad descreve alguém","erradas: que se ofende com facilidade | preguiçoso | sem dinheiro","","","","","",""
"fil8.q7","C1","C1","montar a frase","Ang bahay ay maganda","","A casa é bonita (ordem formal).","há outra ordem aceitável?","","","","","",""
"fil8.q8","C1","C1","montar a frase","Makabayan siya ngunit mahirap","","Ele é patriota, mas é pobre.","há outra ordem aceitável?","","","","","",""
"fil8.g0.ex0","C1","C1","exemplo","Mahirap siya ngunit masaya.","","Ele é pobre, mas feliz (formal).","Três registros","","","","","",""
"fil8.g0","C1","C1","explicação","Três registros","","O filipino formal de textos e discursos usa ngunit e subalit (mas), sapagkat (porque) e a inversão com ay. A fala comum usa pero e kasi. Nas cidades, mistura-se com inglês: é o Taglish.","","","","","","",""
"fil8.g1.ex0","C1","C1","exemplo","makabayan","","patriota","Afixos de alto registro","","","","","",""
"fil8.g1.ex1","C1","C1","exemplo","mangingisda","","pescador","Afixos de alto registro","","","","","",""
"fil8.g1.ex2","C1","C1","exemplo","kalayaan","","liberdade","Afixos de alto registro","","","","","",""
"fil8.g1.ex3","C1","C1","exemplo","kabataan","","juventude","Afixos de alto registro","","","","","",""
"fil8.g1","C1","C1","explicação","Afixos de alto registro","","maka-: a favor de. mang-: ofício ou hábito. ka-…-an: qualidade ou coletivo. pala-: quem tem o costume de.","","","","","","",""
"fil8.g2.ex0","C1","C1","exemplo","Balat-sibuyas siya.","","Ele se ofende com facilidade.","Sawikain: expressões idiomáticas","","","","","",""
"fil8.g2","C1","C1","explicação","Sawikain: expressões idiomáticas","","balat-sibuyas (pele de cebola): quem se ofende com facilidade. bukas-palad (palma aberta): generoso. butas ang bulsa (bolso furado): sem dinheiro.","","","","","","",""
"fil8.g3.ex0","C1","C1","exemplo","kuya, ate","","irmão mais velho, irmã mais velha","Camadas do vocabulário","","","","","",""
"fil8.g3","C1","C1","explicação","Camadas do vocabulário","","O tagalo guarda palavras do sânscrito e do malaio (guro, mukha), do hokkien (ate, kuya, pansit, susi), milhares do espanhol (mesa, silya, kutsara, Diyos) e, hoje, do inglês.","","","","","","",""
"fil8b.q0","C1","C1: provérbios e precisão","completar","Kung may tiyaga, may nilaga","","Quem persevera colhe o resultado:","erradas: Kapag may isinuksok, may mabubunot | Daig ng maagap ang masipag | Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan","","","","","",""
"fil8b.q1","C1","C1: provérbios e precisão","completar","Kapag may isinuksok, may mabubunot","","Quem guardou tem de onde tirar:","erradas: Kung may tiyaga, may nilaga | Daig ng maagap ang masipag | Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan","","","","","",""
"fil8b.q2","C1","C1: provérbios e precisão","completar","nang","","Ele correu depressa: Tumakbo siya （　） mabilis.","erradas: ng | ang | sa","","","","","",""
"fil8b.q3","C1","C1: provérbios e precisão","completar","ng","","Ele comprou um livro: Bumili siya （　） aklat.","erradas: nang | si | kay","","","","","",""
"fil8b.q4","C1","C1: provérbios e precisão","completar","rin","","A casa também é bonita: Maganda （　） ang bahay.","erradas: din | nang | mga","","","","","",""
"fil8b.q5","C1","C1: provérbios e precisão","completar","din","","Ele também é bondoso: Mabait （　） siya.","erradas: rin | nang | mga","","","","","",""
"fil8b.q6","C1","C1: provérbios e precisão","completar","Samakatuwid","","Portanto, precisamos agir: （　）, kailangan nating kumilos.","erradas: Gayunpaman | Bukod dito | Sa madaling salita","","","","","",""
"fil8b.q7","C1","C1: provérbios e precisão","montar a frase","Tumakbo siya nang mabilis","","Ele correu depressa.","há outra ordem aceitável?","","","","","",""
"fil8b.q8","C1","C1: provérbios e precisão","montar a frase","Samakatuwid kailangan nating kumilos","","Portanto, precisamos agir.","há outra ordem aceitável?","","","","","",""
"fil8b.g0.ex0","C1","C1: provérbios e precisão","exemplo","Kung may tiyaga, may nilaga.","","Quem persevera colhe o resultado.","Quatro provérbios (salawikain)","","","","","",""
"fil8b.g0","C1","C1: provérbios e precisão","explicação","Quatro provérbios (salawikain)","","Kung may tiyaga, may nilaga: quem tem paciência tem cozido. Kapag may isinuksok, may mabubunot: quem guardou tem de onde tirar. Daig ng maagap ang masipag: o precavido vence o esforçado. Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan: quem não olha de onde veio não chega aonde vai.","","","","","","",""
"fil8b.g1.ex0","C1","C1: provérbios e precisão","exemplo","Tumakbo siya nang mabilis.","","Ele correu depressa.","nang e ng","","","","","",""
"fil8b.g1.ex1","C1","C1: provérbios e precisão","exemplo","Bumili siya ng aklat.","","Ele comprou um livro.","nang e ng","","","","","",""
"fil8b.g1","C1","C1: provérbios e precisão","explicação","nang e ng","","ng marca posse, objeto e o ator em frases de foco no paciente; como ligação depois de palavra terminada em vogal (magandang umaga = maganda + ng) equivale a 'na'. nang liga o verbo ao modo (como), indica quando em oração temporal (Nang dumating siya...) e para que; também intensifica com verbo repetido (kumain nang kumain).","","","","","","",""
"fil8b.g2.ex0","C1","C1: provérbios e precisão","exemplo","Maganda rin ang bahay.","","A casa também é bonita.","din e rin, daw e raw","","","","","",""
"fil8b.g2.ex1","C1","C1: provérbios e precisão","exemplo","Mabait din siya.","","Ele também é bondoso.","din e rin, daw e raw","","","","","",""
"fil8b.g2","C1","C1: provérbios e precisão","explicação","din e rin, daw e raw","","Depois de vogal, w ou y usa-se rin e raw; depois de consoante, din e daw.","","","","","","",""
"fil8b.g3.ex0","C1","C1: provérbios e precisão","exemplo","Samakatuwid, kailangan nating kumilos.","","Portanto, precisamos agir.","Conectores formais","","","","","",""
"fil8b.g3","C1","C1: provérbios e precisão","explicação","Conectores formais","","samakatuwid (portanto), bukod dito (além disso), sa madaling salita (em outras palavras), gayunpaman (no entanto).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","Magandang umaga! Ako si Ana. Ano ang pangalan mo?","","Bom dia! Eu sou Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Magandang umaga! Ako si Pedro.","","Bom dia! Eu sou Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","Taga-saan ka, Pedro?","","De onde você é, Pedro?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Taga-Brazil ako.","","Sou do Brasil.","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Estudyante ka ba?","","Você é estudante?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Oo, estudyante ako. Ikinagagalak kitang makilala.","","Sim, sou estudante. Prazer em conhecê-la.","fala B","","","","","",""
"dlg1.0","A1","Na feira","diálogo","Magandang hapon po. Ano po ang sa inyo?","","Boa tarde. O que o senhor deseja?","fala A","","","","","",""
"dlg1.1","A1","Na feira","diálogo","Magkano po ang mangga?","","Quanto custa a manga?","fala B","","","","","",""
"dlg1.2","A1","Na feira","diálogo","Singkuwenta pesos po ang isang kilo.","","Cinquenta pesos o quilo.","fala A","","","","","",""
"dlg1.3","A1","Na feira","diálogo","Pabili po ng dalawang kilo.","","Quero comprar dois quilos, por favor.","fala B","","","","","",""
"dlg1.4","A1","Na feira","diálogo","Heto po. Salamat po!","","Aqui está. Obrigada!","fala A","","","","","",""
"dlg1.5","A1","Na feira","diálogo","Salamat din po.","","Obrigado também.","fala B","","","","","",""
"dlg2.0","A1","A rotina","diálogo","Anong oras ka gumigising?","","A que horas você acorda?","fala A","","","","","",""
"dlg2.1","A1","A rotina","diálogo","Gumigising ako nang alas-kuwatro.","","Acordo às quatro.","fala B","","","","","",""
"dlg2.2","A1","A rotina","diálogo","Ang aga! Ano ang ginagawa mo sa umaga?","","Que cedo! O que você faz de manhã?","fala A","","","","","",""
"dlg2.3","A1","A rotina","diálogo","Nag-aaral ako ng Tagalog.","","Estudo tagalo.","fala B","","","","","",""
"dlg2.4","A1","A rotina","diálogo","Mahirap ba ang Tagalog?","","O tagalo é difícil?","fala A","","","","","",""
"dlg2.5","A1","A rotina","diálogo","Medyo mahirap, pero masaya.","","Um pouco difícil, mas divertido.","fala B","","","","","",""
"deck.bayb.ᜀ","A1","Baybayin","sinal","ᜀ","a","vogal","","","","","","",""
"deck.bayb.ᜁ","A1","Baybayin","sinal","ᜁ","e, i","vogal","","","","","","",""
"deck.bayb.ᜂ","A1","Baybayin","sinal","ᜂ","o, u","vogal","","","","","","",""
"deck.bayb.ᜃ","A1","Baybayin","sinal","ᜃ","ka","sinal da escrita; lê-se ka","","","","","","",""
"deck.bayb.ᜄ","A1","Baybayin","sinal","ᜄ","ga","sinal da escrita; lê-se ga","","","","","","",""
"deck.bayb.ᜅ","A1","Baybayin","sinal","ᜅ","nga","sinal da escrita; lê-se nga","","","","","","",""
"deck.bayb.ᜆ","A1","Baybayin","sinal","ᜆ","ta","sinal da escrita; lê-se ta","","","","","","",""
"deck.bayb.ᜇ","A1","Baybayin","sinal","ᜇ","da, ra","sinal da escrita; lê-se da, ra","","","","","","",""
"deck.bayb.ᜈ","A1","Baybayin","sinal","ᜈ","na","sinal da escrita; lê-se na","","","","","","",""
"deck.bayb.ᜉ","A1","Baybayin","sinal","ᜉ","pa","sinal da escrita; lê-se pa","","","","","","",""
"deck.bayb.ᜊ","A1","Baybayin","sinal","ᜊ","ba","sinal da escrita; lê-se ba","","","","","","",""
"deck.bayb.ᜋ","A1","Baybayin","sinal","ᜋ","ma","sinal da escrita; lê-se ma","","","","","","",""
"deck.bayb.ᜌ","A1","Baybayin","sinal","ᜌ","ya","sinal da escrita; lê-se ya","","","","","","",""
"deck.bayb.ᜎ","A1","Baybayin","sinal","ᜎ","la","sinal da escrita; lê-se la","","","","","","",""
"deck.bayb.ᜏ","A1","Baybayin","sinal","ᜏ","wa","sinal da escrita; lê-se wa","","","","","","",""
"deck.bayb.ᜐ","A1","Baybayin","sinal","ᜐ","sa","sinal da escrita; lê-se sa","","","","","","",""
"deck.bayb.ᜑ","A1","Baybayin","sinal","ᜑ","ha","sinal da escrita; lê-se ha","","","","","","",""
"deck.voc.ako","A1","Primeiras palavras","palavra","ako","","eu","","","","","","",""
"deck.voc.ikaw","A1","Primeiras palavras","palavra","ikaw","","você","","","","","","",""
"deck.voc.siya","A1","Primeiras palavras","palavra","siya","","ele, ela","","","","","","",""
"deck.voc.kami","A1","Primeiras palavras","palavra","kami","","nós (sem você)","","","","","","",""
"deck.voc.tayo","A1","Primeiras palavras","palavra","tayo","","nós (com você)","","","","","","",""
"deck.voc.sila","A1","Primeiras palavras","palavra","sila","","eles, elas","","","","","","",""
"deck.voc.oo","A1","Primeiras palavras","palavra","oo","","sim","","","","","","",""
"deck.voc.hindi","A1","Primeiras palavras","palavra","hindi","","não","","","","","","",""
"deck.voc.salamat","A1","Primeiras palavras","palavra","salamat","","obrigado","","","","","","",""
"deck.voc.kumusta","A1","Primeiras palavras","palavra","kumusta","","como vai","","","","","","",""
"deck.voc.pangalan","A1","Primeiras palavras","palavra","pangalan","","nome","","","","","","",""
"deck.voc.bahay","A1","Primeiras palavras","palavra","bahay","","casa","","","","","","",""
"deck.voc.tubig","A1","Primeiras palavras","palavra","tubig","","água","","","","","","",""
"deck.voc.kanin","A1","Primeiras palavras","palavra","kanin","","arroz cozido","","","","","","",""
"deck.voc.pagkain","A1","Primeiras palavras","palavra","pagkain","","comida","","","","","","",""
"deck.voc.kaibigan","A1","Primeiras palavras","palavra","kaibigan","","amigo","","","","","","",""
"deck.voc.guro","A1","Primeiras palavras","palavra","guro","","professor","","","","","","",""
"deck.voc.estudyante","A1","Primeiras palavras","palavra","estudyante","","estudante","","","","","","",""
"deck.voc.paaralan","A1","Primeiras palavras","palavra","paaralan","","escola","","","","","","",""
"deck.voc.ngayon","A1","Primeiras palavras","palavra","ngayon","","agora, hoje","","","","","","",""
"deck.voc.bukas","A1","Primeiras palavras","palavra","bukas","","amanhã","","","","","","",""
"deck.voc.kahapon","A1","Primeiras palavras","palavra","kahapon","","ontem","","","","","","",""
"deck.voc.magkano","A1","Primeiras palavras","palavra","magkano","","quanto custa","","","","","","",""
"deck.voc.maganda","A1","Primeiras palavras","palavra","maganda","","bonito","","","","","","",""
"deck.voc-A2.umaga","A2","Vocabulário CEFR A2","palavra","umaga","","manhã","","","","","","",""
"deck.voc-A2.gabi","A2","Vocabulário CEFR A2","palavra","gabi","","noite","","","","","","",""
"deck.voc-A2.araw","A2","Vocabulário CEFR A2","palavra","araw","","dia, sol","","","","","","",""
"deck.voc-A2.linggo","A2","Vocabulário CEFR A2","palavra","linggo","","semana; com maiúscula (Linggo), domingo","","","","","","",""
"deck.voc-A2.buwan","A2","Vocabulário CEFR A2","palavra","buwan","","mês, lua","","","","","","",""
"deck.voc-A2.taon","A2","Vocabulário CEFR A2","palavra","taon","","ano","","","","","","",""
"deck.voc-A2.pamilya","A2","Vocabulário CEFR A2","palavra","pamilya","","família","","","","","","",""
"deck.voc-A2.trabaho","A2","Vocabulário CEFR A2","palavra","trabaho","","trabalho","","","","","","",""
"deck.voc-A2.pera","A2","Vocabulário CEFR A2","palavra","pera","","dinheiro","","","","","","",""
"deck.voc-A2.palengke","A2","Vocabulário CEFR A2","palavra","palengke","","feira, mercado","","","","","","",""
"deck.voc-A2.malaki","A2","Vocabulário CEFR A2","palavra","malaki","","grande","","","","","","",""
"deck.voc-A2.maliit","A2","Vocabulário CEFR A2","palavra","maliit","","pequeno","","","","","","",""
"deck.voc-A2.mabilis","A2","Vocabulário CEFR A2","palavra","mabilis","","rápido","","","","","","",""
"deck.voc-A2.mabagal","A2","Vocabulário CEFR A2","palavra","mabagal","","lento","","","","","","",""
"deck.voc-A2.mura","A2","Vocabulário CEFR A2","palavra","mura","","barato","","","","","","",""
"deck.voc-A2.mahal","A2","Vocabulário CEFR A2","palavra","mahal","","caro; querido","","","","","","",""
"deck.voc-B1.karanasan","B1","Vocabulário CEFR B1","palavra","karanasan","","experiência","","","","","","",""
"deck.voc-B1.pagkakataon","B1","Vocabulário CEFR B1","palavra","pagkakataon","","oportunidade","","","","","","",""
"deck.voc-B1.dahilan","B1","Vocabulário CEFR B1","palavra","dahilan","","motivo","","","","","","",""
"deck.voc-B1.opinyon","B1","Vocabulário CEFR B1","palavra","opinyon","","opinião","","","","","","",""
"deck.voc-B1.ugali","B1","Vocabulário CEFR B1","palavra","ugali","","hábito, jeito de ser","","","","","","",""
"deck.voc-B1.kalikasan","B1","Vocabulário CEFR B1","palavra","kalikasan","","natureza","","","","","","",""
"deck.voc-B1.lipunan","B1","Vocabulário CEFR B1","palavra","lipunan","","sociedade","","","","","","",""
"deck.voc-B1.balita","B1","Vocabulário CEFR B1","palavra","balita","","notícia","","","","","","",""
"deck.voc-B1.magpasya","B1","Vocabulário CEFR B1","palavra","magpasya","","decidir","","","","","","",""
"deck.voc-B1.sumali","B1","Vocabulário CEFR B1","palavra","sumali","","participar","","","","","","",""
"deck.voc-B1.maghintay","B1","Vocabulário CEFR B1","palavra","maghintay","","esperar","","","","","","",""
"deck.voc-B1.tumulong","B1","Vocabulário CEFR B1","palavra","tumulong","","ajudar","","","","","","",""
"deck.voc-B1.mahalaga","B1","Vocabulário CEFR B1","palavra","mahalaga","","importante","","","","","","",""
"deck.voc-B1.mahirap","B1","Vocabulário CEFR B1","palavra","mahirap","","difícil; pobre","","","","","","",""
"deck.voc-B1.madali","B1","Vocabulário CEFR B1","palavra","madali","","fácil","","","","","","",""
"deck.voc-B1.talaga","B1","Vocabulário CEFR B1","palavra","talaga","","de verdade","","","","","","",""
"deck.voc-B2.kalagayan","B2","Vocabulário CEFR B2","palavra","kalagayan","","situação, condição","","","","","","",""
"deck.voc-B2.epekto","B2","Vocabulário CEFR B2","palavra","epekto","","efeito","","","","","","",""
"deck.voc-B2.sanhi","B2","Vocabulário CEFR B2","palavra","sanhi","","causa","","","","","","",""
"deck.voc-B2.solusyon","B2","Vocabulário CEFR B2","palavra","solusyon","","solução","","","","","","",""
"deck.voc-B2.pananaw","B2","Vocabulário CEFR B2","palavra","pananaw","","ponto de vista","","","","","","",""
"deck.voc-B2.karapatan","B2","Vocabulário CEFR B2","palavra","karapatan","","direito","","","","","","",""
"deck.voc-B2.tungkulin","B2","Vocabulário CEFR B2","palavra","tungkulin","","dever, função","","","","","","",""
"deck.voc-B2.pagbabago","B2","Vocabulário CEFR B2","palavra","pagbabago","","mudança","","","","","","",""
"deck.voc-B2.ipaliwanag","B2","Vocabulário CEFR B2","palavra","ipaliwanag","","explicar","","","","","","",""
"deck.voc-B2.patunayan","B2","Vocabulário CEFR B2","palavra","patunayan","","comprovar","","","","","","",""
"deck.voc-B2.isaalang-alang","B2","Vocabulário CEFR B2","palavra","isaalang-alang","","levar em conta","","","","","","",""
"deck.voc-B2.harapin","B2","Vocabulário CEFR B2","palavra","harapin","","enfrentar","","","","","","",""
"deck.voc-B2.malinaw","B2","Vocabulário CEFR B2","palavra","malinaw","","claro","","","","","","",""
"deck.voc-B2.makatarungan","B2","Vocabulário CEFR B2","palavra","makatarungan","","justo","","","","","","",""
"deck.voc-B2.unti-unti","B2","Vocabulário CEFR B2","palavra","unti-unti","","pouco a pouco","","","","","","",""
"deck.voc-B2.gayunpaman","B2","Vocabulário CEFR B2","palavra","gayunpaman","","no entanto","","","","","","",""
"deck.voc-C1.kasarinlan","C1","Vocabulário CEFR C1","palavra","kasarinlan","","soberania, independência","","","","","","",""
"deck.voc-C1.kamalayan","C1","Vocabulário CEFR C1","palavra","kamalayan","","consciência","","","","","","",""
"deck.voc-C1.pagkakakilanlan","C1","Vocabulário CEFR C1","palavra","pagkakakilanlan","","identidade","","","","","","",""
"deck.voc-C1.katarungan","C1","Vocabulário CEFR C1","palavra","katarungan","","justiça","","","","","","",""
"deck.voc-C1.kaunlaran","C1","Vocabulário CEFR C1","palavra","kaunlaran","","desenvolvimento","","","","","","",""
"deck.voc-C1.pamahalaan","C1","Vocabulário CEFR C1","palavra","pamahalaan","","governo","","","","","","",""
"deck.voc-C1.mamamayan","C1","Vocabulário CEFR C1","palavra","mamamayan","","cidadão","","","","","","",""
"deck.voc-C1.panitikan","C1","Vocabulário CEFR C1","palavra","panitikan","","literatura","","","","","","",""
"deck.voc-C1.talinghaga","C1","Vocabulário CEFR C1","palavra","talinghaga","","metáfora, parábola","","","","","","",""
"deck.voc-C1.itaguyod","C1","Vocabulário CEFR C1","palavra","itaguyod","","promover, defender","","","","","","",""
"deck.voc-C1.pagtibayin","C1","Vocabulário CEFR C1","palavra","pagtibayin","","ratificar, fortalecer","","","","","","",""
"deck.voc-C1.tuligsain","C1","Vocabulário CEFR C1","palavra","tuligsain","","criticar duramente","","","","","","",""
"deck.voc-C1.masalimuot","C1","Vocabulário CEFR C1","palavra","masalimuot","","intrincado","","","","","","",""
"deck.voc-C1.marubdob","C1","Vocabulário CEFR C1","palavra","marubdob","","ardente, intenso","","","","","","",""
"deck.voc-C1.samakatuwid","C1","Vocabulário CEFR C1","palavra","samakatuwid","","portanto","","","","","","",""
"deck.voc-C1.bagkus","C1","Vocabulário CEFR C1","palavra","bagkus","","pelo contrário","","","","","","",""
"alfa.abc.ng","A1","Alfabeto latino: O que muda em relação ao português","alfabetização","ng","nasal único, como o ng de sing","dígrafo; pode começar a palavra: ngayon","","","","","","",""
"alfa.abc.ng (palavra)","A1","Alfabeto latino: O que muda em relação ao português","alfabetização","ng (palavra)","lê-se nang","partícula de posse e de objeto","","","","","","",""
"alfa.abc.mga","A1","Alfabeto latino: O que muda em relação ao português","alfabetização","mga","lê-se ma-ngá, com o ng de sing","marca de plural","","","","","","",""
"alfa.abc.ñ","A1","Alfabeto latino: O que muda em relação ao português","alfabetização","ñ","nh","em palavras vindas do espanhol","","","","","","",""
"alfa.abc.h","A1","Alfabeto latino: O que muda em relação ao português","alfabetização","h","sempre aspirado, como o r de rato na maior parte do Brasil","hindi, bahay","","","","","","",""
"alfa.abc.c f j q v x z","A1","Alfabeto latino: O que muda em relação ao português","alfabetização","c f j q v x z","só em empréstimos e nomes","não fazem parte das palavras nativas","","","","","","",""
"alfa.bbk.ᜃᜒ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜃᜒ","ki","sinal em cima","","","","","","",""
"alfa.bbk.ᜃᜓ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜃᜓ","ku","sinal embaixo","","","","","","",""
"alfa.bbk.ᜃ᜔","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜃ᜔","k","cruz: sem vogal","","","","","","",""
"alfa.bbk.ᜊᜒ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜊᜒ","bi","sinal em cima","","","","","","",""
"alfa.bbk.ᜊᜓ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜊᜓ","bu","sinal embaixo","","","","","","",""
"alfa.bbk.ᜊ᜔","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜊ᜔","b","cruz: sem vogal","","","","","","",""
"alfa.bbk.ᜋᜒ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜋᜒ","mi","sinal em cima","","","","","","",""
"alfa.bbk.ᜋᜓ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜋᜓ","mu","sinal embaixo","","","","","","",""
"alfa.bbk.ᜋ᜔","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜋ᜔","m","cruz: sem vogal","","","","","","",""
"alfa.bbk.ᜎᜒ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜎᜒ","li","sinal em cima","","","","","","",""
"alfa.bbk.ᜎᜓ","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜎᜓ","lu","sinal embaixo","","","","","","",""
"alfa.bbk.ᜎ᜔","A1","Baybayin: O kudlit: trocar ou cancelar a vogal","alfabetização","ᜎ᜔","l","cruz: sem vogal","","","","","","",""
"cult.f1","","Língua e sociedade","nota cultural","","","Tagalo, pilipino, filipino: As Filipinas têm perto de 180 línguas. Em 1937, o tagalo, falado em Manila e arredores, foi escolhido como base da língua nacional, chamada Pilipino a partir de 1959 e Filipino na Constituição de 1987. Filipino e inglês são as línguas oficiais. Na prática, filipino é o tagalo padronizado e aberto a palavras das outras línguas do país.","","","","","","",""
"cult.f2","","Língua e sociedade","nota cultural","","","Respeito: po, mano, kuya e ate: Além de po e opo, o respeito aparece no gesto do mano: levar a mão do mais velho à própria testa. Chama-se de kuya (irmão mais velho) e ate (irmã mais velha) qualquer pessoa um pouco mais velha, do motorista à vendedora; as duas palavras vêm do hokkien. O espírito de ajuda mútua da comunidade tem nome: bayanihan.","","","","","","",""
"cult.f3","","Língua e sociedade","nota cultural","","","Baybayin ontem e hoje: O Baybayin pertence à família das escritas da Índia. A Doctrina Christiana, de 1593, um dos primeiros livros impressos nas Filipinas, traz o texto em espanhol, em tagalo com letras latinas e em Baybayin. A escrita caiu em desuso no período colonial e hoje volta em cédulas, logotipos e tatuagens.","","","","","","",""
"cult.f4","","Folclore","nota cultural","","","Aswang, kapre e companhia: O aswang é o ser que muda de forma e ataca à noite; a manananggal separa o tronco das pernas e voa. O kapre é um gigante que fuma charuto no alto das árvores, o tikbalang tem cabeça de cavalo e faz o viajante se perder, e os duwende vivem em montículos de terra: ao passar, pede-se licença com tabi-tabi po. Maria Makiling é a diwata, a fada protetora do monte Makiling.","","","","","","",""
"cult.f5","","Folclore","nota cultural","","","Mitos de origem e epopeias: No mito tagalo, o primeiro homem e a primeira mulher, Malakas (forte) e Maganda (bela), saem de um bambu partido por um pássaro. Bathala era a divindade suprema. Cada povo tem a sua epopeia cantada: Biag ni Lam-ang entre os ilocanos, Hinilawod em Panay e Darangen entre os maranaos, este reconhecido pela Unesco.","","","","","","",""
"cult.f6","","Folclore","nota cultural","","","Fiestas e o Natal mais longo: Cada cidade tem a festa do seu padroeiro. As mais conhecidas são o Sinulog, em Cebu, e o Ati-Atihan, em Kalibo, ambas em janeiro, e o Pahiyas, em Lucban, em maio. O Natal começa em setembro, o primeiro dos meses cujo nome em inglês termina em ber, e culmina no Simbang Gabi, nove missas de madrugada antes do dia 25.","","","","","","",""
"cult.f7","","Regiões","nota cultural","","","Luzon, Visayas e Mindanao: São mais de 7.600 ilhas em três grupos. Luzon, ao norte, tem Manila e a área tagala. As Visayas, no centro, falam sobretudo cebuano, hiligaynon e waray. Mindanao, ao sul, reúne cebuano, línguas de povos muçulmanos e muitas outras. Bom dia é Magandang umaga em tagalo, Maayong buntag em cebuano e Naimbag a bigat em ilocano.","","","","","","",""
"cult.f8","","Regiões","nota cultural","","","Sotaques do tagalo e o chavacano: O tagalo de Manila é a referência. O de Batangas é conhecido pela entonação forte e pela expressão ala eh; o de Bulacan é tido como o mais tradicional. Em Zamboanga, em Mindanao, fala-se chavacano, um crioulo de base espanhola que um falante de português entende em boa parte.","","","","","","",""
"cult.f9","","Regiões","nota cultural","","","Bangsamoro e Cordillera: No sul de Mindanao fica a Região Autônoma de Bangsamoro, de maioria muçulmana, criada em 2019. No norte de Luzon, os povos da Cordillera construíram os terraços de arroz de Banaue, patrimônio da Unesco, e resistiram em grande parte à colonização espanhola.","","","","","","",""
"cult.f10","","Religião","nota cultural","","","O maior país católico da Ásia: No censo de 2020, cerca de 79% dos filipinos se declararam católicos e 6% muçulmanos. O catolicismo chegou com os espanhóis: a imagem do Santo Niño de Cebu foi um presente de Magalhães, em 1521. A procissão do Nazareno Negro, em Manila, reúne multidões em janeiro. O islã é anterior: chegou ao arquipélago de Sulu no século XIV.","","","","","","",""
"cult.f11","","Religião","nota cultural","","","Anitos e babaylan: Antes dos espanhóis, cultuavam-se os anito, espíritos dos antepassados e da natureza, e a babaylan, quase sempre mulher, conduzia os rituais de cura. Essas crenças se misturaram ao catolicismo popular: amuletos (anting-anting), promessas e curandeiros seguem presentes.","","","","","","",""
"cult.f12","","História","nota cultural","","","Uma linha do tempo: Antes de 1521, comunidades chamadas barangay comerciavam com a China e o Sudeste Asiático. Fernão de Magalhães, navegador português a serviço da Espanha, chegou em 1521 e morreu em Mactan, enfrentando Lapulapu. A Espanha governou de 1565 a 1898 e deu ao país o nome de Filipe II. José Rizal foi executado em 1896; a independência foi proclamada em 12 de junho de 1898, mas seguiram-se o domínio dos Estados Unidos, a ocupação japonesa e, em 1946, a independência definitiva.","","","","","","",""
"cult.f13","","História","nota cultural","","","Laços com a China: O comércio com a China vem ao menos do século X. Os mercadores de Fujian deixaram palavras do hokkien no tagalo: pansit, lumpia, siopao, susi (chave), suki (freguês), ate e kuya. Binondo, em Manila, fundado em 1594, é considerado o bairro chinês mais antigo do mundo. Durante 250 anos, os galeões levaram seda e porcelana chinesas de Manila a Acapulco.","","","","","","",""
"cult.f14","","História","nota cultural","","","Laços com o Japão: Nos séculos XVI e XVII, mercadores e cristãos japoneses viviam em Dilao, hoje parte de Manila; o senhor feudal cristão Takayama Ukon se exilou ali em 1614. De 1942 a 1945, o Japão ocupou o país, período marcado pela Marcha da Morte de Bataan e pela destruição de Manila. O jogo de pedra, papel e tesoura se chama jack-en-poy, do japonês jan-ken-pon.","","","","","","",""
"cult.f15","","História","nota cultural","","","Laços com a Coreia: É o laço mais recente dos três. Cerca de 7.400 soldados filipinos lutaram na Guerra da Coreia, de 1950 a 1953, ao lado do Sul. Desde os anos 2000, muitos coreanos estudam inglês nas Filipinas, e a música e as séries coreanas estão entre as mais populares do país.","","","","","","",""
```
