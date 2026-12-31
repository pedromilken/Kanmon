# Kanmon: princípios

Base de rastreamento do conhecimento (KT), tutor com modelo de linguagem (LLM) e learning analytics (LA), e o que mudou em relação ao protótipo.

## Do protótipo ao Kanmon

O esqueleto é o do Wikawise. As mudanças vêm de análises e estudos feitos com a família de ferramentas e da ampliação de escopo.

| Aspecto | No protótipo (Wikawise) | No Kanmon |
| --- | --- | --- |
| Arquitetura | Página estática única gerada de `src/` por `build.py` | Mantida |
| Motor de modelos | Elo/Rasch pilota; TRI 3PL, BKT, PFA e AFM como sombras | Mantido, sem alterar `models.js` |
| Log | Uma linha por resposta | Mantido, com seis campos a mais: `tl`, `rt`, `conf`, `src`, `sid`, `pos` |
| Tutor de IA | Chave do aluno; não dá nota nem altera o modelo | Mantido; recebe o modelo do aluno; questões geradas passam por um portão de forma |
| Escopo | Mandarim (HSK 3.0) | Japonês, mandarim, coreano e tagalo, cada um com a sua escada |
| Nivelamento | Não havia | Teste adaptativo de comprimento variável |
| Avanço entre unidades | 60% de domínio | 60% de domínio e evidência mínima por habilidade |
| Posição do item e acerto casual | O acerto casual entrava nos modelos; a posição não era registrada | A posição vai para o log; o painel mostra o efeito de posição e o acerto além do acaso |
| Learning analytics | Relatório de domínio, acerto e métricas dos modelos | Painel em quatro camadas, com ganho desde o resultado inicial |
| Dinâmicas de estudo | Prática livre por unidade | Sessão guiada, revisão dos próprios erros, confiança declarada |
| Teoria | Gramática e vocabulário | Gramática, folclore, regiões, religião e história |

## Quantas questões, e por quê

Nenhum número de questões é fixo.

**Nivelamento (teste adaptativo).** Modelo de TRI de 3 parâmetros, com discriminação 1,2, acerto casual do próprio item e dificuldade definida pelo nível do item numa escala comum. A habilidade é estimada por média a posteriori. Cada questão é escolhida pela informação de Fisher na habilidade atual (Lord, 1980), com sorteio entre as três melhores e balanceamento das habilidades cobertas (Kingsbury e Zara, 1989). O teste para quando o erro-padrão chega a 0,50, com mínimo de 10 e máximo de 24 questões (Weiss e Kingsbury, 1984). O nível de entrada é o primeiro em que a chance de acertar um item típico fica abaixo de 75%.

**Avanço em cada portão (evidência mínima).** O portão seguinte só é liberado com 60% de domínio e com 2 respostas por ponto de teoria (de 8 a 14), sendo ao menos 2 em cada habilidade que o portão trabalha. A decisão sai quando há evidência suficiente, como nos testes de domínio de comprimento variável (Wald, 1947; Reckase, 1983) e na aprendizagem para o domínio (Bloom, 1968; Corbett e Anderson, 1994). A tela mostra a estimativa de quantas questões faltam, calculada com o acerto do próprio aluno naquele portão.

Assim a quantidade depende do aluno, do portão e das habilidades trabalhadas.

**Limite.** As dificuldades dos itens e a discriminação são valores de projeto, ainda não calibrados com respostas reais. O erro-padrão vale sob esses valores; a calibração depende dos logs exportados.

## Princípios

### Rastreamento do conhecimento (KT)

- **Um piloto, quatro sombras.** Elo/Rasch com dificuldade de item pilota: calcula o domínio exibido, abre portões e escolhe a dificuldade da próxima questão. TRI 3PL, BKT, PFA e AFM rodam como sombras.
- **Previsão antes da resposta.** Todos os modelos gravam no log a probabilidade de acerto que previam antes de ver o resultado. As sombras nunca influenciam o que o aluno vê, então as previsões são fora da amostra em relação à política de sequenciamento.
- **Habilidade = portão; dimensão = tipo de competência** (escrita e sons, leitura, escuta, gramática, produção). As duas são rastreadas.
- **Parâmetros a priori.** Dificuldades e parâmetros são de projeto, não estimativas. A recomendação da família vale aqui: recalibrar na população real a partir dos logs exportados.
- **Acerto com pista** não atualiza os modelos e entra no log com peso 0,5.

### Tutor com LLM

- O tutor **lê** o modelo do aluno (nível, portões fracos, erros recentes) para calibrar a explicação.
- O tutor **nunca dá nota e nunca altera o modelo do aluno**. A correção vem sempre da chave das questões.
- Questões geradas pelo tutor passam por validação de formato (lacuna presente, quatro opções distintas), são marcadas na tela e entram no log com `counted = 0` e `src = "llm"`.
- Antes da resposta, o tutor só dá pistas socráticas; depois, explica o erro.
- Traga a sua própria chave: ela fica no `localStorage` (`kanmon-llm`) e vai direto do navegador ao provedor. Sem tutor, toda questão mantém a explicação autoral.

### Learning analytics

| Camada | Indicadores no painel |
| --- | --- |
| Descritiva | Questões, acerto, tempo mediano por questão, minutos e dias de estudo, últimos 14 dias |
| Diagnóstica | Acerto por dimensão, itens mais errados, confiança declarada contra acerto, efeito de posição na sentada, acerto além do acaso |
| Preditiva | Brier, log-loss, AUC e acurácia de cada modelo; calibração do piloto |
| Prescritiva | Até três recomendações do que estudar agora (cartões vencidos, portão parado, teoria a reler, portão em foco) |

O painel mostra também o **avanço desde o resultado inicial**: domínio estimado antes da primeira resposta em cada portão contra o domínio atual. O resultado inicial vem do nivelamento ou, no mandarim, de uma exportação do Wikawise importada em Ajustes.

### Dinâmicas de estudo

| Princípio | Como aparece |
| --- | --- |
| Prática de recuperação | Toda atividade é uma pergunta; a teoria é curta e leva à prática |
| Espaçamento | Cartões em caixas de Leitner; recomendação de retomar portões parados |
| Intercalação | A sessão guiada mistura o portão atual com portões já abertos |
| Dificuldade desejável | A próxima questão fica perto do domínio atual |
| Exemplo resolvido antes da prática | A sessão guiada abre com um ponto de teoria ainda não lido |
| Produção | Montar frases, falar no modo de papel, escrever à mão, conversar com o tutor |
| Metacognição | Confiança declarada antes da resposta, comparada com o acerto |
| Domínio antes de avançar | Portões e níveis só abrem com 60% |
| Retorno imediato e explicativo | Resposta, explicação autoral e variação do domínio a cada questão |

## Dados e privacidade

Não há servidor nem conta. Progresso e log ficam no `localStorage` (`kanmon-v2`). O aluno exporta o log em Painel. Coleta automática exigiria destino configurado, aprovação ética e consentimento.

Cada linha do log: `ts, item, skill, lv, dim, type, ok, counted, w, c, d, hint, keyed, free, prior, lang, tl, mode, before, after, preds, rt, conf, src, sid, pos`. É o formato do Wikawise com seis campos a mais: `tl` (idioma estudado), `rt` (tempo de resposta em ms), `conf` (confiança de 1 a 3), `src` (`bank`, `llm`), `sid` (sentada; uma pausa de mais de 30 minutos abre outra) e `pos` (ordem da questão na sentada).
