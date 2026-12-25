// CENA 04 · PARTE 4 · pedaço 2: batidas, atuação, câmeras. Plano: PLANO.md (Parte 4). t = tempo da página (0 = início da parte 4).
const r = criaRender(); const cena = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(36, W / H, .05, 900);
const $ = id => document.getElementById(id);
// ===================== TEMPOS =====================
const MIN = { b1: 6.5, /* 5.9 → 6.5: soltar a coroa com calma (lado → ombro → descanso) */ b2: 3.0, b3: 3.8, b4: 5.4, b5: 4.4, b6: 5.0, b7: 6.0, b8: 5.0 };
const FO = { a22: ['b1', .2], o01: ['b2', .35], a23: ['b3', .3], a24: ['b4', .3], a25: ['b5', .3], a26: ['b6', .2], a27: ['b7', .3], a28: ['b8', .4] };
const TP = tempos(MIN, FO, T); const { B, batida, bt, FIM } = TP;
const falaDe = id => TP.FALAS.find(f => f.id === id);
// folha de ações (um evento só começa depois do anterior terminar)
const AP = {
  // b1 Mordred: olha a coroa → alcança → segura → levanta → vira para o salão (passos no lugar) → põe na cabeça → segura → solta
  mVai: bt('b1', .9), mToca: bt('b1', 1.6), mLev: bt('b1', 2.0), mLevF: bt('b1', 2.7), mVira: bt('b1', 2.75), mViraF: bt('b1', 3.65), mPoe: bt('b1', 3.7), mPoeF: bt('b1', 4.6), mSolta: bt('b1', 5.0), mSoltaF: bt('b1', 6.45),
  // b4 Camlann: antecipação → carga → choque (lâminas paradas) → Arthur ergue (abre o flanco) / Mordred estoca → Mordred recua → Arthur golpeia → Mordred cai
  //             → Arthur olha o flanco → mão no flanco → dor → ajoelha
  cAnt: bt('b4', 0), cCorre: bt('b4', .4), cChoque: bt('b4', 1.4), cErgue: bt('b4', 1.75), cEstoca: bt('b4', 1.8), cEstocaF: bt('b4', 2.1), cRecua: bt('b4', 2.1), cRecuaF: bt('b4', 2.7),
  cGolpe: bt('b4', 2.15), cGolpeF: bt('b4', 2.6), cCai: bt('b4', 2.75), cCaiF: bt('b4', 3.85), aOlhaF: bt('b4', 2.95), aMao: bt('b4', 3.3), aMaoF: bt('b4', 3.85), aAjo: bt('b4', 4.0), aAjoF: bt('b4', 5.2),
  // b5 lago: Arthur velho olha o cavaleiro → ergue a Excalibur → cavaleiro alcança → os dois seguram → Arthur solta → cavaleiro levanta com ela
  vOlha: bt('b5', .2), vErgue: bt('b5', .5), vErgueF: bt('b5', 1.3), kVai: bt('b5', 1.2), kToca: bt('b5', 1.9), vSolta: bt('b5', 2.35), vSoltaF: bt('b5', 3.0), kSobe: bt('b5', 2.9), kSobeF: bt('b5', 4.3),
  // b6 margem: segura → arma o braço → arremessa → espada voa girando → mão sobe da água → pega → segura → brande → afunda
  jArma: bt('b6', .1), jArmaF: bt('b6', .75), jSolta: bt('b6', 1.35), jPega: bt('b6', 2.55), mdSobe: bt('b6', .5), mdSobeF: bt('b6', 1.45), mdBrande: bt('b6', 2.6), mdBrandeF: bt('b6', 3.3), mdAfunda: bt('b6', 3.3), mdAfundaF: bt('b6', 4.9),
};
// ===================== MUNDO =====================
const LAGO = lago(cena, 0, 'por'), SAL = salao(cena, 100), CAM = camlann(cena, 300);
const pedraLago = pedra(LAGO, [-.66, .32, 0], [.5, .48, .62], '#5a5652', 41); // a MESMA pedra do gancho (parte 1)
const ceuPor = ceu(cena, [[0, '#2a2a5a'], [.42, '#8a4a7a'], [.5, '#f0a060'], [.56, '#ffd090'], [1, '#3a3050']]); // mesmo céu do gancho
const ceuVerm = ceu(cena, [[0, '#2a1020'], [.44, '#7a2420'], [.51, '#e8562a'], [.57, '#ffa060'], [1, '#2a1414']]); ceuVerm.visible = false;
const hemi = new THREE.HemisphereLight('#ffffff', '#605040', 1.0); cena.add(hemi);
const sol = new THREE.DirectionalLight('#ffffff', 1.6); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: .5, far: 40 }); sol.shadow.bias = -.0004; cena.add(sol, sol.target);
const solP = brilho('#ffb060', 70, cena, [-60, 14, -200]);
const solV = brilho('#ff7040', 60, cena, [240, 10, -200]); solV.visible = false;
// ===================== ELENCO =====================
const ESCV = 1.0;
// Arthur velho: igual ao gancho da parte 1 (c01.js)
const AV = ator('arthurVelho', cena, cam, { esc: ESCV, semente: 11 }); coroa(AV); barba(AV, '#c9c6c0', .12); capa(AV, '#6e1a1c', .8); armadura(AV, '#7f8996', '#7e1c1e', '#c8a040');
const manchaV = new THREE.Mesh(new THREE.CircleGeometry(.07, 18), new THREE.MeshBasicMaterial({ color: '#3a0808' })); manchaV.scale.set(.8, 1.3, 1); manchaV.position.set(-.16, .24, .1); manchaV.rotation.y = -.95; AV.tronco.add(manchaV);
// Arthur rei (Camlann)
const AR = ator('arthurRei', cena, cam, { esc: 1.0, semente: 23 }); coroa(AR); barba(AR, '#6b4322', .07); capa(AR, '#8e1a1e', .85); armadura(AR, '#8f99a6', '#9e1f22', '#d9a93a');
const manchaR = new THREE.Mesh(new THREE.CircleGeometry(.07, 18), new THREE.MeshBasicMaterial({ color: '#3a0808', transparent: true, opacity: 0 })); manchaR.scale.set(.8, 1.3, 1); manchaR.position.set(-.16, .24, .1); manchaR.rotation.y = -.95; AR.tronco.add(manchaR); // mesma mancha (plana, escura) que o velho tem: continuidade, sem sangue
// Mordred
const MO = ator('mordred', cena, cam, { esc: 1.0, semente: 31 }); capa(MO, '#1e3424', .85); armadura(MO, '#3a3e46', '#26402c', null);
// cavaleiro que devolve a espada (Bedivere) = figurante 4 (cabelo de franja, sobreveste verde-azulada), sem elmo: rosto visível
const KN = cavaleiro(4, cena, cam);
// exércitos (poucos, estilizados): 3 de Arthur, 3 de Mordred (escuros)
const EXA = [0, 1, 5].map(i => cavaleiro(i, cena, cam));
const EXM = [2, 3, 0].map((i, j) => { const c = { ...CAVALEIROS[i], moletom: '#2a2e34', moletomEsc: '#1a1d22', veste: ['#26402c', '#1e2a22', '#33302a'][j] };
  const A = ator('mord' + j, cena, cam, { cores: c, esc: c.esc, semente: 500 + j * 13 }); armadura(A, '#3a3e46', c.veste, null); if (j !== 1) elmo(A, '#4a4e56'); A.cor = c; return A; });
