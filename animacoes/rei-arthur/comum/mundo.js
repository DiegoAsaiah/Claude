// comum/mundo.js · Rei Arthur: base comum das 4 partes (render vertical, materiais, elenco, cenários, legenda, tempos).
// Cada cena (cenaNN-parteN.html) importa daqui e só define as batidas, a atuação e as câmeras.
import * as THREE from 'three';
import { criaPersonagem3D } from '../../../base/personagem-3d.js';
export { THREE };
export const QS = new URLSearchParams(location.search);
export const PREVIA = QS.get('previa') === '1';
export const W = innerWidth || 1080, H = innerHeight || 1920;
export const L = (a, b, x) => a + (b - a) * x, cl = x => Math.min(1, Math.max(0, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const pulso = (b, a, d) => Math.sin(cl((b - a) / d) * Math.PI);
// chaves numéricas com easing: kk(t,[[t0,v0],[t1,v1],...])
export function kk(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, va] = K[i], [b, vb] = K[i + 1]; if (t <= b) return va + (vb - va) * sm((t - a) / (b - a)); } return K[K.length - 1][1]; }
export function kv(t, K) { if (t <= K[0][0]) return K[0][1].clone(); for (let i = 0; i < K.length - 1; i++) { const [a, va] = K[i], [b, vb] = K[i + 1]; if (t <= b) return va.clone().lerp(vb, sm((t - a) / (b - a))); } return K[K.length - 1][1].clone(); }

