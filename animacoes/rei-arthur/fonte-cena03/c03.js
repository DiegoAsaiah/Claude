// CENA 03 · PARTE 3 · A traição: jardim à noite (Lancelot e Guinevere de mãos dadas, Arthur descobre) → salão (rainha condenada, Lancelot volta, a Távola racha) → cavaleiro contra cavaleiro.
// Plano: PLANO.md (Parte 3). t = tempo da PÁGINA (0 = início da parte 3).
// Lugares: JARDIM x=0 (noite azul) · SALÃO x=100 (trono x=100, Távola x=106). Cenários e props desta parte ficam AQUI (mundo.js é comum às 4 partes: não mexer).
import { THREE, criaRender, ator, cavaleiro, V, L, cl, sm, kk, kv, pulso, coroa, barba, tiara, capa, saia, armadura, espada, ceu, toon, peca, caixa, cil, esfera, brilho, rnd,
  quatCabo, punhoPara, giraMao, quatRelax, poeObjeto, boca, criaLegenda, tempos, anda, W, H, QS } from './comum/mundo.js';
import { T } from './comum/tempos.js';
const r = criaRender(); const cena = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(40, W / H, .05, 900);
const $ = id => document.getElementById(id);
// ===================== TEMPOS (folha de tempos: PLANO.md, Parte 3; FO igual a audio/bin/sons.py) =====================
const MIN = { b1: 4.4, b2: 2.6, b3: 2.6, b4: 1.6, b5: 3.4, b6: 5.0, b7: 4.8, b8: 4.8 };
const FO = { a17: ['b1', .2], g01: ['b2', .2], a18: ['b3', .2], l01: ['b5', .2], a19: ['b6', .2], a20: ['b7', .2], a21: ['b8', .2] };
const TP = tempos(MIN, FO, T); const { B, batida, bt, FIM } = TP;
const falaDe = id => TP.FALAS.find(f => f.id === id);
/* FOLHA DE TEMPOS (quem · ação · olha · antecipação · ação · contato · acompanhamento · quem reage)
   b1 Lancelot+Guinevere · de mãos dadas (mão D dele por baixo, palma para cima; mão E dela por cima) desde o 1º quadro · olham-se · — · — · contato 0→solta · respiram, ela sorri tímida
   b2 Guinevere · olha para a esquerda (b2 .1–.7), para a direita (1.0–1.6), volta para ele (1.9–2.4) · fala g01 · mãos seguem dadas
   b3 Arthur · já visível no vão escuro do arco · anda (b3 0–1.5, último passo mais lento) · para · close duro (corte b3 1.6), sobrancelhas baixas
   b4 os dois · olham para Arthur (cabeça b4 0–.5, olhar parado ≥.4) → susto (b4 .5–1.3) · soltam as mãos (b4 .55–1.15) · ela leva a mão ao peito
   b5 Lancelot · fala l01 curvando a cabeça (b5 .2–2.0) · vira o corpo (2.0–2.6) · corre para fora do quadro (2.2–3.4) · Guinevere olha ele ir
   b6 Guinevere entre dois guardas com tochas (já no quadro) · Arthur no trono olha para ela (b6 .4) → vira o rosto (b6 3.3–4.0) na palavra "lei"
   b7 Lancelot · entra pela porta correndo (visível desde b7 0; Guinevere olha a porta em b7 .2) · para ao lado dela (1.8) · guardas recuam 2 passos (1.0–1.9) · corte b7 2.4: a Távola racha (2.4) e as metades se afastam (2.9–4.4)
   b8 duas filas de cavaleiros em guarda · par da frente: A golpeia (antecipa .65–1.0, choque 1.0) · B golpeia (1.45–1.8) · os dois (2.55–2.9) · lâminas cruzadas paradas (2.9→fim) · corte b8 2.0: close dos dois */
const AP = {
  solta: bt('b4', .5), soltaF: bt('b5', .15), olhaA: bt('b4', 0), susto: bt('b4', .5),
  aAnda: bt('b3', 0), aPara: bt('b3', 1.5),
  lFala: bt('b5', .2), lVira: bt('b5', 1.75), lCorre: bt('b5', 1.95), lFora: bt('b5', 3.4),
  rOlha: bt('b6', .4), rVira: bt('b6', 3.3), rViraF: bt('b6', 4.0),
  lEntra: bt('b7', 0), lPara: bt('b7', 1.8), gRecua: bt('b7', 1.0), gRecuaF: bt('b7', 1.9), mesa: bt('b7', 2.4), racha: bt('b7', 2.9), rachaF: bt('b7', 4.4),
};
const CORTES = [...TP.cortes, bt('b3', 1.6), bt('b6', 2.4), AP.mesa, bt('b8', 2.0)].sort((a, b) => a - b);
// ===================== MUNDO (cenários desta parte) =====================
const chao = (cor, w, d, pai, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(cor)); m.rotation.x = -Math.PI / 2; m.position.set(...pos); m.receiveShadow = true; pai.add(m); return m; };
function arco(pai, x, z, larg, alt, cor, esp = .26) { // dois pilares + meia-volta em cima (no plano x-y)
  [-1, 1].forEach(s => caixa(esp, alt, esp, cor, pai, [x + s * larg / 2, alt / 2, z], .012));
  const t = peca(new THREE.TorusGeometry(larg / 2, esp / 2, 8, 24, Math.PI), cor, pai, [x, alt, z], .012); return t; }
function tocha() { const g = new THREE.Group(); peca(new THREE.CylinderGeometry(.022, .018, .6, 8), '#5a3a20', g, [0, 0, 0], .004); peca(new THREE.CylinderGeometry(.04, .028, .08, 8), '#3a3a40', g, [0, .32, 0], .004);
  const f = new THREE.Mesh(new THREE.ConeGeometry(.045, .16, 8), new THREE.MeshBasicMaterial({ color: '#ffb040' })); f.position.y = .43; g.add(f); const s = brilho('#ff9a30', .7, g, [0, .44, 0]); g.userData = { f, s }; return g; } // origem = centro do cabo, eixo +y
