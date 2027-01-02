# Auditoria do conteúdo de urdu do Kanmon

Você vai auditar o material de uma ferramenta de ensino de urdu para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 167 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 167.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"ur1.q0","A1","Cumprimentos e ہونا","completar","ہوں","","Eu sou estudante: میں طالب علم （　）۔","erradas: ہے | ہیں | ہو","","","","","",""
"ur1.q1","A1","Cumprimentos e ہونا","completar","ہے","","Ele é professor: وہ استاد （　）۔","erradas: ہوں | ہو | کا","","","","","",""
"ur1.q2","A1","Cumprimentos e ہونا","completar","ہیں","","O senhor é médico: آپ ڈاکٹر （　）۔","erradas: ہے | ہوں | ہو","","","","","",""
"ur1.q3","A1","Cumprimentos e ہونا","completar","میرا","","Meu nome é Ana: （　） نام انا ہے۔","erradas: میں | مجھے | میری","","","","","",""
"ur1.q4","A1","Cumprimentos e ہونا","completar","آپ","","Tratamento respeitoso:","erradas: تم | تو | وہ","","","","","",""
"ur1.q5","A1","Cumprimentos e ہونا","completar","da direita para a esquerda","","O urdu se escreve","erradas: da esquerda para a direita | de cima para baixo | com letras sempre separadas","","","","","",""
"ur1.q6","A1","Cumprimentos e ہونا","montar a frase","میں طالب علم ہوں","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"ur1.q7","A1","Cumprimentos e ہونا","montar a frase","میرا نام انا ہے","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"ur1.g0.ex0","A1","Cumprimentos e ہونا","exemplo","السلام علیکم! آپ کیسے ہیں؟","Assalamu alaikum! Ap kaise hain?","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"ur1.g0.ex1","A1","Cumprimentos e ہونا","exemplo","میرا نام انا ہے۔","Mera nam Ana hai.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"ur1.g0","A1","Cumprimentos e ہونا","explicação","Cumprimentos e apresentação","","السلام علیکم é o cumprimento mais comum; responde-se وعلیکم السلام.","","","","","","",""
"ur1.g1.ex0","A1","Cumprimentos e ہونا","exemplo","میں طالب علم ہوں۔","Main talib-e-ilm hun.","Sou estudante.","Verbo ہونا e a ordem da frase","","","","","",""
"ur1.g1.ex1","A1","Cumprimentos e ہونا","exemplo","وہ استاد ہے۔","Voh ustad hai.","Ele é professor.","Verbo ہونا e a ordem da frase","","","","","",""
"ur1.g1","A1","Cumprimentos e ہونا","explicação","Verbo ہونا e a ordem da frase","","میں ہوں، تم ہو، آپ ہیں، وہ ہے، ہم ہیں. O verbo fica no fim da frase.","","","","","","",""
"ur1.g2.ex0","A1","Cumprimentos e ہونا","exemplo","آپ ڈاکٹر ہیں۔","Ap daktar hain.","O senhor é médico.","Três níveis de você","","","","","",""
"ur1.g2","A1","Cumprimentos e ہونا","explicação","Três níveis de você","","تو: íntimo. تم: informal. آپ: respeitoso, com o verbo no plural.","","","","","","",""
"ur2.q0","A1","Gênero, plural e posposições","completar","لڑکے","","Meninos:","erradas: لڑکا | لڑکی | لڑکیاں","","","","","",""
"ur2.q1","A1","Gênero, plural e posposições","completar","لڑکیاں","","Meninas:","erradas: لڑکی | لڑکے | لڑکا","","","","","",""
"ur2.q2","A1","Gênero, plural e posposições","completar","اچھی","","Menina boa: （　） لڑکی","erradas: اچھا | اچھے | اچھوں","","","","","",""
"ur2.q3","A1","Gênero, plural e posposições","completar","میں","","Na cidade: شہر （　）","erradas: سے | کو | کا","","","","","",""
"ur2.q4","A1","Gênero, plural e posposições","completar","پر","","Sobre a mesa: میز （　）","erradas: سے | کو | کا","","","","","",""
"ur2.q5","A1","Gênero, plural e posposições","completar","کا","","A casa de Ali: علی （　） گھر","erradas: کی | کے | کو","","","","","",""
"ur2.q6","A1","Gênero, plural e posposições","completar","کی","","A irmã de Ali: علی （　） بہن","erradas: کا | کے | کو","","","","","",""
"ur2.q7","A1","Gênero, plural e posposições","montar a frase","کتاب میز پر ہے","","O livro está sobre a mesa.","há outra ordem aceitável?","","","","","",""
"ur2.q8","A1","Gênero, plural e posposições","montar a frase","یہ علی کا گھر ہے","","Esta é a casa de Ali.","há outra ordem aceitável?","","","","","",""
"ur2.g0.ex0","A1","Gênero, plural e posposições","exemplo","اچھا لڑکا، اچھی لڑکی","achchha larka, achchhi larki","menino bom, menina boa","Gênero e plural","","","","","",""
"ur2.g0","A1","Gênero, plural e posposições","explicação","Gênero e plural","","Masculino em ا faz plural em ے: لڑکا، لڑکے. Feminino em ی faz plural em یاں: لڑکی، لڑکیاں. O adjetivo concorda. Nem todo masculino muda: آدمی (homem) e بھائی (irmão) ficam iguais no plural.","","","","","","",""
"ur2.g1.ex0","A1","Gênero, plural e posposições","exemplo","کتاب میز پر ہے۔","Kitab mez par hai.","O livro está sobre a mesa.","Posposições","","","","","",""
"ur2.g1","A1","Gênero, plural e posposições","explicação","Posposições","","Vêm depois do substantivo: میں (em), پر (sobre), سے (de, com), کو (a, para).","","","","","","",""
"ur2.g2.ex0","A1","Gênero, plural e posposições","exemplo","علی کا گھر","Ali ka ghar","a casa de Ali","Posse com کا، کی، کے","","","","","",""
"ur2.g2.ex1","A1","Gênero, plural e posposições","exemplo","علی کی بہن","Ali ki bahan","a irmã de Ali","Posse com کا، کی، کے","","","","","",""
"ur2.g2","A1","Gênero, plural e posposições","explicação","Posse com کا، کی، کے","","Concorda com a coisa possuída: کا com masculino singular (علی کا گھر), کی com feminino, singular ou plural (علی کی بہن), e کے com masculino plural ou masculino singular seguido de posposição (علی کے گھر میں).","","","","","","",""
"ur3.q0","A1","Presente habitual e perguntas","completar","بولتا","","Falo urdu (homem): میں اردو （　） ہوں۔","erradas: بولتی | بولتے | بولنا","","","","","",""
"ur3.q1","A1","Presente habitual e perguntas","completar","بولتی","","Falo urdu (mulher): میں اردو （　） ہوں۔","erradas: بولتا | بولتے | بولو","","","","","",""
"ur3.q2","A1","Presente habitual e perguntas","completar","کہاں","","Onde o senhor mora? آپ （　） رہتے ہیں؟","erradas: کب | کون | کیوں","","","","","",""
"ur3.q3","A1","Presente habitual e perguntas","completar","نہیں","","Não entendo: میں （　） سمجھتا۔","erradas: مت | کیا | بھی","","","","","",""
"ur3.q4","A1","Presente habitual e perguntas","completar","پسند","","Gosto de chá: مجھے چائے （　） ہے۔","erradas: اچھا | پینا | چاہتا","","","","","",""
"ur3.q5","A1","Presente habitual e perguntas","completar","کیا","","A pergunta de sim ou não começa com","erradas: کون | کہاں | کب","","","","","",""
"ur3.q6","A1","Presente habitual e perguntas","montar a frase","میں اردو بولتا ہوں","","Falo urdu.","há outra ordem aceitável?","","","","","",""
"ur3.q7","A1","Presente habitual e perguntas","montar a frase","آپ کہاں رہتے ہیں","","Onde o senhor mora?","há outra ordem aceitável?","","","","","",""
"ur3.g0.ex0","A1","Presente habitual e perguntas","exemplo","میں اردو بولتا ہوں۔","Main Urdu bolta hun.","Falo urdu (homem).","Presente habitual","","","","","",""
"ur3.g0.ex1","A1","Presente habitual e perguntas","exemplo","میں اردو بولتی ہوں۔","Main Urdu bolti hun.","Falo urdu (mulher).","Presente habitual","","","","","",""
"ur3.g0","A1","Presente habitual e perguntas","explicação","Presente habitual","","Radical + تا (masculino singular), تی (feminino singular e feminino plural) ou تے (masculino plural e respeito), mais uma forma de ہونا (ہوں، ہے، ہیں).","","","","","","",""
"ur3.g1.ex0","A1","Presente habitual e perguntas","exemplo","آپ کہاں رہتے ہیں؟","Ap kahan rahte hain?","Onde o senhor mora?","Perguntas e negação","","","","","",""
"ur3.g1.ex1","A1","Presente habitual e perguntas","exemplo","میں نہیں سمجھتا۔","Main nahin samajhta.","Não entendo.","Perguntas e negação","","","","","",""
"ur3.g1","A1","Presente habitual e perguntas","explicação","Perguntas e negação","","کیا no início faz pergunta de sim ou não. کون (quem), کہاں (onde), کب (quando), کیوں (por quê), کیسے (como). نہیں vem antes do verbo, e o auxiliar costuma cair: میں نہیں سمجھتا.","","","","","","",""
"ur3.g2.ex0","A1","Presente habitual e perguntas","exemplo","مجھے چائے پسند ہے۔","Mujhe chae pasand hai.","Gosto de chá.","Gostar","","","","","",""
"ur3.g2","A1","Presente habitual e perguntas","explicação","Gostar","","Quem gosta vai na forma com کو: مجھے (eu), تجھے (tu), اسے (ele, ela), آپ کو (o senhor).","","","","","","",""
"ur4.q0","A2","A2: agora, passado e futuro","completar","رہا","","Estou lendo (homem): میں پڑھ （　） ہوں۔","erradas: رہی | رہے | رہتا","","","","","",""
"ur4.q1","A2","A2: agora, passado e futuro","completar","میں نے","","Li o livro: （　） کتاب پڑھی۔","erradas: میں | مجھے | میرا","","","","","",""
"ur4.q2","A2","A2: agora, passado e futuro","completar","گیا","","Fui (homem): میں （　）۔","erradas: گئی | گئے | جاتا","","","","","",""
"ur4.q3","A2","A2: agora, passado e futuro","completar","گئی","","Fui (mulher): میں （　）۔","erradas: گیا | گئے | جاتی","","","","","",""
"ur4.q4","A2","A2: agora, passado e futuro","completar","جاؤں گا","","Irei (homem): میں （　）۔","erradas: جاؤں گی | جائے گا | جائیں گے","","","","","",""
"ur4.q5","A2","A2: agora, passado e futuro","completar","جائے گی","","Ela irá: وہ （　）۔","erradas: جائے گا | جاؤں گی | جائیں گے","","","","","",""
"ur4.q6","A2","A2: agora, passado e futuro","montar a frase","میں نے کتاب پڑھی","","Li o livro.","há outra ordem aceitável?","","","","","",""
"ur4.q7","A2","A2: agora, passado e futuro","montar a frase","میں کل جاؤں گا","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: کل میں جاؤں گا","","","","","",""
"ur4.g0.ex0","A2","A2: agora, passado e futuro","exemplo","میں پڑھ رہا ہوں۔","Main parh raha hun.","Estou lendo (homem).","Ação em curso","","","","","",""
"ur4.g0","A2","A2: agora, passado e futuro","explicação","Ação em curso","","Radical + رہا، رہی ou رہے, mais ہونا.","","","","","","",""
"ur4.g1.ex0","A2","A2: agora, passado e futuro","exemplo","میں نے کتاب پڑھی۔","Main ne kitab parhi.","Li o livro.","Passado e a partícula نے","","","","","",""
"ur4.g1.ex1","A2","A2: agora, passado e futuro","exemplo","میں گیا۔ میں گئی۔","Main gaya. Main gai.","Fui (homem). Fui (mulher).","Passado e a partícula نے","","","","","",""
"ur4.g1","A2","A2: agora, passado e futuro","explicação","Passado e a partícula نے","","No passado perfectivo, com verbo transitivo, o sujeito leva نے e o verbo concorda com o objeto; se o objeto leva کو, o verbo fica no masculino singular. No passado habitual ou contínuo, não se usa نے.","","","","","","",""
"ur4.g2.ex0","A2","A2: agora, passado e futuro","exemplo","میں کل جاؤں گا۔","Main kal jaunga.","Irei amanhã.","Futuro","","","","","",""
"ur4.g2","A2","A2: agora, passado e futuro","explicação","Futuro","","میں جاؤں گا (homem), جاؤں گی (mulher); وہ جائے گا، جائے گی.","","","","","","",""
"ur5.q0","B1","B1: poder, dever e condição","completar","سکتا","","Posso vir (homem): میں آ （　） ہوں۔","erradas: سکتی | سکتے | سکنا","","","","","",""
"ur5.q1","B1","B1: poder, dever e condição","completar","چاہیے","","Eu deveria ir: مجھے جانا （　）۔","erradas: سکتا | رہا | پسند","","","","","",""
"ur5.q2","B1","B1: poder, dever e condição","completar","چاہیے","","Preciso de água: مجھے پانی （　）۔","erradas: سکتا | رہا | گیا","","","","","",""
"ur5.q3","B1","B1: poder, dever e condição","completar","پڑے گا","","Terei de ir: مجھے جانا （　）۔","erradas: سکتا | چاہتا | رہا","","","","","",""
"ur5.q4","B1","B1: poder, dever e condição","completar","اگر","","Se chover, não irei: （　） بارش ہوئی تو میں نہیں جاؤں گا۔","erradas: کیونکہ | لیکن | اس لیے","","","","","",""
"ur5.q5","B1","B1: poder, dever e condição","completar","کیونکہ","","Porque:","erradas: لیکن | اگر | اور","","","","","",""
"ur5.q6","B1","B1: poder, dever e condição","montar a frase","مجھے جانا چاہیے","","Eu deveria ir.","há outra ordem aceitável?","","","","","",""
"ur5.q7","B1","B1: poder, dever e condição","montar a frase","میں آ سکتا ہوں","","Posso vir.","há outra ordem aceitável?","","","","","",""
"ur5.g0.ex0","B1","B1: poder, dever e condição","exemplo","میں آ سکتا ہوں۔","Main a sakta hun.","Posso vir.","Poder","","","","","",""
"ur5.g0","B1","B1: poder, dever e condição","explicação","Poder","","Radical + سکتا، سکتی ou سکتے (formas de سکنا), mais ہونا (ہوں، ہے، ہیں).","","","","","","",""
"ur5.g1.ex0","B1","B1: poder, dever e condição","exemplo","مجھے جانا چاہیے۔","Mujhe jana chahie.","Eu deveria ir.","Dever e precisar","","","","","",""
"ur5.g1.ex1","B1","B1: poder, dever e condição","exemplo","مجھے جانا پڑے گا۔","Mujhe jana parega.","Terei de ir.","Dever e precisar","","","","","",""
"ur5.g1","B1","B1: poder, dever e condição","explicação","Dever e precisar","","چاہیے com infinitivo: deveria; com substantivo: precisar de. پڑنا: ser obrigado a.","","","","","","",""
"ur5.g2.ex0","B1","B1: poder, dever e condição","exemplo","اگر بارش ہوئی تو میں نہیں جاؤں گا۔","Agar barish hui to main nahin jaunga.","Se chover, não irei.","Condição","","","","","",""
"ur5.g2","B1","B1: poder, dever e condição","explicação","Condição","","اگر abre a condição e تو abre a consequência.","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","السلام علیکم! میرا نام انا ہے۔ آپ کا نام کیا ہے؟","Assalamu alaikum! Mera nam Ana hai. Ap ka nam kya hai?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","وعلیکم السلام۔ میرا نام پیدرو ہے۔","Va alaikum assalam. Mera nam Pedro hai.","Olá. Meu nome é Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","آپ کہاں سے ہیں؟","Ap kahan se hain?","De onde o senhor é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","میں برازیل سے ہوں۔ اور آپ؟","Main Brazil se hun. Aur ap?","Sou do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","میں لاہور سے ہوں۔ کیا آپ اردو بولتے ہیں؟","Main Lahaur se hun. Kya ap Urdu bolte hain?","Sou de Lahore. O senhor fala urdu?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","جی ہاں، تھوڑی تھوڑی۔","Ji han, thori thori.","Sim, um pouco.","fala B","","","","","",""
"deck.abj.ا","A1","Alfabeto urdu","sinal","ا","alif","vogal: a longo","","","","","","",""
"deck.abj.ب","A1","Alfabeto urdu","sinal","ب","be","consoante: b","","","","","","",""
"deck.abj.پ","A1","Alfabeto urdu","sinal","پ","pe","consoante: p","","","","","","",""
"deck.abj.ت","A1","Alfabeto urdu","sinal","ت","te","consoante: t","","","","","","",""
"deck.abj.ٹ","A1","Alfabeto urdu","sinal","ٹ","ṭe","consoante: t retroflexo","","","","","","",""
"deck.abj.ج","A1","Alfabeto urdu","sinal","ج","jim","consoante: j, como dj","","","","","","",""
"deck.abj.چ","A1","Alfabeto urdu","sinal","چ","che","consoante: tch","","","","","","",""
"deck.abj.ح","A1","Alfabeto urdu","sinal","ح","bari he","consoante: h","","","","","","",""
"deck.abj.خ","A1","Alfabeto urdu","sinal","خ","khe","consoante: rr de carro","","","","","","",""
"deck.abj.د","A1","Alfabeto urdu","sinal","د","dal","consoante: d","","","","","","",""
"deck.abj.ڈ","A1","Alfabeto urdu","sinal","ڈ","ḍal","consoante: d retroflexo","","","","","","",""
"deck.abj.ر","A1","Alfabeto urdu","sinal","ر","re","consoante: r","","","","","","",""
"deck.abj.ڑ","A1","Alfabeto urdu","sinal","ڑ","ṛe","consoante: r retroflexo","","","","","","",""
"deck.abj.ز","A1","Alfabeto urdu","sinal","ز","ze","consoante: z","","","","","","",""
"deck.abj.س","A1","Alfabeto urdu","sinal","س","sin","consoante: s","","","","","","",""
"deck.abj.ش","A1","Alfabeto urdu","sinal","ش","shin","consoante: x de xícara","","","","","","",""
"deck.abj.ع","A1","Alfabeto urdu","sinal","ع","ain","consoante: marca vogal em palavras árabes","","","","","","",""
"deck.abj.غ","A1","Alfabeto urdu","sinal","غ","ghain","consoante: r gutural","","","","","","",""
"deck.abj.ف","A1","Alfabeto urdu","sinal","ف","fe","consoante: f","","","","","","",""
"deck.abj.ق","A1","Alfabeto urdu","sinal","ق","qaf","consoante: k feito no fundo da garganta","","","","","","",""
"deck.abj.ک","A1","Alfabeto urdu","sinal","ک","kaf","consoante: k","","","","","","",""
"deck.abj.گ","A1","Alfabeto urdu","sinal","گ","gaf","consoante: g","","","","","","",""
"deck.abj.ل","A1","Alfabeto urdu","sinal","ل","lam","consoante: l","","","","","","",""
"deck.abj.م","A1","Alfabeto urdu","sinal","م","mim","consoante: m","","","","","","",""
"deck.abj.ن","A1","Alfabeto urdu","sinal","ن","nun","consoante: n","","","","","","",""
"deck.abj.و","A1","Alfabeto urdu","sinal","و","vao","consoante: v; também u e o","","","","","","",""
"deck.abj.ہ","A1","Alfabeto urdu","sinal","ہ","choti he","consoante: h","","","","","","",""
"deck.abj.ھ","A1","Alfabeto urdu","sinal","ھ","do chashmi he","aspirada: marca o sopro da consoante anterior","","","","","","",""
"deck.abj.ی","A1","Alfabeto urdu","sinal","ی","choti ye","consoante: y; também i","","","","","","",""
"deck.abj.ے","A1","Alfabeto urdu","sinal","ے","bari ye","vogal: e, no fim da palavra","","","","","","",""
"deck.voc.سلام","A1","Primeiras palavras","palavra","سلام","salam","olá","","","","","","",""
"deck.voc.شکریہ","A1","Primeiras palavras","palavra","شکریہ","shukriya","obrigado","","","","","","",""
"deck.voc.ہاں","A1","Primeiras palavras","palavra","ہاں","han","sim","","","","","","",""
"deck.voc.نہیں","A1","Primeiras palavras","palavra","نہیں","nahin","não","","","","","","",""
"deck.voc.گھر","A1","Primeiras palavras","palavra","گھر","ghar","casa","","","","","","",""
"deck.voc.پانی","A1","Primeiras palavras","palavra","پانی","pani","água","","","","","","",""
"deck.voc.روٹی","A1","Primeiras palavras","palavra","روٹی","roti","pão","","","","","","",""
"deck.voc.دوست","A1","Primeiras palavras","palavra","دوست","dost","amigo","","","","","","",""
"deck.voc.کام","A1","Primeiras palavras","palavra","کام","kam","trabalho","","","","","","",""
"deck.voc.اسکول","A1","Primeiras palavras","palavra","اسکول","iskul","escola","","","","","","",""
"deck.voc.آج","A1","Primeiras palavras","palavra","آج","aj","hoje","","","","","","",""
"deck.voc.کل","A1","Primeiras palavras","palavra","کل","kal","amanhã; ontem","","","","","","",""
"deck.voc.سڑک","A1","Primeiras palavras","palavra","سڑک","sarak","rua","","","","","","",""
"deck.voc.پیسہ","A1","Primeiras palavras","palavra","پیسہ","paisa","dinheiro","","","","","","",""
"deck.voc.وقت","A1","Primeiras palavras","palavra","وقت","vaqt","tempo","","","","","","",""
"deck.voc.بچہ","A1","Primeiras palavras","palavra","بچہ","bachcha","criança","","","","","","",""
"deck.voc.عورت","A1","Primeiras palavras","palavra","عورت","aurat","mulher","","","","","","",""
"deck.voc.آدمی","A1","Primeiras palavras","palavra","آدمی","admi","homem","","","","","","",""
"deck.voc.شہر","A1","Primeiras palavras","palavra","شہر","shahar","cidade","","","","","","",""
"deck.voc.کتاب","A1","Primeiras palavras","palavra","کتاب","kitab","livro","","","","","","",""
"deck.voc.گاڑی","A1","Primeiras palavras","palavra","گاڑی","gari","carro","","","","","","",""
"deck.voc.لیکن","A1","Primeiras palavras","palavra","لیکن","lekin","mas","","","","","","",""
"deck.voc.بھی","A1","Primeiras palavras","palavra","بھی","bhi","também","","","","","","",""
"deck.voc.بہت","A1","Primeiras palavras","palavra","بہت","bahut","muito","","","","","","",""
"deck.voc-A2.ناشتہ","A2","Vocabulário A2","palavra","ناشتہ","nashta","café da manhã","","","","","","",""
"deck.voc-A2.کھانا","A2","Vocabulário A2","palavra","کھانا","khana","comida, refeição","","","","","","",""
"deck.voc-A2.دکان","A2","Vocabulário A2","palavra","دکان","dukan","loja","","","","","","",""
"deck.voc-A2.ٹکٹ","A2","Vocabulário A2","palavra","ٹکٹ","tikat","passagem","","","","","","",""
"deck.voc-A2.سفر","A2","Vocabulário A2","palavra","سفر","safar","viagem","","","","","","",""
"deck.voc-A2.چھٹی","A2","Vocabulário A2","palavra","چھٹی","chhutti","folga, férias","","","","","","",""
"deck.voc-A2.باورچی خانہ","A2","Vocabulário A2","palavra","باورچی خانہ","bavarchi khana","cozinha","","","","","","",""
"deck.voc-A2.بازار","A2","Vocabulário A2","palavra","بازار","bazar","mercado","","","","","","",""
"deck.voc-A2.بائیں","A2","Vocabulário A2","palavra","بائیں","baen","à esquerda","","","","","","",""
"deck.voc-A2.دائیں","A2","Vocabulário A2","palavra","دائیں","daen","à direita","","","","","","",""
"deck.voc-A2.قریب","A2","Vocabulário A2","palavra","قریب","qarib","perto","","","","","","",""
"deck.voc-A2.دور","A2","Vocabulário A2","palavra","دور","dur","longe","","","","","","",""
"deck.voc-B1.ترقی","B1","Vocabulário B1","palavra","ترقی","taraqqi","progresso, desenvolvimento","","","","","","",""
"deck.voc-B1.کمپنی","B1","Vocabulário B1","palavra","کمپنی","kampani","empresa","","","","","","",""
"deck.voc-B1.تنخواہ","B1","Vocabulário B1","palavra","تنخواہ","tankhvah","salário","","","","","","",""
"deck.voc-B1.مشورہ","B1","Vocabulário B1","palavra","مشورہ","mashvara","conselho","","","","","","",""
"deck.voc-B1.کامیابی","B1","Vocabulário B1","palavra","کامیابی","kamyabi","sucesso","","","","","","",""
"deck.voc-B1.ناکامی","B1","Vocabulário B1","palavra","ناکامی","nakami","fracasso","","","","","","",""
"deck.voc-B1.کوشش","B1","Vocabulário B1","palavra","کوشش","koshish","tentativa, esforço","","","","","","",""
"deck.voc-B1.شاید","B1","Vocabulário B1","palavra","شاید","shayad","talvez","","","","","","",""
"deck.voc-B1.ابھی","B1","Vocabulário B1","palavra","ابھی","abhi","agora, ainda","","","","","","",""
"deck.voc-B1.ماحول","B1","Vocabulário B1","palavra","ماحول","mahaul","ambiente","","","","","","",""
"deck.voc-B1.ضروری","B1","Vocabulário B1","palavra","ضروری","zaruri","necessário","","","","","","",""
"deck.voc-B1.مشکل","B1","Vocabulário B1","palavra","مشکل","mushkil","difícil","","","","","","",""
"cult.ur-c1","","Língua e sociedade","nota cultural","","","Urdu e hindi: Na conversa do dia a dia, um falante de urdu e um de hindi se entendem sem esforço. A diferença está na escrita, aqui o estilo nastaliq, inclinado e ligado, e no vocabulário culto, que o urdu busca no persa e no árabe. É a língua nacional do Paquistão e uma das línguas reconhecidas na Índia.","","","","","","",""
"cult.ur-c2","","Regiões","nota cultural","","","Língua comum de um país multilíngue: No Paquistão, o urdu é a língua materna de uma minoria, mas é a língua comum entre falantes de punjabi, pashto, sindi e balúchi. Na Índia, tem tradição forte em Lucknow, Déli e Hyderabad.","","","","","","",""
"cult.ur-c3","","Folclore","nota cultural","","","A poesia e a mushaira: O ghazal, poema de dísticos sobre amor e perda, é a forma mais querida da literatura urdu. Na mushaira, os poetas recitam diante do público, que responde em voz alta. Mirza Ghalib, do século XIX, e Muhammad Iqbal, do século XX, são os nomes mais citados.","","","","","","",""
"cult.ur-c4","","Religião","nota cultural","","","Cumprimentos e festas: A maioria dos falantes é muçulmana, e o cumprimento السلام علیکم significa que a paz esteja convosco. As festas maiores são o Eid al-Fitr, no fim do Ramadã, e o Eid al-Adha. Em ambientes de tradição cortesã usa-se também آداب, com a mão levada à testa.","","","","","","",""
"cult.ur-c5","","História","nota cultural","","","Uma língua de contato: O urdu se formou no norte da Índia, a partir do século XII, no contato entre a fala local e o persa das cortes e dos exércitos; o nome vem de uma palavra turca para acampamento. Em 1947, a Partição criou o Paquistão, que o adotou como língua nacional.","","","","","","",""
```