// ---------- renderer ----------
export function criaRender() {
  const r = new THREE.WebGLRenderer(PREVIA ? { antialias: false, powerPreference: 'high-performance' } : { antialias: true, preserveDrawingBuffer: true });
  if (PREVIA) r.setPixelRatio(Math.min(1, +(QS.get('px')) || 1));
  r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  if (PREVIA) { r.shadowMap.autoUpdate = false; let n = 0, u = 0; const R0 = r.render.bind(r); r.render = (s, c) => { const a = performance.now(); if (a - u > 300 || ++n % 3 === 0) { r.shadowMap.needsUpdate = true; n = 0; } u = a; R0(s, c); }; }
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  document.body.appendChild(r.domElement); return r;
}
// ---------- materiais e peças ----------
const gm = new THREE.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, THREE.RedFormat); gm.minFilter = gm.magFilter = THREE.NearestFilter; gm.needsUpdate = true;
const cacheM = {};
export const toon = (c, o = {}) => { const k = c + JSON.stringify(o); if (!Object.keys(o).length && cacheM[k]) return cacheM[k]; const m = new THREE.MeshToonMaterial({ color: c, gradientMap: gm, ...o }); if (!Object.keys(o).length) cacheM[k] = m; return m; };
export function contorno(w) { const m = new THREE.MeshBasicMaterial({ color: '#07070b', side: THREE.BackSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * ' + w.toFixed(4) + ';'); }; return m; }
const OLs = {}; const olDe = w => OLs[w] || (OLs[w] = contorno(w));
export function peca(geo, cor, pai, pos = [0, 0, 0], ol = .012, sombra = true) {
  const m = new THREE.Mesh(geo, typeof cor === 'string' ? toon(cor) : cor); m.position.set(...pos); m.castShadow = m.receiveShadow = sombra;
  if (ol) m.add(new THREE.Mesh(geo, olDe(ol))); if (pai) pai.add(m); return m;
}
export const caixa = (w, h, d, cor, pai, pos, ol) => peca(new THREE.BoxGeometry(w, h, d), cor, pai, pos, ol);
export const cil = (r1, r2, h, cor, pai, pos, ol, seg = 16) => peca(new THREE.CylinderGeometry(r1, r2, h, seg), cor, pai, pos, ol);
export const esfera = (r, cor, pai, pos, ol) => peca(new THREE.SphereGeometry(r, 20, 14), cor, pai, pos, ol);
export const rnd = s => { let x = s; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
export function textura(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const brilhoT = textura(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
export function brilho(cor, esc, pai, pos) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoT, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(esc); s.position.set(...pos); pai.add(s); return s; }
// céu em degradê (esfera por dentro)
export function ceu(cena, cores) {
  const t = textura(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); cores.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); cena.add(m); return m;
}
// ---------- espada (lâmina para +y a partir do cabo; origem = centro do cabo) ----------
export function espada(o = {}) {
  const g = new THREE.Group(); const aco = toon(o.aco || '#c9d2dc'), ouro = toon(o.ouro || '#d9a93a'), couro = toon(o.couro || '#4a2c1a');
  const cb = o.cabo || .17; /* cabo mais longo (o.cabo) para pegada de duas mãos sem os punhos se cruzarem */
  peca(new THREE.CylinderGeometry(.016, .018, cb, 10), couro, g, [0, 0, 0], .004);                       // cabo
  peca(new THREE.SphereGeometry(.028, 14, 10), ouro, g, [0, -cb / 2 - .015, 0], .004);                      // pomo
  peca(new THREE.BoxGeometry(.22, .028, .04), ouro, g, [0, cb / 2 + .015, 0], .004);                        // guarda
  const lam = new THREE.Group(); lam.position.y = cb / 2 + .029; g.add(lam);
  const comp = o.comp || .78; const lg = new THREE.BoxGeometry(.05, comp, .012); lg.translate(0, comp / 2, 0);
  const lamina = peca(lg, aco, lam, [0, 0, 0], .004); const pg = new THREE.ConeGeometry(.0354, .07, 4); pg.rotateY(Math.PI / 4); pg.scale(1, 1, .24);
  const ponta = peca(pg, aco, lam, [0, comp + .035, 0], .004);
  const fio = new THREE.Mesh(new THREE.BoxGeometry(.012, comp * .92, .014), new THREE.MeshBasicMaterial({ color: '#eef4ff' })); fio.position.y = comp * .48; lam.add(fio);
  g.userData = { lam, lamina, ponta, comp, aco, cabo: cb };
  return g;
}
// segura uma espada pelo cabo com a mão (mão do rig: y local aponta para o punho; os dedos fecham em volta do cabo)
// devolve onde o cabo fica no mundo; a espada sai da MESMA posição da mão (contato sem folga)
export function naMao(esp, mao, giro = 0) {
  mao.updateWorldMatrix(true, false);
  const p = mao.localToWorld(V(0, -.05, .03)); esp.position.copy(p);
  const q = mao.getWorldQuaternion(new THREE.Quaternion());
  esp.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + giro, 0, Math.PI / 2)));
  return p;
}
// ---------- elenco ----------
export const ELENCO = {
  arthurJovem: { pele: '#e9b996', cabelo: '#8a5a2e', cabeloFundo: '#6b4322', moletom: '#b08a5a', moletomEsc: '#7a5c38', calca: '#5c6038', tenis: '#4a3020', sola: '#2a1a10', cabeloTipo: 'liso', bochecha: '#e58f72' },
  arthurRei: { pele: '#e3b08c', cabelo: '#8a5a2e', cabeloFundo: '#6b4322', moletom: '#9e1f22', moletomEsc: '#6e1416', calca: '#6f7680', tenis: '#3a2a1e', sola: '#1e140c', cabeloTipo: 'liso', bochecha: '#d98a70' },
  arthurVelho: { pele: '#d8a585', cabelo: '#b9b6b0', cabeloFundo: '#9c9993', moletom: '#7e1c1e', moletomEsc: '#561214', calca: '#5c626b', tenis: '#3a2a1e', sola: '#1e140c', cabeloTipo: 'liso', bochecha: '#c98a72' },
  merlin: { pele: '#e2b597', cabelo: '#e8e6e0', cabeloFundo: '#cfccc5', moletom: '#24306a', moletomEsc: '#161e48', calca: '#24306a', tenis: '#2a2018', sola: '#140e0a', cabeloTipo: 'longo', bochecha: '#e09a86' },
  dama: { pele: '#eed6c8', cabelo: '#d6dce6', cabeloFundo: '#b6bfcc', moletom: '#8fc3e0', moletomEsc: '#5f97b8', calca: '#8fc3e0', tenis: '#8fc3e0', sola: '#5f97b8', cabeloTipo: 'longo', bochecha: '#f0a8b0' },
  guinevere: { pele: '#f0cdb6', cabelo: '#8e3a1e', cabeloFundo: '#6a2a14', moletom: '#2f7a4a', moletomEsc: '#1e5232', calca: '#2f7a4a', tenis: '#3a2a1e', sola: '#1e140c', cabeloTipo: 'longo', bochecha: '#f09a92' },
  lancelot: { pele: '#d9a07a', cabelo: '#17171c', cabeloFundo: '#0e0e12', moletom: '#2c5aa8', moletomEsc: '#1c3c74', calca: '#9aa3ad', tenis: '#4a4f57', sola: '#22252a', cabeloTipo: 'franja', bochecha: '#cf8a6e' },
  mordred: { pele: '#e6d6cc', cabelo: '#141418', cabeloFundo: '#0c0c10', moletom: '#26402c', moletomEsc: '#16281a', calca: '#2a2c31', tenis: '#1a1a1d', sola: '#0c0c0e', cabeloTipo: 'preso', bochecha: '#d4a8a0' },
};
const BASE_C = { contorno: '#0d0d10', pupila: '#1a120c', boca: '#3a1810', toon: true, poder: '#ffffff', camiseta: '#555555' };
export function acharCabeca(g) { let c = null; g.traverse(o => { if (!c && o.isMesh && o.geometry.type === 'SphereGeometry' && Math.abs(o.geometry.parameters.radius - .19) < 1e-6 && o.geometry.parameters.widthSegments === 40) c = o.parent; }); return c; }
export const matsDe = (g, hex) => { const s = new Set(); g.traverse(o => { if (o.isMesh && o.material && o.material.color && o.material.color.getHexString() === hex) s.add(o.material); }); return [...s]; };
// POSE padrão da atuação
export const POSE0 = () => ({ olhar: null, piscar: [], semPiscar: false, bodyX: 0, slouch: 0, shrug: 0, roll: 0, breathe: 0, faceY: 0, faceX: 0, nod: 0, eyeOpen: 1, pupX: 0, pupY: 0,
  browUp: .1, browDet: 0, browSad: 0, mCurve: .05, mOpen: 0, hood: 0, armR: [[0, 'rest']], armL: [[0, 'rest']], modeR: 'relax', modeL: 'relax', vapor: -1, gotaCai: -1, gota: -1, poder: 0, passo: 0, passoAmp: 0, senta: 0, agacha: 0, cadeira: 0 });
// cria um ator: rig + acessórios. o.esc = altura relativa. Devolve {E (estado da pose, editar a cada quadro), g (grupo), cab, P (rig)}
export function ator(nome, cena, camera, o = {}) {
  const ref = { E: POSE0() };
  const P = criaPersonagem3D(() => ref.E, { estilo: 'stick', cores: { ...BASE_C, ...(ELENCO[o.estilo || nome] || {}), ...(o.cores || {}) }, camPos: () => camera.position, semente: o.semente || nome.length * 37 });
  const g = P.grupo; g.scale.setScalar(o.esc || 1); cena.add(g);
  const cab = acharCabeca(g);
  // sem sombra própria na cabeça (lição P8 do telecinese: disco claro em volta de um olho)
  cab.traverse(m => { if (m.isMesh) { m.receiveShadow = false; m.castShadow = false; } });
  const A = { nome, P, g, cab, get E() { return ref.E; }, set E(v) { ref.E = v; }, ac: {} };
  // tronco (pai dos braços)
  A.tronco = P.maos.dir.parent;
  P.anima(0); // sem isso a boca aberta (esfera de raio 1) fica gigante até o primeiro anima
  return A;
}
// ---------- acessórios ----------
export function coroa(A, cor = '#e0b040', y = .175) {
  const g = new THREE.Group(); g.position.set(0, y, -.01); A.cab.add(g);
  peca(new THREE.CylinderGeometry(.168, .175, .06, 24, 1, true), toon(cor, { side: THREE.DoubleSide }), g, [0, 0, 0], .005);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const p = peca(new THREE.ConeGeometry(.024, .07, 4), cor, g, [Math.sin(a) * .168, .06, Math.cos(a) * .168], .004); }
  esfera(.016, '#c0262a', g, [0, .01, .177], .003);
  A.ac.coroa = g; return g;
}
export function barba(A, cor, comp = .12, larg = 1) {
  // barba abaixo da boca (não cobre olhos nem boca): calota da metade de baixo, colada no queixo; bigode acima da boca
  const g = new THREE.Group(); A.cab.add(g); g.position.set(0, -.115, .05);
  const geo = new THREE.SphereGeometry(.13, 22, 14, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5); geo.scale(larg, comp / .08, .8);
  peca(geo, cor, g, [0, 0, 0], .005);
  [-1, 1].forEach(s => { const m = peca(new THREE.CapsuleGeometry(.012, .045, 4, 8), cor, g, [s * .03, .045, .118], .003); m.rotation.z = -s * 1.25; });
  A.ac.barba = g; return g;
}
export function chapeuMago(A) {
  const g = new THREE.Group(); g.position.set(0, .13, -.01); A.cab.add(g);
  peca(new THREE.CylinderGeometry(.33, .33, .02, 28), '#1d2758', g, [0, 0, 0], .006);
  const c = peca(new THREE.ConeGeometry(.19, .5, 24), '#1d2758', g, [0, .25, 0], .006); c.rotation.x = -.18;
  esfera(.02, '#e8d070', g, [0, .1, .17], .003); A.ac.chapeu = g; return g;
}
// tiara: aro dourado ASSENTADO na cabeça (raio um pouco maior que a cabeça, ~.2), um pouco mais alto atrás, com uma ponta pequena na frente e a pedra azul; não é auréola
export function tiara(A) {
  const g = new THREE.Group(); g.position.set(0, .125, .0); g.rotation.x = -.12; A.cab.add(g);
  const arco = Math.PI * 1.3; // aro pela frente e pelos lados (a parte de trás fica escondida no cabelo)
  peca(new THREE.CylinderGeometry(.2, .205, .028, 36, 1, true, -arco / 2, arco), toon('#e8c860', { side: THREE.DoubleSide }), g, [0, 0, 0], .003);
  const ponta = peca(new THREE.ConeGeometry(.026, .06, 4), '#e8c860', g, [0, .042, .2], .003); ponta.scale.z = .35;
  esfera(.016, '#5ac0e0', g, [0, .012, .207], .003); A.ac.tiara = g; return g;
}
// capa: placa curva presa nos ombros (no tronco); balança com o vento/passo
export function capa(A, cor, comp = .95) {
  const g = new THREE.Group(); g.position.set(0, .5, -.12); A.tronco.add(g);
  const geo = new THREE.CylinderGeometry(.2, .34, comp, 18, 6, true, Math.PI * .62, Math.PI * .76); geo.translate(0, -comp / 2, 0);
  const m = peca(geo, toon(cor, { side: THREE.DoubleSide }), g, [0, 0, 0], .006); m.scale.z = .55; A.ac.capa = g; return g;
}
// saia/vestido/túnica longa: cone preso na cintura (cobre as pernas)
export function saia(A, cor, comp = .58, abre = .3) {
  const g = new THREE.Group(); A.g.add(g); g.position.y = .62;
  const geo = new THREE.CylinderGeometry(.17, abre, comp, 22, 3, true); geo.translate(0, -comp / 2, 0);
  peca(geo, toon(cor, { side: THREE.DoubleSide }), g, [0, 0, 0], .006); A.ac.saia = g; return g;
}
// cota de malha: peito/ombros metálicos por cima da túnica + sobreveste colorida com faixa
export function armadura(A, aco = '#8f99a6', veste = null, faixa = null) {
  const g = new THREE.Group(); A.tronco.add(g);
  [-1, 1].forEach(s => { const o = peca(new THREE.SphereGeometry(.08, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), aco, g, [s * .2, .47, 0], .005); o.rotation.z = -s * .5; });
  if (veste) { const v = peca(new THREE.CylinderGeometry(.165, .19, .42, 18, 1, true), toon(veste, { side: THREE.DoubleSide }), g, [0, .23, 0], .005); v.scale.z = .8;
    if (faixa) { const f = peca(new THREE.BoxGeometry(.06, .4, .01), faixa, g, [0, .23, .155], 0); } }
  A.ac.armadura = g; return g;
}
// túnica: sobreveste lisa + cinto (cobre o bolso do moletom do rig)
export function tunica(A, cor, cinto = '#3a2414') { const g = new THREE.Group(); A.tronco.add(g);
  const v = peca(new THREE.CylinderGeometry(.168, .2, .44, 18, 1, true), toon(cor, { side: THREE.DoubleSide }), g, [0, .22, 0], .005); v.scale.z = .8;
  const c = peca(new THREE.CylinderGeometry(.172, .175, .04, 18, 1, true), toon(cinto, { side: THREE.DoubleSide }), g, [0, .1, 0], .004); c.scale.z = .82; A.ac.tunica = g; return g; }
