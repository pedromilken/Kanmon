/* Kanmon - tutor de IA condicionado pelo modelo do aluno (KT + LLM).
   Regras herdadas da família: o tutor LÊ o modelo do aluno (nível, portões fracos, erros recentes) para ajustar a explicação,
   mas NUNCA corrige uma resposta para efeito de nota e NUNCA altera o modelo do aluno. Questões geradas pelo tutor são
   conferidas por chave fixa e entram no log com counted = 0 e src = "llm".
   Dois caminhos de acesso: a chave do próprio aluno (llm.js) ou, quando a página roda como artefato do Claude, a função `sample`. */
const TUTOR = (() => {
  let sampleFn = null, probed = false;
  async function probe() { if (probed) return; probed = true; try { if (window.claude && window.claude.use) sampleFn = await window.claude.use("sample"); } catch (e) { sampleFn = null; } }
  const ready = () => !!sampleFn || LLM.ready();
  async function chat(system, messages, onStatus) {
    if (LLM.ready()) return LLM.chat(system, messages, onStatus);
    if (sampleFn) { const r = await sampleFn([{ role: "user", content: system + "\n\n---\n\n" + messages.map(m => (m.role === "user" ? "ALUNO: " : "TUTOR: ") + m.content).join("\n\n") + "\n\nResponda agora como TUTOR." }], { cache: false }); return r.text; }
    throw new Error("Configure um provedor e uma chave em Ajustes para usar o tutor.");
  }
  const NAMES = new Proxy({ ja: "japonês", zh: "mandarim", ko: "coreano", fil: "tagalo (filipino)" }, { get: (t, k) => t[k] || (DATA[k] ? DATA[k].name.toLowerCase() : String(k)) });
  function base(tl, prof) {
    return [`Você é um tutor de ${NAMES[tl]} para um falante de português do Brasil. Responda em português, com exemplos em ${NAMES[tl]}.`,
      `Modelo do aluno (estimado por knowledge tracing; use para calibrar a explicação, não o mencione como número): nível ${prof.level}.`,
      prof.weakest.length ? `Portões mais fracos: ${prof.weakest.map(w => w.t + " (" + Math.round(w.m * 100) + "%)").join(", ")}.` : "Ainda sem histórico de respostas.",
      prof.strongest.length ? `Portões mais firmes: ${prof.strongest.map(w => w.t).join(", ")}.` : "",
      `Regras: use só vocabulário e gramática até o nível do aluno, salvo quando ele pedir mais. Seja breve (até 150 palavras). Prefira uma analogia prática a jargão.`,
      tl === "fil" ? "Escreva em filipino padrão, sem Taglish, salvo se o aluno pedir; indique o foco do verbo quando ele for o ponto da dúvida." : tl === "zh" ? "Acrescente pinyin aos exemplos." : tl === "ko" ? "Não use romanização, salvo se o aluno pedir." : "Use kana nos exemplos até o N5; a partir do N4, kanji com leitura entre parênteses."].filter(Boolean).join("\n");
  }
  const SYS = {
    hint: (tl, prof, it) => base(tl, prof) + `\n\nO aluno está diante desta questão e AINDA NÃO respondeu. Dê uma pista socrática em até 3 frases, sem revelar a resposta nem eliminar opções pelo nome.\nQuestão: ${it.q}\nOpções: ${it.opts}`,
    explain: (tl, prof, it) => base(tl, prof) + `\n\nO aluno respondeu a esta questão. Explique por que a resposta certa é certa e, se ele errou, qual raciocínio leva ao erro que ele cometeu. Termine com um exemplo novo.\nQuestão: ${it.q}\nResposta certa: ${it.answer}\nResposta do aluno: ${it.given}`,
    chat: (tl, prof) => base(tl, prof) + `\n\nResponda à dúvida do aluno. Se a pergunta for sobre cultura ou história, relacione com o uso da língua.`,
    roleplay: (tl, prof, scene) => base(tl, prof) + `\n\nFaça um diálogo de treino. Cena: ${scene}. Fale só em ${NAMES[tl]}, uma fala curta por vez, no nível do aluno, e espere a resposta dele. Depois de cada resposta do aluno, acrescente uma linha iniciada por "Correção:" em português, com no máximo uma correção, ou "Correção: nenhuma".`,
    correct: (tl, prof) => base(tl, prof) + `\n\nO aluno escreveu uma frase em ${NAMES[tl]}. Devolva: (1) a frase corrigida; (2) cada correção em uma linha, com o motivo; (3) uma versão mais natural, se houver.`,
    generate: (tl, prof, unit, n) => `Gere ${n} questões de múltipla escolha de ${NAMES[tl]} para um falante de português, sobre este ponto: "${unit.t}: ${unit.sub}". Nível do aluno: ${prof.level}.\n` +
      `Cada questão traz uma frase em português seguida da frase em ${NAMES[tl]} com uma lacuna marcada por （　）, quatro opções e uma explicação curta. Exatamente UMA opção pode tornar a frase correta; as outras três devem ser erradas sem ambiguidade.\n` +
      `Responda SOMENTE com JSON válido, sem texto antes ou depois, neste formato: [{"q":"...","o":["certa","errada","errada","errada"],"e":"..."}]. A primeira opção de "o" é sempre a correta.`
  };
  /* valida o JSON de questões geradas: 4 opções distintas, lacuna presente, textos curtos e portão de forma:
     a frase e todas as opções precisam estar na escrita do idioma estudado (kana ou kanji; hanzi sem kana nem hangul; hangul).
     Em texto gerado por modelo, o significado pode estar certo e a forma errada (escrita trocada, mistura de idiomas),
     e isso pesa mais em línguas de escrita não latina; por isso a forma é conferida por regra, e não pelo próprio modelo. */
  const SCRIPT = { ja: s => /[\u3040-\u30ff\u4e00-\u9fff]/.test(s) && !/[\uac00-\ud7af]/.test(s), zh: s => /[\u4e00-\u9fff]/.test(s) && !/[\u3040-\u30ff\uac00-\ud7af]/.test(s), ko: s => /[\uac00-\ud7af]/.test(s) && !/[\u3040-\u30ff]/.test(s), fil: s => /[A-Za-z]/.test(s) && !/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(s) };
  function parseItems(text, tl) {
    const form = SCRIPT[tl] || (DATA[tl] && DATA[tl].latin ? SCRIPT.fil : DATA[tl] && DATA[tl].re ? (s => new RegExp(DATA[tl].re).test(s)) : (() => true));
    const m = String(text).match(/\[[\s\S]*\]/); if (!m) return [];
    let arr; try { arr = JSON.parse(m[0]); } catch (e) { return []; }
    return (Array.isArray(arr) ? arr : []).filter(x => x && typeof x.q === "string" && Array.isArray(x.o) && x.o.length === 4 && new Set(x.o.map(String)).size === 4 && x.q.length < 300 && /[（(]\s*[)）]/.test(x.q.replace(/\u3000/g, " ")) && form(x.q) && x.o.every(o => form(String(o))))
      .map(x => ({ k: "m", q: x.q, o: x.o.map(String), e: typeof x.e === "string" ? x.e.slice(0, 300) : "" }));
  }
  return { probe, ready, chat, SYS, parseItems, hasSample: () => !!sampleFn };
})();
