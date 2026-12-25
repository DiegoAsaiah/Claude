// Checagem automática de ATRAVESSAMENTO e de CONTATO (mão que não encosta).
// Uso (na raiz do repo): node base/ferramentas/checa-colisao.mjs <pagina.html> [fps=15] [ini=0] [fim=DUR] [tol=0.02] [todos]
//   tol   = quanto pode entrar (m) antes de virar achado (padrão 2 cm; o próprio corpo usa 5×tol (mão x tronco 2×tol), porque braço apoiado na perna encosta de verdade)
//   todos = checa também o que está fora do quadro (padrão: só o que a câmera vê)
// Saída: tabela tempo · personagem · parte · problema · valor (cm). Código de saída 1 se houver achado.
import { abreCena, args, agrupa, tabela } from './comum.mjs';
const o = args(); if (!o.pagina) { console.log('uso: node base/ferramentas/checa-colisao.mjs <pagina> [fps=15] [ini=] [fim=] [tol=0.02] [todos]'); process.exit(2); }
const fps = o.fps || 15, tol = o.tol ?? .02;
const { b, p, auto, dur, pers } = await abreCena(o.pagina);
const ini = o.ini || 0, fim = o.fim ?? dur;
console.log(`checa-colisao · ${o.pagina} · ${ini}–${fim.toFixed(2)} s a ${fps} fps · tol ${tol * 100} cm${auto ? ' · GANCHO AUTOMÁTICO (sem contatos declarados)' : ''}`);
console.log('  personagens:', pers.map(x => `${x.nome}(${x.partes} partes)`).join(' '));
const t0 = Date.now(), todos = [];
for (let i = Math.round(ini * fps); i <= Math.round(fim * fps); i++) {
  const t = i / fps;
  const r = await p.evaluate(([t, tol, td]) => { window.renderAt(t); return window.__sonda.colisoes(t, { tol, todos: td }); }, [t, tol, !!o.todos]);
  r.forEach(a => todos.push({ ...a, t }));
}
const g = agrupa(todos, 1 / fps);
console.log(`  ${g.length} achado(s) em ${((Date.now() - t0) / 1000).toFixed(0)} s`);
tabela(g, v => (v * 100).toFixed(1) + ' cm');
await b.close(); process.exit(g.length ? 1 : 0);