export function elmo(A, cor = '#8f99a6') { const g = new THREE.Group(); A.cab.add(g); g.position.set(0, .03, -.005);
  peca(new THREE.SphereGeometry(.215, 22, 14, 0, Math.PI * 2, 0, Math.PI * .5), cor, g, [0, 0, 0], .006); peca(new THREE.BoxGeometry(.035, .16, .03), cor, g, [0, -.02, .215], .004); A.ac.elmo = g; return g; }
export function cajado(cor = '#6a4428') { const g = new THREE.Group(); peca(new THREE.CylinderGeometry(.018, .022, 1.7, 8), cor, g, [0, 0, 0], .004); esfera(.05, '#a8d8ff', g, [0, .88, 0], .004); return g; }
// ---------- andar: a fase do passo sai da distância percorrida (pé não escorrega) ----------
export function caminho(t, K) { // K=[[t,Vector3],...] → posição, direção, velocidade
  const p = kv(t, K), q = kv(t + .02, K), d = q.clone().sub(p); const v = d.length() / .02; return { p, dir: d.lengthSq() > 1e-8 ? d.normalize() : null, v };
}
export function distAte(t, K, n = 60) { let s = 0, a = kv(K[0][0], K); const t0 = K[0][0]; if (t <= t0) return 0; for (let i = 1; i <= n; i++) { const b = kv(t0 + (t - t0) * i / n, K); s += b.distanceTo(a); a = b; } return s; }
export function anda(A, t, K, esc = 1, passo = .62) { const c = caminho(t, K); A.g.position.copy(c.p); const d = distAte(t, K) / esc; A.E.passo = d / passo * Math.PI; A.E.passoAmp = cl(c.v / esc / .6) ; return c; }
// ---------- legenda (palavra falada em amarelo) ----------
export function criaLegenda() {
  const cv = document.createElement('canvas'); cv.id = 'leg'; Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 6 }); document.body.appendChild(cv);
  cv.width = W; cv.height = H; const g = cv.getContext('2d'); let ult = '';
  return (falas, t, extra) => { // falas: [{t0, palavras:[[w,s,e]]}]
    let f = null; for (const x of falas) { const fim = x.t0 + x.palavras[x.palavras.length - 1][2] + .35; if (t >= x.t0 - .05 && t < fim) f = x; }
    const chave = f ? f.id + ':' + f.palavras.findIndex(w => t - f.t0 < w[2]) : ''; const ch2 = chave + (extra ? extra(null) : '');
    if (ch2 === ult) return; ult = ch2; g.clearRect(0, 0, W, H); if (extra) extra(g);
    if (!f) return;
    const k = W / 1080; g.font = `900 ${Math.round(64 * k)}px "Arial Black",Impact,sans-serif`; g.textAlign = 'left'; g.lineJoin = 'round';
    const ws = f.palavras.map(w => w[0].toUpperCase()); const larg = W * .84; const linhas = [[]]; let lx = 0;
    ws.forEach((w, i) => { const ww = g.measureText(w + ' ').width; if (lx + ww > larg && linhas[linhas.length - 1].length) { linhas.push([]); lx = 0; } linhas[linhas.length - 1].push(i); lx += ww; });
    // janela: no máximo 2 linhas, as que contêm a palavra atual
    const ia = f.palavras.findIndex(w => t - f.t0 < w[2]), atual = ia < 0 ? f.palavras.length - 1 : ia; /* depois da última palavra fica na última página (antes voltava à 1ª por 0,35 s) */ let li = linhas.findIndex(l => l.includes(atual)); if (li < 0) li = linhas.length - 1;
    const ini = Math.max(0, Math.min(li, linhas.length - 2)) - (li % 2 === 1 && li > 0 ? 0 : 0); const vis = linhas.slice(Math.floor(li / 2) * 2, Math.floor(li / 2) * 2 + 2);
    const y0 = H * .70; const lh = 82 * k;
    vis.forEach((l, j) => { const tw = l.reduce((s, i) => s + g.measureText(ws[i] + ' ').width, 0); let x = (W - tw) / 2;
      l.forEach(i => { const w = ws[i]; const falada = t - f.t0 >= f.palavras[i][1] - .02; g.lineWidth = 14 * k; g.strokeStyle = '#000'; g.strokeText(w, x, y0 + j * lh);
        g.fillStyle = (i === atual && falada) ? '#ffd400' : '#ffffff'; g.fillText(w, x, y0 + j * lh); x += g.measureText(w + ' ').width; }); });
  };
}
// ---------- tempos ----------
// MIN: {b1:dur,...}; FO: {fala:[batida, início na batida]}; T: audio/tempos.json
export function tempos(MIN, FO, T) {
  const BAT = Object.entries(MIN), B = {}, BF = {}; let s = 0; for (const [k, d] of BAT) { B[k] = s; s += d; BF[k] = s; }
  const F = {}; for (const [id, [kb, o]] of Object.entries(FO)) F[id] = B[kb] + o;
  const FALAS = Object.keys(FO).map(id => ({ id, t0: F[id], palavras: T[id].palavras }));
  const batida = t => { for (const [k] of BAT) if (t < BF[k]) return [k, t - B[k]]; const k = BAT[BAT.length - 1][0]; return [k, t - B[k]]; };
  return { B, BF, F, FIM: s, FALAS, batida, bt: (k, x = 0) => B[k] + x, DB: k => BF[k] - B[k], cortes: BAT.map(([k]) => B[k]).slice(1) };
}

