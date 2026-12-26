// Peças e estilos do episódio LIMITE (cyberpunk brasileiro). Usado por base/personagem-3d.js via C.extra(kit).
// Cada estilo: cores normais + extra(k) que monta as peças; extra pode devolver (t, P) => {} para animar (drone, vapor, pistões).
// Personagens ORIGINAIS: Kauã, Jussara, Dona Iara, Nina.

// ---------- utilidades ----------
function kitUtil(k) {
  const { THREE } = k;
  const mat = c => (typeof c === 'string' ? k.toon(c) : c);
  const mk = (geo, cor, pai, ol = .004) => k.malha(geo, mat(cor), pai, { ol });
  const luz = c => new THREE.MeshBasicMaterial({ color: c });
  const tubo = (pts, r, cor, pai, ol = .003) => mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 32, r, 8, false), cor, pai, ol);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // tira na superfície da cabeça (pontos em ângulos th/el), para pintura/listras
  const naCabeca = (th, el, r = 1.004) => V(Math.sin(th) * Math.cos(el) * k.HR * r, Math.sin(el) * k.HR * r, Math.cos(th) * Math.cos(el) * k.HR * r);
  const listra = (pts, larg, cor) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([th, el]) => naCabeca(th, el, 1.0))), 20, larg, 6, false);
    const m = new THREE.Mesh(g, luz(cor)); m.scale.z = 1; k.cabeca.add(m); return m; };
  const recolore = (b, cor, so = null) => { const m = mat(cor); for (const p of ['sup', 'ant', 'cot', 'punho']) if (!so || so.includes(p)) b[p].material = m; return m; };
  const maoMat = (b, cor) => { const m = mat(cor); b.mao.traverse(o => { if (o.isMesh && o.material === k.M.pele) o.material = m; }); return m; };
  const braco = s => k.bracos.find(b => b.s === s);
  return { THREE, mat, mk, luz, tubo, V, naCabeca, listra, recolore, maoMat, braco };
}

// olheiras / marcas leves sob os olhos (cansaço)
function olheiras(k, cor = '#3a2a4a', op = .45) {
  for (const s of [-1, 1]) { const m = new k.THREE.Mesh(new k.THREE.CircleGeometry(.03, 20), new k.THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: op, depthWrite: false }));
    const p = new k.THREE.Vector3(s * .07, -.045, 0); p.z = Math.sqrt(k.HR * k.HR - p.x * p.x - p.y * p.y) + .002; m.position.copy(p); m.scale.set(1.25, .55, 1); m.lookAt(p.clone().multiplyScalar(2)); k.cabeca.add(m); }
}

// pulseira de LED com o saldo (punho; no grupo da mão, eixo y = antebraço)
function pulseiraLED(k, b, cor, larga = false) {
  const u = kitUtil(k), { THREE } = u;
  const g = new THREE.Group(); g.position.y = .02; b.mao.add(g);
  u.mk(new THREE.CylinderGeometry(.052, .052, larga ? .03 : .02, 24, 1, true), '#1b1d24', g, .003).material.side = THREE.DoubleSide;
  const fita = new THREE.Mesh(new THREE.CylinderGeometry(.0535, .0535, larga ? .01 : .006, 24, 1, true), u.luz(cor)); g.add(fita);
  const tela = u.mk(new THREE.BoxGeometry(.03, larga ? .026 : .018, .012), '#15161c', g, .002); tela.position.z = -.055; // lado de fora do punho
  const dig = new THREE.Mesh(new THREE.PlaneGeometry(.022, .008), u.luz(cor)); dig.position.z = -.0615; dig.rotation.y = Math.PI; g.add(dig);
  return g;
}

// mão esquerda cibernética cromada barata: dedos riscados, palma com tela azul rachada
function maoCromada(k, b, op) {
  const u = kitUtil(k), { THREE } = u;
  const cromo = u.maoMat(b, new THREE.MeshToonMaterial({ color: op.cromo || '#b9c3cc', gradientMap: k.M.pele.gradientMap, emissive: '#1a2028' }));
  // anel de encaixe no punho + juntas escuras
  u.mk(new THREE.CylinderGeometry(.046, .043, .022, 20), op.junta || '#4a4f58', b.mao, .003).position.y = .004;
  b.dedos.forEach(d => { const j = u.mk(new THREE.SphereGeometry(.0085, 10, 8), op.junta || '#4a4f58', d, .002); j.position.y = -.001; });
  // riscos (arranhões) no dorso da mão e nos dedos
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.022, .0018, .002), u.luz('#5a6068')); r.position.set(-.012 + i * .007, -.022 - i * .009, -.0245); r.rotation.z = .5 + i * .2; b.mao.add(r); }
  // tela na palma (lado +z da mão) com rachaduras
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 8, 64, 64, 70); gr.addColorStop(0, op.tela || '#5fd4ff'); gr.addColorStop(1, '#0a4a9a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.font = 'bold 30px monospace'; g.fillText(op.texto || 'R$0', 18, 74);
  g.strokeStyle = '#e8f6ff'; g.lineWidth = 3; g.beginPath(); g.moveTo(90, 0); g.lineTo(70, 40); g.lineTo(84, 62); g.lineTo(52, 128); g.moveTo(70, 40); g.lineTo(20, 30); g.moveTo(84, 62); g.lineTo(128, 80); g.stroke();
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const tela = new THREE.Mesh(new THREE.CircleGeometry(.021, 24), new THREE.MeshBasicMaterial({ map: tx })); tela.scale.set(1.15, 1.25, 1); tela.position.set(0, -.03, .0245); b.mao.add(tela);
  return cromo;
}

