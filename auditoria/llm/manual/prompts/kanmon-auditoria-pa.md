# Auditoria do conteúdo de punjabi (escrita gurmukhi) do Kanmon

Você vai auditar o material de uma ferramenta de ensino de punjabi (escrita gurmukhi) para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 172 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 172.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"pa1.q0","A1","Cumprimentos e ਹੋਣਾ","completar","ਹਾਂ","","Eu sou estudante: ਮੈਂ ਵਿਦਿਆਰਥੀ （　）।","erradas: ਹੈ | ਹੋ | ਹਨ","","","","","",""
"pa1.q1","A1","Cumprimentos e ਹੋਣਾ","completar","ਹੈ","","Ele é professor: ਉਹ ਅਧਿਆਪਕ （　）।","erradas: ਹਾਂ | ਹੋ | ਹੈਂ","","","","","",""
"pa1.q2","A1","Cumprimentos e ਹੋਣਾ","completar","ਹੋ","","O senhor é médico: ਤੁਸੀਂ ਡਾਕਟਰ （　）।","erradas: ਹੈ | ਹਾਂ | ਹਨ","","","","","",""
"pa1.q3","A1","Cumprimentos e ਹੋਣਾ","completar","ਮੇਰਾ","","Meu nome é Ana: （　） ਨਾਮ ਅਨਾ ਹੈ।","erradas: ਮੈਂ | ਮੈਨੂੰ | ਮੇਰੀ","","","","","",""
"pa1.q4","A1","Cumprimentos e ਹੋਣਾ","completar","ਤੁਸੀਂ","","Tratamento respeitoso:","erradas: ਤੂੰ | ਉਹ | ਅਸੀਂ","","","","","",""
"pa1.q5","A1","Cumprimentos e ਹੋਣਾ","completar","ਹਨ","","Eles são: ਉਹ （　）।","erradas: ਹੈ | ਹੋ | ਹਾਂ","","","","","",""
"pa1.q6","A1","Cumprimentos e ਹੋਣਾ","montar a frase","ਮੈਂ ਵਿਦਿਆਰਥੀ ਹਾਂ","","Sou estudante.","há outra ordem aceitável?","","","","","",""
"pa1.q7","A1","Cumprimentos e ਹੋਣਾ","montar a frase","ਮੇਰਾ ਨਾਮ ਅਨਾ ਹੈ","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"pa1.g0.ex0","A1","Cumprimentos e ਹੋਣਾ","exemplo","ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?","Sat sri akal! Tuhada ki hal hai?","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"pa1.g0.ex1","A1","Cumprimentos e ਹੋਣਾ","exemplo","ਮੇਰਾ ਨਾਮ ਅਨਾ ਹੈ।","Mera nam Ana hai.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"pa1.g0","A1","Cumprimentos e ਹੋਣਾ","explicação","Cumprimentos e apresentação","","ਸਤ ਸ੍ਰੀ ਅਕਾਲ é o cumprimento dos siques e vale para chegar e para sair.","","","","","","",""
"pa1.g1.ex0","A1","Cumprimentos e ਹੋਣਾ","exemplo","ਮੈਂ ਵਿਦਿਆਰਥੀ ਹਾਂ।","Main vidiarthi han.","Sou estudante.","Verbo ਹੋਣਾ e a ordem da frase","","","","","",""
"pa1.g1.ex1","A1","Cumprimentos e ਹੋਣਾ","exemplo","ਉਹ ਅਧਿਆਪਕ ਹੈ।","Uh adhiapak hai.","Ele é professor.","Verbo ਹੋਣਾ e a ordem da frase","","","","","",""
"pa1.g1","A1","Cumprimentos e ਹੋਣਾ","explicação","Verbo ਹੋਣਾ e a ordem da frase","","ਮੈਂ ਹਾਂ, ਤੂੰ ਹੈਂ, ਉਹ ਹੈ, ਅਸੀਂ ਹਾਂ, ਤੁਸੀਂ ਹੋ, ਉਹ ਹਨ. O verbo fica no fim.","","","","","","",""
"pa1.g2.ex0","A1","Cumprimentos e ਹੋਣਾ","exemplo","ਤੁਸੀਂ ਡਾਕਟਰ ਹੋ।","Tusin daktar ho.","O senhor é médico.","Respeito","","","","","",""
"pa1.g2","A1","Cumprimentos e ਹੋਣਾ","explicação","Respeito","","ਤੂੰ é íntimo; ਤੁਸੀਂ é respeitoso e também plural.","","","","","","",""
"pa2.q0","A1","Gênero, plural e posposições","completar","ਮੁੰਡੇ","","Meninos:","erradas: ਮੁੰਡਾ | ਕੁੜੀ | ਕੁੜੀਆਂ","","","","","",""
"pa2.q1","A1","Gênero, plural e posposições","completar","ਕੁੜੀਆਂ","","Meninas:","erradas: ਕੁੜੀ | ਮੁੰਡੇ | ਮੁੰਡਾ","","","","","",""
"pa2.q2","A1","Gênero, plural e posposições","completar","ਚੰਗੀ","","Menina boa: （　） ਕੁੜੀ","erradas: ਚੰਗਾ | ਚੰਗੇ | ਚੰਗੀਆਂ","","","","","",""
"pa2.q3","A1","Gênero, plural e posposições","completar","ਵਿੱਚ","","Na cidade: ਸ਼ਹਿਰ （　）","erradas: ਤੋਂ | ਨੂੰ | ਦਾ","","","","","",""
"pa2.q4","A1","Gênero, plural e posposições","completar","ਉੱਤੇ","","Sobre a mesa: ਮੇਜ਼ （　）","erradas: ਤੋਂ | ਨੂੰ | ਦਾ","","","","","",""
"pa2.q5","A1","Gênero, plural e posposições","completar","ਦਾ","","A casa de Ram: ਰਾਮ （　） ਘਰ","erradas: ਦੀ | ਦੇ | ਨੂੰ","","","","","",""
"pa2.q6","A1","Gênero, plural e posposições","completar","ਦੀ","","A irmã de Ram: ਰਾਮ （　） ਭੈਣ","erradas: ਦਾ | ਦੇ | ਨੂੰ","","","","","",""
"pa2.q7","A1","Gênero, plural e posposições","montar a frase","ਕਿਤਾਬ ਮੇਜ਼ ਉੱਤੇ ਹੈ","","O livro está sobre a mesa.","há outra ordem aceitável?","","","","","",""
"pa2.q8","A1","Gênero, plural e posposições","montar a frase","ਇਹ ਰਾਮ ਦਾ ਘਰ ਹੈ","","Esta é a casa de Ram.","há outra ordem aceitável?","","","","","",""
"pa2.g0.ex0","A1","Gênero, plural e posposições","exemplo","ਚੰਗਾ ਮੁੰਡਾ, ਚੰਗੀ ਕੁੜੀ","changa munda, changi kuri","menino bom, menina boa","Gênero e plural","","","","","",""
"pa2.g0","A1","Gênero, plural e posposições","explicação","Gênero e plural","","Masculino em ਾ faz plural em ੇ: ਮੁੰਡਾ, ਮੁੰਡੇ. Feminino em ੀ faz plural em ੀਆਂ: ਕੁੜੀ, ਕੁੜੀਆਂ. O adjetivo concorda.","","","","","","",""
"pa2.g1.ex0","A1","Gênero, plural e posposições","exemplo","ਕਿਤਾਬ ਮੇਜ਼ ਉੱਤੇ ਹੈ।","Kitab mez utte hai.","O livro está sobre a mesa.","Posposições","","","","","",""
"pa2.g1","A1","Gênero, plural e posposições","explicação","Posposições","","Vêm depois do substantivo: ਵਿੱਚ (em), ਉੱਤੇ (sobre), ਤੋਂ (de), ਨੂੰ (a, para).","","","","","","",""
"pa2.g2.ex0","A1","Gênero, plural e posposições","exemplo","ਰਾਮ ਦਾ ਘਰ","Ram da ghar","a casa de Ram","Posse com ਦਾ, ਦੀ, ਦੇ","","","","","",""
"pa2.g2.ex1","A1","Gênero, plural e posposições","exemplo","ਰਾਮ ਦੀ ਭੈਣ","Ram di bhain","a irmã de Ram","Posse com ਦਾ, ਦੀ, ਦੇ","","","","","",""
"pa2.g2","A1","Gênero, plural e posposições","explicação","Posse com ਦਾ, ਦੀ, ਦੇ","","Concorda com a coisa possuída.","","","","","","",""
"pa3.q0","A1","Presente habitual e perguntas","completar","ਬੋਲਦਾ","","Falo punjabi (homem): ਮੈਂ ਪੰਜਾਬੀ （　） ਹਾਂ।","erradas: ਬੋਲਦੀ | ਬੋਲਦੇ | ਬੋਲਣਾ","","","","","",""
"pa3.q1","A1","Presente habitual e perguntas","completar","ਬੋਲਦੀ","","Falo punjabi (mulher): ਮੈਂ ਪੰਜਾਬੀ （　） ਹਾਂ।","erradas: ਬੋਲਦਾ | ਬੋਲਦੇ | ਬੋਲੋ","","","","","",""
"pa3.q2","A1","Presente habitual e perguntas","completar","ਕਿੱਥੇ","","Onde o senhor mora? ਤੁਸੀਂ （　） ਰਹਿੰਦੇ ਹੋ?","erradas: ਕਦੋਂ | ਕੌਣ | ਕਿਉਂ","","","","","",""
"pa3.q3","A1","Presente habitual e perguntas","completar","ਨਹੀਂ","","Não entendo: ਮੈਂ （　） ਸਮਝਦਾ।","erradas: ਨਾ | ਕੀ | ਵੀ","","","","","",""
"pa3.q4","A1","Presente habitual e perguntas","completar","ਮੈਨੂੰ","","Gosto de chá: （　） ਚਾਹ ਪਸੰਦ ਹੈ।","erradas: ਮੈਂ | ਮੇਰਾ | ਮੇਰੀ","","","","","",""
"pa3.q5","A1","Presente habitual e perguntas","completar","ਕੌਣ","","Quem?","erradas: ਕਿੱਥੇ | ਕਦੋਂ | ਕਿਉਂ","","","","","",""
"pa3.q6","A1","Presente habitual e perguntas","montar a frase","ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਦਾ ਹਾਂ","","Falo punjabi.","há outra ordem aceitável?","","","","","",""
"pa3.q7","A1","Presente habitual e perguntas","montar a frase","ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ","","Onde o senhor mora?","há outra ordem aceitável?","","","","","",""
"pa3.g0.ex0","A1","Presente habitual e perguntas","exemplo","ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਦਾ ਹਾਂ।","Main Panjabi bolda han.","Falo punjabi (homem).","Presente habitual","","","","","",""
"pa3.g0.ex1","A1","Presente habitual e perguntas","exemplo","ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਦੀ ਹਾਂ।","Main Panjabi boldi han.","Falo punjabi (mulher).","Presente habitual","","","","","",""
"pa3.g0","A1","Presente habitual e perguntas","explicação","Presente habitual","","Radical + ਦਾ (homem), ਦੀ (mulher) ou ਦੇ (plural e respeito), mais o presente de ਹੋਣਾ (ਹਾਂ, ਹੈ, ਹੋ, ਹਨ); verbos cujo radical termina em vogal levam ਂ antes de ਦ: ਜਾਣਾ → ਜਾਂਦਾ, ਆਉਣਾ → ਆਉਂਦਾ. Exceções frequentes: ਹੋਣਾ → ਹੁੰਦਾ, ਦੇਣਾ → ਦਿੰਦਾ.","","","","","","",""
"pa3.g1.ex0","A1","Presente habitual e perguntas","exemplo","ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?","Tusin kitthe rahinde ho?","Onde o senhor mora?","Perguntas e negação","","","","","",""
"pa3.g1.ex1","A1","Presente habitual e perguntas","exemplo","ਮੈਂ ਨਹੀਂ ਸਮਝਦਾ।","Main nahin samajhda.","Não entendo.","Perguntas e negação","","","","","",""
"pa3.g1","A1","Presente habitual e perguntas","explicação","Perguntas e negação","","ਕੀ no início faz pergunta de sim ou não. ਕੌਣ (quem), ਕਿੱਥੇ (onde), ਕਦੋਂ (quando), ਕਿਉਂ (por quê). ਨਹੀਂ vem antes do verbo, e o auxiliar costuma cair: ਮੈਂ ਨਹੀਂ ਸਮਝਦਾ.","","","","","","",""
"pa3.g2.ex0","A1","Presente habitual e perguntas","exemplo","ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ।","Mainu chah pasand hai.","Gosto de chá.","Gostar","","","","","",""
"pa3.g2","A1","Presente habitual e perguntas","explicação","Gostar","","Quem gosta vai na forma com ਨੂੰ: ਮੈਨੂੰ (eu), ਤੈਨੂੰ (tu), ਉਸਨੂੰ (ele, ela).","","","","","","",""
"pa4.q0","A2","A2: agora, passado e futuro","completar","ਰਿਹਾ","","Estou lendo (homem): ਮੈਂ ਪੜ੍ਹ （　） ਹਾਂ।","erradas: ਰਹੀ | ਰਹੇ | ਰਹਿੰਦਾ","","","","","",""
"pa4.q1","A2","A2: agora, passado e futuro","completar","ਪੜ੍ਹੀ","","Li o livro: ਮੈਂ ਕਿਤਾਬ （　）।","erradas: ਪੜ੍ਹਿਆ | ਪੜ੍ਹਦਾ | ਪੜ੍ਹਾਂਗਾ","","","","","",""
"pa4.q2","A2","A2: agora, passado e futuro","completar","ਗਿਆ","","Fui (homem): ਮੈਂ （　）।","erradas: ਗਈ | ਗਏ | ਜਾਂਦਾ","","","","","",""
"pa4.q3","A2","A2: agora, passado e futuro","completar","ਗਈ","","Fui (mulher): ਮੈਂ （　）।","erradas: ਗਿਆ | ਗਏ | ਜਾਂਦੀ","","","","","",""
"pa4.q4","A2","A2: agora, passado e futuro","completar","ਜਾਵਾਂਗਾ","","Irei (homem): ਮੈਂ （　）।","erradas: ਜਾਵਾਂਗੀ | ਜਾਵੇਗਾ | ਜਾਣਗੇ","","","","","",""
"pa4.q5","A2","A2: agora, passado e futuro","completar","ਜਾਵੇਗੀ","","Ela irá: ਉਹ （　）।","erradas: ਜਾਵੇਗਾ | ਜਾਵਾਂਗੀ | ਜਾਣਗੇ","","","","","",""
"pa4.q6","A2","A2: agora, passado e futuro","montar a frase","ਮੈਂ ਕਿਤਾਬ ਪੜ੍ਹੀ","","Li o livro.","há outra ordem aceitável?","","","","","",""
"pa4.q7","A2","A2: agora, passado e futuro","montar a frase","ਮੈਂ ਕੱਲ੍ਹ ਜਾਵਾਂਗਾ","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: ਕੱਲ੍ਹ ਮੈਂ ਜਾਵਾਂਗਾ","","","","","",""
"pa4.g0.ex0","A2","A2: agora, passado e futuro","exemplo","ਮੈਂ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।","Main parh riha han.","Estou lendo (homem).","Ação em curso","","","","","",""
"pa4.g0","A2","A2: agora, passado e futuro","explicação","Ação em curso","","Radical + ਰਿਹਾ, ਰਹੀ ou ਰਹੇ, mais ਹੋਣਾ.","","","","","","",""
"pa4.g1.ex0","A2","A2: agora, passado e futuro","exemplo","ਮੈਂ ਕਿਤਾਬ ਪੜ੍ਹੀ।","Main kitab parhi.","Li o livro.","Passado","","","","","",""
"pa4.g1.ex1","A2","A2: agora, passado e futuro","exemplo","ਮੈਂ ਗਿਆ। ਮੈਂ ਗਈ।","Main gia. Main gai.","Fui (homem). Fui (mulher).","Passado","","","","","",""
"pa4.g1","A2","A2: agora, passado e futuro","explicação","Passado","","Com verbo transitivo, o verbo concorda com o objeto: ਕਿਤਾਬ é feminino, daí ਪੜ੍ਹੀ. Com intransitivo, concorda com o sujeito. Na terceira pessoa, o sujeito do transitivo leva ਨੇ: ਉਸ ਨੇ ਕਿਤਾਬ ਪੜ੍ਹੀ (ele leu o livro); com ਮੈਂ, não.","","","","","","",""
"pa4.g2.ex0","A2","A2: agora, passado e futuro","exemplo","ਮੈਂ ਕੱਲ੍ਹ ਜਾਵਾਂਗਾ।","Main kallh javanga.","Irei amanhã.","Futuro","","","","","",""
"pa4.g2","A2","A2: agora, passado e futuro","explicação","Futuro","","ਮੈਂ ਜਾਵਾਂਗਾ (homem), ਜਾਵਾਂਗੀ (mulher); ਉਹ ਜਾਵੇਗਾ, ਜਾਵੇਗੀ.","","","","","","",""
"pa5.q0","B1","B1: poder, dever e condição","completar","ਸਕਦਾ","","Posso vir (homem): ਮੈਂ ਆ （　） ਹਾਂ।","erradas: ਸਕਦੀ | ਸਕਦੇ | ਸਕਣਾ","","","","","",""
"pa5.q1","B1","B1: poder, dever e condição","completar","ਚਾਹੀਦਾ","","Eu deveria ir: ਮੈਨੂੰ ਜਾਣਾ （　） ਹੈ।","erradas: ਸਕਦਾ | ਰਿਹਾ | ਪਸੰਦ","","","","","",""
"pa5.q2","B1","B1: poder, dever e condição","completar","ਪਵੇਗਾ","","Terei de ir: ਮੈਨੂੰ ਜਾਣਾ （　）।","erradas: ਸਕਦਾ | ਚਾਹੁੰਦਾ | ਰਿਹਾ","","","","","",""
"pa5.q3","B1","B1: poder, dever e condição","completar","ਜੇ","","Se chover, não irei: （　） ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਜਾਵਾਂਗਾ।","erradas: ਕਿਉਂਕਿ | ਪਰ | ਅਤੇ","","","","","",""
"pa5.q4","B1","B1: poder, dever e condição","completar","ਪਰ","","Mas:","erradas: ਕਿਉਂਕਿ | ਜੇ | ਅਤੇ","","","","","",""
"pa5.q5","B1","B1: poder, dever e condição","completar","ਕਿਉਂਕਿ","","Porque:","erradas: ਪਰ | ਜੇ | ਤਾਂ","","","","","",""
"pa5.q6","B1","B1: poder, dever e condição","montar a frase","ਮੈਨੂੰ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ","","Eu deveria ir.","há outra ordem aceitável?","","","","","",""
"pa5.q7","B1","B1: poder, dever e condição","montar a frase","ਮੈਂ ਆ ਸਕਦਾ ਹਾਂ","","Posso vir.","há outra ordem aceitável?","","","","","",""
"pa5.g0.ex0","B1","B1: poder, dever e condição","exemplo","ਮੈਂ ਆ ਸਕਦਾ ਹਾਂ।","Main a sakda han.","Posso vir.","Poder","","","","","",""
"pa5.g0","B1","B1: poder, dever e condição","explicação","Poder","","Radical + ਸਕਦਾ (homem), ਸਕਦੀ (mulher) ou ਸਕਦੇ (plural e respeito), mais ਹੋਣਾ.","","","","","","",""
"pa5.g1.ex0","B1","B1: poder, dever e condição","exemplo","ਮੈਨੂੰ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।","Mainu jana chahida hai.","Eu deveria ir.","Dever e precisar","","","","","",""
"pa5.g1.ex1","B1","B1: poder, dever e condição","exemplo","ਮੈਨੂੰ ਜਾਣਾ ਪਵੇਗਾ।","Mainu jana pavega.","Terei de ir.","Dever e precisar","","","","","",""
"pa5.g1","B1","B1: poder, dever e condição","explicação","Dever e precisar","","ਚਾਹੀਦਾ: deveria, precisar de. ਪੈਣਾ: ser obrigado a.","","","","","","",""
"pa5.g2.ex0","B1","B1: poder, dever e condição","exemplo","ਜੇ ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਜਾਵਾਂਗਾ।","Je minh pia, tan main nahin javanga.","Se chover, não irei.","Condição e conectores","","","","","",""
"pa5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","ਜੇ (se) … ਤਾਂ (então). ਪਰ (mas), ਕਿਉਂਕਿ (porque).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੇਰਾ ਨਾਮ ਅਨਾ ਹੈ। ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?","Sat sri akal! Mera nam Ana hai. Tuhada nam ki hai?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","ਮੇਰਾ ਨਾਮ ਪੇਦਰੋ ਹੈ।","Mera nam Pedro hai.","Meu nome é Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","ਤੁਸੀਂ ਕਿੱਥੋਂ ਹੋ?","Tusin kitthon ho?","De onde o senhor é?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","ਮੈਂ ਬ੍ਰਾਜ਼ੀਲ ਤੋਂ ਹਾਂ। ਅਤੇ ਤੁਸੀਂ?","Main Brazil ton han. Ate tusin?","Sou do Brasil. E a senhora?","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਤੋਂ ਹਾਂ। ਕੀ ਤੁਸੀਂ ਪੰਜਾਬੀ ਬੋਲਦੇ ਹੋ?","Main Amritsar ton han. Ki tusin Panjabi bolde ho?","Sou de Amritsar. O senhor fala punjabi?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","ਹਾਂ ਜੀ, ਥੋੜ੍ਹੀ ਥੋੜ੍ਹੀ।","Han ji, thoṛhi thoṛhi.","Sim, um pouco.","fala B","","","","","",""
"deck.gur.ਅ","A1","Gurmukhi","sinal","ਅ","a","vogal","","","","","","",""
"deck.gur.ਆ","A1","Gurmukhi","sinal","ਆ","aa","vogal","","","","","","",""
"deck.gur.ਇ","A1","Gurmukhi","sinal","ਇ","i","vogal","","","","","","",""
"deck.gur.ਈ","A1","Gurmukhi","sinal","ਈ","ii","vogal","","","","","","",""
"deck.gur.ਉ","A1","Gurmukhi","sinal","ਉ","u","vogal","","","","","","",""
"deck.gur.ਊ","A1","Gurmukhi","sinal","ਊ","uu","vogal","","","","","","",""
"deck.gur.ਏ","A1","Gurmukhi","sinal","ਏ","e","vogal","","","","","","",""
"deck.gur.ਓ","A1","Gurmukhi","sinal","ਓ","o","vogal","","","","","","",""
"deck.gur.ਸ","A1","Gurmukhi","sinal","ਸ","sa","consoante","","","","","","",""
"deck.gur.ਹ","A1","Gurmukhi","sinal","ਹ","ha","consoante","","","","","","",""
"deck.gur.ਕ","A1","Gurmukhi","sinal","ਕ","ka","consoante","","","","","","",""
"deck.gur.ਖ","A1","Gurmukhi","sinal","ਖ","kha","aspirada","","","","","","",""
"deck.gur.ਗ","A1","Gurmukhi","sinal","ਗ","ga","consoante","","","","","","",""
"deck.gur.ਘ","A1","Gurmukhi","sinal","ਘ","gha","consoante de tom","","","","","","",""
"deck.gur.ਚ","A1","Gurmukhi","sinal","ਚ","cha","consoante","","","","","","",""
"deck.gur.ਛ","A1","Gurmukhi","sinal","ਛ","chha","aspirada","","","","","","",""
"deck.gur.ਜ","A1","Gurmukhi","sinal","ਜ","ja","consoante","","","","","","",""
"deck.gur.ਝ","A1","Gurmukhi","sinal","ਝ","jha","consoante de tom","","","","","","",""
"deck.gur.ਟ","A1","Gurmukhi","sinal","ਟ","ṭa","consoante retroflexa","","","","","","",""
"deck.gur.ਡ","A1","Gurmukhi","sinal","ਡ","ḍa","consoante retroflexa","","","","","","",""
"deck.gur.ਤ","A1","Gurmukhi","sinal","ਤ","ta","consoante","","","","","","",""
"deck.gur.ਥ","A1","Gurmukhi","sinal","ਥ","tha","aspirada","","","","","","",""
"deck.gur.ਦ","A1","Gurmukhi","sinal","ਦ","da","consoante","","","","","","",""
"deck.gur.ਧ","A1","Gurmukhi","sinal","ਧ","dha","consoante de tom","","","","","","",""
"deck.gur.ਨ","A1","Gurmukhi","sinal","ਨ","na","consoante","","","","","","",""
"deck.gur.ਪ","A1","Gurmukhi","sinal","ਪ","pa","consoante","","","","","","",""
"deck.gur.ਫ","A1","Gurmukhi","sinal","ਫ","pha","aspirada","","","","","","",""
"deck.gur.ਬ","A1","Gurmukhi","sinal","ਬ","ba","consoante","","","","","","",""
"deck.gur.ਭ","A1","Gurmukhi","sinal","ਭ","bha","consoante de tom","","","","","","",""
"deck.gur.ਮ","A1","Gurmukhi","sinal","ਮ","ma","consoante","","","","","","",""
"deck.gur.ਯ","A1","Gurmukhi","sinal","ਯ","ya","consoante","","","","","","",""
"deck.gur.ਰ","A1","Gurmukhi","sinal","ਰ","ra","consoante","","","","","","",""
"deck.gur.ਲ","A1","Gurmukhi","sinal","ਲ","la","consoante","","","","","","",""
"deck.gur.ਵ","A1","Gurmukhi","sinal","ਵ","va","consoante","","","","","","",""
"deck.gur.ੜ","A1","Gurmukhi","sinal","ੜ","ṛa","consoante retroflexa: r com a língua para trás","","","","","","",""
"deck.voc.ਸਤ ਸ੍ਰੀ ਅਕਾਲ","A1","Primeiras palavras","palavra","ਸਤ ਸ੍ਰੀ ਅਕਾਲ","sat sri akal","olá","","","","","","",""
"deck.voc.ਧੰਨਵਾਦ","A1","Primeiras palavras","palavra","ਧੰਨਵਾਦ","dhannvad","obrigado","","","","","","",""
"deck.voc.ਹਾਂ","A1","Primeiras palavras","palavra","ਹਾਂ","han","sim","","","","","","",""
"deck.voc.ਨਹੀਂ","A1","Primeiras palavras","palavra","ਨਹੀਂ","nahin","não","","","","","","",""
"deck.voc.ਘਰ","A1","Primeiras palavras","palavra","ਘਰ","ghar","casa","","","","","","",""
"deck.voc.ਪਾਣੀ","A1","Primeiras palavras","palavra","ਪਾਣੀ","pani","água","","","","","","",""
"deck.voc.ਰੋਟੀ","A1","Primeiras palavras","palavra","ਰੋਟੀ","roti","pão","","","","","","",""
"deck.voc.ਦੋਸਤ","A1","Primeiras palavras","palavra","ਦੋਸਤ","dost","amigo","","","","","","",""
"deck.voc.ਕੰਮ","A1","Primeiras palavras","palavra","ਕੰਮ","kamm","trabalho","","","","","","",""
"deck.voc.ਸਕੂਲ","A1","Primeiras palavras","palavra","ਸਕੂਲ","sakul","escola","","","","","","",""
"deck.voc.ਅੱਜ","A1","Primeiras palavras","palavra","ਅੱਜ","ajj","hoje","","","","","","",""
"deck.voc.ਕੱਲ੍ਹ","A1","Primeiras palavras","palavra","ਕੱਲ੍ਹ","kallh","amanhã; ontem","","","","","","",""
"deck.voc.ਸੜਕ","A1","Primeiras palavras","palavra","ਸੜਕ","sarak","rua","","","","","","",""
"deck.voc.ਪੈਸਾ","A1","Primeiras palavras","palavra","ਪੈਸਾ","paisa","dinheiro","","","","","","",""
"deck.voc.ਸਮਾਂ","A1","Primeiras palavras","palavra","ਸਮਾਂ","saman","tempo","","","","","","",""
"deck.voc.ਬੱਚਾ","A1","Primeiras palavras","palavra","ਬੱਚਾ","bachcha","criança","","","","","","",""
"deck.voc.ਔਰਤ","A1","Primeiras palavras","palavra","ਔਰਤ","aurat","mulher","","","","","","",""
"deck.voc.ਆਦਮੀ","A1","Primeiras palavras","palavra","ਆਦਮੀ","admi","homem","","","","","","",""
"deck.voc.ਸ਼ਹਿਰ","A1","Primeiras palavras","palavra","ਸ਼ਹਿਰ","shahir","cidade","","","","","","",""
"deck.voc.ਕਿਤਾਬ","A1","Primeiras palavras","palavra","ਕਿਤਾਬ","kitab","livro","","","","","","",""
"deck.voc.ਗੱਡੀ","A1","Primeiras palavras","palavra","ਗੱਡੀ","gaddi","carro","","","","","","",""
"deck.voc.ਪਰ","A1","Primeiras palavras","palavra","ਪਰ","par","mas","","","","","","",""
"deck.voc.ਵੀ","A1","Primeiras palavras","palavra","ਵੀ","vi","também","","","","","","",""
"deck.voc.ਬਹੁਤ","A1","Primeiras palavras","palavra","ਬਹੁਤ","bahut","muito","","","","","","",""
"deck.voc-A2.ਨਾਸ਼ਤਾ","A2","Vocabulário A2","palavra","ਨਾਸ਼ਤਾ","nashta","café da manhã","","","","","","",""
"deck.voc-A2.ਖਾਣਾ","A2","Vocabulário A2","palavra","ਖਾਣਾ","khana","comida, refeição","","","","","","",""
"deck.voc-A2.ਦੁਕਾਨ","A2","Vocabulário A2","palavra","ਦੁਕਾਨ","dukan","loja","","","","","","",""
"deck.voc-A2.ਟਿਕਟ","A2","Vocabulário A2","palavra","ਟਿਕਟ","tikat","passagem","","","","","","",""
"deck.voc-A2.ਸਫ਼ਰ","A2","Vocabulário A2","palavra","ਸਫ਼ਰ","safar","viagem","","","","","","",""
"deck.voc-A2.ਛੁੱਟੀ","A2","Vocabulário A2","palavra","ਛੁੱਟੀ","chhutti","folga, férias","","","","","","",""
"deck.voc-A2.ਰਸੋਈ","A2","Vocabulário A2","palavra","ਰਸੋਈ","rasoi","cozinha","","","","","","",""
"deck.voc-A2.ਬਾਜ਼ਾਰ","A2","Vocabulário A2","palavra","ਬਾਜ਼ਾਰ","bazar","mercado","","","","","","",""
"deck.voc-A2.ਖੱਬੇ","A2","Vocabulário A2","palavra","ਖੱਬੇ","khabbe","à esquerda","","","","","","",""
"deck.voc-A2.ਸੱਜੇ","A2","Vocabulário A2","palavra","ਸੱਜੇ","sajje","à direita","","","","","","",""
"deck.voc-A2.ਨੇੜੇ","A2","Vocabulário A2","palavra","ਨੇੜੇ","nere","perto","","","","","","",""
"deck.voc-A2.ਦੂਰ","A2","Vocabulário A2","palavra","ਦੂਰ","dur","longe","","","","","","",""
"deck.voc-B1.ਵਿਕਾਸ","B1","Vocabulário B1","palavra","ਵਿਕਾਸ","vikas","desenvolvimento","","","","","","",""
"deck.voc-B1.ਕੰਪਨੀ","B1","Vocabulário B1","palavra","ਕੰਪਨੀ","kampani","empresa","","","","","","",""
"deck.voc-B1.ਤਨਖ਼ਾਹ","B1","Vocabulário B1","palavra","ਤਨਖ਼ਾਹ","tankhah","salário","","","","","","",""
"deck.voc-B1.ਸਲਾਹ","B1","Vocabulário B1","palavra","ਸਲਾਹ","salah","conselho","","","","","","",""
"deck.voc-B1.ਸਫਲਤਾ","B1","Vocabulário B1","palavra","ਸਫਲਤਾ","saphalta","sucesso","","","","","","",""
"deck.voc-B1.ਅਸਫਲਤਾ","B1","Vocabulário B1","palavra","ਅਸਫਲਤਾ","asaphalta","fracasso","","","","","","",""
"deck.voc-B1.ਕੋਸ਼ਿਸ਼","B1","Vocabulário B1","palavra","ਕੋਸ਼ਿਸ਼","koshish","tentativa, esforço","","","","","","",""
"deck.voc-B1.ਸ਼ਾਇਦ","B1","Vocabulário B1","palavra","ਸ਼ਾਇਦ","shayad","talvez","","","","","","",""
"deck.voc-B1.ਅਜੇ","B1","Vocabulário B1","palavra","ਅਜੇ","aje","ainda","","","","","","",""
"deck.voc-B1.ਮਾਹੌਲ","B1","Vocabulário B1","palavra","ਮਾਹੌਲ","mahaul","ambiente","","","","","","",""
"deck.voc-B1.ਜ਼ਰੂਰੀ","B1","Vocabulário B1","palavra","ਜ਼ਰੂਰੀ","zaruri","necessário","","","","","","",""
"deck.voc-B1.ਔਖਾ","B1","Vocabulário B1","palavra","ਔਖਾ","aukha","difícil","","","","","","",""
"cult.pa-c1","","Língua e sociedade","nota cultural","","","Uma língua, duas escritas: Na Índia, o punjabi se escreve em gurmukhi; no Paquistão, onde vive a maioria dos falantes, em shahmukhi, de base árabe e persa. É uma das poucas línguas indo-europeias com tons: a mesma sequência de sons muda de sentido conforme a melodia da sílaba.","","","","","","",""
"cult.pa-c2","","Regiões","nota cultural","","","O Punjab dividido: Punjab quer dizer cinco rios. Em 1947, a região foi dividida entre a Índia e o Paquistão: Lahore ficou de um lado, Amritsar do outro. O falar majhi, dessa área central, é a base do padrão. Há grandes comunidades no Reino Unido e no Canadá.","","","","","","",""
"cult.pa-c3","","Folclore","nota cultural","","","Bhangra, giddha e Heer Ranjha: O bhangra, dos homens, e a giddha, das mulheres, nasceram como danças de colheita. O Vaisakhi, em abril, marca a colheita e o Ano-Novo. A história de amor de Heer e Ranjha, versificada por Waris Shah no século XVIII, é o poema mais conhecido da língua.","","","","","","",""
"cult.pa-c4","","Religião","nota cultural","","","O siquismo: O siquismo foi fundado por Guru Nanak, nascido em 1469. O nome gurmukhi quer dizer da boca do guru, e é nessa escrita que está o livro sagrado, o Guru Granth Sahib. No Templo Dourado, em Amritsar, a cozinha comunitária serve refeições gratuitas a qualquer visitante.","","","","","","",""
"cult.pa-c5","","História","nota cultural","","","De Ranjit Singh à Partição: O marajá Ranjit Singh unificou o Punjab em 1799 e governou até 1839; dez anos depois, os britânicos anexaram o reino. A Partição de 1947 deslocou milhões de pessoas nos dois sentidos da nova fronteira.","","","","","","",""
```