// ---------- pegada de cabo (espada, cajado, vassoura) sem folga ----------
// A mão do rig: y local = para o punho, z = frente da palma, dedos fecham para +z. O cabo passa em OFS (no espaço da mão), no eixo x da mão.
export const OFS = V(0, -.05, .034);
// orientação da mão para um cabo com eixo `eixo` (para onde a lâmina sai) e palma virada para `palma`; s = lado (1 dir, -1 esq)
export function quatCabo(eixo, palma, s) {
  const X = eixo.clone().normalize().multiplyScalar(s); const Z = palma.clone(); Z.addScaledVector(X, -Z.dot(X)).normalize();
  const Y = new THREE.Vector3().crossVectors(Z, X); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
}
// onde o punho tem que ficar para a mão segurar o ponto C do cabo com essa orientação
export const punhoPara = (C, q, esc = 1) => C.clone().sub(OFS.clone().multiplyScalar(esc).applyQuaternion(q));
// orientação da mão relaxada (braço caído, palma para dentro) presa ao corpo: partida estável para giraMao
export function quatRelax(grupo, s) { const Y = V(0, 1, 0), Z = V(-s, 0, .25).normalize(); const X = new THREE.Vector3().crossVectors(Y, Z);
  return grupo.getWorldQuaternion(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z))); }
