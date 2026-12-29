#!/usr/bin/env python3
"""Gera index.html (arquivo único, pronto para o GitHub Pages) a partir de src/.
   Uso: python build.py            -> index.html
        python build.py --artifact -> também grava dist/index.html com a etiqueta de busca dos artefatos do Claude."""
import pathlib, sys
root = pathlib.Path(__file__).parent
src = root / "src"
order = ["data.js", "data_levels.js", "data_bank2.js", "data_culture.js", "data_culture2.js", "data_fil.js", "data_depth.js", "data_vocab.js", "strokes.js", "models.js", "game.js", "engine.js", "alpha.js", "review.js", "la.js", "llm.js", "tutor.js", "app_core.js", "app_alpha.js", "app_review.js", "app_ui.js"]
js = "\n".join((src / f).read_text(encoding="utf-8") for f in order)
css = (src / "style.css").read_text(encoding="utf-8")
DESC = "Kanmon: estudo diário de japonês, mandarim, coreano e tagalo, do básico ao avançado, pelos níveis do JLPT, do HSK 3.0, do TOPIK e do CEFR, com rastreamento do conhecimento, tutor de IA e learning analytics. Derivado do Wikawise."
SEARCH = "Kanmon é uma ferramenta de estudo de japonês, mandarim, coreano e tagalo. Nela a pessoa faz o nivelamento, lê gramática, cultura e história, responde questões adaptativas, revisa cartões, treina diálogos, escreve à mão, conversa com um tutor de IA e acompanha um painel de learning analytics. O visual usa tinta índigo, um selo vermelhão e portões que abrem conforme o domínio."
def page(extra=""):
    return f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kanmon</title>
{extra}<meta name="description" content="{DESC}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='12' fill='%23c4361d'/><text x='50' y='76' font-size='72' text-anchor='middle' fill='white'>關</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Shippori+Mincho:wght@600;800&family=Noto+Sans+JP:wght@400;700&family=Noto+Sans+KR:wght@400;700&family=Noto+Sans+SC:wght@400;700&family=Noto+Sans+Tagalog&display=swap" rel="stylesheet">
<style>
{css}
</style>
</head>
<body>
<header class="top">
  <div class="seal" aria-hidden="true" lang="ja">關</div>
  <div class="brand"><h1>Kanmon</h1><p>關門, o portão: <span lang="zh">guānmén</span> · <span lang="ja">かんもん</span> · <span lang="ko">관문</span>. Japonês, mandarim, coreano e tagalo, um portão por vez.</p></div>
  <div class="meter" id="meter" aria-live="polite"></div>
</header>
<div class="bar">
  <div class="langs" id="langs" role="group" aria-label="Idioma"></div>
  <nav class="views" id="nav" aria-label="Seções"><a href="#inicio">Início</a><a href="#alfabeto">Alfabeto</a><a href="#trilha">Trilha</a><a href="#arsenal">Arsenal</a><a href="#pratica">Prática</a><a href="#dialogos">Diálogos</a><a href="#escrita">Escrita</a><a href="#tutor">Tutor</a><a href="#tarefas">Tarefas</a><a href="#painel">Painel</a><a href="#ajustes">Ajustes</a><a href="#sobre">Sobre</a></nav>
</div>
<main id="app"><p class="lead">Carregando o conteúdo dos idiomas.</p></main>
<div id="toast" role="status"></div>
<footer>Tudo fica no seu navegador; não há servidor nem conta. Ordem dos traços do japonês: KanjiVG, de Ulrich Apel, CC BY-SA 3.0. Família DevWise, IAWise, ENEMWise, Wikawise e ThaiWise. <a href="#revisao">Sou especialista e quero revisar o conteúdo</a>.</footer>
<script>
{js}
</script>
</body>
</html>
"""
(root / "index.html").write_text(page(), encoding="utf-8")
print("index.html gerado:", len(page().encode()) // 1024, "KB")
if "--artifact" in sys.argv:
    (root / "dist").mkdir(exist_ok=True)
    (root / "dist" / "index.html").write_text(page(f'<meta name="claude:search" content="{SEARCH}">\n'), encoding="utf-8")
    print("dist/index.html gerado")
