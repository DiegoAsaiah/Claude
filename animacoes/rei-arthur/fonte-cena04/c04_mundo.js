// CENA 04 · PARTE 4 · pedaço 1: imports + cenários e objetos próprios da parte 4 (não mexe em comum/mundo.js, que é compartilhado).
// Lugares: LAGO x=0 (mesmo lago e mesma pedra do gancho da parte 1) · SALÃO DO TRONO x=100 · CAMLANN x=300.
import { THREE, criaRender, ator, cavaleiro, CAVALEIROS, V, L, cl, sm, kk, kv, pulso, coroa, barba, capa, armadura, elmo, espada, ceu, toon, peca, caixa, cil, esfera, brilho, textura,
  lago, pedra, quatCabo, punhoPara, giraMao, quatRelax, poeObjeto, boca, criaLegenda, tempos, anda, rnd, W, H, QS } from './comum/mundo.js';
import { T } from './comum/tempos.js';

// ---------- chão simples ----------
function chao4(cor, w, d, pai, pos) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(cor)); m.rotation.x = -Math.PI / 2; m.position.set(...pos); m.receiveShadow = true; pai.add(m); return m; }

// ---------- SALÃO DO TRONO (vazio) ----------
// trono em (x0, 0, -1.6) virado para +z; almofada na frente do assento (topo y=.68) onde a coroa descansa
const ALMOFADA = { x: 0, y: .76, z: -1.40 };
function salao(cena, x0) {
  const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chao4('#6e665c', 14, 12, g, [0, 0, 0]);
  const R = rnd(9); for (let i = 0; i < 50; i++) { const c = caixa(.6 + R() * .2, .012, .6 + R() * .2, R() > .5 ? '#625a50' : '#7a7266', g, [-5 + (i % 10) * 1.0 + R() * .1, .006, -3 + Math.floor(i / 10) * 1.2], 0); c.castShadow = false; }
  caixa(14, 5, .3, '#8a7e6e', g, [0, 2.5, -3.3], .02);                                  // parede do fundo
  caixa(.3, 5, 10, '#7e7264', g, [-4.2, 2.5, 1.5], .02); caixa(.3, 5, 10, '#7e7264', g, [4.2, 2.5, 1.5], .02);
  // janelas altas (luz do fim de tarde entrando)
  [-2.6, 2.6].forEach(x => { caixa(.9, 2.0, .05, '#3a3428', g, [x, 2.8, -3.13], .01); const j = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1.8), new THREE.MeshBasicMaterial({ color: '#ffc890' })); j.position.set(x, 2.8, -3.1); g.add(j); });
  // estandartes vermelhos de Camelot (agora sem ninguém)
  [-1.5, 1.5].forEach(x => { caixa(.7, 1.9, .03, '#9e1f22', g, [x, 2.9, -3.12], .005); caixa(.18, 1.9, .035, '#d9a93a', g, [x, 2.9, -3.11], 0); });
  // degrau + trono
  caixa(2.2, .1, 1.6, '#5a524a', g, [0, .05, -2.15], .012);
  caixa(.9, .48, .7, '#5a3a22', g, [0, .34, -1.6], .012);                                // assento (topo .58)
  caixa(.9, 1.5, .14, '#5a3a22', g, [0, 1.08, -1.95], .012);                             // encosto
  caixa(.12, .3, .7, '#4a2e1a', g, [-.45, .73, -1.6], .01); caixa(.12, .3, .7, '#4a2e1a', g, [.45, .73, -1.6], .01); // braços do trono
  caixa(.7, .04, .6, '#9e1f22', g, [0, .6, -1.6], .006);                                 // estofado
  peca(new THREE.SphereGeometry(.09, 18, 12), '#d9a93a', g, [0, 1.9, -1.95], .006);      // pomo dourado no encosto
  const alm = caixa(.26, .14, .26, '#7a1a2a', g, [ALMOFADA.x, .69, ALMOFADA.z], .006);   // almofada alta e estreita (topo .76): as mãos pegam a coroa pelos lados, fora da almofada
  // tochas na parede (só brilho)
  [-3.2, 3.2].forEach(x => { cil(.03, .03, .4, '#3a2a1a', g, [x, 2.0, -3.05], .004); const b = brilho('#ffa040', .7, g, [x, 2.3, -3.0]); });
  g.userData = { alm }; return g;
}

