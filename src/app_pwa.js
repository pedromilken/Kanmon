/* Kanmon - aplicativo instalável (PWA) e compartilhamento opcional do progresso.

   Instalação: o service worker (sw.js) guarda a ferramenta no aparelho, e ela passa a abrir sem internet.
   No Android e no computador, o navegador oferece a instalação; no iPhone, é pelo menu Compartilhar do Safari.

   Compartilhamento: só acontece se o aluno aceitar (padrão: desligado) e se CONFIG.collect estiver preenchido.
   Vai o registro das respostas (item, acerto, tempo, previsões dos modelos), o nivelamento e o avanço na alfabetização,
   com um identificador aleatório. Não vão nome, e-mail, chave do tutor, conversas com o tutor nem tarefas escritas pelo aluno. */
const PWA = { prompt: null, installed: false, sw: false };
const standalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); PWA.prompt = e; if (view === "ajustes" || view === "inicio") render(); });
  window.addEventListener("appinstalled", () => { PWA.prompt = null; PWA.installed = true; toast("Kanmon instalado."); render(); });
  window.addEventListener("online", () => shareSend(false));
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && !(window.claude && window.claude.hot)) window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").then(() => { PWA.sw = true; }).catch(() => {}); });
}
function installHtml() {
  if (standalone() || PWA.installed) return `<p class="small"><span class="pill ok">Instalado</span> Você está usando o Kanmon como aplicativo. Ele abre sem internet; o tutor de IA e o áudio de algumas vozes ainda precisam de conexão.</p>`;
  if (PWA.prompt) return `<p class="small muted">Instale para abrir pelo ícone, em tela cheia e sem internet.</p><div class="row"><button class="btn pri" data-act="install">Instalar o Kanmon</button></div>`;
  if (isIOS()) return `<p class="small">No iPhone e no iPad: abra esta página no Safari, toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.</p>`;
  return `<p class="small muted">Para instalar, use o menu do navegador: <b>Instalar aplicativo</b> ou <b>Adicionar à tela inicial</b>. ${PWA.sw ? "A ferramenta já está guardada neste aparelho e abre sem internet." : ""}</p>`;
}
async function installNow() { if (!PWA.prompt) return; PWA.prompt.prompt(); try { await PWA.prompt.userChoice; } catch (e) {} PWA.prompt = null; render(); }

/* ---------- compartilhamento do progresso ---------- */
const shareOn = () => !!(CONFIG.collect && S.share && S.share.on);
function shareState() { if (!S.share) S.share = { on: false, uid: "", ts: 0, n: 0, last: 0, asked: false }; return S.share; }
function shareId() { const sh = shareState(); if (!sh.uid) { const a = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 256); sh.uid = Array.from(a, b => b.toString(16).padStart(2, "0")).join(""); } return sh.uid; }
const SHARE_FIELDS = ["ts", "item", "skill", "lv", "dim", "type", "ok", "counted", "w", "c", "d", "hint", "free", "prior", "tl", "mode", "before", "after", "preds", "rt", "conf", "src", "sid", "pos"];
function sharePayload(max) {
  const sh = shareState(), rows = S.log.filter(r => r.ts > sh.ts).slice(0, max || 300).map(r => SHARE_FIELDS.map(k => r[k] == null ? "" : k === "preds" ? JSON.stringify(r[k]) : r[k]));
  return { v: 1, app: CONFIG.version, uid: shareId(), sent: Date.now(), pilot: S.pilot, ui: "pt", screen: `${screen.width}x${screen.height}`, installed: standalone() ? 1 : 0, placed: S.placed || {}, alpha: Object.fromEntries(LANGS.map(l => [l, alphaCount(l)[0]])), level: Object.fromEntries(LANGS.map(l => [l, curLevel(l)])), fields: SHARE_FIELDS, rows };
}
let shareBusy = false;
async function shareSend(manual) {
  if (!shareOn() || shareBusy || (!manual && !navigator.onLine)) return false; const sh = shareState();
  if (!manual && Date.now() - sh.last < 60000) return false;
  const p = sharePayload(300); if (!p.rows.length) { if (manual) toast("Não há respostas novas para enviar."); return false; }
  shareBusy = true;
  try { /* text/plain evita a consulta prévia do navegador; a resposta do Apps Script não é legível daqui, então o envio conta como feito quando a rede aceita */
    await fetch(CONFIG.collect, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p), keepalive: p.rows.length < 60 });
    sh.ts = p.rows[p.rows.length - 1][0]; sh.n += p.rows.length; sh.last = Date.now(); save(); if (manual) { toast(`${p.rows.length} respostas enviadas.`); render(); } shareBusy = false;
    if (S.log.some(r => r.ts > sh.ts)) setTimeout(() => shareSend(manual), 1500); return true;
  } catch (e) { shareBusy = false; if (manual) toast("Não foi possível enviar agora. As respostas ficam guardadas e seguem na próxima vez."); return false; }
}
function shareHtml() {
  const sh = shareState(), pend = S.log.filter(r => r.ts > sh.ts).length;
  if (!CONFIG.collect) return `<p class="small muted">O envio de progresso ainda não foi ativado neste site. Enquanto isso, nada sai do seu aparelho; você pode baixar o seu registro em Acompanhar > Progresso.</p>`;
  return `<p class="small">Se você aceitar, o registro das suas respostas é enviado ao autor da ferramenta para melhorar as questões e os modelos. Vai um identificador aleatório, sem nome nem e-mail. <b>Não vão</b> a chave do tutor, as conversas com o tutor nem as suas tarefas. Você pode desligar quando quiser.</p>
  <div class="row"><label class="inl"><input type="checkbox" id="share-on" ${sh.on ? "checked" : ""}> Compartilhar meu progresso de forma anônima</label>${sh.on ? `<button class="btn sm" data-act="sharenow">Enviar agora (${pend})</button>` : ""}<button class="btn sm" data-act="sharesee">Ver o que é enviado</button>${sh.uid ? `<button class="btn sm" data-act="sharereset">Trocar meu identificador</button>` : ""}</div>
  <p class="small muted">${sh.on ? `Enviadas até agora: ${sh.n}. Aguardando envio: ${pend}.` : "Desligado: nada é enviado."}${sh.uid ? ` Identificador: ${esc(sh.uid.slice(0, 8))}…` : ""}</p><pre class="small" id="share-see" hidden></pre>`;
}
function shareAskHtml() { const sh = shareState(); if (!CONFIG.collect || sh.on || sh.asked || S.log.length < 20) return "";
  return `<div class="card" style="margin-bottom:14px"><b>Quer ajudar a melhorar o Kanmon?</b><p class="small" style="margin:6px 0 10px">Você pode compartilhar o registro das suas respostas de forma anônima: sem nome, sem e-mail, só um identificador aleatório. Isso ajuda a calibrar as questões. Dá para desligar em Mais > Ajustes.</p><div class="row"><button class="btn pri sm" data-act="shareyes">Compartilhar</button><button class="btn sm" data-act="shareno">Agora não</button></div></div>`; }
