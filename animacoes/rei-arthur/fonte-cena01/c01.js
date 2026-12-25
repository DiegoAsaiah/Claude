// CENA 01 · PARTE 1 · Gancho no lago + espada na pedra + Merlin. Plano: PLANO.md (Parte 1). t = tempo da página = tempo global (a parte 1 começa em 0).
// Lugares: LAGO x=0 (pôr do sol) · ESTÁBULO x=100 · PRAÇA x=200.
import { THREE, criaRender, ator, cavaleiro, V, L, cl, sm, kk, kv, pulso, coroa, barba, chapeuMago, tunica, capa, saia, armadura, cajado, espada, ceu, toon, peca, caixa, cil, brilho,
  lago, estabulo, praca, pedra, PEDRA_TOPO, quatCabo, punhoPara, giraMao, quatRelax, poeObjeto, boca, criaLegenda, tempos, anda, W, H, QS } from './comum/mundo.js';
import { T } from './comum/tempos.js';
const r = criaRender(); const cena = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(32, W / H, .05, 900);
const $ = id => document.getElementById(id);
// ===================== TEMPOS (folha de tempos: PLANO.md) =====================
const MIN = { b1: 8.0, b2: 4.4, b3: 3.8, b4: 3.2, b5: 5.6, b6: 6.4, b7: 5.0, b8: 4.6, b9: 3.8, b10: 6.9 };
const FO = { a01: ['b1', .3], a02: ['b2', .2], a03: ['b3', .2], a04: ['b4', .1], a05: ['b5', .4], a06: ['b6', .2], a07: ['b7', .6], a08: ['b8', .2], m01: ['b9', 1.4], a09: ['b10', .2] };
const TP = tempos(MIN, FO, T); const { B, batida, bt, FIM } = TP;
const falaDe = id => TP.FALAS.find(f => f.id === id);
// tabela de ações (um evento só começa depois do anterior)
const AP = {
  // b5 cavaleiro tenta: olha → alcança → segura → puxa (falha) → solta → balança a cabeça → recua
  cOlha: bt('b5', 0), cVai: bt('b5', .3), cToca: bt('b5', 1.15), cPuxa: bt('b5', 1.55), cPuxaF: bt('b5', 3.2), cSolta: bt('b5', 3.4), cSoltaF: bt('b5', 4.35), cNao: bt('b5', 4.4), cNaoF: bt('b5', 5.1),
  cRecua: bt('b6', 0), cRecuaF: bt('b6', 1.6),
  // b6/b7 Arthur: anda → olha a espada → alcança → segura → puxa → espada sai → gira e ergue
  aAnda: bt('b6', .3), aAndaF: bt('b6', 3.0), aOlha: bt('b6', 2.9), aVai: bt('b6', 3.4), aToca: bt('b6', 4.5), aPuxa: bt('b6', 4.95), aSai: bt('b7', 1.3), aErgue: bt('b7', 1.4), aErgueF: bt('b7', 2.6),
  // b9 Merlin entra (visível desde o início do plano) → Arthur olha → baixa a espada → Merlin fala
  mAnda: bt('b9', 0), mPara: bt('b9', 1.1), aOlhaM: bt('b9', .35), aBaixa: bt('b9', .5), aBaixaF: bt('b9', 1.6),
};
// ===================== MUNDO =====================
const LAGO = lago(cena, 0, 'por'), EST = estabulo(cena, 100), PR = praca(cena, 200);
const ceuPor = ceu(cena, [[0, '#2a2a5a'], [.42, '#8a4a7a'], [.5, '#f0a060'], [.56, '#ffd090'], [1, '#3a3050']]);
const ceuDia = ceu(cena, [[0, '#5a8ad0'], [.5, '#bcd4ec'], [1, '#e8e0d0']]); ceuDia.visible = false;
const hemi = new THREE.HemisphereLight('#ffffff', '#605040', 1.0); cena.add(hemi);
const sol = new THREE.DirectionalLight('#ffffff', 1.6); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: .5, far: 40 }); sol.shadow.bias = -.0004; cena.add(sol, sol.target);
const solP = brilho('#ffb060', 70, cena, [-60, 14, -200]); // sol baixo no horizonte do lago
const pedraLago = pedra(LAGO, [-.66, .32, 0], [.5, .48, .62], '#5a5652', 41); // pedra onde o Arthur velho se encosta
// ===================== ELENCO =====================
const ESCV = 1.0, ESCJ = .93;
const AV = ator('arthurVelho', cena, cam, { esc: ESCV, semente: 11 }); coroa(AV); barba(AV, '#c9c6c0', .12); capa(AV, '#6e1a1c', .8); armadura(AV, '#7f8996', '#7e1c1e', '#c8a040');
{ // mancha de ferimento: plana, escura, no flanco esquerdo (nada de bola vermelha)
  const m = new THREE.Mesh(new THREE.CircleGeometry(.07, 18), new THREE.MeshBasicMaterial({ color: '#3a0808' })); m.scale.set(.8, 1.3, 1); m.position.set(-.16, .24, .1); m.rotation.y = -.95; AV.tronco.add(m); }
