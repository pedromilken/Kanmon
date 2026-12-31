# Auditoria do conteúdo de mandarim do Kanmon (parte 3 de 3)

Você vai auditar o material de uma ferramenta de ensino de mandarim para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 180 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 180.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"deck.voc.手机","HSK1","Vocabulário básico","palavra","手机","shǒujī","celular","","","","","","",""
"deck.voc.电影","HSK1","Vocabulário básico","palavra","电影","diànyǐng","filme","","","","","","",""
"deck.voc.工作","HSK1","Vocabulário básico","palavra","工作","gōngzuò","trabalhar","","","","","","",""
"deck.voc.学习","HSK1","Vocabulário básico","palavra","学习","xuéxí","estudar","","","","","","",""
"deck.voc.喜欢","HSK1","Vocabulário básico","palavra","喜欢","xǐhuan","gostar","","","","","","",""
"deck.voc.便宜","HSK1","Vocabulário básico","palavra","便宜","piányi","barato","","","","","","",""
"deck.voc.奶茶","HSK1","Vocabulário básico","palavra","奶茶","nǎichá","chá com leite","","","","","","",""
"deck.voc.多少钱","HSK1","Vocabulário básico","palavra","多少钱","duōshao qián","quanto custa","","","","","","",""
"deck.voc-HSK2.已经","HSK2","Vocabulário HSK 2","palavra","已经","yǐjīng","já","","","","","","",""
"deck.voc-HSK2.因为","HSK2","Vocabulário HSK 2","palavra","因为","yīnwèi","porque","","","","","","",""
"deck.voc-HSK2.所以","HSK2","Vocabulário HSK 2","palavra","所以","suǒyǐ","por isso","","","","","","",""
"deck.voc-HSK2.但是","HSK2","Vocabulário HSK 2","palavra","但是","dànshì","mas","","","","","","",""
"deck.voc-HSK2.可能","HSK2","Vocabulário HSK 2","palavra","可能","kěnéng","talvez; possível","","","","","","",""
"deck.voc-HSK2.身体","HSK2","Vocabulário HSK 2","palavra","身体","shēntǐ","corpo, saúde","","","","","","",""
"deck.voc-HSK2.时间","HSK2","Vocabulário HSK 2","palavra","时间","shíjiān","tempo","","","","","","",""
"deck.voc-HSK2.事情","HSK2","Vocabulário HSK 2","palavra","事情","shìqing","assunto, coisa","","","","","","",""
"deck.voc-HSK2.问题","HSK2","Vocabulário HSK 2","palavra","问题","wèntí","pergunta, problema","","","","","","",""
"deck.voc-HSK2.公司","HSK2","Vocabulário HSK 2","palavra","公司","gōngsī","empresa","","","","","","",""
"deck.voc-HSK2.便宜","HSK2","Vocabulário HSK 2","palavra","便宜","piányi","barato","","","","","","",""
"deck.voc-HSK2.快乐","HSK2","Vocabulário HSK 2","palavra","快乐","kuàilè","feliz","","","","","","",""
"deck.voc-HSK2.开始","HSK2","Vocabulário HSK 2","palavra","开始","kāishǐ","começar","","","","","","",""
"deck.voc-HSK2.准备","HSK2","Vocabulário HSK 2","palavra","准备","zhǔnbèi","preparar","","","","","","",""
"deck.voc-HSK2.介绍","HSK2","Vocabulário HSK 2","palavra","介绍","jièshào","apresentar","","","","","","",""
"deck.voc-HSK2.告诉","HSK2","Vocabulário HSK 2","palavra","告诉","gàosu","contar, avisar","","","","","","",""
"deck.voc-HSK3.环境","HSK3","Vocabulário HSK 3","palavra","环境","huánjìng","meio ambiente","","","","","","",""
"deck.voc-HSK3.机会","HSK3","Vocabulário HSK 3","palavra","机会","jīhuì","oportunidade","","","","","","",""
"deck.voc-HSK3.经验","HSK3","Vocabulário HSK 3","palavra","经验","jīngyàn","experiência","","","","","","",""
"deck.voc-HSK3.习惯","HSK3","Vocabulário HSK 3","palavra","习惯","xíguàn","hábito","","","","","","",""
"deck.voc-HSK3.关系","HSK3","Vocabulário HSK 3","palavra","关系","guānxi","relação","","","","","","",""
"deck.voc-HSK3.办法","HSK3","Vocabulário HSK 3","palavra","办法","bànfǎ","jeito, solução","","","","","","",""
"deck.voc-HSK3.决定","HSK3","Vocabulário HSK 3","palavra","决定","juédìng","decidir","","","","","","",""
"deck.voc-HSK3.解决","HSK3","Vocabulário HSK 3","palavra","解决","jiějué","resolver","","","","","","",""
"deck.voc-HSK3.参加","HSK3","Vocabulário HSK 3","palavra","参加","cānjiā","participar","","","","","","",""
"deck.voc-HSK3.注意","HSK3","Vocabulário HSK 3","palavra","注意","zhùyì","prestar atenção","","","","","","",""
"deck.voc-HSK3.需要","HSK3","Vocabulário HSK 3","palavra","需要","xūyào","precisar","","","","","","",""
"deck.voc-HSK3.简单","HSK3","Vocabulário HSK 3","palavra","简单","jiǎndān","simples","","","","","","",""
"deck.voc-HSK3.重要","HSK3","Vocabulário HSK 3","palavra","重要","zhòngyào","importante","","","","","","",""
"deck.voc-HSK3.一直","HSK3","Vocabulário HSK 3","palavra","一直","yìzhí","o tempo todo, direto","","","","","","",""
"deck.voc-HSK3.终于","HSK3","Vocabulário HSK 3","palavra","终于","zhōngyú","finalmente","","","","","","",""
"deck.voc-HSK3.其实","HSK3","Vocabulário HSK 3","palavra","其实","qíshí","na verdade","","","","","","",""
"deck.voc-HSK4.态度","HSK4","Vocabulário HSK 4","palavra","态度","tàidu","atitude","","","","","","",""
"deck.voc-HSK4.压力","HSK4","Vocabulário HSK 4","palavra","压力","yālì","pressão, estresse","","","","","","",""
"deck.voc-HSK4.竞争","HSK4","Vocabulário HSK 4","palavra","竞争","jìngzhēng","concorrência","","","","","","",""
"deck.voc-HSK4.经济","HSK4","Vocabulário HSK 4","palavra","经济","jīngjì","economia","","","","","","",""
"deck.voc-HSK4.社会","HSK4","Vocabulário HSK 4","palavra","社会","shèhuì","sociedade","","","","","","",""
"deck.voc-HSK4.污染","HSK4","Vocabulário HSK 4","palavra","污染","wūrǎn","poluição","","","","","","",""
"deck.voc-HSK4.责任","HSK4","Vocabulário HSK 4","palavra","责任","zérèn","responsabilidade","","","","","","",""
"deck.voc-HSK4.适应","HSK4","Vocabulário HSK 4","palavra","适应","shìyìng","adaptar-se","","","","","","",""
"deck.voc-HSK4.坚持","HSK4","Vocabulário HSK 4","palavra","坚持","jiānchí","persistir","","","","","","",""
"deck.voc-HSK4.放弃","HSK4","Vocabulário HSK 4","palavra","放弃","fàngqì","desistir","","","","","","",""
"deck.voc-HSK4.积累","HSK4","Vocabulário HSK 4","palavra","积累","jīlěi","acumular","","","","","","",""
"deck.voc-HSK4.严格","HSK4","Vocabulário HSK 4","palavra","严格","yángé","rigoroso","","","","","","",""
"deck.voc-HSK4.丰富","HSK4","Vocabulário HSK 4","palavra","丰富","fēngfù","rico, abundante","","","","","","",""
"deck.voc-HSK4.恐怕","HSK4","Vocabulário HSK 4","palavra","恐怕","kǒngpà","receio que","","","","","","",""
"deck.voc-HSK4.究竟","HSK4","Vocabulário HSK 4","palavra","究竟","jiūjìng","afinal","","","","","","",""
"deck.voc-HSK4.甚至","HSK4","Vocabulário HSK 4","palavra","甚至","shènzhì","até mesmo","","","","","","",""
"deck.voc-HSK5.趋势","HSK5","Vocabulário HSK 5","palavra","趋势","qūshì","tendência","","","","","","",""
"deck.voc-HSK5.观念","HSK5","Vocabulário HSK 5","palavra","观念","guānniàn","concepção, ideia","","","","","","",""
"deck.voc-HSK5.资源","HSK5","Vocabulário HSK 5","palavra","资源","zīyuán","recursos","","","","","","",""
"deck.voc-HSK5.效率","HSK5","Vocabulário HSK 5","palavra","效率","xiàolǜ","eficiência","","","","","","",""
"deck.voc-HSK5.矛盾","HSK5","Vocabulário HSK 5","palavra","矛盾","máodùn","contradição","","","","","","",""
"deck.voc-HSK5.风险","HSK5","Vocabulário HSK 5","palavra","风险","fēngxiǎn","risco","","","","","","",""
"deck.voc-HSK5.承担","HSK5","Vocabulário HSK 5","palavra","承担","chéngdān","assumir (responsabilidade)","","","","","","",""
"deck.voc-HSK5.促进","HSK5","Vocabulário HSK 5","palavra","促进","cùjìn","promover","","","","","","",""
"deck.voc-HSK5.体现","HSK5","Vocabulário HSK 5","palavra","体现","tǐxiàn","refletir, manifestar","","","","","","",""
"deck.voc-HSK5.忽视","HSK5","Vocabulário HSK 5","palavra","忽视","hūshì","negligenciar","","","","","","",""
"deck.voc-HSK5.具备","HSK5","Vocabulário HSK 5","palavra","具备","jùbèi","possuir (requisitos)","","","","","","",""
"deck.voc-HSK5.灵活","HSK5","Vocabulário HSK 5","palavra","灵活","línghuó","flexível","","","","","","",""
"deck.voc-HSK5.明显","HSK5","Vocabulário HSK 5","palavra","明显","míngxiǎn","evidente","","","","","","",""
"deck.voc-HSK5.逐渐","HSK5","Vocabulário HSK 5","palavra","逐渐","zhújiàn","gradualmente","","","","","","",""
"deck.voc-HSK5.毕竟","HSK5","Vocabulário HSK 5","palavra","毕竟","bìjìng","afinal de contas","","","","","","",""
"deck.voc-HSK5.难怪","HSK5","Vocabulário HSK 5","palavra","难怪","nánguài","não admira","","","","","","",""
"deck.voc-HSK6.前提","HSK6","Vocabulário HSK 6","palavra","前提","qiántí","premissa","","","","","","",""
"deck.voc-HSK6.弊端","HSK6","Vocabulário HSK 6","palavra","弊端","bìduān","defeito, mal","","","","","","",""
"deck.voc-HSK6.局面","HSK6","Vocabulário HSK 6","palavra","局面","júmiàn","situação, quadro","","","","","","",""
"deck.voc-HSK6.隐患","HSK6","Vocabulário HSK 6","palavra","隐患","yǐnhuàn","perigo oculto","","","","","","",""
"deck.voc-HSK6.共鸣","HSK6","Vocabulário HSK 6","palavra","共鸣","gòngmíng","ressonância, identificação","","","","","","",""
"deck.voc-HSK6.遏制","HSK6","Vocabulário HSK 6","palavra","遏制","èzhì","conter, refrear","","","","","","",""
"deck.voc-HSK6.弥补","HSK6","Vocabulário HSK 6","palavra","弥补","míbǔ","compensar, remediar","","","","","","",""
"deck.voc-HSK6.倡导","HSK6","Vocabulário HSK 6","palavra","倡导","chàngdǎo","defender, propor","","","","","","",""
"deck.voc-HSK6.颠覆","HSK6","Vocabulário HSK 6","palavra","颠覆","diānfù","subverter","","","","","","",""
"deck.voc-HSK6.权衡","HSK6","Vocabulário HSK 6","palavra","权衡","quánhéng","ponderar","","","","","","",""
"deck.voc-HSK6.严峻","HSK6","Vocabulário HSK 6","palavra","严峻","yánjùn","severo, grave","","","","","","",""
"deck.voc-HSK6.迫切","HSK6","Vocabulário HSK 6","palavra","迫切","pòqiè","urgente, premente","","","","","","",""
"deck.voc-HSK6.薄弱","HSK6","Vocabulário HSK 6","palavra","薄弱","bóruò","frágil, deficiente","","","","","","",""
"deck.voc-HSK6.势必","HSK6","Vocabulário HSK 6","palavra","势必","shìbì","forçosamente","","","","","","",""
"deck.voc-HSK6.历来","HSK6","Vocabulário HSK 6","palavra","历来","lìlái","desde sempre","","","","","","",""
"deck.voc-HSK6.一味","HSK6","Vocabulário HSK 6","palavra","一味","yíwèi","cegamente, só","","","","","","",""
"deck.voc-HSK79.范畴","HSK79","Vocabulário HSK 7 a 9","palavra","范畴","fànchóu","categoria, âmbito","","","","","","",""
"deck.voc-HSK79.契机","HSK79","Vocabulário HSK 7 a 9","palavra","契机","qìjī","ocasião propícia","","","","","","",""
"deck.voc-HSK79.症结","HSK79","Vocabulário HSK 7 a 9","palavra","症结","zhēngjié","ponto crítico do problema","","","","","","",""
"deck.voc-HSK79.窠臼","HSK79","Vocabulário HSK 7 a 9","palavra","窠臼","kējiù","molde batido, clichê","","","","","","",""
"deck.voc-HSK79.桎梏","HSK79","Vocabulário HSK 7 a 9","palavra","桎梏","zhìgù","grilhões","","","","","","",""
"deck.voc-HSK79.端倪","HSK79","Vocabulário HSK 7 a 9","palavra","端倪","duānní","indício","","","","","","",""
"deck.voc-HSK79.斡旋","HSK79","Vocabulário HSK 7 a 9","palavra","斡旋","wòxuán","mediar","","","","","","",""
"deck.voc-HSK79.恪守","HSK79","Vocabulário HSK 7 a 9","palavra","恪守","kèshǒu","observar com rigor","","","","","","",""
"deck.voc-HSK79.摒弃","HSK79","Vocabulário HSK 7 a 9","palavra","摒弃","bìngqì","descartar, abandonar","","","","","","",""
"deck.voc-HSK79.诠释","HSK79","Vocabulário HSK 7 a 9","palavra","诠释","quánshì","interpretar","","","","","","",""
"deck.voc-HSK79.裨益","HSK79","Vocabulário HSK 7 a 9","palavra","裨益","bìyì","benefício","","","","","","",""
"deck.voc-HSK79.圭臬","HSK79","Vocabulário HSK 7 a 9","palavra","圭臬","guīniè","norma, padrão a seguir","","","","","","",""
"deck.voc-HSK79.臻于","HSK79","Vocabulário HSK 7 a 9","palavra","臻于","zhēnyú","atingir (um estado)","","","","","","",""
"deck.voc-HSK79.不啻","HSK79","Vocabulário HSK 7 a 9","palavra","不啻","búchì","equivaler a","","","","","","",""
"deck.voc-HSK79.遑论","HSK79","Vocabulário HSK 7 a 9","palavra","遑论","huánglùn","que dirá","","","","","","",""
"deck.voc-HSK79.一蹴而就","HSK79","Vocabulário HSK 7 a 9","palavra","一蹴而就","yí cù ér jiù","conseguir de uma só vez","","","","","","",""
"alfa.py-tons.mā","HSK1","Pinyin: Os quatro tons e o tom neutro","alfabetização","mā","1º tom: alto e plano","妈, mãe","","","","","","",""
"alfa.py-tons.má","HSK1","Pinyin: Os quatro tons e o tom neutro","alfabetização","má","2º tom: sobe, como numa pergunta","麻, cânhamo","","","","","","",""
"alfa.py-tons.mǎ","HSK1","Pinyin: Os quatro tons e o tom neutro","alfabetização","mǎ","3º tom: desce e volta a subir","马, cavalo","","","","","","",""
"alfa.py-tons.mà","HSK1","Pinyin: Os quatro tons e o tom neutro","alfabetização","mà","4º tom: cai seco, como uma ordem","骂, xingar","","","","","","",""
"alfa.py-tons.ma","HSK1","Pinyin: Os quatro tons e o tom neutro","alfabetização","ma","tom neutro: curto e leve","吗, partícula de pergunta","","","","","","",""
"alfa.py-ini1.b","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","b","p de pato, sem sopro","八 bā, oito","","","","","","",""
"alfa.py-ini1.p","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","p","p com sopro de ar","怕 pà, temer","","","","","","",""
"alfa.py-ini1.m","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","m","m de mãe","妈 mā, mãe","","","","","","",""
"alfa.py-ini1.f","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","f","f de faca","饭 fàn, refeição","","","","","","",""
"alfa.py-ini1.d","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","d","t de tatu, sem sopro","大 dà, grande","","","","","","",""
"alfa.py-ini1.t","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","t","t com sopro de ar","他 tā, ele","","","","","","",""
"alfa.py-ini1.n","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","n","n de nada","你 nǐ, você","","","","","","",""
"alfa.py-ini1.l","HSK1","Pinyin: Iniciais: b p m f d t n l","alfabetização","l","l de lado","来 lái, vir","","","","","","",""
"alfa.py-ini2.g","HSK1","Pinyin: Iniciais: g k h j q x","alfabetização","g","c de casa, sem sopro","高 gāo, alto","","","","","","",""
"alfa.py-ini2.k","HSK1","Pinyin: Iniciais: g k h j q x","alfabetização","k","c de casa, com sopro","看 kàn, ver","","","","","","",""
"alfa.py-ini2.h","HSK1","Pinyin: Iniciais: g k h j q x","alfabetização","h","rr de carro, mais suave","好 hǎo, bom","","","","","","",""
"alfa.py-ini2.j","HSK1","Pinyin: Iniciais: g k h j q x","alfabetização","j","dj de dia, com a língua plana","家 jiā, casa","","","","","","",""
"alfa.py-ini2.q","HSK1","Pinyin: Iniciais: g k h j q x","alfabetização","q","tch de tia, com sopro","七 qī, sete","","","","","","",""
"alfa.py-ini2.x","HSK1","Pinyin: Iniciais: g k h j q x","alfabetização","x","x de xícara, com a língua plana e os lábios abertos","小 xiǎo, pequeno","","","","","","",""
"alfa.py-ini3.zh","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","zh","dj com a língua enrolada para trás","中 zhōng, meio","","","","","","",""
"alfa.py-ini3.ch","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","ch","tch com a língua enrolada e sopro","吃 chī, comer","","","","","","",""
"alfa.py-ini3.sh","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","sh","x com a língua enrolada","是 shì, ser","","","","","","",""
"alfa.py-ini3.r","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","r","r do inglês red, com a língua enrolada","人 rén, pessoa","","","","","","",""
"alfa.py-ini3.z","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","z","dz, sem sopro","在 zài, estar em","","","","","","",""
"alfa.py-ini3.c","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","c","ts, com sopro","菜 cài, prato de comida","","","","","","",""
"alfa.py-ini3.s","HSK1","Pinyin: Iniciais: zh ch sh r z c s","alfabetização","s","s de sapo","三 sān, três","","","","","","",""
"alfa.py-fin1.a","HSK1","Pinyin: Finais simples: a o e i u ü","alfabetização","a","a aberto","八 bā, oito","","","","","","",""
"alfa.py-fin1.o","HSK1","Pinyin: Finais simples: a o e i u ü","alfabetização","o","ô fechado","波 bō, onda","","","","","","",""
"alfa.py-fin1.e","HSK1","Pinyin: Finais simples: a o e i u ü","alfabetização","e","entre ê e â, feito na garganta","喝 hē, beber","","","","","","",""
"alfa.py-fin1.i","HSK1","Pinyin: Finais simples: a o e i u ü","alfabetização","i","i","你 nǐ, você","","","","","","",""
"alfa.py-fin1.u","HSK1","Pinyin: Finais simples: a o e i u ü","alfabetização","u","u","不 bù, não","","","","","","",""
"alfa.py-fin1.ü","HSK1","Pinyin: Finais simples: a o e i u ü","alfabetização","ü","i com os lábios de u","女 nǚ, mulher","","","","","","",""
"alfa.py-fin2.ai","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","ai","ai","爱 ài, amar","","","","","","",""
"alfa.py-fin2.ei","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","ei","ei","北 běi, norte","","","","","","",""
"alfa.py-fin2.ao","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","ao","au","好 hǎo, bom","","","","","","",""
"alfa.py-fin2.ou","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","ou","ou","走 zǒu, andar","","","","","","",""
"alfa.py-fin2.an","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","an","an, com a língua nos dentes","看 kàn, ver","","","","","","",""
"alfa.py-fin2.en","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","en","ân, com a língua nos dentes","很 hěn, muito","","","","","","",""
"alfa.py-fin2.ang","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","ang","ang, nasal do fundo da boca","上 shàng, em cima","","","","","","",""
"alfa.py-fin2.eng","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","eng","âng, nasal do fundo da boca","朋 péng, amigo","","","","","","",""
"alfa.py-fin2.ong","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","ong","ung","中 zhōng, meio","","","","","","",""
"alfa.py-fin2.er","HSK1","Pinyin: Finais: ai ei ao ou an en ang eng ong er","alfabetização","er","ar com a língua enrolada","二 èr, dois","","","","","","",""
"alfa.py-fin3.ia","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","ia","ia","家 jiā, casa","","","","","","",""
"alfa.py-fin3.ie","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","ie","ié","谢 xiè, agradecer","","","","","","",""
"alfa.py-fin3.iu","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","iu","iou","六 liù, seis","","","","","","",""
"alfa.py-fin3.ian","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","ian","ien","天 tiān, céu, dia","","","","","","",""
"alfa.py-fin3.in","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","in","in","新 xīn, novo","","","","","","",""
"alfa.py-fin3.ing","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","ing","ing","听 tīng, ouvir","","","","","","",""
"alfa.py-fin3.iang","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","iang","iang","想 xiǎng, pensar, querer","","","","","","",""
"alfa.py-fin3.iong","HSK1","Pinyin: Finais com i: ia ie iu ian in ing iang iong","alfabetização","iong","iung","用 yòng, usar","","","","","","",""
"alfa.py-fin4.ua","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","ua","ua","花 huā, flor","","","","","","",""
"alfa.py-fin4.uo","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","uo","uô","多 duō, muito","","","","","","",""
"alfa.py-fin4.ui","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","ui","uei","对 duì, certo","","","","","","",""
"alfa.py-fin4.uan","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","uan","uan","欢 huān, alegre","","","","","","",""
"alfa.py-fin4.un","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","un","uen","春 chūn, primavera","","","","","","",""
"alfa.py-fin4.uang","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","uang","uang","黄 huáng, amarelo","","","","","","",""
"alfa.py-fin4.üe","HSK1","Pinyin: Finais com u e ü: ua uo ui uan un uang üe","alfabetização","üe","üé","学 xué, estudar","","","","","","",""
"cult.z1","","História","nota cultural","","","Uma escrita para muitas falas: Em 221 a.C., o primeiro imperador da dinastia Qin unificou a escrita do império. Desde então, falantes de variedades que não se entendem pela fala, como o mandarim e o cantonês, leem o mesmo texto. O mandarim padrão (普通话, pǔtōnghuà) toma por base a pronúncia de Pequim.","","","","","","",""
"cult.z2","","Língua e sociedade","nota cultural","","","Caracteres simplificados e pinyin: Para ampliar a alfabetização, a China continental adotou caracteres simplificados a partir de 1956 e o pinyin em 1958, romanização criada por uma comissão liderada por Zhou Youguang. Taiwan, Hong Kong e Macau mantêm os caracteres tradicionais. O HSK usa os simplificados.","","","","","","",""
"cult.z3","","Língua e sociedade","nota cultural","","","Nomes e tratamento: O sobrenome vem antes do nome: em 李文, 李 é o sobrenome. Entre colegas é comum 老 ou 小 antes do sobrenome (老王, 小李), conforme a idade. 您 é a forma respeitosa de você, e perguntar 您贵姓？ é o modo polido de pedir o sobrenome.","","","","","","",""
"cult.z4","","Língua e sociedade","nota cultural","","","面子: a face: 面子 (miànzi) é a reputação de uma pessoa diante dos outros. Dar face (给面子) é prestigiar alguém em público; fazer alguém perder a face (让人丢面子) é uma ofensa séria. Recusas diretas são raras por isso: 我考虑一下 (vou pensar) costuma significar não.","","","","","","",""
"cult.z5","","Folclore","nota cultural","","","Chengyu: histórias em quatro caracteres: A maior parte dos 成语 vem de textos clássicos e de episódios históricos. 画蛇添足 (desenhar uma cobra e acrescentar pés) vem do Zhanguo Ce e significa estragar algo por excesso. Usar o chengyu certo é sinal de educação; o HSK os cobra a partir dos níveis intermediários.","","","","","","",""
"cult.z6","","História","nota cultural","","","O chinês clássico (文言文): Até o Movimento de Quatro de Maio, em 1919, escrevia-se em chinês clássico, muito distante da fala. A reforma liderada por Hu Shi e Lu Xun adotou a língua falada (白话) na escrita. As partículas clássicas sobrevivem em provérbios, discursos e documentos oficiais, e por isso entram na faixa HSK 7 a 9.","","","","","","",""
"cult.zf1","","Folclore","nota cultural","","","O zodíaco e o monstro Nian: Os doze animais do 生肖 (shēngxiào) marcam os anos: rato, boi, tigre, coelho, dragão, serpente, cavalo, cabra, macaco, galo, cão e porco. Perguntar 你属什么？ (de que signo você é?) é um modo polido de saber a idade. Segundo a lenda, o monstro 年 (Nián) atacava as aldeias na virada do ano e fugia do vermelho e do barulho: daí os enfeites vermelhos e os fogos do Ano-Novo.","","","","","","",""
"cult.zf2","","Folclore","nota cultural","","","Lendas das festas: A Festa do Meio do Outono lembra Chang'e (嫦娥), que bebeu o elixir da imortalidade e foi viver na lua. O Qixi (七夕) celebra o Vaqueiro e a Tecelã (牛郎织女), separados pela Via Láctea e reunidos uma vez por ano. A Festa do Barco-Dragão (端午节) homenageia o poeta Qu Yuan, e nela se comem zongzi (粽子). A lenda da Serpente Branca (白蛇传) e a dos Amantes Borboleta (梁山伯与祝英台) completam os contos mais conhecidos.","","","","","","",""
"cult.zf3","","Folclore","nota cultural","","","Símbolos, números e cores: O dragão (龙) é benéfico e simbolizava o imperador; os chineses se chamam de 龙的传人, descendentes do dragão. O 8 (八, bā) dá sorte porque lembra 发 (fā, prosperar); o 4 (四, sì) é evitado porque soa como 死 (sǐ, morrer), e muitos prédios não têm 4º andar. O vermelho é a cor da festa e dos envelopes de dinheiro (红包); o branco é a cor do luto.","","","","","","",""
"cult.zf4","","Folclore","nota cultural","","","Os quatro grandes romances: Quatro romances clássicos alimentam provérbios, óperas e séries: Romance dos Três Reinos (三国演义), Margem da Água (水浒传), Jornada ao Oeste (西游记), com o rei macaco Sun Wukong (孙悟空), e O Sonho da Câmara Vermelha (红楼梦). Muitos chengyu vêm deles.","","","","","","",""
"cult.zr1","","Regiões","nota cultural","","","Como a China se divide: A República Popular administra 22 províncias (省), 5 regiões autônomas (Mongólia Interior, Guangxi, Tibete, Ningxia e Xinjiang), 4 municípios sob o governo central (Pequim, Tianjin, Xangai e Chongqing) e 2 regiões administrativas especiais (Hong Kong e Macau); ela reivindica Taiwan como a 23ª província. O país reconhece 56 grupos étnicos, e os han são cerca de 91% da população.","","","","","","",""
"cult.zr2","","Regiões","nota cultural","","","As falas regionais (方言): O que se chama de dialeto são, na prática, línguas que não se entendem entre si pela fala. Os grupos principais são o mandarim (官话), o wu (Xangai), o yue ou cantonês (Guangdong e Hong Kong), o min (Fujian e Taiwan), o hakka (客家), o gan e o xiang. O cantonês tem seis tons ou mais. A escrita comum e o mandarim padrão ligam todos.","","","","","","",""
"cult.zr3","","Regiões","nota cultural","","","Norte e sul: A linha dos montes Qinling e do rio Huai separa duas Chinas. No norte, de trigo, comem-se massas, pães no vapor (馒头) e guioza (饺子); no sul, de arroz, a base é 米饭. Na fala, o norte acrescenta o som r ao fim das palavras (儿化): onde é 哪儿 no norte e 哪里 no sul. O HSK aceita as duas formas.","","","","","","",""
"cult.zr4","","Regiões","nota cultural","","","As oito cozinhas: A tradição fala em oito grandes cozinhas (八大菜系): Shandong (鲁), Sichuan (川), Guangdong (粤), Jiangsu (苏), Fujian (闽), Zhejiang (浙), Hunan (湘) e Anhui (徽). A de Sichuan é conhecida pelo 麻辣 (málà), o ardor que adormece a boca; a cantonesa, pelo dim sum. Perguntar 你吃了吗？ (já comeu?) é um cumprimento, não um convite.","","","","","","",""
"cult.zr5","","Regiões","nota cultural","","","Taiwan, Hong Kong e Macau: Os três usam caracteres tradicionais. Em Taiwan, o mandarim se chama 國語 e as crianças aprendem a ler com o zhuyin (注音), em vez do pinyin. O vocabulário varia: táxi é 出租车 no continente, 計程車 em Taiwan e 的士 em Hong Kong; 土豆 é batata no continente e amendoim em Taiwan. Em Macau, o português é língua oficial ao lado do chinês.","","","","","","",""
"cult.zg1","","Religião","nota cultural","","","Os três ensinamentos (三教): Confucionismo, taoismo e budismo convivem e se misturam. Confúcio (孔子, 551 a 479 a.C.) ensinou a piedade filial (孝), a benevolência (仁) e os ritos (礼), base da hierarquia familiar e social. O taoismo, de Laozi e do Dao De Jing, busca a harmonia com o Dao e pensa em yin e yang. O budismo veio da Índia pela Rota da Seda, por volta do século I; a escola chan deu origem ao zen japonês e ao seon coreano.","","","","","","",""
"cult.zg2","","Religião","nota cultural","","","Antepassados e religiões hoje: O culto aos antepassados atravessa as três tradições: no Qingming (清明节), em abril, as famílias limpam os túmulos e fazem oferendas. O Estado é oficialmente ateu e reconhece cinco religiões: budismo, taoismo, islamismo, catolicismo e protestantismo. O islamismo é a religião dos hui e dos uigures; o budismo tibetano tem tradição própria.","","","","","","",""
"cult.zh1","","História","nota cultural","","","As dinastias em uma linha: Xia, Shang e Zhou na Antiguidade; Qin, que unificou o império em 221 a.C.; Han (206 a.C. a 220 d.C.), de onde vêm os nomes 汉族, 汉字 e 汉语; Tang (618 a 907), auge da poesia, que deu nome aos bairros chineses, 唐人街; Song; Yuan, dos mongóis; Ming; e Qing (1644 a 1912). A República foi proclamada em 1912 e a República Popular em 1949.","","","","","","",""
"cult.zh2","","História","nota cultural","","","Invenções e exames: A tradição chinesa destaca quatro grandes invenções (四大发明): o papel, a imprensa, a pólvora e a bússola. Do ano 605 a 1905, os funcionários do império eram escolhidos por exames (科举) sobre os clássicos. Essa cultura de provas continua no 高考 (gāokǎo), o exame nacional de acesso à universidade, e ajuda a explicar o peso que o HSK tem para quem estuda chinês.","","","","","","",""
```