// ---------- CAMLANN (pôr do sol vermelho, poucos figurantes, estilizado) ----------
function camlann(cena, x0) {
  const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chao4('#5a3a2a', 40, 30, g, [0, 0, -4]);
  const R = rnd(13);
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(i % 2 ? '#3a1e22' : '#4a2626')); m.scale.set(10 + i * 3, 3 + (i % 3) * 1.5, 5); m.position.set(-24 + i * 12, -.1, -26 - (i % 2) * 6); g.add(m); }
  // tufos de capim seco (baixos, longe do caminho da luta: |z| > 0.9)
  for (let i = 0; i < 30; i++) { const z = R() > .5 ? -1.6 - R() * 3 : 1.2 + R() * 1.5; const c = cil(.006, .01, .18 + R() * .15, '#7a5a30', g, [-6 + R() * 12, .1, z], 0, 4); c.rotation.z = (R() - .5) * .5; c.userData.semColisao = true; }
  // estandartes dos dois lados (vermelho de Arthur, verde-escuro de Mordred)
  const est = [];
  [[-2.6, -2.2, '#9e1f22'], [-3.4, -2.8, '#9e1f22'], [2.6, -2.2, '#1e3424'], [3.4, -2.8, '#1e3424']].forEach(([x, z, c]) => {
    cil(.02, .02, 2.6, '#4a3020', g, [x, 1.3, z], .004); const b = caixa(.5, .7, .02, c, g, [x + (x < 0 ? .26 : -.26), 2.2, z], .004); est.push(b); });
  // exércitos ao longe (fileiras atrás dos dois lados: corpo, cabeça/elmo e lança; instanciados = poucas chamadas de desenho).
  // Ficam longe do caminho da luta (z ≤ −3,6), só para o plano aberto do b3 não ser um campo vazio; balançam de leve (atuaCamlann).
  const longe = new THREE.Group(); g.add(longe); const lado = [];
  [[-1, ['#7a1c1e', '#8e2a20', '#6a1a24'], '#9e1f22'], [1, ['#1e3424', '#24302a', '#2a3a20'], '#1e3424']].forEach(([sx, cores, corEst]) => {
    const P = []; for (let f = 0; f < 4; f++) for (let i = 0; i < 11; i++) { const x = sx * (.7 + i * .42 + (f % 2) * .21 + (R() - .5) * .12), z = -3.8 - f * 1.3 - R() * .3; P.push([x, z, R()]); }
    const corpo = new THREE.CylinderGeometry(.13, .18, .95, 7); corpo.translate(0, .48, 0);
    const cab = new THREE.SphereGeometry(.12, 8, 6); cab.translate(0, 1.07, 0);
    const lan = new THREE.CylinderGeometry(.01, .01, 2.1, 4); lan.translate(.2, 1.05, 0);
    const ponta = new THREE.ConeGeometry(.03, .14, 4); ponta.translate(.2, 2.17, 0);
    const ms = cores.map(c => new THREE.InstancedMesh(corpo, toon(c), P.length)), mc = new THREE.InstancedMesh(cab, toon('#8a8f98'), P.length),
      ml = new THREE.InstancedMesh(lan, toon('#3a2618'), P.length), mp = new THREE.InstancedMesh(ponta, toon('#b8bcc4'), P.length);
    const M = new THREE.Matrix4(), Z = new THREE.Matrix4().makeScale(0, 0, 0);
    P.forEach(([x, z, r], i) => { const e = .92 + r * .16; M.compose(V(x, 0, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -sx * (.9 + r * .4)), V(e, e, e));
      ms.forEach((m, k) => m.setMatrixAt(i, k === i % 3 ? M : Z)); mc.setMatrixAt(i, M); ml.setMatrixAt(i, M); mp.setMatrixAt(i, M); });
    const grupo = new THREE.Group(); [...ms, mc, ml, mp].forEach(m => { m.userData.semColisao = true; grupo.add(m); }); longe.add(grupo);
    // estandartes no meio das fileiras
    const bandeiras = [];
    [[1.6, -4.6], [3.2, -5.9], [2.2, -7.2], [4.3, -4.9]].forEach(([x, z]) => { const xx = sx * x; const m = cil(.018, .018, 2.9, '#4a3020', grupo, [xx, 1.45, z], 0, 5); m.userData.semColisao = true;
      const b = caixa(.46, .62, .02, corEst, grupo, [xx - sx * .24, 2.5, z], 0); b.userData.semColisao = true; bandeiras.push(b); });
    lado.push({ grupo, bandeiras, sx }); });
  g.userData = { est, longe: lado }; return g;
}