// capacete de limpador de vidros (casco + aba + jugular + lanterna/abafador opcionais)
function capacete(k, cor, op = {}) {
  const u = kitUtil(k), { THREE } = u, HR = k.HR;
  const g = new THREE.Group(); g.position.set(0, op.y ?? .075, -.014); g.rotation.x = -.1; k.cabeca.add(g);
  u.mk(new THREE.SphereGeometry(HR * 1.1, 40, 20, 0, Math.PI * 2, 0, Math.PI * .5), cor, g, .007);
  const borda = u.mk(new THREE.TorusGeometry(HR * 1.1, .012, 8, 48), cor, g, .004); borda.rotation.x = Math.PI / 2;
  const aba = u.mk(new THREE.CylinderGeometry(HR * 1.16, HR * 1.16, .012, 40, 1, false, -Math.PI * .32, Math.PI * .64), cor, g, .004); aba.position.y = -.004;
  const fr = u.mk(new THREE.TorusGeometry(HR * 1.1, .013, 6, 30, Math.PI), op.friso || cor, g, .003); fr.rotation.y = Math.PI / 2;
  // jugular sob o queixo
  const j = u.mk(new THREE.TorusGeometry(HR * 1.04, .005, 6, 40, Math.PI), '#2a2a2e', k.cabeca, .002); j.rotation.set(-.25, 0, Math.PI); j.position.set(0, .01, .012);
  if (op.lanterna) { const l = u.mk(new THREE.CylinderGeometry(.026, .03, .03, 16), '#2a2a30', g, .003); l.rotation.x = Math.PI / 2; l.position.set(0, HR * .62, HR * 1.0);
    const v = new THREE.Mesh(new THREE.CircleGeometry(.022, 16), u.luz('#fff6c8')); v.position.set(0, HR * .62, HR * 1.0 + .016); g.add(v); }
  if (op.abafador) for (const s of [-1, 1]) { const a = u.mk(new THREE.CylinderGeometry(.05, .05, .04, 20), op.abafador, k.cabeca, .004); a.rotation.z = Math.PI / 2; a.position.set(s * (HR + .02), -.005, -.005); }
  if (op.adesivo) { const a = new THREE.Mesh(new THREE.CircleGeometry(.02, 5), u.luz(op.adesivo)); a.position.set(-.07, HR * .82, HR * .72); a.lookAt(a.position.clone().multiplyScalar(2)); g.add(a); }
  return g;
}

// tranças saindo por baixo do capacete, caindo atrás nos ombros
function trancas(k, cor, pontas, n = 2, comp = .34) {
  const u = kitUtil(k), { THREE } = u, HR = k.HR;
  const lados = n === 1 ? [[1, 0]] : n === 2 ? [[-1, 0], [1, 0]] : [[-1, 0], [1, 0], [-1, 1], [1, 1]];
  for (const [sd, tras] of lados) {
    const th = sd * (2.05 + tras * .5), p0 = new THREE.Vector3(Math.sin(th) * HR * .97, -.03, Math.cos(th) * HR * .97);
    const pts = tras ? [p0, new THREE.Vector3(sd * .12, -.14, -.2), new THREE.Vector3(sd * .1, -.3, -.2), new THREE.Vector3(sd * .1, -.3 - comp * .3, -.19)]
      : [p0, new THREE.Vector3(sd * .2, -.15, -.03), new THREE.Vector3(sd * .195, -.29, .07), new THREE.Vector3(sd * .17, -.24 - comp * .55, .1)];
    const cur = new THREE.CatmullRomCurve3(pts), N = Math.round(cur.getLength() / .024);
    for (let i = 0; i <= N; i++) { const p = cur.getPoint(i / N); const r = (n === 1 ? .03 : .022) - i / N * .007; const b = u.mk(new THREE.SphereGeometry(r, 12, 8), cor, k.cabeca, .003); b.position.copy(p); b.scale.set(1, .8, 1); b.rotation.z = (i % 2 ? .5 : -.5); }
    const e = u.mk(new THREE.CylinderGeometry(.014, .014, .02, 12), pontas, k.cabeca, .002); e.position.copy(cur.getPoint(1)).add(new THREE.Vector3(0, -.014, 0));
  }
}

// arnês de escalada + guincho motorizado na cintura
function arnes(k, cor, metal, motor) {
  const u = kitUtil(k), { THREE } = u, T = k.tronco;
  const cin = u.mk(new THREE.TorusGeometry(.163, .02, 10, 44), cor, T, .004); cin.rotation.x = Math.PI / 2; cin.scale.y = .76; cin.position.y = .04;
  for (const s of [-1, 1]) {
    u.tubo([[s * .07, .05, .125], [s * .08, .25, .123], [s * .09, .42, .1], [s * .088, .515, 0], [s * .085, .42, -.11], [s * .075, .2, -.122], [s * .07, .05, -.126]], .011, cor, T);
    const fv = u.mk(new THREE.BoxGeometry(.03, .026, .012), metal, T, .002); fv.position.set(s * .08, .25, .132);
  }
  const peito = u.mk(new THREE.BoxGeometry(.16, .018, .012), cor, T, .003); peito.position.set(0, .3, .126);
  const fivela = u.mk(new THREE.BoxGeometry(.045, .04, .018), metal, T, .003); fivela.position.set(0, .04, .14);
  const mosq = u.mk(new THREE.TorusGeometry(.022, .005, 6, 20), metal, T, .002); mosq.position.set(0, .005, .15); mosq.scale.set(.7, 1, 1);
  // guincho na frente-esquerda da cintura
  const a = -.62, g = new THREE.Group(); g.position.set(Math.sin(a) * .168, .03, Math.cos(a) * .168 * .76); g.rotation.y = a; T.add(g);
  u.mk(new THREE.BoxGeometry(.075, .07, .04), motor, g, .004).position.z = .025;
  const tam = u.mk(new THREE.CylinderGeometry(.03, .03, .05, 20), '#2a2b30', g, .003); tam.rotation.z = Math.PI / 2; tam.position.set(0, -.005, .058);
  const cabo = u.mk(new THREE.CylinderGeometry(.031, .031, .03, 20), '#c9c9c0', g, .002); cabo.rotation.z = Math.PI / 2; cabo.position.set(0, -.005, .058);
  const led = new THREE.Mesh(new THREE.CircleGeometry(.007, 10), u.luz('#ff3a2a')); led.position.set(.025, .024, .0455); g.add(led);
  const gancho = u.tubo([[0, -.03, .085], [0, -.07, .09], [.012, -.09, .085], [.016, -.075, .08]], .004, metal, g, .002);
}

// faixas refletivas no tronco
function faixas(k, cor, ys = [.22, .3]) { const u = kitUtil(k); for (const y of ys) { const f = new u.THREE.Mesh(new u.THREE.TorusGeometry(.152, .007, 6, 44), u.luz(cor)); f.rotation.x = Math.PI / 2; f.scale.y = .73; f.position.y = y; k.tronco.add(f); } }