const LANCAS = [...EXA, ...EXM].map(() => { const g = new THREE.Group(); cena.add(g); peca(new THREE.CylinderGeometry(.014, .014, 2.2, 6), '#5a4028', g, [0, 0, 0], .003); peca(new THREE.ConeGeometry(.03, .12, 4), '#a0a8b0', g, [0, 1.16, 0], .003); return g; });
// objetos
const EXC = espada({ comp: .78 }); cena.add(EXC);                                              // Excalibur (mesma do gancho)
const ESPM = espada({ comp: .74, aco: '#6a707a', ouro: '#3a3a40', couro: '#1a1a1a' }); cena.add(ESPM); // espada escura do Mordred
const CRO = coroaSolta(cena);
const MD = maoDama(cena); const ONDAS = [onda(LAGO), onda(LAGO), onda(LAGO)];
const BAR = barco(cena);
const flash = brilho('#fff4d0', 1.4, cena, [0, 0, 0]); flash.material.opacity = 0;
const flash2 = brilho('#fff4d0', 1.2, cena, [0, 0, 0]); flash2.material.opacity = 0;
const brilhoExc = brilho('#d8ecff', 1.0, cena, [0, 0, 0]); brilhoExc.material.opacity = 0;
// ===================== AJUDAS =====================
const ry = (A, a) => { A.g.rotation.set(0, a, 0); };
const LW = (A, x, y, z) => { A.g.updateMatrixWorld(true); return A.g.localToWorld(V(x, y, z)); };
const DW = (A, x, y, z) => V(x, y, z).applyQuaternion(A.g.getWorldQuaternion(new THREE.Quaternion())).normalize();
const DV = (A, x, y, z) => V(x, y, z).applyQuaternion(A.g.getWorldQuaternion(new THREE.Quaternion())); // deslocamento (sem normalizar)
const cabeca = A => { A.g.updateMatrixWorld(true); return A.cab.localToWorld(V(0, 0, 0)); };
const mixV = (a, b, t, t0, d = .5) => a.clone().lerp(b, sm((t - t0) / d));
const resp = (t, s = 0) => Math.sin(t * 1.9 + s) * .012;
function reset(A) { const E = A.E; Object.assign(E, { olhar: null, armR: [[0, 'rest']], armL: [[0, 'rest']], modeR: 'relax', modeL: 'relax', passo: 0, passoAmp: 0, senta: 0, agacha: 0, cadeira: 0, slouch: 0, shrug: 0, faceX: 0, faceY: 0, nod: 0, mOpen: 0, mCurve: .05, browUp: .1, browDet: 0, browSad: 0, eyeOpen: 1, roll: 0, giro: 0, poloR: V(1, -.7, -.2), poloL: V(-1, -.7, -.2), apertoCurl: .95, semPiscar: false }); E.breathe = 0; A.g.rotation.set(0, 0, 0); }
// segura um cabo em C (mundo) com eixo e palma; devolve a orientação da mão (aplicar com giraMao depois do anima)
function segura(A, s, C, eixo, palma, esc = 1, keys = null) { const q = quatCabo(eixo, palma, s); const k = s > 0 ? 'armR' : 'armL'; A.E[k] = keys ? keys(punhoPara(C, q, esc)) : [[0, punhoPara(C, q, esc)]]; A.E[s > 0 ? 'modeR' : 'modeL'] = 'aperto'; return q; }
// lâmina em coordenadas locais do ator (C, eixo) → mundo
const doLocal = (A, c, e) => ({ C: LW(A, c.x, c.y, c.z), eixo: DW(A, e.x, e.y, e.z) });
// cabeça em repouso no espaço do grupo (para pôr a coroa): medida uma vez
MO.g.position.set(0, 0, 0); MO.g.rotation.set(0, 0, 0); MO.P.anima(0); MO.g.updateMatrixWorld(true); const HEADL = MO.g.worldToLocal(MO.cab.localToWorld(V(0, 0, 0)));
const ALV = {}; // pontos de contato do quadro (medidor do detector)

