// CENA 02 · PARTE 2 · Espada quebra → lago → Dama entrega Excalibur → Camelot, mesa redonda, Guinevere, Lancelot. Plano: PLANO.md (Parte 2). t = tempo da página (0 = início da parte 2).
// Lugares: BATALHA x=300 · LAGO x=400 (névoa) · CASTELO x=500 · SALÃO x=600. Cenários/props novos em c02_cenarios.js (mundo.js é compartilhado: não mexer).
import { THREE, criaRender, ator, cavaleiro, V, L, cl, sm, kk, kv, pulso, coroa, barba, chapeuMago, tiara, capa, saia, armadura, cajado, espada, ceu, toon, peca, caixa, cil, brilho, rnd,
  lago, pedra, quatCabo, punhoPara, giraMao, quatRelax, poeObjeto, boca, criaLegenda, tempos, anda, elmo, W, H, QS } from './comum/mundo.js';
import { T } from './comum/tempos.js';
const r = criaRender(); const cena = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(32, W / H, .05, 900);
const $ = id => document.getElementById(id);
// ===================== TEMPOS (folha de tempos: PLANO.md, Parte 2) =====================
const MIN = { b1: 4.0, b2: 3.8, b3: 3.0, b4: 5.0, b5: 3.0, b6: 3.4, b7: 6.6, b8: 3.4, b9: 5.4, b10: 4.2 };
const FO = { a10: ['b1', .3], a11: ['b2', .3], d01: ['b4', .3], a12: ['b6', .3], a13: ['b7', .3], a14: ['b8', .3], a15: ['b9', .3], a16: ['b10', .5] };
const TP = tempos(MIN, FO, T); const { B, batida, bt, FIM } = TP;
const falaDe = id => TP.FALAS.find(f => f.id === id);
// folha de ações (um evento só começa depois do anterior terminar)
// quem · ação · olha · antecipação · ação · contato · acompanhamento · reage
// Arthur b1 · golpe no escudo · olha o inimigo (0) · ergue 0,3–1,15 · desce 1,15–1,6 · bate 1,6 · lâmina parte 1,6 → pedaço cai 1,6–2,5 · traz a espada 2,1–2,9 · olha 2,9 → reage 3,3–4,0
// Dama b3–b5 · sobe 0,3–2,6 (espada erguida nas palmas) · Arthur olha 0,5 (bolhas) → reage 1,0–2,2 · b4 baixa e estende 0,4–2,2 · b5 Arthur alcança 0,0–0,7 · segura 0,7–1,2 · Dama solta 1,2–1,7 · afunda 1,6–3,0
// Arthur b6 · ergue Excalibur 0,2–1,6 · brilho 1,0–3,0
// Guinevere b8 · anda (já no quadro) 0–1,6 · para · Arthur olha 0,9 · se olham 1,6 · sorriem 2,0–2,8
// Lancelot b9 · anda 0–1,1 · curva 1,2–2,2 · Arthur alcança 2,3–3,0 · mão no ombro 3,0–4,5 · solta 4,5–5,1 · Lancelot olha Arthur 3,2 · b10 Lancelot desvia o olhar para Guinevere 0,6 · ela devolve 2,6
const AP = {
  gErgue: bt('b1', .3), gDesce: bt('b1', 1.15), gBate: bt('b1', 1.6), gPedacoF: bt('b1', 2.5), gTraz: bt('b1', 2.1), gTrazF: bt('b1', 2.9), gOlha: bt('b1', 2.9), gReage: bt('b1', 3.3),
  wAnda: bt('b2', 0), wPara: bt('b2', 3.6),
  dBolha: bt('b3', 0), dSobe: bt('b3', .3), dSobeF: bt('b3', 2.6), aOlhaD: bt('b3', .5), aReage: bt('b3', 1.0),
  dBaixa: bt('b4', .4), dBaixaF: bt('b4', 2.2),
  eVai: bt('b5', 0), eToca: bt('b5', .7), eSolta: bt('b5', 1.2), eSoltaF: bt('b5', 1.7), dAfunda: bt('b5', 1.6), dAfundaF: bt('b5', 3.0),
  xErgue: bt('b6', .2), xErgueF: bt('b6', 1.6),
  gAnda: bt('b8', -0.9), gPara: bt('b8', 1.6), aOlhaG: bt('b8', .9), gSorri: bt('b8', 2.0),
  lAnda: bt('b9', 0), lPara: bt('b9', 1.1), lCurva: bt('b9', 1.2), lCurvaF: bt('b9', 2.2), mVai: bt('b9', 2.3), mToca: bt('b9', 3.1), mSolta: bt('b9', 4.5), mSoltaF: bt('b9', 5.1), lOlhaA: bt('b9', 3.2), lSobe: bt('b9', 4.6),
  lDesvia: bt('b10', .6), gDevolve: bt('b10', 2.6),
};
// ===================== MUNDO =====================
const BAT = batalha(cena, 300), LAGO = lago(cena, 400, 'nevoa'), CAS = castelo(cena, 500), SAL = salao(cena, 600);
// margem livre onde Arthur e Merlin pisam (só nesta parte: esconde pedras e juncos da margem perto de x=400)
LAGO.children.filter(o => o.isMesh && o !== LAGO.userData.agua && Math.abs(o.position.x) < 3.4 && o.position.z > -1.95 && o.position.z < 0 && o.position.y < .5).forEach(o => LAGO.remove(o)); /* tirados da cena (não só invisíveis) */
const ceuDia = ceu(cena, [[0, '#5a8ad0'], [.5, '#bcd4ec'], [1, '#e8e0d0']]);
const ceuNev = ceu(cena, [[0, '#8a9aac'], [.5, '#d8e0e6'], [1, '#eef0f0']]);
const hemi = new THREE.HemisphereLight('#ffffff', '#605040', 1.0); cena.add(hemi);
const sol = new THREE.DirectionalLight('#ffffff', 1.6); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: .5, far: 40 }); sol.shadow.bias = -.0004; cena.add(sol, sol.target);
// ===================== ELENCO (mesma roupa do PLANO em todas as partes) =====================
const AR = ator('arthurRei', cena, cam, { esc: 1.0, semente: 31 }); coroa(AR); barba(AR, '#7a4e28', .06); capa(AR, '#9e1f22', .9); armadura(AR, '#8f99a6', '#9e1f22', '#d9a93a');
const MER = ator('merlin', cena, cam, { esc: 1.04, semente: 5 }); barba(MER, '#eeece6', .2); chapeuMago(MER); saia(MER, '#24306a', .6, .32);
const DAMA = ator('dama', cena, cam, { esc: .98, semente: 51 }); saia(DAMA, '#8fc3e0', .62, .34);
const GUI = ator('guinevere', cena, cam, { esc: .95, semente: 61 }); saia(GUI, '#2f7a4a', .6, .32); tiara(GUI);
const LAN = ator('lancelot', cena, cam, { esc: 1.02, semente: 71 }); armadura(LAN, '#b8c2cc', '#2c5aa8', '#eeeeee');
const INI = ator('inimigo', cena, cam, { esc: 1.06, semente: 81, cores: { pele: '#c9a080', cabelo: '#2a2420', cabeloFundo: '#1a1612', moletom: '#3a3a40', moletomEsc: '#26262a', calca: '#4a4a50', tenis: '#2a2420', sola: '#111', cabeloTipo: 'militar', bochecha: '#c08070' } });
armadura(INI, '#5a5e66', '#2a2a30', null); elmo(INI, '#4a4e56'); barba(INI, '#2a2420', .06);
const CAV = [0, 1, 2, 3, 4, 5].map(i => cavaleiro(i, cena, cam));
const EQ = espadaPartida(); cena.add(EQ.cabo, EQ.pedaco);               // espada da pedra (vai quebrar)
const ESC = escudo(); cena.add(ESC);
const EXC = espada({ comp: .82, aco: '#d8e4f0', ouro: '#e8c050' }); cena.add(EXC); // Excalibur
const ESPF = [espada({ comp: .7 }), espada({ comp: .7 })]; ESPF.forEach(e => cena.add(e)); // espadas dos cavaleiros do fundo da batalha
const CAJ = cajado(); cena.add(CAJ);
const brilhoX = brilho('#dff0ff', 1.2, cena, [0, 0, 0]); brilhoX.material.opacity = 0;
const brilhoD = brilho('#cfe8ff', 2.4, cena, [0, 0, 0]); brilhoD.material.opacity = 0;  // luz da água quando a Dama sobe
const ANEIS = aneis(cena, 5);
const CAD = []; // cadeiras da mesa redonda
const SENT = [0, 3, 4, 5, 1, 2].map((ci, j) => { const ang = -1.25 + j * .5; const x = 600 + Math.sin(ang) * 1.62, z = MESA.z - Math.cos(ang) * 1.62; /* em volta, atrás da mesa (a câmera fica na frente) */ CAD.push(cadeira(cena, x, z, -ang)); /* de frente para o centro da mesa */ return { ci, ang, p: V(x, 0, z) }; });
// ===================== LUGARES =====================
const XB = 300, XL = 400, XS = 600;
const AR_B = V(XB + .55, 0, 0), INI_B = V(XB - .5, 0, 0);                  // b1: Arthur olha para −x, inimigo para +x (escudo e espada do lado da câmera)
const AR_L0 = V(XL - 1.55, 0, -.05), AR_L1 = V(XL - .1, 0, -1.68);         // b2: anda pela margem até a beira
const MER_L0 = V(XL - 2.2, 0, .15), MER_L1 = V(XL - .85, 0, -1.15);
const DAMA_P = V(XL + .22, 0, -2.25); /* fora do chão da margem (o chão vai até z −2) */
const AR_S = V(XS - .1, 0, .8), GUI_0 = V(XS - 2.2, 0, 1.55), GUI_1 = V(XS - .72, 0, 1.15), LAN_0 = V(XS + 1.6, 0, 1.0), LAN_1 = V(XS + .45, 0, .82);
// ===================== AJUDAS =====================
const ry = (A, a) => { A.g.rotation.y = a; };
const dirPara = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const cabeca = A => { A.g.updateMatrixWorld(true); return A.cab.localToWorld(V(0, 0, 0)); };
function reset(A) { const E = A.E; Object.assign(E, { olhar: null, armR: [[0, 'rest']], armL: [[0, 'rest']], modeR: 'relax', modeL: 'relax', passo: 0, passoAmp: 0, senta: 0, cadeira: 0, agacha: 0, slouch: 0, shrug: 0, faceX: 0, faceY: 0, nod: 0, mOpen: 0, mCurve: .05, browUp: .1, browDet: 0, browSad: 0, eyeOpen: 1, roll: 0, giro: 0, poloR: V(1, -.7, -.2), poloL: V(-1, -.7, -.2), apertoCurl: .95, semPiscar: false }); E.breathe = 0; }
const mixV = (a, b, t, t0, d = .5) => a.clone().lerp(b, sm((t - t0) / d));
const resp = (t, s = 0) => Math.sin(t * 1.9 + s) * .012;
const loc = (A, x, y, z) => { A.g.updateMatrixWorld(true); return A.g.localToWorld(V(x, y, z)); };
const dirL = (A, x, y, z) => V(x, y, z).applyQuaternion(A.g.quaternion).normalize();
const ALV = {};
// ===================== b1: GOLPE (uma função dá o cabo da espada e a mão) =====================
// no referencial do Arthur (frente = +z local, mão direita = +x local)
const GK = { // chaves: [t, centro do cabo, eixo da lâmina]
  pos: () => [[0, V(.2, 1.0, .3)], [AP.gErgue, V(.2, 1.0, .3)], [AP.gDesce, V(.34, 1.42, .1)], [AP.gBate, V(.3, 1.08, .43)], [AP.gTraz, V(.28, 1.06, .42)], [AP.gTrazF, V(.16, 1.16, .38)]],
  eixo: () => [[0, V(.05, .7, .7)], [AP.gErgue, V(.05, .7, .7)], [AP.gDesce, V(.35, .9, -.25)], [AP.gBate, V(-.95, -.22, -.04)], [AP.gTraz, V(-.95, -.15, -.04)], [AP.gTrazF, V(-.25, .95, .1)]] };