// lupa cibernética no olho direito (do personagem)
function lupa(k, op) {
  const u = kitUtil(k), { THREE } = u, HR = k.HR;
  const g = new THREE.Group(); g.position.set(.068, .012, HR * .97); k.cabeca.add(g);
  u.mk(new THREE.CylinderGeometry(.047, .052, .03, 24, 1, true), op.corpo || '#3a3d44', g, .004).rotation.x = Math.PI / 2;
  const t = u.mk(new THREE.CylinderGeometry(.036, .044, .04, 24, 1, true), op.anel || '#c08a2a', g, .003); t.rotation.x = Math.PI / 2; t.position.z = .03;
  for (const m of [g.children[0], t]) m.material.side = THREE.DoubleSide;
  const vidro = new THREE.Mesh(new THREE.CircleGeometry(.036, 24), new THREE.MeshBasicMaterial({ color: op.vidro || '#ff5a3a', transparent: true, opacity: .45 })); vidro.position.z = .05; g.add(vidro);
  const mira = new THREE.Mesh(new THREE.RingGeometry(.012, .015, 20), u.luz(op.vidro || '#ff5a3a')); mira.position.z = .051; g.add(mira);
  // tira: sobe pela têmpora e passa por cima da orelha
  const tira = u.mk(new THREE.TorusGeometry(HR * 1.015, .007, 6, 48), '#1d1d22', k.cabeca, .002); tira.rotation.set(Math.PI / 2 - .32, 0, 0); tira.position.y = .05;
  const mot = u.mk(new THREE.BoxGeometry(.03, .03, .03), op.corpo || '#3a3d44', k.cabeca, .003); mot.position.set(HR * .95, .03, .05);
}

// braço direito hidráulico tipo macaco de carro: metal, pistões nos dois ossos, mangueira e vapor
function bracoHidraulico(k, op) {
  const u = kitUtil(k), { THREE } = u, S = op.lado || 1, b = u.braco(S); // op.lado: 1 = s>0 (padrão antigo), -1 = lado direito do corpo
  u.recolore(b, op.metal || '#6f7782', ['sup', 'ant', 'cot']); b.punho.material = u.mat('#2a2a2e');
  u.maoMat(b, op.mao || '#8d949e');
  const ombreira = u.mk(new THREE.SphereGeometry(.068, 18, 12, 0, Math.PI * 2, 0, Math.PI * .55), op.metal2 || '#c8a23a', k.tronco, .004); ombreira.position.set(S * .152, .462, 0);
  const pist = [b.sup, b.ant].map((osso, i) => { const g = new THREE.Group(); k.tronco.add(g);
    const lista = [[.07 * S, .015], [0, .07]].map(([x, z]) => {
      const cil = u.mk(new THREE.CylinderGeometry(.022, .022, 1, 14), op.pistao || '#d23a2a', g, .003);
      const haste = u.mk(new THREE.CylinderGeometry(.011, .011, 1, 10), '#e6e8ea', g, .002);
      const ft = [0, 1].map(() => u.mk(new THREE.SphereGeometry(.014, 10, 8), '#33363c', g, .002));
      return { x, z, cil, haste, ft }; });
    return { osso, g, lista }; });
  const mang = u.tubo([[S * .12, .44, -.08], [S * .22, .38, -.1], [S * .24, .25, -.06]], .009, '#1d1d20', k.tronco);
  const puffs = [0, 1, 2].map(i => { const s = new THREE.Mesh(new THREE.SphereGeometry(.02, 10, 8), new THREE.MeshBasicMaterial({ color: '#e8eef4', transparent: true, opacity: .5, depthWrite: false })); k.tronco.add(s); return s; });
  return (t) => {
    for (const p of pist) { p.g.position.copy(p.osso.position); p.g.quaternion.copy(p.osso.quaternion); const L = p.osso.scale.y;
      for (const q of p.lista) { const z0 = -L / 2 + .02, z1 = L / 2 - .02, mid = z0 + (z1 - z0) * .55;
        q.cil.position.set(q.x, (z0 + mid) / 2, q.z); q.cil.scale.y = mid - z0; q.haste.position.set(q.x, (mid + z1) / 2, q.z); q.haste.scale.y = z1 - mid;
        q.ft[0].position.set(q.x, z0, q.z); q.ft[1].position.set(q.x, z1, q.z); } }
    const E = b.cot.position; puffs.forEach((s, i) => { const f = ((t * .7 + i / 3) % 1); s.position.set(E.x + S * (.07 + f * .05), E.y + .02 + f * .12, E.z - .02); s.scale.setScalar(.6 + f * 1.6); s.material.opacity = .28 * Math.sin(f * Math.PI); });
  };
}

// macacão amarrado na cintura (parte de cima dobrada + mangas com nó na frente)
function macacaoCintura(k, cor, sujeira) {
  const u = kitUtil(k), { THREE } = u, T = k.tronco;
  k.bolso.visible = k.bolsoFundo.visible = false;
  const rolo = u.mk(new THREE.TorusGeometry(.162, .032, 10, 44), cor, T, .005); rolo.rotation.x = Math.PI / 2; rolo.scale.y = .78; rolo.position.y = -.03;
  for (const s of [-1, 1]) { u.tubo([[s * .15, -.02, .03], [s * .12, -.01, .125], [s * .02, -.02, .15]], .027, cor, T, .004);
    u.tubo([[s * .02, -.03, .155], [s * .05, -.09, .15], [s * .075, -.14, .14]], .026, cor, T, .004); }
  u.mk(new THREE.SphereGeometry(.036, 14, 10), cor, T, .004).position.set(0, -.025, .158);
  for (const [x, y] of [[.06, -.05], [-.09, -.035], [.1, -.03]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(.016, 10), new THREE.MeshBasicMaterial({ color: sujeira, transparent: true, opacity: .45 })); m.position.set(x, y + .01, .191); m.scale.x = 2.2; T.add(m); }
}

