# Auditoria do conteúdo de árabe padrão moderno do Kanmon

Você vai auditar o material de uma ferramenta de ensino de árabe padrão moderno para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 170 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 170.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"ar1.q0","A1","Cumprimentos e frases sem verbo","completar","طالب","","Sou estudante (homem): أنا （　）.","erradas: طالبة | طلاب | الطالبة","","","","","",""
"ar1.q1","A1","Cumprimentos e frases sem verbo","completar","طالبة","","Sou estudante (mulher): أنا （　）.","erradas: طالب | معلم | كتاب","","","","","",""
"ar1.q2","A1","Cumprimentos e frases sem verbo","completar","اسمي","","Meu nome é Ana: （　） آنا.","erradas: اسمك | اسمه | اسم","","","","","",""
"ar1.q3","A1","Cumprimentos e frases sem verbo","completar","هذا","","Isto é um livro (masculino): （　） كتاب.","erradas: هذه | هو | هي","","","","","",""
"ar1.q4","A1","Cumprimentos e frases sem verbo","completar","هذه","","Isto é um carro (feminino): （　） سيارة.","erradas: هذا | هو | أنا","","","","","",""
"ar1.q5","A1","Cumprimentos e frases sem verbo","completar","هي","","Ela:","erradas: هو | أنا | نحن","","","","","",""
"ar1.q6","A1","Cumprimentos e frases sem verbo","completar","da direita para a esquerda","","O árabe se escreve","erradas: da esquerda para a direita | de cima para baixo | com letras sempre separadas","","","","","",""
"ar1.q7","A1","Cumprimentos e frases sem verbo","montar a frase","أنا طالب","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"ar1.q8","A1","Cumprimentos e frases sem verbo","montar a frase","هو معلم","","Ele é professor.","há outra ordem aceitável?","","","","","",""
"ar1.g0.ex0","A1","Cumprimentos e frases sem verbo","exemplo","السلام عليكم! كيف حالك؟","As-salaamu ʿalaykum! Kayfa ḥaaluk?","Olá! Como vai você?","Cumprimentos e apresentação","","","","","",""
"ar1.g0.ex1","A1","Cumprimentos e frases sem verbo","exemplo","اسمي آنا.","Ismii Aanaa.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"ar1.g0","A1","Cumprimentos e frases sem verbo","explicação","Cumprimentos e apresentação","","السلام عليكم é o cumprimento mais comum; responde-se وعليكم السلام.","","","","","","",""
"ar1.g1.ex0","A1","Cumprimentos e frases sem verbo","exemplo","أنا طالب.","Anaa ṭaalib.","Sou estudante (homem).","Sem verbo ser no presente","","","","","",""
"ar1.g1.ex1","A1","Cumprimentos e frases sem verbo","exemplo","هو معلم.","Huwa muʿallim.","Ele é professor.","Sem verbo ser no presente","","","","","",""
"ar1.g1","A1","Cumprimentos e frases sem verbo","explicação","Sem verbo ser no presente","","Basta pôr lado a lado. أنا (eu), أنتَ (você, homem), أنتِ (você, mulher), هو (ele), هي (ela), نحن (nós). No plural: أنتم (vocês), أنتنّ (vocês, mulheres), هم (eles), هنّ (elas); há ainda formas de dual.","","","","","","",""
"ar1.g2.ex0","A1","Cumprimentos e frases sem verbo","exemplo","أنا طالبة.","Anaa ṭaaliba.","Sou estudante (mulher).","Gênero","","","","","",""
"ar1.g2.ex1","A1","Cumprimentos e frases sem verbo","exemplo","هذا كتاب. هذه سيارة.","Haadhaa kitaab. Haadhihi sayyaara.","Isto é um livro. Isto é um carro.","Gênero","","","","","",""
"ar1.g2","A1","Cumprimentos e frases sem verbo","explicação","Gênero","","O feminino costuma terminar em ة. Os demonstrativos concordam: هذا (este), هذه (esta).","","","","","","",""
"ar2.q0","A1","Artigo, posse e lugar","completar","الكتاب","","O livro:","erradas: كتاب | كتابي | كتابه","","","","","",""
"ar2.q1","A1","Artigo, posse e lugar","completar","كتابي","","Meu livro:","erradas: كتابك | كتابه | الكتاب","","","","","",""
"ar2.q2","A1","Artigo, posse e lugar","completar","كتابها","","O livro dela:","erradas: كتابه | كتابي | كتابك","","","","","",""
"ar2.q3","A1","Artigo, posse e lugar","completar","في","","Estou em casa: أنا （　） البيت.","erradas: على | من | إلى","","","","","",""
"ar2.q4","A1","Artigo, posse e lugar","completar","على","","O livro está sobre a mesa: الكتاب （　） الطاولة.","erradas: في | من | إلى","","","","","",""
"ar2.q5","A1","Artigo, posse e lugar","completar","عندي","","Tenho um carro: （　） سيارة.","erradas: عندك | عنده | أنا","","","","","",""
"ar2.q6","A1","Artigo, posse e lugar","completar","من","","Sou do Brasil: أنا （　） البرازيل.","erradas: إلى | على | في","","","","","",""
"ar2.q7","A1","Artigo, posse e lugar","montar a frase","أنا في البيت","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"ar2.q8","A1","Artigo, posse e lugar","montar a frase","بيت المعلم","","A casa do professor.","há outra ordem aceitável?","","","","","",""
"ar2.g0.ex0","A1","Artigo, posse e lugar","exemplo","كتاب، الكتاب","kitaab, al-kitaab","um livro, o livro","Artigo definido","","","","","",""
"ar2.g0","A1","Artigo, posse e lugar","explicação","Artigo definido","","ال vai preso ao início da palavra. Não existe artigo indefinido.","","","","","","",""
"ar2.g1.ex0","A1","Artigo, posse e lugar","exemplo","كتابي","kitaabii","meu livro","Posse","","","","","",""
"ar2.g1.ex1","A1","Artigo, posse e lugar","exemplo","بيت المعلم","bayt al-muʿallim","a casa do professor","Posse","","","","","",""
"ar2.g1.ex2","A1","Artigo, posse e lugar","exemplo","عندي سيارة.","ʿIndii sayyaara.","Tenho um carro.","Posse","","","","","",""
"ar2.g1","A1","Artigo, posse e lugar","explicação","Posse","","Sufixos: ـي (meu), ـكَ (teu), ـه (dele), ـها (dela). Entre dois nomes, basta pôr o dono depois, e o primeiro fica sem ال: بيت المعلم (a casa do professor). Ter se diz com عند.","","","","","","",""
"ar2.g2.ex0","A1","Artigo, posse e lugar","exemplo","أنا في البيت.","Anaa fii al-bayt.","Estou em casa.","Lugar","","","","","",""
"ar2.g2.ex1","A1","Artigo, posse e lugar","exemplo","الكتاب على الطاولة.","Al-kitaab ʿalaa aṭ-ṭaawila.","O livro está sobre a mesa.","Lugar","","","","","",""
"ar2.g2","A1","Artigo, posse e lugar","explicação","Lugar","","في (em), على (sobre), من (de), إلى (para).","","","","","","",""
"ar3.q0","A1","Presente e perguntas","completar","أدرس","","Eu estudo:","erradas: تدرس | يدرس | ندرس","","","","","",""
"ar3.q1","A1","Presente e perguntas","completar","يدرس","","Ele estuda: هو （　）.","erradas: أدرس | ندرس | درست","","","","","",""
"ar3.q2","A1","Presente e perguntas","completar","ندرس","","Nós estudamos: نحن （　）.","erradas: أدرس | يدرس | تدرس","","","","","",""
"ar3.q3","A1","Presente e perguntas","completar","لا","","Não entendo: （　） أفهم.","erradas: هل | ما | لم","","","","","",""
"ar3.q4","A1","Presente e perguntas","completar","أين","","Onde você mora? （　） تسكن؟","erradas: متى | من | لماذا","","","","","",""
"ar3.q5","A1","Presente e perguntas","completar","متى","","Quando?","erradas: أين | ماذا | هل","","","","","",""
"ar3.q6","A1","Presente e perguntas","completar","أحب","","Gosto de chá: （　） الشاي.","erradas: أدرس | أسكن | أفهم","","","","","",""
"ar3.q7","A1","Presente e perguntas","montar a frase","أتكلم العربية","","Falo árabe.","há outra ordem aceitável?","","","","","",""
"ar3.q8","A1","Presente e perguntas","montar a frase","لا أفهم","","Não entendo.","há outra ordem aceitável?","","","","","",""
"ar3.g0.ex0","A1","Presente e perguntas","exemplo","أتكلم العربية.","Atakallam al-ʿarabiyya.","Falo árabe.","Presente","","","","","",""
"ar3.g0.ex1","A1","Presente e perguntas","exemplo","هو يدرس.","Huwa yadrus.","Ele estuda.","Presente","","","","","",""
"ar3.g0","A1","Presente e perguntas","explicação","Presente","","A pessoa aparece no prefixo: أدرس (eu estudo), تدرس (você estuda; ela estuda), يدرس (ele estuda), ندرس (nós estudamos). Na 2ª pessoa do feminino e no plural entram também sufixos: تدرسين (você, mulher), يدرسون (eles).","","","","","","",""
"ar3.g1.ex0","A1","Presente e perguntas","exemplo","لا أفهم.","Laa afham.","Não entendo.","Negação e perguntas","","","","","",""
"ar3.g1.ex1","A1","Presente e perguntas","exemplo","أين تسكن؟","Ayna taskun?","Onde você mora?","Negação e perguntas","","","","","",""
"ar3.g1","A1","Presente e perguntas","explicação","Negação e perguntas","","لا nega o presente. هل abre a pergunta de sim ou não. من (quem), ماذا (o quê), أين (onde), متى (quando), لماذا (por quê).","","","","","","",""
"ar3.g2.ex0","A1","Presente e perguntas","exemplo","أحب الشاي.","Uḥibb ash-shaay.","Gosto de chá.","Gostar","","","","","",""
"ar3.g2","A1","Presente e perguntas","explicação","Gostar","","أحب: eu gosto de, eu amo.","","","","","","",""
"ar4.q0","A2","A2: passado e futuro","completar","درسنا","","Estudamos (passado):","erradas: ندرس | درست | يدرس","","","","","",""
"ar4.q1","A2","A2: passado e futuro","completar","ذهبت","","Fui à escola: （　） إلى المدرسة.","erradas: أذهب | سأذهب | يذهب","","","","","",""
"ar4.q2","A2","A2: passado e futuro","completar","لم","","Não fui: （　） أذهب.","erradas: لا | هل | سوف","","","","","",""
"ar4.q3","A2","A2: passado e futuro","completar","سأذهب","","Irei amanhã: （　） غدًا.","erradas: ذهبت | لم أذهب | يذهب","","","","","",""
"ar4.q4","A2","A2: passado e futuro","completar","سوف","","A palavra que, antes do verbo, indica futuro:","erradas: لم | هل | في","","","","","",""
"ar4.q5","A2","A2: passado e futuro","completar","أمس","","Ontem:","erradas: غدًا | اليوم | الآن","","","","","",""
"ar4.q6","A2","A2: passado e futuro","montar a frase","سأذهب غدًا","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: غدًا سأذهب","","","","","",""
"ar4.q7","A2","A2: passado e futuro","montar a frase","ذهبت إلى المدرسة","","Fui à escola.","há outra ordem aceitável?","","","","","",""
"ar4.g0.ex0","A2","A2: passado e futuro","exemplo","درست العربية.","Darastu al-ʿarabiyya.","Estudei árabe.","Passado","","","","","",""
"ar4.g0.ex1","A2","A2: passado e futuro","exemplo","ذهبت إلى المدرسة.","Dhahabtu ilaa al-madrasa.","Fui à escola.","Passado","","","","","",""
"ar4.g0","A2","A2: passado e futuro","explicação","Passado","","A pessoa aparece no sufixo: درستُ (estudei), درستَ (você estudou), درسَ (ele estudou), درسَتْ (ela estudou), درسنا (estudamos).","","","","","","",""
"ar4.g1.ex0","A2","A2: passado e futuro","exemplo","لم أذهب.","Lam adhhab.","Não fui.","Negar o passado","","","","","",""
"ar4.g1","A2","A2: passado e futuro","explicação","Negar o passado","","لم seguido do verbo na forma do presente, no modo jussivo, que na escrita sem vogais quase sempre fica igual.","","","","","","",""
"ar4.g2.ex0","A2","A2: passado e futuro","exemplo","سأذهب غدًا.","Sa-adhhab ghadan.","Irei amanhã.","Futuro","","","","","",""
"ar4.g2","A2","A2: passado e futuro","explicação","Futuro","","سـ preso ao verbo, ou سوف antes dele.","","","","","","",""
"ar5.q0","B1","B1: querer, dever, poder e condição","completar","أريد","","Quero ir: （　） أن أذهب.","erradas: يجب | لن | إذا","","","","","",""
"ar5.q1","B1","B1: querer, dever, poder e condição","completar","يجب","","Preciso ir: （　） أن أذهب.","erradas: أريد | لأن | لكن","","","","","",""
"ar5.q2","B1","B1: querer, dever, poder e condição","completar","لن","","Não irei: （　） أذهب.","erradas: لم | لا | هل","","","","","",""
"ar5.q3","B1","B1: querer, dever, poder e condição","completar","إذا","","Se chover, não irei: （　） أمطرت، فلن أذهب.","erradas: لأن | لكن | لذلك","","","","","",""
"ar5.q4","B1","B1: querer, dever, poder e condição","completar","لأن","","Porque:","erradas: لكن | إذا | لذلك","","","","","",""
"ar5.q5","B1","B1: querer, dever, poder e condição","completar","لذلك","","Por isso:","erradas: لأن | لكن | إذا","","","","","",""
"ar5.q6","B1","B1: querer, dever, poder e condição","montar a frase","أريد أن أذهب","","Quero ir.","há outra ordem aceitável?","","","","","",""
"ar5.q7","B1","B1: querer, dever, poder e condição","montar a frase","لن أذهب","","Não irei.","há outra ordem aceitável?","","","","","",""
"ar5.g0.ex0","B1","B1: querer, dever, poder e condição","exemplo","أريد أن أذهب.","Uriid an adhhab.","Quero ir.","Querer, dever e poder","","","","","",""
"ar5.g0.ex1","B1","B1: querer, dever, poder e condição","exemplo","يجب أن أذهب.","Yajib an adhhab.","Preciso ir.","Querer, dever e poder","","","","","",""
"ar5.g0","B1","B1: querer, dever, poder e condição","explicação","Querer, dever e poder","","O segundo verbo vem depois de أن: أريد أن (quero), يجب أن (é preciso), أستطيع أن (consigo). Depois de أن, o verbo vai para o subjuntivo.","","","","","","",""
"ar5.g1.ex0","B1","B1: querer, dever, poder e condição","exemplo","لن أذهب.","Lan adhhab.","Não irei.","Negar o futuro","","","","","",""
"ar5.g1","B1","B1: querer, dever, poder e condição","explicação","Negar o futuro","","لن antes do verbo.","","","","","","",""
"ar5.g2.ex0","B1","B1: querer, dever, poder e condição","exemplo","إذا أمطرت، فلن أذهب.","Idhaa amṭarat, fa-lan adhhab.","Se chover, não irei.","Condição e conectores","","","","","",""
"ar5.g2","B1","B1: querer, dever, poder e condição","explicação","Condição e conectores","","إذا (se); a consequência que começa com لن leva فـ na frente: فلن. لأن (porque), لكن (mas), لذلك (por isso).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","السلام عليكم! اسمي آنا. ما اسمك؟","As-salaamu ʿalaykum! Ismii Aanaa. Maa ismuk?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","وعليكم السلام. اسمي بيدرو. تشرفنا.","Wa ʿalaykum as-salaam. Ismii Biidruu. Tasharrafnaa.","Olá. Meu nome é Pedro. Muito prazer.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","من أين أنت؟","Min ayna anta?","De onde você é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","أنا من البرازيل. وأنتِ؟","Anaa min al-Baraaziil. Wa anti?","Sou do Brasil. E você?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","أنا من مصر. هل تتكلم العربية؟","Anaa min Miṣr. Hal tatakallam al-ʿarabiyya?","Sou do Egito. Você fala árabe?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","نعم، قليلًا.","Naʿam, qaliilan.","Sim, um pouco.","fala B","","","","","",""
"deck.abj.ا","A1","Alfabeto árabe","sinal","ا","alif","vogal: a longo; apoio da hamza","","","","","","",""
"deck.abj.ب","A1","Alfabeto árabe","sinal","ب","ba","consoante: b","","","","","","",""
"deck.abj.ت","A1","Alfabeto árabe","sinal","ت","ta","consoante: t","","","","","","",""
"deck.abj.ث","A1","Alfabeto árabe","sinal","ث","tha","consoante: th do inglês think","","","","","","",""
"deck.abj.ج","A1","Alfabeto árabe","sinal","ج","jim","consoante: dj; em parte do Levante, j","","","","","","",""
"deck.abj.ح","A1","Alfabeto árabe","sinal","ح","ḥa","consoante: h forte, do fundo da garganta","","","","","","",""
"deck.abj.خ","A1","Alfabeto árabe","sinal","خ","kha","consoante: rr de carro","","","","","","",""
"deck.abj.د","A1","Alfabeto árabe","sinal","د","dal","consoante: d","","","","","","",""
"deck.abj.ذ","A1","Alfabeto árabe","sinal","ذ","dhal","consoante: th do inglês this","","","","","","",""
"deck.abj.ر","A1","Alfabeto árabe","sinal","ر","ra","consoante: r vibrante","","","","","","",""
"deck.abj.ز","A1","Alfabeto árabe","sinal","ز","zay","consoante: z","","","","","","",""
"deck.abj.س","A1","Alfabeto árabe","sinal","س","sin","consoante: s","","","","","","",""
"deck.abj.ش","A1","Alfabeto árabe","sinal","ش","shin","consoante: x de xícara","","","","","","",""
"deck.abj.ص","A1","Alfabeto árabe","sinal","ص","ṣad","consoante: s enfático","","","","","","",""
"deck.abj.ض","A1","Alfabeto árabe","sinal","ض","ḍad","consoante: d enfático","","","","","","",""
"deck.abj.ط","A1","Alfabeto árabe","sinal","ط","ṭa","consoante: t enfático","","","","","","",""
"deck.abj.ظ","A1","Alfabeto árabe","sinal","ظ","ẓa","consoante: th de this enfático; em muitos lugares, z enfático","","","","","","",""
"deck.abj.ع","A1","Alfabeto árabe","sinal","ع","ʿayn","consoante: aperto no fundo da garganta","","","","","","",""
"deck.abj.غ","A1","Alfabeto árabe","sinal","غ","ghayn","consoante: r gutural","","","","","","",""
"deck.abj.ف","A1","Alfabeto árabe","sinal","ف","fa","consoante: f","","","","","","",""
"deck.abj.ق","A1","Alfabeto árabe","sinal","ق","qaf","consoante: k feito no fundo da garganta","","","","","","",""
"deck.abj.ك","A1","Alfabeto árabe","sinal","ك","kaf","consoante: k","","","","","","",""
"deck.abj.ل","A1","Alfabeto árabe","sinal","ل","lam","consoante: l","","","","","","",""
"deck.abj.م","A1","Alfabeto árabe","sinal","م","mim","consoante: m","","","","","","",""
"deck.abj.ن","A1","Alfabeto árabe","sinal","ن","nun","consoante: n","","","","","","",""
"deck.abj.ه","A1","Alfabeto árabe","sinal","ه","ha","consoante: h suave","","","","","","",""
"deck.abj.و","A1","Alfabeto árabe","sinal","و","waw","consoante: w; também u longo","","","","","","",""
"deck.abj.ي","A1","Alfabeto árabe","sinal","ي","ya","consoante: y; também i longo","","","","","","",""
"deck.voc.مرحبًا","A1","Primeiras palavras","palavra","مرحبًا","marḥaban","olá","","","","","","",""
"deck.voc.شكرًا","A1","Primeiras palavras","palavra","شكرًا","shukran","obrigado","","","","","","",""
"deck.voc.نعم","A1","Primeiras palavras","palavra","نعم","naʿam","sim","","","","","","",""
"deck.voc.لا","A1","Primeiras palavras","palavra","لا","laa","não","","","","","","",""
"deck.voc.بيت","A1","Primeiras palavras","palavra","بيت","bayt","casa","","","","","","",""
"deck.voc.ماء","A1","Primeiras palavras","palavra","ماء","maaʾ","água","","","","","","",""
"deck.voc.خبز","A1","Primeiras palavras","palavra","خبز","khubz","pão","","","","","","",""
"deck.voc.صديق","A1","Primeiras palavras","palavra","صديق","ṣadiiq","amigo","","","","","","",""
"deck.voc.عمل","A1","Primeiras palavras","palavra","عمل","ʿamal","trabalho","","","","","","",""
"deck.voc.مدرسة","A1","Primeiras palavras","palavra","مدرسة","madrasa","escola","","","","","","",""
"deck.voc.اليوم","A1","Primeiras palavras","palavra","اليوم","al-yawm","hoje","","","","","","",""
"deck.voc.غدًا","A1","Primeiras palavras","palavra","غدًا","ghadan","amanhã","","","","","","",""
"deck.voc.أمس","A1","Primeiras palavras","palavra","أمس","ams","ontem","","","","","","",""
"deck.voc.شارع","A1","Primeiras palavras","palavra","شارع","shaariʿ","rua","","","","","","",""
"deck.voc.مال","A1","Primeiras palavras","palavra","مال","maal","dinheiro","","","","","","",""
"deck.voc.وقت","A1","Primeiras palavras","palavra","وقت","waqt","tempo","","","","","","",""
"deck.voc.طفل","A1","Primeiras palavras","palavra","طفل","ṭifl","criança","","","","","","",""
"deck.voc.امرأة","A1","Primeiras palavras","palavra","امرأة","imraʾa","mulher","","","","","","",""
"deck.voc.رجل","A1","Primeiras palavras","palavra","رجل","rajul","homem","","","","","","",""
"deck.voc.مدينة","A1","Primeiras palavras","palavra","مدينة","madiina","cidade","","","","","","",""
"deck.voc.كتاب","A1","Primeiras palavras","palavra","كتاب","kitaab","livro","","","","","","",""
"deck.voc.سيارة","A1","Primeiras palavras","palavra","سيارة","sayyaara","carro","","","","","","",""
"deck.voc.لكن","A1","Primeiras palavras","palavra","لكن","laakin","mas","","","","","","",""
"deck.voc.جدًّا","A1","Primeiras palavras","palavra","جدًّا","jiddan","muito","","","","","","",""
"deck.voc-A2.فطور","A2","Vocabulário A2","palavra","فطور","fuṭuur","café da manhã","","","","","","",""
"deck.voc-A2.طعام","A2","Vocabulário A2","palavra","طعام","ṭaʿaam","comida","","","","","","",""
"deck.voc-A2.متجر","A2","Vocabulário A2","palavra","متجر","matjar","loja","","","","","","",""
"deck.voc-A2.تذكرة","A2","Vocabulário A2","palavra","تذكرة","tadhkira","passagem, ingresso","","","","","","",""
"deck.voc-A2.رحلة","A2","Vocabulário A2","palavra","رحلة","riḥla","viagem","","","","","","",""
"deck.voc-A2.عطلة","A2","Vocabulário A2","palavra","عطلة","ʿuṭla","férias","","","","","","",""
"deck.voc-A2.مطبخ","A2","Vocabulário A2","palavra","مطبخ","maṭbakh","cozinha","","","","","","",""
"deck.voc-A2.سوق","A2","Vocabulário A2","palavra","سوق","suuq","mercado","","","","","","",""
"deck.voc-A2.يسار","A2","Vocabulário A2","palavra","يسار","yasaar","esquerda","","","","","","",""
"deck.voc-A2.يمين","A2","Vocabulário A2","palavra","يمين","yamiin","direita","","","","","","",""
"deck.voc-A2.قريب","A2","Vocabulário A2","palavra","قريب","qariib","perto","","","","","","",""
"deck.voc-A2.بعيد","A2","Vocabulário A2","palavra","بعيد","baʿiid","longe","","","","","","",""
"deck.voc-B1.تطور","B1","Vocabulário B1","palavra","تطور","taṭawwur","desenvolvimento","","","","","","",""
"deck.voc-B1.شركة","B1","Vocabulário B1","palavra","شركة","sharika","empresa","","","","","","",""
"deck.voc-B1.راتب","B1","Vocabulário B1","palavra","راتب","raatib","salário","","","","","","",""
"deck.voc-B1.نصيحة","B1","Vocabulário B1","palavra","نصيحة","naṣiiḥa","conselho","","","","","","",""
"deck.voc-B1.نجاح","B1","Vocabulário B1","palavra","نجاح","najaaḥ","sucesso","","","","","","",""
"deck.voc-B1.فشل","B1","Vocabulário B1","palavra","فشل","fashal","fracasso","","","","","","",""
"deck.voc-B1.محاولة","B1","Vocabulário B1","palavra","محاولة","muḥaawala","tentativa","","","","","","",""
"deck.voc-B1.ربما","B1","Vocabulário B1","palavra","ربما","rubbamaa","talvez","","","","","","",""
"deck.voc-B1.ما زال","B1","Vocabulário B1","palavra","ما زال","maa zaala","ainda estar, continuar (verbo; conjuga-se)","","","","","","",""
"deck.voc-B1.بيئة","B1","Vocabulário B1","palavra","بيئة","biiʾa","ambiente","","","","","","",""
"deck.voc-B1.ضروري","B1","Vocabulário B1","palavra","ضروري","ḍaruurii","necessário","","","","","","",""
"deck.voc-B1.صعب","B1","Vocabulário B1","palavra","صعب","ṣaʿb","difícil","","","","","","",""
"cult.ar-c1","","Língua e sociedade","nota cultural","","","Duas formas da mesma língua: O árabe padrão é o da escrita, da escola e dos noticiários, e é praticamente o mesmo do Marrocos ao Iraque. Em casa e na rua, cada região fala o seu dialeto. Quem aprende só o padrão lê qualquer jornal, mas estranha a conversa do dia a dia; por isso se costuma somar um dialeto depois.","","","","","","",""
"cult.ar-c2","","Regiões","nota cultural","","","Os grandes grupos de dialetos: Uma divisão comum fala em cinco grupos: o egípcio, o levantino (Síria, Líbano, Jordânia e Palestina), o mesopotâmico (Iraque), o do Golfo e o magrebino (Marrocos, Argélia, Tunísia e Líbia); o Sudão e o Iêmen têm falares próprios. O egípcio é o mais entendido fora do seu país, por causa do cinema e da música. O magrebino é o mais distante dos demais.","","","","","","",""
"cult.ar-c3","","Folclore","nota cultural","","","As Mil e Uma Noites e a caligrafia: As Mil e Uma Noites reúnem contos de origem persa, indiana e árabe, amarrados pela história de Xerazade. A poesia tem lugar de honra desde antes do islã, e a caligrafia é uma das artes visuais de maior prestígio, presente em mesquitas, livros e objetos.","","","","","","",""
"cult.ar-c4","","Religião","nota cultural","","","A língua do Alcorão: O árabe é a língua do Alcorão, e por isso é estudado por muçulmanos de todo o mundo. Expressões como إن شاء الله (se Deus quiser) e الحمد لله (graças a Deus) fazem parte da fala comum, também entre os cristãos árabes, numerosos no Egito e no Líbano.","","","","","","",""
"cult.ar-c5","","História","nota cultural","","","Expansão e herança: A partir do século VII, o árabe se espalhou da Península Arábica ao norte da África e à Península Ibérica. Em Bagdá, sobretudo entre os séculos VIII e X, traduziram-se e ampliaram-se obras gregas, persas e indianas. O português guarda centenas de palavras dessa herança, como açúcar, alface, almofada e oxalá.","","","","","","",""
```