function golpe(t) { AR.g.position.copy(AR_B); ry(AR, -Math.PI / 2); AR.g.updateMatrixWorld(true);
  const cL = kv(t, GK.pos()), eL = kv(t, GK.eixo()).normalize(); return { C: AR.g.localToWorld(cL), eixo: eL.applyQuaternion(AR.g.quaternion).normalize() }; }
function pedacoPose(t) { // pedaço da lâmina: preso ao toco até a batida; depois voa girando e pousa deitado no chão
  const gp = golpe(Math.min(t, AP.gBate)); const p0 = gp.C.clone().addScaledVector(gp.eixo, .114 + QUEBRA); const q0 = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), gp.eixo);
  if (t <= AP.gBate) return { p: p0, q: q0 };
  const u = cl((t - AP.gBate) / (AP.gPedacoF - AP.gBate)); const pF = V(XB + .05, .012, .55);
  const p = p0.clone().lerp(pF, u); p.y = L(p0.y, pF.y, u * u) + .35 * Math.sin(u * Math.PI) * (1 - u * .3); // arco: sobe e cai acelerando
  const qF = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(-.4, 0, .9).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2)); // deitado de chapa
  const q = q0.clone().slerp(qF, sm(u)).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), u * Math.PI * 4)); // gira 2 voltas e termina na pose deitada
  const bq = u >= 1 ? Math.max(0, .03 * Math.sin((t - AP.gPedacoF) * 18) * Math.exp(-(t - AP.gPedacoF) * 8)) : 0; p.y += bq; return { p, q }; }
