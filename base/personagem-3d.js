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
    tenis: '#2a2a2e', sola: '#111114', contorno: '#0d0d10', pupila: '#1c1c1c', boca: '#4a2020', bochecha: '#e0a090', toon: true, cabeloTipo: 'preso', oculos: true }
};

export function criaPersonagem3D(atuacao, opts = {}) {
  const C = opts.cores ? { ...CORES[opts.estilo || 'stick'], ...opts.cores } : CORES[opts.estilo || 'stick']; // opts.cores: paleta própria (figurantes)
  const OL = opts.contorno ?? 0.007;
  const TEO = !!C.toon;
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
  const perfil = [[0, -.08], [.148, -.08], [.158, -.05], [.156, .1], [.152, .28], [.15, .4], [.128, .475], [.07, .5], [0, .505]].map(p => new THREE.Vector2(p[0], p[1]));
  const torsoGeo = new THREE.LatheGeometry(perfil, 40); torsoGeo.computeVertexNormals();
  const torso = malha(torsoGeo, M.moletom, tronco); torso.scale.z = .72;
  const barra = malha(new THREE.TorusGeometry(.152, .022, 10, 40), M.escuro, tronco, { ol: .005 }); barra.rotation.x = Math.PI / 2; barra.scale.y = .72; barra.position.y = -.06;
  // bolso canguru
  const bs = new THREE.Shape(); bs.moveTo(-.105, 0); bs.lineTo(-.075, .1); bs.lineTo(.075, .1); bs.lineTo(.105, 0); bs.closePath();
  const bolsoGeo = new THREE.ExtrudeGeometry(bs, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 });
  const bolso = malha(bolsoGeo, M.moletom, tronco, { ol: .004 }); bolso.position.set(0, .015, .098); bolso.rotation.x = -.06;
  const bolsoFundo = malha(new THREE.PlaneGeometry(.15, .012), M.escuro, tronco, { ol: 0 }); bolsoFundo.position.set(0, .105, .118);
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
  if (!TEO) for (const s of [-1, 1]) { const o = malha(esf(.045, 16, 12), M.pele, cabeca, { ol: .005 }); o.scale.set(.6, 1, .8); o.position.set(s * HR * .98, -.005, -.01); }
  const naris = malha(esf(TEO ? .014 : .022, 16, 12), M.pele, cabeca, { ol: .004 }); naris.position.set(0, -.035, HR * .99); naris.scale.set(1, .85, .8);
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CircleGeometry(.032, 20), M.bochecha); b.position.set(s * .105, -.055, Math.sqrt(HR * HR - .105 * .105 - .055 * .055) + .003); b.lookAt(b.position.clone().multiplyScalar(2)); cabeca.add(b); }
  const poderM = new THREE.MeshBasicMaterial({ color: C.poder || '#47c8ff' });
  let topZig = null;
  if (C.oculos) { const om = toon('#2a2a30');
    for (const sd of [-1, 1]) { const ar = malha(new THREE.TorusGeometry(.042, .005, 8, 28), om, cabeca, { ol: .002 }); ar.position.set(sd * .058, .012, HR * .97); ar.rotation.y = sd * .32; }
    const ponte = malha(new THREE.CylinderGeometry(.004, .004, .03, 6), om, cabeca, { ol: 0 }); ponte.rotation.z = Math.PI / 2; ponte.position.set(0, .02, HR * 1.01); }
  const cabeloTeo = toon(C.cabelo); let cabFundo = null; const fiosMov = [];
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
        const m = malha(g, cabeloTeo, cab, { ol: .0015 }); fiosMov.push([m, th, rnd() * 6.28, el1 < .3 ? 1 : .4]); return m;
      };
      // fundo escuro raspado (degradê) por baixo dos fios: topo inteiro + laterais e nuca, rosto livre
      const fundoM = toon(corFundo); cabFundo = fundoM;
      // linha do cabelo: baixa na nuca, sobe em curva por cima da orelha, testa na frente
      const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      const limite = estiloFio === 'preso' ? (c => c > .55 ? .72 : -.62 + (c + 1) / 1.55 * 1.3) // preso: linha reta na diagonal, sem curva de orelha
        : (c => c > .5 ? .75 : -.38 + .5 * sm(-.7, .2, c) + .5 * sm(.3, .5, c));
      { const g = new THREE.SphereGeometry(HR * 1.006, 72, 48); const P = g.attributes.position, ix = g.index.array, ok = [], v = new THREE.Vector3();
        for (let i = 0; i < ix.length; i += 3) { v.set(0, 0, 0); for (let j = 0; j < 3; j++) v.add(new THREE.Vector3().fromBufferAttribute(P, ix[i + j])); v.normalize();
          if (Math.asin(v.y) > limite(v.z / Math.hypot(v.x, v.z || 1e-6)) + (estiloFio === 'preso' ? .07 : 0)) ok.push(ix[i], ix[i + 1], ix[i + 2]); }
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
      } else if (estiloFio === 'preso') {
      // cabelo puxado para trás, preso num rabo de cavalo
      const nó = pt(Math.PI, .85, HR * 1.12);
      for (let i = 0; i < 420; i++) { const th = i / 420 * Math.PI * 2; const c = Math.cos(th);
        const e0 = limite(c) + .01; const p0 = pt(th, e0, HR * 1.0);
        const meio = pt(th * .5 + (th > Math.PI ? Math.PI * .5 : Math.PI * .5) * 0 + (th < Math.PI ? th : th), 1.2, HR * 1.04);
        const cur = new THREE.CatmullRomCurve3([p0, p0.clone().lerp(nó, .35).setLength(HR * 1.04), p0.clone().lerp(nó, .7).setLength(HR * 1.07), nó]); // puxado em diagonal até o rabo
        const g = new THREE.TubeGeometry(cur, 16, .009, 5, false); const m = malha(g, cabeloTeo, cab, { ol: .0012 }); }
      const elastico = malha(new THREE.TorusGeometry(.022, .008, 8, 16), toon('#7a3b8f'), cab, { ol: .003 }); elastico.position.copy(nó); elastico.rotation.x = .9;
      for (let i = 0; i < 110; i++) { const a2 = rnd() * Math.PI * 2, rr = rnd() * .018; const o = new THREE.Vector3(Math.cos(a2) * rr, 0, Math.sin(a2) * rr);
        const L = .3 + rnd() * .08; const q = [nó.clone().add(o), nó.clone().add(o).add(new THREE.Vector3(o.x * 2, .01, -.07)), nó.clone().add(o).add(new THREE.Vector3(o.x * 1.6, -L * .55, -.1)), nó.clone().add(o).add(new THREE.Vector3(o.x * 1.5 + (rnd() - .5) * .03, -L, -.08))];
        const m = malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 16, .008, 5, false), cabeloTeo, cab, { ol: .0012 }); fiosMov.push([m, Math.PI, rnd() * 6.28, .8]); }
      }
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
    const so = malha(new THREE.CapsuleGeometry(.008, .05, 4, 10), M.cabelo, sob, { ol: .003 }); so.rotation.z = Math.PI / 2;
    sob.position.set(0, .085, .03);
    return { s, olho, pup, sob, branco, anel };
  });
  // boca (tubo refeito a cada quadro) + boca aberta
  let bocaM = null;
  const bocaAb = malha(esf(1, 20, 14), M.boca, cabeca, { ol: 0 });
  const bocaLinha = new THREE.MeshBasicMaterial({ color: C.contorno });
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
      case 'rest': return new THREE.Vector3(s * .205, .05, .02);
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
    // balanço bem leve dos fios (mais nos longos), quase imperceptível
    for (const [m, th, fs, k] of fiosMov) { const a = (Math.sin(t * 1.3 + fs * .15) * .01 + Math.sin(t * 2.9 + fs) * .003) * k;
      m.rotation.set(a, 0, 0); }
    const P = atuacao(t, tk);
    // corpo
    corpo.position.x = P.bodyX * .0009;
    tronco.rotation.x = P.slouch * .13 + P.shrug * .03;
    tronco.rotation.z = -P.roll * .15;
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
      o.sob.position.y = .074 + P.browUp * .02 - P.browDet * .008 + (1 - ab) * -.01;
      o.sob.rotation.z = -s * P.browSad * .38 + s * P.browDet * .32;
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
    gola.visible = true;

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
      const [E, Wr] = ik(S, T, .23, .21, pole);
      osso(b.sup, S, E); osso(b.ant, E, Wr); b.cot.position.copy(E);
      const dir = Wr.clone().sub(E).normalize();
      const p0 = Wr.clone().addScaledVector(dir, -.035); osso(b.punho, p0, Wr.clone().addScaledVector(dir, .008));
      // mão: eixo y local = -dir (dedos seguem o antebraço); z = frente da palma
      const modo = s > 0 ? P.modeR : P.modeL;
      b.mao.visible = modo !== 'hidden';
      b.mao.position.copy(Wr);
      const EMP = modo === 'empurra'; // palma para a frente, dedos para cima, gancho leve (agarrar com o poder)
      const Y = EMP ? new THREE.Vector3(0, -1, -.15).normalize() : dir.clone().negate();
      let Z = EMP ? new THREE.Vector3(0, 0, 1) : modo === 'palma' ? new THREE.Vector3(0, 1, 0) : modo === 'grip' ? Hc.clone().sub(Wr).normalize() : new THREE.Vector3(-s, 0, .25);
      Z.addScaledVector(Y, -Z.dot(Y)).normalize(); const X = new THREE.Vector3().crossVectors(Y, Z);
      m4.makeBasis(X, Y, Z); b.mao.quaternion.setFromRotationMatrix(m4);
      const curl = EMP ? .2 : modo === 'grip' ? 1.25 : modo === 'palma' ? -.1 : .45;
      b.dedos.forEach((d, i) => { const cc = curl + i * .05; d.userData.segs.forEach((j, k) => j.rotation.x = -cc * (k ? 1.1 : 1.3)); d.rotation.x = -cc * .55; d.rotation.z = (i - 1.5) * (EMP ? .2 : modo === 'palma' ? .12 : .04); });
      b.pol.position.x = s * .036; b.pol.rotation.z = s * (EMP ? .9 : .6); b.pol.rotation.x = -curl * .4; b.pol.userData.segs[0].rotation.x = -curl * .6;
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
  return { grupo, anima, maos: { dir: bracos.find(b => b.s > 0).mao, esq: bracos.find(b => b.s < 0).mao } };
}
