// ===================== CENÁRIOS E PROPS SÓ DA PARTE 2 (não mexer em comum/mundo.js: é compartilhado com as partes 3 e 4) =====================
// Lugares: BATALHA x=300 (dia) · LAGO x=400 (névoa, de comum/mundo.js) · CASTELO x=500 (por fora) · SALÃO x=600 (mesa redonda)
function chao2(cor, w, d, pai, pos) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(cor)); m.rotation.x = -Math.PI / 2; m.position.set(...pos); m.receiveShadow = true; pai.add(m); return m; }
function estandarte(pai, pos, cor, alt = 2.2) { const g = new THREE.Group(); g.position.set(...pos); pai.add(g); cil(.02, .025, alt, '#5a3a20', g, [0, alt / 2, 0], .004, 6);
  const b = caixa(.5, .7, .01, cor, g, [.26, alt - .4, 0], .004); peca(new THREE.ConeGeometry(.012, .05, 6), '#d9a93a', g, [0, alt + .02, 0], .003); return g; }
// BATALHA (x0): campo aberto de dia, morros, estandartes, lanças fincadas
function batalha(cena, x0) { const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chao2('#6f7a44', 60, 40, g, [0, 0, -5]);
  const R = rnd(17); for (let i = 0; i < 70; i++) { const c = caixa(.3 + R() * .5, .015, .3 + R() * .4, R() > .5 ? '#5e6a38' : '#7a6a48', g, [-10 + R() * 20, .007, -12 + R() * 15], 0); c.castShadow = false; }
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(['#6a7a52', '#5a6a4a', '#7a8a5e'][i % 3])); m.scale.set(12 + i * 3, 3 + (i % 3) * 1.5, 6); m.position.set(-30 + i * 15, -.1, -38 - (i % 2) * 6); g.add(m); }
  [[-2.6, -3.2, '#9e1f22'], [2.4, -3.8, '#9e1f22'], [-4.5, -6, '#3a3a40'], [4.2, -6.5, '#3a3a40'], [.6, -7.5, '#9e1f22']].forEach(([x, z, c]) => estandarte(g, [x, 0, z], c));
  for (let i = 0; i < 9; i++) { const l = cil(.012, .012, 1.9, '#6a4a2a', g, [-5 + i * 1.25 + R() * .4, .8, -5 - R() * 3], .003, 5); l.rotation.z = (R() - .5) * .5; l.rotation.x = (R() - .5) * .3; }
  for (let i = 0; i < 6; i++) pedra(g, [-6 + i * 2.3 + R(), .05, -2.5 - R() * 3], [.25 + R() * .2, .14, .22], '#6e6a62', 60 + i);
  return g; }
// CASTELO (x0): visto de fora; morro, muralha, 4 torres com telhado cônico, portão, bandeiras vermelhas
function castelo(cena, x0) { const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chao2('#6e8a4e', 120, 80, g, [0, 0, -10]);
  const morro = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon('#5e7a44')); morro.scale.set(16, 3.2, 12); morro.position.set(0, -.2, -22); g.add(morro);
  const pedraC = '#c8bca4', telha = '#8a2a24';
  caixa(14, 6.1, .9, pedraC, g, [0, 4.05, -16], .04); caixa(.9, 6.1, 8, pedraC, g, [-7, 4.05, -20], .04); caixa(.9, 6.1, 8, pedraC, g, [7, 4.05, -20], .04); /* base em y=1 (dentro do morro): antes a base ficava em 2,9 e o morro na frente tem 2,2–2,6 (nota 75,67 'castelo flutuando') */
  for (let i = 0; i < 14; i++) caixa(.5, .5, .95, pedraC, g, [-6.5 + i, 7.35, -16], .02); // ameias
  caixa(2.2, 3.3, .2, '#3a2418', g, [0, 4.05, -15.5], .01); // portão
  [[-7, -16], [7, -16], [-7, -24], [7, -24]].forEach(([x, z]) => { cil(1.2, 1.3, 9.35, pedraC, g, [x, 5.675, z], .04, 20); peca(new THREE.ConeGeometry(1.6, 2.6, 20), telha, g, [x, 11.6, z], .04); estandarte(g, [x, 12.6, z], '#b0262a', 1.4); });
  cil(1.8, 1.9, 12.4, pedraC, g, [0, 7.7, -21], .04, 20); peca(new THREE.ConeGeometry(2.3, 3.4, 20), telha, g, [0, 15.6, -21], .04); estandarte(g, [0, 17.0, -21], '#b0262a', 1.8); // torre de menagem
  for (let i = 0; i < 6; i++) { const w = caixa(.35, .6, .05, '#2a2a3a', g, [-5 + i * 2, 5.6, -15.53], 0); }
  // estrada até o portão
  const est = chao2('#a89878', 2.6, 14, g, [0, .01, -8]); est.material = toon('#a89878');
  return g; }
