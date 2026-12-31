# Auditoria do conteúdo de mandarim do Kanmon (parte 1 de 3)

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
"zh1.q0","HSK1","HSK 1: a frase básica","completar","吗","","你是中国人（　）？","erradas: 呢 | 的 | 了","","","","","",""
"zh1.q1","HSK1","HSK 1: a frase básica","completar","呢","","我很好，你（　）？","erradas: 吗 | 吧 | 的","","","","","",""
"zh1.q2","HSK1","HSK 1: a frase básica","completar","的","","这是我（　）手机。","erradas: 了 | 是 | 有","","","","","",""
"zh1.q3","HSK1","HSK 1: a frase básica","completar","我没有手机。","","Negação correta de 我有手机:","erradas: 我不有手机。 | 我有不手机。 | 我没是手机。 · nota: 有 se nega com 没.","","","","","",""
"zh1.q4","HSK1","HSK 1: a frase básica","completar","本","","三（　）书","erradas: 个 | 杯 | 块 · nota: 本 conta livros.","","","","","",""
"zh1.q5","HSK1","HSK 1: a frase básica","completar","两个孩子","","Como se diz dois filhos?","erradas: 二个孩子 | 两孩子 | 二孩子个 · nota: Antes de classificador usa-se 两.","","","","","",""
"zh1.q6","HSK1","HSK 1: a frase básica","montar a frase","我 不 是 老师","","Eu não sou professor.","há outra ordem aceitável?","","","","","",""
"zh1.q7","HSK1","HSK 1: a frase básica","montar a frase","你 叫 什么 名字","","Como você se chama?","há outra ordem aceitável? · já aceitas também: 你 名字 叫 什么","","","","","",""
"zh1.g0.ex0","HSK1","HSK 1: a frase básica","exemplo","我是巴西人。","Wǒ shì Bāxī rén.","Eu sou brasileiro.","Ordem da frase","","","","","",""
"zh1.g0.ex1","HSK1","HSK 1: a frase básica","exemplo","我不是老师。","Wǒ bú shì lǎoshī.","Eu não sou professor.","Ordem da frase","","","","","",""
"zh1.g0","HSK1","HSK 1: a frase básica","explicação","Ordem da frase","","Sujeito, verbo, objeto, como em português. O verbo não se flexiona. A negação com 不 vem antes do verbo.","","","","","","",""
"zh1.g1.ex0","HSK1","HSK 1: a frase básica","exemplo","你是学生吗？","Nǐ shì xuésheng ma?","Você é estudante?","吗 e 呢","","","","","",""
"zh1.g1.ex1","HSK1","HSK 1: a frase básica","exemplo","我很好，你呢？","Wǒ hěn hǎo, nǐ ne?","Estou bem, e você?","吗 e 呢","","","","","",""
"zh1.g1","HSK1","HSK 1: a frase básica","explicação","吗 e 呢","","吗 no fim transforma a frase em pergunta de sim ou não. 呢 devolve a pergunta: e você?","","","","","","",""
"zh1.g2.ex0","HSK1","HSK 1: a frase básica","exemplo","这是我的手机。","Zhè shì wǒ de shǒujī.","Este é o meu celular.","的 e 有","","","","","",""
"zh1.g2.ex1","HSK1","HSK 1: a frase básica","exemplo","我没有孩子。","Wǒ méiyǒu háizi.","Não tenho filhos.","的 e 有","","","","","",""
"zh1.g2","HSK1","HSK 1: a frase básica","explicação","的 e 有","","的 marca posse: dono + 的 + coisa. 有 é ter; sua negação é 没有, nunca 不有.","","","","","","",""
"zh1.g3.ex0","HSK1","HSK 1: a frase básica","exemplo","我有两个孩子。","Wǒ yǒu liǎng ge háizi.","Tenho dois filhos.","Classificadores","","","","","",""
"zh1.g3.ex1","HSK1","HSK 1: a frase básica","exemplo","一杯茶","yì bēi chá","um copo de chá","Classificadores","","","","","",""
"zh1.g3","HSK1","HSK 1: a frase básica","explicação","Classificadores","","Entre o número e o substantivo entra um classificador: 个 é o geral, 杯 para copos, 本 para livros, 块 para dinheiro. Dois, antes de classificador, é 两.","","","","","","",""
"zh2.q0","HSK1","HSK 1: tempo, lugar e vontade","completar","会","","我（　）说中文。 [aprendi]","erradas: 想 | 要 | 在","","","","","",""
"zh2.q1","HSK1","HSK 1: tempo, lugar e vontade","completar","可以","","这儿（　）打电话吗？ [é permitido?]","erradas: 会 | 想 | 太","","","","","",""
"zh2.q2","HSK1","HSK 1: tempo, lugar e vontade","completar","了","","太贵（　）！","erradas: 吗 | 的 | 呢","","","","","",""
"zh2.q3","HSK1","HSK 1: tempo, lugar e vontade","completar","我明天在学校学习。","","Qual ordem está correta?","erradas: 我学习在学校明天。 | 我在学校学习明天。 | 明天学习我在学校。 · nota: Tempo e lugar vêm antes do verbo.","","","","","",""
"zh2.q4","HSK1","HSK 1: tempo, lugar e vontade","completar","都","","我们（　）是学生。 [todos]","erradas: 也 | 很 | 太 · nota: 也 seria também.","","","","","",""
"zh2.q5","HSK1","HSK 1: tempo, lugar e vontade","montar a frase","我 晚上 六点半 下班","","Saio do trabalho às 6h30 da noite.","há outra ordem aceitável? · já aceitas também: 晚上 我 六点半 下班","","","","","",""
"zh2.q6","HSK1","HSK 1: tempo, lugar e vontade","montar a frase","我爸爸 也 在 医院 工作","","Meu pai também trabalha no hospital.","há outra ordem aceitável?","","","","","",""
"zh2.q7","HSK1","HSK 1: tempo, lugar e vontade","montar a frase","我 看 了 一个 电影","","Assisti a um filme.","há outra ordem aceitável?","","","","","",""
"zh2.g0.ex0","HSK1","HSK 1: tempo, lugar e vontade","exemplo","我明天上午在学校学习。","Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.","Amanhã de manhã estudo na escola.","Tempo e lugar antes do verbo","","","","","",""
"zh2.g0","HSK1","HSK 1: tempo, lugar e vontade","explicação","Tempo e lugar antes do verbo","","A ordem básica é sujeito + tempo + lugar + verbo, mas o tempo também pode abrir a frase, antes do sujeito (ex.: 明天我在学校学习). Tempo e lugar normalmente vêm antes do verbo; há exceções, como 住 + 在 + lugar (ex.: 我住在北京).","","","","","","",""
"zh2.g1.ex0","HSK1","HSK 1: tempo, lugar e vontade","exemplo","我会说中文。","Wǒ huì shuō Zhōngwén.","Sei falar chinês.","会, 想, 能, 要, 可以","","","","","",""
"zh2.g1.ex1","HSK1","HSK 1: tempo, lugar e vontade","exemplo","这儿可以打电话吗？","Zhèr kěyǐ dǎ diànhuà ma?","Pode telefonar aqui?","会, 想, 能, 要, 可以","","","","","",""
"zh2.g1","HSK1","HSK 1: tempo, lugar e vontade","explicação","会, 想, 能, 要, 可以","","会: saber fazer, porque aprendeu. 想: ter vontade. 能: ter condição. 要: querer com decisão; pedir. 可以: ser permitido.","","","","","","",""
"zh2.g2.ex0","HSK1","HSK 1: tempo, lugar e vontade","exemplo","昨天下雪了。","Zuótiān xià xuě le.","Ontem nevou.","了","","","","","",""
"zh2.g2.ex1","HSK1","HSK 1: tempo, lugar e vontade","exemplo","我看了一个电影。","Wǒ kàn le yí ge diànyǐng.","Assisti a um filme.","了","","","","","",""
"zh2.g2.ex2","HSK1","HSK 1: tempo, lugar e vontade","exemplo","太贵了！","Tài guì le!","Caro demais!","了","","","","","",""
"zh2.g2","HSK1","HSK 1: tempo, lugar e vontade","explicação","了","","No fim da frase, 了 marca mudança de situação. Depois do verbo, marca ação concluída. 太…了 intensifica.","","","","","","",""
"zh2.g3.ex0","HSK1","HSK 1: tempo, lugar e vontade","exemplo","我爸爸在医院工作。","Wǒ bàba zài yīyuàn gōngzuò.","Meu pai trabalha no hospital.","在 e 正在","","","","","",""
"zh2.g3.ex1","HSK1","HSK 1: tempo, lugar e vontade","exemplo","我在看书呢。","Wǒ zài kàn shū ne.","Estou lendo.","在 e 正在","","","","","",""
"zh2.g3","HSK1","HSK 1: tempo, lugar e vontade","explicação","在 e 正在","","在 + lugar localiza. 在 ou 正在 antes do verbo indica ação em andamento.","","","","","","",""
"zh3.q0","HSK2","HSK 2: experiência e comparação","completar","过","","我去（　）北京。 [experiência]","erradas: 着 | 的 | 得","","","","","",""
"zh3.q1","HSK2","HSK 2: experiência e comparação","completar","比","","今天（　）昨天冷。","erradas: 没 | 离 | 最","","","","","",""
"zh3.q2","HSK2","HSK 2: experiência e comparação","completar","离","","我家（　）大学很近。","erradas: 比 | 从 | 在","","","","","",""
"zh3.q3","HSK2","HSK 2: experiência e comparação","completar","因为","","（　）下雨，所以我没去。","erradas: 虽然 | 但是 | 还是","","","","","",""
"zh3.q4","HSK2","HSK 2: experiência e comparação","completar","他没有我高。","","Qual frase está correta?","erradas: 他不比高我。 | 他没有高我。 | 他比我不高很。","","","","","",""
"zh3.q5","HSK2","HSK 2: experiência e comparação","completar","还是","","你喝茶（　）喝咖啡？","erradas: 或者 | 因为 | 比 · nota: Em pergunta de alternativa usa-se 还是.","","","","","",""
"zh3.q6","HSK2","HSK 2: experiência e comparação","montar a frase","这里 比 北京 冷 多了","","Aqui é muito mais frio que em Pequim.","há outra ordem aceitável?","","","","","",""
"zh3.q7","HSK2","HSK 2: experiência e comparação","montar a frase","我 最 喜欢 吃 中国菜","","O que eu mais gosto é de comer comida chinesa.","há outra ordem aceitável?","","","","","",""
"zh3.g0.ex0","HSK2","HSK 2: experiência e comparação","exemplo","我去过北京。","Wǒ qù guo Běijīng.","Já fui a Pequim.","过: já fiz alguma vez","","","","","",""
"zh3.g0.ex1","HSK2","HSK 2: experiência e comparação","exemplo","我没吃过北京烤鸭。","Wǒ méi chī guo Běijīng kǎoyā.","Nunca comi pato de Pequim.","过: já fiz alguma vez","","","","","",""
"zh3.g0","HSK2","HSK 2: experiência e comparação","explicação","过: já fiz alguma vez","","Verbo + 过 fala de experiência. A negação é 没 + verbo + 过.","","","","","","",""
"zh3.g1.ex0","HSK2","HSK 2: experiência e comparação","exemplo","今天比昨天冷。","Jīntiān bǐ zuótiān lěng.","Hoje está mais frio que ontem.","Comparação","","","","","",""
"zh3.g1.ex1","HSK2","HSK 2: experiência e comparação","exemplo","这里比北京冷多了。","Zhèlǐ bǐ Běijīng lěng duō le.","Aqui é muito mais frio que em Pequim.","Comparação","","","","","",""
"zh3.g1.ex2","HSK2","HSK 2: experiência e comparação","exemplo","他没有我高。","Tā méiyǒu wǒ gāo.","Ele não é tão alto quanto eu.","Comparação","","","","","",""
"zh3.g1","HSK2","HSK 2: experiência e comparação","explicação","Comparação","","A 比 B + adjetivo: A é mais que B (sem 很, 非常 ou 太 antes do adjetivo). Para muito mais, adjetivo + 多了. A 没有 B + adjetivo: A não é tão quanto B. 最 é o superlativo.","","","","","","",""
"zh3.g2.ex0","HSK2","HSK 2: experiência e comparação","exemplo","我家离大学很近。","Wǒ jiā lí dàxué hěn jìn.","Minha casa fica perto da universidade.","离: distância","","","","","",""
"zh3.g2","HSK2","HSK 2: experiência e comparação","explicação","离: distância","","A 离 B + 近 ou 远.","","","","","","",""
"zh3.g3.ex0","HSK2","HSK 2: experiência e comparação","exemplo","因为下雨，所以我没去。","Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.","Como choveu, não fui.","因为…所以 e 虽然…但是","","","","","",""
"zh3.g3.ex1","HSK2","HSK 2: experiência e comparação","exemplo","虽然中文很难，但是我很喜欢。","Suīrán Zhōngwén hěn nán, dànshì wǒ hěn xǐhuan.","Embora o chinês seja difícil, eu gosto muito.","因为…所以 e 虽然…但是","","","","","",""
"zh3.g3","HSK2","HSK 2: experiência e comparação","explicação","因为…所以 e 虽然…但是","","Causa e consequência; concessão e contraste. Os dois membros de cada par costumam aparecer juntos.","","","","","","",""
"zh4.q0","HSK2","HSK 2: complementos","completar","得","","他跑（　）很快。","erradas: 的 | 地 | 了","","","","","",""
"zh4.q1","HSK2","HSK 2: complementos","completar","着","","门开（　）。 [estado que continua]","erradas: 过 | 得 | 吗","","","","","",""
"zh4.q2","HSK2","HSK 2: complementos","completar","一 … 就","","我（　）下课（　）回家。","erradas: 是 … 的 | 因为 … 所以 | 虽然 … 但是","","","","","",""
"zh4.q3","HSK2","HSK 2: complementos","completar","是 … 的","","我（　）去年开始学中文（　）。","erradas: 一 … 就 | 要 … 了 | 比 … 多","","","","","",""
"zh4.q4","HSK2","HSK 2: complementos","completar","我听懂了。","","Entendi (ao ouvir):","erradas: 我懂听了。 | 我听了懂。 | 我听得了。 · nota: O resultado vem logo depois do verbo.","","","","","",""
"zh4.q5","HSK2","HSK 2: complementos","montar a frase","我 学 了 一年 中文","","Estudei chinês por um ano.","há outra ordem aceitável?","","","","","",""
"zh4.q6","HSK2","HSK 2: complementos","montar a frase","我 想 再 去 一次 中国","","Quero ir à China mais uma vez.","há outra ordem aceitável? · já aceitas também: 我 想 再 去 中国 一次","","","","","",""
"zh4.q7","HSK2","HSK 2: complementos","montar a frase","他 篮球 打 得 很好","","Ele joga basquete muito bem.","há outra ordem aceitável?","","","","","",""
"zh4.g0.ex0","HSK2","HSK 2: complementos","exemplo","他跑得很快。","Tā pǎo de hěn kuài.","Ele corre rápido.","得: como a ação é feita","","","","","",""
"zh4.g0.ex1","HSK2","HSK 2: complementos","exemplo","他篮球打得很好。","Tā lánqiú dǎ de hěn hǎo.","Ele joga basquete muito bem.","得: como a ação é feita","","","","","",""
"zh4.g0","HSK2","HSK 2: complementos","explicação","得: como a ação é feita","","Verbo + 得 + adjetivo. Com objeto, repete-se o verbo ou adianta-se o objeto.","","","","","","",""
"zh4.g1.ex0","HSK2","HSK 2: complementos","exemplo","我听懂了。","Wǒ tīng dǒng le.","Entendi.","Resultado e direção","","","","","",""
"zh4.g1.ex1","HSK2","HSK 2: complementos","exemplo","他进来了。","Tā jìnlái le.","Ele entrou.","Resultado e direção","","","","","",""
"zh4.g1","HSK2","HSK 2: complementos","explicação","Resultado e direção","","Um segundo verbo ou adjetivo diz no que a ação deu: 听懂 (ouvir e entender), 吃完 (acabar de comer). 来 e 去 dizem para onde: 进来 (entrar, vindo), 出去 (sair, indo).","","","","","","",""
"zh4.g2.ex0","HSK2","HSK 2: complementos","exemplo","我学了一年中文。","Wǒ xué le yì nián Zhōngwén.","Estudei chinês por um ano.","Duração e frequência","","","","","",""
"zh4.g2.ex1","HSK2","HSK 2: complementos","exemplo","我想再去一次中国。","Wǒ xiǎng zài qù yí cì Zhōngguó.","Quero ir à China mais uma vez.","Duração e frequência","","","","","",""
"zh4.g2","HSK2","HSK 2: complementos","explicação","Duração e frequência","","A duração e o número de vezes vêm depois do verbo.","","","","","","",""
"zh4.g3.ex0","HSK2","HSK 2: complementos","exemplo","我一下课就回家。","Wǒ yí xià kè jiù huí jiā.","Assim que a aula acaba, vou para casa.","一…就, 是…的, 着, 要…了","","","","","",""
"zh4.g3.ex1","HSK2","HSK 2: complementos","exemplo","我是去年开始学中文的。","Wǒ shì qùnián kāishǐ xué Zhōngwén de.","Foi no ano passado que comecei a estudar chinês.","一…就, 是…的, 着, 要…了","","","","","",""
"zh4.g3.ex2","HSK2","HSK 2: complementos","exemplo","就要考试了。","Jiù yào kǎoshì le.","A prova está chegando.","一…就, 是…的, 着, 要…了","","","","","",""
"zh4.g3","HSK2","HSK 2: complementos","explicação","一…就, 是…的, 着, 要…了","","一…就: assim que. 是…的: destaca quando, onde ou como algo já aconteceu. 着: estado que continua. 要…了: algo está para acontecer.","","","","","","",""
"zh5.q0","HSK3","HSK 3","completar","把","","Coloquei o livro na mesa: 我（　）书放在桌子上了。","erradas: 被 | 让 | 给","","","","","",""
"zh5.q1","HSK3","HSK 3","completar","被","","Minha carteira foi roubada: 我的钱包（　）偷了。","erradas: 把 | 比 | 对","","","","","",""
"zh5.q2","HSK3","HSK 3","completar","不","","Não consigo entender (ouvindo): 我听（　）懂。","erradas: 别 | 无 | 非 · nota: Complemento de possibilidade negativo.","","","","","",""
"zh5.q3","HSK3","HSK 3","completar","越来越","","Está cada vez mais frio: 天气（　）冷了。","erradas: 一边 | 除了 | 只要","","","","","",""
"zh5.q4","HSK3","HSK 3","montar a frase","只要 努力 就 会 进步","","Basta se esforçar para progredir.","há outra ordem aceitável?","","","","","",""
"zh5.q5","HSK3","HSK 3","completar","才","","Ele só chegou às dez, tarde: 他十点（　）来。","erradas: 就 | 也 | 都 · nota: 才 marca o que acontece tarde.","","","","","",""
"zh5.q6","HSK3","HSK 3","completar","一边 … 一边","","Ele estuda ouvindo música: 他（　）学习（　）听音乐。","erradas: 越 … 越 | 因为 … 所以 | 虽然 … 但是","","","","","",""
"zh5.q7","HSK3","HSK 3","montar a frase","我 把 书 放在 桌子上 了","","Coloquei o livro na mesa.","há outra ordem aceitável? · já aceitas também: 我 把 书 放在 了 桌子上","","","","","",""
"zh5.g0.ex0","HSK3","HSK 3","exemplo","我把书放在桌子上了。","Wǒ bǎ shū fàng zài zhuōzi shang le.","Coloquei o livro na mesa.","把: o que se faz com o objeto","","","","","",""
"zh5.g0","HSK3","HSK 3","explicação","把: o que se faz com o objeto","","Sujeito + 把 + objeto + verbo + resultado. O objeto é definido e o verbo nunca vem sozinho.","","","","","","",""
"zh5.g1.ex0","HSK3","HSK 3","exemplo","我的钱包被偷了。","Wǒ de qiánbāo bèi tōu le.","Minha carteira foi roubada.","被: a passiva","","","","","",""
"zh5.g1","HSK3","HSK 3","explicação","被: a passiva","","Quem sofre + 被 + (quem faz) + verbo + resultado. Tradicionalmente usada para algo indesejado.","","","","","","",""
"zh5.g2.ex0","HSK3","HSK 3","exemplo","我听不懂。","Wǒ tīng bu dǒng.","Não consigo entender (ouvindo).","Complementos de direção e de possibilidade","","","","","",""
"zh5.g2","HSK3","HSK 3","explicação","Complementos de direção e de possibilidade","","Direção composta: 走上来, 拿下去, 跑回来. Possibilidade: 得 ou 不 entre o verbo e o complemento.","","","","","","",""
"zh5.g3.ex0","HSK3","HSK 3","exemplo","天气越来越冷了。","Tiānqì yuè lái yuè lěng le.","Está cada vez mais frio.","越来越 e 越…越","","","","","",""
"zh5.g3","HSK3","HSK 3","explicação","越来越 e 越…越","","越来越 + adjetivo: cada vez mais. 越 A 越 B: quanto mais A, mais B.","","","","","","",""
"zh5.g4.ex0","HSK3","HSK 3","exemplo","只要努力，就会进步。","Zhǐyào nǔlì, jiù huì jìnbù.","Basta se esforçar para progredir.","Condição e sequência","","","","","",""
"zh5.g4","HSK3","HSK 3","explicação","Condição e sequência","","如果…就: se. 只要…就: basta que. 只有…才: só se. 先…再/然后: primeiro, depois. 一边…一边: ao mesmo tempo.","","","","","","",""
"zh5.g5.ex0","HSK3","HSK 3","exemplo","他十点才来。","Tā shí diǎn cái lái.","Ele só chegou às dez.","才 e 就","","","","","",""
"zh5.g5","HSK3","HSK 3","explicação","才 e 就","","就 indica que algo foi cedo, rápido ou fácil; 才 indica que foi tarde, lento ou difícil.","","","","","","",""
"zh5b.q0","HSK3","HSK 3: igualdade e ênfase","completar","跟","","Sou tão alto quanto ele: 我（　）他一样高。","erradas: 比 | 把 | 被","","","","","",""
"zh5b.q1","HSK3","HSK 3: igualdade e ênfase","completar","没有","","Hoje não está tão frio quanto ontem: 今天（　）昨天那么冷。","erradas: 除了 | 把 | 被","","","","","",""
"zh5b.q2","HSK3","HSK 3: igualdade e ênfase","completar","除了","","Além de chinês, também estudo japonês: （　）汉语以外，我还学日语。","erradas: 为了 | 关于 | 对于","","","","","",""
"zh5b.q3","HSK3","HSK 3: igualdade e ênfase","completar","一点儿","","Não estou nem um pouco cansado: 我（　）也不累。","erradas: 有点儿 | 一下儿 | 一会儿","","","","","",""
"zh5b.q4","HSK3","HSK 3: igualdade e ênfase","completar","都","","Todo mundo sabe: 谁（　）知道。","erradas: 才 | 就 | 还","","","","","",""
"zh5b.q5","HSK3","HSK 3: igualdade e ênfase","completar","得","","Tenho de ir (fala do dia a dia): 我（　）走了。","erradas: 的 | 地 | 过 · nota: Aqui 得 se lê děi.","","","","","",""
"zh5b.q6","HSK3","HSK 3: igualdade e ênfase","completar","又…又","","Este prato é gostoso e barato: 这个菜（　）好吃（　）便宜。","erradas: 越…越 | 因为…所以 | 虽然…但是","","","","","",""
"zh5b.q7","HSK3","HSK 3: igualdade e ênfase","montar a frase","我 跟他 一样 高","","Sou tão alto quanto ele.","há outra ordem aceitável?","","","","","",""
"zh5b.q8","HSK3","HSK 3: igualdade e ênfase","montar a frase","你 应该 多 休息","","Você deveria descansar mais.","há outra ordem aceitável?","","","","","",""
"zh5b.g0.ex0","HSK3","HSK 3: igualdade e ênfase","exemplo","我跟他一样高。","Wǒ gēn tā yíyàng gāo.","Sou tão alto quanto ele.","跟…一样 e 没有…那么","","","","","",""
"zh5b.g0.ex1","HSK3","HSK 3: igualdade e ênfase","exemplo","今天没有昨天那么冷。","Jīntiān méiyǒu zuótiān nàme lěng.","Hoje não está tão frio quanto ontem.","跟…一样 e 没有…那么","","","","","",""
"zh5b.g0","HSK3","HSK 3: igualdade e ênfase","explicação","跟…一样 e 没有…那么","","A 跟 B 一样 + adjetivo: tão quanto. A 没有 B 那么 + adjetivo: não tão quanto.","","","","","","",""
"zh5b.g1.ex0","HSK3","HSK 3: igualdade e ênfase","exemplo","这个菜又好吃又便宜。","Zhège cài yòu hǎochī yòu piányi.","Este prato é gostoso e barato.","又…又","","","","","",""
"zh5b.g1","HSK3","HSK 3: igualdade e ênfase","explicação","又…又","","Duas qualidades ao mesmo tempo.","","","","","","",""
"zh5b.g2.ex0","HSK3","HSK 3: igualdade e ênfase","exemplo","除了汉语以外，我还学日语。","Chúle Hànyǔ yǐwài, wǒ hái xué Rìyǔ.","Além de chinês, também estudo japonês.","除了…以外","","","","","",""
"zh5b.g2.ex1","HSK3","HSK 3: igualdade e ênfase","exemplo","除了他以外，大家都来了。","Chúle tā yǐwài, dàjiā dōu lái le.","Exceto ele, todos vieram.","除了…以外","","","","","",""
"zh5b.g2","HSK3","HSK 3: igualdade e ênfase","explicação","除了…以外","","Com 还 ou 也: além de. Com 都: exceto.","","","","","","",""
"zh5b.g3.ex0","HSK3","HSK 3: igualdade e ênfase","exemplo","我一点儿也不累。","Wǒ yìdiǎnr yě bú lèi.","Não estou nem um pouco cansado.","一点儿也不 e pronome interrogativo com 都","","","","","",""
"zh5b.g3.ex1","HSK3","HSK 3: igualdade e ênfase","exemplo","谁都知道。","Shéi dōu zhīdào.","Todo mundo sabe.","一点儿也不 e pronome interrogativo com 都","","","","","",""
"zh5b.g3","HSK3","HSK 3: igualdade e ênfase","explicação","一点儿也不 e pronome interrogativo com 都","","一点儿也不 ou 一点儿都不: nem um pouco. 谁, 什么, 哪儿 seguidos de 都: todo mundo, tudo, em todo lugar.","","","","","","",""
"zh5b.g4.ex0","HSK3","HSK 3: igualdade e ênfase","exemplo","你应该多休息。","Nǐ yīnggāi duō xiūxi.","Você deveria descansar mais.","应该, 必须 e 得","","","","","",""
"zh5b.g4.ex1","HSK3","HSK 3: igualdade e ênfase","exemplo","我得走了。","Wǒ děi zǒu le.","Tenho de ir.","应该, 必须 e 得","","","","","",""
"zh5b.g4","HSK3","HSK 3: igualdade e ênfase","explicação","应该, 必须 e 得","","应该: deveria. 必须: é obrigatório. 得 (lê-se děi): ter de, na fala.","","","","","","",""
"zh6.q0","HSK4","HSK 4","completar","连","","Até criança sabe: （　）孩子都知道。","erradas: 把 | 被 | 从","","","","","",""
"zh6.q1","HSK4","HSK 4","completar","即使","","Mesmo que chova, eu vou: （　）下雨，我也去。","erradas: 既然 | 由于 | 为了","","","","","",""
"zh6.q2","HSK4","HSK 4","completar","无论","","Não importa quem venha: （　）谁来，我们都欢迎。","erradas: 尽管 | 既然 | 由于","","","","","",""
"zh6.q3","HSK4","HSK 4","completar","难道","","Será que você não sabe? （　）你不知道吗？","erradas: 竟然 | 差点儿 | 随着","","","","","",""
"zh6.q4","HSK4","HSK 4","completar","不但","","Ele não só fala chinês como escreve: 他（　）会说中文，而且会写。","erradas: 尽管 | 即使 | 无论","","","","","",""
"zh6.q5","HSK4","HSK 4","completar","既然","","Já que você veio, fique para jantar: （　）你来了，就留下吃饭吧。","erradas: 即使 | 无论 | 难道","","","","","",""
"zh6.q6","HSK4","HSK 4","completar","差点儿","","Quase não consegui pegar o trem: 我（　）没赶上火车。","erradas: 竟然 | 难道 | 连","","","","","",""
"zh6.q7","HSK4","HSK 4","montar a frase","即使 下雨 我 也 去","","Mesmo que chova, eu vou.","há outra ordem aceitável?","","","","","",""
"zh6.q8","HSK4","HSK 4","montar a frase","连 孩子 都 知道","","Até criança sabe.","há outra ordem aceitável?","","","","","",""
"zh6.g0.ex0","HSK4","HSK 4","exemplo","连孩子都知道。","Lián háizi dōu zhīdào.","Até criança sabe.","连…都/也","","","","","",""
"zh6.g0","HSK4","HSK 4","explicação","连…都/也","","Até mesmo: destaca um caso extremo.","","","","","","",""
"zh6.g1.ex0","HSK4","HSK 4","exemplo","即使下雨，我也去。","Jíshǐ xià yǔ, wǒ yě qù.","Mesmo que chova, eu vou.","Concessão e causa: 即使, 尽管, 既然","","","","","",""
"zh6.g1","HSK4","HSK 4","explicação","Concessão e causa: 即使, 尽管, 既然","","即使…也: mesmo que (hipótese). 尽管…但是: embora (fato). 既然…就: já que.","","","","","","",""
"zh6.g2.ex0","HSK4","HSK 4","exemplo","无论谁来，我们都欢迎。","Wúlùn shéi lái, wǒmen dōu huānyíng.","Não importa quem venha, é bem-vindo.","无论 e 不管","","","","","",""
"zh6.g2","HSK4","HSK 4","explicação","无论 e 不管","","无论/不管 + pergunta + 都: não importa quem, o quê ou como.","","","","","","",""
"zh6.g3.ex0","HSK4","HSK 4","exemplo","他不但会说中文，而且会写。","Tā búdàn huì shuō Zhōngwén, érqiě huì xiě.","Ele não só fala chinês como escreve.","Adição, causa e finalidade","","","","","",""
"zh6.g3","HSK4","HSK 4","explicação","Adição, causa e finalidade","","不但…而且: não só, mas também. 由于…因此: devido a, por isso. 为了: para.","","","","","","",""
"zh6.g4.ex0","HSK4","HSK 4","exemplo","难道你不知道吗？","Nándào nǐ bù zhīdào ma?","Será que você não sabe?","Pergunta retórica, surpresa e por pouco","","","","","",""
"zh6.g4","HSK4","HSK 4","explicação","Pergunta retórica, surpresa e por pouco","","难道…吗: será que. 竟然: para surpresa de todos. 差点儿: por pouco.","","","","","","",""
"zh6b.q0","HSK4","HSK 4: ponto de vista e grau","completar","对","","Para mim, chinês não é difícil: （　）我来说，汉语不难。","erradas: 向 | 往 | 从","","","","","",""
"zh6b.q1","HSK4","HSK 4: ponto de vista e grau","completar","以为","","Eu achava, por engano, que ele fosse professor: 我（　）他是老师。","erradas: 只好 | 千万 | 不仅","","","","","",""
"zh6b.q2","HSK4","HSK 4: ponto de vista e grau","completar","怪不得","","Não é à toa que você está tão cansado: （　）你这么累。","erradas: 不得不 | 只好 | 千万","","","","","",""
"zh6b.q3","HSK4","HSK 4: ponto de vista e grau","completar","只好","","Não havia ônibus; só me restou ir a pé: 没有车了，我（　）走路回家。","erradas: 千万 | 原来 | 以为","","","","","",""
"zh6b.q4","HSK4","HSK 4: ponto de vista e grau","completar","千万","","Não esqueça de jeito nenhum: 你（　）别忘了。","erradas: 只好 | 原来 | 怪不得","","","","","",""
"zh6b.q5","HSK4","HSK 4: ponto de vista e grau","completar","极了","","Delicioso demais: 好吃（　）。","erradas: 很了 | 太了 | 非常了","","","","","",""
"zh6b.q6","HSK4","HSK 4: ponto de vista e grau","completar","不仅","","Ele não só fala chinês, como também escreve caracteres: 他（　）会说汉语，还会写汉字。","erradas: 不管 | 尽管 | 既然","","","","","",""
"zh6b.q7","HSK4","HSK 4: ponto de vista e grau","montar a frase","对我来说 汉语 不难","","Para mim, chinês não é difícil.","há outra ordem aceitável? · já aceitas também: 汉语 对我来说 不难","","","","","",""
"zh6b.q8","HSK4","HSK 4: ponto de vista e grau","montar a frase","我 累得 不得了","","Estou cansado demais.","há outra ordem aceitável?","","","","","",""
"zh6b.g0.ex0","HSK4","HSK 4: ponto de vista e grau","exemplo","他不仅会说汉语，还会写汉字。","Tā bùjǐn huì shuō Hànyǔ, hái huì xiě Hànzì.","Ele não só fala chinês, como também escreve caracteres.","不仅…还 e 既…又","","","","","",""
"zh6b.g0.ex1","HSK4","HSK 4: ponto de vista e grau","exemplo","这件衣服既漂亮又便宜。","Zhè jiàn yīfu jì piàoliang yòu piányi.","Esta roupa é bonita e barata.","不仅…还 e 既…又","","","","","",""
"zh6b.g0","HSK4","HSK 4: ponto de vista e grau","explicação","不仅…还 e 既…又","","不仅…还/也: não só, como também. 既…又: tanto quanto.","","","","","","",""
"zh6b.g1.ex0","HSK4","HSK 4: ponto de vista e grau","exemplo","对我来说，汉语不难。","Duì wǒ lái shuō, Hànyǔ bù nán.","Para mim, chinês não é difícil.","对…来说 e 在…看来","","","","","",""
"zh6b.g1.ex1","HSK4","HSK 4: ponto de vista e grau","exemplo","在我看来，这个办法不错。","Zài wǒ kànlái, zhège bànfǎ búcuò.","A meu ver, esta solução é boa.","对…来说 e 在…看来","","","","","",""
"zh6b.g1","HSK4","HSK 4: ponto de vista e grau","explicação","对…来说 e 在…看来","","对…来说: para (alguém). 在…看来: na visão de.","","","","","","",""
"zh6b.g2.ex0","HSK4","HSK 4: ponto de vista e grau","exemplo","我以为他是老师，原来他是学生。","Wǒ yǐwéi tā shì lǎoshī, yuánlái tā shì xuésheng.","Achei que ele fosse professor; na verdade, é estudante.","以为, 原来 e 怪不得","","","","","",""
"zh6b.g2.ex1","HSK4","HSK 4: ponto de vista e grau","exemplo","怪不得你这么累。","Guàibude nǐ zhème lèi.","Não é à toa que você está tão cansado.","以为, 原来 e 怪不得","","","","","",""
"zh6b.g2","HSK4","HSK 4: ponto de vista e grau","explicação","以为, 原来 e 怪不得","","以为: pensar algo que se revela errado. 原来: afinal, na verdade. 怪不得: não é à toa que.","","","","","","",""
"zh6b.g3.ex0","HSK4","HSK 4: ponto de vista e grau","exemplo","没有车了，我只好走路回家。","Méiyǒu chē le, wǒ zhǐhǎo zǒulù huí jiā.","Não havia mais ônibus; só me restou voltar a pé.","只好 e 千万","","","","","",""
"zh6b.g3.ex1","HSK4","HSK 4: ponto de vista e grau","exemplo","你千万别忘了。","Nǐ qiānwàn bié wàng le.","Não esqueça de jeito nenhum.","只好 e 千万","","","","","",""
"zh6b.g3","HSK4","HSK 4: ponto de vista e grau","explicação","只好 e 千万","","只好: só resta. 千万: absolutamente, partícula de ênfase em pedidos e avisos; com 别/不要 = de jeito nenhum (千万别忘了 = não esqueça de jeito nenhum), mas também em pedidos afirmativos (千万要小心 = tome muito cuidado).","","","","","","",""
"zh6b.g4.ex0","HSK4","HSK 4: ponto de vista e grau","exemplo","好吃极了。","Hǎochī jí le.","Delicioso demais.","Complementos de grau","","","","","",""
"zh6b.g4.ex1","HSK4","HSK 4: ponto de vista e grau","exemplo","我累得不得了。","Wǒ lèi de bùdéliǎo.","Estou cansado demais.","Complementos de grau","","","","","",""
"zh6b.g4","HSK4","HSK 4: ponto de vista e grau","explicação","Complementos de grau","","极了 e 得不得了 depois do adjetivo: extremamente.","","","","","","",""
"zh7.q0","HSK5","HSK 5","completar","与其","","Em vez de esperar por ele, melhor ir sozinho: （　）等他，不如自己去。","erradas: 宁可 | 哪怕 | 除非","","","","","",""
"zh7.q1","HSK5","HSK 5","completar","除非","","A menos que ele peça desculpas: （　）他道歉，否则我不原谅他。","erradas: 哪怕 | 与其 | 一旦","","","","","",""
"zh7.q2","HSK5","HSK 5","completar","之所以","","Se vim, foi porque queria ver você: 我（　）来，是因为想见你。","erradas: 从而 | 未必 | 何必","","","","","",""
"zh7.q3","HSK5","HSK 5","completar","未必","","Ele não necessariamente sabe disso: 他（　）知道这件事。","erradas: 何必 | 简直 | 宁可","","","","","",""
"zh7.q4","HSK5","HSK 5","completar","宁可","","Prefiro ir a pé a pegar um ônibus tão cheio: 我（　）走路，也不坐那么挤的车。","erradas: 与其 | 除非 | 未必","","","","","",""
"zh7.q5","HSK5","HSK 5","completar","何必","","Para que ficar bravo? 你（　）生气呢？","erradas: 未必 | 简直 | 一旦","","","","","",""
"zh7.q6","HSK5","HSK 5","completar","于","","A empresa foi fundada em 2001: 公司成立（　）2001年。","erradas: 以 | 将 | 被 · nota: 于 marca tempo e lugar no chinês escrito.","","","","","",""
"zh7.q7","HSK5","HSK 5","montar a frase","与其 等他 不如 自己去","","Em vez de esperar por ele, melhor ir sozinho.","há outra ordem aceitável?","","","","","",""
"zh7.q8","HSK5","HSK 5","montar a frase","他 未必 知道 这件事","","Ele não necessariamente sabe disso.","há outra ordem aceitável?","","","","","",""
"zh7.g0.ex0","HSK5","HSK 5","exemplo","与其等他，不如自己去。","Yǔqí děng tā, bùrú zìjǐ qù.","Em vez de esperar por ele, melhor ir sozinho.","Preferência: 宁可 e 与其","","","","","",""
"zh7.g0","HSK5","HSK 5","explicação","Preferência: 宁可 e 与其","","宁可 A 也不 B: prefiro A a B. 与其 A 不如 B: em vez de A, melhor B.","","","","","","",""
"zh7.g1.ex0","HSK5","HSK 5","exemplo","除非他道歉，否则我不原谅他。","Chúfēi tā dàoqiàn, fǒuzé wǒ bù yuánliàng tā.","A menos que ele peça desculpas, não o perdoo.","Condição: 哪怕, 除非, 一旦","","","","","",""
"zh7.g1","HSK5","HSK 5","explicação","Condição: 哪怕, 除非, 一旦","","哪怕…也: nem que. 除非…否则: a menos que, senão. 一旦…就: assim que…, logo que…","","","","","","",""
"zh7.g2.ex0","HSK5","HSK 5","exemplo","我之所以来，是因为想见你。","Wǒ zhī suǒyǐ lái, shì yīnwèi xiǎng jiàn nǐ.","Se vim, foi porque queria ver você.","之所以…是因为","","","","","",""
```
