/* Guarda as chaves de API fora da pasta do projeto e confere se nenhuma ficou dentro dela.
   Uso: node tools/chaves.js definir GEMINI_API_KEY   (pede a chave sem mostrá-la na tela e guarda)
        node tools/chaves.js definir GEMINI_API_KEY --copiada   (lê a chave da área de transferência: copie-a e rode; não precisa colar)
        node tools/chaves.js testar                   (pergunta a cada provedor se a chave guardada é aceita)
        node tools/chaves.js listar                   (quais chaves existem; nunca mostra o valor)
        node tools/chaves.js remover GEMINI_API_KEY   (apaga a chave deste computador)
        node tools/chaves.js remover --todas
        node tools/chaves.js mover                    (leva para fora o que estiver num .env dentro da pasta e apaga o .env)
        node tools/chaves.js conferir                 (procura chaves dentro da pasta do projeto; rode antes de enviar a pasta a alguém)
        node tools/chaves.js onde                     (mostra o caminho do arquivo de chaves)
   As chaves ficam em <pasta do usuário>/.kanmon/chaves.env, fora do projeto e do repositório.
   Remover apaga a chave só deste computador. Para que ela deixe de valer, revogue-a também no painel do provedor. */
const fs = require("fs"), path = require("path"), L = require("./lib_auditoria.js"), [cmd, arg] = process.argv.slice(2);
const cp = require("child_process"), clip = () => { try { return process.platform === "win32" ? cp.execSync("powershell -NoProfile -Command Get-Clipboard", { encoding: "utf8" }) : process.platform === "darwin" ? cp.execSync("pbpaste", { encoding: "utf8" }) : ""; } catch (e) { return ""; } };
/* Formato esperado de cada chave, só para avisar quando o que foi colado não parece uma chave. */
const FORMA = { OPENAI_API_KEY: [/^sk-/, 250], DEEPSEEK_API_KEY: [/^sk-/, 80], GEMINI_API_KEY: [/^AI/, 80], GROQ_API_KEY: [/^gsk_/, 120], OPENROUTER_API_KEY: [/^sk-or-/, 120], MISTRAL_API_KEY: [/^./, 80] };
async function testar(n, v) { const m = L.config().find(x => x.chaveEnv === n); if (!m) return "sem modelo configurado para esta chave";
  try { const r = await fetch(m.url.replace(/\/$/, "") + "/models", { headers: { Authorization: "Bearer " + v }, signal: AbortSignal.timeout(15000) }); return r.ok ? "aceita pelo provedor" : r.status === 401 || r.status === 403 ? "RECUSADA pelo provedor (HTTP " + r.status + "): confira se copiou a chave inteira e só ela" : "o provedor respondeu HTTP " + r.status; } catch (e) { return "não foi possível falar com o provedor agora (" + (e.cause && e.cause.code || e.name) + ")"; } }
const names = [...new Set(L.config().map(m => m.chaveEnv).filter(Boolean))], cur = () => L.readEnv(L.KEYFILE);
function hidden(prompt) { return new Promise(res => { const i = process.stdin; process.stdout.write(prompt);
    if (!i.isTTY) { let b = ""; i.setEncoding("utf8"); i.on("data", d => b += d); i.on("end", () => res(b.split(/\r?\n/)[0].trim())); return; }
    let b = ""; i.setRawMode(true); i.resume(); i.setEncoding("utf8");
    const on = d => { for (const ch of d) { if (ch === "\r" || ch === "\n" || ch === "\u0004") { i.setRawMode(false); i.pause(); i.removeListener("data", on); process.stdout.write("\n"); return res(b.trim()); }
        if (ch === "\u0003") { i.setRawMode(false); process.stdout.write("\nCancelado: Ctrl+C interrompe. Para colar, use o botão direito do mouse ou Ctrl+V; ou copie a chave e rode o comando com --copiada no fim.\n"); process.exit(1); }
        if (ch === "\u0016") { b += clip().split(/\r?\n/)[0].trim(); continue; } if (ch === "\u007f" || ch === "\b") b = b.slice(0, -1); else if (ch >= " ") b += ch; } }; i.on("data", on); }); }
(async () => {
  if (cmd === "onde") return console.log(L.KEYFILE);
  if (cmd === "listar") { const c = cur(), inside = L.readEnv(path.join(L.root, ".env")); for (const n of names) console.log(`${n.padEnd(22)} ${c[n] ? "guardada fora da pasta (" + c[n].length + " caracteres)" : inside[n] ? "só no .env de dentro da pasta: rode node tools/chaves.js mover" : "não definida"}`); return; }
  if (cmd === "definir") { if (!/^[A-Z0-9_]+$/.test(arg || "")) return console.log("Informe o nome, por exemplo: node tools/chaves.js definir GEMINI_API_KEY\nNomes usados na configuração: " + names.join(", "));
    const v = process.argv.includes("--copiada") ? clip().split(/\r?\n/)[0].trim() : await hidden(`Cole a chave ${arg} (botão direito do mouse ou Ctrl+V) e aperte Enter; o texto não aparece na tela: `);
    if (!v) return console.log("Nada foi recebido; nada mudou."); if (/\s/.test(v)) return console.log("O texto recebido tem espaço no meio, então não é só a chave; nada mudou. Copie apenas a chave e tente de novo.");
    const f = FORMA[arg]; if (f && (!f[0].test(v) || v.length > f[1])) console.log(`Atenção: o texto recebido tem ${v.length} caracteres e ${f[0].test(v) ? "o começo esperado" : "não tem o começo esperado"} para ${arg}. Pode ter vindo texto a mais ou colado duas vezes.`);
    const c = cur(); c[arg] = v; L.writeKeys(c); console.log(`${arg} guardada em ${L.KEYFILE} (${v.length} caracteres).`); return console.log("Teste: " + await testar(arg, v)); }
  if (cmd === "testar") { const c = cur(); for (const n of names) console.log(`${n.padEnd(22)} ${c[n] ? await testar(n, c[n]) : "não definida"}`); return; }
  if (cmd === "remover") { if (arg === "--todas") { L.writeKeys({}); return console.log("Todas as chaves foram apagadas deste computador. Revogue-as também no painel de cada provedor."); }
    const c = cur(); if (!c[arg]) return console.log("Não há chave com esse nome."); delete c[arg]; L.writeKeys(c); return console.log(`${arg} apagada deste computador. Para que deixe de valer, revogue-a no painel do provedor.`); }
  if (cmd === "mover") { const f = path.join(L.root, ".env"), inside = L.readEnv(f), c = Object.assign(cur(), inside); if (!fs.existsSync(f)) return console.log("Não há .env dentro da pasta do projeto."); L.writeKeys(c); fs.unlinkSync(f); return console.log(`${Object.keys(inside).length} chave(s) levada(s) para ${L.KEYFILE}; o .env de dentro da pasta foi apagado.`); }
  if (cmd === "conferir") { const h = L.scanSecrets(); if (!h.length) return console.log("Nenhuma chave dentro da pasta do projeto. Pode enviar a pasta."); console.log("Há chave dentro da pasta do projeto:"); for (const x of h) console.log(`  ${x[0]}: ${x[1]}`); console.log("Não envie a pasta assim. Se for um .env, rode: node tools/chaves.js mover"); process.exit(2); }
  console.log("Comandos: definir <NOME> [--copiada], testar, listar, remover <NOME>, remover --todas, mover, conferir, onde");
})();