// ===================== b1/b2 MORDRED E A COROA =====================
const MO_POS = V(100, 0, -1.0); /* -1.1 → -1.0: joelhos entravam no assento ao curvar */
const CRO0 = V(100 + ALMOFADA.x, ALMOFADA.y + .03, ALMOFADA.z);   // coroa deitada na almofada
// caminho da coroa no espaço do Mordred (z = frente dele) depois de sair da almofada
const CRO_PEITO = V(0, 1.0, .32), CRO_ROSTO = () => V(HEADL.x, HEADL.y + .12, .3), CRO_CAB = () => V(HEADL.x, HEADL.y + .175, HEADL.z - .01);
function giroMO(t) { return L(Math.PI, 0, sm((t - AP.mVira) / (AP.mViraF - AP.mVira))); } // de costas para o salão (frente ao trono) → de frente para o salão
function coroaPose(t) { // posição e rotação da coroa (sem a etapa "presa na cabeça", que usa a cabeça real depois do anima)
  const qMO = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, giroMO(t), 0));
  const loc = p => p.clone().applyQuaternion(qMO).add(MO.g.position);
  let pos;
  if (t < AP.mLev) pos = CRO0.clone();
  else if (t < AP.mLevF) { const u = sm((t - AP.mLev) / (AP.mLevF - AP.mLev)); const a = CRO0, c = loc(CRO_PEITO), b = V(L(a.x, c.x, .5), Math.max(a.y, c.y) + .08, L(a.z, c.z, .5)); pos = a.clone().multiplyScalar((1 - u) ** 2).add(b.multiplyScalar(2 * u * (1 - u))).add(c.multiplyScalar(u * u)); }
  else if (t < AP.mPoe) pos = loc(CRO_PEITO);
  else { const u = sm((t - AP.mPoe) / (AP.mPoeF - AP.mPoe)); const a = CRO_PEITO, b = CRO_ROSTO(), c = CRO_CAB(); /* sobe na frente do rosto e depois desce para trás, por cima da cabeça */
    const p = a.clone().multiplyScalar((1 - u) ** 2).add(b.clone().multiplyScalar(2 * u * (1 - u))).add(c.clone().multiplyScalar(u * u)); p.y += .06 * Math.sin(u * Math.PI); pos = loc(p); }
  return { pos, q: qMO };
}
function pegaCoroa(s, cp) { // ponto da pegada (lado da coroa) e orientação da mão: palma para o centro, punho para baixo
  const lado = V(s * .172, -.005, 0).applyQuaternion(cp.q), C = cp.pos.clone().add(lado);
  const eixo = V(0, 0, -1).applyQuaternion(cp.q), palma = V(-s, 0, 0).applyQuaternion(cp.q); return { C, eixo, palma };
}
function atuaMordredSalao(t, k, b) {
  const E = MO.E; MO.g.visible = true; CRO.visible = true;
  MO.g.position.copy(MO_POS); const g0 = giroMO(t);
  ry(MO, g0); E.breathe = resp(t, 2);
  // passos no lugar durante o giro (não gira com os pés parados)
  const uv = (t - AP.mVira) / (AP.mViraF - AP.mVira); if (uv > 0 && uv < 1) { E.passo = uv * Math.PI * 3; E.passoAmp = .45 * Math.sin(uv * Math.PI); }
  // curva para pegar a coroa baixa na almofada
  const baixa = sm((t - AP.mVai) / .6) * (1 - sm((t - AP.mLev) / .7));
  E.agacha = .3 * baixa; E.slouch = .5 * baixa; MO.g.position.y = -.22 * E.agacha;
  const cp = coroaPose(t);
  // mãos: alcançam (mVai→mToca), seguram até mSolta, soltam e voltam ao descanso
  let qR = null, qL = null, w = 0;
  if (t >= AP.mVai) {
    const pr = pegaCoroa(1, cp), pl = pegaCoroa(-1, cp); ALV.croR = pr.C; ALV.croL = pl.C;
    const fim = t >= AP.mSolta ? 1 : 0;
    if (!fim) { qR = segura(MO, 1, pr.C, pr.eixo, pr.palma, 1, W0 => [[AP.mVai, 'rest'], [AP.mToca, W0]]); qL = segura(MO, -1, pl.C, pl.eixo, pl.palma, 1, W0 => [[AP.mVai, 'rest'], [AP.mToca, W0]]); }
    else { const c1 = coroaPose(AP.mSolta); const a = pegaCoroa(1, c1), b2 = pegaCoroa(-1, c1);
      const fora = s => W0 => [[AP.mSolta, W0], [AP.mSolta + .5, W0.clone().add(DV(MO, s * .16, -.1, .1))], [AP.mSolta + 1.05, LW(MO, s * .38, .95, .28)], [AP.mSoltaF, 'rest']]; /* lado de fora, na altura do ombro, depois desce (o cotovelo não vira) */ /* sai para o lado antes de descer: não passa pela cabeça */
      qR = segura(MO, 1, a.C, a.eixo, a.palma, 1, fora(1)); qL = segura(MO, -1, b2.C, b2.eixo, b2.palma, 1, fora(-1)); }
    w = sm((t - AP.mVai) / (AP.mToca - AP.mVai)) * (1 - sm((t - AP.mSolta) / (AP.mSoltaF - AP.mSolta)));
    E.apertoCurl = L(.4, 1.0, w); const pz = sm((t - AP.mPoe) / .6) * (1 - sm((t - AP.mSolta) / (AP.mSoltaF - AP.mSolta))); E.poloR = V(1, -.7, -.2).lerp(V(1, -.4, .1), pz); E.poloL = V(-1, -.7, -.2).lerp(V(-1, -.4, .1), pz);
  }
  // olhar: a coroa o tempo todo; depois de pô-la, o salão vazio (o trono "é dele") e um sorriso frio
  const alvoC = cp.pos.clone(); const salaoP = V(100.8, 1.3, 3);
  E.olhar = mixV(alvoC, salaoP, t, AP.mPoeF + .1, .6);
  if (t > AP.mPoe) E.nod = -.15 * pulso(t, AP.mPoe, AP.mPoeF - AP.mPoe + .3);
  E.mCurve = L(.0, .3, sm((t - AP.mPoeF) / .6)); E.browDet = .25; E.eyeOpen = .86;
  if (k === 'b2') { const u = sm((b - 1.6) / .5); E.olhar = V(100.4, 1.35, 2.5).lerp(cam.position.clone(), .35 + .3 * u); E.mCurve = L(.3, .45, u); E.browDet = L(.3, .5, u); E.eyeOpen = L(.85, .74, u); E.faceY = -.08 * u; E.mOpen = boca(falaDe('o01'), t); E.nod = .1 * pulso(b, 1.9, .5); }
  MO.P.anima(t);
  if (qR) { giraMao(MO.P.maos.dir, qR, Math.max(w, 1e-4), quatRelax(MO.g, 1)); giraMao(MO.P.maos.esq, qL, Math.max(w, 1e-4), quatRelax(MO.g, -1)); }
  // coroa: depois de posta, presa na cabeça real (mesma posição, sem troca de objeto)
  if (t >= AP.mPoeF) { MO.g.updateMatrixWorld(true); CRO.position.copy(MO.cab.localToWorld(V(0, .175, -.01))); MO.cab.getWorldQuaternion(CRO.quaternion); }
  else { CRO.position.copy(cp.pos); CRO.quaternion.copy(cp.q); }
}