// fones grandes com antenas
function fones(k, op) {
  const u = kitUtil(k), { THREE } = u, HR = k.HR;
  const arco = u.mk(new THREE.TorusGeometry(HR * 1.07, .013, 8, 40, Math.PI), op.arco, k.cabeca, .003); arco.position.y = -.005; arco.rotation.y = 0;
  for (const s of [-1, 1]) {
    const c = u.mk(new THREE.CylinderGeometry(.062, .062, .045, 24), op.concha, k.cabeca, .004); c.rotation.z = Math.PI / 2; c.position.set(s * (HR + .025), -.005, 0);
    const a = new THREE.Mesh(new THREE.RingGeometry(.04, .05, 24), u.luz(op.luz)); a.position.set(s * (HR + .049), -.005, 0); a.rotation.y = s * Math.PI / 2; k.cabeca.add(a);
    const an = u.mk(new THREE.CylinderGeometry(.004, .005, op.antena || .16, 8), '#2a2a2e', k.cabeca, .002); const h = op.antena || .16;
    const bx = s * (HR + .03), by = .045; an.position.set(bx + s * Math.sin(.25) * h / 2, by + Math.cos(.25) * h / 2, -.02); an.rotation.z = -s * .25;
    const bola = new THREE.Mesh(new THREE.SphereGeometry(.012, 10, 8), u.luz(op.luz)); bola.position.set(bx + s * Math.sin(.25) * h, by + Math.cos(.25) * h, -.02); k.cabeca.add(bola);
  }
}

// drone de spray pequeno orbitando o ombro esquerdo
function drone(k, op) {
  const u = kitUtil(k), { THREE } = u;
  const g = new THREE.Group(); k.tronco.add(g);
  u.mk(new THREE.BoxGeometry(.07, .025, .055), op.corpo, g, .003);
  const lata = u.mk(new THREE.CylinderGeometry(.014, .014, .05, 12), op.lata, g, .003); lata.position.set(0, -.03, 0);
  const bico = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), u.luz(op.luz)); bico.position.set(0, -.03, .016); g.add(bico);
  const olho = new THREE.Mesh(new THREE.CircleGeometry(.008, 12), u.luz(op.luz)); olho.position.set(0, .002, .0285); g.add(olho);
  const helices = [];
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const br = u.mk(new THREE.BoxGeometry(.03, .006, .006), op.corpo, g, .0015); br.position.set(x * .045, .006, z * .035); br.rotation.y = x * z * .6;
    const h = new THREE.Mesh(new THREE.CircleGeometry(.024, 18), new THREE.MeshBasicMaterial({ color: '#cfd6e0', transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); h.rotation.x = -Math.PI / 2; h.position.set(x * .058, .014, z * .045); g.add(h);
    const eixo = u.mk(new THREE.CylinderGeometry(.005, .005, .012, 8), '#222', g, .001); eixo.position.set(x * .058, .009, z * .045); helices.push(h); }
  // respingo de tinta pingando do bico
  return (t) => { const a = t * 1.1; g.scale.setScalar(1.6); g.position.set(-.31 + Math.sin(a) * .03, .56 + Math.sin(t * 2.3) * .015, .04 + Math.cos(a) * .06); g.rotation.set(.08, Math.sin(a) * .4 + .35, Math.sin(t * 1.7) * .08); };
}

// jaqueta cropped: barra subida + faixa da blusa por baixo aparecendo
function cropped(k, blusa, ribana) {
  const u = kitUtil(k), { THREE } = u;
  k.barra.material = u.mat(ribana); k.barra.position.y = .11; k.barra.scale.set(1.02, .74, 1); k.bolso.visible = k.bolsoFundo.visible = false;
  const pf = [[.15, -.08], [.159, -.05], [.158, .1]].map(p => new THREE.Vector2(p[0], p[1]));
  const b = u.mk(new THREE.LatheGeometry(pf, 40), blusa, k.tronco, 0); b.scale.z = .73;
  const z = u.mk(new THREE.BoxGeometry(.008, .36, .006), '#c8c8cc', k.tronco, 0); z.position.set(0, .3, .115); z.rotation.x = -.03;
}

// zíper + faixas refletivas na manga (corta-vento)
function cortaVento(k, ziper, refl) {
  const u = kitUtil(k), { THREE } = u;
  const z = u.mk(new THREE.BoxGeometry(.008, .44, .006), ziper, k.tronco, 0); z.position.set(0, .23, .114);
  k.bolso.position.z = .1;
  if (refl) faixas(k, refl, [.36]);
}

// cabelo torcido (twists curtos e úmidos) por cima do raspado
function twists(k, cor, n = 34, alt = .055) {
  const u = kitUtil(k), { THREE } = u, HR = k.HR;
  let sd = 5; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const th = i * 2.399, el = .45 + (i / n) * 1.1; if (Math.cos(th) > .55 && el < .75) continue;
    const g = new THREE.Group(); g.position.copy(u.naCabeca(th, el, .99)); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), g.position.clone().normalize()); k.cabeca.add(g);
    const L = alt * (.6 + rnd() * .4); const geo = new THREE.ConeGeometry(.02, L, 8, 4); geo.translate(0, L / 2, 0);
    const p = geo.attributes.position; for (let j = 0; j < p.count; j++) { const y = p.getY(j), a = y / L * 3.2, x = p.getX(j), z = p.getZ(j); p.setXYZ(j, x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)); } geo.computeVertexNormals();
    const m = u.mk(geo, cor, g, .003); m.rotation.x = (rnd() - .5) * .5 - .25; m.scale.z = .75; }
}

// brincos / argolas
function argolas(k, cor, r = .02) { const u = kitUtil(k); for (const s of [-1, 1]) { const a = u.mk(new u.THREE.TorusGeometry(r, .004, 6, 20), cor, k.cabeca, .0015); a.position.set(s * k.HR * 1.0, -.05 - r, .0); a.rotation.y = Math.PI / 2; } }

const base = { toon: true, contorno: '#0d0d10', pupila: '#141216', boca: '#2a1010' };

