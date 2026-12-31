# Auditoria do conteúdo de japonês do Kanmon (parte 3 de 3)

Você vai auditar o material de uma ferramenta de ensino de japonês para falantes de português do Brasil. Aja como professor nativo do idioma, com leitura fluente de português.

## O que você recebe

Uma planilha CSV com 175 linhas. As colunas que importam:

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
- Na última linha, escreva `"RESUMO","","","","N linhas lidas, M apontadas, último id lido: X"`. N deve ser 175.

## Planilha

```csv
"id","nivel","portao","tipo","texto_no_idioma","leitura","portugues","contexto","ok","correcao","comentario","veredito","tambem_serve","revisor"
"deck.voc-N3.習慣","N3","Vocabulário JLPT N3","palavra","習慣","しゅうかん","hábito","","","","","","",""
"deck.voc-N3.目的","N3","Vocabulário JLPT N3","palavra","目的","もくてき","objetivo","","","","","","",""
"deck.voc-N3.状況","N3","Vocabulário JLPT N3","palavra","状況","じょうきょう","situação","","","","","","",""
"deck.voc-N3.確認","N3","Vocabulário JLPT N3","palavra","確認","かくにん","confirmação","","","","","","",""
"deck.voc-N3.参加","N3","Vocabulário JLPT N3","palavra","参加","さんか","participação","","","","","","",""
"deck.voc-N3.解決","N3","Vocabulário JLPT N3","palavra","解決","かいけつ","solução","","","","","","",""
"deck.voc-N3.成長","N3","Vocabulário JLPT N3","palavra","成長","せいちょう","crescimento","","","","","","",""
"deck.voc-N3.述べる","N3","Vocabulário JLPT N3","palavra","述べる","のべる","expor, declarar","","","","","","",""
"deck.voc-N3.感じる","N3","Vocabulário JLPT N3","palavra","感じる","かんじる","sentir","","","","","","",""
"deck.voc-N3.増える","N3","Vocabulário JLPT N3","palavra","増える","ふえる","aumentar","","","","","","",""
"deck.voc-N3.減る","N3","Vocabulário JLPT N3","palavra","減る","へる","diminuir","","","","","","",""
"deck.voc-N2.傾向","N2","Vocabulário JLPT N2","palavra","傾向","けいこう","tendência","","","","","","",""
"deck.voc-N2.対策","N2","Vocabulário JLPT N2","palavra","対策","たいさく","medida, contramedida","","","","","","",""
"deck.voc-N2.課題","N2","Vocabulário JLPT N2","palavra","課題","かだい","desafio, tarefa","","","","","","",""
"deck.voc-N2.根拠","N2","Vocabulário JLPT N2","palavra","根拠","こんきょ","fundamento","","","","","","",""
"deck.voc-N2.矛盾","N2","Vocabulário JLPT N2","palavra","矛盾","むじゅん","contradição","","","","","","",""
"deck.voc-N2.把握","N2","Vocabulário JLPT N2","palavra","把握","はあく","compreensão, domínio","","","","","","",""
"deck.voc-N2.促進","N2","Vocabulário JLPT N2","palavra","促進","そくしん","promoção, estímulo","","","","","","",""
"deck.voc-N2.維持","N2","Vocabulário JLPT N2","palavra","維持","いじ","manutenção","","","","","","",""
"deck.voc-N2.普及","N2","Vocabulário JLPT N2","palavra","普及","ふきゅう","difusão","","","","","","",""
"deck.voc-N2.妥当","N2","Vocabulário JLPT N2","palavra","妥当","だとう","adequado, razoável","","","","","","",""
"deck.voc-N2.曖昧","N2","Vocabulário JLPT N2","palavra","曖昧","あいまい","ambíguo, vago","","","","","","",""
"deck.voc-N2.深刻","N2","Vocabulário JLPT N2","palavra","深刻","しんこく","grave, sério","","","","","","",""
"deck.voc-N2.及ぼす","N2","Vocabulário JLPT N2","palavra","及ぼす","およぼす","exercer (efeito)","","","","","","",""
"deck.voc-N2.伴う","N2","Vocabulário JLPT N2","palavra","伴う","ともなう","acompanhar, implicar","","","","","","",""
"deck.voc-N2.踏まえる","N2","Vocabulário JLPT N2","palavra","踏まえる","ふまえる","basear-se em","","","","","","",""
"deck.voc-N2.見直す","N2","Vocabulário JLPT N2","palavra","見直す","みなおす","rever, reavaliar","","","","","","",""
"deck.voc-N1.懸念","N1","Vocabulário JLPT N1","palavra","懸念","けねん","preocupação, receio","","","","","","",""
"deck.voc-N1.趣旨","N1","Vocabulário JLPT N1","palavra","趣旨","しゅし","propósito, teor","","","","","","",""
"deck.voc-N1.概念","N1","Vocabulário JLPT N1","palavra","概念","がいねん","conceito","","","","","","",""
"deck.voc-N1.示唆","N1","Vocabulário JLPT N1","palavra","示唆","しさ","sugestão, indício","","","","","","",""
"deck.voc-N1.措置","N1","Vocabulário JLPT N1","palavra","措置","そち","medida, providência","","","","","","",""
"deck.voc-N1.是正","N1","Vocabulário JLPT N1","palavra","是正","ぜせい","correção, retificação","","","","","","",""
"deck.voc-N1.逸脱","N1","Vocabulário JLPT N1","palavra","逸脱","いつだつ","desvio","","","","","","",""
"deck.voc-N1.顕著","N1","Vocabulário JLPT N1","palavra","顕著","けんちょ","notável, marcante","","","","","","",""
"deck.voc-N1.円滑","N1","Vocabulário JLPT N1","palavra","円滑","えんかつ","fluido, sem atritos","","","","","","",""
"deck.voc-N1.抜本的","N1","Vocabulário JLPT N1","palavra","抜本的","ばっぽんてき","radical, de fundo","","","","","","",""
"deck.voc-N1.恣意的","N1","Vocabulário JLPT N1","palavra","恣意的","しいてき","arbitrário","","","","","","",""
"deck.voc-N1.培う","N1","Vocabulário JLPT N1","palavra","培う","つちかう","cultivar","","","","","","",""
"deck.voc-N1.覆す","N1","Vocabulário JLPT N1","palavra","覆す","くつがえす","derrubar, reverter","","","","","","",""
"deck.voc-N1.蝕む","N1","Vocabulário JLPT N1","palavra","蝕む","むしばむ","corroer","","","","","","",""
"deck.voc-N1.携わる","N1","Vocabulário JLPT N1","palavra","携わる","たずさわる","envolver-se em","","","","","","",""
"deck.voc-N1.損なう","N1","Vocabulário JLPT N1","palavra","損なう","そこなう","prejudicar","","","","","","",""
"alfa.hira-g.が","N5","Hiragana: sons sonoros: Linha ga","alfabetização","が","ga","vem de か","","","","","","",""
"alfa.hira-g.ぎ","N5","Hiragana: sons sonoros: Linha ga","alfabetização","ぎ","gi","vem de き","","","","","","",""
"alfa.hira-g.ぐ","N5","Hiragana: sons sonoros: Linha ga","alfabetização","ぐ","gu","vem de く","","","","","","",""
"alfa.hira-g.げ","N5","Hiragana: sons sonoros: Linha ga","alfabetização","げ","ge","vem de け","","","","","","",""
"alfa.hira-g.ご","N5","Hiragana: sons sonoros: Linha ga","alfabetização","ご","go","vem de こ","","","","","","",""
"alfa.hira-z.ざ","N5","Hiragana: sons sonoros: Linha za","alfabetização","ざ","za","vem de さ","","","","","","",""
"alfa.hira-z.じ","N5","Hiragana: sons sonoros: Linha za","alfabetização","じ","ji","vem de し","","","","","","",""
"alfa.hira-z.ず","N5","Hiragana: sons sonoros: Linha za","alfabetização","ず","zu","vem de す","","","","","","",""
"alfa.hira-z.ぜ","N5","Hiragana: sons sonoros: Linha za","alfabetização","ぜ","ze","vem de せ","","","","","","",""
"alfa.hira-z.ぞ","N5","Hiragana: sons sonoros: Linha za","alfabetização","ぞ","zo","vem de そ","","","","","","",""
"alfa.hira-d.だ","N5","Hiragana: sons sonoros: Linha da","alfabetização","だ","da","vem de た","","","","","","",""
"alfa.hira-d.ぢ","N5","Hiragana: sons sonoros: Linha da","alfabetização","ぢ","ji","vem de ち","","","","","","",""
"alfa.hira-d.づ","N5","Hiragana: sons sonoros: Linha da","alfabetização","づ","zu","vem de つ","","","","","","",""
"alfa.hira-d.で","N5","Hiragana: sons sonoros: Linha da","alfabetização","で","de","vem de て","","","","","","",""
"alfa.hira-d.ど","N5","Hiragana: sons sonoros: Linha da","alfabetização","ど","do","vem de と","","","","","","",""
"alfa.hira-b.ば","N5","Hiragana: sons sonoros: Linha ba","alfabetização","ば","ba","vem de は","","","","","","",""
"alfa.hira-b.び","N5","Hiragana: sons sonoros: Linha ba","alfabetização","び","bi","vem de ひ","","","","","","",""
"alfa.hira-b.ぶ","N5","Hiragana: sons sonoros: Linha ba","alfabetização","ぶ","bu","vem de ふ","","","","","","",""
"alfa.hira-b.べ","N5","Hiragana: sons sonoros: Linha ba","alfabetização","べ","be","vem de へ","","","","","","",""
"alfa.hira-b.ぼ","N5","Hiragana: sons sonoros: Linha ba","alfabetização","ぼ","bo","vem de ほ","","","","","","",""
"alfa.hira-p.ぱ","N5","Hiragana: sons sonoros: Linha pa","alfabetização","ぱ","pa","vem de は","","","","","","",""
"alfa.hira-p.ぴ","N5","Hiragana: sons sonoros: Linha pa","alfabetização","ぴ","pi","vem de ひ","","","","","","",""
"alfa.hira-p.ぷ","N5","Hiragana: sons sonoros: Linha pa","alfabetização","ぷ","pu","vem de ふ","","","","","","",""
"alfa.hira-p.ぺ","N5","Hiragana: sons sonoros: Linha pa","alfabetização","ぺ","pe","vem de へ","","","","","","",""
"alfa.hira-p.ぽ","N5","Hiragana: sons sonoros: Linha pa","alfabetização","ぽ","po","vem de ほ","","","","","","",""
"alfa.hira-y0.きゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","きゃ","kya","sinal da escrita; lê-se kya","","","","","","",""
"alfa.hira-y0.きゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","きゅ","kyu","sinal da escrita; lê-se kyu","","","","","","",""
"alfa.hira-y0.きょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","きょ","kyo","sinal da escrita; lê-se kyo","","","","","","",""
"alfa.hira-y0.しゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","しゃ","sha","sinal da escrita; lê-se sha","","","","","","",""
"alfa.hira-y0.しゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","しゅ","shu","sinal da escrita; lê-se shu","","","","","","",""
"alfa.hira-y0.しょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","しょ","sho","sinal da escrita; lê-se sho","","","","","","",""
"alfa.hira-y0.ちゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","ちゃ","cha","sinal da escrita; lê-se cha","","","","","","",""
"alfa.hira-y0.ちゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","ちゅ","chu","sinal da escrita; lê-se chu","","","","","","",""
"alfa.hira-y0.ちょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","ちょ","cho","sinal da escrita; lê-se cho","","","","","","",""
"alfa.hira-y0.にゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","にゃ","nya","sinal da escrita; lê-se nya","","","","","","",""
"alfa.hira-y0.にゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","にゅ","nyu","sinal da escrita; lê-se nyu","","","","","","",""
"alfa.hira-y0.にょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: k, s, t, n","alfabetização","にょ","nyo","sinal da escrita; lê-se nyo","","","","","","",""
"alfa.hira-y1.ひゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","ひゃ","hya","sinal da escrita; lê-se hya","","","","","","",""
"alfa.hira-y1.ひゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","ひゅ","hyu","sinal da escrita; lê-se hyu","","","","","","",""
"alfa.hira-y1.ひょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","ひょ","hyo","sinal da escrita; lê-se hyo","","","","","","",""
"alfa.hira-y1.みゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","みゃ","mya","sinal da escrita; lê-se mya","","","","","","",""
"alfa.hira-y1.みゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","みゅ","myu","sinal da escrita; lê-se myu","","","","","","",""
"alfa.hira-y1.みょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","みょ","myo","sinal da escrita; lê-se myo","","","","","","",""
"alfa.hira-y1.りゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","りゃ","rya","sinal da escrita; lê-se rya","","","","","","",""
"alfa.hira-y1.りゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","りゅ","ryu","sinal da escrita; lê-se ryu","","","","","","",""
"alfa.hira-y1.りょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: h, m, r","alfabetização","りょ","ryo","sinal da escrita; lê-se ryo","","","","","","",""
"alfa.hira-y2.ぎゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","ぎゃ","gya","sinal da escrita; lê-se gya","","","","","","",""
"alfa.hira-y2.ぎゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","ぎゅ","gyu","sinal da escrita; lê-se gyu","","","","","","",""
"alfa.hira-y2.ぎょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","ぎょ","gyo","sinal da escrita; lê-se gyo","","","","","","",""
"alfa.hira-y2.じゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","じゃ","ja","sinal da escrita; lê-se ja","","","","","","",""
"alfa.hira-y2.じゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","じゅ","ju","sinal da escrita; lê-se ju","","","","","","",""
"alfa.hira-y2.じょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","じょ","jo","sinal da escrita; lê-se jo","","","","","","",""
"alfa.hira-y2.びゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","びゃ","bya","sinal da escrita; lê-se bya","","","","","","",""
"alfa.hira-y2.びゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","びゅ","byu","sinal da escrita; lê-se byu","","","","","","",""
"alfa.hira-y2.びょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","びょ","byo","sinal da escrita; lê-se byo","","","","","","",""
"alfa.hira-y2.ぴゃ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","ぴゃ","pya","sinal da escrita; lê-se pya","","","","","","",""
"alfa.hira-y2.ぴゅ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","ぴゅ","pyu","sinal da escrita; lê-se pyu","","","","","","",""
"alfa.hira-y2.ぴょ","N5","Hiragana: sons combinados: Com ゃ ゅ ょ: g, j, b, p","alfabetização","ぴょ","pyo","sinal da escrita; lê-se pyo","","","","","","",""
"alfa.kata-g.ガ","N5","Katakana: sons sonoros: Linha ga","alfabetização","ガ","ga","vem de カ","","","","","","",""
"alfa.kata-g.ギ","N5","Katakana: sons sonoros: Linha ga","alfabetização","ギ","gi","vem de キ","","","","","","",""
"alfa.kata-g.グ","N5","Katakana: sons sonoros: Linha ga","alfabetização","グ","gu","vem de ク","","","","","","",""
"alfa.kata-g.ゲ","N5","Katakana: sons sonoros: Linha ga","alfabetização","ゲ","ge","vem de ケ","","","","","","",""
"alfa.kata-g.ゴ","N5","Katakana: sons sonoros: Linha ga","alfabetização","ゴ","go","vem de コ","","","","","","",""
"alfa.kata-z.ザ","N5","Katakana: sons sonoros: Linha za","alfabetização","ザ","za","vem de サ","","","","","","",""
"alfa.kata-z.ジ","N5","Katakana: sons sonoros: Linha za","alfabetização","ジ","ji","vem de シ","","","","","","",""
"alfa.kata-z.ズ","N5","Katakana: sons sonoros: Linha za","alfabetização","ズ","zu","vem de ス","","","","","","",""
"alfa.kata-z.ゼ","N5","Katakana: sons sonoros: Linha za","alfabetização","ゼ","ze","vem de セ","","","","","","",""
"alfa.kata-z.ゾ","N5","Katakana: sons sonoros: Linha za","alfabetização","ゾ","zo","vem de ソ","","","","","","",""
"alfa.kata-d.ダ","N5","Katakana: sons sonoros: Linha da","alfabetização","ダ","da","vem de タ","","","","","","",""
"alfa.kata-d.ヂ","N5","Katakana: sons sonoros: Linha da","alfabetização","ヂ","ji","vem de チ","","","","","","",""
"alfa.kata-d.ヅ","N5","Katakana: sons sonoros: Linha da","alfabetização","ヅ","zu","vem de ツ","","","","","","",""
"alfa.kata-d.デ","N5","Katakana: sons sonoros: Linha da","alfabetização","デ","de","vem de テ","","","","","","",""
"alfa.kata-d.ド","N5","Katakana: sons sonoros: Linha da","alfabetização","ド","do","vem de ト","","","","","","",""
"alfa.kata-b.バ","N5","Katakana: sons sonoros: Linha ba","alfabetização","バ","ba","vem de ハ","","","","","","",""
"alfa.kata-b.ビ","N5","Katakana: sons sonoros: Linha ba","alfabetização","ビ","bi","vem de ヒ","","","","","","",""
"alfa.kata-b.ブ","N5","Katakana: sons sonoros: Linha ba","alfabetização","ブ","bu","vem de フ","","","","","","",""
"alfa.kata-b.ベ","N5","Katakana: sons sonoros: Linha ba","alfabetização","ベ","be","vem de ヘ","","","","","","",""
"alfa.kata-b.ボ","N5","Katakana: sons sonoros: Linha ba","alfabetização","ボ","bo","vem de ホ","","","","","","",""
"alfa.kata-p.パ","N5","Katakana: sons sonoros: Linha pa","alfabetização","パ","pa","vem de ハ","","","","","","",""
"alfa.kata-p.ピ","N5","Katakana: sons sonoros: Linha pa","alfabetização","ピ","pi","vem de ヒ","","","","","","",""
"alfa.kata-p.プ","N5","Katakana: sons sonoros: Linha pa","alfabetização","プ","pu","vem de フ","","","","","","",""
"alfa.kata-p.ペ","N5","Katakana: sons sonoros: Linha pa","alfabetização","ペ","pe","vem de ヘ","","","","","","",""
"alfa.kata-p.ポ","N5","Katakana: sons sonoros: Linha pa","alfabetização","ポ","po","vem de ホ","","","","","","",""
"alfa.kata-y0.キャ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","キャ","kya","sinal da escrita; lê-se kya","","","","","","",""
"alfa.kata-y0.キュ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","キュ","kyu","sinal da escrita; lê-se kyu","","","","","","",""
"alfa.kata-y0.キョ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","キョ","kyo","sinal da escrita; lê-se kyo","","","","","","",""
"alfa.kata-y0.シャ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","シャ","sha","sinal da escrita; lê-se sha","","","","","","",""
"alfa.kata-y0.シュ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","シュ","shu","sinal da escrita; lê-se shu","","","","","","",""
"alfa.kata-y0.ショ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","ショ","sho","sinal da escrita; lê-se sho","","","","","","",""
"alfa.kata-y0.チャ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","チャ","cha","sinal da escrita; lê-se cha","","","","","","",""
"alfa.kata-y0.チュ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","チュ","chu","sinal da escrita; lê-se chu","","","","","","",""
"alfa.kata-y0.チョ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","チョ","cho","sinal da escrita; lê-se cho","","","","","","",""
"alfa.kata-y0.ニャ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","ニャ","nya","sinal da escrita; lê-se nya","","","","","","",""
"alfa.kata-y0.ニュ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","ニュ","nyu","sinal da escrita; lê-se nyu","","","","","","",""
"alfa.kata-y0.ニョ","N5","Katakana: sons combinados: Com ャ ュ ョ: k, s, t, n","alfabetização","ニョ","nyo","sinal da escrita; lê-se nyo","","","","","","",""
"alfa.kata-y1.ヒャ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","ヒャ","hya","sinal da escrita; lê-se hya","","","","","","",""
"alfa.kata-y1.ヒュ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","ヒュ","hyu","sinal da escrita; lê-se hyu","","","","","","",""
"alfa.kata-y1.ヒョ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","ヒョ","hyo","sinal da escrita; lê-se hyo","","","","","","",""
"alfa.kata-y1.ミャ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","ミャ","mya","sinal da escrita; lê-se mya","","","","","","",""
"alfa.kata-y1.ミュ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","ミュ","myu","sinal da escrita; lê-se myu","","","","","","",""
"alfa.kata-y1.ミョ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","ミョ","myo","sinal da escrita; lê-se myo","","","","","","",""
"alfa.kata-y1.リャ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","リャ","rya","sinal da escrita; lê-se rya","","","","","","",""
"alfa.kata-y1.リュ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","リュ","ryu","sinal da escrita; lê-se ryu","","","","","","",""
"alfa.kata-y1.リョ","N5","Katakana: sons combinados: Com ャ ュ ョ: h, m, r","alfabetização","リョ","ryo","sinal da escrita; lê-se ryo","","","","","","",""
"alfa.kata-y2.ギャ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ギャ","gya","sinal da escrita; lê-se gya","","","","","","",""
"alfa.kata-y2.ギュ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ギュ","gyu","sinal da escrita; lê-se gyu","","","","","","",""
"alfa.kata-y2.ギョ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ギョ","gyo","sinal da escrita; lê-se gyo","","","","","","",""
"alfa.kata-y2.ジャ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ジャ","ja","sinal da escrita; lê-se ja","","","","","","",""
"alfa.kata-y2.ジュ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ジュ","ju","sinal da escrita; lê-se ju","","","","","","",""
"alfa.kata-y2.ジョ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ジョ","jo","sinal da escrita; lê-se jo","","","","","","",""
"alfa.kata-y2.ビャ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ビャ","bya","sinal da escrita; lê-se bya","","","","","","",""
"alfa.kata-y2.ビュ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ビュ","byu","sinal da escrita; lê-se byu","","","","","","",""
"alfa.kata-y2.ビョ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ビョ","byo","sinal da escrita; lê-se byo","","","","","","",""
"alfa.kata-y2.ピャ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ピャ","pya","sinal da escrita; lê-se pya","","","","","","",""
"alfa.kata-y2.ピュ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ピュ","pyu","sinal da escrita; lê-se pyu","","","","","","",""
"alfa.kata-y2.ピョ","N5","Katakana: sons combinados: Com ャ ュ ョ: g, j, b, p","alfabetização","ピョ","pyo","sinal da escrita; lê-se pyo","","","","","","",""
"cult.j1","","História","nota cultural","","","De onde vieram os kana: No período Heian (794 a 1185), caracteres chineses usados só pelo som, os man'yōgana, foram simplificados em dois silabários. O hiragana nasceu da escrita cursiva e foi por muito tempo a escrita das mulheres da corte; nele Murasaki Shikibu escreveu o Genji Monogatari, por volta do ano 1000. O katakana surgiu de pedaços de caracteres que monges usavam para anotar a leitura de textos budistas.","","","","","","",""
"cult.j2","","História","nota cultural","","","Palavras portuguesas no japonês: Os portugueses chegaram ao Japão em 1543, e o contato deixou palavras que o katakana guarda até hoje: パン (pão), タバコ (tabaco), ボタン (botão), カッパ (capa de chuva). Em 1908, o navio Kasato Maru levou os primeiros imigrantes japoneses a Santos, origem da maior comunidade de descendentes de japoneses fora do Japão.","","","","","","",""
"cult.j3","","Língua e sociedade","nota cultural","","","Dentro e fora: uchi e soto: A sociedade japonesa distingue o grupo de dentro (内, uchi: família, empresa) do de fora (外, soto). A escolha de あげる, くれる e もらう e das formas de respeito depende de que lado cada pessoa está. Diante de um cliente, até o próprio chefe é citado sem さん, porque ele pertence ao grupo de dentro.","","","","","","",""
"cult.j4","","Língua e sociedade","nota cultural","","","As três faces do keigo: O keigo tem três recursos: sonkeigo (尊敬語), que eleva as ações do outro; kenjōgo (謙譲語), que rebaixa as próprias; e teineigo (丁寧語), o estilo polido de です e ます. Lojas, empresas e serviços públicos esperam os três, e o seu domínio é um dos focos do N3 ao N1.","","","","","","",""
"cult.j5","","Língua e sociedade","nota cultural","","","Quantos kanji?: Depois da Restauração Meiji, de 1868, o governo padronizou a língua e a escrita. A lista de kanji de uso comum, jōyō kanji, tem 2.136 caracteres desde 2010 e define o que se ensina até o fim do ensino médio. Jornais evitam caracteres de fora da lista ou acrescentam a leitura em furigana.","","","","","","",""
"cult.j6","","Língua e sociedade","nota cultural","","","O japonês clássico no presente: Avisos, provérbios, textos jurídicos e o registro literário conservam formas do japonês clássico (文語), como べからず e ごとく. O N1 cobra o reconhecimento dessas formas, que os japoneses estudam na escola ao ler obras como o Makura no Sōshi e o Heike Monogatari.","","","","","","",""
"cult.jf1","","Folclore","nota cultural","","","Yōkai: os seres do folclore: Os 妖怪 (yōkai) povoam rios, montanhas e casas. O kappa (河童) vive na água e gosta de pepino, daí o sushi かっぱ巻き. O tengu (天狗) é o espírito narigudo das montanhas. A raposa (狐, kitsune) é mensageira da divindade Inari e muda de forma; o tanuki (狸) engana viajantes. O estudo do folclore japonês começou com Yanagita Kunio e o Tōno Monogatari, de 1910.","","","","","","",""
"cult.jf2","","Folclore","nota cultural","","","Contos que todo japonês conhece: Momotarō (桃太郎) nasce de um pêssego e enfrenta os oni com um cão, um macaco e um faisão. Urashima Tarō visita o palácio do dragão e volta séculos depois. Kaguya-hime, a princesa da lua, é a heroína do Taketori Monogatari, do século X, tido como a narrativa em prosa mais antiga do Japão. No Setsubun, em fevereiro, joga-se soja gritando 鬼は外、福は内: fora os oni, dentro a sorte.","","","","","","",""
"cult.jf3","","Folclore","nota cultural","","","Matsuri: as festas do ano: Cada santuário tem a sua festa (祭り). No Obon (お盆), em meados de agosto, as famílias recebem os espíritos dos antepassados e dançam o Bon Odori. O Tanabata (七夕), em 7 de julho, celebra o encontro de duas estrelas e pede desejos escritos em tiras de papel. O Gion Matsuri, de Kyoto, ocupa o mês de julho inteiro.","","","","","","",""
"cult.jr1","","Regiões","nota cultural","","","47 províncias, 8 regiões: O Japão tem 47 divisões, chamadas em conjunto de 都道府県: uma metrópole (東京都), um território (北海道), duas prefeituras urbanas (大阪府 e 京都府) e 43 províncias (県). Elas se agrupam em oito regiões: Hokkaidō, Tōhoku, Kantō, Chūbu, Kansai, Chūgoku, Shikoku e Kyūshū com Okinawa. Dizer de que província se é faz parte de qualquer apresentação.","","","","","","",""
"cult.jr2","","Regiões","nota cultural","","","Os dialetos (方言): A língua padrão (標準語) tem por base a fala de Tóquio. Em Kansai (Osaka, Kyoto, Kobe), ありがとう vira おおきに, だめ vira あかん, 本当 vira ほんま, e a cópula だ vira や. Em Fukuoka, o dialeto de Hakata termina frases em ～ばい e pergunta com ～と？. Os dialetos de Tōhoku são conhecidos por aproximar os sons de i e u, o que lhes valeu o apelido de ズーズー弁. Os japoneses reconhecem a origem de alguém pela entonação.","","","","","","",""
"cult.jr3","","Regiões","nota cultural","","","Okinawa e Hokkaidō: Okinawa foi o Reino de Ryūkyū até a anexação de 1879. As línguas ryukyuanas, parentes do japonês mas não inteligíveis com ele, estão ameaçadas; em okinawano, bem-vindo é めんそーれ e olá é はいさい. Em Hokkaidō vivem os ainu, reconhecidos por lei como povo indígena em 2019; muitos nomes de lugar da ilha, como Sapporo, vêm da língua ainu.","","","","","","",""
"cult.jr4","","Regiões","nota cultural","","","Kantō e Kansai: A rivalidade entre o leste (Tóquio) e o oeste (Osaka e Kyoto) aparece no dia a dia. Na escada rolante, fica-se parado à esquerda em Tóquio e à direita em Osaka. O caldo do udon é escuro, de shōyu, em Kantō, e claro, de alga kombu, em Kansai. O okonomiyaki de Osaka mistura os ingredientes; o de Hiroshima os empilha em camadas.","","","","","","",""
"cult.jg1","","Religião","nota cultural","","","Xintoísmo e budismo: O xintoísmo (神道) cultua os kami, divindades da natureza e dos antepassados, em santuários (神社) marcados pelo portal torii. O budismo chegou no século VI, vindo do reino coreano de Baekje, e tem os seus templos (お寺). As duas tradições conviveram misturadas até a separação imposta em 1868. Hoje é comum visitar o santuário no Ano-Novo (初詣) e fazer o funeral no rito budista.","","","","","","",""
"cult.jg2","","Religião","nota cultural","","","Gestos do cotidiano: Pureza e respeito organizam muitos hábitos: tirar os sapatos ao entrar em casa, lavar as mãos na fonte do santuário, curvar-se (お辞儀) ao cumprimentar. Antes de comer se diz いただきます e depois ごちそうさまでした, agradecendo a quem preparou e ao que foi comido. Nos santuários compram-se amuletos (お守り) e escrevem-se pedidos em tabuinhas (絵馬).","","","","","","",""
"cult.jh1","","História","nota cultural","","","Os períodos e os nomes de era: A história se conta por períodos: Nara (710 a 794), Heian (794 a 1185), Kamakura, com o primeiro xogunato (1185 a 1333), o Edo dos Tokugawa, de portas quase fechadas ao exterior (1603 a 1868), e a Restauração Meiji, de 1868. Cada imperador inaugura uma era (元号): Reiwa começou em 2019, e documentos oficiais datam 2026 como 令和8年.","","","","","","",""
```