// ===================== b3/b4 CAMLANN =====================
const CX = 300;
const AR_INI = V(CX - 1.7, 0, 0), AR_CHO = V(CX - .42, 0, 0), MO_INI = V(CX + 1.7, 0, 0), MO_CHO = V(CX + .42, 0, 0), MO_REC = V(CX + 1.12, 0, 0);
// espada de cada um em coordenadas LOCAIS do dono (z = frente); chaves com easing (kv)
const S_PRONTA = [V(.22, .95, .25), V(0, .55, .83)], S_ALTA = [V(.18, 1.2, .3), V(-.2, .9, .4)];
function lamArthur(t) {
  const K = [[0, S_PRONTA], [AP.cAnt + .35, [V(.22, 1.02, .2), V(0, .75, .65)]], [AP.cChoque - .15, S_ALTA], [AP.cChoque + .3, S_ALTA],
    [AP.cGolpe, [V(.2, 1.38, .1), V(0, .9, -.42)]], [AP.cGolpeF, [V(.1, .82, .42), V(0, -.32, .95)]], [AP.cGolpeF + .5, [V(.22, .82, .3), V(0, .15, .98)]],
    [AP.aAjo, [V(.24, .78, .3), V(0, -.2, .98)]], [AP.aAjoF, [V(.3, .62, .36), V(0, -.55, .83)]]];
  return chaveLam(t, K);
}
function lamMordred(t) {
  const K = [[0, S_PRONTA], [AP.cAnt + .35, [V(.22, 1.02, .2), V(0, .75, .65)]], [AP.cChoque - .15, S_ALTA], [AP.cChoque + .3, S_ALTA],
    [AP.cEstocaF, [V(.26, .98, .2), V(-.12, .02, .99)]], [AP.cRecuaF, [V(.24, 1.0, .18), V(0, .5, .86)]]];
  return chaveLam(t, K);
}
function chaveLam(t, K) { const c = kv(t, K.map(([a, v]) => [a, v[0]])), e = kv(t, K.map(([a, v]) => [a, v[1].clone().normalize()])).normalize(); return { c, e }; }
function atuaCamlann(t, k, b) {
  [AR, MO, ...EXA, ...EXM].forEach(A => A.g.visible = true); EXC.visible = ESPM.visible = true; LANCAS.forEach(l => l.visible = true);
  // ---- Arthur ----
  { const E = AR.E; E.breathe = resp(t, 1);
    const cA = anda(AR, t, [[0, AR_INI], [AP.cCorre, AR_INI], [AP.cChoque, AR_CHO]], 1, .7); ry(AR, Math.PI / 2);
    const corre = sm((t - AP.cCorre) / .3) * (1 - sm((t - AP.cChoque + .15) / .3));
    E.slouch = .25 * sm((t - AP.cAnt) / .35) + .25 * corre - .2 * pulso(t, AP.cGolpe - .25, .5);
    E.browDet = .55; E.mCurve = -.2; E.semPiscar = t > AP.cAnt && t < AP.cGolpeF + .3;
    E.olhar = cabeca(MO); if (t > AP.cCai) E.olhar = mixV(cabeca(MO), LW(AR, -.18, .95, .25), t, AP.aOlhaF - .4, .4); // olha o próprio flanco
    // flinch na estocada
    E.roll = .15 * pulso(t, AP.cEstoca + .15, .45);
    // mão esquerda: descanso → no flanco (contato) → fica
    if (t >= AP.aMao) { const P = LW(AR, -.205, .86, .11); ALV.flanco = P; E.armL = [[AP.aMao, 'rest'], [AP.aMaoF, P]]; E.poloL = V(-1, -.5, -.4); }
    const dor = sm((t - AP.aMao) / .5); E.browSad = .7 * dor; E.browDet = L(.55, .2, dor); E.mOpen = .2 * dor * (1 - sm((t - AP.aAjoF) / 1)); E.mCurve = L(-.2, -.35, dor); E.eyeOpen = L(1, .75, dor);
    E.slouch += .35 * dor; E.semPiscar = E.semPiscar || (t > AP.aMao && t < AP.aAjoF);
    // ajoelha (≥1,2 s)
    E.agacha = .85 * sm((t - AP.aAjo) / (AP.aAjoF - AP.aAjo)); AR.g.position.y = -.22 * E.agacha;
    const l = lamArthur(t), w = doLocal(AR, l.c, l.e);
    const q = segura(AR, 1, w.C, w.eixo, DW(AR, -1, 0, 0), 1); E.apertoCurl = 1.1; E.poloR = V(1, -.7, -.2);
    manchaR.material.opacity = sm((t - AP.aMao + .1) / .5);
    AR.P.anima(t); giraMao(AR.P.maos.dir, q, 1); poeObjeto(EXC, w.C, w.eixo); }
  // ---- Mordred ----
  { const E = MO.E; E.breathe = resp(t, 3);
    const cM = anda(MO, t, [[0, MO_INI], [AP.cCorre, MO_INI], [AP.cChoque, MO_CHO], [AP.cRecua, MO_CHO], [AP.cRecuaF, MO_REC]], 1, .7); ry(MO, -Math.PI / 2);
    const corre = sm((t - AP.cCorre) / .3) * (1 - sm((t - AP.cChoque + .15) / .3));
    E.slouch = .25 * sm((t - AP.cAnt) / .35) + .25 * corre + .3 * pulso(t, AP.cEstoca, .4);
    E.olhar = cabeca(AR); E.browDet = .6; E.mCurve = .12; E.semPiscar = t > AP.cAnt && t < AP.cCai;
    // cai sentado para trás com o golpe (1,1 s) e fica
    const cai = sm((t - AP.cCai) / (AP.cCaiF - AP.cCai)); E.senta = cai; E.slouch -= .9 * cai; MO.g.position.y = -.47 * cai;
    if (cai > 0) { E.browSad = .5 * cai; E.mOpen = .2 * cai; E.olhar = mixV(cabeca(AR), V(CX + 1.2, 3, 0), t, AP.cCai + .3, .6); }
    const l = lamMordred(t), w = doLocal(MO, l.c, l.e);
    // ao cair a espada fica no chão, ao lado (sai da mão já parada: nunca no ar)
    let q = null, wM = 1;
    if (t < AP.cCai) { q = segura(MO, 1, w.C, w.eixo, DW(MO, -1, 0, 0), 1); E.apertoCurl = 1.1; poeObjeto(ESPM, w.C, w.eixo); wM = 1; }
    else { const s1 = lamMordred(AP.cCai), w1 = doLocal(MO, s1.c, s1.e); q = segura(MO, 1, w1.C, w1.eixo, DW(MO, -1, 0, 0), 1, W0 => [[AP.cCai, W0], [AP.cCai + .8, 'rest']]); wM = 1 - sm((t - AP.cCai) / .8); /* solta com calma (antes voltava ao descanso num quadro) */
      const no = V(CX + 1.25, .03, .55), sa = doLocal(MO, ...(() => { const s = lamMordred(AP.cCai); return [s.c, s.e]; })());
      const u = sm((t - AP.cCai) / .7); const C = sa.C.clone().lerp(no, u); C.y = L(sa.C.y, .03, u * u); poeObjeto(ESPM, C, sa.eixo.clone().lerp(V(-.6, 0, .8), u).normalize()); }
    MO.P.anima(t); if (q) giraMao(MO.P.maos.dir, q, Math.max(wM, 1e-4), quatRelax(MO.g, 1)); }
  // brilhos: choque das lâminas e o golpe (só luz, sem sangue)
  { flash.position.set(CX, 1.62, .05); flash2.position.set(CX + .88, 1.0, .05); flash2.visible = true; flash2.material.opacity = .7 * pulso(t, AP.cGolpeF - .08, .3); flash2.scale.setScalar(.8); flash.material.opacity = .9 * pulso(t, AP.cChoque - .05, .35); flash.scale.setScalar(.9); flash.visible = true; } /* sempre visíveis em Camlann, só a opacidade muda (não 'aparecem') */
  // exércitos ao longe: respiram juntos (sobe/desce 1 cm) e os estandartes ondulam
  CAM.userData.longe.forEach(({ grupo, bandeiras, sx }, j) => { grupo.position.y = .01 * Math.sin(t * 1.7 + j * 2); bandeiras.forEach((b, i) => { b.rotation.y = sx * .25 * Math.sin(t * 2.1 + i * 1.3 + j); }); });
  // ---- exércitos (parados, respiram, olham a luta) ----
  const posA = [V(CX - 2.6, 0, -1.4), V(CX - 3.3, 0, -.6), V(CX - 3.0, 0, -2.3)], posM = [V(CX + 2.6, 0, -1.4), V(CX + 3.3, 0, -.6), V(CX + 3.0, 0, -2.3)];
  [...EXA, ...EXM].forEach((A, i) => { const E = A.E; const p = (i < 3 ? posA : posM)[i % 3]; A.g.position.copy(p); ry(A, Math.atan2(CX - p.x, 0 - p.z) * .8 + (i < 3 ? .3 : -.3));
    E.breathe = resp(t, i); E.olhar = V(CX, 1.1, 0); E.browDet = .3;
    const C = LW(A, .26, .9, .2); const q = segura(A, 1, C, V(0, 1, 0), DW(A, -1, 0, 0), A.g.scale.x); E.apertoCurl = 1.1;
    A.P.anima(t); giraMao(A.P.maos.dir, q, 1); poeObjeto(LANCAS[i], C.clone().add(V(0, .3, 0)), V(0, 1, 0)); });
}