// ===================== LAGO: EXCALIBUR (uma função para a espada, as mãos da Dama e a mão do Arthur) =====================
function damaY(t) { return kk(t, [[AP.dSobe, -2.3], [AP.dSobeF, -.42], [AP.dAfunda, -.42], [AP.dAfundaF, -1.9]]); }
function excPose(t) { // eixo horizontal (+x: cabo do lado do Arthur, à esquerda da Dama)
  const y = damaY(t); const alto = V(XL + .22 - .38, y + 1.42, DAMA_P.z + .16), oferta = V(XL + .22 - .36, .86, DAMA_P.z + .3);
  let C = alto.clone(), eixo = V(1, 0, 0);
  if (t >= AP.dBaixa) C = alto.clone().lerp(oferta, sm((t - AP.dBaixa) / (AP.dBaixaF - AP.dBaixa)));
  if (t >= AP.eSolta) { const u = sm((t - AP.eSolta) / 1.2); C.lerp(V(XL - .32, 1.0, -1.92), u); eixo.lerp(V(.55, .55, -.62), u).normalize(); /* Arthur puxa para si e levanta a ponta */ }
  if (t >= AP.xErgue) { const u = sm((t - AP.xErgue) / (AP.xErgueF - AP.xErgue)); const S = C.clone(), K = V(XL - .36, 1.32, -1.9), E0 = V(XL - .4, 1.5, -1.8); /* do lado direito dele, acima: a lâmina não passa na frente do rosto */ C = S.multiplyScalar((1 - u) * (1 - u)).add(K.multiplyScalar(2 * u * (1 - u))).add(E0.multiplyScalar(u * u)); eixo.lerp(V(-.12, 1, -.1), u).normalize(); }
  return { C, eixo }; }