function tochaParede(pai, pos) { const g = tocha(); g.position.set(...pos); g.rotation.z = .25 * Math.sign(-pos[0] || 1); pai.add(g); return g; }
// JARDIM
const JAR = new THREE.Group(); cena.add(JAR);
chao('#1e2e30', 30, 24, JAR, [0, 0, 0]);
for (let i = 0; i < 9; i++) { const c = caixa(.7, .02, .55, i % 2 ? '#56606a' : '#4a525c', JAR, [(i % 3 - 1) * .74, .01, -1.2 + Math.floor(i / 3) * .6], 0); c.castShadow = false; } // lajes sob o arco
arco(JAR, 0, -.45, 2.0, 2.3, '#8a8a96');                                     // o arco sobre o casal
const GAL = [-3.6, -1.2, 1.2, 3.6]; GAL.forEach(x => caixa(.6, 2.6, .4, '#6e6e7a', JAR, [x, 1.3, -2.7], .015)); // galeria do fundo: vãos em x 0 e 2,4
caixa(8.0, .5, .4, '#6e6e7a', JAR, [0, 2.85, -2.7], .015);
const fundoEsc = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.2), new THREE.MeshBasicMaterial({ color: '#05060c' })); fundoEsc.position.set(0, 1.6, -3.6); JAR.add(fundoEsc); // sombra dentro da galeria
caixa(9, 3.2, .2, '#3a3a46', JAR, [0, 1.6, -3.75], .0);
{ const R = rnd(17); for (let i = 0; i < 14; i++) { const x = (i < 7 ? -1 : 1) * (1.6 + R() * 3.5), z = -1.9 + R() * 3.5; if (Math.abs(x) < 1.5 || (x < 0 && z > -.9)) continue; /* caminho de fuga do Lancelot livre */ esfera(.35 + R() * .3, R() > .5 ? '#1e3a2c' : '#24462e', JAR, [x, .3, z], .01); } }
const lua = new THREE.Mesh(new THREE.SphereGeometry(4, 24, 16), new THREE.MeshBasicMaterial({ color: '#eef2ff', fog: false })); lua.position.set(-40, 62, -170); JAR.add(lua); brilho('#9ab8ff', 40, JAR, [-40, 62, -168]);
const TJ = [tochaParede(JAR, [-1.18, 1.75, -.25]), tochaParede(JAR, [1.18, 1.75, -.25])];
const luzT = TJ.map(t => { const l = new THREE.PointLight('#ffa050', .9, 4.5, 2); l.position.copy(t.position).add(V(0, .45, .1)); JAR.add(l); return l; });
// SALÃO
const SAL = new THREE.Group(); SAL.position.x = 100; cena.add(SAL);
chao('#6a6258', 20, 14, SAL, [3, 0, -.5]);
for (let i = 0; i < 40; i++) { const c = caixa(.9, .012, .9, i % 2 ? '#5e564c' : '#726a5e', SAL, [-3 + (i % 10) * 1.0, .006, -4.5 + Math.floor(i / 10) * 1.0], 0); c.castShadow = false; }
caixa(20, 6, .3, '#8a7e6e', SAL, [3, 3, -5.6], .02);                      // parede do fundo
caixa(.3, 6, 3.6, '#7e7262', SAL, [-4.1, 3, -3.8], .02); caixa(.3, 6, 3.0, '#7e7262', SAL, [-4.1, 3, 1.5], .02); caixa(.3, 3.4, 2.0, '#7e7262', SAL, [-4.1, 4.3, -1.0], .02); // parede E com a PORTA (vão z −2..0)
const fora = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.8), new THREE.MeshBasicMaterial({ color: '#141a2a' })); fora.position.set(-4.6, 1.3, -1.0); fora.rotation.y = Math.PI / 2; SAL.add(fora); // noite lá fora
caixa(2.4, .25, 1.6, '#5a4e44', SAL, [0, .125, -4.4], .015);               // estrado do trono (topo y .25)
const TRONO = new THREE.Group(); TRONO.position.set(0, .25, -4.55); SAL.add(TRONO);
caixa(.74, .42, .6, '#6a3a1e', TRONO, [0, .21, 0], .01); caixa(.74, 1.3, .1, '#6a3a1e', TRONO, [0, .65, -.3], .01); caixa(.62, .05, .5, '#9e1f22', TRONO, [0, .445, .02], .005); caixa(.62, .9, .03, '#9e1f22', TRONO, [0, .8, -.24], .004); // assento topo y .47
[-1, 1].forEach(s => caixa(.08, .2, .55, '#6a3a1e', TRONO, [s * .37, .58, 0], .008));
for (let i = 0; i < 4; i++) { const x = [-2.6, -1.3, 1.3, 2.6][i]; caixa(.7, 2.2, .04, '#9e1f22', SAL, [x, 3.0, -5.42], .005); caixa(.7, .25, .05, '#d9a93a', SAL, [x, 2.0, -5.41], 0); }
for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.6), new THREE.MeshBasicMaterial({ color: '#2a3a66' })); w.position.set(4 + i * 1.5, 3.2, -5.44); SAL.add(w); }
const TS = [[-1.9, 1.9, -5.3], [1.9, 1.9, -5.3], [5.2, 1.9, -5.3], [8.2, 1.9, -5.3]].map(p => { const g = tocha(); g.position.set(...p); SAL.add(g); return g; });
// TÁVOLA REDONDA (duas metades; racha no meio). Cada metade leva as suas cadeiras.
const MESA = V(106, 0, -1.2), RM = 1.25;
const metade = s => { const g = new THREE.Group(); g.position.copy(MESA); cena.add(g);
  peca(new THREE.CylinderGeometry(RM, RM, .08, 40, 1, false, s > 0 ? 0 : Math.PI, Math.PI), '#7a4a28', g, [0, .74, 0], .01);
  caixa(.02, .08, RM * 2, '#4a2a14', g, [s * .01, .74, 0], 0);                  // face do corte
  peca(new THREE.CylinderGeometry(.08, .1, .7, 10, 1, false, s > 0 ? 0 : Math.PI, Math.PI), '#5a3418', g, [0, .35, 0], .006);
  for (let i = 0; i < 4; i++) { const a = (s > 0 ? 0 : Math.PI) + (i + .5) / 4 * Math.PI; const cx = Math.sin(a) * (RM + .32), cz = Math.cos(a) * (RM + .32);
    const c = new THREE.Group(); c.position.set(cx, 0, cz); c.rotation.y = a + Math.PI; g.add(c); caixa(.44, .06, .42, '#6a3a1e', c, [0, .45, 0], .006); caixa(.44, .7, .06, '#6a3a1e', c, [0, .8, -.2], .006);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => caixa(.05, .45, .05, '#5a3018', c, [u * .18, .225, v * .17], 0)); }
  return g; };