// ===================== b5 LAGO: A EXCALIBUR PASSA AO CAVALEIRO =====================
const KN_B5 = V(.72, 0, -.46);
function excB5(t) { // centro do cabo (mundo) e eixo; Arthur segura embaixo, o cavaleiro em cima
  const eixo = V(0, -1, 0);
  const c0 = LW(AV, .23, .84, .38), c1 = LW(AV, .22, .95, .38);
  let C = c0.clone().lerp(c1, sm((t - AP.vErgue) / (AP.vErgueF - AP.vErgue)));
  if (t > AP.kSobe) { const u = sm((t - AP.kSobe) / (AP.kSobeF - AP.kSobe)); const kn = KN_B5.clone(); const alvo = V(kn.x - .32, 1.0, kn.z + .17); C.lerp(alvo, u); }
  return { C, eixo };
}
function atuaLago(t, k, b) {
  const E = AV.E; AV.g.visible = true; AV.g.position.set(0, -.47 * ESCV, 0); ry(AV, Math.PI / 2); E.senta = 1; E.slouch = .25; E.breathe = resp(t) * 1.4;
  E.armL = [[0, LW(AV, -.12, .74, .42)]]; E.poloL = V(-1, -.4, .3); E.mCurve = -.12; E.eyeOpen = .82; E.browSad = .5;
  if (k === 'b5') {
    KN.g.visible = true; EXC.visible = true;
    const ex = excB5(t); const Ca = ex.C.clone().addScaledVector(ex.eixo, .055), Ck = ex.C.clone().addScaledVector(ex.eixo, -.075); /* rei no centro do cabo, cavaleiro 10 cm acima (antebraços não se cruzam) */ ALV.exV = Ca; ALV.exK = Ck;
    // Arthur: olha o cavaleiro, ergue a espada, solta e põe a mão no joelho
    E.olhar = mixV(V(-1.5, .3, -4), cabeca(KN), t, AP.vOlha, .5); E.faceX = L(.4, .1, sm((t - AP.vOlha) / .6)); E.mOpen = boca(falaDe('a25'), t);
    const palV = LW(AV, 0, .7, .44).sub(ex.C).setY(0);
    const joelho = LW(AV, .12, .74, .42);
    let qV = null, wV = 1;
    if (t < AP.vSolta) qV = segura(AV, 1, Ca, ex.eixo, palV, ESCV);
    else { const s0 = excB5(AP.vSolta); const C0 = s0.C.clone().addScaledVector(s0.eixo, .055); qV = segura(AV, 1, C0, s0.eixo, LW(AV, 0, .7, .44).sub(s0.C).setY(0), ESCV, W0 => [[AP.vSolta, W0], [AP.vSoltaF, joelho]]); wV = 1 - sm((t - AP.vSolta) / (AP.vSoltaF - AP.vSolta)); }
    E.apertoCurl = 1.1; E.poloR = V(1, -.6, -.2);
    // cavaleiro ajoelhado (agachado) desde o início do plano; alcança, segura, espera o rei soltar, levanta com a espada
    const K2 = KN.E; KN.g.position.copy(KN_B5); ry(KN, -Math.PI / 2); K2.breathe = resp(t, 4);
    const sobe = sm((t - AP.kSobe) / (AP.kSobeF - AP.kSobe)); K2.agacha = .95 * (1 - sobe); K2.slouch = .45 * (1 - sobe); KN.g.position.y = -.22 * KN.g.scale.x * K2.agacha;
    K2.olhar = mixV(cabeca(AV), ex.C.clone(), t, AP.kVai - .3, .4); K2.olhar = mixV(K2.olhar, cabeca(AV), t, AP.vSoltaF, .5); K2.browSad = .6; K2.mCurve = -.1;
    const palK = LW(KN, 0, .7, 0).sub(ex.C).setY(0);
    let qK = null, wK = 0;
    if (t >= AP.kVai) { qK = segura(KN, 1, Ck, ex.eixo, palK, KN.g.scale.x, W0 => [[AP.kVai, 'rest'], [AP.kToca, W0]]); wK = sm((t - AP.kVai) / (AP.kToca - AP.kVai)); K2.apertoCurl = L(.4, 1.1, wK); K2.poloR = V(1, -.6, -.2); }
    AV.P.anima(t); giraMao(AV.P.maos.dir, qV, Math.max(wV, 1e-4), quatRelax(AV.g, 1)); KN.P.anima(t); if (qK) giraMao(KN.P.maos.dir, qK, wK, quatRelax(KN.g, 1));
    poeObjeto(EXC, ex.C, ex.eixo);
  } else { // b8: de volta ao gancho, sem a espada; olha a água, depois a câmera
    const camP = cam.position.clone(); const u = sm((b - .2) / .6);
    E.armR = [[0, LW(AV, .14, .74, .42)]]; E.poloR = V(1, -.4, .3);
    E.olhar = V(-1.5, .3, -4).lerp(camP, u); E.faceX = L(.5, .1, u); E.faceY = L(.05, -.03, u);
    E.mOpen = boca(falaDe('a28'), t); const p2 = sm((b - 1.3) / .5); E.browUp = L(.1, .45, p2) - .25 * sm((b - 3.2) / .6); E.browSad = L(.5, .35, p2); E.mCurve = L(-.12, .08, sm((b - 3.4) / .6)); E.eyeOpen = L(.82, .9, p2);
    E.nod = .12 * pulso(b, 3.3, .6);
    AV.P.anima(t);
  }
}