export const ESTILOS_LIMITE = {
  // ---------- KAUÃ (17) ----------
  // op1: cabelo curto de fios úmidos caídos na testa, corta-vento grafite com faixa refletiva, pulseira verde
  kaua1: { ...base, pele: '#c99470', cabelo: '#141016', cabeloFundo: '#0b0a0e', cabeloTipo: 'liso', moletom: '#3a4150', moletomEsc: '#242a35', calca: '#1f2228', tenis: '#d8d4cc', sola: '#3b3f48', bochecha: '#c07a60',
    extra(k) { olheiras(k); k.cabeca.scale.set(.97, 1.03, 1); maoCromada(k, kitUtil(k).braco(-1), { texto: 'R$0' }); pulseiraLED(k, kitUtil(k).braco(1), '#39ff7a'); cortaVento(k, '#9aa0aa', '#d8e0e8'); } },
  // op2: cachinhos fechados escuros, rosto mais anguloso, corta-vento verde-musgo desbotado, cromo amarelado, pulseira laranja
  kaua2: { ...base, pele: '#8f5e40', cabelo: '#120c0a', cabeloFundo: '#0a0706', cabeloTipo: 'cachos', moletom: '#3e4a36', moletomEsc: '#262e20', calca: '#2a2620', tenis: '#3a3a3e', sola: '#e8e4da', bochecha: '#9a5a44',
    extra(k) { olheiras(k, '#2a1a20', .3); k.cabeca.scale.set(.95, 1.04, .98); maoCromada(k, kitUtil(k).braco(-1), { cromo: '#c7c2a8', junta: '#3a3a30', texto: '-R$', tela: '#6ab8ff' }); pulseiraLED(k, kitUtil(k).braco(1), '#ffae2a', true); cortaVento(k, '#c8c2a8', null); } },
  // op3: lateral raspada com twists curtos molhados no alto, corta-vento roxo-escuro, cromo azulado, pulseira ciano
  kaua3: { ...base, pele: '#b07a56', cabelo: '#16121a', cabeloFundo: '#1c1820', cabeloTipo: 'raspado', moletom: '#3a2a44', moletomEsc: '#241a2c', calca: '#22262e', tenis: '#e04a3a', sola: '#f0ece4', bochecha: '#b06a50',
    extra(k) { olheiras(k); k.cabeca.scale.set(1, 1, 1); twists(k, '#16121a'); maoCromada(k, kitUtil(k).braco(-1), { cromo: '#aab8c8', junta: '#2e3440', texto: 'R$0' }); pulseiraLED(k, kitUtil(k).braco(1), '#2af0ff'); cortaVento(k, '#5a4a66', '#c8a8ff'); } },

  // ---------- JUSSARA (26) ----------
  // op1: capacete amarelo clássico, 2 tranças, uniforme laranja com faixas refletivas, arnês preto, guincho amarelo
  jussara1: { ...base, pele: '#7a4a30', cabelo: '#140c08', cabeloFundo: '#140c08', cabeloTipo: 'raspado', moletom: '#e8742a', moletomEsc: '#a84a14', calca: '#e8742a', tenis: '#2a2a2e', sola: '#111', bochecha: '#8a4a34',
    extra(k) { const u = kitUtil(k); olheiras(k, '#2a1410', .22); k.cabeca.scale.set(1.03, 1.0, 1); capacete(k, '#f2c418'); trancas(k, '#140c08', '#e8742a', 2); faixas(k, '#e8ecd8'); arnes(k, '#1d1d22', '#b8bcc4', '#f2c418'); pulseiraLED(k, u.braco(1), '#ff2a3a'); } },
  // op2: capacete amarelo com lanterna, 4 tranças finas, uniforme azul-marinho com faixas amarelas, arnês vermelho, guincho grafite
  jussara2: { ...base, pele: '#5e3824', cabelo: '#0e0806', cabeloFundo: '#0e0806', cabeloTipo: 'raspado', moletom: '#24344e', moletomEsc: '#16203a', calca: '#24344e', tenis: '#3a2a1e', sola: '#1a120c', bochecha: '#6a3a2a',
    extra(k) { const u = kitUtil(k); olheiras(k, '#1a0c08', .22); k.cabeca.scale.set(1.05, .98, 1); capacete(k, '#ffd21a', { lanterna: true, friso: '#e0b010' }); trancas(k, '#0e0806', '#ffd21a', 4, .3); faixas(k, '#ffe14a', [.2, .34]); arnes(k, '#c8302a', '#c8ccd4', '#3a3d44'); pulseiraLED(k, u.braco(1), '#ff2a3a', true); } },
  // op3: capacete amarelo com abafadores, 1 trança grossa, uniforme verde-petróleo, arnês amarelo, guincho laranja
  jussara3: { ...base, pele: '#8a5638', cabelo: '#2a160c', cabeloFundo: '#2a160c', cabeloTipo: 'raspado', moletom: '#1f5a5a', moletomEsc: '#123a3a', calca: '#1f5a5a', tenis: '#222', sola: '#e8742a', bochecha: '#9a5a40',
    extra(k) { const u = kitUtil(k); olheiras(k, '#2a1410', .2); k.cabeca.scale.set(1.0, 1.02, 1); capacete(k, '#f0c020', { abafador: '#2a2b30', adesivo: '#ff4a8a' }); trancas(k, '#2a160c', '#3ad8c8', 1, .42); faixas(k, '#d8f0e8', [.26]); arnes(k, '#e8c020', '#9aa0a8', '#e8742a'); pulseiraLED(k, u.braco(1), '#ff3a2a'); argolas(k, '#d4a637', .014); } },

  // ---------- DONA IARA (58) ----------
  // op1: black curto grisalho, regata branca, macacão azul amarrado, braço vermelho, lupa vermelha
  iara1: { ...base, pele: '#5a3522', cabelo: '#b8b6b2', cabeloFundo: '#6a6662', cabeloTipo: 'cachos', cabeloForma: 'cacheado', moletom: '#efeae0', moletomEsc: '#c8c0b0', calca: '#2c4a7a', tenis: '#3a2a1e', sola: '#111', bochecha: '#6a3a2a',
    extra(k) { const u = kitUtil(k); k.cabeca.scale.set(1.04, .98, 1); u.recolore(u.braco(-1), k.M.pele); k.gola.material = u.mat('#efeae0'); macacaoCintura(k, '#2c4a7a', '#1a1a18'); lupa(k, {}); return bracoHidraulico(k, { pistao: '#d23a2a' }); } },
  // op2: black mais escuro com fios brancos, regata preta, macacão laranja-ferrugem, pistões amarelos, lupa verde, argolas
  iara2: { ...base, pele: '#4a2a1a', cabelo: '#8c8a88', cabeloFundo: '#2a2624', cabeloTipo: 'cachos', cabeloForma: 'cacheado', moletom: '#26262a', moletomEsc: '#141416', calca: '#b0542a', tenis: '#2a2a2e', sola: '#111', bochecha: '#5a2e20',
    extra(k) { const u = kitUtil(k); k.cabeca.scale.set(1.0, 1.02, 1); u.recolore(u.braco(-1), k.M.pele); k.gola.material = u.mat('#26262a'); macacaoCintura(k, '#b0542a', '#2a1a10'); lupa(k, { vidro: '#5aff8a', anel: '#8a8f98' }); argolas(k, '#e0b040', .022); return bracoHidraulico(k, { pistao: '#f0c020', metal: '#5a6068', metal2: '#3a3d44' }); } },
  // op3: black branco curtinho com faixa de pano, regata vermelha, macacão verde-oliva, braço cobre, lupa âmbar
  iara3: { ...base, pele: '#6a4028', cabelo: '#e2e0dc', cabeloFundo: '#9a9690', cabeloTipo: 'cachos', cabeloForma: 'cacheado', moletom: '#b8302a', moletomEsc: '#7a1a16', calca: '#4e5a32', tenis: '#4a3a2a', sola: '#111', bochecha: '#7a4030',
    extra(k) { const u = kitUtil(k); k.cabeca.scale.set(1.06, .96, 1.02); u.recolore(u.braco(-1), k.M.pele); k.gola.material = u.mat('#b8302a'); macacaoCintura(k, '#4e5a32', '#1a1a10');
      const f = u.mk(new u.THREE.TorusGeometry(k.HR * 1.1, .02, 8, 44), '#e8c020', k.cabeca, .003); f.rotation.x = Math.PI / 2 - .45; f.position.y = .07; f.scale.set(1.04, 1.04, 1.04); f.scale.set(1, 1, 1);
      lupa(k, { vidro: '#ffb02a', anel: '#b87333' }); return bracoHidraulico(k, { pistao: '#3a3d44', metal: '#b87333', metal2: '#8a5a2a', mao: '#c08a5a' }); } },

  // ---------- NINA (17) ----------
  // op1: buzzcut platinado, 2 listras amarelas sob os olhos, bomber preta cropped com blusa rosa, fones brancos, drone amarelo
  nina1: { ...base, pele: '#a8714f', cabelo: '#ece6d6', cabeloFundo: '#ece6d6', cabeloTipo: 'raspado', moletom: '#1d1d24', moletomEsc: '#111116', calca: '#3a3f6a', tenis: '#f4f0e8', sola: '#ff3aa8', bochecha: '#c86a52',
    extra(k) { const u = kitUtil(k); for (const s of [-1, 1]) for (const d of [0, 1]) u.listra([[s * .28, -.2 - d * .1], [s * .6, -.2 - d * .1]], .007, '#ffe21a');
      cropped(k, '#ff4aa8', '#ffe21a'); fones(k, { arco: '#f2f2f2', concha: '#f2f2f2', luz: '#ff3aa8' }); argolas(k, '#d8d8e0', .012); return drone(k, { corpo: '#ffd21a', lata: '#ff3aa8', luz: '#3affea' }); } },
  // op2: buzzcut platinado, listra amarela atravessando o nariz, bomber verde-ácido, fones pretos com antenas longas, drone preto
  nina2: { ...base, pele: '#d8a684', cabelo: '#f4f0e2', cabeloFundo: '#f4f0e2', cabeloTipo: 'raspado', moletom: '#9ad82a', moletomEsc: '#5a8a12', calca: '#1d1d24', tenis: '#1d1d24', sola: '#ffe21a', bochecha: '#e08a72',
    extra(k) { const u = kitUtil(k); u.listra([[-.62, -.25], [-.2, -.27], [0, -.28], [.2, -.27], [.62, -.25]], .009, '#ffe21a');
      // (sem risco lateral)
      cropped(k, '#1d1d24', '#1d1d24'); fones(k, { arco: '#1d1d24', concha: '#2a2a30', luz: '#ffe21a', antena: .22 }); return drone(k, { corpo: '#1d1d24', lata: '#9ad82a', luz: '#ffe21a' }); } },
  // op3: buzzcut platinado com franjinha descolorida, três tracinhos amarelos em diagonal na bochecha, bomber roxa, fones prata, drone ciano
  nina3: { ...base, pele: '#6a4028', cabelo: '#f0e8d0', cabeloFundo: '#f0e8d0', cabeloTipo: 'raspado', moletom: '#5a2a8a', moletomEsc: '#3a1a5a', calca: '#e8e2d4', tenis: '#ffe21a', sola: '#1d1d24', bochecha: '#7a4030',
    extra(k) { const u = kitUtil(k); for (const s of [-1, 1]) for (let d = 0; d < 3; d++) u.listra([[s * (.36 + d * .08), -.12], [s * (.44 + d * .08), -.3]], .007, '#ffe21a');
      cropped(k, '#ffe21a', '#3affea'); fones(k, { arco: '#c8ccd4', concha: '#9aa0aa', luz: '#3affea', antena: .13 }); argolas(k, '#ffe21a', .018); return drone(k, { corpo: '#3affea', lata: '#ffe21a', luz: '#ff3aa8' }); } }
};


