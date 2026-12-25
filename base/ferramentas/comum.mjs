// Base comum de checa-colisao.mjs e checa-velocidade.mjs: abre a cena no Playwright (como base/captura.mjs),
// garante window.__cena (se a página não tiver, injeta um gancho automático pelos nomes padrão: cena, camK, r, const X=criaPersonagem3D)
// e injeta base/ferramentas/sonda.js.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');
export const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

export async function abreCena(pagina) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  p.on('pageerror', e => console.log('ERRO na página:', e.message));
  let auto = false;
  await p.route('http://local/**', r => {
    const f = path.join(raiz, decodeURIComponent(new URL(r.request().url()).pathname)); const ext = f.split('.').pop();
    if (ext === 'html' && f.endsWith(pagina.split('/').pop())) {
      let h = fs.readFileSync(f, 'utf8');
      if (!/window\.__cena\s*=/.test(h)) { // gancho automático (cena antiga sem o gancho)
        const ps = [...h.matchAll(/const (\w+)=criaPersonagem3D/g)].map(m => m[1]);
        const g = `window.__cena={THREE,cena,camera:camK,renderer:r,personagens:{${ps.map(n => `${n}:${n}`).join(',')}},contatos:[],auto:true};`;
        h = h.replace('window.pronto=true', g + 'window.pronto=true'); auto = true;
      }
      return r.fulfill({ body: h, contentType: 'text/html' });
    }
    r.fulfill({ path: f, contentType: ({ js: 'text/javascript', mjs: 'text/javascript', woff2: 'font/woff2', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', css: 'text/css', json: 'application/json' })[ext] || 'text/html' });
  });
  await p.goto(`http://local/${pagina}?w=320&h=180`);
  await p.waitForFunction('window.pronto', null, { timeout: 180000 });
  const tem = await p.evaluate(() => !!window.__cena);
  if (!tem) { await b.close(); throw new Error('A página não expõe window.__cena (veja base/ferramentas/LEIA-ME no SKILL animar-cena).'); }
  await p.addScriptTag({ content: fs.readFileSync(path.join(raiz, 'base/ferramentas/sonda.js'), 'utf8') });
  // sem desenhar: só atualiza a cena (muito mais rápido)
  await p.evaluate(() => { const r = window.__cena.renderer; if (r) r.render = () => {}; });
  const info = await p.evaluate(() => ({ dur: window.DUR || 0, pers: window.__sonda.personagens }));
  return { b, p, auto, ...info };
}
export function args() {
  const [, , pagina, ...resto] = process.argv; const o = { pagina };
  for (const a of resto) { const [k, v] = a.split('='); o[k] = v === undefined ? true : (isNaN(+v) ? v : +v); }
  return o;
}
// junta quadros seguidos do mesmo problema em intervalos
export function agrupa(lista, passo) {
  const abertos = new Map(), fechados = [];
  for (const a of lista) {
    const k = a.quem + '|' + a.prob, c = abertos.get(k);
    if (c && a.t - c.t1 <= passo * 1.6) { c.t1 = a.t; if (a.v > c.v) { c.v = a.v; c.tv = a.t; } c.n++; if (!c.partes.includes(a.parte)) { c.partes.push(a.parte); c.parte = c.partes.length > 1 ? c.partes.length + ' partes' : a.parte; } }
    else { if (c) fechados.push(c); abertos.set(k, { ...a, partes: [a.parte], t0: a.t, t1: a.t, tv: a.t, n: 1 }); }
  }
  return [...fechados, ...abertos.values()].sort((x, y) => x.t0 - y.t0);
}
export function tabela(linhas, unid) {
  if (!linhas.length) { console.log('  (nenhum achado)'); return; }
  console.log('  tempo (pág.)    | pior em | personagem | parte       | problema | valor');
  for (const l of linhas) {
    const prob = l.partes && l.partes.length > 1 ? l.prob + ' [' + l.partes.join(',') + ']' : l.prob;
    console.log(`  ${l.t0.toFixed(2).padStart(6)}–${l.t1.toFixed(2).padEnd(7)} | ${l.tv.toFixed(2).padStart(7)} | ${l.quem.padEnd(10)} | ${l.parte.padEnd(11)} | ${prob} | ${unid(l.v, l)}`);
  }
}
