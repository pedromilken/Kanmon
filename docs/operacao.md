# Kanmon: operação

Como o aplicativo é instalado, como o progresso pode ser compartilhado, como o menu se organiza e como a avaliação por especialistas é feita.

## Aplicativo instalável (PWA)

O site funciona como aplicativo: `manifest.webmanifest`, os ícones em `icons/` e o service worker `sw.js` (gerado por `build.py`, com uma versão a cada build) guardam a ferramenta no aparelho, que passa a abrir pelo ícone, em tela cheia e sem internet. No Android e no computador, o navegador oferece a instalação, e há um botão em Mais > Ajustes; no iPhone, é pelo menu Compartilhar do Safari, em Adicionar à Tela de Início. Sem conexão, o tutor de IA não funciona e o áudio depende das vozes instaladas no aparelho.

## Compartilhamento do progresso

O progresso fica no aparelho. O envio ao autor é opcional, vem desligado e só existe quando `collect`, em `src/config.js`, tem o endereço do coletor.

- **O que vai**: as linhas do registro de respostas (item, acerto, tempo, dica, confiança, previsões dos modelos), o nivelamento, o avanço na alfabetização e a versão, com um identificador aleatório que o aluno pode trocar.
- **O que não vai**: nome, e-mail, chave do tutor, conversas com o tutor e tarefas escritas pelo aluno.
- **Quando**: depois do aceite, a cada 15 respostas e quando a conexão volta. O que não foi enviado espera no aparelho.
- **Coletor**: `tools/progresso/coletor_de_progresso.gs` é um aplicativo da web do Apps Script que grava tudo numa planilha da conta de quem o instala. As instruções estão no início do arquivo.

O navegador não consegue ler a resposta do coletor, então a ferramenta dá o envio por feito quando a rede aceita o pedido; a conferência é na planilha.

Se os dados forem usados em pesquisa com publicação, o aceite dentro da ferramenta não substitui a aprovação de um comitê de ética nem o termo de consentimento exigido por ele.

## Menu

O menu tem cinco grupos (Início, Aprender, Treinar, Acompanhar, Mais), e o segundo nível mostra as telas do grupo com o nome adaptado ao idioma em estudo: Kana e kanji, Pinyin e caracteres, Hangul, Alfabeto e Baybayin; Trilha do JLPT, do HSK, do TOPIK. A tela Início mostra o idioma escolhido em destaque. Em Treinar > Exercícios e cartões, o aluno escolhe o nível e o portão; um portão ainda fechado na Trilha pode ser treinado, sem alterar a ordem de abertura.

## Avaliação por especialistas

O conteúdo foi escrito sem revisão de falantes nativos. A avaliação é feita fora da ferramenta, por um formulário do Google Forms.

`tools/formulario/criar_google_forms.gs` cria o formulário: abra script.google.com, cole o arquivo, escolha `criarFormulario` e execute uma vez. O registro de execução mostra o endereço para responder e o endereço para ver as respostas, que ficam na conta de quem criou.

O formulário pede a identificação do especialista (língua materna, formação, idioma e níveis examinados) e traz 29 afirmações em seis partes (correção linguística, exercícios, alfabetização e escrita, níveis e progressão, cultura, ensino e uso), numa escala de 1 a 5 com a opção "não avaliei". Cada parte tem um campo de comentário; o fim traz quatro perguntas abertas, uma delas para o que não foi perguntado, e uma nota geral de 0 a 10. Cada pergunta aparece em português e em inglês.

As perguntas ficam em `tools/formulario/build_form.py`, que gera o script.

Para quem quiser conferir frase por frase, `node tools/gerar_planilhas.js` gera uma planilha por idioma em `auditoria/humana/planilhas/`, e `node tools/aplicar_revisao.js arquivo.csv` lista as correções pedidas.
