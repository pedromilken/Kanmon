#!/usr/bin/env python3
"""Gera index.html (arquivo único, pronto para o GitHub Pages) a partir de src/.
   Uso: python build.py            -> index.html
        python build.py --artifact -> também grava dist/index.html com a etiqueta de busca dos artefatos do Claude."""
import pathlib, sys, hashlib
root = pathlib.Path(__file__).parent
src = root / "src"
order = ["config.js", "data.js", "data_levels.js", "data_bank2.js", "data_culture.js", "data_culture2.js", "data_fil.js", "data_depth.js", "data_vocab.js", "pack_en.js", "pack_es.js", "pack_fr.js", "pack_de.js", "pack_ru.js", "pack_hi.js", "pack_ur.js", "pack_bn.js", "pack_mr.js", "pack_pa.js", "pack_tr.js", "pack_id.js", "pack_vi.js", "pack_ar.js", "pack_ta.js", "pack_te.js", "strokes.js", "models.js", "game.js", "engine.js", "alpha.js", "la.js", "llm.js", "tutor.js", "app_core.js", "app_alpha.js", "app_pwa.js", "app_ui.js"]
js = "\n".join((src / f).read_text(encoding="utf-8") for f in order)
css = (src / "style.css").read_text(encoding="utf-8")
VERSION = hashlib.sha1((js + css).encode("utf-8")).hexdigest()[:10]
js = js.replace("__VERSION__", VERSION)
PWA_HEAD = '<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#c4361d">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Kanmon">\n'
SW = r"""/* Kanmon - service worker (gerado por build.py; não edite à mão).
   Guarda a ferramenta no aparelho para abrir sem internet. A página principal é buscada na rede primeiro,
   para que uma versão nova chegue assim que houver conexão; sem rede, vale a cópia guardada.
   Fontes e demais arquivos: cópia guardada primeiro, atualizada em segundo plano. Envios (POST) nunca passam por aqui. */
const CACHE = "kanmon-__V__", SHELL = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("kanmon-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url), same = u.origin === location.origin, font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put("./", cp)); return res; }).catch(() => caches.match("./", { ignoreSearch: true }))); return; }
  e.respondWith(caches.match(r).then(hit => { const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => hit); return hit || net; }));
});
"""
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
  <div class="brand"><h1>Kanmon</h1><p>關門, o portão: <span lang="zh">guānmén</span> · <span lang="ja">かんもん</span> · <span lang="ko">관문</span>. Vinte idiomas de seis famílias, um portão por vez.</p></div>
  <div class="meter" id="meter" aria-live="polite"></div>
</header>
<div class="bar">
  <div class="langs" id="langs" role="group" aria-label="Idioma"></div>
  <nav class="views" id="nav" aria-label="Seções"></nav>
  <nav class="subviews" id="subnav" aria-label="Telas da seção"></nav>
</div>
<main id="app"><p class="lead">Carregando o conteúdo dos idiomas.</p></main>
<div id="toast" role="status"></div>
<footer>O seu progresso fica neste aparelho; nada é enviado sem o seu aceite. Ordem dos traços do japonês: KanjiVG, de Ulrich Apel, CC BY-SA 3.0. Família DevWise, IAWise, ENEMWise, Wikawise e ThaiWise.</footer>
<script>
{js}
</script>
</body>
</html>
"""
(root / "index.html").write_text(page(PWA_HEAD), encoding="utf-8")
(root / "sw.js").write_text(SW.replace("__V__", VERSION), encoding="utf-8")
print("index.html gerado:", len(page(PWA_HEAD).encode()) // 1024, "KB; versão", VERSION)
if "--artifact" in sys.argv:
    (root / "dist").mkdir(exist_ok=True)
    (root / "dist" / "index.html").write_text(page(f'<meta name="claude:search" content="{SEARCH}">\n'), encoding="utf-8")
    print("dist/index.html gerado")
