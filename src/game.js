/* Kanmon - camada de jogo: pontos e postos. Mesma economia de base do DevWise/IAWise/Wikawise, sem loja. */
const ITEM_XP = { 1: 10, 2: 20, 3: 35 };   // pontos por dificuldade do item
const COMEBACK = 5;                       // bônus por acertar logo depois de um erro
const ROLE_XP = [0, 150, 500, 1200, 2500, 5000];
const ROLES = ["Viajante", "Intérprete", "Escrivão", "Enviado", "Embaixador", "Mestre do estreito"];
const GAME = {
  gain(S, d, ok, w) { if (!ok) return 2; let x = ITEM_XP[d] || 10; if (S.lastWrong) x += COMEBACK; return Math.round(x * (w == null ? 1 : w)); },
  role(xp) { let r = 0; ROLE_XP.forEach((v, i) => { if (xp >= v) r = i; }); return r; }
};
