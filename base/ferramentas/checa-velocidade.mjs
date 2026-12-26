// Checagem automática de VELOCIDADE: juntas rápidas demais, arranque/parada sem easing, salto de pose,
// objeto ou personagem que surge/some/pula de repente no meio de um plano.
// Uso (na raiz do repo): node base/ferramentas/checa-velocidade.mjs <pagina.html> [fps=30] [ini=0] [fim=DUR] [fator=1]
//   fator multiplica todos os limites (ex.: fator=1.5 numa corrida, mas explique no relatório).
// Velocidades em m/s na escala 1 do boneco (dividido pela escala do grupo). Cortes de câmera são detectados e ignorados.
import { abreCena, args, tabela } from './comum.mjs';
const o = args(); if (!o.pagina) { console.log('uso: node base/ferramentas/checa-velocidade.mjs <pagina> [fps=30] [ini=] [fim=] [fator=1]'); process.exit(2); }
const fps = o.fps || 30, dt = 1 / fps, F = o.fator || 1;
// limites (m/s e m/s²) por tipo de junta; ver tabela de durações em .claude/skills/animar-cena/SKILL.md
const LIM = {
  mao: { v: 3.0, a: 45 }, punho: { v: 3.0, a: 45 }, cotovelo: { v: 2.2, a: 35 },
  cabeca: { v: 1.6, a: 25 }, joelho: { v: 3.2, a: 60 }, tornozelo: { v: 4.0, a: 80 }, raiz: { v: 4.5, a: 30 },
};
const SALTO = .18;  // deslocamento por quadro (m, escala 1) que lê como "pulo de pose"
const { b, p, auto, dur } = await abreCena(o.pagina);
const ini = o.ini || 0, fim = o.fim ?? dur;
console.log(`checa-velocidade · ${o.pagina} · ${ini}–${fim.toFixed(2)} s a ${fps} fps · fator ${F}${auto ? ' · GANCHO AUTOMÁTICO' : ''}`);
const cortes = await p.evaluate(() => window.__cena.cortes || null);
// soCortes: true no gancho = só os cortes declarados contam (câmera que acompanha um carro/corrida anda > 0,25 m por quadro e não é corte)
const soCortes = !!(cortes && await p.evaluate(() => !!window.__cena.soCortes));
const E = [];
for (let i = Math.round(ini * fps); i <= Math.round(fim * fps); i++) { const t = i * dt; E.push({ t, ...(await p.evaluate(t => { window.renderAt(t); return window.__sonda.estado(t); }, t)) }); }
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// corte = câmera pula (posição > 0,25 m ou giro > 12° ou fov > 4 num quadro) ou lista declarada
const ehCorte = E.map((e, i) => {
  if (!i) return true; const a = E[i - 1].cam, c = e.cam;
  if (cortes && cortes.some(x => x > E[i - 1].t && x <= e.t + 1e-6)) return true;
  if (cortes && cortes.some(x => x > (E[i - 2] || E[0]).t && x <= E[i - 1].t + 1e-6)) return true; // 1 quadro de folga: o corte declarado pode cair no quadro antes da troca real (arredondamento)
  if (soCortes) return false;
  const dq = Math.abs(a.q[0] * c.q[0] + a.q[1] * c.q[1] + a.q[2] * c.q[2] + a.q[3] * c.q[3]);
  return d3(a.p, c.p) > .25 || 2 * Math.acos(Math.min(1, dq)) > .21 || Math.abs(a.fov - c.fov) > 4;
});
const A = [];
for (let i = 2; i < E.length; i++) {
  if (ehCorte[i] || ehCorte[i - 1]) continue;
  const [e0, e1, e2] = [E[i - 2], E[i - 1], E[i]];
  for (const [nome, P] of Object.entries(e2.ps)) {
    const P1 = e1.ps[nome], P0 = e0.ps[nome]; if (!P1 || !P0) continue;
    if (P.vis !== P1.vis) { A.push({ t: e2.t, quem: nome, parte: 'corpo', prob: P.vis ? 'surge do nada no plano' : 'some no meio do plano', v: 1, u: '' }); continue; }
    if (!P.vis) continue;
    for (const [j, x2] of Object.entries(P.j)) {
      const x1 = P1.j[j], x0 = P0.j[j]; if (!x1 || !x0) continue;
      const tipo = j.replace(/[DE]$/, ''), L = LIM[tipo]; if (!L) continue;
      // juntas medidas em relação à raiz (quem está num carro/moto não "corre" junto); a raiz só pelo salto
      const R2 = P.j.raiz, R1 = P1.j.raiz, R0 = P0.j.raiz, rel = tipo !== 'raiz';
      const dl = (a, b, ra, rb) => [0, 1, 2].map(k => (a[k] - b[k]) - (rel ? ra[k] - rb[k] : 0));
      const s = P.s, d21 = dl(x2, x1, R2, R1), d10 = dl(x1, x0, R1, R0);
      const d = Math.hypot(...d21) / s, v = d / dt, v0 = Math.hypot(...d10) / s / dt;
      const acc = Math.hypot(...[0, 1, 2].map(k => (d21[k] - d10[k]) / s)) / dt / dt;
      if (!rel) { if (d > .5) A.push({ t: e2.t, quem: nome, parte: j, prob: 'personagem pula de lugar no plano', v: d, u: 'm/quadro' }); continue; }
      if (d > SALTO * F && tipo !== 'raiz') A.push({ t: e2.t, quem: nome, parte: j, prob: 'salto de pose num quadro', v: d, u: 'm/quadro' });
      else if (v > L.v * F) A.push({ t: e2.t, quem: nome, parte: j, prob: 'rápido demais', v, u: 'm/s' });
      if (acc > L.a * F && Math.max(v, v0) > .6) A.push({ t: e2.t, quem: nome, parte: j, prob: v > v0 ? 'arranque brusco (sem ease-in)' : 'parada brusca (sem ease-out)', v: acc, u: 'm/s²' });
    }
  }
  for (const [id, ob] of Object.entries(e2.obs)) {
    const o1 = e1.obs[id]; if (!o1) continue;
    // objeto parado que entra/sai do quadro porque a CÂMERA andou não é "aparece/some" (só conta se a câmera está parada ou se o próprio objeto liga/desliga)
    const camAnda = d3(e2.cam.p, e1.cam.p) > .005 || Math.abs(e2.cam.q[0] * e1.cam.q[0] + e2.cam.q[1] * e1.cam.q[1] + e2.cam.q[2] * e1.cam.q[2] + e2.cam.q[3] * e1.cam.q[3]) < .999999;
    if (ob.vis !== o1.vis && (ob.liga !== o1.liga || !camAnda) && d3(ob.p, o1.p) < .01 && Math.abs(ob.s - o1.s) < .01) A.push({ t: e2.t, quem: 'objeto', parte: id.slice(0, 11), prob: ob.vis ? 'aparece de repente (sem entrada)' : 'some de repente', v: 1, u: '' });
    if (ob.vis && o1.vis) {
      if (Math.abs(ob.op - o1.op) > .45) A.push({ t: e2.t, quem: 'objeto', parte: id.slice(0, 11), prob: 'opacidade pula', v: Math.abs(ob.op - o1.op), u: '' });
      const d = d3(ob.p, o1.p); if (d > .3) A.push({ t: e2.t, quem: 'objeto', parte: id.slice(0, 11), prob: 'objeto pula de lugar', v: d, u: 'm/quadro' });
      if (o1.s > 0 && Math.abs(ob.s / o1.s - 1) > .35) A.push({ t: e2.t, quem: 'objeto', parte: id.slice(0, 11), prob: 'escala pula', v: ob.s / o1.s, u: '×' });
    }
  }
}
// um evento por personagem (ou objeto): problemas do mesmo boneco a ≤ 3 quadros viram uma linha só
const ORDEM = ['personagem pula de lugar no plano', 'salto de pose num quadro', 'surge do nada no plano', 'some no meio do plano', 'rápido demais', 'arranque brusco (sem ease-in)', 'parada brusca (sem ease-out)'];
const g = [];
for (const a of A.sort((x, y) => x.t - y.t)) {
  const chave = a.quem === 'objeto' ? 'objeto|' + a.parte : a.quem;
  const c = g.findLast(x => x.chave === chave && a.t - x.t1 <= 3.5 * dt);
  if (c) { c.t1 = a.t; if (!c.partes.includes(a.parte)) c.partes.push(a.parte); if (!c.probs.includes(a.prob)) c.probs.push(a.prob);
    const pa = ORDEM.indexOf(a.prob), pc = ORDEM.indexOf(c.prob); if (pa >= 0 && (pc < 0 || pa < pc) || (a.prob === c.prob && a.v > c.v)) { c.prob = a.prob; c.v = a.v; c.u = a.u; c.tv = a.t; } }
  else g.push({ ...a, chave, t0: a.t, t1: a.t, tv: a.t, partes: [a.parte], probs: [a.prob] });
}
g.forEach(x => { if (x.probs.length > 1) x.prob += ' (+' + x.probs.filter(p => p !== x.prob).join(', ') + ')'; x.parte = x.partes.length > 2 ? x.partes.length + ' juntas' : x.partes.join(','); x.partes = null; });
console.log(`  ${ehCorte.filter(Boolean).length - 1} corte(s) ${soCortes ? 'declarado(s) (soCortes)' : 'detectado(s)'} · ${g.length} achado(s)`);
const un = {}; A.forEach(a => un[a.prob] = a.u);
tabela(g, (v, l) => v.toFixed(2) + ' ' + l.u);
await b.close(); process.exit(g.length ? 1 : 0);