// ===================== b6 MARGEM: ARREMESSO E A MÃO DA DAMA =====================
const KN_B6 = V(2.6, 0, -.12);
const MD_PEGA = V(2.35, 1.25, -5.6);       // onde a mão segura o cabo
const VOO = 1.2;                            // segundos no ar
function lamJoga(t) { // antes de soltar: no espaço do cavaleiro (de frente para o lago, −z)
  const K = [[0, [V(.17, 1.0, .3), V(0, -1, .02)]], [AP.jArma, [V(.17, 1.0, .3), V(0, -1, .02)]], [AP.jArmaF, [V(.22, 1.4, -.1), V(0, .2, -.98)]], [AP.jSolta, [V(.2, 1.38, .28), V(0, .6, .8)]]]; /* dentro do alcance: no limite o IK travava e o cotovelo dava tranco ao soltar */
  return chaveLam(t, K);
}
function excB6(t) {
  if (t < AP.jSolta) { const l = lamJoga(t); return doLocal(KN, l.c, l.e); }
  const s0 = (() => { const l = lamJoga(AP.jSolta); return doLocal(KN, l.c, l.e); })();
  const MDp = maoPose(t);
  if (t < AP.jPega) { const u = (t - AP.jSolta) / VOO, tt = t - AP.jSolta, g = -9.8; const v = MD_PEGA.clone().sub(s0.C).sub(V(0, .5 * g * VOO * VOO, 0)).divideScalar(VOO);
    const C = s0.C.clone().addScaledVector(v, tt).add(V(0, .5 * g * tt * tt, 0));
    const a0 = Math.atan2(-s0.eixo.z, s0.eixo.y), a1 = Math.PI * 4, a = L(a0, a1, u); /* gira 1,8 volta e chega com a lâmina para cima */
    return { C, eixo: V(0, Math.cos(a), -Math.sin(a)) };
  }
  return { C: MDp.pos.clone(), eixo: V(0, 1, 0).applyQuaternion(MDp.q) };
}
function maoPose(t) { // mão da Dama: sobe da água → espera aberta → pega → brande → afunda
  const y = kk(t, [[AP.mdSobe, -.8], [AP.mdSobeF, MD_PEGA.y], [AP.mdAfunda, MD_PEGA.y], [AP.mdAfundaF, -1.5]]);
  const ang = t > AP.mdBrande && t < AP.mdBrandeF ? .22 * Math.sin((t - AP.mdBrande) / (AP.mdBrandeF - AP.mdBrande) * Math.PI * 3) : 0; /* brande 3 vezes, devagar */
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, ang));
  return { pos: V(MD_PEGA.x, y, MD_PEGA.z), q };
}
function atuaMargem(t, k, b) {
  KN.g.visible = true; EXC.visible = true; MD.visible = true;
  const K2 = KN.E; KN.g.position.copy(KN_B6); ry(KN, Math.PI); K2.breathe = resp(t, 4);
  const arma = sm((t - AP.jArma) / (AP.jArmaF - AP.jArma)), solta = sm((t - AP.jSolta + .1) / .3);
  K2.slouch = -.25 * arma * (1 - solta) + .35 * solta * (1 - sm((t - AP.jSolta - .5) / 1.1)); K2.roll = -.1 * arma * (1 - solta);
  const ex = excB6(t);
  K2.olhar = mixV(ex.C.clone(), V(2.35, 1.4, -5.6), t, AP.jSolta, .5); K2.browUp = .3 + .4 * sm((t - AP.jPega + .3) / .4); K2.eyeOpen = 1 + .1 * sm((t - AP.jPega) / .4);
  K2.semPiscar = t > AP.jArma && t < AP.jSolta + .4;
  let q = null, w = 1;
  if (t < AP.jSolta) { q = segura(KN, 1, ex.C, ex.eixo, DW(KN, -1, 0, 0), KN.g.scale.x); }
  else { const l = lamJoga(AP.jSolta), s0 = doLocal(KN, l.c, l.e); q = segura(KN, 1, s0.C, s0.eixo, DW(KN, -1, 0, 0), KN.g.scale.x, W0 => [[AP.jSolta, W0], [AP.jSolta + 1.6, 'rest']]); w = 1 - sm((t - AP.jSolta) / 1.0); }
  K2.apertoCurl = L(.5, 1.1, w); K2.poloR = V(1, -.5, -.3);
  KN.P.anima(t); giraMao(KN.P.maos.dir, q, Math.max(w, 1e-4), quatRelax(KN.g, 1)); /* peso nunca 0: com 0 o giraMao não age e a mão volta à orientação do rig num quadro */
  poeObjeto(EXC, ex.C, ex.eixo);
  // mão da Dama
  const mp = maoPose(t); MD.position.copy(mp.pos); MD.quaternion.copy(mp.q); fechaMao(MD, sm((t - AP.jPega) / .25));
  brilhoExc.position.copy(t >= AP.jPega ? EXC.localToWorld(V(0, .6, 0)) : MD_PEGA.clone().add(V(0, .7, 0))); brilhoExc.material.opacity = .7 * sm((t - AP.jPega) / .3) * (1 - sm((t - AP.mdAfunda - .5) / .6)); brilhoExc.scale.setScalar(1.4); brilhoExc.visible = true;
  // ondas onde o braço cruza a água
  ONDAS.forEach((o, i) => { const fase = ((t - AP.mdSobe) * .7 + i / 3) % 1; const ativo = (t > AP.mdSobe && t < AP.mdSobeF + .6) || (t > AP.mdAfunda && t < AP.mdAfundaF + .8) || (t > AP.mdSobeF && t < AP.mdAfunda);
    o.position.set(MD_PEGA.x, -.02, MD_PEGA.z + .04); const s = .05 + fase * .5; o.scale.setScalar(s); o.material.opacity = ativo ? .5 * (1 - fase) : 0; });
}