// ---------- coroa solta (a que o Mordred pega): mesma forma da coroa do mundo.js, mas num grupo livre ----------
function coroaSolta(cena, cor = '#e0b040') {
  const g = new THREE.Group(); cena.add(g);
  peca(new THREE.CylinderGeometry(.168, .175, .06, 24, 1, true), toon(cor, { side: THREE.DoubleSide }), g, [0, 0, 0], .005);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; peca(new THREE.ConeGeometry(.024, .07, 4), cor, g, [Math.sin(a) * .168, .06, Math.cos(a) * .168], .004); }
  esfera(.016, '#2a8a4a', g, [0, .01, .177], .003); return g;
}

// ---------- mão da Dama saindo da água (só antebraço + mão; dedos fecham no cabo) ----------
// origem = ponto da pegada (centro do cabo). O cabo passa vertical na origem; a palma fica atrás (+z local), dedos fecham para −z.
function maoDama(cena) {
  const g = new THREE.Group(); cena.add(g); const pele = '#eed6c8', manga = '#8fc3e0';
  const palma = caixa(.075, .085, .028, pele, g, [0, -.005, .036], .004);
  const ant = peca(new THREE.CylinderGeometry(.03, .036, .6, 12), pele, g, [0, -.36, .04], .004);            // antebraço (sai da água)
  const mg = peca(new THREE.CylinderGeometry(.045, .05, .5, 14, 1, true), toon(manga, { side: THREE.DoubleSide }), g, [0, -.62, .04], .005); // manga azul-clara do vestido
  const dedos = [];
  for (let i = 0; i < 4; i++) { const piv = new THREE.Group(); piv.position.set(-.028 + i * .019, .03 - Math.abs(i - 1.5) * .004, .03); g.add(piv);
    const d1 = new THREE.Group(); piv.add(d1); peca(new THREE.CapsuleGeometry(.008, .026, 4, 8), pele, d1, [0, .02, 0], .003);
    const d2 = new THREE.Group(); d2.position.y = .04; d1.add(d2); peca(new THREE.CapsuleGeometry(.0075, .022, 4, 8), pele, d2, [0, .016, 0], .003);
    dedos.push([piv, d2]); }
  const pol = new THREE.Group(); pol.position.set(.04, -.02, .03); g.add(pol); peca(new THREE.CapsuleGeometry(.009, .028, 4, 8), pele, pol, [0, .022, 0], .003);
  g.userData = { dedos, pol }; return g;
}
// fecha (0 aberta, dedos para cima → 1 fechada em volta do cabo)
function fechaMao(MD, f) {
  MD.userData.dedos.forEach(([piv, d2]) => { piv.rotation.x = -L(.15, 1.55, f); d2.rotation.x = -L(.05, 1.35, f); });
  MD.userData.pol.rotation.z = L(-.5, .55, f); MD.userData.pol.rotation.x = -L(.1, .9, f);
}
// anel de onda na água
function onda(pai) { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 40), new THREE.MeshBasicMaterial({ color: '#e8d8e8', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; pai.add(m); return m; }

// ---------- barco para Avalon (casco aberto, sem remador; lanterna na proa) ----------
// origem no meio do barco, na linha d'água; eixo comprido em z (proa em −z)
function barco(cena) {
  const g = new THREE.Group(); cena.add(g); const mad = toon('#3a2a20', { side: THREE.DoubleSide });
  const casco = new THREE.CylinderGeometry(.46, .46, 2.5, 20, 1, true, Math.PI / 2, Math.PI); casco.rotateX(-Math.PI / 2); casco.scale(1, .6, 1);
  peca(casco, mad, g, [0, 0, 0], .008);
  [-1.25, 1.25].forEach(z => { const c = new THREE.CircleGeometry(.46, 20, Math.PI, Math.PI); c.scale(1, .6, 1); peca(c, mad, g, [0, 0, z], .006); });
  [-1, 1].forEach(s => caixa(.04, .04, 2.5, '#2a1e16', g, [s * .45, .0, 0], .004));        // amuradas
  const proa = caixa(.06, .5, .06, '#2a1e16', g, [0, .2, -1.3], .004); proa.rotation.x = -.35;
  cil(.012, .012, .9, '#2a1e16', g, [0, .65, -1.2], .003);                                // vara da lanterna
  const lant = caixa(.08, .1, .08, '#e8c070', g, [0, 1.08, -1.2], .004);
  const luz = brilho('#ffd090', .9, g, [0, 1.08, -1.2]);
  const pano = caixa(.62, .02, 1.3, '#d8d0c0', g, [0, .02, .25], .004);                    // manto claro sobre o corpo (até o peito)
  g.userData = { luz, pano }; return g;
}