// =====================================================================
// ESTILOS FINAIS (escolha: Kauã=kaua2, Jussara=jussara1, Iara=iara2, Nina=nina2) — 'kaua','jussara','iara','nina'
// LADOS: o personagem olha para +z. s>0 (maos.dir no sistema) fica em x>0 = lado ESQUERDO DO CORPO (aparece à DIREITA de quem olha de frente).
// API extra no objeto do personagem (P = criaPersonagem3D(...)):
//   kaua:    P.pulseira(texto, cor)  P.palma(texto, cor)  P.holo(texto|null, cor, sub)
//   jussara: P.pulseira(texto, cor)  P.holo(texto|null, cor, sub)   (holograma sobre o pulso)
// =====================================================================
function textura(THREE, w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  return { tx, set: (...a) => { g.clearRect(0, 0, w, h); fn(g, w, h, ...a); tx.needsUpdate = true; } }; }
// texto que cabe na largura
function cabe(g, txt, w, px, peso = 900, fam = 'Arial Black, Arial, sans-serif') { let f = px; do { g.font = `${peso} ${f}px ${fam}`; f -= 2; } while (g.measureText(txt).width > w && f > 8); }
// holograma (sprite sempre de frente para a câmera); devolve set(texto|null, cor, sub)
function holograma(k, pai, pos, larg, alt) {
  const { THREE } = k; const T = textura(THREE, 512, 256, (g, w, h, txt, cor, sub) => {
    g.fillStyle = 'rgba(4,12,20,.55)'; g.fillRect(8, 8, w - 16, h - 16); g.strokeStyle = cor; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = cor; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = cor; g.shadowBlur = 18;
    cabe(g, txt, w - 50, sub ? 92 : 110); g.fillText(txt, w / 2, sub ? h * .42 : h / 2);
    if (sub) { cabe(g, sub, w - 60, 46, 700); g.fillStyle = '#ffffff'; g.fillText(sub, w / 2, h * .76); }
    g.globalAlpha = .18; g.fillStyle = '#fff'; for (let y = 14; y < h; y += 8) g.fillRect(12, y, w - 24, 2); g.globalAlpha = 1; });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.tx, transparent: true, depthWrite: false, opacity: .95 })); sp.scale.set(larg, alt, 1); sp.position.copy(pos); sp.visible = false; sp.renderOrder = 5; pai.add(sp);
  return (txt, cor = '#39ff14', sub = '') => { if (!txt) { sp.visible = false; return; } T.set(txt, cor, sub); sp.visible = true; };
}
// pulseira LED com visor de texto configurável (lado de fora do punho)
function pulseiraTexto(k, b, cor, texto, larga = true) {
  const u = kitUtil(k), { THREE } = u;
  const g = new THREE.Group(); g.position.y = .02; b.mao.add(g);
  u.mk(new THREE.CylinderGeometry(.053, .053, larga ? .034 : .024, 24, 1, true), '#15161c', g, .003).material.side = THREE.DoubleSide;
  const fm = u.luz(cor); for (const y of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.0545, .0545, .004, 24, 1, true), fm); f.position.y = y * (larga ? .015 : .01); g.add(f); }
  const base = u.mk(new THREE.BoxGeometry(.062, .03, .01), '#0c0d11', g, .002); base.position.z = -.056;
  const T = textura(THREE, 256, 128, (g2, w, h, txt, c) => { g2.fillStyle = '#050608'; g2.fillRect(0, 0, w, h); g2.fillStyle = c; g2.shadowColor = c; g2.shadowBlur = 10; g2.textAlign = 'center'; g2.textBaseline = 'middle'; cabe(g2, txt, w - 16, 84, 900, 'monospace'); g2.fillText(txt, w / 2, h / 2 + 4); });
  const vis = new THREE.Mesh(new THREE.PlaneGeometry(.056, .026), new THREE.MeshBasicMaterial({ map: T.tx })); vis.position.z = -.0615; vis.rotation.set(0, Math.PI, Math.PI / 2); g.add(vis);
  const set = (txt, c = cor) => { fm.color.set(c); T.set(txt, c); }; set(texto, cor); return set;
}
// mão cromada v2: riscos fortes, tela da palma legível com texto configurável
function maoCromada2(k, b, op) {
  const u = kitUtil(k), { THREE } = u;
  u.maoMat(b, new THREE.MeshToonMaterial({ color: op.cromo || '#c7c2a8', gradientMap: k.M.pele.gradientMap, emissive: '#22221a' }));
  u.mk(new THREE.CylinderGeometry(.047, .044, .024, 20), op.junta || '#3a3a30', b.mao, .003).position.y = .004;
  b.dedos.forEach(d => { const j = u.mk(new THREE.SphereGeometry(.0088, 10, 8), op.junta || '#3a3a30', d, .002); j.position.y = -.001; });
  const rm = u.luz('#2a2a26');
  const riscos = [[-.02, -.012, .7, .03], [-.004, -.02, .45, .034], [.012, -.03, .9, .026], [-.016, -.04, .3, .024], [.018, -.015, 1.2, .018], [0, -.05, .6, .02]];
  for (const [x, y, r, L] of riscos) { const m = new THREE.Mesh(new THREE.BoxGeometry(L, .0026, .002), rm); m.position.set(x, y, -.0255); m.rotation.z = r; b.mao.add(m); }
  b.dedos.forEach((d, i) => { if (i % 2) return; const m = new THREE.Mesh(new THREE.BoxGeometry(.0022, .012, .002), rm); m.position.set(.001, -.012, -.0082); m.rotation.z = .4; d.add(m); });
  const T = textura(THREE, 256, 256, (g, w, h, txt, c) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 140); gr.addColorStop(0, c); gr.addColorStop(1, '#06204a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#000'; g.shadowBlur = 6; cabe(g, txt, w - 40, 96, 900, 'monospace'); g.fillText(txt, 128, 132);
    g.shadowBlur = 0; g.strokeStyle = 'rgba(235,250,255,.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(190, 0); g.lineTo(160, 70); g.lineTo(186, 112); g.lineTo(150, 256); g.moveTo(160, 70); g.lineTo(60, 40); g.moveTo(186, 112); g.lineTo(256, 150); g.stroke(); });
  const tela = new THREE.Mesh(new THREE.CircleGeometry(.024, 28), new THREE.MeshBasicMaterial({ map: T.tx })); tela.scale.set(1.1, 1.2, 1); tela.position.set(0, -.03, .0252); b.mao.add(tela);
  const set = (txt, c = op.tela || '#6ab8ff') => T.set(txt, c); set(op.texto || '-R$', op.tela || '#6ab8ff'); return set;
}
// esconde peças do moletom-base (cordões, bolso canguru)
function semMoletom(k, bolso = true) { (k.cordoes || []).forEach(c => c.visible = false); if (bolso) k.bolso.visible = k.bolsoFundo.visible = false; }
// sobrancelhas: cor, espessura e deslocamento vertical (no grupo da sobrancelha)
function sobrancelhas(k, cor, esp = 1.25, dy = 0) { const m = k.toon(cor); for (const o of k.olhos) { const so = o.sob.children[0]; so.material = m; so.scale.set(esp, 1.06, esp); so.position.y += dy; } }
// gola alta (corta-vento / impermeável): anel em volta do pescoço, aberto na frente
function golaAlta(k, cor, alt = .075, r = .078) { const u = kitUtil(k), { THREE } = u;
  const g = u.mk(new THREE.CylinderGeometry(r, r * 1.12, alt, 28, 1, true, Math.PI * .1, Math.PI * 1.8), cor, k.tronco, .004); g.material.side = THREE.DoubleSide; g.position.set(0, .5, -.004); g.rotation.y = 0;
  k.gola.scale.set(1.15, 1, .6); return g; }

const FINAIS = {
  // KAUÃ final (base kaua2): corta-vento verde-musgo com gola alta e zíper, mão cromada na mão ESQUERDA do corpo (s>0), pulseira no pulso DIREITO (s<0)
  kaua: { ...ESTILOS_LIMITE.kaua2, olhoMin: .66,
    extra(k) { const u = kitUtil(k); olheiras(k, '#2a1a20', .28); k.cabeca.scale.set(.95, 1.04, .98); semMoletom(k); sobrancelhas(k, '#120c0a', 1.4, -.024); for (const o of k.olhos) o.sob.children[0].position.z += .008;
      const palma = maoCromada2(k, u.braco(1), { texto: 'R$ 9,00' });
      const pulseira = pulseiraTexto(k, u.braco(-1), '#ffae2a', 'R$ 9,00');
      golaAlta(k, '#3e4a36'); const z = u.mk(new THREE_.BoxGeometry(.008, .56, .006), '#c8c2a8', k.tronco, 0); z.position.set(0, .26, .114);
      const pux = u.mk(new THREE_.BoxGeometry(.014, .022, .008), '#c8c2a8', k.tronco, .002); pux.position.set(0, .5, .085);
      // recortes do corta-vento: faixa escura no peito e bolso diagonal com zíper
      const pf = [[.155, -.02], [.164, .02]].map(p => new THREE_.Vector2(p[0], p[1])); const y = u.mk(new THREE_.LatheGeometry(pf, 40), '#262e20', k.tronco, 0); y.scale.z = .74; y.position.y = .36;
      for (const s of [-1, 1]) { const b = u.mk(new THREE_.BoxGeometry(.06, .005, .006), '#c8c2a8', k.tronco, 0); b.position.set(s * .07, .12, .118); b.rotation.z = s * .5; }
      const holo = holograma(k, u.braco(1).mao, new u.THREE.Vector3(0, -.1, .24), .72, .36);
      return { anima: null, api: { pulseira, palma, holo } }; } },
  // JUSSARA final (base jussara1): capacete mais alto (sobrancelha à mostra), uniforme impermeável com gola alta e carcela de pressão
  jussara: { ...ESTILOS_LIMITE.jussara1,
    extra(k) { const u = kitUtil(k); olheiras(k, '#2a1410', .22); k.cabeca.scale.set(1.03, 1.0, 1); semMoletom(k); sobrancelhas(k, '#140c08', 1.35, -.006);
      capacete(k, '#f2c418', { y: .11 }); trancas(k, '#140c08', '#e8742a', 2); faixas(k, '#e8ecd8'); arnes(k, '#1d1d22', '#b8bcc4', '#f2c418');
      golaAlta(k, '#e8742a', .08); const car = u.mk(new THREE_.BoxGeometry(.03, .5, .008), '#a84a14', k.tronco, .002); car.position.set(0, .24, .116);
      for (let i = 0; i < 5; i++) { const b = u.mk(new THREE_.CylinderGeometry(.006, .006, .006, 10), '#d8d8d0', k.tronco, .001); b.rotation.x = Math.PI / 2; b.position.set(0, .1 + i * .085, .122); }
      k.barra.position.y = -.1; k.barra.scale.set(1.08, .76, 1.05);
      const pulseira = pulseiraTexto(k, u.braco(1), '#ff2a3a', 'LIMITE');
      const holo = holograma(k, u.braco(1).mao, new u.THREE.Vector3(0, .1, -.16), .5, .25);
      return { anima: null, api: { pulseira, holo } }; } },
  // IARA final (base iara2): braço hidráulico no braço DIREITO do corpo (s<0), regata sem gola/ombro de moletom, braço esquerdo de pele
  iara: { ...ESTILOS_LIMITE.iara2,
    extra(k) { const u = kitUtil(k); k.cabeca.scale.set(1.0, 1.02, 1); semMoletom(k); const esq = u.braco(1);
      u.recolore(esq, k.M.pele); esq.ombro.material = k.M.pele; esq.ombro.scale.setScalar(1.08);
      k.gola.scale.set(1.05, 1, .25); sobrancelhas(k, '#34302e', 1.15, -.014);
      // alças da regata
      for (const s of [-1, 1]) u.tubo([[s * .075, .5, .03], [s * .085, .47, .1], [s * .07, .4, .13]], .009, '#3a3a40', k.tronco, .002);
      macacaoCintura(k, '#b0542a', '#2a1a10'); lupa(k, { vidro: '#5aff8a', anel: '#8a8f98' }); argolas(k, '#e0b040', .022);
      return bracoHidraulico(k, { lado: -1, pistao: '#f0c020', metal: '#5a6068', metal2: '#3a3d44' }); } },
  // NINA final (base nina2): sobrancelhas escuras, bomber cropped com gola e punhos de ribana
  nina: { ...ESTILOS_LIMITE.nina2,
    extra(k) { const u = kitUtil(k); u.listra([[-.62, -.25], [-.2, -.27], [0, -.28], [.2, -.27], [.62, -.25]], .009, '#ffe21a'); semMoletom(k); sobrancelhas(k, '#2a2420', 1.35);
      cropped(k, '#1d1d24', '#1d1d24'); k.torso.scale.x = 1.06; k.gola.material = u.mat('#1d1d24'); k.gola.scale.set(1.2, 1.15, 1.1);
      for (const b of k.bracos) b.punho.material = u.mat('#1d1d24');
      const pt = u.mk(new THREE_.BoxGeometry(.05, .035, .006), '#1d1d24', k.tronco, .002); pt.position.set(-.075, .34, .118);
      fones(k, { arco: '#1d1d24', concha: '#2a2a30', luz: '#ffe21a', antena: .22 }); return drone(k, { corpo: '#1d1d24', lata: '#9ad82a', luz: '#ffe21a' }); } }
};
let THREE_ = null; // preenchido na 1ª montagem (o módulo não importa three diretamente)
for (const [n, st] of Object.entries(FINAIS)) { const ex = st.extra; st.extra = k => { THREE_ = k.THREE; return ex(k); }; }
Object.assign(ESTILOS_LIMITE, FINAIS);