// SALÃO (x0): mesa redonda (centro em z=-.9), cadeiras, trono no estrado, estandartes vermelhos, janelas com luz
const MESA = { z: -.9, r: 1.15, alt: .74 };
function salao(cena, x0) { const g = new THREE.Group(); g.position.x = x0; cena.add(g);
  chao2('#8a7e6e', 14, 12, g, [0, 0, -1]);
  const R = rnd(23); for (let i = 0; i < 50; i++) { const c = caixa(.6, .012, .6, R() > .5 ? '#7e7262' : '#968a78', g, [-6 + (i % 10) * 1.2 + R() * .1, .006, -6 + Math.floor(i / 10) * 1.3], 0); c.castShadow = false; }
  const parede = '#b8ac96';
  caixa(14, 6, .3, parede, g, [0, 3, -4.6], .03); caixa(.3, 6, 10, parede, g, [-6.2, 3, 0], .03); caixa(.3, 6, 10, parede, g, [6.2, 3, 0], .03);
  // janelas (vão escuro com moldura + vidro claro recuado)
  [-4, -1.6, 1.6, 4].forEach(x => { caixa(1.0, 2.0, .06, '#4a3a2a', g, [x, 3.2, -4.42], .01); const v = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.8), new THREE.MeshBasicMaterial({ color: '#fff0c8' })); v.position.set(x, 3.2, -4.38); g.add(v); });
  // estandartes vermelhos com faixa dourada
  [-2.8, 0, 2.8].forEach(x => { caixa(.9, 2.2, .03, '#9e1f22', g, [x, 3.6, -4.4], .006); caixa(.14, 2.2, .035, '#d9a93a', g, [x, 3.6, -4.39], 0); });
  // estrado + trono
  caixa(2.4, .2, 1.4, '#6a5040', g, [0, .1, -3.6], .01); caixa(.8, .5, .6, '#7a2a20', g, [0, .45, -3.6], .01); caixa(.8, 1.5, .14, '#7a2a20', g, [0, .95, -3.88], .01); peca(new THREE.ConeGeometry(.12, .25, 4), '#d9a93a', g, [0, 1.8, -3.88], .004);
  // mesa redonda (tampo + pé)
  cil(MESA.r, MESA.r, .07, '#7a4e2c', g, [0, MESA.alt - .035, MESA.z], .012, 40); cil(.25, .38, MESA.alt - .07, '#5a3a20', g, [0, (MESA.alt - .07) / 2, MESA.z], .01, 16);
  // tochas nas paredes
  [-5.9, 5.9].forEach(x => { cil(.04, .05, .5, '#4a3020', g, [x, 2.2, -2], .004, 6); brilho('#ffb060', .9, g, [x, 2.55, -2]); });
  return g; }
// cadeira de espaldar (assento a .45 m), virada para o centro da mesa
function cadeira(pai, x, z, ang) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ang; pai.add(g);
  caixa(.46, .06, .42, '#6a4428', g, [0, .3, 0], .006); caixa(.46, .9, .06, '#6a4428', g, [0, .86, -.27], .006); /* assento baixo (.33) e encosto atrás: coxa e tronco do cavaleiro sentado não entram */
  [[-.2, -.25], [.2, -.25], [-.21, .02], [.21, .02]].forEach(([a, b]) => caixa(.05, .27, .05, '#5a3820', g, [a, .135, b], .004)); return g; }
// espada que parte: cabo + toco da lâmina (no grupo) e o pedaço separado (outro grupo, origem no ponto da quebra, lâmina para +y)
const QUEBRA = .23; // quanto de lâmina fica no toco
function espadaPartida() {
  const g = new THREE.Group(); const aco = toon('#bcc6d0'), ouro = toon('#c8a050'), couro = toon('#4a2c1a');
  peca(new THREE.CylinderGeometry(.016, .018, .17, 10), couro, g, [0, 0, 0], .004); peca(new THREE.SphereGeometry(.028, 14, 10), ouro, g, [0, -.1, 0], .004); peca(new THREE.BoxGeometry(.22, .028, .04), ouro, g, [0, .1, 0], .004);
  const tg = new THREE.BoxGeometry(.05, QUEBRA, .012); tg.translate(0, .114 + QUEBRA / 2, 0); peca(tg, aco, g, [0, 0, 0], .004);
  const lasca = peca(new THREE.ConeGeometry(.026, .035, 3), aco, g, [-.008, .114 + QUEBRA + .012, 0], .003); lasca.scale.z = .25; // ponta quebrada irregular
  const p = new THREE.Group(); const comp = .78 - QUEBRA; const pg = new THREE.BoxGeometry(.05, comp, .012); pg.translate(0, comp / 2, 0); peca(pg, aco, p, [0, 0, 0], .004);
  const ponta = new THREE.ConeGeometry(.0354, .07, 4); ponta.rotateY(Math.PI / 4); ponta.scale(1, 1, .24); peca(ponta, aco, p, [0, comp + .035, 0], .004);
  return { cabo: g, pedaco: p, comp }; }
// escudo redondo (frente = +z do grupo)
function escudo(cor = '#3a3a44') { const g = new THREE.Group(); const d = peca(new THREE.CylinderGeometry(.22, .22, .03, 28), cor, g, [0, 0, 0], .006); d.rotation.x = Math.PI / 2;
  const bo = peca(new THREE.SphereGeometry(.05, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), '#9aa0a8', g, [0, 0, .015], .004); bo.rotation.x = Math.PI / 2;
  const aro = peca(new THREE.TorusGeometry(.215, .012, 6, 28), '#7a7f88', g, [0, 0, .012], 0); return g; }
// anéis na água (borbulha / afunda)
function aneis(pai, n = 4) { const L0 = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 40), new THREE.MeshBasicMaterial({ color: '#eef6ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; pai.add(m); L0.push(m); } return L0; }
