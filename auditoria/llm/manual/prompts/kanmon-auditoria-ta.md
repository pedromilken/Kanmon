# Auditoria do conteúdo de tâmil do Kanmon

Você vai auditar o material de uma ferramenta de ensino de tâmil para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 168 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 168.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"ta1.q0","A1","Cumprimentos e frases sem verbo","completar","மாணவன்","","Sou estudante (homem): நான் （　）.","erradas: மாணவி | புத்தகம் | வீடு","","","","","",""
"ta1.q1","A1","Cumprimentos e frases sem verbo","completar","மாணவி","","Sou estudante (mulher): நான் （　）.","erradas: மாணவன் | பெயர் | ஆண்","","","","","",""
"ta1.q2","A1","Cumprimentos e frases sem verbo","completar","என்","","Meu nome é Ana: （　） பெயர் அனா.","erradas: நான் | நீ | அது","","","","","",""
"ta1.q3","A1","Cumprimentos e frases sem verbo","completar","இல்லை","","Isto não é um livro: இது புத்தகம் （　）.","erradas: ஆம் | என் | அது","","","","","",""
"ta1.q4","A1","Cumprimentos e frases sem verbo","completar","நீங்கள்","","Tratamento respeitoso para você:","erradas: நீ | நான் | அவன்","","","","","",""
"ta1.q5","A1","Cumprimentos e frases sem verbo","completar","அவள்","","Ela:","erradas: அவன் | நான் | நீ","","","","","",""
"ta1.q6","A1","Cumprimentos e frases sem verbo","completar","அது","","Aquilo:","erradas: இது | என் | நீ","","","","","",""
"ta1.q7","A1","Cumprimentos e frases sem verbo","montar a frase","என் பெயர் அனா","","Meu nome é Ana.","há outra ordem aceitável?","","","","","",""
"ta1.q8","A1","Cumprimentos e frases sem verbo","montar a frase","அது வீடு","","Aquilo é uma casa.","há outra ordem aceitável?","","","","","",""
"ta1.g0.ex0","A1","Cumprimentos e frases sem verbo","exemplo","வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?","Vaṇakkam! Niingaḷ eppaḍi irukkiriirgaḷ?","Olá! Como vai o senhor?","Cumprimentos e apresentação","","","","","",""
"ta1.g0.ex1","A1","Cumprimentos e frases sem verbo","exemplo","என் பெயர் அனா.","En peyar Anaa.","Meu nome é Ana.","Cumprimentos e apresentação","","","","","",""
"ta1.g0","A1","Cumprimentos e frases sem verbo","explicação","Cumprimentos e apresentação","","வணக்கம் vale para chegar e para sair.","","","","","","",""
"ta1.g1.ex0","A1","Cumprimentos e frases sem verbo","exemplo","நான் மாணவன்.","Naan maaṇavan.","Sou estudante (homem).","Sem verbo ser","","","","","",""
"ta1.g1.ex1","A1","Cumprimentos e frases sem verbo","exemplo","நான் மாணவி.","Naan maaṇavi.","Sou estudante (mulher).","Sem verbo ser","","","","","",""
"ta1.g1.ex2","A1","Cumprimentos e frases sem verbo","exemplo","இது புத்தகம் இல்லை.","Idu puttagam illai.","Isto não é um livro.","Sem verbo ser","","","","","",""
"ta1.g1","A1","Cumprimentos e frases sem verbo","explicação","Sem verbo ser","","Basta pôr lado a lado. A negação é இல்லை, no fim.","","","","","","",""
"ta1.g2.ex0","A1","Cumprimentos e frases sem verbo","exemplo","அது வீடு.","Adu viiḍu.","Aquilo é uma casa.","Pronomes","","","","","",""
"ta1.g2","A1","Cumprimentos e frases sem verbo","explicação","Pronomes","","நான் (eu), நீ (você, íntimo), நீங்கள் (o senhor; vocês), அவன் (ele), அவள் (ela), அவர் (ele ou ela, com respeito), நாங்கள் (nós, sem quem ouve), நாம் (nós, com quem ouve). இது (isto), அது (aquilo).","","","","","","",""
"ta2.q0","A1","Casos, posse e plural","completar","வீட்டில்","","Estou em casa: நான் （　） இருக்கிறேன்.","erradas: வீடு | வீடுகள் | வீட்டுக்கு","","","","","",""
"ta2.q1","A1","Casos, posse e plural","completar","என்","","Minha casa: （　） வீடு","erradas: நான் | எனக்கு | என்னிடம்","","","","","",""
"ta2.q2","A1","Casos, posse e plural","completar","என்னிடம்","","Tenho um livro: （　） புத்தகம் இருக்கிறது.","erradas: என் | நான் | என்னை","","","","","",""
"ta2.q3","A1","Casos, posse e plural","completar","புத்தகங்கள்","","Livros:","erradas: புத்தகம் | புத்தகத்தில் | புத்தகத்துக்கு","","","","","",""
"ta2.q4","A1","Casos, posse e plural","completar","எனக்கு","","A mim:","erradas: என் | நான் | என்னிடம்","","","","","",""
"ta2.q5","A1","Casos, posse e plural","completar","மேல்","","Em cima da mesa: மேசை （　）","erradas: இல்லை | என் | அது","","","","","",""
"ta2.q6","A1","Casos, posse e plural","montar a frase","நான் வீட்டில் இருக்கிறேன்","","Estou em casa.","há outra ordem aceitável?","","","","","",""
"ta2.q7","A1","Casos, posse e plural","montar a frase","என்னிடம் புத்தகம் இருக்கிறது","","Tenho um livro.","há outra ordem aceitável?","","","","","",""
"ta2.g0.ex0","A1","Casos, posse e plural","exemplo","நான் வீட்டில் இருக்கிறேன்.","Naan viiṭṭil irukkireen.","Estou em casa.","Lugar","","","","","",""
"ta2.g0.ex1","A1","Casos, posse e plural","exemplo","புத்தகம் மேசை மேல் இருக்கிறது.","Puttagam meesai meel irukkiradu.","O livro está em cima da mesa.","Lugar","","","","","",""
"ta2.g0","A1","Casos, posse e plural","explicação","Lugar","","O sufixo -இல் indica onde; depois de vogal, a forma pode ser -யில் (மேசை → மேசையில்), mas vários nomes mudam de radical (வீடு → வீட்டில், மரம் → மரத்தில்). மேல் depois do nome quer dizer em cima de.","","","","","","",""
"ta2.g1.ex0","A1","Casos, posse e plural","exemplo","என் வீடு","en viiḍu","minha casa","Posse e ter","","","","","",""
"ta2.g1.ex1","A1","Casos, posse e plural","exemplo","என்னிடம் புத்தகம் இருக்கிறது.","Enniḍam puttagam irukkiradu.","Tenho um livro.","Posse e ter","","","","","",""
"ta2.g1","A1","Casos, posse e plural","explicação","Posse e ter","","என் (meu), உங்கள் (seu). Para ter algo consigo, usa-se -இடம் com இருக்கிறது; para parentes, usa-se o dativo (எனக்கு), visto a seguir.","","","","","","",""
"ta2.g2.ex0","A1","Casos, posse e plural","exemplo","புத்தகங்கள்","puttagangaḷ","livros","Plural e dativo","","","","","",""
"ta2.g2.ex1","A1","Casos, posse e plural","exemplo","எனக்கு","enakku","a mim, para mim","Plural e dativo","","","","","",""
"ta2.g2","A1","Casos, posse e plural","explicação","Plural e dativo","","O plural leva -கள்; o -ம் final vira -ங்: புத்தகம், புத்தகங்கள். O dativo, -க்கு, marca para quem: எனக்கு (a mim).","","","","","","",""
"ta3.q0","A1","Presente e perguntas","completar","பேசுகிறேன்","","Falo tâmil: நான் தமிழ் （　）.","erradas: பேசுகிறான் | பேசுகிறாள் | பேசுகிறீர்கள்","","","","","",""
"ta3.q1","A1","Presente e perguntas","completar","பேசுகிறான்","","Ele fala: அவன் （　）.","erradas: பேசுகிறேன் | பேசுகிறாள் | பேசுகிறீர்கள்","","","","","",""
"ta3.q2","A1","Presente e perguntas","completar","பேசுகிறாள்","","Ela fala: அவள் （　）.","erradas: பேசுகிறான் | பேசுகிறேன் | பேசுகிறீர்கள்","","","","","",""
"ta3.q3","A1","Presente e perguntas","completar","எங்கே","","Onde o senhor mora? நீங்கள் （　） வசிக்கிறீர்கள்?","erradas: எப்போது | யார் | ஏன்","","","","","",""
"ta3.q4","A1","Presente e perguntas","completar","எனக்கு","","Gosto de chá: （　） தேநீர் பிடிக்கும்.","erradas: நான் | என் | என்னிடம்","","","","","",""
"ta3.q5","A1","Presente e perguntas","completar","யார்","","Quem?","erradas: என்ன | எங்கே | ஏன்","","","","","",""
"ta3.q6","A1","Presente e perguntas","completar","ஏன்","","Por quê?","erradas: யார் | என்ன | எப்போது","","","","","",""
"ta3.q7","A1","Presente e perguntas","montar a frase","நான் தமிழ் பேசுகிறேன்","","Falo tâmil.","há outra ordem aceitável?","","","","","",""
"ta3.q8","A1","Presente e perguntas","montar a frase","எனக்கு தேநீர் பிடிக்கும்","","Gosto de chá.","há outra ordem aceitável?","","","","","",""
"ta3.g0.ex0","A1","Presente e perguntas","exemplo","நான் தமிழ் பேசுகிறேன்.","Naan Tamizh peesugireen.","Falo tâmil.","Presente","","","","","",""
"ta3.g0","A1","Presente e perguntas","explicação","Presente","","O verbo termina conforme a pessoa: பேசுகிறேன் (falo), பேசுகிறீர்கள் (o senhor fala), பேசுகிறான் (ele fala), பேசுகிறாள் (ela fala). O verbo fica no fim.","","","","","","",""
"ta3.g1.ex0","A1","Presente e perguntas","exemplo","நீங்கள் எங்கே வசிக்கிறீர்கள்?","Niingaḷ engee vasikkiriirgaḷ?","Onde o senhor mora?","Perguntas","","","","","",""
"ta3.g1","A1","Presente e perguntas","explicação","Perguntas","","யார் (quem), என்ன (o quê), எங்கே (onde), எப்போது (quando), ஏன் (por quê).","","","","","","",""
"ta3.g2.ex0","A1","Presente e perguntas","exemplo","எனக்கு தேநீர் பிடிக்கும்.","Enakku teeniir piḍikkum.","Gosto de chá.","Gostar e entender","","","","","",""
"ta3.g2.ex1","A1","Presente e perguntas","exemplo","எனக்கு புரியவில்லை.","Enakku puriyavillai.","Não entendo.","Gostar e entender","","","","","",""
"ta3.g2","A1","Presente e perguntas","explicação","Gostar e entender","","Quem sente vai no dativo: எனக்கு. பிடிக்கும் (agrada), புரியவில்லை (não se entende).","","","","","","",""
"ta4.q0","A2","A2: passado e futuro","completar","போனேன்","","Fui: நான் （　）.","erradas: போவேன் | போகிறேன் | போகவில்லை","","","","","",""
"ta4.q1","A2","A2: passado e futuro","completar","போவேன்","","Irei amanhã: நான் நாளை （　）.","erradas: போனேன் | போகவில்லை | படித்தேன்","","","","","",""
"ta4.q2","A2","A2: passado e futuro","completar","போகவில்லை","","Não fui: நான் （　）.","erradas: போனேன் | போவேன் | போகிறேன்","","","","","",""
"ta4.q3","A2","A2: passado e futuro","completar","படித்தேன்","","Li: நான் （　）.","erradas: படிப்பேன் | போனேன் | போவேன்","","","","","",""
"ta4.q4","A2","A2: passado e futuro","completar","படிப்பேன்","","Lerei: நான் （　）.","erradas: படித்தேன் | போவேன் | போனேன்","","","","","",""
"ta4.q5","A2","A2: passado e futuro","completar","நேற்று","","Ontem:","erradas: நாளை | இன்று | இன்னும்","","","","","",""
"ta4.q6","A2","A2: passado e futuro","montar a frase","நான் நாளை போவேன்","","Irei amanhã.","há outra ordem aceitável? · já aceitas também: நாளை நான் போவேன்","","","","","",""
"ta4.q7","A2","A2: passado e futuro","montar a frase","நான் போகவில்லை","","Não fui.","há outra ordem aceitável?","","","","","",""
"ta4.g0.ex0","A2","A2: passado e futuro","exemplo","நான் நேற்று பள்ளிக்கு போனேன்.","Naan neetru paḷḷikku pooneen.","Ontem fui à escola.","Passado","","","","","",""
"ta4.g0","A2","A2: passado e futuro","explicação","Passado","","நான் போனேன் (fui), நான் படித்தேன் (li, estudei).","","","","","","",""
"ta4.g1.ex0","A2","A2: passado e futuro","exemplo","நான் நாளை போவேன்.","Naan naaḷai pooveen.","Irei amanhã.","Futuro","","","","","",""
"ta4.g1","A2","A2: passado e futuro","explicação","Futuro","","நான் போவேன் (irei), நான் படிப்பேன் (lerei).","","","","","","",""
"ta4.g2.ex0","A2","A2: passado e futuro","exemplo","நான் போகவில்லை.","Naan poogavillai.","Não fui.","Negar o passado","","","","","",""
"ta4.g2","A2","A2: passado e futuro","explicação","Negar o passado","","O infinitivo mais -வில்லை, igual para todas as pessoas.","","","","","","",""
"ta5.q0","B1","B1: poder, dever e condição","completar","முடியும்","","Posso vir: என்னால் வர （　）.","erradas: வேண்டும் | இல்லை | மாட்டேன்","","","","","",""
"ta5.q1","B1","B1: poder, dever e condição","completar","வேண்டும்","","Preciso ir: நான் போக （　）.","erradas: முடியும் | பிடிக்கும் | இல்லை","","","","","",""
"ta5.q2","B1","B1: poder, dever e condição","completar","பெய்தால்","","Se chover, não virei: மழை （　）, நான் வர மாட்டேன்.","erradas: பெய்தது | பெய்யும் | பெய்கிறது","","","","","",""
"ta5.q3","B1","B1: poder, dever e condição","completar","ஆனால்","","Mas:","erradas: ஏனென்றால் | இன்னும் | ஒருவேளை","","","","","",""
"ta5.q4","B1","B1: poder, dever e condição","completar","ஏனென்றால்","","Porque:","erradas: ஆனால் | இன்னும் | மிகவும்","","","","","",""
"ta5.q5","B1","B1: poder, dever e condição","completar","மாட்டேன்","","Não virei: நான் வர （　）.","erradas: முடியும் | வேண்டும் | பிடிக்கும்","","","","","",""
"ta5.q6","B1","B1: poder, dever e condição","montar a frase","என்னால் வர முடியும்","","Posso vir.","há outra ordem aceitável?","","","","","",""
"ta5.q7","B1","B1: poder, dever e condição","montar a frase","நான் போக வேண்டும்","","Preciso ir.","há outra ordem aceitável?","","","","","",""
"ta5.g0.ex0","B1","B1: poder, dever e condição","exemplo","என்னால் வர முடியும்.","Ennaal vara muḍiyum.","Posso vir.","Poder","","","","","",""
"ta5.g0","B1","B1: poder, dever e condição","explicação","Poder","","A pessoa que pode recebe -ஆல்: என்னால் … முடியும்.","","","","","","",""
"ta5.g1.ex0","B1","B1: poder, dever e condição","exemplo","நான் போக வேண்டும்.","Naan pooga veeṇḍum.","Preciso ir.","Dever e querer","","","","","",""
"ta5.g1","B1","B1: poder, dever e condição","explicação","Dever e querer","","O infinitivo mais வேண்டும்.","","","","","","",""
"ta5.g2.ex0","B1","B1: poder, dever e condição","exemplo","மழை பெய்தால், நான் வர மாட்டேன்.","Mazhai peydaal, naan vara maaṭṭeen.","Se chover, não virei.","Condição e conectores","","","","","",""
"ta5.g2","B1","B1: poder, dever e condição","explicação","Condição e conectores","","-ஆல் preso à forma do passado marca o se: பெய்தது (choveu), பெய்தால் (se chover). ஆனால் (mas), ஏனென்றால் (porque).","","","","","","",""
"dlg0.0","A1","Apresentação","diálogo","வணக்கம்! என் பெயர் அனா. உங்கள் பெயர் என்ன?","Vaṇakkam! En peyar Anaa. Ungaḷ peyar enna?","Olá! Meu nome é Ana. Qual é o seu nome?","fala A","","","","","",""
"dlg0.1","A1","Apresentação","diálogo","என் பெயர் பெட்ரோ.","En peyar Peṭroo.","Meu nome é Pedro.","fala B","","","","","",""
"dlg0.2","A1","Apresentação","diálogo","நீங்கள் எங்கிருந்து வருகிறீர்கள்?","Niingaḷ engirundu varugiriirgaḷ?","De onde o senhor vem?","fala A","","","","","",""
"dlg0.3","A1","Apresentação","diálogo","நான் பிரேசிலிலிருந்து வருகிறேன்.","Naan Pireesililirundu varugireen.","Venho do Brasil.","fala B","","","","","",""
"dlg0.4","A1","Apresentação","diálogo","நீங்கள் தமிழ் பேசுகிறீர்களா?","Niingaḷ Tamizh peesugiriirgaḷaa?","O senhor fala tâmil?","fala A","","","","","",""
"dlg0.5","A1","Apresentação","diálogo","ஆம், கொஞ்சம்.","Aam, konjam.","Sim, um pouco.","fala B","","","","","",""
"deck.tam.அ","A1","Escrita tâmil","sinal","அ","a","vogal","","","","","","",""
"deck.tam.ஆ","A1","Escrita tâmil","sinal","ஆ","aa","vogal","","","","","","",""
"deck.tam.இ","A1","Escrita tâmil","sinal","இ","i","vogal","","","","","","",""
"deck.tam.ஈ","A1","Escrita tâmil","sinal","ஈ","ii","vogal","","","","","","",""
"deck.tam.உ","A1","Escrita tâmil","sinal","உ","u","vogal","","","","","","",""
"deck.tam.ஊ","A1","Escrita tâmil","sinal","ஊ","uu","vogal","","","","","","",""
"deck.tam.எ","A1","Escrita tâmil","sinal","எ","e","vogal","","","","","","",""
"deck.tam.ஏ","A1","Escrita tâmil","sinal","ஏ","ee","vogal","","","","","","",""
"deck.tam.ஐ","A1","Escrita tâmil","sinal","ஐ","ai","vogal","","","","","","",""
"deck.tam.ஒ","A1","Escrita tâmil","sinal","ஒ","o","vogal","","","","","","",""
"deck.tam.ஓ","A1","Escrita tâmil","sinal","ஓ","oo","vogal","","","","","","",""
"deck.tam.ஔ","A1","Escrita tâmil","sinal","ஔ","au","vogal","","","","","","",""
"deck.tam.க","A1","Escrita tâmil","sinal","க","ka","consoante","","","","","","",""
"deck.tam.ங","A1","Escrita tâmil","sinal","ங","nga","consoante","","","","","","",""
"deck.tam.ச","A1","Escrita tâmil","sinal","ச","cha","consoante","","","","","","",""
"deck.tam.ஞ","A1","Escrita tâmil","sinal","ஞ","nya","consoante","","","","","","",""
"deck.tam.ட","A1","Escrita tâmil","sinal","ட","ṭa","consoante retroflexa","","","","","","",""
"deck.tam.ண","A1","Escrita tâmil","sinal","ண","ṇa","consoante retroflexa","","","","","","",""
"deck.tam.த","A1","Escrita tâmil","sinal","த","ta","consoante","","","","","","",""
"deck.tam.ந","A1","Escrita tâmil","sinal","ந","na","consoante","","","","","","",""
"deck.tam.ப","A1","Escrita tâmil","sinal","ப","pa","consoante","","","","","","",""
"deck.tam.ம","A1","Escrita tâmil","sinal","ம","ma","consoante","","","","","","",""
"deck.tam.ய","A1","Escrita tâmil","sinal","ய","ya","consoante","","","","","","",""
"deck.tam.ர","A1","Escrita tâmil","sinal","ர","ra","consoante","","","","","","",""
"deck.tam.ல","A1","Escrita tâmil","sinal","ல","la","consoante","","","","","","",""
"deck.tam.வ","A1","Escrita tâmil","sinal","வ","va","consoante","","","","","","",""
"deck.tam.ழ","A1","Escrita tâmil","sinal","ழ","zha","consoante retroflexa: som próprio do tâmil, entre r e l","","","","","","",""
"deck.tam.ள","A1","Escrita tâmil","sinal","ள","ḷa","consoante retroflexa","","","","","","",""
"deck.tam.ற","A1","Escrita tâmil","sinal","ற","ṟa","consoante: r forte","","","","","","",""
"deck.tam.ன","A1","Escrita tâmil","sinal","ன","ṉa","consoante: n do fim de palavra","","","","","","",""
"deck.voc.வணக்கம்","A1","Primeiras palavras","palavra","வணக்கம்","vaṇakkam","olá","","","","","","",""
"deck.voc.நன்றி","A1","Primeiras palavras","palavra","நன்றி","nandri","obrigado","","","","","","",""
"deck.voc.ஆம்","A1","Primeiras palavras","palavra","ஆம்","aam","sim","","","","","","",""
"deck.voc.இல்லை","A1","Primeiras palavras","palavra","இல்லை","illai","não","","","","","","",""
"deck.voc.வீடு","A1","Primeiras palavras","palavra","வீடு","viiḍu","casa","","","","","","",""
"deck.voc.தண்ணீர்","A1","Primeiras palavras","palavra","தண்ணீர்","taṇṇiir","água","","","","","","",""
"deck.voc.ரொட்டி","A1","Primeiras palavras","palavra","ரொட்டி","roṭṭi","pão","","","","","","",""
"deck.voc.நண்பன்","A1","Primeiras palavras","palavra","நண்பன்","naṇban","amigo","","","","","","",""
"deck.voc.வேலை","A1","Primeiras palavras","palavra","வேலை","veelai","trabalho","","","","","","",""
"deck.voc.பள்ளி","A1","Primeiras palavras","palavra","பள்ளி","paḷḷi","escola","","","","","","",""
"deck.voc.இன்று","A1","Primeiras palavras","palavra","இன்று","indru","hoje","","","","","","",""
"deck.voc.நாளை","A1","Primeiras palavras","palavra","நாளை","naaḷai","amanhã","","","","","","",""
"deck.voc.நேற்று","A1","Primeiras palavras","palavra","நேற்று","neetru","ontem","","","","","","",""
"deck.voc.தெரு","A1","Primeiras palavras","palavra","தெரு","teru","rua","","","","","","",""
"deck.voc.பணம்","A1","Primeiras palavras","palavra","பணம்","paṇam","dinheiro","","","","","","",""
"deck.voc.நேரம்","A1","Primeiras palavras","palavra","நேரம்","neeram","tempo","","","","","","",""
"deck.voc.குழந்தை","A1","Primeiras palavras","palavra","குழந்தை","kuzhandai","criança","","","","","","",""
"deck.voc.பெண்","A1","Primeiras palavras","palavra","பெண்","peṇ","mulher","","","","","","",""
"deck.voc.ஆண்","A1","Primeiras palavras","palavra","ஆண்","aaṇ","homem","","","","","","",""
"deck.voc.நகரம்","A1","Primeiras palavras","palavra","நகரம்","nagaram","cidade","","","","","","",""
"deck.voc.புத்தகம்","A1","Primeiras palavras","palavra","புத்தகம்","puttagam","livro","","","","","","",""
"deck.voc.வண்டி","A1","Primeiras palavras","palavra","வண்டி","vaṇḍi","carro, veículo","","","","","","",""
"deck.voc.ஆனால்","A1","Primeiras palavras","palavra","ஆனால்","aanaal","mas","","","","","","",""
"deck.voc.மிகவும்","A1","Primeiras palavras","palavra","மிகவும்","migavum","muito","","","","","","",""
"deck.voc-A2.காலை உணவு","A2","Vocabulário A2","palavra","காலை உணவு","kaalai uṇavu","café da manhã","","","","","","",""
"deck.voc-A2.உணவு","A2","Vocabulário A2","palavra","உணவு","uṇavu","comida","","","","","","",""
"deck.voc-A2.கடை","A2","Vocabulário A2","palavra","கடை","kaḍai","loja","","","","","","",""
"deck.voc-A2.பயணச்சீட்டு","A2","Vocabulário A2","palavra","பயணச்சீட்டு","payaṇachchiiṭṭu","passagem (de viagem)","","","","","","",""
"deck.voc-A2.பயணம்","A2","Vocabulário A2","palavra","பயணம்","payaṇam","viagem","","","","","","",""
"deck.voc-A2.விடுமுறை","A2","Vocabulário A2","palavra","விடுமுறை","viḍumurai","férias, feriado","","","","","","",""
"deck.voc-A2.சமையலறை","A2","Vocabulário A2","palavra","சமையலறை","samaiyalarai","cozinha","","","","","","",""
"deck.voc-A2.சந்தை","A2","Vocabulário A2","palavra","சந்தை","sandai","mercado","","","","","","",""
"deck.voc-A2.இடது","A2","Vocabulário A2","palavra","இடது","iḍadu","esquerda","","","","","","",""
"deck.voc-A2.வலது","A2","Vocabulário A2","palavra","வலது","valadu","direita","","","","","","",""
"deck.voc-A2.அருகில்","A2","Vocabulário A2","palavra","அருகில்","arugil","perto","","","","","","",""
"deck.voc-A2.தூரம்","A2","Vocabulário A2","palavra","தூரம்","tuuram","longe, distância","","","","","","",""
"deck.voc-B1.வளர்ச்சி","B1","Vocabulário B1","palavra","வளர்ச்சி","vaḷarchchi","desenvolvimento","","","","","","",""
"deck.voc-B1.நிறுவனம்","B1","Vocabulário B1","palavra","நிறுவனம்","niruvanam","empresa","","","","","","",""
"deck.voc-B1.சம்பளம்","B1","Vocabulário B1","palavra","சம்பளம்","sambaḷam","salário","","","","","","",""
"deck.voc-B1.அறிவுரை","B1","Vocabulário B1","palavra","அறிவுரை","arivurai","conselho","","","","","","",""
"deck.voc-B1.வெற்றி","B1","Vocabulário B1","palavra","வெற்றி","vetri","sucesso, vitória","","","","","","",""
"deck.voc-B1.தோல்வி","B1","Vocabulário B1","palavra","தோல்வி","toolvi","fracasso, derrota","","","","","","",""
"deck.voc-B1.முயற்சி","B1","Vocabulário B1","palavra","முயற்சி","muyarchi","tentativa, esforço","","","","","","",""
"deck.voc-B1.ஒருவேளை","B1","Vocabulário B1","palavra","ஒருவேளை","oruveeḷai","talvez","","","","","","",""
"deck.voc-B1.இன்னும்","B1","Vocabulário B1","palavra","இன்னும்","innum","ainda","","","","","","",""
"deck.voc-B1.சூழல்","B1","Vocabulário B1","palavra","சூழல்","suuzhal","ambiente","","","","","","",""
"deck.voc-B1.அவசியம்","B1","Vocabulário B1","palavra","அவசியம்","avasiyam","necessidade; necessário","","","","","","",""
"deck.voc-B1.கடினம்","B1","Vocabulário B1","palavra","கடினம்","kaḍinam","dificuldade; difícil","","","","","","",""
"cult.ta-c1","","Língua e sociedade","nota cultural","","","Uma língua clássica viva: O tâmil tem a literatura mais antiga entre as línguas dravídicas, com textos de cerca de dois mil anos, e foi a primeira a receber da Índia o título de língua clássica, em 2004. É oficial no estado de Tamil Nadu, no Sri Lanka e em Singapura.","","","","","","",""
"cult.ta-c2","","Língua e sociedade","nota cultural","","","Escrito e falado: O tâmil dos livros e dos discursos é bem diferente do tâmil da conversa, que encurta terminações e muda sons. Quem aprende pelo formal é entendido por todos, mas precisa de tempo para acompanhar a fala rápida.","","","","","","",""
"cult.ta-c3","","Regiões","nota cultural","","","Da Índia à diáspora: Além de Tamil Nadu e do norte e leste do Sri Lanka, há comunidades antigas na Malásia, em Singapura, nas ilhas Maurício e na África do Sul. Chennai, Madurai e Jaffna têm sotaques e vocabulário próprios.","","","","","","",""
"cult.ta-c4","","Folclore","nota cultural","","","Pongal e o Tirukkural: O Pongal, em meados de janeiro, é a festa da colheita: cozinha-se arroz novo com leite até transbordar, sinal de fartura. O Tirukkural, de Tiruvalluvar, reúne 1.330 dísticos sobre virtude, governo e amor e é citado no dia a dia.","","","","","","",""
"cult.ta-c5","","História","nota cultural","","","Reinos do sul e comércio marítimo: Os reinos Chera, Chola e Pandya dominaram o sul da Índia. No século XI, os Chola levaram expedições navais até o Sudeste Asiático e ergueram o grande templo de Thanjavur. O estado de Madras passou a se chamar Tamil Nadu em 1969.","","","","","","",""
```