const AJ = ator('arthurJovem', cena, cam, { esc: ESCJ, semente: 23 }); tunica(AJ, '#a07c4e');
const MER = ator('merlin', cena, cam, { esc: 1.04, semente: 5 }); barba(MER, '#eeece6', .2); chapeuMago(MER); saia(MER, '#24306a', .6, .32);
const CAV = [0, 1, 2, 3, 4, 5].map(i => cavaleiro(i, cena, cam));
const EXC = espada({ comp: .78 }); cena.add(EXC);           // Excalibur do gancho (fincada ao lado do Arthur velho)
const ESP = espada({ comp: .78, aco: '#bcc6d0', ouro: '#c8a050', cabo: .22 }); /* cabo de 22 cm: com 17 cm os dois punhos (±4,2 cm) se atravessavam (nota 21,0 e 29,8) */ cena.add(ESP); // espada da pedra
const VAS = new THREE.Group(); cena.add(VAS); peca(new THREE.CylinderGeometry(.016, .016, 1.25, 8), '#8a6a40', VAS, [0, .625 + .12, 0], .004); peca(new THREE.ConeGeometry(.13, .26, 10, 1, true), toon('#c8a860', { side: THREE.DoubleSide }), VAS, [0, .13, 0], .006).rotation.x = Math.PI; // vassoura: origem na base, eixo +y
const CAJ = cajado(); cena.add(CAJ);
const brilhoEsp = brilho('#fff0b0', 1.2, cena, [0, 0, 0]); brilhoEsp.material.opacity = 0;
// lugares
const PRX = 200, PDR = V(PRX, 0, 0);
const CAV_POS = [V(PRX - .75, 0, -1.2), V(PRX + 1.3, 0, -.35), V(PRX + 2.0, 0, -.6), V(PRX - 2.1, 0, -.9), V(PRX + .75, 0, -1.45), V(PRX - .35, 0, -1.7)]; // em meia-lua ATRÁS e dos lados da pedra (a câmera fica na frente, +z) // cav0 = o que tenta (vai até a pedra)
const AJ_INI = V(PRX - 1.6, 0, -.3), AJ_PEDRA = V(PRX + .02, 0, -.3); /* -.42 → -.30: de -.42 o IK esticava até o limite e parava (cotovelos 42 m/s² em 29,2; folga da mão E no puxão) */ // quem puxa fica atrás da pedra, de frente para a câmera
const MER_INI = V(PRX + 1.5, 0, .95), MER_FIM = V(PRX + .7, 0, -.2); /* já no quadro no início do b9, anda de perfil e para 3/4 antes de falar (antes falava de costas) */ /* ao lado do Arthur (mesmo z): os dois giram 3/4 para a câmera no b10; antes o Merlin ficava de costas */
// ===================== AJUDAS =====================
const ry = (A, a) => { A.g.rotation.y = a; };
const olharPara = (A, from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const cabeca = A => { A.g.updateMatrixWorld(true); return A.cab.localToWorld(V(0, 0, 0)); };
function reset(A) { const E = A.E; Object.assign(E, { olhar: null, armR: [[0, 'rest']], armL: [[0, 'rest']], modeR: 'relax', modeL: 'relax', passo: 0, passoAmp: 0, senta: 0, agacha: 0, slouch: 0, shrug: 0, faceX: 0, faceY: 0, nod: 0, mOpen: 0, mCurve: .05, browUp: .1, browDet: 0, browSad: 0, eyeOpen: 1, roll: 0, giro: 0, poloR: V(1, -.7, -.2), poloL: V(-1, -.7, -.2), /* polo fixo: trocar null→vetor num quadro dava tranco no cotovelo */ apertoCurl: .95, semPiscar: false }); E.breathe = 0; }
const mixV = (a, b, t, t0, d = .5) => a.clone().lerp(b, sm((t - t0) / d)); // troca de alvo sempre misturada (nunca num quadro)
const resp = (t, s = 0) => Math.sin(t * 1.9 + s) * .012;
// mãos num cabo: devolve as chaves para o braço e a orientação; w = peso (0 descanso → 1 no cabo)
function maoNoCabo(A, s, C, eixo, palma, t0, t1, esc) { const q = quatCabo(eixo, palma, s); const Wr = punhoPara(C, q, esc); const k = s > 0 ? 'armR' : 'armL';
  A.E[k] = [[t0, A.E[k][0][1]], [t1, Wr]]; A.E[s > 0 ? 'modeR' : 'modeL'] = 'aperto'; return q; }
// mesma coisa com o polegar invertido no começo (v=0: polegar para -eixo) e girando pela palma até a pegada normal (v=1)
const LADOJ = .35;
function maoNoCaboV(A, s, C, eixo, palma, v, t0, t1, esc) { const q = quatCabo(eixo.clone().negate(), palma, s).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), s * Math.PI * v)); const Wr = punhoPara(C, q, esc); const k = s > 0 ? 'armR' : 'armL';
  A.E[k] = [[t0, A.E[k][0][1]], [t1, Wr]]; A.E[s > 0 ? 'modeR' : 'modeL'] = 'aperto'; return q; }
