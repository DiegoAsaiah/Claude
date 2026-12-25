// Personagem 3D estilo desenho (toon + contorno), reutilizável.
// Uso: const P = criaPersonagem3D(atuacao, {estilo:'stick'}); scene.add(P.grupo); P.anima(t);
// A mesma atuacao(t, tk) do personagem 2D serve aqui (mesmos nomes de pose).
import * as THREE from 'three';

const sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
export function tk(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i], [b, vb] = keys[i + 1];
    if (t <= b) return va + (vb - va) * sm((t - a) / (b - a));
  }
  return keys[keys.length - 1][1];
}

// ---------- olhar e piscar ----------
// trilhaOlhar(keys): keys = [[t0, alvo], ...]; alvo = THREE.Vector3 (mundo) ou função t => Vector3.
// Troca de alvo = sacada rápida (~0.08 s); parado num alvo = micro-movimentos. Determinístico em t.
export function trilhaOlhar(keys, sac = .08) {
  const val = (a, t) => (typeof a === 'function' ? a(t) : a).clone();
  return t => {
    let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
    const [t0, a] = keys[i]; let p = val(a, t);
    if (i > 0 && t - t0 < sac) { const u = sm((t - t0) / sac); p = val(keys[i - 1][1], t).lerp(p, u); }
    const d = p.distanceTo(new THREE.Vector3()) * 0 + 1;
    p.x += Math.sin(t * 7.3 + i) * .004 * d + Math.sin(t * 13.1) * .002; p.y += Math.sin(t * 5.9 + i * 2) * .003 + Math.sin(t * 11.7) * .0015;
    return p;
  };
}
// piscadas naturais: intervalo irregular 2.5–5 s, ~0.13 s cada, às vezes dupla. Lista determinística por semente.
function listaPiscadas(seed) {
  let x = (seed * 9301 + 49297) % 233280; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280;
  const L = []; let t = .6 + rnd() * 2;
  while (t < 400) { L.push(t); if (rnd() < .2) L.push(t + .26); t += 2.5 + rnd() * 2.5; }
  return L;
}
function fechamento(t, lista, dur = .13) {
  let f = 0;
  for (const b of lista) { const e = t - b; if (e < 0) break; if (e < dur) f = Math.max(f, Math.sin(Math.PI * e / dur)); }
  return f;
}

const CORES = {
  stick: { pele: '#b9805a', cabelo: '#3b2416', moletom: '#1f8c8c', moletomEsc: '#0f5560', calca: '#3a4a72',
    tenis: '#c9c4ba', sola: '#3a3a3a', contorno: '#17110d', pupila: '#151515', boca: '#4a1c14', bochecha: '#e0705a' },
  // Téo (telecinese): cabeça branca, topete em zigue-zague, olhos com anel azul que acende no poder
  teo: { pele: '#f3f1ec', cabelo: '#2b2a31', moletom: '#1f8c8c', moletomEsc: '#0f5560', calca: '#8fb0d4',
    tenis: '#f4f4f0', sola: '#2f7fd6', contorno: '#0d0d10', pupila: '#121214', boca: '#121214', bochecha: '#f0a090', camiseta: '#5d6470', poder: '#47c8ff', toon: true, simbolo: true, anel: true },
  // Caio: melhor amigo, pele morena, cachos finos
  caio: { pele: '#a8714f', cabelo: '#24170f', cabeloFundo: '#1a110b', moletom: '#c8502e', moletomEsc: '#7d2c17', calca: '#2f3542',
    tenis: '#e8e4dc', sola: '#c8502e', contorno: '#0d0d10', pupila: '#1a120c', boca: '#2a120c', bochecha: '#c86a52', toon: true, cabeloTipo: 'cachos' },
  // Lara: cabelo longo castanho até o ombro
  lara: { pele: '#f1d2bc', cabelo: '#5a3420', cabeloFundo: '#3a2115', moletom: '#f2b632', moletomEsc: '#b07c12', calca: '#3c5a8a',
    tenis: '#ffffff', sola: '#e86a8a', contorno: '#0d0d10', pupila: '#2a1a10', boca: '#5a1e1e', bochecha: '#f29a9a', toon: true, cabeloTipo: 'longo' },
  // Dra. Helena: cientista, cabelo grisalho curto, jaleco
  helena: { pele: '#e8c4a6', cabelo: '#9c9ca4', cabeloFundo: '#8a8a92', moletom: '#eef0f2', moletomEsc: '#9aa3ad', calca: '#3a3f4a',
    tenis: '#2a2a2e', sola: '#111114', contorno: '#0d0d10', pupila: '#1c1c1c', boca: '#4a2020', bochecha: '#e0a090', toon: true, cabeloTipo: 'preso', oculos: true },
  // Dona Neide (vizinha, ~65 anos, alívio cômico): baixinha e redonda, bobs coloridos, lenço, roupão florido lilás,
  // óculos de leitura na corrente. Três versões para o Asaiah escolher (rosto, bobs, lenço e roupão diferentes).
  // neide = op1: rosto redondo, lenço amarrado em laço no alto, bobs rosa/amarelo/azul/verde, roupão lilás de margaridas
  neide: { pele: '#f6c6b4', cabelo: '#b9b9c2', cabeloFundo: '#9d9da6', moletom: '#c7a3e6', moletomEsc: '#8e62b8', calca: '#f6c6b4',
    tenis: '#ff9fc6', sola: '#e0779f', contorno: '#0d0d10', pupila: '#1c1414', boca: '#5a1e24', bochecha: '#ff8f9a', toon: true, cabeloTipo: 'bobs',
    neide: { rosto: 'redondo', lenco: 'laco', corLenco: '#e8574f', bolinhas: '#ffffff', bobs: ['#ff7eb6', '#ffd84a', '#6ec3ff', '#7fdc7a'],
      floral: 'margarida', gola: '#f4eefa', oculos: '#c0392b', batom: '#c23a5a', sobK: 1.8 } },
  // op2: rosto de pera (bochechas caídas e papada), lenço de vovó amarrado sob o queixo, bobs pastel, roupão lilás escuro de rosas
  neide2: { pele: '#f3bfae', cabelo: '#c4c4cc', cabeloFundo: '#a6a6ae', moletom: '#a57bd0', moletomEsc: '#6d4596', calca: '#f3bfae',
    tenis: '#b48ee0', sola: '#7d55a8', contorno: '#0d0d10', pupila: '#1c1414', boca: '#5a1e24', bochecha: '#ff8a96', toon: true, cabeloTipo: 'bobs',
    neide: { rosto: 'pera', lenco: 'queixo', corLenco: '#3f8f7a', bolinhas: '#f6e27a', bobs: ['#f7a8c8', '#a8d8f7', '#f7e3a8', '#c8b4f0'],
      floral: 'rosa', gola: '#ffffff', oculos: '#7a4a24', batom: '#b8324e', sobK: 1.9 } },
  // op3: rosto oval de maçãs altas, faixa fina na testa com nó do lado, bobs neon por cima de tudo, roupão lilás claro de florzinhas
  neide3: { pele: '#f8cbbb', cabelo: '#aeb0ba', cabeloFundo: '#93959e', moletom: '#dcc5f3', moletomEsc: '#7b4fae', calca: '#f8cbbb',
    tenis: '#ffe07a', sola: '#e0b23a', contorno: '#0d0d10', pupila: '#1c1414', boca: '#5a1e24', bochecha: '#ff94a2', toon: true, cabeloTipo: 'bobs',
    neide: { rosto: 'oval', lenco: 'faixa', corLenco: '#ff5fa2', bolinhas: null, bobs: ['#ff4fa0', '#ffe23a', '#31d8ff', '#ff8a2a', '#9cff4a'],
      floral: 'florzinha', gola: '#7b4fae', oculos: '#d4a637', batom: '#d0306a', sobK: 2.0 } },
  // Coronel Vargas (~55 anos, frio e calculista): cabelo grisalho bem curto, farda verde-oliva sem medalhas chamativas,
  // rosto quadrado, óculos escuros que ele tira para falar (P.oculosEsc 1/0) e quepe (P.quepe 1/0). Três versões para o Asaiah escolher.
  // vargas = op1: forte e de ombros largos, queixo quadrado sem bigode, cabeça raspada máquina 1, paletó de farda com gravata, óculos aviador
  vargas: { pele: '#e2b393', cabelo: '#a9abad', cabeloFundo: '#a3a5a8', moletom: '#5d6a3a', moletomEsc: '#4a5530', calca: '#556136',
    tenis: '#1c1c1f', sola: '#0e0e10', contorno: '#0d0d10', pupila: '#23262a', boca: '#3a1a14', bochecha: '#d9927a', toon: true, cabeloTipo: 'militar',
    vargas: { perfil: [[0, -.08], [.155, -.08], [.163, -.05], [.163, .1], [.17, .28], [.174, .4], [.142, .475], [.07, .5], [0, .505]],
      cab: [1.06, 1.0, 1.0], rosto: 'quadrado', cabelo: 'raspado', bigode: null, sob: '#8f9195', farda: 'gravata', camisa: '#c9b98c', gravata: '#3c4526',
      cinto: '#2a1d14', botao: '#a28d52', oculos: 'aviador', armacao: '#b59a52', lente: '#16191d', fita: true, quepe: '#56633a', faixa: '#2a2f1e', rest: .215 } },
  // op2: alto e magro, rosto comprido e anguloso, bigode fininho, cabelo curto repartido de lado, túnica de gola alta fechada, óculos retos
  vargas2: { pele: '#c99470', cabelo: '#8e9093', cabeloFundo: '#7d7f83', moletom: '#4d5833', moletomEsc: '#3c4528', calca: '#465030',
    tenis: '#1c1c1f', sola: '#0e0e10', contorno: '#0d0d10', pupila: '#1c1a18', boca: '#3a1a14', bochecha: '#c07a60', toon: true, cabeloTipo: 'militar',
    vargas: { perfil: [[0, -.08], [.14, -.08], [.148, -.05], [.143, .1], [.148, .28], [.153, .4], [.13, .475], [.07, .5], [0, .505]],
      cab: [.94, 1.1, .98], rosto: 'comprido', cabelo: 'repartido', bigode: 'fino', corBigode: '#55575b', sob: '#55575b', farda: 'fechada', cabeca: 'triangulo',
      cinto: '#141414', botao: '#8d8a78', oculos: 'reto', armacao: '#141416', lente: '#0f1114', fita: false, quepe: '#47522f', faixa: '#141414', rest: .205 } },
  // op3: atarracado de barriga, rosto largo com papada, bigodão grisalho, careca no alto e laterais grisalhas, camisa de campanha sem gravata
  vargas3: { pele: '#dba283', cabelo: '#c4c5c7', cabeloFundo: '#b8babd', moletom: '#6b7445', moletomEsc: '#565e36', calca: '#5a6239',
    tenis: '#2a2018', sola: '#120e0a', contorno: '#0d0d10', pupila: '#2a2420', boca: '#3a1a14', bochecha: '#d98a70', toon: true, cabeloTipo: 'militar',
    vargas: { perfil: [[0, -.08], [.168, -.08], [.182, -.04], [.2, .08], [.19, .24], [.17, .38], [.14, .47], [.07, .5], [0, .505]],
      cab: [1.12, .97, 1.02], rosto: 'largo', cabelo: 'calvo', bigode: 'grosso', corBigode: '#d2d3d5', sob: '#c9cacc', farda: 'campanha', regata: '#3d4229',
      cinto: '#3a2a1c', botao: '#5a5e40', oculos: 'aviador', armacao: '#3a3c40', lente: '#1a1d21', fita: false, quepe: '#646d40', faixa: '#3a3f28', rest: .235 } },
  // soldado (figurante da parte 6, sem fala): ~25 anos, farda de campanha verde-oliva (base do vargas3), boina, cabelo raspado escuro,
  // sem óculos e sem bigode, rosto liso e neutro. Mais jovem e mais magro que o Coronel, sem gravata nem quepe.
  soldado: { pele: '#d6a07c', cabelo: '#2a2622', cabeloFundo: '#2a2622', moletom: '#5f6a3c', moletomEsc: '#4a5430', calca: '#56603a',
    tenis: '#1a1612', sola: '#0c0a08', contorno: '#0d0d10', pupila: '#1e1a16', boca: '#3a1a14', bochecha: '#d08a6c', toon: true, cabeloTipo: 'militar',
    vargas: { perfil: [[0, -.08], [.15, -.08], [.158, -.05], [.152, .1], [.158, .28], [.166, .4], [.138, .475], [.07, .5], [0, .505]],
      cab: [1.0, 1.0, 1.0], rosto: 'jovem', cabelo: 'raspado', bigode: null, sob: '#2a2622', farda: 'campanha', regata: '#3a3f28',
      cinto: '#2a2a22', botao: '#4a5034', oculos: null, armacao: '#222', lente: '#111', fita: false, quepe: '#3a4a2a', faixa: '#3a4a2a', boina: '#2f3a22', rest: .21 } }
};