// depois do anima: gira a mão (peso w 0..1, mistura com a orientação do rig) — o punho já está no lugar
// q0 (opcional): orientação de partida estável (ex. quatRelax). Sem q0 parte da orientação do rig, que pode virar num quadro quando o antebraço fica paralelo à palma.
export function giraMao(mao, q, w = 1, q0 = null) { if (w <= 0) return; mao.updateWorldMatrix(true, false); const pq = mao.parent.getWorldQuaternion(new THREE.Quaternion());
  const atual = q0 ? q0.clone() : mao.getWorldQuaternion(new THREE.Quaternion()); const alvo = atual.clone().slerp(q, cl(w)); mao.quaternion.copy(pq.invert().multiply(alvo)); mao.updateWorldMatrix(false, true); }
// posiciona o objeto (origem no centro do cabo, eixo +y) com o cabo no ponto C e eixo `eixo`
export function poeObjeto(obj, C, eixo) { obj.position.copy(C); obj.quaternion.setFromUnitVectors(V(0, 1, 0), eixo.clone().normalize()); }
// ---------- boca pela fala (palavras com tempo) ----------
export function boca(fala, t) { if (!fala) return 0; const u = t - fala.t0; for (const w of fala.palavras) { if (u >= w[1] - .03 && u <= w[2] + .02) { return .18 + .42 * Math.abs(Math.sin((u - w[1]) * 11.5)); } } return 0; }
// ---------- figurantes (cavaleiros variados) ----------
export const CAVALEIROS = [
  { pele: '#c98e6a', cabelo: '#3a2416', moletom: '#6e7a3a', moletomEsc: '#4a5226', calca: '#8a929c', tenis: '#3a2a1e', sola: '#1e140c', cabeloTipo: 'cachos', veste: '#6e7a3a', faixa: '#d8c060', elmo: false, barba: '#3a2416', esc: 1.14 },
  { pele: '#e8c0a0', cabelo: '#c89040', moletom: '#3a4a8a', moletomEsc: '#26305a', calca: '#8a929c', tenis: '#2a2a2e', sola: '#111', cabeloTipo: 'liso', veste: '#3a4a8a', faixa: '#e8e8e8', elmo: true, esc: 1.04 },
  { pele: '#8a5a3c', cabelo: '#1a1410', moletom: '#8a3a6a', moletomEsc: '#5a2444', calca: '#7a828c', tenis: '#3a2a1e', sola: '#1e140c', cabeloTipo: 'militar', veste: '#8a3a6a', faixa: null, elmo: false, barba: '#1a1410', esc: 1.08 },
  { pele: '#f0d0b8', cabelo: '#6a6a70', moletom: '#a86a2a', moletomEsc: '#6e441a', calca: '#8a929c', tenis: '#2a2a2e', sola: '#111', cabeloTipo: 'preso', veste: '#a86a2a', faixa: '#2a2a2a', elmo: true, esc: .98 },
  { pele: '#d49a78', cabelo: '#5a3018', moletom: '#2a6a6a', moletomEsc: '#1a4444', calca: '#7a828c', tenis: '#3a2a1e', sola: '#1e140c', cabeloTipo: 'franja', veste: '#2a6a6a', faixa: '#c0a040', elmo: false, esc: 1.0 },
  { pele: '#b07a58', cabelo: '#2a1a12', moletom: '#5a5a62', moletomEsc: '#3a3a40', calca: '#8a929c', tenis: '#2a2a2e', sola: '#111', cabeloTipo: 'cachos', veste: '#7a1a1a', faixa: '#e0e0e0', elmo: false, barba: '#2a1a12', esc: 1.1 },
];
export function cavaleiro(i, cena, camera) { const c = CAVALEIROS[i % CAVALEIROS.length]; const A = ator('cav' + i, cena, camera, { cores: c, esc: c.esc, semente: 300 + i * 17 });
  armadura(A, '#8f99a6', c.veste, c.faixa); if (c.elmo) elmo(A); if (c.barba) barba(A, c.barba, .07); A.cor = c; return A; }