// palma virada para dentro (para a outra mão): com as duas palmas para o corpo o punho dobrava 90° e o punho da manga cortava a mão (nota 20,58 'silhuetas estranhas na espada')
const palmaLado = (A, palma, s, k = 1) => palma.clone().normalize().addScaledVector(V(1, 0, 0).applyQuaternion(A.g.quaternion).setY(0).normalize(), LADO * k * s).normalize();
const LADO = .9;
// ===================== ESPADA DA PEDRA (uma função de posição para espada e mãos) =====================
const H0 = PEDRA_TOPO + .4 + ESP.userData.lam.position.y;                   // centro do cabo com a lâmina fincada (40 cm de lâmina à mostra)
const SAIDA = .78 - .4 + .02;                        // quanto sobe até a ponta sair da bigorna
function espPose(t) { // centro do cabo e eixo (para onde a lâmina aponta)
  let C = V(PRX, H0, 0), eixo = V(0, -1, 0);
  if (t >= AP.aPuxa) { const u = sm((t - AP.aPuxa) / (AP.aSai - AP.aPuxa)); const tranco = t < AP.aPuxa + .5 ? 0 : u; C.y = H0 + SAIDA * Math.pow(tranco, 1.4); }
  if (t >= AP.aErgue) { const u = sm((t - AP.aErgue) / (AP.aErgueF - AP.aErgue)); const ang = u * Math.PI; // gira pela frente: lâmina para baixo → para a frente → para cima
    eixo = V(Math.sin(ang) * .6, -Math.cos(ang), Math.sin(ang) * .2).normalize(); /* arco de lado: eixo nunca paralelo à palma (antes degenerava em ang=π/2) */ { const S0 = V(PRX, H0 + SAIDA, 0), K = V(PRX - .02, 1.12, .02), E0 = V(PRX - .04, .98, .04); C = S0.multiplyScalar((1 - u) * (1 - u)).add(K.multiplyScalar(2 * u * (1 - u))).add(E0.multiplyScalar(u * u)); /* Bezier: termina na frente do peito (abaixo do queixo, ~30 cm à frente), lâmina para cima (mais perto do rosto o cotovelo subia ao lado do queixo; mais alto o braço não alcançava) */ } /* arco para a frente: longe do queixo */ /* cabo ao lado do rosto (lado oposto à câmera do close): na frente tapava o rosto; com 1,42/−.28 o antebraço passava na boca (32,3–33,1) */ }
  if (t >= AP.aBaixa) { const r0 = cl((t - AP.aBaixa) / (AP.aBaixaF - AP.aBaixa)), u = sm(r0), uy = sm(cl((r0 - .3) / .7)); /* primeiro afasta do rosto, depois desce */ const y0 = C.y; C.lerp(V(PRX + .0, .95, -.01), sm(cl(r0 * 1.6))) /* afasta do rosto mais cedo (folga 1,5 cm em 41,9) */ /* nota 51,26: ~22 cm à frente do peito e do lado direito (antes 8 cm: mão dentro do corpo) */; C.y = L(y0, .9, uy); /* perto do centro: a mão E cruzando muito esticava o braço até o limite (cotovelo 50 m/s² em 42,1) */ /* baixa pela frente, longe da cabeça (antes a mão E entrava 12 cm na cabeça em 41,87) */ eixo.lerp(V(-.2, .95, .2), u).normalize(); }
  return { C, eixo };
}
// pontos de pegada do quadro (para o medidor de contato do detector: caixa de objeto inclinado engole a mão e não mede nada)
const ALV = {};
const MD = .064, ME = .026; /* 10,2 cm entre os centros das mãos; a E fica perto do meio (mais longe ela não alcança com a espada no alto, 32,2–33,1) */ const mdArthur = t => L(MD, 0, sm((t - AP.aBaixa - .3) / .8)); // meia distância das mãos no cabo (punho ~9 cm: com ±4,2 cm as mãos se atravessavam)
// ===================== ATUAÇÃO POR QUADRO =====================
function prepara(t, k, b) {
  const all = [AV, AJ, MER, ...CAV]; all.forEach(reset);
  const naPraca = ['b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10'].includes(k);
  // ---- Arthur velho (gancho, lago) ----
  AV.g.visible = k === 'b1'; EXC.visible = AV.g.visible;
  if (AV.g.visible) { const E = AV.E; AV.g.position.set(0, -.47 * ESCV, 0); ry(AV, Math.PI / 2); E.senta = 1; E.slouch = .25; E.breathe = resp(t) * 1.4;
    const f = cabeca(AV); const agua = V(-1.5, .3, -4), camP = cam.position.clone();
    const u = sm((b - 4.6) / .6); E.olhar = agua.clone().lerp(camP, u); E.faceX = L(.55, .12, u); E.faceY = L(.05, -.02, u);
    E.browSad = L(.35, .55, sm((b - 3) / 2)); E.mCurve = -.12; E.eyeOpen = .82; E.mOpen = boca(falaDe('a01'), t);
    // mão esquerda no joelho, mão direita no cabo da Excalibur fincada no chão ao lado
    E.armL = [[0, AV.g.localToWorld(V(-.12, .74, .42))]]; E.poloL = V(-1, -.4, .3);
    const C = AV.g.localToWorld(V(.25, .86, .32)); /* na frente do joelho direito: ao lado do quadril ficava atrás do corpo e não aparecia no gancho */ const eixo = V(0, -1, 0); const palma = AV.g.localToWorld(V(0, .64, .46)).sub(C); palma.y = 0;
    const q = quatCabo(eixo, palma, 1); E.armR = [[0, punhoPara(C, q, ESCV)]]; E.modeR = 'aperto'; E.apertoCurl = 1.15; E.poloR = V(1, -.6, -.2);
    AV.P.anima(t); giraMao(AV.P.maos.dir, q, 1); poeObjeto(EXC, C, eixo); }
  // ---- Arthur jovem ----
  AJ.g.visible = k === 'b2' || naPraca; ESP.visible = naPraca; VAS.visible = k === 'b2';
  if (k === 'b2') { const E = AJ.E; AJ.g.position.set(100, 0, -.3); ry(AJ, .15); E.breathe = resp(t);
    const varre = b < 2.6 ? 1 : 1 - sm((b - 2.6) / .5); const fase = Math.sin(b / 1.3 * Math.PI * 2) * varre;
    const base = AJ.g.localToWorld(V(.3 + fase * .2, .02, .42)); const topo = AJ.g.localToWorld(V(-.3, 1.2, .26)); /* cabo na frente do corpo, sem cruzar o tronco */ const eixo = topo.clone().sub(base).normalize();
    const pR = base.clone().addScaledVector(eixo, .74), pL = base.clone().addScaledVector(eixo, 1.0); ALV.vasR = pR; ALV.vasL = pL;
    const corpoC = AJ.g.localToWorld(V(0, .9, 0));
    const qR = quatCabo(eixo, corpoC.clone().sub(pR).setY(0), 1), qL = quatCabo(eixo, corpoC.clone().sub(pL).setY(0), -1);
    E.armR = [[0, punhoPara(pR, qR, ESCJ)]]; E.armL = [[0, punhoPara(pL, qL, ESCJ)]]; E.modeR = E.modeL = 'aperto'; E.apertoCurl = 1.1; E.poloR = V(1, -.6, -.3); E.poloL = V(-1, -.6, -.3);
    E.slouch = .2 * varre + .05; E.faceY = .25 * varre;
    // trombeta lá fora (b 2.6): para, olha a porta (cabeça ≥0,5 s), curiosidade
    const ol = sm((b - 2.75) / .55); E.olhar = base.clone().lerp(V(103.4, 1.5, 1.0), ol); E.faceX = L(0, -.75, ol); E.browUp = L(.1, .5, ol); E.mOpen = .08 * ol;
    AJ.P.anima(t); giraMao(AJ.P.maos.dir, qR, 1); giraMao(AJ.P.maos.esq, qL, 1); VAS.position.copy(base); VAS.quaternion.setFromUnitVectors(V(0, 1, 0), eixo); }
  CAV.forEach(A => A.g.visible = naPraca); if (!naPraca) { MER.g.visible = false; CAJ.visible = false; }
  if (naPraca) praçaAtua(t, k, b);
}
function praçaAtua(t, k, b) {
  const E = AJ.E; E.breathe = resp(t, 1);
  // ---- Arthur jovem: espera na beira → anda até a pedra → puxa → ergue → olha Merlin ----
  const caminhoAJ = [[0, AJ_INI], [AP.aAnda, AJ_INI], [AP.aAndaF, AJ_PEDRA]];
  const c = anda(AJ, t, caminhoAJ, ESCJ, .55);
  const dirAJ = t < AP.aAnda ? olharPara(AJ, AJ_INI, PDR) : t < AP.aAndaF ? olharPara(AJ, AJ_INI, AJ_PEDRA) : 0;
  const giroM = sm((t - AP.aOlhaM) / .7) * (t < AP.aOlhaM ? 0 : 1);
  const dAnda = L(olharPara(AJ, AJ_INI, PDR), olharPara(AJ, AJ_INI, AJ_PEDRA), sm((t - AP.aAnda) / .5)); ry(AJ, L(L(dAnda, 0, sm((t - AP.aAndaF + .3) / .7)), .75, giroM)); // giros contínuos (sem salto)
  const sp = espPose(t); poeObjeto(ESP, sp.C, sp.eixo);
  const alvoOlhar = t < AP.aOlha ? (t < bt('b5', 0) ? PDR.clone().setY(.8) : cabeca(CAV[0])) : sp.C.clone();
  E.olhar = mixV(mixV(PDR.clone().setY(.8), cabeca(CAV[0]), t, bt('b5', 0), .5), sp.C.clone().addScaledVector(sp.eixo, .3), t, AP.aOlha - .2, .5); /* olha a lâmina (30 cm do cabo): o cabo fica perto demais do rosto e as pupilas sumiam */
  // pegada nas duas mãos (desde alcançar até baixar a espada)
  let qR = null, qL = null, w = 0, wL = 0;
  if (t >= AP.aVai) {
    const palma = AJ.g.localToWorld(V(0, 0, 1)).sub(AJ.g.position).setY(0); /* palma (lado de dentro da mão → cabo) para a FRENTE: punho atrás do cabo, do lado do corpo, nós dos dedos para a câmera (nota 30,03) */ /* direção fixa do corpo: com a espada acima da cabeça (corpo−cabo) virava e as mãos giravam num quadro */
    const kAJ = 1 - sm((t - AP.aSai + .8) / .6); /* espada saindo: palmas voltam para o corpo (virada para dentro o antebraço E cruzava o D com a espada no alto, 32,3–33) */
    const mdR = mdArthur(t); /* ao baixar, só a direita segura: desliza para o meio do cabo (antes ficava encostada na guarda: nota 44,18 'pegada errada') */
    const pR = sp.C.clone().addScaledVector(sp.eixo, mdR), pL = sp.C.clone().addScaledVector(sp.eixo, -ME);
    /* nota 30,03 'mãos invertidas': pegada normal = polegares para cima (para o pomo com a lâmina para baixo); durante a virada as mãos giram junto e terminam com o polegar para a lâmina (para cima) */
    const vira = t < AP.aErgue ? 0 : sm((t - AP.aErgue) / (AP.aErgueF - AP.aErgue));
    qR = maoNoCaboV(AJ, 1, pR, sp.eixo, palmaLado(AJ, palma, 1, kAJ * LADOJ), vira, AP.aVai, AP.aToca, ESCJ); qL = maoNoCaboV(AJ, -1, pL, sp.eixo, palmaLado(AJ, palma, -1, kAJ * LADOJ), vira, AP.aVai, AP.aToca, ESCJ);
    w = sm((t - AP.aVai) / (AP.aToca - AP.aVai)); wL = w; E.apertoCurl = L(.45, 1.15, w); const pz = sm((t - AP.aErgue) / .6) * (t >= AP.aErgue ? 1 : 0); E.poloR = V(1, -.7, -.2).lerp(V(.6, -1, -.5), pz); E.poloL = V(-1, -.7, -.2).lerp(V(-.6, -1, -.5), pz); /* espada no alto: cotovelos para baixo e para trás (com o polo antigo o IK virava o cotovelo E num quadro ao baixar) */
    if (t >= AP.aBaixa) { /* ao baixar: só a direita segura; a esquerda solta (já parada no cabo) e volta ao descanso em 1,4 s. Descer com as duas fazia o cotovelo E dar tranco (42,1) */
      const s0 = espPose(AP.aBaixa), pL0 = s0.C.clone().addScaledVector(s0.eixo, -ME); qL = quatCabo(s0.eixo, palmaLado(AJ, palma, -1, 0), -1);
      E.armL = [[AP.aBaixa, punhoPara(pL0, qL, ESCJ)], [AP.aBaixa + 1.4, 'rest']]; wL = 1 - sm((t - AP.aBaixa) / 1.4); E.poloL = V(-1, -.7, -.2).lerp(V(-.6, -1, -.5), wL); }
  }
  // corpo durante o puxão: agacha um pouco, puxa para trás e para cima
  const puxa = t >= AP.aToca && t < AP.aErgue ? 1 : 0;
  const esforco = sm((t - AP.aPuxa) / .4) * (1 - sm((t - AP.aSai) / .3)) * (t >= AP.aPuxa ? 1 : 0);
  E.agacha = .34 * sm((t - AP.aVai) / .6) * (1 - sm((t - AP.aPuxa - .5) / 1.2)); E.slouch = .3 * sm((t - AP.aVai) / .6) * (1 - sm((t - AP.aPuxa) / 1.0)) - .12 * esforco - .13 * sm((t - AP.aSai + 1.0) / .6) * (1 - sm((t - AP.aErgueF + .2) / .6)); /* inclina para trás enquanto a espada passa na frente do rosto (antebraço E na boca, 32,4) */
  { const ol = sm((t - AP.aSai + 1.2) / .8) * (1 - sm((t - AP.aErgueF) / .8)); E.nod -= .5 * ol; /* .3→.5: com a pegada normal o antebraço E passava na boca (32,4) */ /* olha a espada subir: queixo para cima e para trás (o antebraço passava rente ao queixo) */ }
  E.browDet = .6 * esforco; E.mCurve = -.15 * esforco; E.semPiscar = esforco > .2; E.shrug = .4 * esforco;
  // reação: surpresa → sorriso (duas batidas)
  if (t >= AP.aSai) { const s1 = sm((t - AP.aSai) / .4), s2 = sm((t - bt('b7', 3.6)) / .5); E.eyeOpen = 1 + .18 * s1 * (1 - s2); E.browUp = .1 + .7 * s1 - .3 * s2; E.mOpen = .25 * s1 * (1 - s2); E.mCurve = L(.05, .55, s2); }
  E.olhar = mixV(E.olhar, cabeca(MER), t, AP.aOlhaM, .5);
  if (k === 'b10') { const s2 = sm((b - 3.2) / .6); E.mCurve = L(.15, .6, s2); E.browUp = .3; }
  AJ.g.position.y = -.22 * ESCJ * E.agacha;
  AJ.P.anima(t); if (qR) giraMao(AJ.P.maos.dir, qR, w, quatRelax(AJ.g, 1)); if (qL) giraMao(AJ.P.maos.esq, qL, wL, quatRelax(AJ.g, -1)); /* partida estável: a orientação do rig virava num quadro no meio do alcance (mão 3,4 m/s em 28,97) */
  // brilho da espada ao sair
  brilhoEsp.position.copy(sp.C).addScaledVector(sp.eixo, .5); brilhoEsp.material.opacity = .9 * pulso(t, AP.aPuxa + 1.2, 3.2); brilhoEsp.scale.setScalar(1.6);
  // ---- cavaleiros ----
  CAV.forEach((A, i) => { const E2 = A.E; E2.breathe = resp(t, i);
    let pos = CAV_POS[i].clone(); A.g.position.copy(pos); let dir = olharPara(A, pos, PDR);
    let alvo = sp.C.clone(); if (t < AP.cToca && i) alvo = cabeca(CAV[0]); if (t >= AP.aAnda - .3 && t < AP.aOlha) alvo = cabeca(AJ);
    alvo = mixV(alvo, cabeca(MER), t, AP.aOlhaM, .6);
    E2.olhar = alvo;
    if (i === 0) atuaCav0(A, t, sp);
    else { // os outros: viram o tronco para quem age; curvam-se no b8 (escalonado)
      const tgt = E2.olhar; dir = L(dir, olharPara(A, pos, tgt), .4); ry(A, dir);
      const cv = sm((t - bt('b8', .5 + i * .18)) / .9) * (1 - sm((t - bt('b9', .2)) / .9)); E2.slouch = .45 * cv; E2.nod = .5 * cv;
      if (t >= AP.aSai && t < bt('b8', .4)) { E2.browUp = .6; E2.mOpen = .15; E2.eyeOpen = 1.12; }
      A.P.anima(t); }
  });
  // ---- Merlin: entra pela direita andando (visível desde o início do b9) ----
  MER.g.visible = t >= AP.mAnda - .001; CAJ.visible = MER.g.visible;
  if (MER.g.visible) { const E3 = MER.E; E3.breathe = resp(t, 2); const cm = anda(MER, t, [[AP.mAnda, MER_INI], [AP.mPara, MER_FIM]], 1.04, .5);
    ry(MER, cm.dir && t < AP.mPara - .1 ? Math.atan2(cm.dir.x, cm.dir.z) : L(olharPara(MER, MER_INI, MER_FIM), olharPara(MER, MER_FIM, AJ.g.position) + .45, sm((t - AP.mPara + .1) / .7)));
    E3.olhar = cabeca(AJ); E3.mOpen = boca(falaDe('m01'), t); E3.mCurve = .25; E3.browUp = .25;
    if (k === 'b10') { E3.nod = .25 * pulso(b, 1.0, 1.0) + .2 * pulso(b, 4.2, 1.0); E3.mCurve = .4; }
    // cajado na mão esquerda (vertical, ponta de baixo perto do chão)
    const hand = MER.g.localToWorld(V(-.27, .98, .16)); const q = quatCabo(V(0, 1, 0), MER.g.localToWorld(V(0, .98, 0)).sub(hand).setY(0), -1);
    E3.armL = [[0, punhoPara(hand, q, 1.04)]]; E3.modeL = 'aperto'; E3.apertoCurl = 1.15; E3.poloL = V(-1, -.6, -.1);
    MER.P.anima(t); giraMao(MER.P.maos.esq, q, 1); poeObjeto(CAJ, hand.clone().add(V(0, -.05, 0)), V(0, 1, 0)); CAJ.position.y = hand.y - .02; }
}
function atuaCav0(A, t, sp) { const E = A.E; // o cavaleiro grande: tenta e falha
  const naPedra = V(PRX + .02, 0, -.36); /* -.45 → -.36: a mão D não alcançava o cabo (folga ~10 cm, medida com alvo-função) */
  const caminho = [[0, naPedra], [AP.cRecua, naPedra], [AP.cRecuaF, V(PRX - .75, 0, -1.2)]];
  const c = anda(A, t, caminho, A.cor.esc, .6);
  const recuando = t > AP.cRecua && t < AP.cRecuaF;
  const dRec = Math.atan2(-1.02, -.5); ry(A, recuando ? L(0, dRec, sm((t - AP.cRecua) / .5)) : t >= AP.cRecuaF ? L(dRec, olharPara(A, c.p, PDR) , sm((t - AP.cRecuaF) / .8)) : 0);
  E.olhar = t < AP.cRecua ? sp.C.clone() : (t < AP.aOlhaM ? cabeca(AJ) : cabeca(MER));
  let q = null, w = 0;
  if (t >= AP.cVai && t < AP.cSoltaF) { const palma = A.g.localToWorld(V(0, .9, 0)).sub(sp.C).setY(0);
    const pR = sp.C.clone().addScaledVector(sp.eixo, MD), pL = sp.C.clone().addScaledVector(sp.eixo, -ME);
    const qR = maoNoCabo(A, 1, pR, sp.eixo, palmaLado(A, palma, 1), AP.cVai, AP.cToca, A.cor.esc), qL = maoNoCabo(A, -1, pL, sp.eixo, palmaLado(A, palma, -1), AP.cVai, AP.cToca, A.cor.esc);
    w = sm((t - AP.cVai) / (AP.cToca - AP.cVai)) * (1 - sm((t - AP.cSolta) / (AP.cSoltaF - AP.cSolta)));
    if (t >= AP.cSolta) { E.armR = [[AP.cSolta, punhoPara(pR, qR, A.cor.esc)], [AP.cSoltaF, 'rest']]; E.armL = [[AP.cSolta, punhoPara(pL, qL, A.cor.esc)], [AP.cSoltaF, 'rest']]; }
    E.apertoCurl = L(.45, 1.15, w); E.poloR = V(1, -.7, -.2); E.poloL = V(-1, -.7, -.2); q = [qR, qL]; }
  const esf = sm((t - AP.cPuxa) / .35) * (1 - sm((t - AP.cPuxaF) / .3)) * (t >= AP.cPuxa ? 1 : 0);
  const tremor = Math.sin(t * 31) * .03 * esf;
  E.agacha = .32 * sm((t - AP.cVai) / .6) * (1 - sm((t - AP.cSolta) / .7)); E.slouch = .35 * sm((t - AP.cVai) / .6) * (1 - sm((t - AP.cPuxa) / .8)) - .15 * esf + tremor;
  E.browDet = .7 * esf; E.mCurve = -.25 * esf; E.semPiscar = esf > .2; E.shrug = .5 * esf;
  // decepção: balança a cabeça (não)
  if (t >= AP.cNao) { const u = (t - AP.cNao) / (AP.cNaoF - AP.cNao); E.faceX = Math.sin(u * Math.PI * 3) * .22 * (1 - sm(u * 1.2 - .2)); E.browSad = .5 * sm(u * 3); E.mCurve = -.2; }
  A.g.position.y = -.22 * A.cor.esc * E.agacha;
  A.P.anima(t); if (q) { giraMao(A.P.maos.dir, q[0], w, quatRelax(A.g, 1)); giraMao(A.P.maos.esq, q[1], w, quatRelax(A.g, -1)); } /* partida estável (mão E 58 m/s² em 20,3) */
}
// ===================== CÂMERAS =====================
const add = (a, x, y, z) => a.clone().add(V(x, y, z));
function camDe(t) { const [k, b] = batida(t); let cp, ca, fov = 32, lugar = 'praca';
  switch (k) {
    case 'b1': { lugar = 'lago'; const f = cabeca(AV); const u = sm(b / 8); cp = add(f, L(2.5, 2.0, u), L(.15, .08, u), L(1.7, 1.35, u)); ca = add(f, .02, -.36, -.42); fov = L(44, 40, u); /* afastado: mostra a espada fincada (à direita dele, mirada no meio entre rosto e espada) e o lago */ break; }
    case 'b2': lugar = 'est'; cp = V(100.9, 1.05, 2.3); ca = V(100.15, .75, -.2); fov = L(36, 33, sm(b / 4.4)); break;
    case 'b3': { const u = sm(b / 3.8); cp = V(PRX + L(.6, .3, u), L(4.6, 3.6, u), L(7.8, 6.8, u)); ca = V(PRX, L(1.6, 1.0, u), -1); fov = 40; break; }
    case 'b4': { const u = sm(b / 3.2); const C = V(PRX, H0, 0); cp = add(C, L(.75, .45, u), L(.05, .02, u), L(.6, .8, u)); ca = add(C, 0, -.1, 0); fov = 30; break; }
    case 'b5': cp = V(PRX + .9, 1.15, 2.4); ca = V(PRX, .85, -.4); fov = 36; break;
    case 'b6': { const u = sm(b / 6.4); cp = V(PRX + L(.6, .7, u), L(1.4, 1.15, u), L(3.6, 2.5, u)); ca = V(PRX - L(.7, 0, sm(b / 3)), .85, -.3); fov = 36; break; }
    case 'b7': if (b < 2.6) { cp = V(PRX + .7, .95, 2.1); ca = V(PRX, 1.05, -.4); fov = 40; } else { const f = cabeca(AJ); cp = add(f, .6, .02, 1.5); ca = add(f, -.04, .02, 0); fov = 50; /* na altura do rosto (de baixo as mãos tapavam o rosto); rosto acima da legenda, lâmina no quadro */ } break;
    case 'b8': { const u = sm(b / 4.6); cp = V(PRX + L(.3, .6, u), .35, L(3.0, 2.6, u)); ca = V(PRX, 1.2, -.5); fov = 48; break; }
    case 'b9': cp = V(PRX + .2, 1.25, 4.2); ca = V(PRX + .55, 1.0, 0); fov = 46; break; /* Arthur inteiro à esquerda, Merlin entra pela direita */
    case 'b10': { const u = sm(b / 6.9); const m = cabeca(AJ).lerp(cabeca(MER), .5); cp = add(m, L(.3, .2, u), -.05, L(3.4, 3.0, u)); ca = add(m, -.02, -.12, 0); fov = 44; /* os dois inteiros do peito para cima, chapéu dentro */ break; }
  }
  return { cp, ca, fov, k, b, lugar };
}
// cortes dentro de batidas (para o detector): b7 2,6 (close)
const CORTES = [...TP.cortes, bt('b7', 2.6)].sort((a, b) => a - b);
// ===================== LUZ POR LUGAR =====================
function luz(lugar, alvo) {
  ceuPor.visible = lugar === 'lago'; ceuDia.visible = lugar !== 'lago'; ceuPor.position.copy(cam.position); ceuDia.position.copy(cam.position); solP.visible = lugar === 'lago';
  if (lugar === 'lago') { hemi.color.set('#d8b0c0'); hemi.groundColor.set('#3a2a3a'); hemi.intensity = .95; sol.color.set('#ffb070'); sol.intensity = 1.9; sol.position.copy(alvo).add(V(-6, 3, -4)); cena.fog = new THREE.Fog('#8a5a7a', 18, 120); }
  else if (lugar === 'est') { hemi.color.set('#fff0d8'); hemi.groundColor.set('#5a4030'); hemi.intensity = 1.05; sol.color.set('#ffe8c0'); sol.intensity = 1.4; sol.position.copy(alvo).add(V(5, 4, 2)); cena.fog = null; }
  else { hemi.color.set('#ffffff'); hemi.groundColor.set('#6a5a48'); hemi.intensity = 1.0; sol.color.set('#fff4e0'); sol.intensity = 1.7; sol.position.copy(alvo).add(V(4, 7, 5)); cena.fog = new THREE.Fog('#d8dce4', 25, 140); }
  sol.target.position.copy(alvo); sol.target.updateMatrixWorld();
}
const leg = criaLegenda();
// ===================== RENDER =====================
const CAM_DBG = (QS.get('cam') || '').split(',').filter(Boolean).map(Number);
window.renderAt = t => {
  t = Math.max(0, Math.min(t, FIM - 1e-3));
  let c = camDe(t); cam.position.copy(c.cp); cam.lookAt(c.ca);             // câmera ANTES do anima (as pupilas usam a posição da câmera)
  const [k, b] = batida(t); prepara(t, k, b); c = camDe(t);
  if (CAM_DBG.length) { c.cp = V(...CAM_DBG.slice(0, 3)); c.ca = V(...CAM_DBG.slice(3, 6)); c.fov = CAM_DBG[6] || 36; }
  if (c.cp.distanceTo(cam.position) > .01) { cam.position.copy(c.cp); cam.lookAt(c.ca); prepara(t, k, b); }
  cam.position.copy(c.cp); cam.up.set(0, 1, 0); cam.lookAt(c.ca); cam.fov = c.fov; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  luz(c.lugar, c.ca);
  // transição gancho → lembrança (b2): escurece rápido e abre (explica a memória junto com a fala "Mas antes disso")
  $('escuro').style.opacity = String(Math.max(pulso(t, bt('b2', -.35), .7), t < .25 ? 1 - t / .25 : 0).toFixed(3));
  leg(TP.FALAS, t);
  r.render(cena, cam);
};
window.DUR = FIM; window.chamadas = () => r.info.render.calls;
window.__cena = { THREE, cena, camera: cam, renderer: r, personagens: { arthurVelho: AV.P, arthurJovem: AJ.P, merlin: MER.P, cav0: CAV[0].P, cav1: CAV[1].P, cav2: CAV[2].P, cav3: CAV[3].P, cav4: CAV[4].P, cav5: CAV[5].P },
  cortes: CORTES, soCortes: true,
  ignorar: [ESP, EXC, VAS, CAJ, LAGO.userData.agua], // objetos segurados (contato medido abaixo) e a água
  contatos: [
    { nome: 'arthur-cabo-D', mao: AJ.P.maos.dir, alvo: t => { const e = espPose(t); return e.C.clone().addScaledVector(e.eixo, mdArthur(t)); }, t0: AP.aToca, t1: FIM - .05, max: .07 },
    { nome: 'arthur-cabo-E', mao: AJ.P.maos.esq, alvo: t => { const e = espPose(t); return e.C.clone().addScaledVector(e.eixo, -ME); }, t0: AP.aToca, t1: AP.aBaixa, max: .07 },
    { nome: 'cav-cabo-D', mao: CAV[0].P.maos.dir, alvo: t => { const e = espPose(t); return e.C.clone().addScaledVector(e.eixo, MD); }, t0: AP.cToca, t1: AP.cSolta, max: .07 },
    { nome: 'cav-cabo-E', mao: CAV[0].P.maos.esq, alvo: t => { const e = espPose(t); return e.C.clone().addScaledVector(e.eixo, -ME); }, t0: AP.cToca, t1: AP.cSolta, max: .07 },
    { nome: 'vassoura-D', mao: AJ.P.maos.dir, alvo: () => ALV.vasR, t0: bt('b2', 0) + .05, t1: bt('b3', 0) - .05, max: .07 },
    { nome: 'vassoura-E', mao: AJ.P.maos.esq, alvo: () => ALV.vasL, t0: bt('b2', 0) + .05, t1: bt('b3', 0) - .05, max: .07 },
    { nome: 'velho-excalibur', mao: AV.P.maos.dir, alvo: EXC, t0: 0, t1: bt('b2', 0) - .05, max: .09 },
    { nome: 'merlin-cajado', mao: MER.P.maos.esq, alvo: CAJ, t0: AP.mAnda, t1: FIM - .05, max: .12 }] };
window.__AP = AP; window.__cabAJ = () => cabeca(AJ); window.__esp = espPose; window.__AJ = AJ; window.pronto = true;
