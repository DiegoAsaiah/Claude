// Cenários 3D (PBR + texturas procedurais, sem links externos) e a maleta.
import * as THREE from 'three';
import * as TX from './textures.js';

const std = (o) => new THREE.MeshStandardMaterial(o);
function mesh(geo, mat, { x = 0, y = 0, z = 0, cast = true, receive = true, parent } = {}) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = receive;
  if (parent) parent.add(m); return m;
}
const box = (w, h, d, mat, o) => mesh(new THREE.BoxGeometry(w, h, d), mat, o);
function plane(w, h, mat, o = {}) { const m = mesh(new THREE.PlaneGeometry(w, h), mat, { cast: false, ...o }); return m; }
function floorPlane(w, d, mat, parent, y = 0) { const m = plane(w, d, mat, { y, parent }); m.rotation.x = -Math.PI / 2; return m; }
function glow(r, g, b) { return new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), fog: false }); }

// Cone de luz "volumétrico" simulado (aditivo, gradiente de alfa). Ápice na origem, aponta para -Y.
function lightCone(rBottom, height, color, opacity, rTop = 0.02) {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, height, 48, 1, true); geo.translate(0, -height / 2, 0);
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, alphaMap: TX.coneAlpha(), blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const m = new THREE.Mesh(geo, mat); m.renderOrder = 5; return m;
}
function spot(color, intensity, pos, target, { angle = 0.5, penumbra = 0.6, distance = 20, decay = 1.6, shadow = true, map = 2048 } = {}) {
  const s = new THREE.SpotLight(color, intensity, distance, angle, penumbra, decay);
  s.position.set(...pos); s.target.position.set(...target);
  if (shadow) { s.castShadow = true; s.shadow.mapSize.set(map, map); s.shadow.bias = -0.0004; s.shadow.normalBias = 0.02; s.shadow.camera.near = 0.5; s.shadow.camera.far = distance; }
  return s;
}
function dust(count, box3, seed, color = 0xbfd8ff, size = 0.025, opacity = 0.6) {
  const r = TX.mulberry32(seed), pos = new Float32Array(count * 3), base = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    base[i * 3] = box3.min.x + r() * (box3.max.x - box3.min.x);
    base[i * 3 + 1] = box3.min.y + r() * (box3.max.y - box3.min.y);
    base[i * 3 + 2] = box3.min.z + r() * (box3.max.z - box3.min.z);
  }
  pos.set(base);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, map: TX.spriteTexture('dot'), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  p.userData.update = (t) => {
    for (let i = 0; i < count; i++) {
      const ph = i * 1.37;
      pos[i * 3] = base[i * 3] + Math.sin(t * 0.3 + ph) * 0.15;
      pos[i * 3 + 1] = box3.min.y + ((base[i * 3 + 1] - box3.min.y + t * 0.05 * (0.5 + (i % 5) * 0.2)) % (box3.max.y - box3.min.y));
      pos[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.25 + ph) * 0.15;
    }
    geo.attributes.position.needsUpdate = true;
  };
  p.frustumCulled = false;
  return p;
}
function wrap(v, len) { return ((v % len) + len) % len; }

// ============================================================ MALETA
export function createBriefcase() {
  const W = 0.5, D = 0.36, Hh = 0.055;
  const root = new THREE.Group(); root.name = 'Briefcase';
  const body = new THREE.Group(); root.add(body);
  const leather = std({ map: TX.leatherTexture(), roughness: 0.5, metalness: 0.05 });
  const metal = std({ color: 0xcfd3da, metalness: 1, roughness: 0.22 });
  box(W, Hh, D, leather, { y: Hh / 2, parent: body });
  const lining = plane(W - 0.03, D - 0.03, std({ color: 0x4a0a10, roughness: 0.95 }), { y: Hh + 0.002, parent: body }); lining.rotation.x = -Math.PI / 2;
  // botão vermelho
  const btn = new THREE.Group(); btn.position.set(0, Hh + 0.003, 0.03); body.add(btn);
  mesh(new THREE.CylinderGeometry(0.062, 0.066, 0.016, 32), metal, { y: 0.008, parent: btn });
  const capMat = std({ color: 0xff1020, emissive: 0xff0010, emissiveIntensity: 2, roughness: 0.25 });
  const cap = mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.026, 32), capMat, { y: 0.026, parent: btn });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.058, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.02, metalness: 0.3 }));
  dome.position.y = 0.016; btn.add(dome);
  // alça e fechos (borda frontal +Z)
  const handle = new THREE.TorusGeometry(0.06, 0.012, 10, 20, Math.PI); handle.rotateX(Math.PI / 2);
  mesh(handle, std({ color: 0x0d0a08, roughness: 0.4 }), { y: Hh, z: D / 2, parent: body });
  for (const x of [-0.17, 0.17]) box(0.04, 0.03, 0.012, metal, { x, y: Hh, z: D / 2 + 0.004, parent: body });
  // tampa articulada na borda traseira (-Z)
  const lid = new THREE.Group(); lid.position.set(0, Hh, -D / 2); body.add(lid);
  box(W, Hh, D, leather, { y: Hh / 2, z: D / 2, parent: lid });
  const led = box(0.05, 0.006, 0.012, glow(4, 0.1, 0.1), { y: Hh + 0.003, z: D * 0.8, parent: lid, cast: false });
  // visor dinâmico (CanvasTexture)
  const dc = document.createElement('canvas'); dc.width = 320; dc.height = 120;
  const dctx = dc.getContext('2d'), dtex = new THREE.CanvasTexture(dc); dtex.colorSpace = THREE.SRGBColorSpace;
  const displayMat = new THREE.MeshBasicMaterial({ map: dtex, color: new THREE.Color(2.2, 2.2, 2.2), polygonOffset: true, polygonOffsetFactor: -2 });
  const display = plane(0.21, 0.08, displayMat, { y: -0.003, z: D * 0.7, parent: lid, receive: false }); display.rotation.x = Math.PI / 2;
  // placa gravada
  const lc = document.createElement('canvas'); lc.width = 512; lc.height = 160; const lg = lc.getContext('2d');
  const grd = lg.createLinearGradient(0, 0, 512, 160); grd.addColorStop(0, '#b8913e'); grd.addColorStop(0.5, '#f0d68a'); grd.addColorStop(1, '#9c7a2e');
  lg.fillStyle = grd; lg.fillRect(0, 0, 512, 160); lg.strokeStyle = '#5e4718'; lg.lineWidth = 6; lg.strokeRect(8, 8, 496, 144);
  lg.fillStyle = '#3a2a0a'; lg.textAlign = 'center';
  lg.font = 'bold 40px DejaVu Serif, serif'; lg.fillText('APERTE: 10 MILHÕES.', 256, 56);
  lg.font = 'bold 25px DejaVu Serif, serif'; lg.fillText('ALGUÉM QUE VOCÊ NÃO CONHECE', 256, 96); lg.fillText('RECEBE A OUTRA.', 256, 128);
  const ltex = new THREE.CanvasTexture(lc); ltex.colorSpace = THREE.SRGBColorSpace;
  const label = plane(0.3, 0.094, std({ map: ltex, metalness: 0.8, roughness: 0.3, polygonOffset: true, polygonOffsetFactor: -2 }), { y: -0.003, z: D * 0.33, parent: lid });
  label.rotation.x = Math.PI / 2;

  let lastText = null, lastOn = null;
  const api = {
    lid, body, W, D, Hh,
    grip: new THREE.Vector3(0, Hh, D / 2 + 0.06),
    setOpen(a) { lid.rotation.x = -1.9 * a; },
    press(k) { btn.position.y = Hh + 0.003 - 0.012 * k; },
    setDisplay(text, on = true) {
      if (text === lastText && on === lastOn) return; lastText = text; lastOn = on;
      dctx.fillStyle = '#080000'; dctx.fillRect(0, 0, 320, 120);
      const fs = Math.min(92, Math.floor(300 / Math.max(1, text.length) / 0.6));
      dctx.font = `bold ${fs}px DejaVu Sans Mono, monospace`; dctx.textAlign = 'center'; dctx.textBaseline = 'middle';
      dctx.fillStyle = 'rgba(255,30,30,0.12)'; dctx.fillText('8'.repeat(text.length), 160, 64);
      if (on) { dctx.shadowColor = '#ff2020'; dctx.shadowBlur = 18; dctx.fillStyle = '#ff3030'; dctx.fillText(text, 160, 64); dctx.shadowBlur = 0; }
      dtex.needsUpdate = true;
    },
    setGlow(v) { capMat.emissiveIntensity = 0.6 + v * 5; displayMat.color.setScalar(0.6 + v * 2.2); },
    setLed(v) { led.material.color.setRGB(0.2 + 4 * v, 0.05 + 0.1 * v, 0.05 + 0.1 * v); },
    buttonWorld(out = new THREE.Vector3()) { return cap.getWorldPosition(out); },
    displayWorld(out = new THREE.Vector3()) { return display.getWorldPosition(out); },
  };
  api.setDisplay(''); api.setOpen(0); api.setGlow(0.6); api.setLed(0);
  root.userData.api = api;
  return root;
}