// ---------- cenários ----------
function chaoM(cor, w, d, pai, pos) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(cor)); m.rotation.x = -Math.PI / 2; m.position.set(...pos); m.receiveShadow = true; pai.add(m); return m; }
export function pedra(pai, pos, esc, cor = '#6e6a66', seed = 1) { const g = new THREE.IcosahedronGeometry(1, 1); const R = rnd(seed); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = .8 + R() * .35; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals();
  const m = peca(g, cor, pai, pos, .02); m.scale.set(...(Array.isArray(esc) ? esc : [esc, esc, esc])); return m; }
// LAGO (x0): margem em z≈-1,2; água z<-1,2; morros e ilha ao fundo. hora: 'por' (pôr do sol) | 'nevoa' (manhã)
export function lago(cena, x0, hora) {
  const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chaoM(hora === 'por' ? '#4a5a3a' : '#5a6e4a', 30, 14, g, [0, 0, 5]);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), new THREE.MeshPhongMaterial({ color: hora === 'por' ? '#3a3a5e' : '#5a7a8a', shininess: 90, specular: hora === 'por' ? '#ffb070' : '#d0e0f0', transparent: true, opacity: .93 }));
  agua.rotation.x = -Math.PI / 2; agua.position.set(0, -.04, -31.2); g.add(agua);
  const R = rnd(7); for (let i = 0; i < 26; i++) pedra(g, [-12 + i * 1 + R() * .5, .02, -1.2 + R() * .5], [.2 + R() * .25, .12 + R() * .1, .2 + R() * .2], '#5e5a56', i + 3);
  for (let i = 0; i < 40; i++) { const j = cil(.008, .012, .5 + R() * .4, '#5a6a32', g, [-8 + R() * 16, .3, -1.0 + R() * .6], 0, 5); j.rotation.z = (R() - .5) * .3; }
  // morros
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(hora === 'por' ? '#2e2a44' : '#5e7488', { fog: true })); m.scale.set(14 + i * 3, 4 + (i % 3) * 2, 6); m.position.set(-40 + i * 16, -.1, -60 - (i % 2) * 8); g.add(m); }
  const ilha = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon(hora === 'por' ? '#262238' : '#4e6478')); ilha.scale.set(6, 3.2, 3); ilha.position.set(8, -.1, -34); g.add(ilha);
  const torre = cil(.25, .3, 2.2, hora === 'por' ? '#262238' : '#4e6478', g, [8.4, 3.4, -34], 0); g.userData = { agua, ilha };
  // névoa baixa (sprites)
  const nv = []; for (let i = 0; i < (hora === 'por' ? 8 : 16); i++) { const s = brilho(hora === 'por' ? '#c8a0b0' : '#e8eef4', 6 + R() * 5, g, [-14 + R() * 28, .4 + R() * .6, -3 - R() * 16]); s.material.blending = THREE.NormalBlending; s.material.opacity = hora === 'por' ? .18 : .45; s.scale.y *= .3; nv.push(s); }
  g.userData.nevoa = nv; return g;
}
// ESTÁBULO (x0): interior de madeira, feno, porta aberta para +x
export function estabulo(cena, x0) { const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chaoM('#7a6040', 10, 8, g, [0, 0, 0]); caixa(10, 3.2, .2, '#7a5232', g, [0, 1.6, -2.6], .02); caixa(.2, 3.2, 8, '#6e4a2c', g, [-3.4, 1.6, 0], .02);
  caixa(.2, 3.2, 2.6, '#6e4a2c', g, [3.4, 1.6, -1.3], .02); caixa(.2, 1.0, 2.0, '#6e4a2c', g, [3.4, 2.7, 1.0], .02); // porta aberta em x=3.4, z 0..2
  for (let i = -3; i <= 3; i++) caixa(.12, 3.2, .12, '#5a3a20', g, [i * 1.1, 1.6, -2.45], .01);
  for (let i = 0; i < 4; i++) caixa(.9, .5, .6, '#d8b860', g, [-2.6 + (i % 2) * .95, .25 + Math.floor(i / 2) * .5, -1.9], .015);
  caixa(.08, 1.1, 2.4, '#5a3a20', g, [-1.2, .55, -1.2], .01); // baia
  const luz = new THREE.Mesh(new THREE.PlaneGeometry(2, 3), new THREE.MeshBasicMaterial({ color: '#fff1d0' })); luz.position.set(3.52, 1.5, 1.0); luz.rotation.y = -Math.PI / 2; g.add(luz);
  return g; }