const DAMA_MAOS = { esq: .12 + .114, dir: .12 + .58 }; // onde as palmas da Dama apoiam a lâmina (distância do centro do cabo)
// ===================== ATUAÇÃO =====================
function prepara(t, k, b) {
  const all = [AR, MER, DAMA, GUI, LAN, INI, ...CAV]; all.forEach(reset);
  const lugar = ['b1'].includes(k) ? 'bat' : ['b2', 'b3', 'b4', 'b5', 'b6'].includes(k) ? 'lago' : (k === 'b7' && b < 2.6) ? 'cas' : 'sal';
  [MER, DAMA, GUI, LAN, INI, ...CAV].forEach(A => A.g.visible = false); AR.g.visible = lugar !== 'cas';
  [EQ.cabo, EQ.pedaco, ESC, EXC, CAJ, ...ESPF].forEach(o => o.visible = false); brilhoX.material.opacity = 0; brilhoD.material.opacity = 0; ANEIS.forEach(a => a.material.opacity = 0); CAD.forEach(c => c.visible = lugar === 'sal');
  if (lugar === 'bat') atuaBatalha(t, b); else if (lugar === 'lago') atuaLago(t, k, b); else if (lugar === 'sal') atuaSalao(t, k, b);
  return lugar;
}
function atuaBatalha(t, b) {
  const E = AR.E; E.breathe = resp(t); const gp = golpe(t);
  E.olhar = mixV(cabeca(INI), gp.C.clone().addScaledVector(gp.eixo, .2), t, AP.gOlha - .4, .5);
  const palma = dirL(AR, 0, 0, 1); /* direção fixa (frente do corpo): o eixo da lâmina nunca fica paralelo a ela */
  const q = quatCabo(gp.eixo, palma, 1); E.armR = [[0, punhoPara(gp.C, q, 1)]]; E.modeR = 'aperto'; E.apertoCurl = 1.12; E.poloR = V(1, -.6, -.3);
  const ant = sm((t - AP.gErgue) / (AP.gDesce - AP.gErgue)) * (1 - sm((t - AP.gDesce) / .45)); const imp = pulso(t, AP.gBate - .1, .6);
  E.slouch = -.12 * ant + .25 * imp; E.giro = .25 * ant - .2 * imp; E.browDet = .6 * (ant + imp); E.mCurve = -.2 * (ant + imp); E.semPiscar = ant + imp > .2;
  E.faceY = .12 * sm((t - AP.gOlha + .4) / .6); // abaixa o rosto para a lâmina
  if (t >= AP.gReage) { const s = sm((t - AP.gReage) / .6); E.browUp = .1 + .55 * s; E.browSad = .4 * s; E.mOpen = .2 * s; E.eyeOpen = 1 + .12 * s; }
  E.mOpen = Math.max(E.mOpen, 0);
  AR.P.anima(t); giraMao(AR.P.maos.dir, q, 1); poeObjeto(EQ.cabo, gp.C, gp.eixo); EQ.cabo.visible = true;
  const pp = pedacoPose(t); EQ.pedaco.position.copy(pp.p); EQ.pedaco.quaternion.copy(pp.q); EQ.pedaco.visible = true;
  // inimigo: escudo no braço esquerdo, recebe o golpe e recua
  const I = INI.E; I.breathe = resp(t, 2); const rec = sm((t - AP.gBate) / .5);
  INI.g.position.copy(INI_B).add(V(-.12 * rec, 0, 0)); ry(INI, Math.PI / 2); I.olhar = cabeca(AR); I.browDet = .5; I.mCurve = -.2; I.slouch = .1 + .15 * imp - .05 * rec; I.agacha = .15;
  INI.g.position.y = -.22 * 1.06 * I.agacha;
  const sC = loc(INI, -.14, 1.1, .4).add(V(-.06 * imp, 0, 0)); ESC.position.copy(sC); ESC.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(V(0, 0, 0), dirL(INI, 0, 0, -1), V(0, 1, 0))); ESC.visible = true; /* frente do escudo para o Arthur */
  I.armL = [[0, sC.clone().add(dirL(INI, 0, -.02, -.08).multiplyScalar(.082))]]; /* dirL normaliza: sem a escala a mão ia 1 m para trás (nota 52,07: escudo flutuando, braço para trás) */ I.modeL = 'aperto'; I.apertoCurl = 1.1; I.poloL = V(-1, -.8, -.1);
  INI.P.anima(t); INI.g.visible = true;
  // fundo: dois cavaleiros em guarda, longe (vivos: respiram e balançam a espada)
  [[1, V(XB - 1.9, 0, -2.6), .9], [2, V(XB + 1.6, 0, -3.0), -2.3]].forEach(([i, p, a], j) => { const A = CAV[i]; A.g.visible = true; A.g.position.copy(p); ry(A, a); A.E.breathe = resp(t, i);
    const sw = Math.sin(t * 2.2 + j * 2) * .06; const C = loc(A, .22, 1.05 + sw, .32), ex = dirL(A, .1, .8, .6); const qq = quatCabo(ex, dirL(A, 0, 0, 1), 1);
    A.E.armR = [[0, punhoPara(C, qq, A.cor.esc)]]; A.E.modeR = 'aperto'; A.E.apertoCurl = 1.1; A.E.olhar = loc(A, 0, 1.4, 3); A.P.anima(t); giraMao(A.P.maos.dir, qq, 1); poeObjeto(ESPF[j], C, ex); ESPF[j].visible = true; });
}
function atuaLago(t, k, b) {
  // ---- Merlin e Arthur andam pela margem (b2) e param na beira ----
  MER.g.visible = true; CAJ.visible = true;
  const E = AR.E; E.breathe = resp(t);
  const cA = anda(AR, t, [[AP.wAnda, AR_L0], [AP.wPara, AR_L1]], 1, .6); const cM = anda(MER, t, [[AP.wAnda, MER_L0], [AP.wPara - .25, MER_L1]], 1.04, .55);
  const dAnd = dirPara(AR_L0, AR_L1); ry(AR, L(dAnd, Math.PI, sm((t - AP.wPara + .5) / .9)) );
  ry(MER, L(dirPara(MER_L0, MER_L1), dirPara(MER_L1, DAMA_P) - .2, sm((t - AP.wPara + .5) / .9)));
  const agua = V(XL + .22, .1, -2.25);
  E.olhar = mixV(mixV(loc(AR, 0, 1.0, 3), cabeca(MER), t, bt('b2', 1.2), .5), agua.clone().setY(.2), t, AP.aOlhaD, .45);
  if (t >= AP.dSobe) E.olhar = mixV(E.olhar, cabeca(DAMA), t, AP.dSobe + .5, .6);
  E.faceY = .1 * sm((t - AP.aOlhaD) / .4) * (1 - sm((t - AP.dSobe - .6) / .8));
  if (t >= AP.aReage) { const s1 = sm((t - AP.aReage) / .5), s2 = sm((t - bt('b4', .5)) / .8); E.eyeOpen = 1 + .16 * s1 * (1 - s2); E.browUp = .1 + .6 * s1 - .3 * s2; E.mOpen = .22 * s1 * (1 - s2); E.mCurve = L(.05, .3, s2); }
  // ---- Dama: sobe da água com a Excalibur deitada nas palmas, erguida; baixa e estende; solta; afunda ----
  const dY = damaY(t); DAMA.g.visible = t < AP.dAfundaF; /* já está debaixo d'água desde o início do lago (não surge do nada) */ const D = DAMA.E;
  let xp = null;
  if (t >= AP.dBolha) { // bolhas e anéis na água (antes de ela aparecer e enquanto sobe / afunda)
    ANEIS.forEach((a, i) => { const per = 1.1, f = ((t - AP.dBolha) / per + i / ANEIS.length) % 1; const ativo = (t < AP.dSobeF + .6) || (t > AP.dAfunda && t < AP.dAfundaF + .8); a.position.set(DAMA_P.x, -.02, DAMA_P.z); a.scale.setScalar(.15 + f * .9); a.material.opacity = ativo ? .55 * (1 - f) : 0; });
    brilhoD.position.set(DAMA_P.x, .05, DAMA_P.z); brilhoD.material.opacity = .6 * pulso(t, AP.dBolha, 3.2); }
  {
    xp = excPose(t); EXC.visible = true; poeObjeto(EXC, xp.C, xp.eixo);
    if (DAMA.g.visible) { DAMA.g.position.set(DAMA_P.x, dY, DAMA_P.z); ry(DAMA, 0); D.breathe = resp(t, 3); D.olhar = mixV(cabeca(AR), xp.C.clone().addScaledVector(xp.eixo, .45), t, bt('b4', 3.4), .5); D.olhar = mixV(D.olhar, cabeca(AR), t, AP.eToca, .5);
      D.mCurve = .25; D.browUp = .2; D.mOpen = boca(falaDe('d01'), t); D.eyeOpen = .92;
      const w = 1 - sm((t - AP.eSolta) / (AP.eSoltaF + .5 - AP.eSolta)); // segura (1) → soltou (0)
      const pE = xp.C.clone().addScaledVector(xp.eixo, DAMA_MAOS.esq), pD = xp.C.clone().addScaledVector(xp.eixo, DAMA_MAOS.dir); ALV.dE = pE; ALV.dD = pD;
      const up = V(0, 1, 0); const qE = quatCabo(xp.eixo, up, -1), qD = quatCabo(xp.eixo, up, 1);
      const baixoE = loc(DAMA, -.22, 1.05, .1), baixoD = loc(DAMA, .22, 1.05, .1); /* descanso perto: braço esticado no limite do IK dava tranco no cotovelo */
      if (t < AP.eSolta) { D.armL = [[0, punhoPara(pE, qE, .98)]]; D.armR = [[0, punhoPara(pD, qD, .98)]]; }
      else { const s0 = excPose(AP.eSolta); const a0 = s0.C.clone().addScaledVector(s0.eixo, DAMA_MAOS.esq), d0 = s0.C.clone().addScaledVector(s0.eixo, DAMA_MAOS.dir); /* as palmas descem da lâmina (sem acompanhar o puxão do Arthur) */
        D.armL = [[AP.eSolta, punhoPara(a0, qE, .98)], [AP.eSoltaF + .5, baixoE]]; D.armR = [[AP.eSolta, punhoPara(d0, qD, .98)], [AP.eSoltaF + .5, baixoD]]; /* um segmento só, 1 s, com sm */ }
      D.modeR = D.modeL = 'aperto'; D.apertoCurl = .5; D.poloR = V(1, -.9, -.3); D.poloL = V(-1, -.9, -.3);
      DAMA.P.anima(t); const solta = t >= AP.eSolta; /* na soltura a base da mistura é a orientação do rig (com quatRelax a mão virava no fim, 77 m/s² em 17,5) */ giraMao(DAMA.P.maos.esq, qE, w, solta ? null : quatRelax(DAMA.g, -1)); giraMao(DAMA.P.maos.dir, qD, w, solta ? null : quatRelax(DAMA.g, 1)); }
  }
  // ---- Arthur pega a Excalibur pelo cabo (b5) e ergue (b6) ----
  let qA = null, wA = 0;
  if (t >= AP.eVai && xp) { const pc = xp.C; const u = sm((t - AP.xErgue + .2) / .8); const palma = V(0, -1, 0).lerp(dirL(AR, 0, 0, 1), u).normalize(); /* de cima para a frente antes de a lâmina ficar em pé (nunca paralela ao eixo) */
    qA = quatCabo(xp.eixo, palma, 1); E.armR = [[AP.eVai, 'rest'], [AP.eToca, punhoPara(pc, qA, 1)]]; E.modeR = 'aperto'; wA = sm((t - AP.eVai) / (AP.eToca - AP.eVai)); E.apertoCurl = L(.45, 1.12, wA); E.poloR = V(1, -.7, -.2).lerp(V(.7, -1, -.4), u);
    E.slouch = .22 * sm((t - AP.eVai) / .6) * (1 - sm((t - AP.eSolta) / .8)); ALV.xA = pc; }
  if (t >= AP.xErgue) { const u = sm((t - AP.xErgue) / 1.0); E.faceY = -.25 * u; E.olhar = mixV(E.olhar, xp.C.clone().addScaledVector(xp.eixo, .5), t, AP.xErgue, .5); E.mCurve = .2 + .2 * u; E.browUp = .3; E.semPiscar = u > .2 && u < .9; brilhoX.position.copy(xp.C).addScaledVector(xp.eixo, .55); brilhoX.material.opacity = .95 * pulso(t, AP.xErgue + .8, 2.4); brilhoX.scale.setScalar(1.8); }
  AR.P.anima(t); if (qA) giraMao(AR.P.maos.dir, qA, wA, quatRelax(AR.g, 1));
  // Merlin: cajado na mão esquerda (vertical)
  const E3 = MER.E; E3.breathe = resp(t, 2); E3.olhar = t < AP.dSobe ? mixV(loc(MER, 0, 1.0, 3), cabeca(AR), t, bt('b2', 1.0), .5) : mixV(cabeca(AR), cabeca(DAMA), t, AP.dSobe + .3, .6); if (t > AP.xErgue) E3.olhar = mixV(E3.olhar, xp.C.clone().addScaledVector(xp.eixo, .5), t, AP.xErgue + .3, .6);
  E3.mCurve = .25 + .15 * sm((t - AP.xErgue) / 1); E3.browUp = .25;
  const hand = loc(MER, -.27, .98, .16); const q = quatCabo(V(0, 1, 0), loc(MER, 0, .98, 0).sub(hand).setY(0), -1);
  E3.armL = [[0, punhoPara(hand, q, 1.04)]]; E3.modeL = 'aperto'; E3.apertoCurl = 1.15; E3.poloL = V(-1, -.6, -.1);
  MER.P.anima(t); giraMao(MER.P.maos.esq, q, 1); poeObjeto(CAJ, hand.clone().add(V(0, -.05, 0)), V(0, 1, 0)); CAJ.position.y = hand.y - .02; ALV.caj = hand;
}
function atuaSalao(t, k, b) {
  // ---- cavaleiros sentados à mesa (mãos sobre o tampo) ----
  SENT.forEach((s, j) => { const A = CAV[s.ci]; A.g.visible = true; const E2 = A.E; E2.breathe = resp(t, j); A.g.position.copy(s.p).add(V(-Math.sin(s.ang) * .06, 0, Math.cos(s.ang) * .06)); A.g.position.y = -.15 * A.cor.esc; ry(A, -s.ang);
    E2.senta = 1; E2.cadeira = 1; E2.olhar = t < AP.gAnda + .6 ? V(XS, .8, MESA.z) : mixV(cabeca(GUI), cabeca(AR), t, AP.lAnda, .7);
    if (t >= AP.lAnda) E2.olhar = mixV(E2.olhar, cabeca(LAN), t, AP.lAnda + .4, .6);
    const mE = loc(A, -.16, 0, .48), mD = loc(A, .16, 0, .48); mE.y = mD.y = MESA.alt + .04; E2.armL = [[0, mE]]; E2.armR = [[0, mD]]; E2.modeL = E2.modeR = 'relax';
    E2.nod = .05 * Math.sin(t * .7 + j); A.P.anima(t); });
  AR.g.position.copy(AR_S); { const viraL0 = sm((t - AP.lAnda - .3) / .8); ry(AR, L(.25, dirPara(AR_S, LAN_1), viraL0)); } /* posição antes dos outros (eles olham para ele) */
  // ---- Guinevere: já andando no quadro (desde antes do b8), para ao lado do Arthur ----
  GUI.g.visible = true; const G = GUI.E; G.breathe = resp(t, 4);
  const cg = anda(GUI, t, [[AP.gAnda, GUI_0], [AP.gPara, GUI_1]], .95, .5); ry(GUI, L(dirPara(GUI_0, GUI_1), dirPara(GUI_1, AR_S) - .5, sm((t - AP.gPara + .4) / .8)));
  G.olhar = mixV(loc(GUI, 0, 1.3, 3), cabeca(AR), t, AP.gPara - .6, .5); G.mCurve = .2;
  if (t >= AP.gSorri) { G.mCurve = .2 + .35 * sm((t - AP.gSorri - .2) / .5); G.browUp = .25; }
  if (t >= AP.lAnda) G.olhar = mixV(G.olhar, cabeca(LAN), t, AP.lAnda + .3, .5);
  if (t >= AP.gDevolve - .9) GUI.g.rotation.y += .55 * sm((t - AP.gDevolve + .9) / .8); /* vira o tronco para o Lancelot antes do close (rosto 3/4) */
  if (t >= AP.gDevolve) { const s = sm((t - AP.gDevolve) / .5); G.mCurve = L(.4, .12, s); G.browSad = .3 * s; G.faceX = .25 * s; }
  GUI.P.anima(t);
  // ---- Lancelot: de pé ao lado da mesa (visível desde o b7), vem até o Arthur, curva-se, recebe a mão no ombro, desvia o olhar ----
  LAN.g.visible = true; const Lc = LAN.E; Lc.breathe = resp(t, 5);
  const cl2 = anda(LAN, t, [[AP.lAnda, LAN_0], [AP.lPara, LAN_1]], 1.02, .6);
  ry(LAN, t < AP.lAnda ? dirPara(LAN_0, AR_S) : L(dirPara(LAN_0, LAN_1), dirPara(LAN_1, AR_S), sm((t - AP.lPara + .5) / .7)));
  const cv = curvaLan(t); Lc.slouch = .55 * cv; Lc.nod = .45 * cv; Lc.agacha = .12 * cv; LAN.g.position.y = -.22 * 1.02 * Lc.agacha;
  Lc.olhar = mixV(mixV(cabeca(AR), V(XS + .3, .1, .9), t, AP.lCurva, .5), cabeca(AR), t, AP.lOlhaA, .5); Lc.mCurve = .15;
  if (t >= AP.lOlhaA) Lc.mCurve = .3;
  if (t >= AP.lDesvia) { Lc.olhar = mixV(Lc.olhar, cabeca(GUI), t, AP.lDesvia, .6); Lc.faceX = .3 * sm((t - AP.lDesvia - .1) / .6); Lc.mCurve = L(.3, .02, sm((t - AP.lDesvia) / .8)); Lc.browSad = .25 * sm((t - AP.lDesvia) / .8); }
  LAN.P.anima(t);
  // ---- Arthur de pé na frente da mesa ----
  const E = AR.E; E.breathe = resp(t); AR.g.position.copy(AR_S);
  const viraL = sm((t - AP.lAnda - .3) / .8); ry(AR, L(.25, dirPara(AR_S, LAN_1), viraL));
  E.olhar = mixV(mixV(V(XS, .9, MESA.z), cabeca(GUI), t, AP.aOlhaG, .5), cabeca(LAN), t, AP.lAnda + .2, .5);
  E.faceX = -.45 * sm((t - AP.aOlhaG) / .6) * (1 - viraL); E.mCurve = .12;
  if (t >= AP.gSorri) { const s1 = sm((t - AP.gSorri) / .4), s2 = sm((t - AP.gSorri - .6) / .5); E.mCurve = .12 + .2 * s1 + .25 * s2; E.browUp = .15 + .15 * s1; } // sorriso em duas batidas
  // mão no ombro do Lancelot (contato real: mão e ombro da MESMA função)
  let qA = null, wA = 0;
  if (t >= AP.mVai) { const om = ombroLan(t); const qq = quatCabo(dirL(LAN, 1, 0, 0), V(0, -1, 0), 1); const pt = punhoPara(om.clone().add(V(0, -.05, 0)), qq, 1);
    E.armR = [[AP.mVai, 'rest'], [AP.mToca, pt], [AP.mSolta, pt], [AP.mSoltaF, 'rest']]; E.modeR = 'aperto'; E.apertoCurl = .35; qA = qq; wA = sm((t - AP.mVai) / (AP.mToca - AP.mVai)) * (1 - sm((t - AP.mSolta) / (AP.mSoltaF - AP.mSolta))); E.poloR = V(1, -.6, -.4);
    E.mCurve = .35; E.browUp = .25; }
  AR.P.anima(t); if (qA) giraMao(AR.P.maos.dir, qA, wA, quatRelax(AR.g, 1));
}
function curvaLan(t) { return sm((t - AP.lCurva) / (AP.lCurvaF - AP.lCurva)) * (1 - sm((t - AP.lSobe) / 1.0)); }
function ombroLan(t) { // topo da ombreira esquerda do Lancelot (lado do Arthur, longe da câmera) — usa a pose do quadro
  const s = LAN.g.position.clone(); LAN.g.updateMatrixWorld(true); const om = LAN.tronco.localToWorld(V(-.2, .56, 0)); return om; }
