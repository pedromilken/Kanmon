# Auditoria do conteúdo de bengali do Kanmon

Você vai auditar o material de uma ferramenta de ensino de bengali para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 166 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 166.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"bn1.q0","A1","Cumprimentos e frases sem verbo","completar","ছাত্র","","Eu sou estudante: আমি （　）।","erradas: ছাত্র আছি | ছাত্র হই | ছাত্র করি","","","","","",""
"bn1.q1","A1","Cumprimentos e frases sem verbo","completar","আমার","","Meu nome é Ana: （　） নাম আনা।","erradas: আমি | আমাকে | আমরা","","","","","",""
"bn1.q2","A1","Cumprimentos e frases sem verbo","completar","আছেন","","Como vai o senhor? আপনি কেমন （　）?","erradas: আছি | আছ | আছে","","","","","",""
"bn1.q3","A1","Cumprimentos e frases sem verbo","completar","আপনি","","Tratamento respeitoso:","erradas: তুমি | তুই | সে","","","","","",""
"bn1.q4","A1","Cumprimentos e frases sem verbo","completar","নই","","Não sou estudante: আমি ছাত্র （　）।","erradas: নেই | নয় | নও","","","","","",""
"bn1.q5","A1","Cumprimentos e frases sem verbo","completar","não têm gênero gramatical","","Em bengali, os substantivos","erradas: têm três gêneros | têm dois gêneros | mudam conforme o tom","","","","","",""
"bn1.q6","A1","Cumprimentos e frases sem verbo","montar a frase","আমার নাম আনা","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"bn1.q7","A1","Cumprimentos e frases sem verbo","montar a frase","আপনি কেমন আছেন","","Como vai o senhor?","há outra ordem aceitável?","","","","","",""
"bn1.g0.ex0","A1","Cumprimentos e frases sem verbo","exemplo","নমস্কার! আপনি কেমন আছেন?","Nomoshkar! Apni kemon achhen?","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"bn1.g0.ex1","A1","Cumprimentos e frases sem verbo","exemplo","আমার নাম আনা।","Amar nam Ana.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"bn1.g0","A1","Cumprimentos e frases sem verbo","explicação","Cumprimentos e apresentação","","নমস্কার é comum entre hindus; আসসালামু আলাইকুম, entre muçulmanos.","","","","","","",""
"bn1.g1.ex0","A1","Cumprimentos e frases sem verbo","exemplo","আমি ছাত্র।","Ami chhatro.","Sou estudante.","Sem verbo ser, sem gênero","","","","","",""
"bn1.g1.ex1","A1","Cumprimentos e frases sem verbo","exemplo","আমি ছাত্র নই।","Ami chhatro noi.","Não sou estudante.","Sem verbo ser, sem gênero","","","","","",""
"bn1.g1","A1","Cumprimentos e frases sem verbo","explicação","Sem verbo ser, sem gênero","","No presente, o verbo ser não aparece. Na primeira pessoa (eu), a negação é নই. Não há gênero gramatical: adjetivos e verbos não concordam. Alguns nomes de pessoas têm forma feminina própria, como ছাত্রী (aluna) e শিক্ষিকা (professora).","","","","","","",""
"bn1.g2.ex0","A1","Cumprimentos e frases sem verbo","exemplo","আপনি শিক্ষক।","Apni shikkhok.","O senhor é professor.","Pronomes e respeito","","","","","",""
"bn1.g2","A1","Cumprimentos e frases sem verbo","explicação","Pronomes e respeito","","আমি (eu); তুমি (você, informal); আপনি (o senhor, a senhora); সে (ele, ela); তিনি (ele, ela, com respeito).","","","","","","",""
"bn2.q0","A1","Presente, negação e posse","completar","বলি","","Falo bengali: আমি বাংলা （　）।","erradas: বলো | বলেন | বলে","","","","","",""
"bn2.q1","A1","Presente, negação e posse","completar","বলেন","","O senhor fala: আপনি （　）।","erradas: বলি | বলো | বলে","","","","","",""
"bn2.q2","A1","Presente, negação e posse","completar","না","","Não sei: আমি জানি （　）।","erradas: নই | নেই | নয়","","","","","",""
"bn2.q3","A1","Presente, negação e posse","completar","রামের","","A casa de Ram: （　） বাড়ি","erradas: রাম | রামকে | রামে","","","","","",""
"bn2.q4","A1","Presente, negação e posse","completar","আছে","","Tenho um livro: আমার একটা বই （　）।","erradas: আছি | আছ | হয়","","","","","",""
"bn2.q5","A1","Presente, negação e posse","completar","নেই","","Não tenho dinheiro: আমার টাকা （　）।","erradas: না | নই | নয়","","","","","",""
"bn2.q6","A1","Presente, negação e posse","montar a frase","আমি বাংলা বলি","","Falo bengali.","há outra ordem aceitável?","","","","","",""
"bn2.q7","A1","Presente, negação e posse","montar a frase","আমার একটা বই আছে","","Tenho um livro.","há outra ordem aceitável?","","","","","",""
"bn2.g0.ex0","A1","Presente, negação e posse","exemplo","আমি বাংলা বলি।","Ami Bangla boli.","Falo bengali.","Presente","","","","","",""
"bn2.g0.ex1","A1","Presente, negação e posse","exemplo","আপনি বাংলা বলেন।","Apni Bangla bolen.","O senhor fala bengali.","Presente","","","","","",""
"bn2.g0","A1","Presente, negação e posse","explicação","Presente","","O verbo muda com a pessoa e o respeito: আমি বলি, তুমি বলো, আপনি বলেন, সে বলে.","","","","","","",""
"bn2.g1.ex0","A1","Presente, negação e posse","exemplo","আমি জানি না।","Ami jani na.","Não sei.","Negação","","","","","",""
"bn2.g1","A1","Presente, negação e posse","explicação","Negação","","No presente, না vem depois do verbo. Para dizer que algo não aconteceu, o mais comum é -নি preso ao verbo: আমি যাইনি (não fui).","","","","","","",""
"bn2.g2.ex0","A1","Presente, negação e posse","exemplo","রামের বাড়ি","Ramer baṛi","a casa de Ram","Posse e ter","","","","","",""
"bn2.g2.ex1","A1","Presente, negação e posse","exemplo","আমার একটা বই আছে।","Amar ekta boi achhe.","Tenho um livro.","Posse e ter","","","","","",""
"bn2.g2","A1","Presente, negação e posse","explicação","Posse e ter","","O dono leva -র ou -এর. Ter se diz com আছে; não ter, com নেই.","","","","","","",""
"bn3.q0","A1","Lugar, perguntas e gostos","completar","ঢাকায়","","Moro em Daca: আমি （　） থাকি।","erradas: ঢাকা | ঢাকার | ঢাকাকে","","","","","",""
"bn3.q1","A1","Lugar, perguntas e gostos","completar","কোথায়","","Onde o senhor mora? আপনি （　） থাকেন?","erradas: কখন | কে | কেন","","","","","",""
"bn3.q2","A1","Lugar, perguntas e gostos","completar","লাগে","","Gosto de chá: আমার চা ভালো （　）।","erradas: লাগি | আছে | করে","","","","","",""
"bn3.q3","A1","Lugar, perguntas e gostos","completar","একটা","","Um livro: （　） বই","erradas: একজন | একে | একের","","","","","",""
"bn3.q4","A1","Lugar, perguntas e gostos","completar","একজন","","Uma pessoa: （　） লোক","erradas: একবার | একে | একের","","","","","",""
"bn3.q5","A1","Lugar, perguntas e gostos","completar","কে","","Quem?","erradas: কী | কোথায় | কখন","","","","","",""
"bn3.q6","A1","Lugar, perguntas e gostos","montar a frase","আমি ঢাকায় থাকি","","Moro em Daca.","há outra ordem aceitável? · já aceitas também: ঢাকায় আমি থাকি","","","","","",""
"bn3.q7","A1","Lugar, perguntas e gostos","montar a frase","আমার চা ভালো লাগে","","Gosto de chá.","há outra ordem aceitável? · já aceitas também: চা আমার ভালো লাগে","","","","","",""
"bn3.g0.ex0","A1","Lugar, perguntas e gostos","exemplo","আমি ঢাকায় থাকি।","Ami Dhakay thaki.","Moro em Daca.","Lugar","","","","","",""
"bn3.g0.ex1","A1","Lugar, perguntas e gostos","exemplo","আমি বাড়িতে আছি।","Ami barite achhi.","Estou em casa.","Lugar","","","","","",""
"bn3.g0","A1","Lugar, perguntas e gostos","explicação","Lugar","","O lugar leva -এ, -তে ou -য়.","","","","","","",""
"bn3.g1.ex0","A1","Lugar, perguntas e gostos","exemplo","আপনি কোথায় থাকেন?","Apni kothay thaken?","Onde o senhor mora?","Perguntas","","","","","",""
"bn3.g1","A1","Lugar, perguntas e gostos","explicação","Perguntas","","কে (quem), কী (o quê), কোথায় (onde), কখন (quando), কেন (por quê).","","","","","","",""
"bn3.g2.ex0","A1","Lugar, perguntas e gostos","exemplo","আমার চা ভালো লাগে।","Amar cha bhalo lage.","Gosto de chá.","Gostar e contar","","","","","",""
"bn3.g2.ex1","A1","Lugar, perguntas e gostos","exemplo","একটা বই, একজন লোক","ekta boi, ekjon lok","um livro, uma pessoa","Gostar e contar","","","","","",""
"bn3.g2","A1","Lugar, perguntas e gostos","explicação","Gostar e contar","","Gostar: a coisa ভালো লাগে a alguém. Para contar, usa-se classificador: একটা para coisas, একজন para pessoas.","","","","","","",""
"bn4.q0","A2","A2: agora, passado e futuro","completar","পড়ছি","","Estou lendo: আমি （　）।","erradas: পড়ি | পড়ব | পড়লাম","","","","","",""
"bn4.q1","A2","A2: agora, passado e futuro","completar","পড়লাম","","Li o livro: আমি বইটা （　）।","erradas: পড়ছি | পড়ব | পড়ি","","","","","",""
"bn4.q2","A2","A2: agora, passado e futuro","completar","যাব","","Irei amanhã: আমি আগামীকাল （　）।","erradas: গেলাম | গিয়েছিলাম | যাইনি","","","","","",""
"bn4.q3","A2","A2: agora, passado e futuro","completar","যাচ্ছে","","Ele está indo: সে （　）।","erradas: যাচ্ছি | যাবে | গেল","","","","","",""
"bn4.q4","A2","A2: agora, passado e futuro","completar","যাবে","","Ele irá: সে （　）।","erradas: যাব | গেল | যাচ্ছে","","","","","",""
"bn4.q5","A2","A2: agora, passado e futuro","completar","গেলাম","","Fui: আমি （　）।","erradas: যাব | যাচ্ছি | যাই","","","","","",""
"bn4.q6","A2","A2: agora, passado e futuro","montar a frase","আমি আগামীকাল যাব","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: আগামীকাল আমি যাব","","","","","",""
"bn4.q7","A2","A2: agora, passado e futuro","montar a frase","আমি বইটা পড়লাম","","Li o livro.","há outra ordem aceitável? · já aceitas também: বইটা আমি পড়লাম","","","","","",""
"bn4.g0.ex0","A2","A2: agora, passado e futuro","exemplo","আমি পড়ছি।","Ami porchhi.","Estou lendo.","Ação em curso","","","","","",""
"bn4.g0","A2","A2: agora, passado e futuro","explicação","Ação em curso","","আমি পড়ছি, সে যাচ্ছে.","","","","","","",""
"bn4.g1.ex0","A2","A2: agora, passado e futuro","exemplo","আমি বইটা পড়লাম।","Ami boita porlam.","Li o livro.","Passado","","","","","",""
"bn4.g1","A2","A2: agora, passado e futuro","explicação","Passado","","আমি গেলাম, আমি পড়লাম.","","","","","","",""
"bn4.g2.ex0","A2","A2: agora, passado e futuro","exemplo","আমি আগামীকাল যাব।","Ami agamikal jabo.","Irei amanhã.","Futuro","","","","","",""
"bn4.g2","A2","A2: agora, passado e futuro","explicação","Futuro","","আমি যাব, সে যাবে.","","","","","","",""
"bn5.q0","B1","B1: poder, dever e condição","completar","পারি","","Posso vir: আমি আসতে （　）।","erradas: পারেন | পারে | পারা","","","","","",""
"bn5.q1","B1","B1: poder, dever e condição","completar","হবে","","Tenho de ir: আমাকে যেতে （　）।","erradas: পারি | চাই | আছে","","","","","",""
"bn5.q2","B1","B1: poder, dever e condição","completar","চাই","","Quero ir: আমি যেতে （　）।","erradas: হবে | আছে | লাগে","","","","","",""
"bn5.q3","B1","B1: poder, dever e condição","completar","যদি","","Se chover, não irei: （　） বৃষ্টি হয়, তাহলে আমি যাব না।","erradas: কারণ | কিন্তু | এবং","","","","","",""
"bn5.q4","B1","B1: poder, dever e condição","completar","কিন্তু","","Mas:","erradas: কারণ | যদি | এবং","","","","","",""
"bn5.q5","B1","B1: poder, dever e condição","completar","কারণ","","Porque:","erradas: কিন্তু | যদি | তাহলে","","","","","",""
"bn5.q6","B1","B1: poder, dever e condição","montar a frase","আমাকে যেতে হবে","","Tenho de ir.","há outra ordem aceitável?","","","","","",""
"bn5.q7","B1","B1: poder, dever e condição","montar a frase","আমি আসতে পারি","","Posso vir.","há outra ordem aceitável?","","","","","",""
"bn5.g0.ex0","B1","B1: poder, dever e condição","exemplo","আমি আসতে পারি।","Ami ashte pari.","Posso vir.","Poder e querer","","","","","",""
"bn5.g0.ex1","B1","B1: poder, dever e condição","exemplo","আমি যেতে চাই।","Ami jete chai.","Quero ir.","Poder e querer","","","","","",""
"bn5.g0","B1","B1: poder, dever e condição","explicação","Poder e querer","","Infinitivo em -তে + পারা (poder) ou চাওয়া (querer).","","","","","","",""
"bn5.g1.ex0","B1","B1: poder, dever e condição","exemplo","আমাকে যেতে হবে।","Amake jete hobe.","Tenho de ir.","Ter de","","","","","",""
"bn5.g1","B1","B1: poder, dever e condição","explicação","Ter de","","Quem tem a obrigação leva -কে (আমাকে) ou a forma de posse (আমার), e o verbo é হবে.","","","","","","",""
"bn5.g2.ex0","B1","B1: poder, dever e condição","exemplo","যদি বৃষ্টি হয়, তাহলে আমি যাব না।","Jodi brishti hoy, tahole ami jabo na.","Se chover, não irei.","Condição e conectores","","","","","",""
"bn5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","যদি (se) … তাহলে (então). কিন্তু (mas), কারণ (porque).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","নমস্কার! আমার নাম আনা। আপনার নাম কী?","Nomoshkar! Amar nam Ana. Apnar nam ki?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","আমার নাম পেদ্রো।","Amar nam Pedro.","Meu nome é Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","আপনি কোথা থেকে এসেছেন?","Apni kotha theke eshechhen?","De onde o senhor é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","আমি ব্রাজিল থেকে এসেছি। আর আপনি?","Ami Brajil theke eshechhi. Ar apni?","Sou do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","আমি ঢাকা থেকে। আপনি কি বাংলা বলেন?","Ami Dhaka theke. Apni ki Bangla bolen?","Sou de Daca. O senhor fala bengali?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","হ্যাঁ, একটু একটু।","Hyan, ektu ektu.","Sim, um pouco.","fala B","","","","","",""
"deck.bng.অ","A1","Alfabeto bengali","sinal","অ","o","vogal: o aberto","","","","","","",""
"deck.bng.আ","A1","Alfabeto bengali","sinal","আ","a","vogal","","","","","","",""
"deck.bng.ই","A1","Alfabeto bengali","sinal","ই","i","vogal","","","","","","",""
"deck.bng.উ","A1","Alfabeto bengali","sinal","উ","u","vogal","","","","","","",""
"deck.bng.এ","A1","Alfabeto bengali","sinal","এ","e","vogal","","","","","","",""
"deck.bng.ও","A1","Alfabeto bengali","sinal","ও","ô","vogal: o fechado","","","","","","",""
"deck.bng.ক","A1","Alfabeto bengali","sinal","ক","ko","consoante","","","","","","",""
"deck.bng.খ","A1","Alfabeto bengali","sinal","খ","kho","aspirada","","","","","","",""
"deck.bng.গ","A1","Alfabeto bengali","sinal","গ","go","consoante","","","","","","",""
"deck.bng.ঘ","A1","Alfabeto bengali","sinal","ঘ","gho","aspirada","","","","","","",""
"deck.bng.চ","A1","Alfabeto bengali","sinal","চ","cho","consoante","","","","","","",""
"deck.bng.ছ","A1","Alfabeto bengali","sinal","ছ","chho","aspirada","","","","","","",""
"deck.bng.জ","A1","Alfabeto bengali","sinal","জ","jo","consoante","","","","","","",""
"deck.bng.ঝ","A1","Alfabeto bengali","sinal","ঝ","jho","aspirada","","","","","","",""
"deck.bng.ট","A1","Alfabeto bengali","sinal","ট","ṭo","consoante retroflexa","","","","","","",""
"deck.bng.ড","A1","Alfabeto bengali","sinal","ড","ḍo","consoante retroflexa","","","","","","",""
"deck.bng.ত","A1","Alfabeto bengali","sinal","ত","to","consoante","","","","","","",""
"deck.bng.থ","A1","Alfabeto bengali","sinal","থ","tho","aspirada","","","","","","",""
"deck.bng.দ","A1","Alfabeto bengali","sinal","দ","do","consoante","","","","","","",""
"deck.bng.ধ","A1","Alfabeto bengali","sinal","ধ","dho","aspirada","","","","","","",""
"deck.bng.ন","A1","Alfabeto bengali","sinal","ন","no","consoante","","","","","","",""
"deck.bng.প","A1","Alfabeto bengali","sinal","প","po","consoante","","","","","","",""
"deck.bng.ফ","A1","Alfabeto bengali","sinal","ফ","pho","aspirada","","","","","","",""
"deck.bng.ব","A1","Alfabeto bengali","sinal","ব","bo","consoante","","","","","","",""
"deck.bng.ভ","A1","Alfabeto bengali","sinal","ভ","bho","aspirada","","","","","","",""
"deck.bng.ম","A1","Alfabeto bengali","sinal","ম","mo","consoante","","","","","","",""
"deck.bng.র","A1","Alfabeto bengali","sinal","র","ro","consoante","","","","","","",""
"deck.bng.ল","A1","Alfabeto bengali","sinal","ল","lo","consoante","","","","","","",""
"deck.bng.শ","A1","Alfabeto bengali","sinal","শ","sho","consoante","","","","","","",""
"deck.bng.হ","A1","Alfabeto bengali","sinal","হ","ho","consoante","","","","","","",""
"deck.voc.নমস্কার","A1","Primeiras palavras","palavra","নমস্কার","nomoshkar","olá","","","","","","",""
"deck.voc.ধন্যবাদ","A1","Primeiras palavras","palavra","ধন্যবাদ","dhonnobad","obrigado","","","","","","",""
"deck.voc.হ্যাঁ","A1","Primeiras palavras","palavra","হ্যাঁ","hyan","sim","","","","","","",""
"deck.voc.না","A1","Primeiras palavras","palavra","না","na","não","","","","","","",""
"deck.voc.বাড়ি","A1","Primeiras palavras","palavra","বাড়ি","baṛi","casa","","","","","","",""
"deck.voc.জল","A1","Primeiras palavras","palavra","জল","jol","água (mais comum em Bengala Ocidental; em Bangladesh, mais পানি)","","","","","","",""
"deck.voc.রুটি","A1","Primeiras palavras","palavra","রুটি","ruṭi","pão achatado (tipo chapati)","","","","","","",""
"deck.voc.বন্ধু","A1","Primeiras palavras","palavra","বন্ধু","bondhu","amigo","","","","","","",""
"deck.voc.কাজ","A1","Primeiras palavras","palavra","কাজ","kaj","trabalho","","","","","","",""
"deck.voc.স্কুল","A1","Primeiras palavras","palavra","স্কুল","skul","escola","","","","","","",""
"deck.voc.আজ","A1","Primeiras palavras","palavra","আজ","aj","hoje","","","","","","",""
"deck.voc.আগামীকাল","A1","Primeiras palavras","palavra","আগামীকাল","agamikal","amanhã","","","","","","",""
"deck.voc.গতকাল","A1","Primeiras palavras","palavra","গতকাল","gotokal","ontem","","","","","","",""
"deck.voc.রাস্তা","A1","Primeiras palavras","palavra","রাস্তা","rasta","rua","","","","","","",""
"deck.voc.টাকা","A1","Primeiras palavras","palavra","টাকা","taka","dinheiro","","","","","","",""
"deck.voc.সময়","A1","Primeiras palavras","palavra","সময়","shomoy","tempo","","","","","","",""
"deck.voc.শিশু","A1","Primeiras palavras","palavra","শিশু","shishu","criança","","","","","","",""
"deck.voc.মহিলা","A1","Primeiras palavras","palavra","মহিলা","mohila","mulher","","","","","","",""
"deck.voc.পুরুষ","A1","Primeiras palavras","palavra","পুরুষ","purush","homem","","","","","","",""
"deck.voc.শহর","A1","Primeiras palavras","palavra","শহর","shohor","cidade","","","","","","",""
"deck.voc.বই","A1","Primeiras palavras","palavra","বই","boi","livro","","","","","","",""
"deck.voc.গাড়ি","A1","Primeiras palavras","palavra","গাড়ি","gari","carro","","","","","","",""
"deck.voc.কিন্তু","A1","Primeiras palavras","palavra","কিন্তু","kintu","mas","","","","","","",""
"deck.voc.খুব","A1","Primeiras palavras","palavra","খুব","khub","muito","","","","","","",""
"deck.voc-A2.সকালের খাবার","A2","Vocabulário A2","palavra","সকালের খাবার","shokaler khabar","café da manhã","","","","","","",""
"deck.voc-A2.খাবার","A2","Vocabulário A2","palavra","খাবার","khabar","comida","","","","","","",""
"deck.voc-A2.দোকান","A2","Vocabulário A2","palavra","দোকান","dokan","loja","","","","","","",""
"deck.voc-A2.টিকিট","A2","Vocabulário A2","palavra","টিকিট","tikit","passagem","","","","","","",""
"deck.voc-A2.ভ্রমণ","A2","Vocabulário A2","palavra","ভ্রমণ","bhromon","viagem","","","","","","",""
"deck.voc-A2.ছুটি","A2","Vocabulário A2","palavra","ছুটি","chhuti","folga, férias","","","","","","",""
"deck.voc-A2.রান্নাঘর","A2","Vocabulário A2","palavra","রান্নাঘর","rannaghor","cozinha","","","","","","",""
"deck.voc-A2.বাজার","A2","Vocabulário A2","palavra","বাজার","bajar","mercado","","","","","","",""
"deck.voc-A2.বাঁ দিকে","A2","Vocabulário A2","palavra","বাঁ দিকে","ban dike","à esquerda","","","","","","",""
"deck.voc-A2.ডান দিকে","A2","Vocabulário A2","palavra","ডান দিকে","dan dike","à direita","","","","","","",""
"deck.voc-A2.কাছে","A2","Vocabulário A2","palavra","কাছে","kachhe","perto","","","","","","",""
"deck.voc-A2.দূরে","A2","Vocabulário A2","palavra","দূরে","dure","longe","","","","","","",""
"deck.voc-B1.উন্নয়ন","B1","Vocabulário B1","palavra","উন্নয়ন","unnoyon","desenvolvimento","","","","","","",""
"deck.voc-B1.কোম্পানি","B1","Vocabulário B1","palavra","কোম্পানি","kompani","empresa","","","","","","",""
"deck.voc-B1.বেতন","B1","Vocabulário B1","palavra","বেতন","beton","salário","","","","","","",""
"deck.voc-B1.পরামর্শ","B1","Vocabulário B1","palavra","পরামর্শ","poramorsho","conselho","","","","","","",""
"deck.voc-B1.সাফল্য","B1","Vocabulário B1","palavra","সাফল্য","shaphollo","sucesso","","","","","","",""
"deck.voc-B1.ব্যর্থতা","B1","Vocabulário B1","palavra","ব্যর্থতা","berthota","fracasso","","","","","","",""
"deck.voc-B1.চেষ্টা","B1","Vocabulário B1","palavra","চেষ্টা","cheshta","tentativa, esforço","","","","","","",""
"deck.voc-B1.হয়তো","B1","Vocabulário B1","palavra","হয়তো","hoyto","talvez","","","","","","",""
"deck.voc-B1.এখনও","B1","Vocabulário B1","palavra","এখনও","ekhono","ainda","","","","","","",""
"deck.voc-B1.পরিবেশ","B1","Vocabulário B1","palavra","পরিবেশ","poribesh","ambiente","","","","","","",""
"deck.voc-B1.দরকারি","B1","Vocabulário B1","palavra","দরকারি","dorkari","necessário","","","","","","",""
"deck.voc-B1.কঠিন","B1","Vocabulário B1","palavra","কঠিন","kothin","difícil","","","","","","",""
"cult.bn-c1","","Língua e sociedade","nota cultural","","","Uma das línguas mais faladas do mundo: O bengali é a língua nacional de Bangladesh e a língua do estado indiano de Bengala Ocidental. Está entre as dez línguas com mais falantes nativos no mundo.","","","","","","",""
"cult.bn-c2","","Regiões","nota cultural","","","Daca e Calcutá: As duas capitais culturais do bengali ficam em países diferentes. Algumas palavras mudam: para água, পানি é mais comum em Bangladesh e জল em Bengala Ocidental, e a escolha também varia entre comunidades. Falares como o de Sylhet e o de Chittagong se afastam bastante do padrão.","","","","","","",""
"cult.bn-c3","","Folclore","nota cultural","","","Tagore e o Ano-Novo: Rabindranath Tagore recebeu o Nobel de Literatura em 1913 e escreveu as canções que se tornaram os hinos da Índia e de Bangladesh. O Ano-Novo bengali, Pohela Boishakh, é festejado em meados de abril, com cortejos e roupas vermelhas e brancas.","","","","","","",""
"cult.bn-c4","","Religião","nota cultural","","","Dois calendários de festas: Bangladesh é de maioria muçulmana, e Bengala Ocidental, de maioria hindu. O Eid é a maior festa em Bangladesh, e a Durga Puja, em Bengala Ocidental; as duas são celebradas dos dois lados, e muita gente participa de ambas.","","","","","","",""
"cult.bn-c5","","História","nota cultural","","","A língua como causa: Em 21 de fevereiro de 1952, estudantes foram mortos em Daca ao defender o bengali como uma das línguas de Estado do Paquistão, de que Bangladesh então fazia parte. A data virou o Dia Internacional da Língua Materna, proclamado pela Unesco em 1999. Bangladesh tornou-se independente em 1971.","","","","","","",""
```