// Transformações de transporte (caixa em relação à mão / tronco)
export const CARRY = {
  // pendurada na mão: normal da tampa -> lado, alça -> cima
  hand(caseObj) {
    const api = caseObj.userData.api;
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0));
    caseObj.quaternion.setFromRotationMatrix(m);
    const g = api.grip.clone().applyMatrix4(m);
    caseObj.position.set(0, -0.11, 0).sub(g);
  },
  // segurada à frente com as duas mãos, de pé (tampa para fora)
  front(caseObj) {
    const api = caseObj.userData.api;
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
    caseObj.quaternion.setFromRotationMatrix(m);
    caseObj.position.set(0, 0.3, 0.5 - api.Hh);
  },
  // deitada como bandeja à frente (para abrir); dobradiça voltada para quem segura
  tray(caseObj) {
    caseObj.quaternion.identity();
    caseObj.position.set(0, 0.1, 0.52);
  },
};


// ============================================================ PROPS
// Papel/cartão com frente e verso (textura de canvas em cada face)
function paperTex(lines, { w = 512, h = 680, bg = '#f1ece0', head = null, headCol = '#b3121a' } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const r = TX.mulberry32(lines.length * 7 + w);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,70,40,${r() * 0.05})`; g.fillRect(r() * w, r() * h, 2, 2); }
  let y = 70; g.textAlign = 'center';
  if (head) { g.fillStyle = headCol; g.fillRect(30, 30, w - 60, 90); g.fillStyle = '#fff'; g.font = '900 46px DejaVu Sans, sans-serif'; g.fillText(head, w / 2, 92); y = 175; }
  for (const [txt, size, col] of lines) { g.fillStyle = col || '#1a1410'; g.font = `bold ${size}px DejaVu Serif, serif`; g.fillText(txt, w / 2, y); y += size * 1.45; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function createCard() {
  const g = new THREE.Group(); g.name = 'Card';
  const front = paperTex([['A REGRA', 54], ['', 20], ['Aperte e receba', 36], ['10 milhões.', 44, '#8a1010'], ['', 16], ['Alguém que você', 34], ['não conhece', 34], ['recebe a outra.', 34], ['', 30], ['vire →', 30, '#7a6a50']]);
  const back = paperTex([['VERSO', 46, '#7a6a50'], ['', 20], ['O CONTRATO', 50], ['SÓ ACABA', 50], ['QUANDO', 50], ['A MALETA', 56, '#8a1010'], ['MUDA DE', 56, '#8a1010'], ['DONO.', 56, '#8a1010']]);
  const W = 0.16, H = 0.212;
  const a = new THREE.Mesh(new THREE.PlaneGeometry(W, H), std({ map: front, roughness: 0.9 }));
  const b = new THREE.Mesh(new THREE.PlaneGeometry(W, H), std({ map: back, roughness: 0.9 })); b.rotation.y = Math.PI;
  for (const m of [a, b]) { m.castShadow = true; m.receiveShadow = true; g.add(m); }
  return g; // plano em XY, frente para +Z
}

// ============================================================ APARTAMENTO PEQUENO (cena 2)
function buildApartment() {
  const g = new THREE.Group(); g.name = 'Apartment';
  floorPlane(7, 7, std({ map: TX.woodTexture([92, 64, 40], 131), roughness: 0.6 }), g);
  const wall = std({ map: TX.plasterTexture('#5c5a4e'), roughness: 0.95 });
  const back = plane(7, 3.8, wall, { y: 1.9, z: -2.2, parent: g }); back.receiveShadow = true;
  for (const sx of [-1, 1]) { const p = plane(7, 3.8, wall, { x: sx * 3.5, y: 1.9, parent: g }); p.rotation.y = -sx * Math.PI / 2; p.receiveShadow = true; }
  // manchas de umidade
  const stain = new THREE.MeshBasicMaterial({ map: TX.coneAlpha(), color: 0x2a2416, transparent: true, opacity: 0.35, depthWrite: false });
  for (const [x, y, s] of [[-1.8, 2.5, 1.4], [2.1, 2.7, 1.0], [0.9, 0.4, 0.8]]) plane(s, s, stain, { x, y, z: -2.19, parent: g, receive: false });
  // janela noturna
  const win = plane(1.2, 1.0, new THREE.MeshBasicMaterial({ map: TX.windowsTexture(), color: new THREE.Color(0.5, 0.55, 0.8) }), { x: 1.8, y: 1.8, z: -2.18, parent: g, receive: false });
  const frame = std({ color: 0x2a2018, roughness: 0.7 });
  box(1.3, 0.06, 0.06, frame, { x: 1.8, y: 2.33, z: -2.15, parent: g }); box(1.3, 0.06, 0.06, frame, { x: 1.8, y: 1.27, z: -2.15, parent: g });
  box(0.06, 1.1, 0.06, frame, { x: 1.17, y: 1.8, z: -2.15, parent: g }); box(0.06, 1.1, 0.06, frame, { x: 2.43, y: 1.8, z: -2.15, parent: g }); box(0.04, 1.0, 0.04, frame, { x: 1.8, y: 1.8, z: -2.15, parent: g });
  // mesa de madeira (tampo em y=0.78, centro z=0.55)
  const wood = std({ map: TX.woodTexture([110, 76, 46], 132), roughness: 0.55 });
  box(1.4, 0.05, 0.75, wood, { y: 0.755, z: 0.55, parent: g });
  for (const [x, z] of [[-0.62, 0.25], [0.62, 0.25], [-0.62, 0.85], [0.62, 0.85]]) box(0.05, 0.73, 0.05, wood, { x, y: 0.365, z, parent: g });
  // aviso de despejo + celular
  const notice = plane(0.21, 0.28, std({ map: paperTex([['Sr. Inquilino,', 34], ['', 10], ['Aluguel atrasado:', 32], ['4 meses.', 40, '#8a1010'], ['', 14], ['Desocupar o imóvel', 30], ['em 48 HORAS.', 40, '#8a1010']], { head: 'AVISO DE DESPEJO' }), roughness: 0.9 }), { x: -0.52, y: 0.782, z: 0.72, parent: g });
  notice.rotation.set(-Math.PI / 2, 0, 0.18);
  const phone = new THREE.Group(); phone.position.set(0.55, 0.785, 0.75); phone.rotation.y = -0.25; g.add(phone);
  box(0.075, 0.009, 0.15, std({ color: 0x0c0c0e, roughness: 0.3, metalness: 0.5 }), { parent: phone });
  const pc = document.createElement('canvas'); pc.width = 256; pc.height = 512; const pg = pc.getContext('2d');
  const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace;
  const screenMat = new THREE.MeshBasicMaterial({ map: ptex, color: new THREE.Color(1.6, 1.6, 1.6) });
  const screen = plane(0.068, 0.14, screenMat, { y: 0.0047, parent: phone, receive: false }); screen.rotation.x = -Math.PI / 2;
  let lastP = -1;
  const setPhone = (on) => {
    if (on === lastP) return; lastP = on;
    pg.fillStyle = '#000'; pg.fillRect(0, 0, 256, 512);
    if (on) {
      pg.fillStyle = '#0d1a12'; pg.fillRect(0, 0, 256, 512);
      pg.fillStyle = '#1fd16a'; pg.beginPath(); pg.arc(128, 150, 46, 0, 7); pg.fill();
      pg.fillStyle = '#fff'; pg.font = 'bold 56px DejaVu Sans'; pg.textAlign = 'center'; pg.fillText('$', 128, 170);
      pg.font = 'bold 26px DejaVu Sans'; pg.fillText('PIX RECEBIDO', 128, 250);
      pg.fillStyle = '#3cff8a'; pg.font = 'bold 34px DejaVu Sans'; pg.fillText('+R$', 128, 310); pg.fillText('10.000.000', 128, 352);
    }
    ptex.needsUpdate = true;
  };
  setPhone(0);
  const phoneLight = new THREE.PointLight(0x40ff90, 0, 1.4, 2); phoneLight.position.set(0.55, 0.95, 0.75); g.add(phoneLight);
  // cadeira
  box(0.42, 0.04, 0.42, wood, { x: -1.6, y: 0.45, z: -1.2, parent: g });
  box(0.42, 0.5, 0.04, wood, { x: -1.6, y: 0.72, z: -1.4, parent: g });
  // lâmpada pendurada
  mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 6), std({ color: 0x111111 }), { y: 3.55, z: 1.4, parent: g, cast: false });
  mesh(new THREE.SphereGeometry(0.06, 16, 12), glow(4, 3.2, 1.8), { y: 3.28, z: 1.4, parent: g, cast: false });
  const bulb = new THREE.PointLight(0xffc27a, 16, 10, 1.5); bulb.position.set(0, 3.2, 1.4); bulb.castShadow = true; bulb.shadow.mapSize.set(1024, 1024); bulb.shadow.bias = -0.002; g.add(bulb);
  const moonFill = new THREE.HemisphereLight(0x4a5a90, 0x140e08, 0.35); g.add(moonFill);
  g.userData = { fog: new THREE.FogExp2(0x0a0908, 0.03), background: new THREE.Color(0x000000), envIntensity: 0.2,
    tableTop: new THREE.Vector3(0, 0.78, 0.5), phone, setPhone(on) { setPhone(on); phoneLight.intensity = on ? 2.5 : 0; }, update() {} };
  return g;
}

// ============================================================ RUA / BECO COM O CARRO (cena 4b)
function buildCar() {
  const car = new THREE.Group(); car.name = 'Car';
  const paint = std({ color: 0x1a1d22, metalness: 0.3, roughness: 0.35, envMapIntensity: 0.15 });
  const black = std({ color: 0x080808, roughness: 0.6 });
  const glass = std({ color: 0x0a0f16, metalness: 0.2, roughness: 0.1, transparent: true, opacity: 0.55, envMapIntensity: 0.15 });
  box(1.8, 0.55, 4.2, paint, { y: 0.55, parent: car });           // carroceria (frente para +Z)
  box(1.6, 0.5, 2.0, glass, { y: 1.07, z: -0.25, parent: car });   // cabine de vidro
  box(1.62, 0.05, 2.02, paint, { y: 1.34, z: -0.25, parent: car });
  // banco do motorista VAZIO e volante visíveis pelo vidro
  box(0.5, 0.5, 0.12, std({ color: 0x3a2a20, roughness: 0.7 }), { x: -0.4, y: 1.0, z: -0.55, parent: car });
  const wheel = mesh(new THREE.TorusGeometry(0.15, 0.025, 8, 20), black, { x: -0.4, y: 1.05, z: 0.35, parent: car }); wheel.rotation.x = -0.5;
  const wheels = [];
  for (const [x, z] of [[-0.85, 1.35], [0.85, 1.35], [-0.85, -1.35], [0.85, -1.35]]) {
    const w = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 20).rotateZ(Math.PI / 2), black, { x, y: 0.34, z, parent: car }); wheels.push(w);
  }
  const headMat = glow(1, 1, 1);
  const heads = [-0.6, 0.6].map((x) => box(0.38, 0.14, 0.04, headMat, { x, y: 0.66, z: 2.11, parent: car, cast: false }));
  for (const x of [-0.65, 0.65]) box(0.3, 0.1, 0.04, glow(3, 0.1, 0.1), { x, y: 0.7, z: -2.11, parent: car, cast: false });
  box(1.0, 0.18, 0.04, std({ color: 0x050505, metalness: 0.6, roughness: 0.3 }), { y: 0.45, z: 2.11, parent: car }); // grade
  const beamL = spot(0xfff4e0, 0, [0, 0.7, 2.2], [0, 0.2, 9], { angle: 0.5, penumbra: 0.5, distance: 30, decay: 1.2, shadow: false });
  car.add(beamL, beamL.target);
  car.userData = { setLights(v) { headMat.color.setScalar(0.15 + 3 * v); beamL.intensity = 0; beamL.visible = false; }, wheels };
  car.userData.setLights(0);
  return car;
}
function buildStreet() {
  const g = new THREE.Group(); g.name = 'Street';
  const asphalt = floorPlane(7, 70, std({ map: TX.concreteTexture('#26282b', 141), roughness: 0.22, metalness: 0.3 }), g); asphalt.position.z = -25;
  asphalt.material.map.repeat.set(2, 18);
  const brick = std({ map: TX.tileTexture(), color: 0x6a3a2c, roughness: 0.85 });
  brick.map = brick.map.clone(); brick.map.repeat.set(16, 2); brick.map.needsUpdate = true;
  for (const sx of [-1, 1]) { const p = plane(70, 5, brick, { x: sx * 3.5, y: 2.5, z: -25, parent: g }); p.rotation.y = -sx * Math.PI / 2; p.receiveShadow = true; }
  for (const sx of [-1, 1]) { const s = floorPlane(0.12, 70, std({ color: 0xd9c21c, roughness: 0.5 }), g, 0.006); s.position.set(sx * 2.6, 0.006, -25); }
  const r = TX.mulberry32(404);
  for (let i = 0; i < 14; i++) { const pd = new THREE.Mesh(new THREE.CircleGeometry(0.4 + r() * 0.7, 24), std({ color: 0x0a0b0d, roughness: 0.02, metalness: 0.95 })); pd.rotation.x = -Math.PI / 2; pd.scale.set(1 + r(), 1, 1); pd.position.set((r() - 0.5) * 4, 0.007, 2 - r() * 40); pd.receiveShadow = true; g.add(pd); }
  // lixeiras e caixas
  const dump = std({ color: 0x1f3b2a, roughness: 0.6, metalness: 0.4 });
  box(1.4, 1.1, 0.8, dump, { x: 2.7, y: 0.55, z: -4, parent: g }); box(0.6, 0.5, 0.6, std({ color: 0x6b5032, roughness: 0.9 }), { x: -2.9, y: 0.25, z: -7, parent: g });
  // postes
  const lamps = [];
  for (const z of [2, -10, -22]) {
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.2, 8), std({ color: 0x222222 }), { x: -3.2, y: 2.1, z, parent: g });
    mesh(new THREE.SphereGeometry(0.15, 12, 10), glow(4, 3, 1.6), { x: -2.9, y: 4.1, z, parent: g, cast: false });
    const l = spot(0xffb060, 60, [-2.9, 4.1, z], [-1, 0, z], { angle: 0.8, penumbra: 0.7, distance: 12, shadow: z === 2, map: 1024 }); g.add(l, l.target); lamps.push(l);
  }
  const hemi = new THREE.HemisphereLight(0x405080, 0x0c0a08, 0.3); g.add(hemi);
  const car = buildCar(); g.add(car);
  g.userData = { fog: new THREE.FogExp2(0x07080b, 0.03), background: new THREE.Color(0x020306), envIntensity: 0.2, car,
    update(t) { const fk = Math.floor(t * 12); lamps[1].intensity = 60 * ((Math.sin(fk * 91.7) * 4e4 % 1 + 1) % 1 < 0.1 ? 0.2 : 1); } };
  return g;
}

// ============================================================ CENÁRIOS
function buildVault() {
  const g = new THREE.Group(); g.name = 'Vault';
  const wallMat = std({ map: TX.metalPanelTexture(), metalness: 0.85, roughness: 0.38, color: 0x9aa3ad });
  const room = new THREE.Mesh(new THREE.BoxGeometry(12, 6, 12), wallMat); room.material.side = THREE.BackSide; room.position.set(0, 3, -0.5); room.receiveShadow = true; g.add(room);
  const floor = floorPlane(12, 12, std({ map: TX.concreteTexture('#3c4248', 92), metalness: 0.85, roughness: 0.2, color: 0x6a727c }), g, 0.001);
  floor.position.z = -0.5;
  // porta circular do cofre
  const vd = new THREE.Group(); vd.position.set(0, 2.6, -6.3); g.add(vd);
  const chrome = std({ color: 0xc0c6ce, metalness: 1, roughness: 0.18 });
  mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.35, 64).rotateX(Math.PI / 2), std({ color: 0x7b838c, metalness: 1, roughness: 0.3, map: TX.metalPanelTexture() }), { parent: vd });
  mesh(new THREE.TorusGeometry(2.1, 0.12, 12, 64), chrome, { z: 0.2, parent: vd });
  mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.3, 32).rotateX(Math.PI / 2), chrome, { z: 0.3, parent: vd });
  for (let i = 0; i < 3; i++) { const s = box(2.4, 0.09, 0.09, chrome, { z: 0.42, parent: vd }); s.rotation.z = i * Math.PI / 3; }
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.2, 12).rotateX(Math.PI / 2), chrome, { x: Math.cos(a) * 1.8, y: Math.sin(a) * 1.8, z: 0.22, parent: vd }); }
  // paredes de cofres
  for (const sx of [-1, 1]) { const p = plane(10, 4, std({ map: TX.depositBoxesTexture(), metalness: 0.7, roughness: 0.35 }), { x: sx * 5.95, y: 2.2, z: -0.5, parent: g }); p.rotation.y = -sx * Math.PI / 2; }
  // mesa de vidro
  const glass = std({ color: 0xa8d6ea, transparent: true, opacity: 0.3, roughness: 0.04, metalness: 0.3, envMapIntensity: 2.5 });
  box(1.3, 0.035, 0.62, glass, { y: 0.9025, z: 0.6, parent: g, cast: false });
  for (const [x, z] of [[-0.6, 0.33], [0.6, 0.33], [-0.6, 0.87], [0.6, 0.87]]) mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.885, 10), chrome, { x, y: 0.4425, z, parent: g });
  // luzes
  const top = spot(0xcfe3ff, 160, [0, 5.6, 0.6], [0, 0.9, 0.45], { angle: 0.42, penumbra: 0.55 }); g.add(top, top.target);
  const rim = spot(0x7fa2ff, 60, [0, 3.8, -3.5], [0, 2.0, 0], { angle: 0.5, shadow: false }); g.add(rim, rim.target);
  const fill = new THREE.PointLight(0x4060a0, 6, 14, 2); fill.position.set(0, 3, -4.5); g.add(fill);
  const cone = lightCone(1.9, 5.6, 0x9fc4ff, 0.10); cone.position.set(0, 5.6, 0.6); g.add(cone);
  for (const x of [-5.9, 5.9]) box(0.05, 0.05, 11, glow(0.5, 0.9, 1.6), { x, y: 5.9, z: -0.5, parent: g, cast: false });
  const d = dust(500, new THREE.Box3(new THREE.Vector3(-1.4, 0.2, -0.6), new THREE.Vector3(1.4, 5.4, 1.8)), 7); g.add(d);
  g.userData = { fog: new THREE.FogExp2(0x05070a, 0.04), background: new THREE.Color(0x020304), envIntensity: 0.35,
    tableTop: new THREE.Vector3(0, 0.92, 0.6), update: (t) => d.userData.update(t) };
  return g;
}

function buildPenthouse() {
  const g = new THREE.Group(); g.name = 'Penthouse';
  const r = TX.mulberry32(202);
  floorPlane(16, 10, std({ map: TX.marbleTexture(), roughness: 0.12, metalness: 0.05 }), g).position.z = 0.9;
  const wall = std({ map: TX.plasterTexture('#3a3836'), roughness: 0.9 });
  for (const sx of [-1, 1]) { const p = plane(10, 4.5, wall, { x: sx * 8, y: 2.25, z: 0.9, parent: g }); p.rotation.y = -sx * Math.PI / 2; p.receiveShadow = true; }
  const ceil = plane(16, 10, std({ color: 0x1a1a1c, roughness: 0.9 }), { y: 4.5, z: 0.9, parent: g }); ceil.rotation.x = Math.PI / 2;
  // janelão
  const frameMat = std({ color: 0x111215, metalness: 0.8, roughness: 0.35 });
  for (let x = -8; x <= 8; x += 2) box(0.08, 4.5, 0.12, frameMat, { x, y: 2.25, z: -4.1, parent: g });
  box(16, 0.1, 0.14, frameMat, { y: 0.05, z: -4.1, parent: g }); box(16, 0.12, 0.14, frameMat, { y: 4.44, z: -4.1, parent: g });
  // vidros: o painel do meio (x de -1 a 1) é o que estoura
  for (const [x0, x1] of [[-8, -1], [1, 8]]) plane(x1 - x0, 4.5, std({ color: 0x223344, transparent: true, opacity: 0.08, roughness: 0.02, metalness: 0.9 }), { x: (x0 + x1) / 2, y: 2.25, z: -4.08, parent: g, receive: false });
  const paneMat = std({ color: 0x334455, transparent: true, opacity: 0.12, roughness: 0.02, metalness: 0.9 });
  const pane = plane(2, 4.36, paneMat, { y: 2.25, z: -4.06, parent: g, receive: false });
  // rachaduras (teia) que aparecem antes de estourar
  const cc = document.createElement('canvas'); cc.width = cc.height = 512; const cg = cc.getContext('2d'); const cr = TX.mulberry32(77);
  cg.strokeStyle = 'rgba(230,240,255,0.95)'; cg.lineWidth = 2;
  const ox = 230, oy = 300;
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + cr() * 0.2; let x = ox, y = oy; cg.beginPath(); cg.moveTo(x, y); for (let k = 0; k < 6; k++) { x += Math.cos(a + (cr() - 0.5) * 0.5) * 45; y += Math.sin(a + (cr() - 0.5) * 0.5) * 45; cg.lineTo(x, y); } cg.stroke(); }
  for (let ring = 1; ring < 5; ring++) { cg.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2, rr = ring * 48 + cr() * 14; cg.lineTo(ox + Math.cos(a) * rr, oy + Math.sin(a) * rr); } cg.stroke(); }
  const crackTex = new THREE.CanvasTexture(cc);
  const crack = plane(2, 4.36, new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, opacity: 0, depthWrite: false, color: new THREE.Color(1.5, 1.6, 1.8) }), { y: 2.25, z: -4.04, parent: g, receive: false });
  const NS = 140, shardGeo = new THREE.BufferGeometry();
  shardGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.09, -0.07, 0, 0.1, -0.05, 0, -0.01, 0.12, 0], 3)); shardGeo.computeVertexNormals();
  const shards = new THREE.InstancedMesh(shardGeo, std({ color: 0xcfe6ff, metalness: 1, roughness: 0.05, side: THREE.DoubleSide, emissive: 0x223344 }), NS);
  shards.frustumCulled = false; shards.visible = false; g.add(shards);
  const sr = TX.mulberry32(88), SH = [];
  for (let i = 0; i < NS; i++) SH.push({ x: -0.95 + sr() * 1.9, y: 0.3 + sr() * 3.9, vx: (sr() - 0.5) * 3, vy: sr() * 2.5, vz: 2 + sr() * 5.5, s: 0.4 + sr() * 1.3, rx: sr() * 9, ry: sr() * 9, ph: sr() * 6 });
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _sc = new THREE.Vector3();
  const setGlass = (dt) => { // dt = tempo desde o estouro (negativo = ainda inteiro)
    crack.material.opacity = dt < -0.9 ? 0 : dt < 0 ? Math.min(1, (dt + 0.9) / 0.5) : 0;
    pane.visible = dt < 0; shards.visible = dt >= 0;
    if (dt < 0) return;
    for (let i = 0; i < NS; i++) {
      const s = SH[i]; let x = s.x + s.vx * dt, z = -4.06 + s.vz * dt, y = s.y + s.vy * dt - 4.9 * dt * dt, spin = dt;
      if (y < 0.01) { // pousa no chão: acha o instante do impacto
        const ti = (s.vy + Math.sqrt(s.vy * s.vy + 19.6 * (s.y - 0.01))) / 9.8;
        x = s.x + s.vx * ti * 0.8; z = -4.06 + s.vz * ti * 0.8; y = 0.012; spin = ti;
        _e.set(-Math.PI / 2, 0, s.ph);
      } else _e.set(s.rx * spin + s.ph, s.ry * spin, s.ph);
      _q.setFromEuler(_e); _p.set(x, y, z); _sc.setScalar(s.s);
      shards.setMatrixAt(i, _m.compose(_p, _q, _sc));
    }
    shards.instanceMatrix.needsUpdate = true;
  };
  setGlass(-5);
  const sideWood = std({ map: TX.woodTexture([60, 40, 26], 151), roughness: 0.4 });
  box(0.8, 0.05, 0.6, sideWood, { x: 2.7, y: 0.895, z: -2.6, parent: g });
  mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.87, 12), std({ color: 0x1a1a1a, metalness: 0.8, roughness: 0.3 }), { x: 2.7, y: 0.435, z: -2.6, parent: g });
  // cidade
  const winTex = TX.windowsTexture();
  const bMat = std({ color: 0x07080c, emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: 1.8, roughness: 0.8 });
  for (let i = 0; i < 80; i++) {
    const w = 3 + r() * 6, h = 15 + r() * 45, dd = 3 + r() * 6;
    const geo = new THREE.BoxGeometry(w, h, dd);
    const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 4, uv.getY(k) * h / 4);
    const b = new THREE.Mesh(geo, bMat); b.position.set(-45 + r() * 90, -32 + h / 2, -14 - r() * 70); g.add(b);
  }
  const neonWords = ['BAR', 'OPEN', 'LUX', '24H', 'CASH', 'HOTEL', 'CLUB', 'BANK'];
  const neonCols = [[4, 0.4, 2.6], [0.3, 2.8, 4], [4, 1.2, 0.3], [0.4, 4, 1.2]];
  neonWords.forEach((wd, i) => {
    const c = neonCols[i % 4], t = TX.textPanel(wd, { bg: '#000', fg: '#fff', w: 512, h: 160, font: '900 110px Arial Black, DejaVu Sans, sans-serif' });
    const m = new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(...c), transparent: true, blending: THREE.AdditiveBlending, fog: false });
    const p = plane(5, 1.6, m, { x: -24 + i * 7 + r() * 3, y: -6 + r() * 14, z: -16 - r() * 14, parent: g });
    p.lookAt(0, 1.5, 0);
  });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(260, 120), new THREE.MeshBasicMaterial({ map: TX.skyTexture(), fog: false })); sky.position.set(0, 10, -100); g.add(sky);
  // chuva
  const N = 5000, rp = new Float32Array(N * 3), rb = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { rb[i * 3] = -16 + r() * 32; rb[i * 3 + 1] = -6 + r() * 16; rb[i * 3 + 2] = -4.4 - r() * 12; }
  const rgeo = new THREE.BufferGeometry(); rgeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  const rain = new THREE.Points(rgeo, new THREE.PointsMaterial({ size: 0.35, map: TX.spriteTexture('streak'), transparent: true, opacity: 0.55, depthWrite: false, color: 0x9fb8ff })); rain.frustumCulled = false; g.add(rain);
  // interior
  const leather = std({ map: TX.leatherTexture('#1b1b20'), roughness: 0.45 });
  box(3.2, 0.45, 1.0, leather, { x: -4.6, y: 0.225, z: -1.8, parent: g }); box(3.2, 0.8, 0.25, leather, { x: -4.6, y: 0.6, z: -2.3, parent: g });
  const gold = std({ color: 0xc9a24a, metalness: 1, roughness: 0.25 });
  box(1.4, 0.06, 0.8, std({ map: TX.marbleTexture(), roughness: 0.1 }), { x: -4.6, y: 0.42, z: -0.6, parent: g });
  for (const [x, z] of [[-5.2, -0.9], [-4.0, -0.9], [-5.2, -0.3], [-4.0, -0.3]]) mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.39, 8), gold, { x, y: 0.195, z, parent: g });
  floorPlane(4.5, 3, std({ map: TX.rugTexture(), roughness: 1 }), g, 0.006).position.set(-4.4, 0.006, -1.0);
  // abajur
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 8), gold, { x: 5.2, y: 0.85, z: -2.6, parent: g });
  mesh(new THREE.CylinderGeometry(0.18, 0.3, 0.35, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xffe1b0, emissive: 0xffb060, emissiveIntensity: 1.8, side: THREE.DoubleSide }), { x: 5.2, y: 1.75, z: -2.6, parent: g });
  const lamp = new THREE.PointLight(0xffb36b, 22, 12, 2); lamp.position.set(5.2, 1.7, -2.4); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -0.002; g.add(lamp);
  const pend = new THREE.PointLight(0xffc890, 8, 8, 2); pend.position.set(-4.6, 3.2, -0.8); g.add(pend);
  mesh(new THREE.SphereGeometry(0.12, 16, 12), glow(4, 2.6, 1.4), { x: -4.6, y: 3.4, z: -0.8, parent: g, cast: false });
  const painting = plane(1.6, 2, std({ map: TX.paintingTexture(), roughness: 0.8 }), { x: 7.95, y: 2.2, z: 0.5, parent: g }); painting.rotation.y = -Math.PI / 2;
  // planta
  mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.5, 16), std({ color: 0x222222, roughness: 0.5 }), { x: 6.5, y: 0.25, z: -3.2, parent: g });
  for (let i = 0; i < 9; i++) mesh(new THREE.SphereGeometry(0.25, 10, 8), std({ color: 0x1f4a2a, roughness: 0.8 }), { x: 6.5 + (r() - 0.5) * 0.5, y: 0.8 + r() * 0.7, z: -3.2 + (r() - 0.5) * 0.5, parent: g });
  // lua / relâmpago
  const moon = new THREE.DirectionalLight(0x8098ff, 1.6); moon.position.set(-5, 9, -12); moon.target.position.set(0, 0, 0);
  moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); moon.shadow.bias = -0.0005;
  g.add(moon, moon.target);
  const fillAmb = new THREE.HemisphereLight(0x303a60, 0x100c08, 0.4); g.add(fillAmb);
  g.userData = {
    fog: new THREE.FogExp2(0x0b0f1c, 0.011), background: new THREE.Color(0x05070e), envIntensity: 0.25,
    setGlass, lamp, pend, moon, tableTop: new THREE.Vector3(-4.6, 0.45, -0.6),
    update(t) {
      for (let i = 0; i < N; i++) {
        rp[i * 3] = rb[i * 3] - 0.06 * ((t * 9) % 16);
        rp[i * 3 + 1] = -6 + wrap(rb[i * 3 + 1] + 6 - t * 9.5 * (0.85 + (i % 7) * 0.05), 16);
        rp[i * 3 + 2] = rb[i * 3 + 2];
      }
      rgeo.attributes.position.needsUpdate = true;
      const flash = Math.max(Math.exp(-((t - 3.1) ** 2) * 80), Math.exp(-((t - 3.35) ** 2) * 200) * 0.7, Math.exp(-((t - 9.4) ** 2) * 60));
      moon.intensity = 1.6 + flash * 14; sky.material.color.setScalar(1 + flash * 3);
    },
  };
  return g;
}

function buildSubway() {
  const g = new THREE.Group(); g.name = 'Subway';
  const L = 80, Z0 = -50, SP = 4;
  const r = TX.mulberry32(303);
  const fl = floorPlane(7, L, std({ map: TX.concreteTexture('#55595e', 93), roughness: 0.18, metalness: 0.15 }), g); fl.position.z = Z0 + L / 2;
  fl.material.map.repeat.set(2, 20);
  const tiles = std({ map: TX.tileTexture(), roughness: 0.3 });
  for (const sx of [-1, 1]) { const p = plane(L, 4.4, tiles, { x: sx * 3.5, y: 2.2, z: Z0 + L / 2, parent: g }); p.rotation.y = -sx * Math.PI / 2; p.receiveShadow = true; }
  const ce = plane(7, L, std({ map: TX.concreteTexture('#2a2c2e', 94), roughness: 0.9 }), { y: 4.4, z: Z0 + L / 2, parent: g }); ce.rotation.x = Math.PI / 2;
  // faixa amarela de segurança
  for (const sx of [-1, 1]) { const s = floorPlane(0.25, L, std({ color: 0xd9b21c, roughness: 0.4 }), g, 0.006); s.position.set(sx * 2.8, 0.006, Z0 + L / 2); }
  const scroll = new THREE.Group(); g.add(scroll);
  const items = [];
  const pillarMat = std({ map: TX.tileTexture(), roughness: 0.3, color: 0xd8d8d0 });
  const hazard = std({ map: TX.hazardTexture(), roughness: 0.5 });
  const fixtures = [];
  for (let i = 0; i < L / SP; i++) {
    const it = new THREE.Group(); it.userData.base = Z0 + i * SP; scroll.add(it); items.push(it);
    for (const sx of [-1, 1]) {
      box(0.5, 4.4, 0.5, pillarMat, { x: sx * 2.2, y: 2.2, parent: it });
      box(0.52, 0.5, 0.52, hazard, { x: sx * 2.2, y: 0.25, parent: it });
    }
    const fm = glow(3.2, 3.4, 3.6); fm.fog = true;
    box(0.14, 0.05, 1.7, fm, { y: 4.33, parent: it, cast: false }); fixtures.push(fm);
    if (r() < 0.6) {
      const pd = new THREE.Mesh(new THREE.CircleGeometry(0.5 + r() * 0.6, 32), std({ color: 0x0c0e10, roughness: 0.02, metalness: 0.95 }));
      pd.rotation.x = -Math.PI / 2; pd.scale.set(1 + r(), 1, 1); pd.position.set((r() - 0.5) * 3.5, 0.007, r() * SP); pd.receiveShadow = true; it.add(pd);
    }
    if (i % 5 === 2) { const s = plane(1.4, 0.45, new THREE.MeshBasicMaterial({ map: TX.textPanel('SAÍDA  →', { bg: '#0a5a2a' }), color: new THREE.Color(1.6, 1.6, 1.6) }), { x: 3.45, y: 2.9, parent: it }); s.rotation.y = -Math.PI / 2; }
  }
  const pls = [];
  for (const z of [-7, -3, 1, 5]) { const p = new THREE.PointLight(0xdfeaff, 18, 10, 2); p.position.set(0, 4.0, z); g.add(p); pls.push(p); }
  const key = spot(0xe8f0ff, 70, [0, 4.3, 0.5], [0, 0, 0.2], { angle: 0.7, penumbra: 0.8, distance: 10 }); g.add(key, key.target);
  const hemi = new THREE.HemisphereLight(0x6070a0, 0x101010, 0.25); g.add(hemi);
  const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  g.userData = {
    fog: new THREE.FogExp2(0x07090b, 0.055), background: new THREE.Color(0x040506), envIntensity: 0.2, speed: 6,
    update(t) {
      const off = t * this.speed;
      for (const it of items) it.position.z = Z0 + wrap(it.userData.base - Z0 - off, L);
      const fk = Math.floor(t * 14);
      fixtures.forEach((m, i) => { const h = hash(fk * 0.37 + i * 3.1); const v = (i % 4 === 1 && h < 0.45) ? 0.15 : (h < 0.06 ? 0.3 : 1); m.color.setScalar(3.3 * v); });
      pls.forEach((p, i) => {
        const near = 0.55 + 0.45 * Math.cos(2 * Math.PI * (p.position.z + off) / SP);
        const fl2 = hash(fk * 0.73 + i * 9.7) < 0.12 ? 0.2 : 1;
        p.intensity = 18 * near * fl2;
      });
      key.intensity = 70 * (hash(fk * 1.3 + 5) < 0.08 ? 0.35 : 1);
    },
  };
  return g;
}

function buildDarkroom() {
  const g = new THREE.Group(); g.name = 'DarkRoom';
  floorPlane(30, 30, std({ map: TX.concreteTexture('#2c2c2e', 95), roughness: 0.35, metalness: 0.2 }), g);
  const red = new THREE.PointLight(0xff1a1a, 20, 9, 2); red.castShadow = true; red.shadow.mapSize.set(1024, 1024); red.shadow.bias = -0.003; g.add(red);
  const rim = spot(0x3050ff, 45, [0, 4.5, -3.5], [0, 1.6, 0], { angle: 0.45, shadow: false }); g.add(rim, rim.target);
  const top = spot(0x8090b0, 12, [0, 6, 1.5], [0, 0, 0.5], { angle: 0.35, penumbra: 1 }); g.add(top, top.target);
  const d = dust(350, new THREE.Box3(new THREE.Vector3(-2, 0.1, -1.5), new THREE.Vector3(2, 3.5, 3)), 8, 0xff6060, 0.02, 0.4); g.add(d);
  g.userData = { fog: new THREE.FogExp2(0x000000, 0.09), background: new THREE.Color(0x000000), envIntensity: 0.03, red, update: (t) => d.userData.update(t) };
  return g;
}

function buildHall() {
  const g = new THREE.Group(); g.name = 'Hall';
  const DOOR_X = -0.6, DOOR_W = 1.5, DOOR_H = 3.0, WALL_Z = -4.2;
  floorPlane(6.4, 9, std({ map: TX.woodTexture([110, 72, 42], 122, true), roughness: 0.35 }), g).position.z = -0.3;
  const wall = std({ map: TX.plasterTexture('#6d655b'), roughness: 0.92 });
  for (const sx of [-1, 1]) { const p = plane(9, 3.2, wall, { x: sx * 3.2, y: 1.6, z: -0.3, parent: g }); p.rotation.y = -sx * Math.PI / 2; p.receiveShadow = true; }
  const ce = plane(6.4, 9, std({ color: 0x2a2622, roughness: 1 }), { y: 3.2, z: -0.3, parent: g }); ce.rotation.x = Math.PI / 2;
  // parede do fundo com vão da porta
  const lw = DOOR_X - DOOR_W / 2 + 3.2, rw = 3.2 - (DOOR_X + DOOR_W / 2);
  box(lw, 3.2, 0.2, wall, { x: -3.2 + lw / 2, y: 1.6, z: WALL_Z, parent: g });
  box(rw, 3.2, 0.2, wall, { x: 3.2 - rw / 2, y: 1.6, z: WALL_Z, parent: g });
  box(DOOR_W, 3.2 - DOOR_H, 0.2, wall, { x: DOOR_X, y: DOOR_H + (3.2 - DOOR_H) / 2, z: WALL_Z, parent: g });
  // camisa da porta
  const trim = std({ color: 0xe8e2d6, roughness: 0.5 });
  box(0.08, DOOR_H, 0.26, trim, { x: DOOR_X - DOOR_W / 2 - 0.04, y: DOOR_H / 2, z: WALL_Z, parent: g });
  box(0.08, DOOR_H, 0.26, trim, { x: DOOR_X + DOOR_W / 2 + 0.04, y: DOOR_H / 2, z: WALL_Z, parent: g });
  box(DOOR_W + 0.16, 0.08, 0.26, trim, { x: DOOR_X, y: DOOR_H + 0.04, z: WALL_Z, parent: g });
  // folha da porta (pivô na dobradiça)
  const hinge = new THREE.Group(); hinge.position.set(DOOR_X - DOOR_W / 2, 0, WALL_Z + 0.02); g.add(hinge);
  const doorMat = std({ map: TX.woodTexture([60, 34, 20], 123), roughness: 0.45 });
  box(DOOR_W, DOOR_H, 0.06, doorMat, { x: DOOR_W / 2, y: DOOR_H / 2, parent: hinge });
  for (const y of [0.85, 2.15]) box(1.1, 0.95, 0.02, doorMat, { x: DOOR_W / 2, y, z: 0.04, parent: hinge });
  const brass = std({ color: 0xd2a650, metalness: 1, roughness: 0.25 });
  mesh(new THREE.SphereGeometry(0.04, 12, 10), brass, { x: DOOR_W - 0.1, y: 1.05, z: 0.07, parent: hinge });
  // exterior estourado (contraluz)
  const outside = box(4, 3.2, 0.1, glow(7, 6.4, 5.6), { x: DOOR_X, y: 1.6, z: WALL_Z - 3.5, parent: g, cast: false, receive: false });
  const outFloor = floorPlane(4, 3.5, std({ color: 0xffffff, emissive: 0xfff2dd, emissiveIntensity: 2 }), g, 0.002); outFloor.position.set(DOOR_X, 0.002, WALL_Z - 1.8);
  const back = spot(0xfff0dc, 0, [DOOR_X, 2.1, WALL_Z - 2.6], [DOOR_X + 0.4, 0.6, 1.5], { angle: 0.55, penumbra: 0.4, distance: 16, decay: 1.2 }); g.add(back, back.target);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 1.7, 6, 32, 1, true).translate(0, -3, 0), new THREE.MeshBasicMaterial({ color: 0xfff1d8, transparent: true, opacity: 0, alphaMap: TX.coneAlpha(), blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.rotation.x = -Math.PI / 2 - 0.12; beam.position.set(DOOR_X, 1.2, WALL_Z); beam.scale.set(1, 1, 1.7); beam.renderOrder = 5; g.add(beam);
  // decoração
  box(1.2, 0.05, 0.4, std({ map: TX.woodTexture([60, 34, 20], 124), roughness: 0.4 }), { x: 2.6, y: 0.85, z: -1.2, parent: g });
  for (const [x, z] of [[2.1, -1.35], [3.1, -1.35], [2.1, -1.05], [3.1, -1.05]]) box(0.03, 0.85, 0.03, brass, { x, y: 0.425, z, parent: g });
  const mirror = plane(0.8, 1.1, std({ color: 0xffffff, metalness: 1, roughness: 0.05 }), { x: 3.18, y: 1.6, z: -1.2, parent: g }); mirror.rotation.y = -Math.PI / 2;
  mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.3, 16), std({ color: 0x2b4b6b, roughness: 0.2 }), { x: 2.4, y: 1.02, z: -1.2, parent: g });
  const bell = box(0.08, 0.12, 0.02, std({ color: 0x222222 }), { x: DOOR_X + 1.05, y: 1.35, z: WALL_Z + 0.11, parent: g });
  const bellLed = box(0.03, 0.03, 0.01, glow(0.2, 1, 0.3), { x: DOOR_X + 1.05, y: 1.38, z: WALL_Z + 0.125, parent: g, cast: false });
  const sconces = [];
  for (const z of [-2.8, 0.8]) for (const sx of [-1, 1]) {
    mesh(new THREE.SphereGeometry(0.09, 12, 10), glow(3, 2.2, 1.3), { x: sx * 3.1, y: 2.2, z, parent: g, cast: false });
    const p = new THREE.PointLight(0xffb878, 5, 6, 2); p.position.set(sx * 2.9, 2.2, z); g.add(p); sconces.push(p);
  }
  const hemi = new THREE.HemisphereLight(0x504840, 0x100c08, 0.3); g.add(hemi);
  g.userData = {
    fog: new THREE.FogExp2(0x0d0b0a, 0.03), background: new THREE.Color(0x000000), envIntensity: 0.3,
    hinge, back, beam, bellLed, outside, doorX: DOOR_X, wallZ: WALL_Z,
    setDoor(open, k = 1) { hinge.rotation.y = -1.75 * open; back.intensity = 260 * k * Math.min(1, open * 2.5); beam.material.opacity = 0.16 * k * Math.min(1, open * 2); outside.material.color.setRGB(7 * k + 0.4, 6.4 * k + 0.35, 5.6 * k + 0.3); outFloor.material.emissiveIntensity = 2 * k + 0.1; },
    update(t) {},
  };
  return g;
}

export function createEnvironments(scene) {
  const envs = { apartment: buildApartment(), penthouse: buildPenthouse(), street: buildStreet(), hall: buildHall() };
  for (const e of Object.values(envs)) { e.visible = false; scene.add(e); }
  return {
    ...envs,
    active: null,
    show(name) {
      for (const k in envs) envs[k].visible = k === name;
      const u = envs[name].userData;
      scene.fog = u.fog; scene.background = u.background; scene.environmentIntensity = u.envIntensity;
      this.active = name;
    },
    update(name, t) { envs[name].userData.update(t); },
  };
}
