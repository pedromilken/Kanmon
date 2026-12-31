# Auditoria do conteúdo de mandarim do Kanmon (parte 2 de 3)

Você vai auditar o material de uma ferramenta de ensino de mandarim para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 181 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 181.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"zh7.g2","HSK5","HSK 5","explicação","之所以…是因为","","Apresenta primeiro o resultado e depois a causa.","","","","","","",""
"zh7.g3.ex0","HSK5","HSK 5","exemplo","他未必知道这件事。","Tā wèibì zhīdào zhè jiàn shì.","Ele não necessariamente sabe disso.","Advérbios de avaliação","","","","","",""
"zh7.g3","HSK5","HSK 5","explicação","Advérbios de avaliação","","未必: não necessariamente. 何必: para quê. 简直: simplesmente. 倒: ao contrário do esperado.","","","","","","",""
"zh7.g4.ex0","HSK5","HSK 5","exemplo","公司成立于2001年。","Gōngsī chénglì yú èr líng líng yī nián.","A empresa foi fundada em 2001.","Marcas do chinês escrito","","","","","",""
"zh7.g4","HSK5","HSK 5","explicação","Marcas do chinês escrito","","将 no lugar de 把, 于 para lugar e tempo (位于, 成立于), 以…为…: tomar algo como.","","","","","","",""
"zh7b.q0","HSK5","HSK 5: lógica do texto","completar","否则","","Vamos logo, senão nos atrasamos: 快走吧，（　）会迟到。","erradas: 从而 | 以及 | 随着","","","","","",""
"zh7b.q1","HSK5","HSK 5: lógica do texto","completar","从而","","Ele estudou muito e, com isso, melhorou as notas: 他努力学习，（　）提高了成绩。","erradas: 否则 | 所谓 | 趁","","","","","",""
"zh7b.q2","HSK5","HSK 5: lógica do texto","completar","以及","","Professores, alunos e também os pais participaram: 老师、学生（　）家长都参加了。","erradas: 否则 | 总之 | 可见","","","","","",""
"zh7b.q3","HSK5","HSK 5: lógica do texto","completar","趁","","Aproveite enquanto é jovem: （　）年轻，多学习。","erradas: 凭 | 随着 | 所谓","","","","","",""
"zh7b.q4","HSK5","HSK 5: lógica do texto","completar","随着","","Com o desenvolvimento da economia: （　）经济的发展，生活越来越好。","erradas: 趁 | 否则 | 以及","","","","","",""
"zh7b.q5","HSK5","HSK 5: lógica do texto","completar","总之","","Em resumo, precisamos nos esforçar: （　），我们要努力。","erradas: 否则 | 从而 | 所谓","","","","","",""
"zh7b.q6","HSK5","HSK 5: lógica do texto","completar","所谓","","O chamado sucesso é não desistir: （　）成功，就是不放弃。","erradas: 可见 | 总之 | 从而","","","","","",""
"zh7b.q7","HSK5","HSK 5: lógica do texto","montar a frase","快走吧 否则 会 迟到","","Vamos logo, senão nos atrasamos.","há outra ordem aceitável?","","","","","",""
"zh7b.q8","HSK5","HSK 5: lógica do texto","montar a frase","趁 年轻 多 学习","","Aproveite enquanto é jovem e estude mais.","há outra ordem aceitável?","","","","","",""
"zh7b.g0.ex0","HSK5","HSK 5: lógica do texto","exemplo","他努力学习，从而提高了成绩。","Tā nǔlì xuéxí, cóng'ér tígāo le chéngjì.","Ele estudou muito e, com isso, melhorou as notas.","从而","","","","","",""
"zh7b.g0","HSK5","HSK 5: lógica do texto","explicação","从而","","E assim, com isso: liga a ação ao resultado que ela produz.","","","","","","",""
"zh7b.g1.ex0","HSK5","HSK 5: lógica do texto","exemplo","快走吧，否则会迟到。","Kuài zǒu ba, fǒuzé huì chídào.","Vamos logo, senão nos atrasamos.","否则","","","","","",""
"zh7b.g1","HSK5","HSK 5: lógica do texto","explicação","否则","","Senão, caso contrário. Na fala: 不然, 要不然.","","","","","","",""
"zh7b.g2.ex0","HSK5","HSK 5: lógica do texto","exemplo","老师、学生以及家长都参加了。","Lǎoshī, xuésheng yǐjí jiāzhǎng dōu cānjiā le.","Professores, alunos e também os pais participaram.","以及","","","","","",""
"zh7b.g2","HSK5","HSK 5: lógica do texto","explicação","以及","","E também, bem como: junta o último item de uma lista, em estilo escrito.","","","","","","",""
"zh7b.g3.ex0","HSK5","HSK 5: lógica do texto","exemplo","所谓成功，就是不放弃。","Suǒwèi chénggōng, jiù shì bú fàngqì.","O chamado sucesso é não desistir.","所谓, 可见 e 总之","","","","","",""
"zh7b.g3.ex1","HSK5","HSK 5: lógica do texto","exemplo","总之，我们要努力。","Zǒngzhī, wǒmen yào nǔlì.","Em resumo, precisamos nos esforçar.","所谓, 可见 e 总之","","","","","",""
"zh7b.g3","HSK5","HSK 5: lógica do texto","explicação","所谓, 可见 e 总之","","所谓: o chamado. 可见: vê-se que. 总之: em resumo.","","","","","","",""
"zh7b.g4.ex0","HSK5","HSK 5: lógica do texto","exemplo","趁年轻，多学习。","Chèn niánqīng, duō xuéxí.","Aproveite enquanto é jovem e estude mais.","趁 e 随着","","","","","",""
"zh7b.g4.ex1","HSK5","HSK 5: lógica do texto","exemplo","随着经济的发展，生活越来越好。","Suízhe jīngjì de fāzhǎn, shēnghuó yuè lái yuè hǎo.","Com o desenvolvimento da economia, a vida melhora cada vez mais.","趁 e 随着","","","","","",""
"zh7b.g4","HSK5","HSK 5: lógica do texto","explicação","趁 e 随着","","趁: aproveitando que. 随着: à medida que, com.","","","","","","",""
"zh8.q0","HSK6","HSK 6","completar","以免","","Saia mais cedo para não se atrasar: 早点儿出发，（　）迟到。","erradas: 以致 | 鉴于 | 至于","","","","","",""
"zh8.q1","HSK6","HSK 6","completar","鉴于","","Em vista da situação atual: （　）目前的情况，会议推迟了。","erradas: 以免 | 无非 | 未免","","","","","",""
"zh8.q2","HSK6","HSK 6","completar","难免","","Ao aprender uma língua é inevitável errar: 学外语（　）会出错。","erradas: 莫非 | 无非 | 固然","","","","","",""
"zh8.q3","HSK6","HSK 6","completar","至于","","Quanto ao preço, falamos depois: （　）价格，我们以后再谈。","erradas: 鉴于 | 以致 | 纵然","","","","","",""
"zh8.q4","HSK6","HSK 6","completar","固然","","O método é bom, é verdade, mas caro demais: 这个办法（　）好，但是太贵了。","erradas: 难免 | 以免 | 莫非","","","","","",""
"zh8.q5","HSK6","HSK 6","completar","所","","A obra dele é querida por todos: 他的作品为大家（　）喜爱。","erradas: 被 | 把 | 以 · nota: 为…所: passiva formal.","","","","","",""
"zh8.q6","HSK6","HSK 6","completar","莫非","","Será que ele esqueceu? （　）他忘了？","erradas: 无非 | 未免 | 难免","","","","","",""
"zh8.q7","HSK6","HSK 6","montar a frase","早点儿 出发 以免 迟到","","Saia mais cedo para não se atrasar.","há outra ordem aceitável?","","","","","",""
"zh8.q8","HSK6","HSK 6","montar a frase","学外语 难免 会 出错","","Ao aprender uma língua é inevitável errar.","há outra ordem aceitável?","","","","","",""
"zh8.g0.ex0","HSK6","HSK 6","exemplo","这个办法固然好，但是太贵了。","Zhège bànfǎ gùrán hǎo, dànshì tài guì le.","O método é bom, é verdade, mas caro demais.","Concessão formal","","","","","",""
"zh8.g0","HSK6","HSK 6","explicação","Concessão formal","","固然…但是: é verdade que, mas. 即便…也 e 纵然…也: ainda que.","","","","","","",""
"zh8.g1.ex0","HSK6","HSK 6","exemplo","鉴于目前的情况，会议推迟了。","Jiànyú mùqián de qíngkuàng, huìyì tuīchí le.","Em vista da situação atual, a reunião foi adiada.","Enquadrar o assunto","","","","","",""
"zh8.g1","HSK6","HSK 6","explicação","Enquadrar o assunto","","鉴于: em vista de. 至于: quanto a. 就…而言: no que diz respeito a.","","","","","","",""
"zh8.g2.ex0","HSK6","HSK 6","exemplo","早点儿出发，以免迟到。","Zǎo diǎnr chūfā, yǐmiǎn chídào.","Saia mais cedo para não se atrasar.","Evitar e provocar","","","","","",""
"zh8.g2","HSK6","HSK 6","explicação","Evitar e provocar","","以免 e 免得: para evitar. 以致 e 致使: a ponto de causar (resultado ruim).","","","","","","",""
"zh8.g3.ex0","HSK6","HSK 6","exemplo","学外语难免会出错。","Xué wàiyǔ nánmiǎn huì chū cuò.","Ao aprender uma língua é inevitável errar.","Advérbios de juízo","","","","","",""
"zh8.g3","HSK6","HSK 6","explicação","Advérbios de juízo","","难免: é inevitável. 未免: um tanto (crítica suave). 无非: nada além de. 莫非: será que.","","","","","","",""
"zh8.g4.ex0","HSK6","HSK 6","exemplo","他的作品为大家所喜爱。","Tā de zuòpǐn wéi dàjiā suǒ xǐ'ài.","A obra dele é querida por todos.","Passiva formal","","","","","",""
"zh8.g4","HSK6","HSK 6","explicação","Passiva formal","","为…所 + verbo: passiva literária. 受到 e 遭到 + substantivo: receber, sofrer.","","","","","","",""
"zh8b.q0","HSK6","HSK 6: argumentação","completar","不妨","","Não custa experimentar: 你（　）试一试。","erradas: 何尝 | 反而 | 倘若","","","","","",""
"zh8b.q1","HSK6","HSK 6: argumentação","completar","何尝","","E eu por acaso não quero ir? 我（　）不想去？","erradas: 不妨 | 反而 | 假如","","","","","",""
"zh8b.q2","HSK6","HSK 6: argumentação","completar","归根结底","","No fim das contas, é uma questão de atitude: （　），这是态度问题。","erradas: 倘若 | 反而 | 不妨","","","","","",""
"zh8b.q3","HSK6","HSK 6: argumentação","completar","倘若","","Se chover amanhã, o evento será cancelado: （　）明天下雨，活动就取消。","erradas: 反而 | 不妨 | 何尝","","","","","",""
"zh8b.q4","HSK6","HSK 6: argumentação","completar","反而","","Tomei o remédio e, pelo contrário, piorei: 吃了药，病（　）更重了。","erradas: 从而 | 倘若 | 不妨","","","","","",""
"zh8b.q5","HSK6","HSK 6: argumentação","completar","与其说","","Mais do que inteligente, ele é esforçado: （　）他聪明，不如说他努力。","erradas: 换句话说 | 归根结底 | 由此可见","","","","","",""
"zh8b.q6","HSK6","HSK 6: argumentação","completar","换句话说","","Em outras palavras, ele não vem mais: （　），他不来了。","erradas: 倘若 | 何尝 | 反而","","","","","",""
"zh8b.q7","HSK6","HSK 6: argumentação","montar a frase","你 不妨 试一试","","Não custa experimentar.","há outra ordem aceitável?","","","","","",""
"zh8b.q8","HSK6","HSK 6: argumentação","montar a frase","倘若 明天下雨 活动 就取消","","Se chover amanhã, o evento será cancelado.","há outra ordem aceitável?","","","","","",""
"zh8b.g0.ex0","HSK6","HSK 6: argumentação","exemplo","与其说他聪明，不如说他努力。","Yǔqí shuō tā cōngming, bùrú shuō tā nǔlì.","Mais do que inteligente, ele é esforçado.","与其说…不如说","","","","","",""
"zh8b.g0","HSK6","HSK 6: argumentação","explicação","与其说…不如说","","Mais do que A, o certo é dizer B.","","","","","","",""
"zh8b.g1.ex0","HSK6","HSK 6: argumentação","exemplo","你不妨试一试。","Nǐ bùfáng shì yi shì.","Não custa experimentar.","不妨 e 何尝","","","","","",""
"zh8b.g1.ex1","HSK6","HSK 6: argumentação","exemplo","我何尝不想去？","Wǒ hécháng bù xiǎng qù?","E eu por acaso não quero ir?","不妨 e 何尝","","","","","",""
"zh8b.g1","HSK6","HSK 6: argumentação","explicação","不妨 e 何尝","","不妨: não custa, que tal. 何尝 em pergunta retórica: e por acaso não?","","","","","","",""
"zh8b.g2.ex0","HSK6","HSK 6: argumentação","exemplo","归根结底，这是态度问题。","Guīgēn jiédǐ, zhè shì tàidu wèntí.","No fim das contas, é uma questão de atitude.","归根结底, 换句话说 e 由此可见","","","","","",""
"zh8b.g2.ex1","HSK6","HSK 6: argumentação","exemplo","换句话说，他不来了。","Huàn jù huà shuō, tā bù lái le.","Em outras palavras, ele não vem mais.","归根结底, 换句话说 e 由此可见","","","","","",""
"zh8b.g2","HSK6","HSK 6: argumentação","explicação","归根结底, 换句话说 e 由此可见","","归根结底: no fim das contas. 换句话说: em outras palavras. 由此可见: daí se vê.","","","","","","",""
"zh8b.g3.ex0","HSK6","HSK 6: argumentação","exemplo","倘若明天下雨，活动就取消。","Tǎngruò míngtiān xià yǔ, huódòng jiù qǔxiāo.","Se chover amanhã, o evento será cancelado.","倘若 e 假如","","","","","",""
"zh8b.g3","HSK6","HSK 6: argumentação","explicação","倘若 e 假如","","倘若: se, caso (registro escrito). 假如: se, caso (neutro, também na fala).","","","","","","",""
"zh8b.g4.ex0","HSK6","HSK 6: argumentação","exemplo","吃了药，病反而更重了。","Chī le yào, bìng fǎn'ér gèng zhòng le.","Tomei o remédio e, pelo contrário, a doença piorou.","反而","","","","","",""
"zh8b.g4","HSK6","HSK 6: argumentação","explicação","反而","","Pelo contrário: o resultado é o oposto do esperado.","","","","","","",""
"zh9.q0","HSK79","HSK 7 a 9","completar","无不","","Todos os presentes, sem exceção, elogiaram: 在场的人（　）称赞。","erradas: 姑且 | 况且 | 反之","","","","","",""
"zh9.q1","HSK79","HSK 7 a 9","completar","不可","","Tem de ser você: 这件事非你去（　）。","erradas: 不免 | 不如 | 不仅 · nota: 非…不可 é dupla negação.","","","","","",""
"zh9.q2","HSK79","HSK 7 a 9","completar","何况","","Nem um adulto consegue, quanto mais uma criança: 大人都搬不动，（　）孩子呢？","erradas: 姑且 | 诚然 | 反之","","","","","",""
"zh9.q3","HSK79","HSK 7 a 9","completar","诚然","","É certo que ele se esforça, mas o método está errado: （　）他很努力，可是方法不对。","erradas: 何况 | 姑且 | 无不","","","","","",""
"zh9.q4","HSK79","HSK 7 a 9","completar","则","","Estudar sem refletir é inútil: 学而不思（　）罔。","erradas: 之 | 者 | 所","","","","","",""
"zh9.q5","HSK79","HSK 7 a 9","completar","姑且","","Por ora, vamos acreditar nele uma vez: 我们（　）相信他一次。","erradas: 何况 | 无不 | 反之","","","","","",""
"zh9.q6","HSK79","HSK 7 a 9","completar","予以","","Solicita-se aprovação (documento oficial): 请（　）批准。","erradas: 把 | 被 | 让","","","","","",""
"zh9.q7","HSK79","HSK 7 a 9","montar a frase","在场的人 无不 称赞","","Todos os presentes, sem exceção, elogiaram.","há outra ordem aceitável?","","","","","",""
"zh9.q8","HSK79","HSK 7 a 9","montar a frase","这件事 非 你去 不可","","Tem de ser você a ir.","há outra ordem aceitável?","","","","","",""
"zh9.g0.ex0","HSK79","HSK 7 a 9","exemplo","学而不思则罔。","Xué ér bù sī zé wǎng.","Estudar sem refletir é inútil (Analectos).","Partículas clássicas ainda vivas","","","","","",""
"zh9.g0","HSK79","HSK 7 a 9","explicação","Partículas clássicas ainda vivas","","之 (de), 其 (seu, isso), 者 (aquele que), 所 (o que se), 乃 (é, então), 亦 (também), 则 (então).","","","","","","",""
"zh9.g1.ex0","HSK79","HSK 7 a 9","exemplo","在场的人无不称赞。","Zàichǎng de rén wú bù chēngzàn.","Todos os presentes, sem exceção, elogiaram.","Dupla negação e totalidade","","","","","",""
"zh9.g1","HSK79","HSK 7 a 9","explicação","Dupla negação e totalidade","","非…不可: tem de ser. 无不 e 莫不: sem exceção. 凡是…皆: todo aquele que.","","","","","","",""
"zh9.g2.ex0","HSK79","HSK 7 a 9","exemplo","大人都搬不动，何况孩子呢？","Dàrén dōu bān bu dòng, hékuàng háizi ne?","Nem um adulto consegue carregar, quanto mais uma criança.","Conectores de alto registro","","","","","",""
"zh9.g2","HSK79","HSK 7 a 9","explicação","Conectores de alto registro","","何况: quanto mais. 况且: além do mais. 诚然: é certo que. 姑且: por ora. 反之: do contrário.","","","","","","",""
"zh9.g3.ex0","HSK79","HSK 7 a 9","exemplo","读万卷书，行万里路。","Dú wàn juàn shū, xíng wàn lǐ lù.","Ler dez mil livros, viajar dez mil li.","Figuras de retórica","","","","","",""
"zh9.g3","HSK79","HSK 7 a 9","explicação","Figuras de retórica","","排比 (paralelismo de três ou mais membros), 对偶 (pares simétricos) e 反问 (pergunta retórica) estruturam discursos e ensaios.","","","","","","",""
"zh9.g4.ex0","HSK79","HSK 7 a 9","exemplo","请予以批准。","Qǐng yǔyǐ pīzhǔn.","Solicita-se aprovação (documento oficial).","Três registros","","","","","",""
"zh9.g4","HSK79","HSK 7 a 9","explicação","Três registros","","口语 (fala), 书面语 (escrita) e 公文 (documento oficial) usam vocabulário diferente para a mesma ideia: 买 e 购买, 给 e 给予, 看 e 阅读.","","","","","","",""
"zh9b.q0","HSK79","HSK 7 a 9: expressões fixas","completar","半途而废","","Desistir no meio do caminho:","erradas: 一举两得 | 画蛇添足 | 守株待兔","","","","","",""
"zh9b.q1","HSK79","HSK 7 a 9: expressões fixas","completar","画蛇添足","","Estragar algo por acrescentar o desnecessário:","erradas: 半途而废 | 一举两得 | 守株待兔","","","","","",""
"zh9b.q2","HSK79","HSK 7 a 9: expressões fixas","completar","守株待兔","","Contar com a sorte, sem esforço:","erradas: 画蛇添足 | 半途而废 | 一举两得","","","","","",""
"zh9b.q3","HSK79","HSK 7 a 9: expressões fixas","completar","堪称","","Esta obra pode ser chamada de clássico: 这部作品（　）经典。","erradas: 予以 | 加以 | 与否","","","","","",""
"zh9b.q4","HSK79","HSK 7 a 9: expressões fixas","completar","加以","","Proceder à análise desta questão: 对这个问题（　）分析。","erradas: 堪称 | 之际 | 可谓","","","","","",""
"zh9b.q5","HSK79","HSK 7 a 9: expressões fixas","completar","与否","","O sucesso ou não depende do esforço: 成功（　），取决于努力。","erradas: 之际 | 加以 | 堪称","","","","","",""
"zh9b.q6","HSK79","HSK 7 a 9: expressões fixas","completar","而","","Esforçar-se pela paz: 为和平（　）努力。","erradas: 则 | 乃 | 亦","","","","","",""
"zh9b.q7","HSK79","HSK 7 a 9: expressões fixas","montar a frase","他 聪明 而 勤奋","","Ele é inteligente e diligente.","há outra ordem aceitável? · já aceitas também: 他 勤奋 而 聪明","","","","","",""
"zh9b.q8","HSK79","HSK 7 a 9: expressões fixas","montar a frase","新年之际 祝您 健康","","Por ocasião do Ano-Novo, desejo-lhe saúde.","há outra ordem aceitável?","","","","","",""
"zh9b.g0.ex0","HSK79","HSK 7 a 9: expressões fixas","exemplo","这样做可谓一举两得。","Zhèyàng zuò kěwèi yì jǔ liǎng dé.","Fazer assim é, pode-se dizer, ganhar duas vezes com um gesto.","Quatro chengyu frequentes","","","","","",""
"zh9b.g0","HSK79","HSK 7 a 9: expressões fixas","explicação","Quatro chengyu frequentes","","一举两得: um gesto, dois ganhos. 半途而废: desistir no meio do caminho. 画蛇添足: desenhar pés na cobra, estragar por acréscimo desnecessário. 守株待兔: esperar a lebre junto ao toco, contar com a sorte sem esforço.","","","","","","",""
"zh9b.g1.ex0","HSK79","HSK 7 a 9: expressões fixas","exemplo","他聪明而勤奋。","Tā cōngming ér qínfèn.","Ele é inteligente e diligente.","而","","","","","",""
"zh9b.g1.ex1","HSK79","HSK 7 a 9: expressões fixas","exemplo","为和平而努力。","Wèi hépíng ér nǔlì.","Esforçar-se pela paz.","而","","","","","",""
"zh9b.g1","HSK79","HSK 7 a 9: expressões fixas","explicação","而","","Liga adjetivos (e), marca contraste (mas) ou une finalidade ao verbo (为…而…).","","","","","","",""
"zh9b.g2.ex0","HSK79","HSK 7 a 9: expressões fixas","exemplo","对这个问题加以分析。","Duì zhège wèntí jiāyǐ fēnxī.","Proceder à análise desta questão.","予以 e 加以","","","","","",""
"zh9b.g2.ex1","HSK79","HSK 7 a 9: expressões fixas","exemplo","申请已予以批准。","Shēnqǐng yǐ yǔyǐ pīzhǔn.","O pedido foi aprovado.","予以 e 加以","","","","","",""
"zh9b.g2","HSK79","HSK 7 a 9: expressões fixas","explicação","予以 e 加以","","Verbos de apoio da escrita formal, seguidos de um verbo de duas sílabas: 予以 = dar, conceder (予以批准, aprovar; 予以支持, dar apoio); 加以 = aplicar, proceder a (加以分析, proceder à análise).","","","","","","",""
"zh9b.g3.ex0","HSK79","HSK 7 a 9: expressões fixas","exemplo","这部作品堪称经典。","Zhè bù zuòpǐn kānchēng jīngdiǎn.","Esta obra pode ser chamada de clássico.","堪称 e 可谓","","","","","",""
"zh9b.g3","HSK79","HSK 7 a 9: expressões fixas","explicação","堪称 e 可谓","","堪称: pode ser chamado de. 可谓: pode-se dizer que.","","","","","","",""
"zh9b.g4.ex0","HSK79","HSK 7 a 9: expressões fixas","exemplo","成功与否，取决于努力。","Chénggōng yǔfǒu, qǔjué yú nǔlì.","O sucesso ou não depende do esforço.","与否 e 之际","","","","","",""
"zh9b.g4.ex1","HSK79","HSK 7 a 9: expressões fixas","exemplo","新年之际，祝您健康。","Xīnnián zhījì, zhù nín jiànkāng.","Por ocasião do Ano-Novo, desejo-lhe saúde.","与否 e 之际","","","","","",""
"zh9b.g4","HSK79","HSK 7 a 9: expressões fixas","explicação","与否 e 之际","","与否: ou não. 之际: por ocasião de.","","","","","","",""
"dlg0.0","HSK1","Conhecendo alguém","diálogo","你好！你叫什么名字？","Nǐ hǎo! Nǐ jiào shénme míngzi?","Olá! Como você se chama?","fala A","","","","","",""
"dlg0.1","HSK1","Conhecendo alguém","diálogo","我叫佩德罗。你呢？","Wǒ jiào Pèidéluó. Nǐ ne?","Eu me chamo Pedro. E você?","fala B","","","","","",""
"dlg0.2","HSK1","Conhecendo alguém","diálogo","我叫李文。你是哪国人？","Wǒ jiào Lǐ Wén. Nǐ shì nǎ guó rén?","Eu me chamo Li Wen. De que país você é?","fala A","","","","","",""
"dlg0.3","HSK1","Conhecendo alguém","diálogo","我是巴西人。","Wǒ shì Bāxī rén.","Sou brasileiro.","fala B","","","","","",""
"dlg0.4","HSK1","Conhecendo alguém","diálogo","你是学生吗？","Nǐ shì xuésheng ma?","Você é estudante?","fala A","","","","","",""
"dlg0.5","HSK1","Conhecendo alguém","diálogo","是，我是大学生。","Shì, wǒ shì dàxuéshēng.","Sim, sou universitário.","fala B","","","","","",""
"dlg1.0","HSK1","Pedindo um chá com leite","diálogo","你好，你要什么？","Nǐ hǎo, nǐ yào shénme?","Olá, o que você vai querer?","fala A","","","","","",""
"dlg1.1","HSK1","Pedindo um chá com leite","diálogo","我要一杯奶茶。","Wǒ yào yì bēi nǎichá.","Quero um chá com leite.","fala B","","","","","",""
"dlg1.2","HSK1","Pedindo um chá com leite","diálogo","大杯还是小杯？","Dà bēi háishi xiǎo bēi?","Grande ou pequeno?","fala A","","","","","",""
"dlg1.3","HSK1","Pedindo um chá com leite","diálogo","大杯。多少钱？","Dà bēi. Duōshao qián?","Grande. Quanto custa?","fala B","","","","","",""
"dlg1.4","HSK1","Pedindo um chá com leite","diálogo","十五块。","Shíwǔ kuài.","Quinze yuans.","fala A","","","","","",""
"dlg1.5","HSK1","Pedindo um chá com leite","diálogo","给你。谢谢！","Gěi nǐ. Xièxie!","Aqui está. Obrigado!","fala B","","","","","",""
"dlg2.0","HSK1","Plano para o fim de semana","diálogo","周末你想做什么？","Zhōumò nǐ xiǎng zuò shénme?","O que você quer fazer no fim de semana?","fala A","","","","","",""
"dlg2.1","HSK1","Plano para o fim de semana","diálogo","我想去看电影。你去过那个电影院吗？","Wǒ xiǎng qù kàn diànyǐng. Nǐ qù guo nàge diànyǐngyuàn ma?","Quero ir ao cinema. Você já foi àquele cinema?","fala B","","","","","",""
"dlg2.2","HSK1","Plano para o fim de semana","diálogo","去过，离这儿很近。","Qù guo, lí zhèr hěn jìn.","Já fui, fica bem perto daqui.","fala A","","","","","",""
"dlg2.3","HSK1","Plano para o fim de semana","diálogo","那我们一起去吧。","Nà wǒmen yìqǐ qù ba.","Então vamos juntos.","fala B","","","","","",""
"dlg2.4","HSK1","Plano para o fim de semana","diálogo","好，几点见？","Hǎo, jǐ diǎn jiàn?","Certo, a que horas nos encontramos?","fala A","","","","","",""
"dlg2.5","HSK1","Plano para o fim de semana","diálogo","下午三点，在学校门口见。","Xiàwǔ sān diǎn, zài xuéxiào ménkǒu jiàn.","Às 3h da tarde, na entrada da escola.","fala B","","","","","",""
"deck.hanzi.我","HSK1","Caracteres do nível 1","sinal","我","wǒ","eu","","","","","","",""
"deck.hanzi.你","HSK1","Caracteres do nível 1","sinal","你","nǐ","você","","","","","","",""
"deck.hanzi.他","HSK1","Caracteres do nível 1","sinal","他","tā","ele","","","","","","",""
"deck.hanzi.她","HSK1","Caracteres do nível 1","sinal","她","tā","ela","","","","","","",""
"deck.hanzi.们","HSK1","Caracteres do nível 1","sinal","们","men","plural de pessoas","","","","","","",""
"deck.hanzi.是","HSK1","Caracteres do nível 1","sinal","是","shì","ser","","","","","","",""
"deck.hanzi.不","HSK1","Caracteres do nível 1","sinal","不","bù","não","","","","","","",""
"deck.hanzi.有","HSK1","Caracteres do nível 1","sinal","有","yǒu","ter","","","","","","",""
"deck.hanzi.在","HSK1","Caracteres do nível 1","sinal","在","zài","estar em","","","","","","",""
"deck.hanzi.人","HSK1","Caracteres do nível 1","sinal","人","rén","pessoa","","","","","","",""
"deck.hanzi.中","HSK1","Caracteres do nível 1","sinal","中","zhōng","meio","","","","","","",""
"deck.hanzi.国","HSK1","Caracteres do nível 1","sinal","国","guó","país","","","","","","",""
"deck.hanzi.大","HSK1","Caracteres do nível 1","sinal","大","dà","grande","","","","","","",""
"deck.hanzi.小","HSK1","Caracteres do nível 1","sinal","小","xiǎo","pequeno","","","","","","",""
"deck.hanzi.好","HSK1","Caracteres do nível 1","sinal","好","hǎo","bom","","","","","","",""
"deck.hanzi.学","HSK1","Caracteres do nível 1","sinal","学","xué","estudar","","","","","","",""
"deck.hanzi.生","HSK1","Caracteres do nível 1","sinal","生","shēng","nascer, aluno","","","","","","",""
"deck.hanzi.老","HSK1","Caracteres do nível 1","sinal","老","lǎo","velho","","","","","","",""
"deck.hanzi.师","HSK1","Caracteres do nível 1","sinal","师","shī","mestre","","","","","","",""
"deck.hanzi.文","HSK1","Caracteres do nível 1","sinal","文","wén","escrita","","","","","","",""
"deck.hanzi.叫","HSK1","Caracteres do nível 1","sinal","叫","jiào","chamar-se","","","","","","",""
"deck.hanzi.吗","HSK1","Caracteres do nível 1","sinal","吗","ma","partícula de pergunta","","","","","","",""
"deck.hanzi.的","HSK1","Caracteres do nível 1","sinal","的","de","partícula de posse","","","","","","",""
"deck.hanzi.了","HSK1","Caracteres do nível 1","sinal","了","le","partícula de mudança","","","","","","",""
"deck.hanzi.很","HSK1","Caracteres do nível 1","sinal","很","hěn","muito","","","","","","",""
"deck.hanzi.想","HSK1","Caracteres do nível 1","sinal","想","xiǎng","querer","","","","","","",""
"deck.hanzi.去","HSK1","Caracteres do nível 1","sinal","去","qù","ir","","","","","","",""
"deck.hanzi.来","HSK1","Caracteres do nível 1","sinal","来","lái","vir","","","","","","",""
"deck.hanzi.吃","HSK1","Caracteres do nível 1","sinal","吃","chī","comer","","","","","","",""
"deck.hanzi.喝","HSK1","Caracteres do nível 1","sinal","喝","hē","beber","","","","","","",""
"deck.hanzi.看","HSK1","Caracteres do nível 1","sinal","看","kàn","ver","","","","","","",""
"deck.hanzi.说","HSK1","Caracteres do nível 1","sinal","说","shuō","falar","","","","","","",""
"deck.hanzi.今","HSK1","Caracteres do nível 1","sinal","今","jīn","atual","","","","","","",""
"deck.hanzi.天","HSK1","Caracteres do nível 1","sinal","天","tiān","dia, céu","","","","","","",""
"deck.hanzi.年","HSK1","Caracteres do nível 1","sinal","年","nián","ano","","","","","","",""
"deck.hanzi.月","HSK1","Caracteres do nível 1","sinal","月","yuè","mês","","","","","","",""
"deck.hanzi.日","HSK1","Caracteres do nível 1","sinal","日","rì","dia","","","","","","",""
"deck.hanzi.家","HSK1","Caracteres do nível 1","sinal","家","jiā","casa","","","","","","",""
"deck.hanzi.钱","HSK1","Caracteres do nível 1","sinal","钱","qián","dinheiro","","","","","","",""
"deck.hanzi.多","HSK1","Caracteres do nível 1","sinal","多","duō","muito, quanto","","","","","","",""
"deck.voc.你好","HSK1","Vocabulário básico","palavra","你好","nǐ hǎo","olá","","","","","","",""
"deck.voc.谢谢","HSK1","Vocabulário básico","palavra","谢谢","xièxie","obrigado","","","","","","",""
"deck.voc.再见","HSK1","Vocabulário básico","palavra","再见","zàijiàn","tchau","","","","","","",""
"deck.voc.老师","HSK1","Vocabulário básico","palavra","老师","lǎoshī","professor","","","","","","",""
"deck.voc.学生","HSK1","Vocabulário básico","palavra","学生","xuésheng","estudante","","","","","","",""
"deck.voc.朋友","HSK1","Vocabulário básico","palavra","朋友","péngyou","amigo","","","","","","",""
"deck.voc.中国","HSK1","Vocabulário básico","palavra","中国","Zhōngguó","China","","","","","","",""
"deck.voc.巴西","HSK1","Vocabulário básico","palavra","巴西","Bāxī","Brasil","","","","","","",""
"deck.voc.中文","HSK1","Vocabulário básico","palavra","中文","Zhōngwén","língua chinesa","","","","","","",""
"deck.voc.名字","HSK1","Vocabulário básico","palavra","名字","míngzi","nome","","","","","","",""
"deck.voc.今天","HSK1","Vocabulário básico","palavra","今天","jīntiān","hoje","","","","","","",""
"deck.voc.明天","HSK1","Vocabulário básico","palavra","明天","míngtiān","amanhã","","","","","","",""
"deck.voc.昨天","HSK1","Vocabulário básico","palavra","昨天","zuótiān","ontem","","","","","","",""
"deck.voc.现在","HSK1","Vocabulário básico","palavra","现在","xiànzài","agora","","","","","","",""
"deck.voc.学校","HSK1","Vocabulário básico","palavra","学校","xuéxiào","escola","","","","","","",""
"deck.voc.医院","HSK1","Vocabulário básico","palavra","医院","yīyuàn","hospital","","","","","","",""
```