const MESA_A = metade(1), MESA_B = metade(-1);
const fenda = new THREE.Mesh(new THREE.BoxGeometry(.03, .01, 1), new THREE.MeshBasicMaterial({ color: '#ffcf7a' })); fenda.position.set(MESA.x, .785, MESA.z); cena.add(fenda);
const ceuN = ceu(cena, [[0, '#060816'], [.45, '#0e1838'], [.52, '#1e2c58'], [1, '#05060c']]);
const hemi = new THREE.HemisphereLight('#8aa0e0', '#1a1a2a', .9); cena.add(hemi);
const sol = new THREE.DirectionalLight('#b8c8ff', 1.2); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: .5, far: 40 }); sol.shadow.bias = -.0004; cena.add(sol, sol.target);
const luzRosto = new THREE.DirectionalLight('#ffd0a0', .5); cena.add(luzRosto, luzRosto.target); // preenchimento quente (tochas) para o rosto ficar legível no escuro
// ===================== ELENCO =====================
const ESC_R = 1.0, ESC_L = 1.02, ESC_G = .95;
const AR = ator('arthurRei', cena, cam, { esc: ESC_R, semente: 13 }); coroa(AR); barba(AR, '#7a4e28', .06); capa(AR, '#9e1f22', .9); armadura(AR, '#8f99a6', '#9e1f22', '#d9a93a');
const LA = ator('lancelot', cena, cam, { esc: ESC_L, semente: 29 }); armadura(LA, '#b8c2cc', '#2c5aa8', '#f0f0f0');
const GU = ator('guinevere', cena, cam, { esc: ESC_G, semente: 31 }); saia(GU, '#2f7a4a', .62, .34); tiara(GU);
const CAV = [0, 1, 2, 3, 4, 5].map(i => cavaleiro(i, cena, cam));
const ESPS = CAV.map((A, i) => { const e = espada({ comp: .72 }); cena.add(e); return e; });
const TG = [tocha(), tocha()]; TG.forEach(t => cena.add(t));                 // tochas dos guardas (cav1 e cav3)
// ===================== AJUDAS =====================
const ry = (A, a) => { A.g.rotation.y = a; };
const rumo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const cabeca = A => { A.g.updateMatrixWorld(true); return A.cab.localToWorld(V(0, 0, 0)); };
function reset(A) { const E = A.E; Object.assign(E, { olhar: null, armR: [[0, 'rest']], armL: [[0, 'rest']], modeR: 'relax', modeL: 'relax', passo: 0, passoAmp: 0, senta: 0, agacha: 0, cadeira: 0, slouch: 0, shrug: 0, faceX: 0, faceY: 0, nod: 0, mOpen: 0, mCurve: .05, browUp: .1, browDet: 0, browSad: 0, eyeOpen: 1, roll: 0, giro: 0, poloR: V(1, -.7, -.2), poloL: V(-1, -.7, -.2), apertoCurl: .95, semPiscar: false }); E.breathe = 0; A.g.position.y = 0; }
const mixV = (a, b, t, t0, d = .5) => a.clone().lerp(b, sm((t - t0) / d));
const resp = (t, s = 0) => Math.sin(t * 1.9 + s) * .012;
const frente = (A, d = 1) => V(Math.sin(A.g.rotation.y), 0, Math.cos(A.g.rotation.y)).multiplyScalar(d);
const quatBase = (X, Y, Z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
// ===================== MÃOS DADAS (uma função para as duas mãos) =====================
// Casal frente a frente no eixo x, girado para a câmera. Mão D dele por baixo (palma para cima), mão E dela por cima (palma para baixo), dedos para o outro.
const LSUS = 1.0, GSUS = 1.5; /* no susto os dois viram o corpo para o Arthur (rosto para a câmera do b4) */
const PL = V(-.25, 0, .02), PG = V(.25, 0, .02), GIRO_C = .42; // posições e quanto viram para a câmera (+z)
function maosDadas() { const C = V(0, .93, .14);                               // ponto do toque, na frente entre os dois
  const d = PG.clone().sub(PL).setY(0).normalize(); const up = V(0, 1, 0);
  const YL = d.clone().negate(), ZL = up.clone(), XL = new THREE.Vector3().crossVectors(YL, ZL); const qL = quatBase(XL, YL, ZL);
  const YG = d.clone(), ZG = up.clone().negate(), XG = new THREE.Vector3().crossVectors(YG, ZG); const qG = quatBase(XG, YG, ZG);
  const palmaL = C.clone().add(V(0, -.017, 0)), palmaG = C.clone().add(V(0, .017, 0));
  const wL = palmaL.clone().addScaledVector(d, -.055 * ESC_L), wG = palmaG.clone().addScaledVector(d, .052 * ESC_G); // punho = palma − dedos·5 cm
  return { wL, wG, qL, qG, C }; }
const MD = maosDadas();
// ===================== ESPADAS E TOCHAS NA MÃO =====================
function segura(A, s, C, eixo, esc, t0 = 0, t1 = 0) { // devolve q; A.E arm recebe o punho
  const corpo = A.g.localToWorld(V(0, .95, 0)); const palma = corpo.sub(C).setY(0); palma.addScaledVector(eixo, -palma.dot(eixo)); if (palma.lengthSq() < 1e-6) palma.set(-s, 0, 0);
  const q = quatCabo(eixo, palma.normalize(), s); const k = s > 0 ? 'armR' : 'armL'; A.E[k] = [[0, punhoPara(C, q, esc)]]; A.E[s > 0 ? 'modeR' : 'modeL'] = 'aperto'; A.E.apertoCurl = 1.12; return q; }
// ===================== ATUAÇÃO POR QUADRO =====================
const AR_INI = V(2.4, 0, -3.15), AR_FIM = V(1.55, 0, -1.45);
const LA_FUGA = [[AP.lCorre, PL.clone()], [AP.lFora, V(-3.2, 0, 1.45)]];
// salão
const G_SAL = V(99.7, 0, -1.6), GD = [V(99.22, 0, -1.75), V(100.78, 0, -1.75)], GD_RECUA = [V(98.85, 0, -2.45), V(101.15, 0, -2.4)];
const L_ENTRA = [[AP.lEntra, V(95.62, 0, -1.0)], [AP.lPara, V(99.4, 0, -1.05)]];
const AR_TRONO = V(100, .25 - .02, -4.36);
// b8: duas filas; par da frente cav0 (A) × cav5 (B)
const FILA = [V(105.2, 0, 2.6), V(106.8, 0, 2.6), V(105.1, 0, 1.75), V(106.9, 0, 1.75), V(105.15, 0, .95), V(106.85, 0, .95)]; // A,B do par = 0 e 1 (cav0, cav5)
const ORDEM_B8 = [0, 5, 2, 1, 4, 3];
function prepara(t, k, b) {
  [AR, LA, GU, ...CAV].forEach(reset);
  const noJardim = ['b1', 'b2', 'b3', 'b4', 'b5'].includes(k), noSalao = k === 'b6' || k === 'b7', naLuta = k === 'b8';
  JAR.visible = noJardim; SAL.visible = !noJardim; MESA_A.visible = MESA_B.visible = !noJardim; fenda.visible = false;
  AR.g.visible = noJardim ? t >= AP.aAnda - .001 : k === 'b6' || (k === 'b7' && b < 2.4);
  LA.g.visible = noJardim ? t < AP.lFora : k === 'b7';
  GU.g.visible = noJardim || noSalao;
  CAV.forEach((A, i) => A.g.visible = (noSalao && (i === 1 || i === 3)) || naLuta);
  ESPS.forEach((e, i) => e.visible = naLuta); TG.forEach(x => x.visible = noSalao);
  if (noJardim) jardim(t, k, b); else if (noSalao) salao(t, k, b); else luta(t, k, b);
}
function jardim(t, k, b) {
  const E = LA.E, G = GU.E, A = AR.E;
  // ---- casal ----
  const viraA = sm((t - AP.olhaA) / .5); const arP = AR.g.position.clone();
  // Lancelot
  if (t < AP.lCorre) { LA.g.position.copy(PL); ry(LA, Math.PI / 2 - GIRO_C + LSUS * sm((t - AP.soltaF + .15) / .8)); }
  E.breathe = resp(t, 1); G.breathe = resp(t, 2);
  E.olhar = mixV(cabeca(GU), arP.clone().setY(1.55), t, AP.olhaA, .5); G.olhar = mixV(cabeca(LA), arP.clone().setY(1.55), t, AP.olhaA, .5);
  E.faceX = -.5 * viraA * (1 - .6 * sm((t - AP.susto) / .8)) * (1 - sm((t - AP.lVira) / .5)); E.faceY = .05 - .05 * viraA;
  E.mCurve = L(.3, -.1, sm((t - AP.susto) / .5)); E.browUp = L(.15, .6, sm((t - AP.susto) / .4)) - .3 * sm((t - AP.lFala) / .6); E.browSad = .55 * sm((t - AP.lFala) / .6);
  E.eyeOpen = 1 + .15 * pulso(t, AP.susto, 1.4);
  // fala l01 (curva a cabeça) e corre
  E.mOpen = boca(falaDe('l01'), t); E.nod = .35 * sm((t - AP.lFala - .3) / .6) * (1 - sm((t - AP.lVira) / .4));
  if (t >= AP.lCorre) { const c = anda(LA, t, LA_FUGA, ESC_L, .9); E.passoAmp *= sm((t - AP.lCorre) / .45); const ang = c.dir ? Math.atan2(c.dir.x, c.dir.z) : -Math.PI / 2; ry(LA, L(Math.PI / 2 - GIRO_C + LSUS, ang, sm((t - AP.lVira) / .6))); E.slouch = .25 * sm((t - AP.lCorre) / .4); E.olhar = V(-4, 1.4, 2); }
  else if (t >= AP.lVira) { const ang = Math.atan2(-3.2 - PL.x, 1.45 - PL.z); ry(LA, L(Math.PI / 2 - GIRO_C + LSUS, ang, sm((t - AP.lVira) / .6))); }
  // Guinevere
  GU.g.position.copy(PG); ry(GU, -Math.PI / 2 + GIRO_C - GSUS * sm((t - AP.soltaF + .15) / .8));
  if (k === 'b2') { const lado = kk(b, [[0, 0], [.1, 0], [.7, .6], [1.0, .6], [1.6, -.55], [1.9, -.55], [2.4, 0]]); G.faceX = lado; G.olhar = cabeca(GU).add(frente(GU, 1).applyAxisAngle(V(0, 1, 0), lado * 1.1)).setY(1.4); G.browSad = .5; G.browUp = .35; G.mCurve = -.05; }
  else { G.mCurve = L(.3, .2, sm((t - bt('b1', 2.5)) / 1)); G.browUp = .25; }
  if (t >= AP.olhaA - .01) { G.faceX = -.6 * viraA * (1 - .4 * sm((t - AP.susto) / .8)) * (1 - .3 * sm((t - AP.lCorre) / .6)); G.mCurve = L(.2, -.15, sm((t - AP.susto) / .4)); G.mOpen = .18 * pulso(t, AP.susto, 1.0); G.browUp = L(.25, .75, sm((t - AP.susto) / .4)); G.eyeOpen = 1 + .18 * pulso(t, AP.susto, 1.6); G.browSad = .4 * sm((t - AP.lFala) / .8); }
  if (t >= AP.lCorre - .2) G.olhar = mixV(G.olhar, LA.g.position.clone().setY(1.45), t, AP.lCorre - .2, .5);
  G.mOpen = Math.max(G.mOpen, boca(falaDe('g01'), t));
  // mãos dadas → soltam (b4) → ela leva a mão ao peito; ele deixa cair
  E.armR = [[AP.solta, MD.wL], [AP.soltaF, LA.g.localToWorld(V(-.24 * ESC_L, .7 * ESC_L, .16 * ESC_L))]]; /* fica com a mão na frente da coxa até sair do quadro: ir ao descanso passava pela coxa/tronco */; /* solta pela frente e pelo lado: direto para o descanso a mão passava pelo tronco */ E.modeR = 'relax'; E.poloR = V(.6, -1, -.3);
  const peito = GU.g.localToWorld(V(.05, 1.08, .27)); /* 7 cm mais à frente do peito: em .2 o antebraço entrava no tronco (nota 104,41) */
  G.armL = [[AP.solta, MD.wG], [AP.soltaF, peito]]; G.poloL = V(-.6, -1, -.3);
  // ---- Arthur: sai da sombra do vão do fundo, anda, para ----
  if (AR.g.visible) { const ca = anda(AR, t, [[AP.aAnda, AR_INI], [AP.aPara, AR_FIM]], ESC_R, .6); ry(AR, rumo(AR_INI, AR_FIM) + L(0, rumo(AR_FIM, V(0, 0, 0)) - rumo(AR_INI, AR_FIM), sm((t - AP.aPara + .3) / .8)));
    A.breathe = resp(t, 3); A.olhar = mixV(V(0, 1.3, .1), cabeca(LA), t, AP.lFala, .5); if (t >= AP.lCorre) A.olhar = LA.g.position.clone().setY(1.4); A.browDet = .45 + .25 * sm((t - bt('b3', 1.4)) / .5); A.browSad = .25 * sm((t - AP.lFala) / 1); A.mCurve = -.2; A.eyeOpen = .92; }
  // ---- ordem: câmera já posta antes; agora o rig ----
  LA.P.anima(t); GU.P.anima(t); if (AR.g.visible) AR.P.anima(t);
  const wS = 1 - sm((t - AP.solta) / (AP.soltaF - AP.solta));
  giraMao(LA.P.maos.dir, MD.qL, Math.max(wS, 1e-4), quatRelax(LA.g, 1));
  giraMao(GU.P.maos.esq, MD.qG, wS); /* sem q0: com o peso caindo a mão volta suave à orientação do rig, alinhada ao antebraço (com quatRelax ela ficava 'pendurada' e dobrava o punho: nota 104,41 'mãos quebradas') */ /* peso nunca 0: com 0 a mão voltava à orientação do rig num quadro (11,1) */
}
function salao(t, k, b) {
  const G = GU.E, A = AR.E, E = LA.E;
  // ---- Guinevere entre os guardas ----
  GU.g.position.copy(G_SAL); ry(GU, .12); G.breathe = resp(t, 2);
  const porta = V(96, 1.4, -1.0);
  G.olhar = mixV(V(100, .4, 1.2), V(100, 1.1, -4.4), t, bt('b6', 1.6), .6); G.olhar = mixV(G.olhar, V(100.3, .4, 1.0), t, bt('b6', 3.6), .6);
  G.faceX = kk(t, [[bt('b6', 1.6), 0], [bt('b6', 2.2), .55], [bt('b6', 3.6), .55], [bt('b6', 4.2), 0]]); G.faceY = .25 * (1 - sm((t - bt('b6', 1.6)) / .6)) + .25 * sm((t - bt('b6', 3.6)) / .6);
  G.browSad = .7; G.mCurve = -.2; G.eyeOpen = .85;
  G.armR = [[0, GU.g.localToWorld(V(-.04, .82 * ESC_G, .2))]]; G.armL = [[0, GU.g.localToWorld(V(.04, .78 * ESC_G, .22))]]; G.poloR = V(1, -.8, 0); G.poloL = V(-1, -.8, 0); // mãos juntas na frente (condenada)
  if (k === 'b7') { G.olhar = mixV(V(100.3, .4, 1.0), LA.g.position.clone().setY(1.5), t, bt('b7', .2), .5); G.faceX = .7 * sm((t - bt('b7', .2)) / .6) * (1 - .5 * sm((t - AP.lPara + .4) / .6)); G.faceY = 0; G.browSad = L(.7, .3, sm((t - bt('b7', .8)) / .6)); G.browUp = L(.1, .55, sm((t - bt('b7', .8)) / .5)); G.eyeOpen = 1.05; G.mCurve = L(-.2, .1, sm((t - AP.lPara) / .6)); }
  // ---- guardas com tochas (cav1 à esquerda, cav3 à direita) ----
  [CAV[1], CAV[3]].forEach((A2, j) => { const E2 = A2.E; E2.breathe = resp(t, j + 4); const s = j ? -1 : 1; // mão de fora segura a tocha
    const cam2 = k === 'b7' ? anda(A2, t, [[AP.gRecua, GD[j]], [AP.gRecuaF, GD_RECUA[j]]], A2.cor.esc, .55) : (A2.g.position.copy(GD[j]), null);
    ry(A2, k === 'b7' ? L(.15 * -s, rumo(GD_RECUA[j], LA.g.position) * .5, sm((t - AP.gRecua + .2) / .7)) : .15 * -s);
    E2.olhar = k === 'b7' ? mixV(V(100, 1.2, 1), LA.g.position.clone().setY(1.5), t, bt('b7', .3), .5) : cabeca(GU).add(V(0, -.2, 0));
    if (k === 'b7') { E2.browUp = .5 * sm((t - bt('b7', .4)) / .5); E2.slouch = -.1 * sm((t - AP.gRecua) / .5); }
    A2.P.anima(t); const C = A2.g.localToWorld(V(-s * .3, .92, .22)); const eixo = V(0, 1, 0);
    const q = segura(A2, -s, C, eixo, A2.cor.esc); A2.P.anima(t); giraMao(-s > 0 ? A2.P.maos.dir : A2.P.maos.esq, q, 1); poeObjeto(TG[j], C, eixo); A2.alvoTocha = C; });
  // ---- Arthur no trono ----
  if (AR.g.visible) { AR.g.position.copy(AR_TRONO); ry(AR, 0); A.senta = 1; A.cadeira = 1; A.breathe = resp(t, 3);
    A.armR = [[0, AR.g.localToWorld(V(-.37, .74, .02))]]; A.armL = [[0, AR.g.localToWorld(V(.37, .74, .02))]]; /* em cima do braço do trono (topo y .93, x ±.37, z −4,83…−4,28); antes a mão ficava 8 cm dentro dele (nota 110,53 'mãos inseridas') */ A.poloR = V(1, -.5, -.3); A.poloL = V(-1, -.5, -.3); // mãos nos braços do trono
    A.olhar = mixV(V(100, 1.0, 1.5), cabeca(GU), t, AP.rOlha, .5); const vira = sm((t - AP.rVira) / (AP.rViraF - AP.rVira)); A.faceX = .75 * vira; A.faceY = .15 * vira; A.olhar = mixV(A.olhar, V(103, .8, -3.2), t, AP.rVira, .7);
    A.browSad = L(.3, .8, vira); A.browDet = .3 * (1 - vira); A.mCurve = -.25; A.eyeOpen = L(.95, .7, vira);
    if (k === 'b7') { A.faceX = .75; A.olhar = V(103, .8, -3.2); } }
  const qApoio = s => quatCabo(V(1, 0, 0), V(0, -1, 0), s); // palma para baixo, dedos para a frente, em cima do braço do trono
  // ---- Lancelot entra correndo pela porta ----
  if (k === 'b7') { const c = anda(LA, t, L_ENTRA, ESC_L, .9); E.passoAmp *= sm((t - AP.lEntra + .3) / .6) * (1 - sm((t - AP.lPara + .35) / .4)); /* arranque e parada suaves das pernas */ ry(LA, t < AP.lPara - .3 ? Math.PI / 2 : L(Math.PI / 2, rumo(LA.g.position, G_SAL), sm((t - AP.lPara + .3) / .7))); E.breathe = resp(t, 1) * 1.6;
    E.slouch = .25 * (1 - sm((t - AP.lPara + .5) / .6)); E.olhar = cabeca(GU); E.browDet = .4; E.browSad = .3; E.mCurve = -.05;
    /* braços em descanso: o gesto de abrir o braço passava a mão pelo tronco (21,4) */ }
  [GU, AR, LA].forEach(A3 => { if (A3.g.visible) A3.P.anima(t); });
  if (AR.g.visible) { giraMao(AR.P.maos.dir, qApoio(1), 1, quatRelax(AR.g, 1)); giraMao(AR.P.maos.esq, qApoio(-1), 1, quatRelax(AR.g, -1)); }
}
// espada da luta: punho/eixo por quadro (uma função para mão e espada)
const GUARDA = (A, s) => ({ C: A.g.localToWorld(V(-.12 * s, 1.0, .34)), eixo: frente(A, .55).add(V(0, .83, 0)).normalize() });
function golpe(A, t, inis, alvo) { // inis: tempos dos choques deste cavaleiro (como atacante) e alvo do choque (ponto das lâminas)
  const base = A.g.localToWorld(V(-.1, 1.0, .32)); let C = base.clone(), eixo = frente(A, .55).add(V(0, .83, 0)).normalize();
  for (const [tc, ataca] of inis) {
    const aIni = tc - (ataca ? .4 : .35), aSob = aIni - (ataca ? .45 : .25);
    const ante = ataca ? sm((t - aSob) / (aIni - aSob)) * (1 - sm((t - aIni) / (tc - aIni))) : 0; // antecipação: sobe e recua
    const vai = sm((t - aIni) / (tc - aIni)) * (tc >= bt('b8', 3.2) ? 1 : 1 - sm((t - tc - .25) / .3)) /* o último choque fica cruzado até o fim */ /* volta termina antes do próximo golpe começar */;                     // vai ao choque, segura .35, volta
    const cAlvo = alvo.clone().addScaledVector(frente(A, 1), -.42).add(V(0, -.32, 0)); const eAlvo = alvo.clone().sub(cAlvo).normalize();
    C.add(V(0, .06, 0).add(V(-Math.cos(A.g.rotation.y), 0, Math.sin(A.g.rotation.y)).multiplyScalar(.12)).addScaledVector(frente(A, 1), -.08) /* antecipação para o lado de fora (direita): para trás o antebraço raspava o queixo */.multiplyScalar(ante)); eixo.add(frente(A, -.4).multiplyScalar(ante)).normalize();
    C.lerp(cAlvo, vai); eixo.lerp(eAlvo, vai).normalize(); }
  return { C, eixo };
}
const CHOQUE = V(106, 1.55, 2.6);
const CH = [[bt('b8', 1.0), 0], [bt('b8', 1.8), 1], [bt('b8', 3.2), 2]]; // atacante: 0 = A, 1 = B, 2 = os dois; depois de 2,9 ficam cruzadas
function luta(t, k, b) {
  ORDEM_B8.forEach((ci, j) => { const A = CAV[ci], E = A.E; const p = FILA[j]; A.g.position.copy(p); const s = j % 2 ? -1 : 1; ry(A, s > 0 ? Math.PI / 2 - .12 : -Math.PI / 2 + .12); E.breathe = resp(t, j) * 1.4;
    E.browDet = .6; E.mCurve = -.2; E.agacha = .18; E.slouch = .1; A.g.position.y = -.22 * A.cor.esc * E.agacha;
    const outro = CAV[ORDEM_B8[j ^ 1]]; E.olhar = cabeca(outro);
    let pose;
    if (j < 2) { const meu = CH.map(([tc, q]) => [tc, q === 2 || q === j]); pose = golpe(A, t, meu, CHOQUE); if (t > bt('b8', 3.2)) { E.browSad = .5 * sm((t - bt('b8', 3.2)) / .8); E.semPiscar = false; } }
    else { const C0 = A.g.localToWorld(V(-.1, 1.0, .32)), osc = Math.sin(t * 2.2 + j) * .03; pose = { C: C0.add(V(0, osc, 0)), eixo: frente(A, .55).add(V(0, .83, 0)).normalize() }; }
    A.P.anima(t); const q = segura(A, 1, pose.C, pose.eixo, A.cor.esc); A.P.anima(t); giraMao(A.P.maos.dir, q, 1); poeObjeto(ESPS[ci], pose.C, pose.eixo); A.alvoEsp = pose.C; });
}
// ===================== CÂMERAS =====================
const add = (a, x, y, z) => a.clone().add(V(x, y, z));
function camDe(t) { const [k, b] = batida(t); let cp, ca, fov = 40, lugar = 'jardim';
  switch (k) {
    case 'b1': { const u = sm(b / 4.4); cp = V(L(.15, .1, u), L(1.55, 1.5, u), L(3.6, 3.0, u)); ca = V(0, L(1.45, 1.3, u), -.1); fov = 44; break; }
    case 'b2': { const f = cabeca(GU); cp = add(f, .05, .0, 1.45); ca = add(f, .08, -.12, 0); fov = 42; break; }
    case 'b3': if (b < 1.6) { cp = V(1.9, 1.45, .7); ca = V(2.05, 1.1, -2.6); fov = 44; } else { const f = cabeca(AR); cp = add(f, -.35, -.08, .95); ca = add(f, 0, -.02, 0); fov = 40; } break;
    case 'b4': cp = V(.3, 1.5, 2.05); ca = V(.02, 1.32, 0); fov = 40; break; /* de frente: o susto aparece no rosto (de costas não lia) */
    case 'b5': { const u = k === 'b5' ? sm(b / 3.4) : 0; cp = V(L(.9, .7, u), 1.6, L(-2.3, -2.35, u)); ca = V(L(0, -.3, u), 1.25, L(.1, .3, u)); fov = L(44, 54, u); /* contraplano do ponto de vista do Arthur (ao lado dele): os dois viram para ele, rosto de frente */ break; }
    case 'b6': lugar = 'salao'; if (b < 2.4) { cp = V(100.25, 1.55, 3.2); ca = V(100, 1.35, -2.4); fov = 46; } else { const f = cabeca(AR); cp = add(f, -.55, .05, 1.35); ca = add(f, .05, -.1, 0); fov = 40; } break;
    case 'b7': lugar = 'salao'; if (b < 2.4) { cp = V(100.6, 1.7, 3.2); ca = V(98.8, 1.2, -1.3); fov = 50; } else { const u = sm((b - 2.4) / 2.4); cp = add(MESA, L(.5, .3, u), L(6.2, 6.6, u), L(3.6, 3.9, u)); ca = add(MESA, 0, .3, 0); fov = 50; } break;
    case 'b8': lugar = 'salao'; if (b < 2.0) { const u = sm(b / 2); cp = V(106 + L(.5, .3, u), L(2.6, 2.4, u), L(6.4, 5.9, u)); ca = V(106, 1.0, .6); fov = 46; } else { const u = sm((b - 2) / 2.8); cp = V(106 + L(.95, .8, u), 1.72, CHOQUE.z + L(2.1, 1.8, u)); ca = V(106, 1.45, CHOQUE.z); fov = 46; /* de lado: lâminas cruzadas sem tapar os rostos */ } break;
  }
  return { cp, ca, fov, k, b, lugar };
}
// ===================== LUZ POR LUGAR =====================
function luz(lugar, alvo) {
  ceuN.position.copy(cam.position);
  if (lugar === 'jardim') { hemi.color.set('#7f96d8'); hemi.groundColor.set('#141826'); hemi.intensity = .95; sol.color.set('#b8c8ff'); sol.intensity = 1.1; sol.position.copy(alvo).add(V(-4, 6, 3)); cena.fog = new THREE.Fog('#0c1430', 14, 90); luzRosto.intensity = .55; }
  else { hemi.color.set('#d8b898'); hemi.groundColor.set('#2a2018'); hemi.intensity = .85; sol.color.set('#ffc890'); sol.intensity = 1.2; sol.position.copy(alvo).add(V(3, 6, 4)); cena.fog = new THREE.Fog('#1a1410', 16, 60); luzRosto.intensity = .45; }
  sol.target.position.copy(alvo); sol.target.updateMatrixWorld(); luzRosto.position.copy(cam.position).add(V(1, .5, 0)); luzRosto.target.position.copy(alvo); luzRosto.target.updateMatrixWorld();
}
// ===================== RACHA DA TÁVOLA =====================
function mesa(t) { const u = sm((t - AP.racha) / (AP.rachaF - AP.racha)); MESA_A.position.copy(MESA).add(V(.55 * u, 0, 0)); MESA_B.position.copy(MESA).add(V(-.55 * u, 0, 0));
  MESA_A.rotation.z = -.03 * u; MESA_B.rotation.z = .03 * u; /* inclina de leve para fora (sem afundar: pivô no chão) */
  const f = cl((t - AP.mesa) / .5); fenda.visible = t >= AP.mesa && t < AP.racha + .3; fenda.scale.z = Math.max(.01, f * RM * 2); fenda.material.opacity = 1; }
// tochas: chama tremendo
function chamas(t) { [...TJ, ...TS, ...TG].forEach((g, i) => { const f = 1 + .12 * Math.sin(t * 17 + i * 3) + .06 * Math.sin(t * 29 + i); g.userData.f.scale.set(1, f, 1); g.userData.s.scale.setScalar(.7 * f); });
  luzT.forEach((l, i) => l.intensity = .9 + .1 * Math.sin(t * 13 + i * 2)); }
const leg = criaLegenda();
// ===================== RENDER =====================
const CAM_DBG = (QS.get('cam') || '').split(',').filter(Boolean).map(Number);
window.renderAt = t => {
  t = Math.max(0, Math.min(t, FIM - 1e-3));
  let c = camDe(t); cam.position.copy(c.cp); cam.lookAt(c.ca);             // câmera ANTES do anima (as pupilas usam a posição da câmera)
  const [k, b] = batida(t); mesa(t); prepara(t, k, b); c = camDe(t);
  if (CAM_DBG.length) { c.cp = V(...CAM_DBG.slice(0, 3)); c.ca = V(...CAM_DBG.slice(3, 6)); c.fov = CAM_DBG[6] || 36; }
  if (c.cp.distanceTo(cam.position) > .01) { cam.position.copy(c.cp); cam.lookAt(c.ca); prepara(t, k, b); }
  cam.position.copy(c.cp); cam.up.set(0, 1, 0); cam.lookAt(c.ca); cam.fov = c.fov; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  luz(c.lugar, c.ca); chamas(t);
  // escurece rápido na troca jardim → salão (passagem de tempo)
  $('escuro').style.opacity = String(Math.max(pulso(t, bt('b6', -.3), .6), t < .25 ? 1 - t / .25 : 0, t > FIM - .3 ? (t - FIM + .3) / .3 : 0).toFixed(3));
  leg(TP.FALAS, t);
  r.render(cena, cam);
};
window.DUR = FIM; window.chamadas = () => r.info.render.calls;
const maoEsp = (ci, s = 1) => ({ nome: 'esp-' + ci, mao: CAV[ci].P.maos.dir, alvo: () => CAV[ci].alvoEsp, t0: bt('b8', 0) + .05, t1: FIM - .05, max: .07 });
window.__cena = { THREE, cena, camera: cam, renderer: r, personagens: { arthur: AR.P, lancelot: LA.P, guinevere: GU.P, cav0: CAV[0].P, cav1: CAV[1].P, cav2: CAV[2].P, cav3: CAV[3].P, cav4: CAV[4].P, cav5: CAV[5].P },
  cortes: CORTES, soCortes: true,
  ignorar: [...ESPS, ...TG, fenda], // objetos segurados (contato medido abaixo); fenda = linha de luz sobre a mesa
  contatos: [
    { nome: 'maos-dadas-livre', mao: LA.P.maos.dir, alvo: () => LA.P.maos.dir.getWorldPosition(V(0,0,0)), t0: 0, t1: AP.soltaF + .2, max: 1, livre: [['lancelot.maoD', 'guinevere.maoE'], ['lancelot.antebracoD', 'guinevere.maoE'], ['lancelot.maoD', 'guinevere.antebracoE']] },
    { nome: 'maos-dadas-L', mao: LA.P.maos.dir, alvo: () => MD.wL, t0: .05, t1: AP.solta, max: .05 }, { nome: 'maos-dadas-G', mao: GU.P.maos.esq, alvo: () => MD.wG, t0: .05, t1: AP.solta, max: .05 }, /* max 5 cm: o punho fica ~2 cm fora do alvo porque a mão de cima apoia na de baixo (espessura da palma) */
    { nome: 'tocha-guarda-E', mao: CAV[1].P.maos.esq, alvo: () => CAV[1].alvoTocha, t0: bt('b6', 0) + .05, t1: AP.mesa - .05, max: .07 },
    { nome: 'tocha-guarda-D', mao: CAV[3].P.maos.dir, alvo: () => CAV[3].alvoTocha, t0: bt('b6', 0) + .05, t1: AP.mesa - .05, max: .07 },
    ...[0, 1, 2, 3, 4, 5].map(ci => maoEsp(ci))] };
window.__AP = AP; window.__gm = () => GU.P.maos.esq.getWorldPosition(V(0,0,0)).toArray().map(x=>+x.toFixed(3)); window.__MD = MD; window.__mao = () => { const a = LA.P.maos.dir.getWorldPosition(V(0, 0, 0)), b = GU.P.maos.esq.getWorldPosition(V(0, 0, 0)); return a.distanceTo(b); };
window.pronto = true;