// PRAÇA (x0): pedra com bigorna no centro (0,0,0), igreja ao fundo, bandeirolas
export const PEDRA_TOPO = .32; // altura do topo da bigorna (onde a espada entra)
export function praca(cena, x0) { const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chaoM('#9a8e7a', 40, 30, g, [0, 0, 0]);
  const R = rnd(5); for (let i = 0; i < 60; i++) { const c = caixa(.5 + R() * .3, .02, .4 + R() * .3, R() > .5 ? '#8a7e6a' : '#a89c86', g, [-8 + R() * 16, .01, -6 + R() * 12], 0); c.castShadow = false; }
  pedra(g, [0, .05, .16], [.42, .18, .24], '#7a7670', 11); caixa(.4, .1, .2, '#3a3c42', g, [0, .27, 0], .01); caixa(.24, .08, .14, '#3a3c42', g, [0, .19, 0], .01); // pedra baixa + bigorna (topo y=.32)
  // igreja
  caixa(8, 5, 2, '#b8ae9a', g, [0, 2.5, -9], .03); const tel = peca(new THREE.ConeGeometry(5.2, 2.4, 4), '#6a4a3a', g, [0, 6.2, -9], .03); tel.rotation.y = Math.PI / 4; tel.scale.z = .45;
  caixa(1.6, 9, 1.6, '#b0a690', g, [-3.2, 4.5, -8.2], .03); peca(new THREE.ConeGeometry(1.3, 2.2, 4), '#6a4a3a', g, [-3.2, 10.1, -8.2], .03).rotation.y = Math.PI / 4;
  caixa(1.4, 2.4, .1, '#3a2418', g, [0, 1.2, -7.95], .01); peca(new THREE.CircleGeometry(.6, 20), '#c8a040', g, [0, 3.6, -7.95], .005);
  // casas dos lados
  [[-8, -4], [8, -4], [-9, 2], [9, 2]].forEach(([x, z], i) => { caixa(4, 3.4, 3, i % 2 ? '#d8cbb0' : '#c8b89a', g, [x, 1.7, z], .03); const t = peca(new THREE.ConeGeometry(3, 1.6, 4), '#7a4a30', g, [x, 4.2, z], .03); t.rotation.y = Math.PI / 4; t.scale.z = .8; });
  // bandeirolas
  for (let i = 0; i < 9; i++) { const b = peca(new THREE.ConeGeometry(.18, .36, 3), ['#b02a2a', '#e0b040', '#2a4a9a'][i % 3], g, [-4 + i, 3.0 - Math.sin(i / 8 * Math.PI) * .4, -5], 0); b.rotation.z = Math.PI; }
  return g; }