// ===================== b7 BARCO PARA AVALON =====================
function atuaBarco(t, k, b) {
  BAR.visible = true; AV.g.visible = true;
  const u = sm(b / 6.0); BAR.position.set(L(1.2, 2.6, u), .06 + Math.sin(t * 1.3) * .012, L(-4.2, -8.6, u)); BAR.rotation.set(Math.sin(t * 1.1) * .015, -.18, 0);
  const E = AV.E; // deitado de costas no barco, cabeça para a proa (−z), braços ao lado do corpo
  BAR.updateMatrixWorld(true); AV.g.position.copy(BAR.localToWorld(V(0, .02, .72))); AV.g.quaternion.copy(BAR.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)));
  E.breathe = resp(t) * .8; E.eyeOpen = .56; E.mCurve = .12; E.browSad = .25; E.olhar = AV.g.localToWorld(V(0, 1.4, 3)); E.armR = [[0, 'rest']]; E.armL = [[0, 'rest']];
  AV.P.anima(t);
}

// ===================== ATUAÇÃO POR QUADRO =====================
const TODOS = [AV, AR, MO, KN, ...EXA, ...EXM];
function prepara(t, k, b) {
  TODOS.forEach(A => { reset(A); A.g.visible = false; }); [EXC, ESPM, CRO, MD, BAR].forEach(o => o.visible = false); LANCAS.forEach(l => l.visible = false); ONDAS.forEach(o => o.material.opacity = 0);
  flash.material.opacity = 0; brilhoExc.material.opacity = 0; flash.visible = flash2.visible = brilhoExc.visible = false; flash2.material.opacity = 0; manchaV.visible = true;
  if (k === 'b1' || k === 'b2') atuaMordredSalao(t, k, b);
  else if (k === 'b3' || k === 'b4') atuaCamlann(t, k, b);
  else if (k === 'b5' || k === 'b8') atuaLago(t, k, b);
  else if (k === 'b6') atuaMargem(t, k, b);
  else if (k === 'b7') atuaBarco(t, k, b);
}
// ===================== CÂMERAS =====================
const add = (a, x, y, z) => a.clone().add(V(x, y, z));
const CAB_AV = () => cabeca(AV);
function camDe(t) { const [k, b] = batida(t); let cp, ca, fov = 36, lugar = 'lago';
  switch (k) {
    case 'b1': { lugar = 'salao'; const u = sm(b / 5.9); cp = V(L(101.9, 101.6, u), L(1.35, 1.3, u), L(1.4, .9, u)); ca = V(100.05, L(1.0, 1.15, u), -1.15); fov = 42; break; } /* de lado-frente: vê a coroa na almofada e, depois do giro, o rosto */
    case 'b2': { lugar = 'salao'; const f = MO_POS.clone().add(V(HEADL.x, HEADL.y, HEADL.z)); const u = sm(b / 3); cp = add(f, L(.55, .45, u), L(-.05, -.08, u), L(1.25, 1.05, u)); ca = add(f, .02, -.08, 0); fov = 36; break; }
    case 'b3': { lugar = 'camlann'; const u = sm(b / 3.8); cp = V(CX + .2, L(2.3, 1.9, u), L(9.4, 8.2, u)); ca = V(CX, 1.15, -1.6); fov = 50; /* mais aberto: Arthur e Mordred inteiros + exércitos ao fundo (antes campo vazio 1–2 s) */ break; }
    case 'b4': lugar = 'camlann';
      if (b < 2.6) { cp = V(CX + .15, 1.25, 4.6); ca = V(CX, 1.0, 0); fov = 42; }
      else { const u = sm((b - 2.6) / 2.8); cp = V(CX - .42 + L(1.15, 1.0, u), L(1.25, 1.0, u), L(1.55, 1.35, u)); ca = V(CX - .44, L(1.05, .85, u), 0); fov = 44; } break; /* 3/4 de frente do Arthur: rosto legível na dor */
    case 'b5': { const f = CAB_AV(); const u = sm(b / 4.4); cp = add(f, L(1.75, 1.6, u), L(.2, .15, u), L(2.55, 2.3, u)); ca = add(f, .35, -.3, -.3); fov = 44; break; } /* mesmo lugar do gancho (lago, pedra, pôr do sol), um pouco mais de lado para o cavaleiro não tapar o rei */
    case 'b6': if (b < 2.95) { cp = V(3.55, 1.55, 2.0); ca = V(2.45, 1.45, -3.4); fov = 50; } else { const u = sm((b - 2.95) / 2.05); cp = V(2.85, L(1.45, 1.05, u), -3.55); ca = V(2.35, L(1.3, .7, u), -5.6); fov = 40; } break;
    case 'b7': { const bp = BAR.position; if (b < 3.2) { cp = V(-1.2, 1.9, 1.6); ca = V(bp.x, .4, bp.z - 1); fov = 40; } else { BAR.updateMatrixWorld(true); const hv = cabeca(AV); cp = add(hv, .7, 1.05, .75); ca = add(hv, 0, -.05, .3); fov = 40; } break; }
    case 'b8': { const f = CAB_AV(); const u = sm(b / 5); cp = add(f, L(1.45, 1.25, u), L(.05, .02, u), L(1.05, .9, u)); ca = add(f, .02, -.1, 0); fov = 38; break; } /* close do mesmo Arthur velho, na mesma pedra do gancho */
  }
  return { cp, ca, fov, k, b, lugar };
}
const CORTES = [...TP.cortes, bt('b4', 2.6), bt('b6', 2.45), bt('b7', 3.2)].sort((a, b) => a - b);
// ===================== LUZ =====================
function luz(lugar, alvo, t) {
  ceuPor.visible = lugar === 'lago'; ceuVerm.visible = lugar === 'camlann'; [ceuPor, ceuVerm].forEach(c => c.position.copy(cam.position)); solP.visible = lugar === 'lago'; solV.visible = lugar === 'camlann';
  const neb = lugar === 'lago' && batida(t)[0] === 'b7';
  LAGO.userData.nevoa.forEach(s => s.material.opacity = neb ? .42 : .18);
  if (lugar === 'lago') { hemi.color.set('#d8b0c0'); hemi.groundColor.set('#3a2a3a'); hemi.intensity = .95; sol.color.set('#ffb070'); sol.intensity = 1.9; sol.position.copy(alvo).add(V(-6, 3, -4)); cena.fog = new THREE.Fog(neb ? '#9a7a90' : '#8a5a7a', neb ? 6 : 18, neb ? 60 : 120); }
  else if (lugar === 'salao') { hemi.color.set('#ffd8b0'); hemi.groundColor.set('#3a2a20'); hemi.intensity = .85; sol.color.set('#ffb070'); sol.intensity = 1.3; sol.position.copy(alvo).add(V(-3, 4, 4)); cena.fog = null; }
  else { hemi.color.set('#ffb090'); hemi.groundColor.set('#3a1a18'); hemi.intensity = .9; sol.color.set('#ff8050'); sol.intensity = 1.9; sol.position.copy(alvo).add(V(-5, 3, 4)); cena.fog = new THREE.Fog('#8a3a2a', 14, 90); }
  sol.target.position.copy(alvo); sol.target.updateMatrixWorld();
}
// ===================== CARTÃO FINAL (chamada para comentar; entra junto com "Perdoaria") =====================
const T_CARTAO = TP.F.a28 + 1.0;
function cartao(t) { const a = sm((t - T_CARTAO) / .5); const chave = 'c' + Math.round(a * 20);
  return g => { if (!g) return a > 0 ? chave : ''; if (a <= 0) return; const k = W / 1080; g.save(); g.globalAlpha = a; const y = H * (.17 - .02 * (1 - a));
    const w = 760 * k, h = 250 * k, x = (W - w) / 2; g.fillStyle = 'rgba(20,10,14,.82)'; g.strokeStyle = '#d9a93a'; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x, y, w, h, 28 * k); g.fill(); g.stroke();
    g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `900 ${Math.round(92 * k)}px "Arial Black",Impact,sans-serif`; g.fillText('PERDOARIA?', W / 2, y + 108 * k);
    g.fillStyle = '#ffd400'; g.font = `900 ${Math.round(66 * k)}px "Arial Black",Impact,sans-serif`; g.fillText('COMENTA', W / 2 - 34 * k, y + 200 * k);
    const ax = W / 2 + 190 * k, ay = y + 158 * k; g.beginPath(); g.moveTo(ax - 26 * k, ay); g.lineTo(ax + 26 * k, ay); g.lineTo(ax, ay + 44 * k); g.closePath(); g.fill(); /* seta para baixo desenhada (emoji não existe em todo navegador) */
    g.restore(); }; }
