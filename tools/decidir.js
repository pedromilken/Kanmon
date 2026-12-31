/* Registra a decisão sobre um apontamento dos modelos, ou lista o que falta decidir.
   Uso: node tools/decidir.js --pendentes            (tudo o que ainda não tem decisão)
        node tools/decidir.js --pendentes bn         (só um idioma)
        node tools/decidir.js bn dlg0.3 rejeitada "o tratamento do diálogo está coerente"
   Decisões: aplicada (o conteúdo foi corrigido), sem_mudanca (procede, mas não cabe mudar agora),
             rejeitada (o modelo errou), especialista (fica para o falante nativo).
   As decisões ficam em auditoria/triagem/decisoes.csv. Uma decisão vale para todos os apontamentos da linha feitos antes dela;
   se um modelo voltar a apontar a mesma linha numa rodada posterior, o apontamento novo aparece como pendente. */
const L = require("./lib_auditoria.js"), a = process.argv.slice(2);
if (a[0] === "--pendentes") { const st = L.status(L.flags(), L.decisions()).filter(f => f.decisao === "pendente" && (!a[1] || f.idioma === a[1]));
  for (const f of st) console.log(`${f.idioma} ${f.id}  [${f.modelo}, ${f.veredito}]${f.correcao ? " correção: " + f.correcao : ""}${f.tambem ? " também serve: " + f.tambem : ""}\n    ${f.comentario}`);
  console.log(`${st.length} apontamentos pendentes.`); process.exit(0); }
const [l, id, dec, ...why] = a;
if (!l || !id || !L.DECISOES.includes(dec)) { console.log('Uso: node tools/decidir.js <idioma> <id> <' + L.DECISOES.join("|") + '> "motivo"'); process.exit(1); }
if (id !== "*" && !L.sheet(l).some(r => r.id === id)) { console.log(`A linha ${id} não existe na planilha de ${l}.`); process.exit(1); }
const list = L.decisions(); list.push({ idioma: l, id, decisao: dec, motivo: why.join(" "), data: new Date().toISOString().slice(0, 19), quem: process.env.KANMON_QUEM || "", conteudo: L.lineSig(l, id) }); L.saveDecisions(list);
console.log(`Registrado: ${l} ${id} -> ${dec}`);
