# Auditoria do conteúdo de espanhol do Kanmon

Você vai auditar o material de uma ferramenta de ensino de espanhol para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 218 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 218.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"es1.q0","A1","Cumprimentos e ser","completar","soy","","Eu sou estudante: Yo （　） estudiante.","erradas: eres | es | estoy","","","","","",""
"es1.q1","A1","Cumprimentos e ser","completar","somos","","Nós somos brasileiros: Nosotros （　） brasileños.","erradas: son | sois | soy","","","","","",""
"es1.q2","A1","Cumprimentos e ser","completar","el","","O livro: （　） libro","erradas: lo | la | los · nota: lo não é artigo de substantivo.","","","","","",""
"es1.q3","A1","Cumprimentos e ser","completar","las","","As casas: （　） casas","erradas: los | la | les","","","","","",""
"es1.q4","A1","Cumprimentos e ser","completar","llamas","","Como você se chama? ¿Cómo te （　）?","erradas: llamo | llama | llaman","","","","","",""
"es1.q5","A1","Cumprimentos e ser","completar","Buenas tardes","","Boa tarde:","erradas: Buenos días | Buenas noches | Buen tarde","","","","","",""
"es1.q6","A1","Cumprimentos e ser","montar a frase","Me llamo Ana","","Eu me chamo Ana.","há outra ordem aceitável?","","","","","",""
"es1.q7","A1","Cumprimentos e ser","montar a frase","Yo soy de Brasil","","Eu sou do Brasil.","há outra ordem aceitável?","","","","","",""
"es1.g0.ex0","A1","Cumprimentos e ser","exemplo","¡Hola! ¿Cómo estás?","","Olá! Como você está?","Cumprimentos e apresentação","","","","","",""
"es1.g0.ex1","A1","Cumprimentos e ser","exemplo","Me llamo Ana.","","Eu me chamo Ana.","Cumprimentos e apresentação","","","","","",""
"es1.g0","A1","Cumprimentos e ser","explicação","Cumprimentos e apresentação","","Perguntas e exclamações abrem com o sinal invertido: ¿ e ¡.","","","","","","",""
"es1.g1.ex0","A1","Cumprimentos e ser","exemplo","Soy estudiante.","","Sou estudante.","Verbo ser","","","","","",""
"es1.g1.ex1","A1","Cumprimentos e ser","exemplo","Somos de Brasil.","","Somos do Brasil.","Verbo ser","","","","","",""
"es1.g1","A1","Cumprimentos e ser","explicação","Verbo ser","","soy, eres, es, somos, sois, son. O pronome costuma ser omitido.","","","","","","",""
"es1.g2.ex0","A1","Cumprimentos e ser","exemplo","el libro, la casa","","o livro, a casa","Artigos e gênero","","","","","",""
"es1.g2.ex1","A1","Cumprimentos e ser","exemplo","los amigos, las calles","","os amigos, as ruas","Artigos e gênero","","","","","",""
"es1.g2","A1","Cumprimentos e ser","explicação","Artigos e gênero","","el, la, los, las; un, una. O artigo lo não acompanha substantivo: o livro é el libro.","","","","","","",""
"es2.q0","A1","Presente e estar","completar","Estoy","","Estou em casa: （　） en casa.","erradas: Soy | Está | Hay","","","","","",""
"es2.q1","A1","Presente e estar","completar","hablo","","Eu falo espanhol: Yo （　） español.","erradas: habla | hablas | hablamos","","","","","",""
"es2.q2","A1","Presente e estar","completar","Hay","","Há um livro na mesa: （　） un libro en la mesa.","erradas: Está | Es | Tiene","","","","","",""
"es2.q3","A1","Presente e estar","completar","Tengo","","Tenho vinte anos: （　） veinte años.","erradas: Soy | Estoy | Hago","","","","","",""
"es2.q4","A1","Presente e estar","completar","Voy","","Vou à escola: （　） a la escuela.","erradas: Va | Vamos | Ir","","","","","",""
"es2.q5","A1","Presente e estar","completar","vivimos","","Nós moramos em Madri: Nosotros （　） en Madrid.","erradas: vivemos | viven | vivo · nota: vivemos é português.","","","","","",""
"es2.q6","A1","Presente e estar","montar a frase","Tengo veinte años","","Tenho vinte anos.","há outra ordem aceitável?","","","","","",""
"es2.q7","A1","Presente e estar","montar a frase","Ella vive en Madrid","","Ela mora em Madri.","há outra ordem aceitável?","","","","","",""
"es2.g0.ex0","A1","Presente e estar","exemplo","Estoy en casa.","","Estou em casa.","Verbo estar e hay","","","","","",""
"es2.g0.ex1","A1","Presente e estar","exemplo","Hay un libro en la mesa.","","Há um livro na mesa.","Verbo estar e hay","","","","","",""
"es2.g0","A1","Presente e estar","explicação","Verbo estar e hay","","estoy, estás, está, estamos, estáis, están. hay indica existência: há.","","","","","","",""
"es2.g1.ex0","A1","Presente e estar","exemplo","Hablo español.","","Falo espanhol.","Presente regular","","","","","",""
"es2.g1.ex1","A1","Presente e estar","exemplo","Vivimos en Madrid.","","Moramos em Madri.","Presente regular","","","","","",""
"es2.g1","A1","Presente e estar","explicação","Presente regular","","-ar: hablo, hablas, habla, hablamos, habláis, hablan. -er: como, comes, come, comemos, coméis, comen. -ir: vivo, vives, vive, vivimos, vivís, viven.","","","","","","",""
"es2.g2.ex0","A1","Presente e estar","exemplo","Tengo veinte años.","","Tenho vinte anos.","tener e ir","","","","","",""
"es2.g2.ex1","A1","Presente e estar","exemplo","Voy a la escuela.","","Vou à escola.","tener e ir","","","","","",""
"es2.g2","A1","Presente e estar","explicação","tener e ir","","tengo, tienes, tiene, tenemos, tenéis, tienen; voy, vas, va, vamos, vais, van. A idade se diz com tener.","","","","","","",""
"es3.q0","A1","Gostos, perguntas e falsos amigos","completar","gusta","","Gosto de música: Me （　） la música.","erradas: gusto | gustan | gustas","","","","","",""
"es3.q1","A1","Gostos, perguntas e falsos amigos","completar","gustan","","Gosto dos livros: Me （　） los libros.","erradas: gusta | gusto | gustamos","","","","","",""
"es3.q2","A1","Gostos, perguntas e falsos amigos","completar","Dónde","","Onde você mora? ¿（　） vives?","erradas: Cuándo | Quién | Cuánto","","","","","",""
"es3.q3","A1","Gostos, perguntas e falsos amigos","completar","sobrenome","","Apellido significa","erradas: apelido | apelo | pele","","","","","",""
"es3.q4","A1","Gostos, perguntas e falsos amigos","completar","grávida","","Embarazada significa","erradas: envergonhada | atrapalhada | embrulhada","","","","","",""
"es3.q5","A1","Gostos, perguntas e falsos amigos","completar","muy","","Muito bonito: （　） bonito","erradas: mucho | mucha | más","","","","","",""
"es3.q6","A1","Gostos, perguntas e falsos amigos","completar","mucho","","Trabalho muito: Trabajo （　）.","erradas: muy | muchos | más","","","","","",""
"es3.q7","A1","Gostos, perguntas e falsos amigos","montar a frase","Me gusta la música","","Gosto de música.","há outra ordem aceitável?","","","","","",""
"es3.q8","A1","Gostos, perguntas e falsos amigos","montar a frase","Un vaso de agua por favor","","Um copo de água, por favor.","há outra ordem aceitável? · já aceitas também: Por favor un vaso de agua","","","","","",""
"es3.g0.ex0","A1","Gostos, perguntas e falsos amigos","exemplo","Me gusta la música.","","Gosto de música.","gustar","","","","","",""
"es3.g0.ex1","A1","Gostos, perguntas e falsos amigos","exemplo","Me gustan los libros.","","Gosto dos livros.","gustar","","","","","",""
"es3.g0","A1","Gostos, perguntas e falsos amigos","explicação","gustar","","O verbo concorda com a coisa de que se gosta: me gusta (singular), me gustan (plural).","","","","","","",""
"es3.g1.ex0","A1","Gostos, perguntas e falsos amigos","exemplo","¿Dónde vives?","","Onde você mora?","Interrogativos e muy, mucho","","","","","",""
"es3.g1.ex1","A1","Gostos, perguntas e falsos amigos","exemplo","Es muy bonito. Trabajo mucho.","","É muito bonito. Trabalho muito.","Interrogativos e muy, mucho","","","","","",""
"es3.g1","A1","Gostos, perguntas e falsos amigos","explicação","Interrogativos e muy, mucho","","qué, quién, dónde, cuándo, cómo, cuánto. muy vem antes de adjetivo e advérbio; mucho acompanha verbo e, antes de substantivo, concorda com ele (muchos libros, mucha gente).","","","","","","",""
"es3.g2.ex0","A1","Gostos, perguntas e falsos amigos","exemplo","Un vaso de agua, por favor.","","Um copo de água, por favor.","Falsos amigos","","","","","",""
"es3.g2.ex1","A1","Gostos, perguntas e falsos amigos","exemplo","¿Cuál es tu apellido?","","Qual é o seu sobrenome?","Falsos amigos","","","","","",""
"es3.g2","A1","Gostos, perguntas e falsos amigos","explicação","Falsos amigos","","apellido: sobrenome. embarazada: grávida. exquisito: delicioso. oficina: escritório. vaso: copo. largo: comprido. rato: momento.","","","","","","",""
"es4.q0","A2","A2: passado e planos","completar","comí","","Ontem comi paella: Ayer （　） paella.","erradas: comía | como | comeré","","","","","",""
"es4.q1","A2","A2: passado e planos","completar","he trabajado","","Hoje trabalhei muito (uso da Espanha): Hoy （　） mucho.","erradas: trabajaba | trabajo | trabajaré","","","","","",""
"es4.q2","A2","A2: passado e planos","completar","jugaba","","Quando era criança, eu brincava na rua: Cuando era niño, （　） en la calle.","erradas: jugué | he jugado | juego","","","","","",""
"es4.q3","A2","A2: passado e planos","completar","Hice","","Fiz os deveres: （　） los deberes.","erradas: Hací | Hizo | Hago","","","","","",""
"es4.q4","A2","A2: passado e planos","completar","Voy","","Vou viajar amanhã: （　） a viajar mañana.","erradas: Fui | Iba | Ir","","","","","",""
"es4.q5","A2","A2: passado e planos","completar","Estuve","","Estive em casa: （　） en casa.","erradas: Estaré | Estoy | Estar","","","","","",""
"es4.q6","A2","A2: passado e planos","montar a frase","Ayer fui al cine","","Ontem fui ao cinema.","há outra ordem aceitável? · já aceitas também: Fui al cine ayer","","","","","",""
"es4.q7","A2","A2: passado e planos","montar a frase","Voy a estudiar español","","Vou estudar espanhol.","há outra ordem aceitável?","","","","","",""
"es4.g0.ex0","A2","A2: passado e planos","exemplo","Ayer comí paella.","","Ontem comi paella.","Pretérito indefinido","","","","","",""
"es4.g0.ex1","A2","A2: passado e planos","exemplo","Fui al cine.","","Fui ao cinema.","Pretérito indefinido","","","","","",""
"es4.g0","A2","A2: passado e planos","explicação","Pretérito indefinido","","Ação concluída: hablé, comí, viví. Irregulares: fui, tuve, hice, estuve.","","","","","","",""
"es4.g1.ex0","A2","A2: passado e planos","exemplo","Hoy he trabajado mucho.","","Hoje trabalhei muito.","Pretérito perfecto e imperfecto","","","","","",""
"es4.g1.ex1","A2","A2: passado e planos","exemplo","Cuando era niño, jugaba en la calle.","","Quando eu era criança, brincava na rua.","Pretérito perfecto e imperfecto","","","","","",""
"es4.g1","A2","A2: passado e planos","explicação","Pretérito perfecto e imperfecto","","he hablado: passado ligado ao presente, comum na Espanha com hoy e esta semana. hablaba, comía, era, iba: hábito e descrição no passado.","","","","","","",""
"es4.g2.ex0","A2","A2: passado e planos","exemplo","Voy a estudiar español.","","Vou estudar espanhol.","ir a + infinitivo","","","","","",""
"es4.g2","A2","A2: passado e planos","explicação","ir a + infinitivo","","Futuro próximo.","","","","","","",""
"es5.q0","B1","B1: desejo, ordem e futuro","completar","vengas","","Quero que você venha: Quiero que （　）.","erradas: vienes | vendrás | venir","","","","","",""
"es5.q1","B1","B1: desejo, ordem e futuro","completar","llueva","","Tomara que chova: Ojalá （　）.","erradas: llueve | lloverá | llover","","","","","",""
"es5.q2","B1","B1: desejo, ordem e futuro","completar","hables","","Não fale tão alto: No （　） tan alto.","erradas: habla | hablas | hablar","","","","","",""
"es5.q3","B1","B1: desejo, ordem e futuro","completar","hablaré","","Amanhã falarei com ele: Mañana （　） con él.","erradas: hablaría | hablé | hable","","","","","",""
"es5.q4","B1","B1: desejo, ordem e futuro","completar","Se lo","","Eu o dou a ela (o livro): （　） doy.","erradas: Le lo | Lo le | Se le","","","","","",""
"es5.q5","B1","B1: desejo, ordem e futuro","completar","gustaría","","Eu gostaria de um café: Me （　） un café.","erradas: gustará | gustó | guste","","","","","",""
"es5.q6","B1","B1: desejo, ordem e futuro","montar a frase","Quiero que vengas mañana","","Quero que você venha amanhã.","há outra ordem aceitável?","","","","","",""
"es5.q7","B1","B1: desejo, ordem e futuro","montar a frase","No hables tan alto","","Não fale tão alto.","há outra ordem aceitável?","","","","","",""
"es5.g0.ex0","B1","B1: desejo, ordem e futuro","exemplo","Quiero que vengas mañana.","","Quero que você venha amanhã.","Subjuntivo presente","","","","","",""
"es5.g0.ex1","B1","B1: desejo, ordem e futuro","exemplo","Ojalá llueva.","","Tomara que chova.","Subjuntivo presente","","","","","",""
"es5.g0","B1","B1: desejo, ordem e futuro","explicação","Subjuntivo presente","","hable, coma, viva. Vem depois de querer que, esperar que e ojalá.","","","","","","",""
"es5.g1.ex0","B1","B1: desejo, ordem e futuro","exemplo","No hables tan alto.","","Não fale tão alto.","Imperativo","","","","","",""
"es5.g1","B1","B1: desejo, ordem e futuro","explicação","Imperativo","","Afirmativo: habla, come; há irregulares frequentes, como haz, ve, pon, sal, ten, ven. Negativo, com as formas do subjuntivo: no hables, no comas.","","","","","","",""
"es5.g2.ex0","B1","B1: desejo, ordem e futuro","exemplo","Mañana hablaré con él.","","Amanhã falarei com ele.","Futuro, condicional e pronomes","","","","","",""
"es5.g2.ex1","B1","B1: desejo, ordem e futuro","exemplo","Se lo doy.","","Eu o dou a ele.","Futuro, condicional e pronomes","","","","","",""
"es5.g2","B1","B1: desejo, ordem e futuro","explicação","Futuro, condicional e pronomes","","hablaré, hablaría. Pronomes de objeto: lo, la, le; le e les viram se antes de lo, la, los e las.","","","","","","",""
"es6.q0","B2","B2: hipótese e relato","completar","tuviera","","Se eu tivesse tempo, viajaria: Si （　） tiempo, viajaría.","erradas: tengo | tendría | tuve","","","","","",""
"es6.q1","B2","B2: hipótese e relato","completar","compraría","","Se eu tivesse dinheiro, compraria uma casa: Si tuviera dinero, （　） una casa.","erradas: compraré | compraba | comprara","","","","","",""
"es6.q2","B2","B2: hipótese e relato","completar","hubiera","","Se eu tivesse estudado, teria passado: Si （　） estudiado, habría aprobado.","erradas: había | habría | he","","","","","",""
"es6.q3","B2","B2: hipótese e relato","completar","vendría","","Ele disse que viria: Dijo que （　）.","erradas: venir | viene | venga","","","","","",""
"es6.q4","B2","B2: hipótese e relato","completar","Aunque","","Mesmo que chova, vou sair: （　） llueva, voy a salir.","erradas: Sin embargo | Por lo tanto | A pesar","","","","","",""
"es6.q5","B2","B2: hipótese e relato","completar","sin embargo","","No entanto:","erradas: por lo tanto | aunque | mientras","","","","","",""
"es6.q6","B2","B2: hipótese e relato","montar a frase","Si tuviera tiempo viajaría","","Se eu tivesse tempo, viajaria.","há outra ordem aceitável? · já aceitas também: Viajaría si tuviera tiempo","","","","","",""
"es6.q7","B2","B2: hipótese e relato","montar a frase","Dijo que vendría mañana","","Ele disse que viria amanhã.","há outra ordem aceitável? · já aceitas também: Dijo que mañana vendría","","","","","",""
"es6.g0.ex0","B2","B2: hipótese e relato","exemplo","Si tuviera tiempo, viajaría.","","Se eu tivesse tempo, viajaria.","Hipótese no presente e no passado","","","","","",""
"es6.g0.ex1","B2","B2: hipótese e relato","exemplo","Si hubiera estudiado, habría aprobado.","","Se eu tivesse estudado, teria passado.","Hipótese no presente e no passado","","","","","",""
"es6.g0","B2","B2: hipótese e relato","explicação","Hipótese no presente e no passado","","Si + imperfeito do subjuntivo + condicional. Si + hubiera + particípio + habría + particípio.","","","","","","",""
"es6.g1.ex0","B2","B2: hipótese e relato","exemplo","Dijo que vendría mañana.","","Ele disse que viria amanhã.","Discurso indireto","","","","","",""
"es6.g1","B2","B2: hipótese e relato","explicação","Discurso indireto","","Quando o relato é feito no passado (dijo que), o verbo recua no tempo: vendrá passa a vendría. Se a ação ainda está por acontecer no momento da fala, o futuro pode ser mantido: Dijo que vendrá mañana.","","","","","","",""
"es6.g2.ex0","B2","B2: hipótese e relato","exemplo","Aunque llueva, voy a salir.","","Mesmo que chova, vou sair.","Conectores","","","","","",""
"es6.g2","B2","B2: hipótese e relato","explicação","Conectores","","aunque (embora), sin embargo (no entanto), a pesar de (apesar de), por lo tanto (portanto).","","","","","","",""
"es7.q0","C1","C1: perífrases e expressões","completar","Llevo","","Estudo espanhol há três anos: （　） tres años estudiando español.","erradas: Hago | Tengo | Dejo","","","","","",""
"es7.q1","C1","C1: perífrases e expressões","completar","venden","","Vendem-se casas: Se （　） casas.","erradas: vende | vendan | vendió","","","","","",""
"es7.q2","C1","C1: perífrases e expressões","completar","zombar de alguém","","Tomar el pelo significa","erradas: cortar o cabelo | pegar pelo braço | ficar irritado","","","","","",""
"es7.q3","C1","C1: perífrases e expressões","completar","custar muito caro","","Costar un ojo de la cara significa","erradas: machucar o olho | ser difícil de ver | custar pouco","","","","","",""
"es7.q4","C1","C1: perífrases e expressões","completar","Dejé","","Parei de fumar: （　） de fumar.","erradas: Volví | Llevé | Tomé","","","","","",""
"es7.q5","C1","C1: perífrases e expressões","completar","Volví","","Tentei de novo: （　） a intentarlo.","erradas: Dejé | Llevé | Acabé","","","","","",""
"es7.q6","C1","C1: perífrases e expressões","completar","falar sem rodeios","","No tener pelos en la lengua significa","erradas: ser careca | falar pouco | mentir","","","","","",""
"es7.q7","C1","C1: perífrases e expressões","montar a frase","Llevo tres años estudiando","","Estudo há três anos.","há outra ordem aceitável?","","","","","",""
"es7.q8","C1","C1: perífrases e expressões","montar a frase","Se dice que lloverá","","Dizem que vai chover.","há outra ordem aceitável?","","","","","",""
"es7.g0.ex0","C1","C1: perífrases e expressões","exemplo","Llevo tres años estudiando español.","","Estudo espanhol há três anos.","Perífrases","","","","","",""
"es7.g0.ex1","C1","C1: perífrases e expressões","exemplo","Dejé de fumar.","","Parei de fumar.","Perífrases","","","","","",""
"es7.g0","C1","C1: perífrases e expressões","explicação","Perífrases","","llevar + gerúndio: fazer algo há certo tempo. dejar de: parar de. volver a: fazer de novo. acabar de: ter acabado de.","","","","","","",""
"es7.g1.ex0","C1","C1: perífrases e expressões","exemplo","Se venden casas.","","Vendem-se casas.","se impessoal e passiva reflexa","","","","","",""
"es7.g1.ex1","C1","C1: perífrases e expressões","exemplo","Se dice que lloverá.","","Dizem que vai chover.","se impessoal e passiva reflexa","","","","","",""
"es7.g1","C1","C1: perífrases e expressões","explicação","se impessoal e passiva reflexa","","Na passiva reflexa, o verbo concorda com o substantivo que vem depois: se venden casas, se vende una casa. Com o se impessoal, o verbo fica sempre na 3ª pessoa do singular: se dice que lloverá, se vive bien, se recibió a los invitados.","","","","","","",""
"es7.g2.ex0","C1","C1: perífrases e expressões","exemplo","Me estás tomando el pelo.","","Você está zombando de mim.","Expressões e variação","","","","","",""
"es7.g2","C1","C1: perífrases e expressões","explicação","Expressões e variação","","tomar el pelo: zombar de alguém. costar un ojo de la cara: custar muito caro. no tener pelos en la lengua: falar sem rodeios. No Rio da Prata usa-se vos: vos tenés.","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","¡Hola! Me llamo Ana. ¿Y tú?","","Olá! Eu me chamo Ana. E você?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","Me llamo Pedro. Mucho gusto.","","Eu me chamo Pedro. Muito prazer.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","¿De dónde eres?","","De onde você é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","Soy de Brasil. ¿Y tú?","","Sou do Brasil. E você?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","Soy de México. ¿Qué haces aquí?","","Sou do México. O que você faz aqui?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","Estudio español en la universidad.","","Estudo espanhol na universidade.","fala B","","","","","",""
"dlg1.0","A1","No restaurante","diálogo","Buenas noches. ¿Qué van a tomar?","","Boa noite. O que vão pedir?","fala A","","","","","",""
"dlg1.1","A1","No restaurante","diálogo","Para mí, una sopa y un vaso de agua.","","Para mim, uma sopa e um copo de água.","fala B","","","","","",""
"dlg1.2","A1","No restaurante","diálogo","¿Algo más?","","Mais alguma coisa?","fala A","","","","","",""
"dlg1.3","A1","No restaurante","diálogo","No, gracias. ¿Cuánto es?","","Não, obrigado. Quanto é?","fala B","","","","","",""
"dlg1.4","A1","No restaurante","diálogo","Son doce euros.","","São doze euros.","fala A","","","","","",""
"dlg1.5","A1","No restaurante","diálogo","Aquí tiene. Muchas gracias.","","Aqui está. Muito obrigado.","fala B","","","","","",""
"deck.voc.hola","A1","Primeiras palavras","palavra","hola","","olá","","","","","","",""
"deck.voc.gracias","A1","Primeiras palavras","palavra","gracias","","obrigado","","","","","","",""
"deck.voc.sí","A1","Primeiras palavras","palavra","sí","","sim","","","","","","",""
"deck.voc.no","A1","Primeiras palavras","palavra","no","","não","","","","","","",""
"deck.voc.casa","A1","Primeiras palavras","palavra","casa","","casa","","","","","","",""
"deck.voc.agua","A1","Primeiras palavras","palavra","agua","","água","","","","","","",""
"deck.voc.comida","A1","Primeiras palavras","palavra","comida","","comida","","","","","","",""
"deck.voc.amigo","A1","Primeiras palavras","palavra","amigo","","amigo","","","","","","",""
"deck.voc.trabajo","A1","Primeiras palavras","palavra","trabajo","","trabalho","","","","","","",""
"deck.voc.escuela","A1","Primeiras palavras","palavra","escuela","","escola","","","","","","",""
"deck.voc.hoy","A1","Primeiras palavras","palavra","hoy","","hoje","","","","","","",""
"deck.voc.mañana","A1","Primeiras palavras","palavra","mañana","","amanhã; manhã","","","","","","",""
"deck.voc.ayer","A1","Primeiras palavras","palavra","ayer","","ontem","","","","","","",""
"deck.voc.calle","A1","Primeiras palavras","palavra","calle","","rua","","","","","","",""
"deck.voc.dinero","A1","Primeiras palavras","palavra","dinero","","dinheiro","","","","","","",""
"deck.voc.tiempo","A1","Primeiras palavras","palavra","tiempo","","tempo","","","","","","",""
"deck.voc.niño","A1","Primeiras palavras","palavra","niño","","criança, menino","","","","","","",""
"deck.voc.mujer","A1","Primeiras palavras","palavra","mujer","","mulher","","","","","","",""
"deck.voc.hombre","A1","Primeiras palavras","palavra","hombre","","homem","","","","","","",""
"deck.voc.ciudad","A1","Primeiras palavras","palavra","ciudad","","cidade","","","","","","",""
"deck.voc.libro","A1","Primeiras palavras","palavra","libro","","livro","","","","","","",""
"deck.voc.coche","A1","Primeiras palavras","palavra","coche","","carro","","","","","","",""
"deck.voc.pero","A1","Primeiras palavras","palavra","pero","","mas","","","","","","",""
"deck.voc.también","A1","Primeiras palavras","palavra","también","","também","","","","","","",""
"deck.voc-A2.desayuno","A2","Vocabulário A2","palavra","desayuno","","café da manhã","","","","","","",""
"deck.voc-A2.cena","A2","Vocabulário A2","palavra","cena","","jantar","","","","","","",""
"deck.voc-A2.barrio","A2","Vocabulário A2","palavra","barrio","","bairro","","","","","","",""
"deck.voc-A2.tienda","A2","Vocabulário A2","palavra","tienda","","loja","","","","","","",""
"deck.voc-A2.billete","A2","Vocabulário A2","palavra","billete","","passagem, bilhete","","","","","","",""
"deck.voc-A2.viaje","A2","Vocabulário A2","palavra","viaje","","viagem","","","","","","",""
"deck.voc-A2.vacaciones","A2","Vocabulário A2","palavra","vacaciones","","férias","","","","","","",""
"deck.voc-A2.cocina","A2","Vocabulário A2","palavra","cocina","","cozinha","","","","","","",""
"deck.voc-A2.izquierda","A2","Vocabulário A2","palavra","izquierda","","esquerda","","","","","","",""
"deck.voc-A2.derecha","A2","Vocabulário A2","palavra","derecha","","direita","","","","","","",""
"deck.voc-A2.cerca","A2","Vocabulário A2","palavra","cerca","","perto","","","","","","",""
"deck.voc-A2.lejos","A2","Vocabulário A2","palavra","lejos","","longe","","","","","","",""
"deck.voc-B1.desarrollo","B1","Vocabulário B1","palavra","desarrollo","","desenvolvimento","","","","","","",""
"deck.voc-B1.sueldo","B1","Vocabulário B1","palavra","sueldo","","salário","","","","","","",""
"deck.voc-B1.herramienta","B1","Vocabulário B1","palavra","herramienta","","ferramenta","","","","","","",""
"deck.voc-B1.consejo","B1","Vocabulário B1","palavra","consejo","","conselho","","","","","","",""
"deck.voc-B1.éxito","B1","Vocabulário B1","palavra","éxito","","sucesso","","","","","","",""
"deck.voc-B1.fracaso","B1","Vocabulário B1","palavra","fracaso","","fracasso","","","","","","",""
"deck.voc-B1.ahorrar","B1","Vocabulário B1","palavra","ahorrar","","economizar","","","","","","",""
"deck.voc-B1.lograr","B1","Vocabulário B1","palavra","lograr","","conseguir","","","","","","",""
"deck.voc-B1.quizás","B1","Vocabulário B1","palavra","quizás","","talvez","","","","","","",""
"deck.voc-B1.todavía","B1","Vocabulário B1","palavra","todavía","","ainda","","","","","","",""
"deck.voc-B1.además","B1","Vocabulário B1","palavra","además","","além disso","","","","","","",""
"deck.voc-B1.mientras","B1","Vocabulário B1","palavra","mientras","","enquanto","","","","","","",""
"deck.voc-B2.reto","B2","Vocabulário B2","palavra","reto","","desafio","","","","","","",""
"deck.voc-B2.plazo","B2","Vocabulário B2","palavra","plazo","","prazo","","","","","","",""
"deck.voc-B2.ámbito","B2","Vocabulário B2","palavra","ámbito","","âmbito, área","","","","","","",""
"deck.voc-B2.sostenible","B2","Vocabulário B2","palavra","sostenible","","sustentável","","","","","","",""
"deck.voc-B2.aprovechar","B2","Vocabulário B2","palavra","aprovechar","","aproveitar","","","","","","",""
"deck.voc-B2.destacar","B2","Vocabulário B2","palavra","destacar","","destacar","","","","","","",""
"deck.voc-B2.plantear","B2","Vocabulário B2","palavra","plantear","","propor, levantar uma questão","","","","","","",""
"deck.voc-B2.rechazar","B2","Vocabulário B2","palavra","rechazar","","rejeitar","","","","","","",""
"deck.voc-B2.imprescindible","B2","Vocabulário B2","palavra","imprescindible","","indispensável","","","","","","",""
"deck.voc-B2.no obstante","B2","Vocabulário B2","palavra","no obstante","","não obstante","","","","","","",""
"deck.voc-B2.apenas","B2","Vocabulário B2","palavra","apenas","","mal, quase não","","","","","","",""
"deck.voc-B2.a menudo","B2","Vocabulário B2","palavra","a menudo","","com frequência","","","","","","",""
"deck.voc-C1.matiz","C1","Vocabulário C1","palavra","matiz","","nuance","","","","","","",""
"deck.voc-C1.desempeño","C1","Vocabulário C1","palavra","desempeño","","desempenho","","","","","","",""
"deck.voc-C1.índole","C1","Vocabulário C1","palavra","índole","","natureza, caráter","","","","","","",""
"deck.voc-C1.quehacer","C1","Vocabulário C1","palavra","quehacer","","afazer, tarefa","","","","","","",""
"deck.voc-C1.soslayar","C1","Vocabulário C1","palavra","soslayar","","contornar, evitar","","","","","","",""
"deck.voc-C1.menoscabar","C1","Vocabulário C1","palavra","menoscabar","","prejudicar, diminuir","","","","","","",""
"deck.voc-C1.acuciante","C1","Vocabulário C1","palavra","acuciante","","premente","","","","","","",""
"deck.voc-C1.baladí","C1","Vocabulário C1","palavra","baladí","","trivial","","","","","","",""
"deck.voc-C1.otrora","C1","Vocabulário C1","palavra","otrora","","outrora","","","","","","",""
"deck.voc-C1.a raíz de","C1","Vocabulário C1","palavra","a raíz de","","em consequência de","","","","","","",""
"deck.voc-C1.en aras de","C1","Vocabulário C1","palavra","en aras de","","em prol de","","","","","","",""
"deck.voc-C1.por ende","C1","Vocabulário C1","palavra","por ende","","portanto","","","","","","",""
"alfa.es-son1.j","A1","Alfabeto e pronúncia: Letras que mudam de som","alfabetização","j","como o rr de carro","jamón: presunto","","","","","","",""
"alfa.es-son1.ll","A1","Alfabeto e pronúncia: Letras que mudam de som","alfabetização","ll","lh ou i, conforme a região; na Argentina e no Uruguai, como j ou ch de chá","calle: rua","","","","","","",""
"alfa.es-son1.ñ","A1","Alfabeto e pronúncia: Letras que mudam de som","alfabetização","ñ","nh","niño: criança","","","","","","",""
"alfa.es-son1.h","A1","Alfabeto e pronúncia: Letras que mudam de som","alfabetização","h","mudo","hola: olá","","","","","","",""
"alfa.es-son1.z","A1","Alfabeto e pronúncia: Letras que mudam de som","alfabetização","z","th do inglês na Espanha; s na América","zapato: sapato","","","","","","",""
"alfa.es-son1.v","A1","Alfabeto e pronúncia: Letras que mudam de som","alfabetização","v","soa como b","vaso: copo","","","","","","",""
"alfa.es-son2.ch","A1","Alfabeto e pronúncia: Combinações e vogais","alfabetização","ch","tch","chico: menino","","","","","","",""
"alfa.es-son2.rr","A1","Alfabeto e pronúncia: Combinações e vogais","alfabetização","rr","r vibrante forte","perro: cachorro","","","","","","",""
"alfa.es-son2.ge, gi","A1","Alfabeto e pronúncia: Combinações e vogais","alfabetização","ge, gi","g com o som do j espanhol, o rr de carro","gente: gente","","","","","","",""
"alfa.es-son2.gue, gui","A1","Alfabeto e pronúncia: Combinações e vogais","alfabetização","gue, gui","g duro, com u mudo","guitarra: violão","","","","","","",""
"alfa.es-son2.qu","A1","Alfabeto e pronúncia: Combinações e vogais","alfabetização","qu","k, com u mudo","queso: queijo","","","","","","",""
"alfa.es-son2.e, o","A1","Alfabeto e pronúncia: Combinações e vogais","alfabetização","e, o","sempre fechados, nunca como em pé e pó","café: café","","","","","","",""
"cult.es-c1","","Língua e sociedade","nota cultural","","","O espanhol no mundo: É língua oficial em cerca de vinte países e uma das mais faladas do mundo como língua materna. A Real Academia Española, fundada em 1713, trabalha com as academias dos demais países para manter uma norma comum. Chama-se também castellano, nome preferido em parte da Espanha e da América do Sul.","","","","","","",""
"cult.es-c2","","Língua e sociedade","nota cultural","","","Tú, usted e vos: tú é o tratamento informal e usted o formal. Na América, o plural é sempre ustedes; vosotros só se usa na Espanha. Na Argentina e no Uruguai, o informal é vos, com formas próprias: vos tenés, vos sos.","","","","","","",""
"cult.es-c3","","Regiões","nota cultural","","","As línguas da Espanha e os sotaques da América: Na Espanha, o castelhano convive com o catalão, o galego e o basco, que são oficiais nas suas regiões. Na maior parte da Espanha, z e c (antes de e, i) soam como o th inglês; na América e nas Canárias, soam como s. No Caribe e no sul da Espanha, o s final costuma ser aspirado.","","","","","","",""
"cult.es-c4","","Folclore","nota cultural","","","Día de Muertos e La Llorona: No México, nos dias 1 e 2 de novembro, as famílias montam altares com flores, velas e comida para receber os mortos; a festa une tradições indígenas e católicas. La Llorona é a lenda, conhecida em toda a América hispânica, da mulher que chora pelos filhos à beira dos rios.","","","","","","",""
"cult.es-c5","","Religião","nota cultural","","","Semana Santa, Guadalupe e o Caminho de Santiago: O catolicismo marca o calendário: as procissões da Semana Santa em Sevilha, a devoção à Virgem de Guadalupe no México, celebrada em 12 de dezembro, e o Caminho de Santiago, rota de peregrinação medieval até Santiago de Compostela.","","","","","","",""
"cult.es-c6","","História","nota cultural","","","De 711 a 1492 e depois: Em 711, muçulmanos vindos do norte da África ocuparam a maior parte da Península Ibérica; o árabe deixou centenas de palavras, como almohada e ojalá. Em 1492, caiu Granada, Colombo chegou à América e Antonio de Nebrija publicou a primeira gramática do castelhano. As colônias americanas tornaram-se independentes, na sua maioria, entre 1810 e 1825.","","","","","","",""
```