const leg = criaLegenda();
// ===================== RENDER =====================
const CAM_DBG = (QS.get('cam') || '').split(',').filter(Boolean).map(Number);
window.renderAt = t => {
  t = Math.max(0, Math.min(t, FIM - 1e-3));
  const [k, b] = batida(t);
  let c = camDe(t); cam.position.copy(c.cp); cam.lookAt(c.ca);             // câmera ANTES do anima (pupilas)
  prepara(t, k, b); c = camDe(t);
  if (CAM_DBG.length) { c.cp = V(...CAM_DBG.slice(0, 3)); c.ca = V(...CAM_DBG.slice(3, 6)); c.fov = CAM_DBG[6] || 36; }
  if (c.cp.distanceTo(cam.position) > .01) { cam.position.copy(c.cp); cam.lookAt(c.ca); prepara(t, k, b); }
  cam.position.copy(c.cp); cam.up.set(0, 1, 0); cam.lookAt(c.ca); cam.fov = c.fov; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  luz(c.lugar, c.ca, t);
  // escuro: entra do preto (vem da parte 3) e mergulho curto Camlann → lago (passagem de tempo)
  $('escuro').style.opacity = String(Math.max(t < .3 ? 1 - t / .3 : 0, pulso(t, bt('b5', -.35), .7), pulso(t, bt('b3', -.25), .5)).toFixed(3));
  leg(TP.FALAS, t, cartao(t));
  r.render(cena, cam);
};
window.DUR = FIM; window.chamadas = () => r.info.render.calls;
const P_ = A => A.P;
window.__cena = { THREE, cena, camera: cam, renderer: r,
  personagens: { arthurVelho: AV.P, arthurRei: AR.P, mordred: MO.P, cavaleiro: KN.P, exA0: EXA[0].P, exA1: EXA[1].P, exA2: EXA[2].P, exM0: EXM[0].P, exM1: EXM[1].P, exM2: EXM[2].P },
  cortes: CORTES, soCortes: true,
  ignorar: [EXC, ESPM, CRO, MD, BAR, ...LANCAS, LAGO.userData.agua], // objetos segurados (contato medido abaixo), a mão da Dama (fora dos personagens), o barco (Arthur deitado dentro, conferido em quadros) e a água
  contatos: [
    { nome: 'mordred-coroa-D', mao: MO.P.maos.dir, alvo: () => ALV.croR, t0: AP.mToca, t1: AP.mSolta, max: .07, livre: [['mordred.maoD', 'mordred.cabeca']] },
    { nome: 'mordred-coroa-E', mao: MO.P.maos.esq, alvo: () => ALV.croL, t0: AP.mToca, t1: AP.mSolta, max: .07, livre: [['mordred.maoE', 'mordred.cabeca']] },
    { nome: 'arthur-flanco', mao: AR.P.maos.esq, alvo: () => ALV.flanco, t0: AP.aMaoF, t1: bt('b5', 0) - .05, max: .07, livre: [['arthurRei.maoE', 'arthurRei.tronco']] }, // mão no ferimento: encosta no próprio flanco DE PROPÓSITO
    { nome: 'velho-excalibur', mao: AV.P.maos.dir, alvo: () => ALV.exV, t0: bt('b5', 0) + .05, t1: AP.vSolta, max: .07 },
    { nome: 'cavaleiro-excalibur', mao: KN.P.maos.dir, alvo: () => ALV.exK, t0: AP.kToca, t1: bt('b6', 0) - .05, max: .07 }] };
window.__AP = AP; window.__TP = TP; window.__ex6 = excB6; window.pronto = true;