export function criaPersonagem3D(atuacao, opts = {}) {
  const C = opts.cores ? { ...CORES[opts.estilo || 'stick'], ...opts.cores } : CORES[opts.estilo || 'stick']; // opts.cores: paleta própria (figurantes)
  const OL = opts.contorno ?? 0.007;
  const TEO = !!C.toon;
  const NE = C.neide || null; // Dona Neide: corpo redondo, roupão, bobs, lenço, óculos na corrente
  const VA = C.vargas || null; // Coronel Vargas: farda, quepe, óculos escuros
  const PISC = listaPiscadas(opts.semente ?? [...(opts.estilo || 'x')].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) % 1000);

  // ---------- materiais ----------
  const gm = new THREE.DataTexture(new Uint8Array([125, 195, 255]), 3, 1, THREE.RedFormat);
  gm.minFilter = gm.magFilter = THREE.NearestFilter; gm.needsUpdate = true;
  const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: new THREE.Color(c), gradientMap: gm, ...o });
  const M = {
    pele: toon(C.pele), cabelo: toon(C.cabelo), moletom: toon(C.moletom), escuro: toon(C.moletomEsc),
    calca: toon(C.calca), tenis: toon(C.tenis), sola: toon(C.sola), branco: new THREE.MeshBasicMaterial({ color: '#dedad0' }),
    pupila: new THREE.MeshBasicMaterial({ color: C.pupila }), boca: new THREE.MeshBasicMaterial({ color: C.boca }),
    brilho: new THREE.MeshBasicMaterial({ color: '#d8d8d8' }), cordao: toon('#e9e6df'),
    bochecha: new THREE.MeshBasicMaterial({ color: C.bochecha, transparent: true, opacity: .35, depthWrite: false }),
    dentroCapuz: toon(C.moletomEsc, { side: THREE.BackSide })
  };
  if (VA) M.bochecha.opacity = .1;
  if (NE) { // estampa florida do roupão (canvas repetido)
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = C.moletom; g.fillRect(0, 0, 256, 256);
    let sd = 11; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
    const flor = (x, y, r, pet, cor, miolo, n = 5) => { for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2;
      g.fillStyle = cor; g.beginPath(); g.ellipse(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, r * pet, r * .42, a, 0, 7); g.fill(); }
      g.fillStyle = miolo; g.beginPath(); g.arc(x, y, r * .32, 0, 7); g.fill(); };
    const folha = (x, y, a) => { g.fillStyle = '#6fae6a'; g.beginPath(); g.ellipse(x, y, 9, 4, a, 0, 7); g.fill(); };
    const desenha = (x, y) => {
      if (NE.floral === 'margarida') { folha(x + 14, y + 10, .6); flor(x, y, 17, .62, '#ffffff', '#f5c531', 7); }
      else if (NE.floral === 'rosa') { folha(x - 16, y + 8, -.5); folha(x + 15, y + 9, .5);
        g.fillStyle = '#f27aa3'; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.strokeStyle = '#c24a78'; g.lineWidth = 2.5;
        g.beginPath(); for (let a = 0; a < 12; a += .3) { const rr = 2 + a * 1.05; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.stroke(); }
      else { flor(x, y, 10, .6, ['#8a4fc8', '#ff7fb3', '#ffffff'][Math.floor(rnd() * 3)], '#ffd84a', 5); }
    };
    const n = NE.floral === 'florzinha' ? 22 : 9;
    for (let i = 0; i < n; i++) { const x = rnd() * 256, y = rnd() * 256; for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) desenha(x + dx, y + dy); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(3, 2);
    M.moletom.map = tx; M.moletom.color.set('#ffffff');
  }
  const olCache = {};
  function matContorno(w) {
    if (olCache[w]) return olCache[w];
    const m = new THREE.MeshBasicMaterial({ color: C.contorno, side: THREE.BackSide });
    m.onBeforeCompile = s => {
      s.uniforms.ow = { value: w };
      s.vertexShader = 'uniform float ow;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * ow;');
    };
    m.customProgramCacheKey = () => 'ol';
    return (olCache[w] = m);
  }

  // malha com contorno (casco invertido) e sombra
  function malha(geo, mat, pai, { ol = OL, sombra = true } = {}) {
    const m = new THREE.Mesh(geo, mat); m.castShadow = sombra; m.receiveShadow = true; pai.add(m);
    if (ol) { const o = new THREE.Mesh(geo, matContorno(ol)); o.castShadow = false; m.add(o); m.userData.ol = o; }
    return m;
  }
  const esf = (r, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h);
  const cil = (r1, r2) => new THREE.CylinderGeometry(r2, r1, 1, 20, 1, true); // base r1 em y=-.5, topo r2

  const UP = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  // coloca um cilindro unitário entre dois pontos
  function osso(m, a, b) {
    tmp.subVectors(b, a); const L = tmp.length();
    m.position.copy(a).addScaledVector(tmp, .5);
    m.quaternion.setFromUnitVectors(UP, tmp.normalize());
    m.scale.set(1, L, 1);
  }
  // IK de 2 ossos com vetor de direção do cotovelo/joelho
  function ik(S, T, a, b, pole) {
    const d = tmp2.subVectors(T, S); let L = d.length(); const dir = d.clone().normalize();
    L = Math.min(L, (a + b) * .999); L = Math.max(L, Math.abs(a - b) + 1e-3);
    const al = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - al * al));
    const perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    const E = S.clone().addScaledVector(dir, al).addScaledVector(perp, h);
    const W = S.clone().addScaledVector(dir, L);
    return [E, W];
  }

  // ---------- montagem ----------
  const grupo = new THREE.Group();          // pés no chão (0,0,0), frente = +z
  const corpo = new THREE.Group(); grupo.add(corpo);          // balanço lateral / tremedeira
  const tronco = new THREE.Group(); tronco.position.y = .58; corpo.add(tronco); // pivô no quadril (curvar)

  // pernas
  const pernas = [-1, 1].map(s => {
    const coxa = malha(cil(.062, .066), M.calca, corpo), canela = malha(cil(.054, .06), M.calca, corpo);
    const joelho = malha(esf(.06), M.calca, corpo, { ol: 0 });
    const pe = new THREE.Group(); corpo.add(pe);
    const ten = malha(esf(.07, 24, 14), M.tenis, pe); ten.scale.set(.85, .62, 1.45); ten.position.set(0, .045, .045);
    const sola = malha(new THREE.CylinderGeometry(.07, .07, .022, 24), M.sola, pe, { ol: .005 }); sola.scale.set(.9, 1, 1.55); sola.position.set(0, .013, .045);
    for (let i = 0; i < 3; i++) { const c = malha(new THREE.BoxGeometry(.05, .006, .008), M.sola, pe, { ol: 0, sombra: false }); c.position.set(0, .082 - i * .006, .02 + i * .022); c.rotation.x = -.5; }
    return { s, coxa, canela, joelho, pe };
  });

  // tronco (moletom) — torno com perfil arredondado
  const perfil = (VA ? VA.perfil : NE ? [[0, -.08], [.17, -.08], [.19, -.02], [.198, .1], [.19, .25], [.172, .38], [.14, .46], [.075, .5], [0, .505]]
    : [[0, -.08], [.148, -.08], [.158, -.05], [.156, .1], [.152, .28], [.15, .4], [.128, .475], [.07, .5], [0, .505]]).map(p => new THREE.Vector2(p[0], p[1]));
  const torsoGeo = new THREE.LatheGeometry(perfil, 40); torsoGeo.computeVertexNormals();
  const torso = malha(torsoGeo, M.moletom, tronco); torso.scale.z = NE ? .8 : .72;
  const barra = malha(new THREE.TorusGeometry(.152, .022, 10, 40), M.escuro, tronco, { ol: .005 }); barra.rotation.x = Math.PI / 2; barra.scale.y = .72; barra.position.y = -.06;
  // bolso canguru
  const bs = new THREE.Shape(); bs.moveTo(-.105, 0); bs.lineTo(-.075, .1); bs.lineTo(.075, .1); bs.lineTo(.105, 0); bs.closePath();
  const bolsoGeo = new THREE.ExtrudeGeometry(bs, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 });
  const bolso = malha(bolsoGeo, M.moletom, tronco, { ol: .004 }); bolso.position.set(0, .015, .098); bolso.rotation.x = -.06;
  const bolsoFundo = malha(new THREE.PlaneGeometry(.15, .012), M.escuro, tronco, { ol: 0 }); bolsoFundo.position.set(0, .105, .118);
  if (NE) { bolso.visible = bolsoFundo.visible = false; barra.position.y = .1; barra.scale.set(1.32, 1.06, 1.0); }
  if (VA) { bolso.visible = bolsoFundo.visible = false; }
  if (C.simbolo) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d');
    g.fillStyle = C.camiseta; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#47c8ff'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath();
    for (let x = 40; x <= 216; x += 4) { const y = 140 + Math.sin((x - 40) / 176 * Math.PI * 3) * 32 * (1 - Math.abs(x - 128) / 110); x === 40 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const cam = malha(new THREE.PlaneGeometry(.12, .3), new THREE.MeshToonMaterial({ map: tx, gradientMap: gm }), tronco, { ol: 0 });
    cam.position.set(0, .3, .11); cam.rotation.x = -.04;
    for (const sd of [-1, 1]) { const z = malha(new THREE.BoxGeometry(.012, .34, .012), M.escuro, tronco, { ol: .003 }); z.position.set(sd * .066, .3, .112); }
  }
  // pescoço
  const pescoco = malha(new THREE.CylinderGeometry(.045, .05, .12, 16), M.pele, tronco, { ol: .004 }); pescoco.position.set(0, .5, 0);
  // gola / capuz abaixado
  const gola = malha(new THREE.TorusGeometry(.085, .03, 12, 32), M.moletom, tronco, { ol: .005 }); gola.rotation.x = Math.PI / 2 - .25; gola.position.set(0, .49, -.005); gola.scale.set(1.1, 1, 1);
  // cordões
  const cordoes = (TEO ? [] : [-1, 1]).map(s => {
    const c = malha(new THREE.CylinderGeometry(.0045, .0045, .13, 8), M.cordao, tronco, { ol: .003 }); c.position.set(s * .032, .41, .107); c.rotation.x = .08;
    const p = malha(new THREE.CylinderGeometry(.007, .007, .02, 8), M.cordao, c, { ol: .003 }); p.position.y = -.075; return c;
  });

  // ombros (pivô fixo no tronco)
  const ombroLocal = s => new THREE.Vector3(s * .152, .45, 0);

  // cabeça
  const HR = .19;
  const cabecaPiv = new THREE.Group(); cabecaPiv.position.set(0, .55, 0); tronco.add(cabecaPiv);
  const cabeca = new THREE.Group(); cabeca.position.set(0, .17, .01); cabecaPiv.add(cabeca);
  malha(esf(HR, 40, 28), M.pele, cabeca, { ol: .008 });
  if (!TEO || VA) for (const s of [-1, 1]) { const o = malha(esf(.045, 16, 12), M.pele, cabeca, { ol: .005 }); o.scale.set(.6, 1, .8); o.position.set(s * HR * .98, -.005, -.01); }
  const naris = malha(esf(TEO ? .014 : .022, 16, 12), M.pele, cabeca, { ol: .004 }); naris.position.set(0, -.035, HR * .99); naris.scale.set(1, .85, .8);
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CircleGeometry(.032, 20), M.bochecha); b.position.set(s * .105, -.055, Math.sqrt(HR * HR - .105 * .105 - .055 * .055) + .003); b.lookAt(b.position.clone().multiplyScalar(2)); cabeca.add(b); }
  const poderM = new THREE.MeshBasicMaterial({ color: C.poder || '#47c8ff' });
  let topZig = null;
  if (C.oculos) { const om = toon('#2a2a30');
    for (const sd of [-1, 1]) { const ar = malha(new THREE.TorusGeometry(.042, .005, 8, 28), om, cabeca, { ol: .002 }); ar.position.set(sd * .058, .012, HR * .97); ar.rotation.y = sd * .32; }
    const ponte = malha(new THREE.CylinderGeometry(.004, .004, .03, 6), om, cabeca, { ol: 0 }); ponte.rotation.z = Math.PI / 2; ponte.position.set(0, .02, HR * 1.01); }
  const cabeloTeo = toon(C.cabelo); let cabFundo = null; const fiosMov = [];
  // fios de cabelo: centenas de tubos viram 1 malha (+1 contorno) por personagem; o balanço de cada fio
  // (rotação em x em volta da origem de cab, igual a m.rotation.set(a,0,0)) é feito no vertex shader.
  const fiosJ = []; const fiosU = { value: 0 };
  const fioGeo = (g, fs, k, ol) => { fiosJ.push([g, fs, k, ol]); };
  const balançoGLSL = 'float fa = (sin(uFT * 1.3 + fio.x * .15) * .01 + sin(uFT * 2.9 + fio.x) * .003) * fio.y; float fc = cos(fa), fsn = sin(fa);';
  const rotX = v => `${v} = vec3(${v}.x, ${v}.y * fc - ${v}.z * fsn, ${v}.y * fsn + ${v}.z * fc);`;
  const injeta = (sh, contorno) => { sh.uniforms.uFT = fiosU;
    let v = 'attribute vec2 fio;\nuniform float uFT;\n' + sh.vertexShader.replace('void main() {', 'void main() {\n' + balançoGLSL);
    v = v.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + rotX('objectNormal'));
    sh.vertexShader = contorno ? v.replace('vec3 transformed = position + normal * ow;', 'vec3 transformed = position + normal * ow;' + rotX('transformed'))
      : v.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + rotX('transformed')); };
  const comBalanço = (m, chave, base) => { m.onBeforeCompile = (sh, r) => { if (base) base(sh, r); injeta(sh, !!base); }; m.customProgramCacheKey = () => chave; return m; };
  function juntaFios(pai) {
    const porOl = {}; for (const f of fiosJ) (porOl[f[3]] = porOl[f[3]] || []).push(f);
    for (const ol in porOl) { const fs = porOl[ol]; let n = 0, ni = 0; for (const [g] of fs) { n += g.attributes.position.count; ni += g.index.count; }
      const out = new THREE.BufferGeometry(), idx = new Uint32Array(ni), fio = new Float32Array(n * 2);
      for (const nome of ['position', 'normal', 'uv']) { const it = fs[0][0].attributes[nome].itemSize, arr = new Float32Array(n * it); let o = 0;
        for (const [g] of fs) { arr.set(g.attributes[nome].array, o); o += g.attributes[nome].array.length; } out.setAttribute(nome, new THREE.BufferAttribute(arr, it)); }
      let base = 0, oi = 0; for (const [g, f, k] of fs) { const ix = g.index.array; for (let i = 0; i < ix.length; i++) idx[oi++] = ix[i] + base;
        for (let i = 0; i < g.attributes.position.count; i++) { fio[(base + i) * 2] = f; fio[(base + i) * 2 + 1] = k; } base += g.attributes.position.count; g.dispose(); }
      out.setIndex(new THREE.BufferAttribute(idx, 1)); out.setAttribute('fio', new THREE.BufferAttribute(fio, 2)); out.computeBoundingSphere(); out.boundingSphere.radius += .02;
      const mat = comBalanço(cabeloTeo.clone(), 'fio'); mat.color = cabeloTeo.color;
      const m = new THREE.Mesh(out, mat); m.castShadow = true; m.receiveShadow = true; pai.add(m);
      m.customDepthMaterial = comBalanço(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), 'fioD');
      m.customDistanceMaterial = comBalanço(new THREE.MeshDistanceMaterial(), 'fioP');
      if (+ol) { const c = matContorno(+ol), cm = comBalanço(c.clone(), 'fioOl' + ol, c.onBeforeCompile);
        const o = new THREE.Mesh(out, cm); o.castShadow = false; m.add(o); m.userData.ol = o; } }
    fiosJ.length = 0; }
  if (TEO) {
    const cab = new THREE.Group(); cabeca.add(cab);
    const tipo = opts.cabelo || (C.cabeloTipo ? 'fios' : 'fios'); const estiloFio = C.cabeloTipo || 'liso';
    const corFundo = C.cabeloFundo || '#121216';
    const calota = (r, ang = .47, rx = -.22) => { const c = malha(new THREE.SphereGeometry(HR * r, 40, 20, 0, Math.PI * 2, 0, Math.PI * ang), cabeloTeo, cab, { ol: .007 }); c.rotation.x = rx; return c; };
    // mecha cônica presa na superfície da cabeça (ang = volta, elev = altura), apontando para (rx, rz)
    const ponta = (ang, elev, L, raio, rx, rz, r = 1.0, ach = .5) => {
      const g = new THREE.Group(); g.rotation.y = ang; cab.add(g);
      const k = new THREE.Group(); k.position.set(0, Math.sin(elev) * HR * r, Math.cos(elev) * HR * r); k.rotation.set(rx, 0, rz); g.add(k);
      const geo = new THREE.ConeGeometry(raio, L, 10, 1); geo.translate(0, L / 2, 0);
      const m = malha(geo, cabeloTeo, k, { ol: .004 }); m.scale.z = ach; return m;
    };
    if (tipo === 'fios') {
      // fios finos e curvos saindo do alto da cabeça, sem calota
      const pt = (th, el, r) => { const h = el < 0 ? 1 : Math.cos(el); const y = el < 0 ? el * .8 * r : Math.sin(el) * r; return new THREE.Vector3(Math.sin(th) * h * r, y, Math.cos(th) * h * r); }; // abaixo do meio cai reto
      let sd = 7; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
      const fio = (th, el0, el1, dth, raio, ergue, onda = 1) => {
        const ps = []; for (let i = 0; i <= 6; i++) { const u = i / 6;
          const e = el0 + (el1 - el0) * u, t = th + dth * u + Math.sin(u * 7 + th * 3) * .16 * onda;
          ps.push(pt(t, e, HR * (1.0 + .05 * Math.sin(u * Math.PI) + ergue * Math.sin(u * Math.PI)))); }
        const cur = new THREE.CatmullRomCurve3(ps);
        const g = new THREE.TubeGeometry(cur, 24, raio, 6, false);
        // afina na ponta
        const pos = g.attributes.position, c = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) { const seg = Math.floor(i / 7) / 24; cur.getPoint(seg, c); const k = 1 - seg * .85;
          pos.setXYZ(i, c.x + (pos.getX(i) - c.x) * k, c.y + (pos.getY(i) - c.y) * k, c.z + (pos.getZ(i) - c.z) * k); }
        fioGeo(g, rnd() * 6.28, el1 < .3 ? 1 : .4, .0015);
      };
      // fundo escuro raspado (degradê) por baixo dos fios: topo inteiro + laterais e nuca, rosto livre
      const fundoM = toon(corFundo); cabFundo = fundoM;
      // linha do cabelo: baixa na nuca, sobe em curva por cima da orelha, testa na frente
      const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      const limite = estiloFio === 'preso' ? (c => c > .55 ? .72 : -.62 + (c + 1) / 1.55 * 1.3) // preso: linha reta na diagonal, sem curva de orelha
        : (c => c > .5 ? .75 : -.38 + .5 * sm(-.7, .2, c) + .5 * sm(.3, .5, c));
      { const g = new THREE.SphereGeometry(HR * 1.006, 72, 48); const P = g.attributes.position, ix = g.index.array, ok = [], v = new THREE.Vector3();
        for (let i = 0; i < ix.length; i += 3) { v.set(0, 0, 0); for (let j = 0; j < 3; j++) v.add(new THREE.Vector3().fromBufferAttribute(P, ix[i + j])); v.normalize();
          if (!(VA && VA.cabelo === 'calvo' && v.y > .7 - .2 * Math.min(0, v.z) && v.z > -.75) && Math.asin(v.y) > limite(v.z / Math.hypot(v.x, v.z || 1e-6)) + (estiloFio === 'preso' ? .07 : 0)) ok.push(ix[i], ix[i + 1], ix[i + 2]); }
        g.setIndex(ok); malha(g, fundoM, cab, { ol: 0 }); }
      if (estiloFio === 'liso') {
      // base: fios descendo do topo até a linha do cabelo
      for (let i = 0; i < 380; i++) { const th = i / 380 * Math.PI * 2 + (i % 3) * .02; const c = Math.cos(th), frente = c > .55;
        if (frente) fio(th, 1.5 - (i % 3) * .15, .62 + rnd() * .08, (rnd() - .5) * .6, .011 + rnd() * .004, .04 + rnd() * .03);
        else fio(th, 1.5 - (i % 3) * .15, limite(c) - .3 - rnd() * .15, .08 + rnd() * .06, .011 + rnd() * .004, .015, .3); }
      for (let i = 0; i < 40; i++) { const th = rnd() * Math.PI * 2;
        fio(th, 1.35 + rnd() * .15, .7 + rnd() * .3, (rnd() - .5) * 1.2, .008 + rnd() * .004, .14 + rnd() * .12); }
      for (const [th, dth] of [[-.25, .5], [.1, -.4], [.35, .35]]) fio(th, 1.0, .5, dth, .01, .18);
      } else if (estiloFio === 'cachos') {
      // cachos finos em grande quantidade: fios curtos bem ondulados e com volume
      for (let i = 0; i < 520; i++) { const th = rnd() * Math.PI * 2, c = Math.cos(th), frente = c > .55;
        const e0 = .3 + rnd() * 1.25; const e1 = Math.max(frente ? .7 : limite(c) + .05, e0 - .35 - rnd() * .2);
        fio(th, e0, e1, (rnd() - .5) * .5, .008 + rnd() * .003, .16 + rnd() * .14, 2.6); }
      } else if (estiloFio === 'longo') {
      // longo e liso, até o ombro: atrás desce mais, nas laterais para antes do ombro, rosto livre
      for (let i = 0; i < 460; i++) { const th = i / 460 * Math.PI * 2 + (i % 3) * .02; const c = Math.cos(th), frente = c > .55;
        const fim = frente ? .16 + rnd() * .1 : (c < -.3 ? -1.55 : -1.0 + (c + .3) * .9) - rnd() * .1;
        fio(th, 1.5 - (i % 3) * .12, fim, frente ? Math.sign(Math.sin(th) || 1) * (.55 + rnd() * .25) : (rnd() - .5) * .08, .011 + rnd() * .004, frente ? .05 : .03, frente ? 1 : .25); }
      for (let i = 0; i < 24; i++) { const th = rnd() * Math.PI * 2; fio(th, 1.4, .8 + rnd() * .3, (rnd() - .5) * 1, .008, .1); }
      } else if (estiloFio === 'franja') {
      // curto (chanel) com franja reta: na frente os fios descem retos e param todos na mesma altura (testa); laterais até o queixo, nuca curta
      for (let i = 0; i < 460; i++) { const th = i / 460 * Math.PI * 2 + (i % 3) * .02; const c = Math.cos(th), frente = c > .55;
        const fim = frente ? .5 + rnd() * .03 : (c < -.3 ? -.5 : -.42 + (c + .3) * .2) - rnd() * .05;
        fio(th, 1.5 - (i % 3) * .12, fim, frente ? 0 : (rnd() - .5) * .06, .011 + rnd() * .004, frente ? .06 : .05, frente ? .15 : .25); }
      for (let i = 0; i < 24; i++) { const th = rnd() * Math.PI * 2; fio(th, 1.4, .9 + rnd() * .3, (rnd() - .5) * .6, .008, .08); }
      } else if (estiloFio === 'bobs') {
      // Neide: cabelo grisalho curtinho e ondulado rente à cabeça (os bobs ficam por cima, no alto)
      for (let i = 0; i < 340; i++) { const th = rnd() * Math.PI * 2, c = Math.cos(th);
        const e0 = .45 + rnd() * .75; const e1 = Math.max(c > .55 ? .8 : limite(c) + .04, e0 - .3 - rnd() * .15);
        fio(th, e0, e1, (rnd() - .5) * .4, .009 + rnd() * .003, .03 + rnd() * .04, 2.2); }
      } else if (estiloFio === 'preso') {
      // cabelo puxado para trás, preso num rabo de cavalo
      const nó = pt(Math.PI, .85, HR * 1.12);
      for (let i = 0; i < 420; i++) { const th = i / 420 * Math.PI * 2; const c = Math.cos(th);
        const e0 = limite(c) + .01; const p0 = pt(th, e0, HR * 1.0);
        const meio = pt(th * .5 + (th > Math.PI ? Math.PI * .5 : Math.PI * .5) * 0 + (th < Math.PI ? th : th), 1.2, HR * 1.04);
        const cur = new THREE.CatmullRomCurve3([p0, p0.clone().lerp(nó, .35).setLength(HR * 1.04), p0.clone().lerp(nó, .7).setLength(HR * 1.07), nó]); // puxado em diagonal até o rabo
        const g = new THREE.TubeGeometry(cur, 16, .009, 5, false); fioGeo(g, 0, 0, .0012); }
      const elastico = malha(new THREE.TorusGeometry(.022, .008, 8, 16), toon('#7a3b8f'), cab, { ol: .003 }); elastico.position.copy(nó); elastico.rotation.x = .9;
      for (let i = 0; i < 110; i++) { const a2 = rnd() * Math.PI * 2, rr = rnd() * .018; const o = new THREE.Vector3(Math.cos(a2) * rr, 0, Math.sin(a2) * rr);
        const L = .3 + rnd() * .08; const q = [nó.clone().add(o), nó.clone().add(o).add(new THREE.Vector3(o.x * 2, .01, -.07)), nó.clone().add(o).add(new THREE.Vector3(o.x * 1.6, -L * .55, -.1)), nó.clone().add(o).add(new THREE.Vector3(o.x * 1.5 + (rnd() - .5) * .03, -L, -.08))];
        fioGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 16, .008, 5, false), rnd() * 6.28, .8, .0012); }
      }
      juntaFios(cab);
    } else if (tipo === 'espetado') {
      // espetado para cima e para trás, estilo herói de anime
      calota(1.035);
      for (let i = 0; i < 7; i++) { const ang = -1.2 + i * .4; ponta(ang, 1.0 + (i % 2) * .15, .16 + (3 - Math.abs(i - 3)) * .02, .055, -.9 - (i % 2) * .3, -ang * .6, .98, .7); }
      for (let i = 0; i < 6; i++) { const ang = Math.PI - 1.0 + i * .4; ponta(ang, .7, .15, .055, -1.9, 0, .98, .7); }
      for (const sd of [-1, 1]) ponta(sd * .35, .95, .12, .045, 2.4, sd * .5, 1.04); // duas mechas caindo na testa
    } else if (tipo === 'topete') {
      // laterais curtas + topete alto penteado para cima e para trás
      calota(1.02, .5, -.15);
      const t = malha(new THREE.CapsuleGeometry(.075, .14, 6, 16), cabeloTeo, cab, { ol: .007 });
      t.position.set(0, HR * .95, HR * .35); t.rotation.x = -1.0; t.scale.set(1.5, 1, .9);
      const t2 = malha(esf(.07, 16, 12), cabeloTeo, cab, { ol: .006 }); t2.position.set(.02, HR * 1.2, HR * .62); t2.scale.set(1.5, .9, 1);
    } else if (tipo === 'lateral') {
      // lateral raspada + franja longa caindo sobre um olho
      calota(1.03, .45, -.2);
      for (let j = 0; j < 6; j++) ponta(.1 + j * .16, 1.0 - j * .05, .2 + j * .02, .055, 2.55 - j * .05, .7 + j * .05, 1.05, .5);
    } else if (tipo === 'cacheado') {
      // cachos fofos: vários bolinhos por cima da cabeça
      calota(1.03, .5);
      const sem = [];
      for (let i = 0; i < 26; i++) { const th = i * 2.399, el = .35 + (i / 26) * 1.15; if (Math.cos(th) > .4 && el < .9) continue; sem.push([th, el]); }
      for (const [th, el] of sem) { const b = malha(esf(.055, 14, 10), cabeloTeo, cab, { ol: .005 }); const rr = HR * 1.05; b.position.set(Math.sin(th) * Math.cos(el) * rr, Math.sin(el) * rr + .01, Math.cos(th) * Math.cos(el) * rr); }
    }
  }
  // cabelo: calota + franja + topete
  if (!TEO) {
  const calota = malha(new THREE.SphereGeometry(HR * 1.055, 40, 20, 0, Math.PI * 2, 0, Math.PI * .43), M.cabelo, cabeca, { ol: .007 });
  calota.rotation.x = -.38;
  const nuca = malha(new THREE.SphereGeometry(HR * 1.04, 32, 16, Math.PI * .1, Math.PI * .8, Math.PI * .3, Math.PI * .32), M.cabelo, cabeca, { ol: .006 }); nuca.rotation.y = Math.PI * .5 + Math.PI; nuca.rotation.y = Math.PI;
  for (let i = 0; i < 7; i++) {
    const a = -.95 + i * (1.9 / 6), y = .128 + Math.cos(i * 1.7) * .008;
    const f = malha(esf(.042, 16, 12), M.cabelo, cabeca, { ol: .005 });
    const x = Math.sin(a) * HR * .86, z = Math.cos(a) * HR * .86;
    f.position.set(x, y, z * .98); f.scale.set(1.15, .75, .7); f.lookAt(f.position.clone().multiplyScalar(2).setY(y));
  }
  const topete = malha(new THREE.TorusGeometry(.05, .016, 10, 20, Math.PI * 1.1), M.cabelo, cabeca, { ol: .005 });
  topete.position.set(-.01, HR * 1.05, .02); topete.rotation.set(0, Math.PI / 2, Math.PI * .1);
  }

  // ---------- Dona Neide: rosto, bobs, lenço, roupão, óculos na corrente ----------
  if (NE) {
    const pele = M.pele, tn = c => toon(c);
    // casca sobre a cabeça: mantém só os triângulos cujo centro (direção normalizada v) passa no filtro
    const casca = (r, filtro, mat, ol = .006) => { const g = new THREE.SphereGeometry(HR * r, 64, 40); const P = g.attributes.position, ix = g.index.array, ok = [], v = new THREE.Vector3(), a = new THREE.Vector3();
      for (let i = 0; i < ix.length; i += 3) { v.set(0, 0, 0); for (let j = 0; j < 3; j++) v.add(a.fromBufferAttribute(P, ix[i + j])); v.normalize(); if (filtro(v)) ok.push(ix[i], ix[i + 1], ix[i + 2]); }
      g.setIndex(ok); g.computeVertexNormals(); const m = malha(g, mat, cabeca, { ol }); return m; };
    const dirSup = (th, el) => new THREE.Vector3(Math.sin(th) * Math.cos(el), Math.sin(el), Math.cos(th) * Math.cos(el));
    // rosto: redondo (largo), pera (bochechas caídas + papada) ou oval (alto, maçãs altas)
    if (NE.rosto === 'redondo') { cabeca.scale.set(1.1, .96, 1.0);
      for (const s of [-1, 1]) { const b = malha(esf(.05, 20, 14), pele, cabeca, { ol: .0025 }); b.position.set(s * .1, -.055, .135); b.scale.set(1, .85, .7); } }
    else if (NE.rosto === 'pera') { cabeca.scale.set(1.0, 1.0, 1.0);
      for (const s of [-1, 1]) { const b = malha(esf(.07, 20, 14), pele, cabeca, { ol: .005 }); b.position.set(s * .112, -.095, .085); b.scale.set(.9, 1, .9); }
      const pap = malha(esf(.1, 24, 16), pele, cabeca, { ol: .006 }); pap.position.set(0, -.155, .045); pap.scale.set(1.15, .62, .95); }
    else { cabeca.scale.set(.96, 1.06, 1.0);
      for (const s of [-1, 1]) { const b = malha(esf(.036, 18, 12), pele, cabeca, { ol: .003 }); b.position.set(s * .098, -.03, .15); b.scale.set(1, .8, .6); } }
    naris.scale.set(1.25, 1.05, 1.0);
    // brincos de pérola
    for (const s of [-1, 1]) { const b = new THREE.Mesh(esf(.012, 12, 10), new THREE.MeshStandardMaterial({ color: '#fbf6ee', roughness: .25, metalness: .1 })); b.position.set(s * HR * .99, -.06, -.005); cabeca.add(b); }
    // bobs: rolinho de cabelo grisalho enrolado num bob colorido (as pontas coloridas aparecem dos dois lados)
    const bobM = NE.bobs.map(tn), cabM = cabeloTeo;
    const bob = (th, el, k, r = 1.0) => { const d = dirSup(th, el), e = new THREE.Vector3(Math.cos(th), 0, -Math.sin(th)); const g = new THREE.Group();
      g.position.copy(d).multiplyScalar(HR * r + .028); g.quaternion.setFromUnitVectors(UP, e); cabeca.add(g);
      malha(new THREE.CylinderGeometry(.029, .029, .092, 18), bobM[k % bobM.length], g, { ol: .003 });
      malha(new THREE.CylinderGeometry(.0325, .0325, .026, 18), cabM, g, { ol: .002 }); // mecha grisalha enrolada no meio
      for (const sd of [-1, 1]) { const tp = new THREE.Mesh(new THREE.CircleGeometry(.013, 12), new THREE.MeshBasicMaterial({ color: '#3a3a40' })); tp.position.y = sd * .0465; tp.rotation.x = -sd * Math.PI / 2; g.add(tp); }
      return g; };
    let kb = 0;
    // lenço (estampa de bolinhas opcional)
    let lencoM = tn(NE.corLenco);
    if (NE.bolinhas) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = NE.corLenco; g.fillRect(0, 0, 128, 128); g.fillStyle = NE.bolinhas;
      for (let y = 0; y < 128; y += 32) for (let x = 0; x < 128; x += 32) { g.beginPath(); g.arc(x + ((y / 32) % 2) * 16 + 8, y + 8, 5, 0, 7); g.fill(); }
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(6, 4); lencoM = new THREE.MeshToonMaterial({ map: tx, gradientMap: gm, side: THREE.DoubleSide }); }
    else lencoM.side = THREE.DoubleSide;
    const laco = (pos, esc, rotZ = 0) => { const g = new THREE.Group(); g.position.copy(pos); g.rotation.z = rotZ; cabeca.add(g);
      for (const s of [-1, 1]) { const o = malha(esf(.045, 18, 12), lencoM, g, { ol: .004 }); o.position.set(s * .045 * esc, .005, 0); o.scale.set(1.1 * esc, .7 * esc, .45 * esc); o.rotation.z = s * .35; }
      const n = malha(esf(.022, 14, 10), lencoM, g, { ol: .004 }); n.scale.setScalar(esc); return g; };
    if (NE.lenco === 'laco') {
      // cobre a nuca e o alto de trás; laço grande no alto da testa; os bobs da frente aparecem
      casca(1.2, v => v.y > -.45 && v.z < .02 + .16 * v.y, lencoM);
      for (let i = 0; i < 4; i++) bob(-.66 + i * .44, .78, kb++, 1.02);
      for (let i = 0; i < 3; i++) bob(-.44 + i * .44, 1.08, kb++, 1.04);
      laco(dirSup(0, 1.18).multiplyScalar(HR * 1.22), 1.25, 0);
    } else if (NE.lenco === 'queixo') {
      // lenço de vovó: cobre cabeça e orelhas, emoldura o rosto e amarra embaixo do queixo; a fileira da frente de bobs escapa na testa
      casca(1.2, v => v.y > -.62 && !(v.z > .3 && v.y < .66), lencoM);
      for (let i = 0; i < 5; i++) bob(-.72 + i * .36, .86, kb++, 1.12);
      for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * HR * .86, -HR * .55, HR * .1), new THREE.Vector3(s * HR * .62, -HR * 1.0, HR * .38), new THREE.Vector3(s * .02, -HR * 1.12, HR * .55)]);
        malha(new THREE.TubeGeometry(c, 12, .02, 8), lencoM, cabeca, { ol: .003 }); }
      const n = laco(new THREE.Vector3(0, -HR * 1.14, HR * .58), .9, 0);
      for (const s of [-1, 1]) { const p = malha(new THREE.ConeGeometry(.026, .09, 10), lencoM, n, { ol: .003 }); p.position.set(s * .025, -.05, 0); p.rotation.z = Math.PI + s * .3; p.scale.z = .4; }
    } else {
      // faixa fina na linha do cabelo com nó do lado; bobs neon cobrindo o alto todo
      const faixa = v => Math.abs(v.y - (.52 + .2 * v.z)) < .1;
      casca(1.16, faixa, lencoM, .004);
      laco(dirSup(1.35, .5).multiplyScalar(HR * 1.2), .9, -.6);
      for (const [el, n, r] of [[.9, 7, 1.0], [1.2, 5, 1.02], [1.45, 2, 1.03]]) for (let i = 0; i < n; i++) { const th = (i / n) * Math.PI * 2 + el; bob(th, el, kb++, r); }
    }
    // roupão: gola xale (V) com debrum, colo de pele, faixa amarrada na cintura, saia até o joelho
    const golaM = tn(NE.gola);
    for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * .02, .5, -.07), new THREE.Vector3(s * .09, .495, -.01), new THREE.Vector3(s * .105, .44, .1), new THREE.Vector3(s * .06, .33, .152), new THREE.Vector3(s * .012, .2, .163)]);
      const t = malha(new THREE.TubeGeometry(c, 24, .022, 8), golaM, tronco, { ol: .004 }); t.scale.set(1, 1, 1); }
    { const sh = new THREE.Shape(); sh.moveTo(-.085, .0); sh.lineTo(.085, .0); sh.lineTo(.0, -.17); sh.closePath();
      const colo = malha(new THREE.ShapeGeometry(sh), pele, tronco, { ol: 0 }); colo.position.set(0, .485, .118); colo.rotation.x = -.42; }
    for (const s of [-1, 1]) { const p = malha(new THREE.CapsuleGeometry(.013, .1, 4, 8), M.escuro, tronco, { ol: .003 }); p.position.set(.06 + s * .022, .03, .168); p.rotation.z = s * .18; }
    { const n = malha(esf(.022, 12, 10), M.escuro, tronco, { ol: .003 }); n.position.set(.06, .1, .168); n.scale.set(1.2, .9, .7); }
    { const sp = [[.226, -.34], [.214, -.23], [.2, -.1], [.19, .02]].map(p => new THREE.Vector2(p[0], p[1]));
      const saia = malha(new THREE.LatheGeometry(sp, 40), M.moletom, tronco, { ol: .006 }); saia.scale.z = .8; saia.material = M.moletom;
      const barraS = malha(new THREE.TorusGeometry(.226, .012, 8, 40), golaM, tronco, { ol: .003 }); barraS.rotation.x = Math.PI / 2; barraS.scale.y = .8; barraS.position.y = -.34; }
    // óculos de leitura pendurados no peito, presos numa correntinha dourada que passa por trás do pescoço
    { const oM = tn(NE.oculos), lente = new THREE.MeshStandardMaterial({ color: '#dff0ff', transparent: true, opacity: .35, roughness: .05 });
      const oc = new THREE.Group(); oc.position.set(0, .335, .172); oc.rotation.x = -.25; tronco.add(oc);
      for (const s of [-1, 1]) { const ar = malha(new THREE.TorusGeometry(.027, .0045, 8, 24), oM, oc, { ol: .0015 }); ar.position.x = s * .033; ar.scale.y = .8;
        const l = new THREE.Mesh(new THREE.CircleGeometry(.025, 20), lente); l.position.x = s * .033; l.scale.y = .8; oc.add(l); }
      const ponte = malha(new THREE.TorusGeometry(.009, .003, 6, 10, Math.PI), oM, oc, { ol: 0 }); ponte.position.y = .006;
      // correntinha: sai da ponta de cada haste, sobe pelo colo (por cima da pele, por dentro do V da gola) e some por baixo da gola atrás do pescoço
      const ouro = toon('#e2b446');
      for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * .06, .338, .18), new THREE.Vector3(s * .054, .4, .17), new THREE.Vector3(s * .046, .46, .142), new THREE.Vector3(s * .05, .5, .075), new THREE.Vector3(s * .056, .52, -.02), new THREE.Vector3(0, .53, -.062)]);
        malha(new THREE.TubeGeometry(c, 40, .0034, 6), ouro, tronco, { ol: .0012 }); } }
  }

  // ---------- Coronel Vargas: rosto quadrado, bigode, farda, óculos escuros, quepe ----------
  let vaOc = null, vaQp = null;
  if (VA) {
    const pele = M.pele, tn = c => toon(c), pf = VA.perfil, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const raio = y => { for (let i = 0; i < pf.length - 1; i++) { const [r0, y0] = pf[i], [r1, y1] = pf[i + 1]; if (y >= y0 && y <= y1) return y1 > y0 ? r0 + (r1 - r0) * (y - y0) / (y1 - y0) : r1; } return 0; };
    const fz = (x, y) => Math.sqrt(Math.max(0, raio(y) ** 2 - x * x)) * .72; // frente do tronco (seção elíptica, escala z .72)
    // peça colada na frente do tronco: grade projetada na superfície, só os triângulos dentro do contorno
    const naSup = (x0, x1, y0, y1, dentro, mat, off = .003) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0, Math.ceil((x1 - x0) * 700), Math.ceil((y1 - y0) * 700)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
      const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, fz(P.getX(i), P.getY(i)) + off);
      const ix = g.index.array, ok = []; for (let i = 0; i < ix.length; i += 3) { let cx = 0, cy = 0; for (let j = 0; j < 3; j++) { cx += P.getX(ix[i + j]) / 3; cy += P.getY(ix[i + j]) / 3; } if (dentro(cx, cy)) ok.push(ix[i], ix[i + 1], ix[i + 2]); }
      g.setIndex(ok); g.computeVertexNormals(); return malha(g, mat, tronco, { ol: 0, sombra: false }); };
    const linhaSup = (pts, mat, off = .005, r = .0022) => malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => V3(x, y, fz(x, y) + off))), 24, r, 5), mat, tronco, { ol: 0, sombra: false });
    const naFrente = (m, x, y, off) => { m.position.set(x, y, fz(x, y) + off); const r = raio(y); m.rotation.y = Math.atan2(x / (r * r), Math.max(1e-3, fz(x, y)) / ((.72 * r) ** 2)); return m; };
    const contM = new THREE.MeshBasicMaterial({ color: C.contorno }), metal = tn(VA.botao);
    // rosto
    cabeca.scale.set(...VA.cab);
    naris.scale.set(1.2, 1.0, 1.05);
    const pedaco = (r, p, sc, ol = .005) => { const m = malha(esf(r, 22, 16), pele, cabeca, { ol }); m.position.set(...p); m.scale.set(...sc); return m; };
    if (VA.rosto === 'quadrado') { for (const s of [-1, 1]) pedaco(.075, [s * .1, -.1, .03], [1, .95, 1]); pedaco(.07, [0, -.148, .06], [1.55, .62, .95]); }
    else if (VA.rosto === 'comprido') { cabeca.scale.set(VA.cab[0] * .95, VA.cab[1], VA.cab[2]); // magro: sem volume na mandíbula, só o rosto comprido e estreito
      // cabeça angular (não redonda): esfera de poucas faces, com a largura da metade de baixo seguindo um contorno reto até um queixo quadrado
      const forma = opts.formaCabeca || VA.cabeca;
      if (forma) { const crânio = cabeca.children[0], W = ({ hexagono: y => y > .02 ? HR : HR - (.02 - y) * (HR - .07) / .21,
          triangulo: y => y > .07 ? HR : HR - (.07 - y) * (HR - .05) / .26,
          retangulo: y => y > -.1 ? HR * .93 : HR * .93 - (-.1 - y) * (HR * .93 - .1) / .09 })[forma];
        const g = new THREE.SphereGeometry(HR, 14, 12), P = g.attributes.position;
        for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (y < 0) { const r = Math.sqrt(Math.max(1e-6, HR * HR - y * y)), k = Math.min(1, W(y) / r); x *= k; z *= Math.min(1, .55 + .45 * k + .2); }
          if (y < -.17) y = -.17 - (y + .17) * .15; P.setXYZ(i, x, y, z); }
        g.computeVertexNormals(); crânio.geometry = g; crânio.userData.ol.geometry = g; crânio.material = toon(C.pele, { flatShading: true }); M.bochecha.visible = false; } }
    else if (VA.rosto === 'jovem') { pedaco(.06, [0, -.15, .06], [1.4, .55, .9], .004); }
    else { for (const s of [-1, 1]) pedaco(.08, [s * .105, -.105, .045], [.95, 1, .9]); pedaco(.078, [0, -.152, .055], [1.65, .62, .98]); }
    // cabelo: repartido (um pouco de volume no alto, risca do lado) ou calvo (só laterais e nuca; a pele do alto fica à mostra)
    if (VA.cabelo === 'repartido') { const c = malha(new THREE.SphereGeometry(HR * 1.03, 40, 20, 0, Math.PI * 2, 0, Math.PI * .36), cabeloTeo, cabeca, { ol: .006 }); c.rotation.x = -.2; }
    // bigode
    if (VA.bigode) { const bm = tn(VA.corBigode), fino = VA.bigode === 'fino'; const pts = [];
      for (let i = 0; i <= 8; i++) { const u = i / 4 - 1, x = u * (fino ? .04 : .05), y = (fino ? -.063 : -.058) - Math.abs(u) * (fino ? .004 : .012); pts.push(V3(x, y, Math.sqrt(HR * HR - x * x - y * y) + (fino ? .002 : .006))); }
      const b = malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, fino ? .0042 : .0095, 8), bm, cabeca, { ol: fino ? .002 : .003 }); if (!fino) b.scale.set(1, 1, 1); }
    // farda: ombreiras, bolsos com lapela, botões, cinto
    for (const s of [-1, 1]) { const e = malha(new THREE.BoxGeometry(.1, .014, .055), M.moletom, tronco, { ol: .003 }); e.position.set(s * .108, .498, 0); e.rotation.z = -s * .2;
      const b = malha(esf(.008, 10, 8), metal, e, { ol: .002 }); b.position.set(-s * .035, .008, 0); }
    for (const s of [-1, 1]) { const x = s * .078, y = VA.farda === 'campanha' ? .31 : .32;
      naSup(x - .036, x + .036, y - .045, y + .03, () => true, M.escuro, .003);
      linhaSup([[x - .036, y + .03], [x - .036, y - .045], [x + .036, y - .045], [x + .036, y + .03]], contM, .004, .0018);
      naSup(x - .04, x + .04, y + .008, y + .036, (cx, cy) => cy > y + .008 + Math.abs(cx - x) * .3, M.moletom, .007);
      linhaSup([[x - .04, y + .036], [x - .04, y + .02], [x, y + .008], [x + .04, y + .02], [x + .04, y + .036]], contM, .008, .0018);
      naFrente(malha(esf(.0065, 10, 8), metal, tronco, { ol: .0015 }), x, y + .016, .011); }
    const botX = VA.farda === 'fechada' ? 0 : VA.farda === 'campanha' ? 0 : 0;
    const ys = VA.farda === 'fechada' ? [.44, .36, .28, .2, .12] : VA.farda === 'gravata' ? [.2, .12] : [.38, .28, .18, .1];
    for (const y of ys) naFrente(malha(esf(.0085, 10, 8), metal, tronco, { ol: .002 }), botX + (VA.farda === 'gravata' ? .012 : 0), y, .004);
    if (VA.farda !== 'gravata') linhaSup([[0, VA.farda === 'fechada' ? .47 : .4], [0, -.04]], contM, .003, .0016); // abotoamento
    // cinto + fivela
    { const yb = -.01, r = raio(yb); barra.material = tn(VA.cinto); barra.position.y = yb; barra.scale.set((r + .006) / .152, .72 * (r + .006) / .152, 1.15);
      const f = naFrente(malha(new THREE.BoxGeometry(.04, .03, .008), metal, tronco, { ol: .002 }), 0, yb, .022); }
    if (VA.farda === 'gravata') {
      // paletó aberto em V: camisa clara, gravata, lapelas
      const yv = .25, V = (cx, cy) => Math.abs(cx) < (cy - yv) * .42;
      naSup(-.11, .11, yv, .51, V, tn(VA.camisa), .002);
      naSup(-.03, .03, .26, .47, (cx, cy) => Math.abs(cx) < .009 + (.46 - cy) * .045 && cy > .27 + Math.abs(cx) * .9, tn(VA.gravata), .005);
      naFrente(malha(esf(.014, 12, 10), tn(VA.gravata), tronco, { ol: .002 }), 0, .465, -.002).scale.set(1.2, .9, .7);
      for (const s of [-1, 1]) { const lap = (cx, cy) => { const a = s * cx; const borda = (cy - yv) * .42; return a > borda && a < borda + .045 && cy > yv + .02 && cy < .5; };
        naSup(-.16, .16, yv, .51, lap, M.escuro, .005);
        linhaSup([[s * .0, yv], [s * .1 * .42 * 2.4, .5]], contM, .006, .0019); linhaSup([[s * .02, yv + .04], [s * .095, .37], [s * .115, .47]], contM, .006, .0019); }
      if (VA.fita) for (let i = 0; i < 3; i++) naSup(.06 + i * .016, .075 + i * .016, .37, .38, () => true, tn(['#6e2a2a', '#2f4a6e', '#b8a45a'][i]), .005);
      naSup(-.1, -.055, .372, .384, () => true, tn('#1a1a1a'), .005);
    } else if (VA.farda === 'fechada') {
      // túnica de gola alta fechada, com distintivos na gola
      const g = malha(new THREE.CylinderGeometry(.062, .07, .05, 28, 1, true), toon(C.moletom, { side: THREE.DoubleSide }), tronco, { ol: .004 }); g.position.set(0, .515, .005); g.scale.z = 1.08;
      for (const s of [-1, 1]) { const d = malha(new THREE.BoxGeometry(.022, .016, .004), metal, tronco, { ol: .0015 }); d.position.set(s * .04, .515, .056); d.rotation.y = s * .6; }
      naSup(-.11, -.06, .372, .386, () => true, tn('#121212'), .005);
    } else {
      // camisa de campanha aberta no pescoço, camiseta escura por baixo, gola virada
      naSup(-.07, .07, .36, .51, (cx, cy) => Math.abs(cx) < (cy - .38) * .5, tn(VA.regata), .002);
      for (const s of [-1, 1]) { naSup(-.15, .15, .38, .51, (cx, cy) => { const a = s * cx, b = (cy - .38) * .5; return a > b && a < b + .05 && cy > .41; }, M.escuro, .006);
        linhaSup([[s * .0, .38], [s * .065, .51]], contM, .007, .0019); linhaSup([[s * .025, .415], [s * .09, .5]], contM, .007, .0019); }
      naSup(-.11, -.06, .362, .374, () => true, tn('#121212'), .005);
    }
    // óculos escuros (no rosto); P.oculosEsc = 0 tira
    vaOc = new THREE.Group(); cabeca.add(vaOc);
    if (VA.oculos) {
    const arm = tn(VA.armacao), lenteM = tn(VA.lente), brilhoM = new THREE.MeshBasicMaterial({ color: '#8a96a6', transparent: true, opacity: .55 });
    const sh = new THREE.Shape();
    if (VA.oculos === 'aviador') { sh.moveTo(-.036, .02); sh.bezierCurveTo(-.01, .028, .02, .028, .038, .02); sh.bezierCurveTo(.042, -.005, .03, -.03, .008, -.032); sh.bezierCurveTo(-.02, -.032, -.04, -.01, -.036, .02); }
    else { sh.moveTo(-.04, .019); sh.lineTo(.04, .019); sh.quadraticCurveTo(.043, -.02, .036, -.021); sh.lineTo(-.036, -.021); sh.quadraticCurveTo(-.043, -.02, -.04, .019); }
    const lg = new THREE.ExtrudeGeometry(sh, { depth: .004, bevelEnabled: false, curveSegments: 10 });
    for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * .066, .014, .207); g.rotation.y = s * .3; vaOc.add(g);
      const l = malha(lg, lenteM, g, { ol: .0028 }); l.scale.set(1.45, VA.oculos === 'reto' ? 2.0 : 1.65, 1); if (s < 0) l.rotation.y = Math.PI, l.position.z = .004; // espelhada: a ponta mais funda fica para fora
      const b = new THREE.Mesh(new THREE.PlaneGeometry(.022, .006), brilhoM); b.position.set(-s * .01, .01, .0045); b.rotation.z = .5 * s; g.add(b); }
    malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.03, .03, .207), V3(0, .034, .214), V3(.03, .03, .207)]), 10, .0026, 6), arm, vaOc, { ol: .0012 });
    for (const s of [-1, 1]) malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * .118, .03, .19), V3(s * .175, .028, .12), V3(s * .196, .022, .03), V3(s * .19, .0, -.02)]), 16, .003, 6), arm, vaOc, { ol: .0012 });
    }
    // quepe; P.quepe = 0 tira
    vaQp = new THREE.Group(); vaQp.position.set(0, .118, -.012); vaQp.rotation.x = .1; cabeca.add(vaQp);
    const qM = tn(VA.quepe), fM = tn(VA.faixa), pala = tn('#121214');
    if (VA.boina) { // boina caída para o lado direito, com debrum de couro e distintivo do lado esquerdo
      vaQp.position.set(0, .112, -.018); vaQp.rotation.set(.16, 0, -.2);
      const deb = malha(new THREE.TorusGeometry(.165, .012, 8, 40), tn('#1a1a14'), vaQp, { ol: .002 }); deb.rotation.x = Math.PI / 2; deb.scale.set(1, 1.12, 1);
      const cp = malha(esf(.2, 32, 16), tn(VA.boina), vaQp, { ol: .005 }); cp.scale.set(1.0, .32, 1.05); cp.position.set(.045, .035, -.005);
      const ds = malha(new THREE.CylinderGeometry(.022, .022, .006, 16), metal, vaQp, { ol: .0015 }); ds.rotation.set(Math.PI / 2 - .3, 0, .5); ds.position.set(-.1, .04, .14);
    } else {
    const faixa = malha(new THREE.CylinderGeometry(.17, .164, .05, 40), fM, vaQp, { ol: .004 }); faixa.position.y = .03; faixa.scale.z = 1.1;
    const copa = malha(new THREE.CylinderGeometry(.212, .174, .07, 40), qM, vaQp, { ol: .005 }); copa.position.set(0, .088, .012); copa.rotation.x = -.14; copa.scale.z = 1.13;
    const vis = malha(new THREE.CylinderGeometry(.17, .17, .01, 32, 1, false, -Math.PI / 2, Math.PI), pala, vaQp, { ol: .003 }); vis.position.set(0, .008, .05); vis.scale.z = .78; vis.rotation.x = .3;
    const cord = malha(new THREE.TorusGeometry(.168, .0045, 6, 40, Math.PI * .9), pala, vaQp, { ol: 0 }); cord.rotation.set(Math.PI / 2, 0, Math.PI * .05); cord.position.y = .012; cord.scale.y = 1.1;
    const emb = malha(new THREE.CylinderGeometry(.018, .018, .006, 16), metal, vaQp, { ol: .0015 }); emb.rotation.x = Math.PI / 2 - .05; emb.position.set(0, .07, .19);
    }
  }

  // olhos
  const olhos = [-1, 1].map(s => {
    const n = new THREE.Vector3(s * .068, .012, 0); n.z = Math.sqrt(HR * HR - n.x * n.x - n.y * n.y);
    const piv = new THREE.Group(); piv.position.copy(n).multiplyScalar(.93); piv.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n.clone().normalize()); cabeca.add(piv);
    const olho = new THREE.Group(); piv.add(olho);
    const branco = malha(esf(1, 28, 20), M.branco, olho, { ol: .006 / .05 }); branco.scale.set(.05, .062, .03);
    branco.userData.ol.material = matContorno(.12);
    const pup = new THREE.Group(); olho.add(pup);
    const pp = new THREE.Mesh(esf(.021, 18, 12), M.pupila); pp.scale.z = .22; pp.position.z = -.0015; pup.add(pp);
    const anel = new THREE.Mesh(new THREE.RingGeometry(.012, .017, 24), poderM); anel.position.z = .0035; anel.visible = !!C.anel; pup.add(anel);
    const br = new THREE.Mesh(esf(.0055, 10, 8), M.brilho); br.position.set(.008, .009, .0045); pup.add(br);
    const sob = new THREE.Group(); piv.add(sob);
    const so = malha(new THREE.CapsuleGeometry(NE ? .0115 : VA ? .0105 : .008, NE ? .06 : VA ? .056 : .05, 4, 10), NE ? toon(NE.sob || '#6c6a74') : VA ? toon(VA.sob) : M.cabelo, sob, { ol: .003 }); so.rotation.z = Math.PI / 2;
    sob.position.set(0, .085, .03);
    return { s, olho, pup, sob, branco, anel };
  });
  // boca (tubo refeito a cada quadro) + boca aberta
  let bocaM = null;
  const bocaAb = malha(esf(1, 20, 14), M.boca, cabeca, { ol: 0 });
  const bocaLinha = new THREE.MeshBasicMaterial({ color: NE ? NE.batom : C.contorno });
  if (NE) M.boca.color.set('#7a1f30');
  function boca(curv, ab) {
    if (bocaM) { cabeca.remove(bocaM); bocaM.geometry.dispose(); }
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 6 - 1, x = u * .042, y = -.085 - curv * .022 * (1 - u * u) + curv * .006;
      pts.push(new THREE.Vector3(x, y, Math.sqrt(HR * HR - x * x - y * y) + .002));
    }
    bocaM = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .0055, 6, false), bocaLinha);
    bocaM.visible = ab < .12; cabeca.add(bocaM);
    const y = -.09, z = Math.sqrt(HR * HR - y * y);
    bocaAb.visible = ab >= .12; bocaAb.position.set(0, y, z - .006); bocaAb.scale.set(.022 + ab * .008, .008 + ab * .03, .012);
  }

  // capuz (vai para a cabeça)
  const capuzPiv = new THREE.Group(); capuzPiv.position.set(0, -.13, -.1); cabeca.add(capuzPiv);
  const capuz = new THREE.Group(); capuz.position.set(0, .14, .085); capuzPiv.add(capuz);
  const abertura = 1.9;
  const capGeo = new THREE.SphereGeometry(HR * 1.2, 40, 28, Math.PI / 2 + abertura / 2, Math.PI * 2 - abertura, 0, Math.PI * .78);
  const capFora = malha(capGeo, M.moletom, capuz, { ol: .008 }); capFora.scale.set(1.02, 1.05, 1.08);
  const capDentro = new THREE.Mesh(capGeo, M.dentroCapuz); capDentro.scale.set(1.0, 1.03, 1.06); capuz.add(capDentro);
  const borda = malha(new THREE.TorusGeometry(HR * 1.08, .018, 10, 40, Math.PI * 1.35), M.moletom, capuz, { ol: .005 });
  borda.rotation.z = -Math.PI * .175; borda.position.set(0, .01, .58 * HR * 1.22); borda.scale.set(.92, 1.13, 1);

  // braços + mãos
  const bracos = [-1, 1].map(s => {
    const sup = malha(cil(.05, .055), M.moletom, tronco), ant = malha(cil(.042, .05), M.moletom, tronco);
    const ombro = malha(esf(.056), M.moletom, tronco, { ol: 0 }); ombro.position.copy(ombroLocal(s));
    const cot = malha(esf(.05), M.moletom, tronco, { ol: 0 });
    const punho = malha(cil(.044, .046), M.escuro, tronco, { ol: .005 });
    const mao = new THREE.Group(); tronco.add(mao);
    const palma = malha(esf(1, 20, 14), M.pele, mao, { ol: .005 / .045 }); palma.scale.set(.042, .046, .024); palma.position.y = -.03;
    palma.userData.ol.material = matContorno(.12);
    const dedos = [];
    for (let i = 0; i < 4; i++) {
      const d = new THREE.Group(); d.position.set((i - 1.5) * .019, -.064, 0); mao.add(d);
      // 3 falanges, cada uma com articulação própria (dobra em gancho)
      const Ls = [.021, .015, .012].map(l => l * (1 - Math.abs(i - 1.3) * .08)); let pai = d; d.userData.segs = [];
      Ls.forEach((L, k) => { const j = k === 0 ? d : new THREE.Group(); if (k) { j.position.y = -Ls[k - 1]; pai.add(j); d.userData.segs.push(j); }
        const f = malha(new THREE.CapsuleGeometry(.0075 - k * .0006, L, 4, 8), M.pele, j, { ol: .0035 }); f.position.y = -L / 2; pai = j; });
      dedos.push(d);
    }
    const pol = new THREE.Group(); pol.position.set(-.036, -.03, .008); mao.add(pol);
    const pm = malha(new THREE.CapsuleGeometry(.0085, .014, 4, 8), M.pele, pol, { ol: .0035 }); pm.position.y = -.009;
    const pol2 = new THREE.Group(); pol2.position.y = -.017; pol.add(pol2); pol.userData.segs = [pol2];
    const pm2 = malha(new THREE.CapsuleGeometry(.0078, .011, 4, 8), M.pele, pol2, { ol: .0035 }); pm2.position.y = -.007;
    return { s, sup, ant, cot, punho, mao, dedos, pol };
  });

  // vapor e gota
  const fumT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();
  const fumacas = [...Array(7)].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fumT, transparent: true, depthWrite: false, opacity: 0 })); grupo.add(s); return s; });
  const gotaM = new THREE.MeshStandardMaterial({ color: '#cfe6ff', roughness: .05, metalness: 0, transparent: true, opacity: .85, emissive: '#3a5578', emissiveIntensity: .6 });
  const gota = new THREE.Mesh(esf(.012, 12, 10), gotaM); gota.scale.y = 1.6; grupo.add(gota);
  const respingos = [...Array(6)].map(() => { const m = new THREE.Mesh(esf(.005, 8, 6), gotaM); grupo.add(m); return m; });

  grupo.traverse(o => { if (o.isMesh && o.material && o.material.isMeshToonMaterial) o.receiveShadow = true; });

  // ---------- alvos das mãos (no espaço do tronco) ----------
  const cabW = new THREE.Vector3();
  function alvo(nome, s, Hc) {
    if (nome && nome.isVector3) return tronco.worldToLocal(nome.clone()); // alvo em coordenadas do MUNDO
    switch (nome) {
      case 'rest': return new THREE.Vector3(s * (VA ? VA.rest : .205), .05, .02);
      case 'palma': return new THREE.Vector3(s * .19, .2, .3);
      case 'nuca': return new THREE.Vector3(Hc.x + s * .11, Hc.y - .07, Hc.z - .15);
      case 'topo': return new THREE.Vector3(Hc.x + s * .13, Hc.y + .16, Hc.z - .03);
      case 'boch': return new THREE.Vector3(Hc.x + s * .175, Hc.y - .04, Hc.z + .1);
      case 'frente': return new THREE.Vector3(s * .1, .55, .44);
      case 'tempora': return new THREE.Vector3(Hc.x + s * .17, Hc.y + .03, Hc.z + .06);
      case 'bolso': return new THREE.Vector3(s * .055, .06, .1);
    }
  }
  function alvoT(keys, t, s, Hc) {
    if (t <= keys[0][0]) return alvo(keys[0][1], s, Hc);
    for (let i = 0; i < keys.length - 1; i++) {
      const [a, na] = keys[i], [b, nb] = keys[i + 1];
      if (t <= b) return alvo(na, s, Hc).lerp(alvo(nb, s, Hc), sm((t - a) / (b - a)));
    }
    return alvo(keys[keys.length - 1][1], s, Hc);
  }

  const m4 = new THREE.Matrix4();
  function anima(t) {
    fiosU.value = t;
    // balanço bem leve dos fios (mais nos longos), quase imperceptível
    for (const [m, th, fs, k] of fiosMov) { const a = (Math.sin(t * 1.3 + fs * .15) * .01 + Math.sin(t * 2.9 + fs) * .003) * k;
      m.rotation.set(a, 0, 0); }
    const P = atuacao(t, tk);
    // corpo
    corpo.position.x = P.bodyX * .0009;
    tronco.rotation.x = P.slouch * .13 + P.shrug * .03;
    tronco.rotation.z = -P.roll * .15;
    tronco.rotation.y = P.giro || 0; // opcional: girar só o tronco (sentado, virar para o lado sem girar o quadril)
    const br = 1 + P.breathe; torso.scale.set(br, 1 + P.breathe * .5, .72 * br);
    const sh = P.shrug * .035;
    // cabeça
    cabecaPiv.position.y = .55 + sh * .5 - P.slouch * .02 + P.breathe * .25; // a cabeça sobe junto com o peito
    cabecaPiv.rotation.set(P.faceY * .55 + P.slouch * .25 + P.nod * .22, P.faceX * .9, -P.roll * 1.3);
    // olhos e sobrancelhas
    // olhar: um único alvo/direção para os dois olhos (olhar paralelo, sem vesgo)
    let gx = P.pupX || 0, gy = P.pupY || 0;
    if (P.olhar) {
      grupo.updateWorldMatrix(true, true);
      const alvo = cabeca.worldToLocal(P.olhar.clone()).sub(new THREE.Vector3(0, .012, .17));
      const yaw = Math.atan2(alvo.x, Math.max(.02, alvo.z)), pit = Math.atan2(alvo.y, Math.hypot(alvo.x, Math.max(.02, alvo.z)));
      gx += yaw / .6; gy += -pit / .45;
    }
    gx = Math.max(-1, Math.min(1, gx)); gy = Math.max(-1, Math.min(1, gy));
    // piscar: automático e irregular; extra em P.piscar (lista de tempos); nunca quando P.semPiscar
    const fe = P.semPiscar ? 0 : Math.max(fechamento(t, PISC), P.piscar ? fechamento(t, P.piscar) : 0);
    const ab = Math.max(.08, P.eyeOpen * (1 - .93 * fe));
    for (const o of olhos) {
      o.olho.scale.set(1, ab, 1);
      // pupila presa na superfície do olho (elipsoide .05 x .062 x .03).
      // Com câmera: o deslocamento é a MESMA fração da largura/altura que cada olho tem NA TELA (máx. 45% do raio),
      // então os dois olhos andam igual em 2D (sem vesgo/divergente de qualquer ângulo).
      const ax = .05, ay = .062, az = .03; let px, py, pz;
      const camP = opts.camPos ? opts.camPos() : null;
      if (camP) {
        const piv = o.olho.parent; piv.updateWorldMatrix(true, false);
        const vd = piv.worldToLocal(camP.clone()).normalize();
        const up = piv.worldToLocal(cabeca.localToWorld(new THREE.Vector3(0, 1, 0))).sub(piv.worldToLocal(cabeca.localToWorld(new THREE.Vector3())));
        const rt = new THREE.Vector3().crossVectors(up, vd).normalize(), us = new THREE.Vector3().crossVectors(vd, rt).normalize();
        const hw = Math.hypot(ax * rt.x, ay * rt.y, az * rt.z), hh = Math.hypot(ax * us.x, ay * us.y, az * us.z);
        const orig = rt.clone().multiplyScalar(gx * .45 * hw).addScaledVector(us, -gy * .45 * hh);
        const A = (vd.x / ax) ** 2 + (vd.y / ay) ** 2 + (vd.z / az) ** 2, B = 2 * (orig.x * vd.x / ax / ax + orig.y * vd.y / ay / ay + orig.z * vd.z / az / az),
          Cq = (orig.x / ax) ** 2 + (orig.y / ay) ** 2 + (orig.z / az) ** 2 - 1, D = Math.max(0, B * B - 4 * A * Cq);
        const sR = (-B + Math.sqrt(D)) / (2 * A); const q = orig.addScaledVector(vd, sR); px = q.x; py = q.y; pz = q.z;
      } else {
        const ux = gx * .45, uy = -gy * .45; px = ux * ax; py = uy * ay; pz = az * Math.sqrt(Math.max(.05, 1 - ux * ux - uy * uy));
      }
      const nrm = new THREE.Vector3(px / (ax * ax), py / (ay * ay), pz / (az * az)).normalize();
      o.pup.position.set(px, py, pz).addScaledVector(nrm, .0012);
      o.pup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), nrm);
      o.pup.visible = ab > .2;
      const s = o.s;
      const sk = NE ? NE.sobK : 1; // Neide: sobrancelhas bem mais expressivas
      o.sob.position.y = .074 + (P.browUp * .02 - P.browDet * .008) * sk + (1 - ab) * -.01 + (NE ? .006 : 0);
      o.sob.rotation.z = (-s * P.browSad * .38 + s * P.browDet * .32) * (NE ? sk * .8 : 1) + (NE ? s * (P.browArco || 0) * .3 : 0);
      if (VA) { o.sob.position.y -= .005; o.sob.rotation.z += s * .1; } // Vargas: sobrancelha baixa e reta (olhar frio)
    }
    boca(P.mCurve, P.mOpen);
    if (TEO) {
      const pw = P.poder || 0;
      for (const o of olhos) { o.anel.material.opacity = 1; o.anel.scale.setScalar(.6 + .4 * pw); }
      poderM.color.set(C.poder).multiplyScalar(.35 + .65 * pw);
      cabeloTeo.color.set(C.cabelo).lerp(new THREE.Color(C.poder), Math.max(0, pw - .3) * .8);
      if (cabFundo) cabFundo.color.set(C.cabeloFundo || '#121216').lerp(new THREE.Color('#1d6f9e'), Math.max(0, pw - .3) * 1.1);
    }
    // capuz: 0 = caído nas costas, 1 = na cabeça
    const h = P.hood;
    capuzPiv.rotation.x = -(1 - h) * 2.05;
    capuz.scale.setScalar(.88 + .12 * h); capuz.visible = h > .03;
    gola.visible = !NE && !VA;
    if (VA) { vaOc.visible = (P.oculosEsc ?? 1) > .5; vaQp.visible = (P.quepe ?? 1) > .5; }

    // ombros e braços
    tronco.updateMatrixWorld(true); cabeca.updateMatrixWorld(true);
    cabeca.getWorldPosition(cabW); const Hc = tronco.worldToLocal(cabW.clone());
    let palmaMundo = null;
    for (const b of bracos) {
      const s = b.s, S = ombroLocal(s); S.y += sh;
      b.cot.visible = true;
      const T = alvoT(s > 0 ? P.armR : P.armL, t, s, Hc);
      const w = Math.min(1, Math.max(0, (T.y - .2) / .3));
      const pole = new THREE.Vector3(s * .35, -.3, -1).lerp(new THREE.Vector3(s, -.45, .1), w).normalize();
      const PO = s > 0 ? P.poloR : P.poloL; if (PO) pole.copy(PO).normalize(); // opcional: direção do cotovelo (espaço do tronco), ex. cotovelo colado ao corpo
      const [E, Wr] = ik(S, T, .23, .21, pole);
      osso(b.sup, S, E); osso(b.ant, E, Wr); b.cot.position.copy(E);
      const dir = Wr.clone().sub(E).normalize();
      const p0 = Wr.clone().addScaledVector(dir, -.035); osso(b.punho, p0, Wr.clone().addScaledVector(dir, .008));
      // mão: eixo y local = -dir (dedos seguem o antebraço); z = frente da palma
      const modo = s > 0 ? P.modeR : P.modeL;
      b.mao.visible = modo !== 'hidden';
      b.mao.position.copy(Wr);
      const PD = s > 0 ? P.palmaR : P.palmaL; // opcional: direção da palma (espaço do tronco), dedos para cima — ex. mão espalmada num vidro
      const EMP = modo === 'empurra' || !!PD; // palma para a frente, dedos para cima, gancho leve (agarrar com o poder)
      const Y = EMP ? new THREE.Vector3(0, -1, PD ? 0 : -.15).normalize() : dir.clone().negate();
      let Z = PD ? PD.clone().normalize() : EMP ? new THREE.Vector3(0, 0, 1) : modo === 'palma' ? new THREE.Vector3(0, 1, 0) : modo === 'grip' ? Hc.clone().sub(Wr).normalize() : modo === 'aperto' ? new THREE.Vector3(-s, .15, .05) : new THREE.Vector3(-s, 0, .25);
      Z.addScaledVector(Y, -Z.dot(Y)).normalize(); const X = new THREE.Vector3().crossVectors(Y, Z);
      m4.makeBasis(X, Y, Z); b.mao.quaternion.setFromRotationMatrix(m4);
      const curl = EMP ? .2 : modo === 'grip' ? 1.25 : modo === 'aperto' ? (P.apertoCurl ?? .95) : modo === 'palma' ? -.1 : .45;
      b.dedos.forEach((d, i) => { const cc = curl + i * .05; d.userData.segs.forEach((j, k) => j.rotation.x = -cc * (k ? 1.1 : 1.3)); d.rotation.x = -cc * .55; d.rotation.z = (i - 1.5) * (EMP ? .2 : modo === 'palma' ? .12 : .04); });
      b.pol.position.x = s * .036; b.pol.rotation.z = s * (EMP ? .9 : modo === 'aperto' ? .25 : .6); b.pol.rotation.x = -curl * .4; b.pol.userData.segs[0].rotation.x = -curl * .6;
      if (s > 0 && modo === 'palma') { palmaMundo = b.mao.localToWorld(new THREE.Vector3(0, -.03, .03)); }
    }
    // pernas
    corpo.updateMatrixWorld(true);
    for (const L of pernas) {
      const s = L.s, H = new THREE.Vector3(s * .075, .6 + P.breathe * .25, 0), A = new THREE.Vector3(s * .085, .09, .005 + P.slouch * .0);
      // andar (opcional): P.passo = fase em radianos, P.passoAmp = 0..1
      const pa = P.passoAmp || 0, ph = (P.passo || 0) + (s > 0 ? 0 : Math.PI);
      if (pa) { A.z += Math.sin(ph) * .13 * pa; A.y += Math.max(0, Math.cos(ph)) * .06 * pa; }
      // sentado no chão (opcional): P.senta = 0..1. Quem chama baixa o grupo ~.47 (em escala 1); os pés vão para a frente com os joelhos para cima
      const se = P.senta || 0;
      if (se) A.lerp(new THREE.Vector3(s * .13, .56, .4), se);
      // sentado em banco/cadeira (opcional): P.cadeira = 0..1 junto com P.senta: o pé desce até o assoalho na frente do banco, joelho dobrado
      const cd = P.cadeira || 0;
      if (se && cd) A.lerp(new THREE.Vector3(s * .12, .24, .3), cd);
      // agachar (opcional): P.agacha = 0..1. Quem chama baixa o grupo .22×agacha (em escala 1); o pé fica no chão e o joelho dobra para a frente
      const ag = P.agacha || 0;
      if (ag) { A.y += .22 * ag; A.z += .02 * ag; }
      const [K] = ik(H, A, .26, .26, new THREE.Vector3(s * .1, se * 1.2, 1).normalize());
      osso(L.coxa, H, K); osso(L.canela, K, A); L.joelho.position.copy(K);
      L.pe.position.set(s * .085 + (se ? (A.x - s * .085) : 0), (pa || se || ag) ? A.y - .09 : 0, (pa || se || ag) ? A.z - .005 : 0); L.pe.rotation.y = s * .12;
    }

    // vapor (sai da boca)
    grupo.updateMatrixWorld(true);
    const bocaW = cabeca.localToWorld(new THREE.Vector3(0, -.09, HR + .02)); const bocaG = grupo.worldToLocal(bocaW);
    fumacas.forEach((f, i) => {
      const u = P.vapor < 0 ? -1 : P.vapor * 1.6 - i * .09;
      if (u < 0 || u > 1) { f.material.opacity = 0; return; }
      f.position.copy(bocaG).add(new THREE.Vector3(.04 + Math.sin(i * 2.1) * .03 * u + .12 * u, -.01 + .1 * u + .02 * i * u, .1 + .3 * u));
      const sc = .03 + .12 * u; f.scale.set(sc, sc, 1); f.material.opacity = .22 * Math.sin(u * Math.PI);
    });
    // gota caindo na palma + respingo
    gota.visible = false; respingos.forEach(r => r.visible = false);
    if (palmaMundo) {
      const pg = grupo.worldToLocal(palmaMundo.clone());
      const cai = P.gotaCai ?? -1;
      if (cai >= 0 && cai < 1) { gota.visible = true; gota.position.copy(pg).add(new THREE.Vector3(0, (1 - cai) * .9, 0)); }
      if (P.gota >= 0) respingos.forEach((r, i) => {
        r.visible = true; const a = i / 6 * Math.PI * 2, u = P.gota;
        r.position.copy(pg).add(new THREE.Vector3(Math.cos(a) * .06 * u, Math.sin(u * Math.PI) * .045, Math.sin(a) * .06 * u));
        r.scale.setScalar(1 - u * .7);
      });
    }
  }
  // mãos para segurar objetos: maos.dir (s>0) / maos.esq (s<0) são os grupos das mãos
  return { grupo, anima, vargas: VA ? { oculos: vaOc, quepe: vaQp } : null, maos: { dir: bracos.find(b => b.s > 0).mao, esq: bracos.find(b => b.s < 0).mao } };
}