// ===================== CÂMERAS =====================
const add = (a, x, y, z) => a.clone().add(V(x, y, z));
function camDe(t) { const [k, b] = batida(t); let cp, ca, fov = 40;
  switch (k) {
    case 'b1': if (b < 2.3) { const u = sm(b / 2.3); cp = V(XB + .05, 1.2, L(4.4, 4.0, u)); ca = V(XB, 1.0, 0); fov = 40; } else { const f = cabeca(AR); cp = add(f, -1.0, -.1, .95); ca = add(f, -.25, -.22, .1); fov = 44; } break;
    case 'b2': { const u = sm(b / 3.8); cp = V(XL + L(-1.6, -.6, u), 1.35, 4.2); ca = V(XL + L(-1.4, -.5, u), .95, -.4); fov = 44; break; }
    case 'b3': if (b < 1.5) { cp = V(XL + 1.7, 1.4, .2); ca = V(XL + .1, .6, -2.0); fov = 44; } else { const f = cabeca(AR); cp = add(f, .75, -.05, -1.0); ca = add(f, -.05, -.12, 0); fov = 42; /* reação: rosto 3/4 de frente, do lado da água */ } break;
    case 'b4': { const u = sm(b / 5); cp = V(XL + .85, 1.02, L(-.05, -.25, u)); ca = V(XL + .18, L(.9, .85, u), -2.15); fov = 40; /* altura do rosto dela (está na água até a cintura) */ break; }
    case 'b5': cp = V(XL + 1.9, 1.05, -2.05); ca = V(XL + .02, .9, -1.95); fov = 42; fov = 40; break;
    case 'b6': { const u = sm(b / 3.4); cp = V(XL + .35, L(.35, .25, u), L(-2.7, -2.9, u)); ca = V(XL - .2, 1.4, -1.8); fov = 50; break; }
    case 'b7': if (b < 2.6) { const u = sm(b / 2.6); cp = V(500 + L(1.2, .6, u), L(3.2, 3.6, u), L(18, 14, u)); ca = V(500, 7.5, -18); fov = 48; } else { const u = sm((b - 2.6) / 4); cp = V(XS + L(.3, .1, u), L(3.4, 2.8, u), L(4.8, 4.1, u)); ca = V(XS, .8, -.6); fov = 46; } break;
    case 'b8': cp = V(XS - .9, 1.45, 4.2); ca = V(XS - .55, 1.05, .9); fov = 40; break;
    case 'b9': { const u = sm(b / 5.4); cp = V(XS + .35, 1.5, L(4.3, 3.9, u)); ca = V(XS + .2, 1.05, .85); fov = 44; break; }
    case 'b10': if (b < 2.2) { const f = cabeca(LAN); cp = add(f, -.9, .0, 1.25); ca = add(f, -.05, -.12, 0); fov = 40; } else { const f = cabeca(GUI); cp = loc(GUI, -.75, f.y + .02, 1.25); ca = add(f, 0, -.12, 0); fov = 40; /* câmera pela frente dela (local), rosto 3/4 */ } break;
  }
  return { cp, ca, fov, k, b };
}
const CORTES = [...TP.cortes, bt('b1', 2.3), bt('b3', 1.5), bt('b7', 2.6), bt('b10', 2.2)].sort((a, b) => a - b);
// ===================== LUZ POR LUGAR =====================
function luz(lugar, alvo) {
  ceuDia.visible = lugar !== 'lago' && lugar !== 'sal'; ceuNev.visible = lugar === 'lago'; ceuDia.position.copy(cam.position); ceuNev.position.copy(cam.position);
  if (lugar === 'lago') { hemi.color.set('#e8eef4'); hemi.groundColor.set('#4a5a5a'); hemi.intensity = 1.05; sol.color.set('#f4f0e8'); sol.intensity = 1.2; sol.position.copy(alvo).add(V(-4, 6, 3)); cena.fog = new THREE.Fog('#d8e0e6', 6, 40); }
  else if (lugar === 'sal') { hemi.color.set('#ffe8c8'); hemi.groundColor.set('#4a3828'); hemi.intensity = 1.0; sol.color.set('#ffe0b0'); sol.intensity = 1.5; sol.position.copy(alvo).add(V(3, 6, 4)); cena.fog = null; cena.background = new THREE.Color('#2a2018'); }
  else { hemi.color.set('#ffffff'); hemi.groundColor.set('#6a5a48'); hemi.intensity = 1.0; sol.color.set('#fff4e0'); sol.intensity = 1.7; sol.position.copy(alvo).add(V(4, 7, 5)); cena.fog = new THREE.Fog('#d8dce4', 25, 160); }
  if (lugar === 'cas') { sol.shadow.camera.left = sol.shadow.camera.bottom = -20; sol.shadow.camera.right = sol.shadow.camera.top = 20; sol.position.copy(alvo).add(V(10, 18, 14)); } else { sol.shadow.camera.left = sol.shadow.camera.bottom = -4; sol.shadow.camera.right = sol.shadow.camera.top = 4; }
  sol.shadow.camera.updateProjectionMatrix(); sol.target.position.copy(alvo); sol.target.updateMatrixWorld();
}
const leg = criaLegenda();
// ===================== RENDER =====================
const CAM_DBG = (QS.get('cam') || '').split(',').filter(Boolean).map(Number);
window.renderAt = t => {
  t = Math.max(0, Math.min(t, FIM - 1e-3));
  const [k, b] = batida(t);
  let c = camDe(t); if (c.cp) { cam.position.copy(c.cp); cam.lookAt(c.ca); }          // câmera ANTES do anima (as pupilas usam a posição da câmera)
  let lugar = prepara(t, k, b); c = camDe(t);
  if (CAM_DBG.length) { c.cp = V(...CAM_DBG.slice(0, 3)); c.ca = V(...CAM_DBG.slice(3, 6)); c.fov = CAM_DBG[6] || 36; }
  if (c.cp.distanceTo(cam.position) > .01) { cam.position.copy(c.cp); cam.lookAt(c.ca); lugar = prepara(t, k, b); }
  cam.position.copy(c.cp); cam.up.set(0, 1, 0); cam.lookAt(c.ca); cam.fov = c.fov; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  if (lugar !== 'sal') cena.background = null;
  luz(lugar, c.ca);
  $('escuro').style.opacity = String((t < .25 ? 1 - t / .25 : 0).toFixed(3));
  leg(TP.FALAS, t);
  r.render(cena, cam);
};
window.DUR = FIM; window.chamadas = () => r.info.render.calls;
const cavP = {}; CAV.forEach((A, i) => cavP['cav' + i] = A.P);
window.__cena = { THREE, cena, camera: cam, renderer: r, personagens: { arthur: AR.P, merlin: MER.P, dama: DAMA.P, guinevere: GUI.P, lancelot: LAN.P, inimigo: INI.P, ...cavP },
  cortes: CORTES, soCortes: true,
  ignorar: [EQ.cabo, EQ.pedaco, ESC, EXC, CAJ, ...ESPF, LAGO.userData.agua, ...ANEIS, ...BAT.children.filter(o => o.geometry && o.geometry.type === 'SphereGeometry'), CAS], // objetos segurados (contato medido abaixo), água, morros (caixa enorme) e o castelo (só visto de longe, ninguém perto)
  contatos: [
    { nome: 'arthur-cabo-golpe', mao: AR.P.maos.dir, alvo: t => golpe(t).C, t0: bt('b1', .05), t1: bt('b2', 0) - .05, max: .07 },
    { nome: 'dama-lamina-E', mao: DAMA.P.maos.esq, alvo: t => { const x = excPose(t); return x.C.clone().addScaledVector(x.eixo, DAMA_MAOS.esq); }, t0: AP.dSobe + .5, t1: AP.eSolta, max: .07 },
    { nome: 'dama-lamina-D', mao: DAMA.P.maos.dir, alvo: t => { const x = excPose(t); return x.C.clone().addScaledVector(x.eixo, DAMA_MAOS.dir); }, t0: AP.dSobe + .5, t1: AP.eSolta, max: .07 },
    { nome: 'arthur-excalibur', mao: AR.P.maos.dir, alvo: t => excPose(t).C, t0: AP.eToca, t1: FIM_LAGO() - .05, max: .07 },
    { nome: 'merlin-cajado', mao: MER.P.maos.esq, alvo: CAJ, t0: bt('b2', .05), t1: FIM_LAGO() - .05, max: .12 },
    { nome: 'ombro-lancelot', mao: AR.P.maos.dir, alvo: t => ombroLan(t), t0: AP.mToca, t1: AP.mSolta, max: .09, livre: [['arthur.maoD', 'lancelot.tronco'], ['arthur.maoD', 'lancelot.bracoE']] }] };
function FIM_LAGO() { return bt('b7', 0); }
window.__AP = AP; window.__exc = excPose; window.__golpe = golpe; window.pronto = true;
