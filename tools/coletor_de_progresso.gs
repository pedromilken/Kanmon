/* Coletor de progresso do Kanmon: recebe o registro anônimo de quem aceitou compartilhar e grava numa planilha da sua conta.

   Como instalar (uma vez):
   1. Em script.google.com, crie um projeto novo e cole este arquivo.
   2. Escolha a função "preparar" e clique em Executar. Autorize. O registro de execução mostra o endereço da planilha criada.
   3. Clique em Implantar > Nova implantação > tipo "App da Web". Em "Executar como", escolha você; em "Quem pode acessar", escolha "Qualquer pessoa". Implante.
   4. Copie o "URL do app da Web" (termina em /exec) e cole em src/config.js, no campo collect. Depois rode python3 build.py e envie ao GitHub.

   O que chega: identificador aleatório, versão, nivelamento, avanço na alfabetização e as linhas do registro de respostas.
   Não chegam nome, e-mail, chave do tutor, conversas nem tarefas. */
var PLANILHA = "Kanmon: progresso compartilhado";
function planilha_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty("sheet");
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  var ss = SpreadsheetApp.create(PLANILHA); p.setProperty("sheet", ss.getId());
  var r = ss.getSheets()[0]; r.setName("respostas");
  ss.insertSheet("envios").appendRow(["recebido", "uid", "versao", "piloto", "tela", "instalado", "linhas", "nivelamento", "alfabetizacao", "nivel"]);
  return ss;
}
function preparar() { var ss = planilha_(); Logger.log("Planilha: " + ss.getUrl()); }
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var txt = e && e.postData ? e.postData.contents : ""; if (!txt || txt.length > 900000) return saida_({ ok: false, erro: "tamanho" });
    var d = JSON.parse(txt); if (!d || d.v !== 1 || !/^[0-9a-f]{24}$/.test(String(d.uid)) || !Array.isArray(d.rows) || !Array.isArray(d.fields) || d.rows.length > 400 || d.fields.length > 40) return saida_({ ok: false, erro: "formato" });
    var ss = planilha_(), r = ss.getSheetByName("respostas"), cols = ["uid", "versao"].concat(d.fields.map(String));
    if (r.getLastRow() === 0) r.appendRow(cols);
    var limpa = function (v) { v = v == null ? "" : v; if (typeof v === "string") { v = v.slice(0, 600); if (/^[=+\-@]/.test(v)) v = "'" + v; } return v; };
    var linhas = d.rows.filter(function (x) { return Array.isArray(x) && x.length === d.fields.length; }).map(function (x) { return [d.uid, limpa(String(d.app || ""))].concat(x.map(limpa)); });
    if (linhas.length) r.getRange(r.getLastRow() + 1, 1, linhas.length, cols.length).setValues(linhas);
    ss.getSheetByName("envios").appendRow([new Date(), d.uid, limpa(String(d.app || "")), limpa(String(d.pilot || "")), limpa(String(d.screen || "")), d.installed ? 1 : 0, linhas.length, JSON.stringify(d.placed || {}).slice(0, 2000), JSON.stringify(d.alpha || {}).slice(0, 300), JSON.stringify(d.level || {}).slice(0, 300)]);
    return saida_({ ok: true, linhas: linhas.length });
  } catch (err) { return saida_({ ok: false, erro: String(err).slice(0, 200) }); }
  finally { try { lock.releaseLock(); } catch (e2) {} }
}
function doGet() { return saida_({ ok: true, servico: "coletor do Kanmon" }); }
function saida_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
