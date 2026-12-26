// Boneco palito 2D-outline (branco chapado + Inverted Hull preto) com roupas 3D PBR.
// Convenções: +Z = frente do personagem, +Y = cima, +X = esquerda do personagem.
import * as THREE from 'three';
import * as TX from './textures.js';

export const DIM = {
  pelvisY: 1.0, thigh: 0.48, shin: 0.45, ankle: 0.07,
  spine: 0.85, shoulderX: 0.32, shoulderY: 0.75, hipX: 0.16,
  upperArm: 0.36, forearm: 0.34, headR: 0.5, headScaleY: 0.92, neckToHead: 0.56,
};
const LIMB_R = 0.045, OUT = 0.022;
const LEG_LEN = DIM.thigh + DIM.shin; // quadril -> tornozelo

// Branco levemente acima de 1.0 (linear) para continuar branco puro após o tone mapping Neutral.
const WHITE = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.25, 1.25) });
const OUTLINE = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide });
const CLOTH_OUTLINE = new THREE.MeshBasicMaterial({ color: 0x050505, side: THREE.BackSide });
const INK = new THREE.MeshBasicMaterial({ color: 0x080808, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
const SPARK = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.3, 1.3), polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });

const clamp = THREE.MathUtils.clamp;
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion();
const AX_X = new THREE.Vector3(1, 0, 0);

function grp(name, x, y, z, parent) {
  const g = new THREE.Group(); g.name = name; g.position.set(x, y, z);
  if (parent) parent.add(g);
  return g;
}
function toon(geo, outlineGeo) {
  const g = new THREE.Group();
  const o = new THREE.Mesh(outlineGeo, OUTLINE);
  const m = new THREE.Mesh(geo, WHITE); m.castShadow = true;
  g.add(o, m); return g;
}
function capsule(r, len) {
  return toon(new THREE.CapsuleGeometry(r, len, 4, 14), new THREE.CapsuleGeometry(r + OUT, len + OUT * 0.5, 4, 14));
}
// Membro pendurado para -Y a partir do pivô (a junta).
function limb(len, parent, r = LIMB_R) { const g = capsule(r, len); g.position.y = -len / 2; parent.add(g); return g; }

function stdMat(map, o = {}) {
  return new THREE.MeshStandardMaterial({ map, bumpMap: TX.fabricBump(), bumpScale: 0.6, roughness: 0.82, metalness: 0.0, ...o });
}
function clothMesh(geo, mat, parent, pos = [0, 0, 0], outlineScale = [1.05, 1.02, 1.05]) {
  const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.castShadow = true; m.receiveShadow = true;
  const o = new THREE.Mesh(geo, CLOTH_OUTLINE); o.position.copy(m.position); o.scale.set(...outlineScale);
  parent.add(o, m); return [m, o];
}
// Tubo de roupa (manga/perna): raio >= membro + 0.03 (regra anti z-fighting).
function tube(len, rTop, rBot, mat, parent) {
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, 20, 1, false, -Math.PI);
  return clothMesh(geo, mat, parent, [0, -len / 2, 0], [1.12, 1.0, 1.12]);
}
function sphereCloth(r, mat, parent, pos = [0, 0, 0]) {
  return clothMesh(new THREE.SphereGeometry(r, 18, 12), mat, parent, pos, [1.1, 1.1, 1.1]);
}

// Superfície frontal do elipsoide da cabeça.
function headSurfaceZ(x, y) {
  const R = DIM.headR, ry = R * DIM.headScaleY;
  return R * Math.sqrt(Math.max(0.0001, 1 - (x / R) ** 2 - (y / ry) ** 2));
}
function faceCurve(pts2d, lift = 0.012, closed = false) {
  const pts = pts2d.map(([x, y]) => new THREE.Vector3(x, y, headSurfaceZ(x, y) + lift));
  return new THREE.CatmullRomCurve3(pts, closed);
}
function faceStroke(pts2d, radius = 0.016, closed = false) {
  const geo = new THREE.TubeGeometry(faceCurve(pts2d, 0.012, closed), 32, radius, 6, closed);
  return new THREE.Mesh(geo, INK);
}

// Projeção de um ponto (local do tronco) para fora dos volumes de colisão do tronco e da cabeça.
export function clampHandLocal(p, minRadius = 0.42) {
  if (p.y > -0.25 && p.y < DIM.spine + 0.05) {
    const r = Math.hypot(p.x, p.z);
    if (r < minRadius) {
      if (r < 1e-4) p.z = minRadius; else { p.x *= minRadius / r; p.z *= minRadius / r; }
    }
  }
  const hc = _v2.set(0, DIM.spine + DIM.neckToHead, 0);
  const headMin = DIM.headR * 1.06 + 0.05;
  const d = p.distanceTo(hc);
  if (d < headMin) {
    if (d < 1e-4) p.z += headMin; else p.sub(hc).multiplyScalar(headMin / d).add(hc);
  }
  return p;
}
// Versão em espaço de mundo pedida pela especificação (cilindro vertical em torno do tronco).
export function clampHandDistance(handWorldPos, torsoWorldPos, minRadius = 0.42) {
  const dx = handWorldPos.x - torsoWorldPos.x, dz = handWorldPos.z - torsoWorldPos.z;
  const r = Math.hypot(dx, dz);
  if (r >= minRadius) return handWorldPos.clone();
  const k = r < 1e-4 ? 0 : minRadius / r;
  return new THREE.Vector3(torsoWorldPos.x + (r < 1e-4 ? 0 : dx * k), handWorldPos.y, torsoWorldPos.z + (r < 1e-4 ? minRadius : dz * k));
}

export class StickFigure {
  constructor({ outfits = ['suit'], hat = false, name = 'Stick' } = {}) {
    const R = this.root = grp('RootGroup', 0, 0, 0); R.userData.figure = this; this.name = name;
    this.pelvis = grp('Pelvis', 0, DIM.pelvisY, 0, R);
    this.torso = grp('Torso', 0, 0, 0, this.pelvis);
    this.neck = grp('Neck', 0, DIM.spine, 0, this.torso);
    this.head = grp('Head', 0, DIM.neckToHead, 0, this.neck);
    this.arm = {}; this.leg = {};
    for (const [s, sx] of [['L', 1], ['R', -1]]) {
      const sh = grp(s === 'L' ? 'ShoulderLeft' : 'ShoulderRight', sx * DIM.shoulderX, DIM.shoulderY, 0, this.torso);
      const up = grp('UpperArm' + s, 0, 0, 0, sh);
      const el = grp('Elbow' + s, 0, -DIM.upperArm, 0, up);
      const fo = grp('Forearm' + s, 0, 0, 0, el);
      const ha = grp('Hand' + s, 0, -DIM.forearm, 0, fo);
      this.arm[s] = { side: sx, shoulder: sh, upper: up, elbow: el, forearm: fo, hand: ha, fingers: [], thumb: null };
      const hip = grp(s === 'L' ? 'HipLeft' : 'HipRight', sx * DIM.hipX, 0, 0, this.pelvis);
      const th = grp('Thigh' + s, 0, 0, 0, hip);
      const kn = grp('Knee' + s, 0, -DIM.thigh, 0, th);
      const sn = grp('Shin' + s, 0, 0, 0, kn);
      const ft = grp('Foot' + s, 0, -DIM.shin, 0, sn);
      this.leg[s] = { side: sx, hip, thigh: th, knee: kn, shin: sn, foot: ft };
    }
    this._buildBody();
    this._buildFace();
    this.outfits = {};
    for (const o of outfits) this.outfits[o] = this._buildOutfit(o);
    if (hat) this._buildHat();
    this.setOutfit(outfits[0]);
    this.ik = { L: false, R: false };
    this.expr = {};
    this.setExpression({});
    this.resetPose();
  }

  // ---------------- Corpo branco + contorno ----------------
  _buildBody() {
    const spine = capsule(0.06, DIM.spine); spine.position.y = DIM.spine / 2; this.torso.add(spine);
    const neckStick = capsule(0.05, 0.14); neckStick.position.y = 0.08; this.neck.add(neckStick);
    const head = toon(new THREE.SphereGeometry(DIM.headR, 40, 28), new THREE.SphereGeometry(DIM.headR, 40, 28));
    head.children[0].scale.set(1.06, DIM.headScaleY * 1.06, 1.06); // contorno Inverted Hull scale(1.06)
    head.children[1].scale.set(1, DIM.headScaleY, 1);
    head.name = 'HeadMesh'; this.head.add(head);
    for (const s of ['L', 'R']) {
      const a = this.arm[s], l = this.leg[s];
      limb(DIM.upperArm, a.upper); limb(DIM.forearm, a.forearm);
      this._buildHand(a);
      limb(DIM.thigh, l.thigh); limb(DIM.shin, l.shin);
    }
  }

  _buildHand(a) {
    const s = a.side, H = a.hand;
    const palm = toon(new THREE.SphereGeometry(1, 16, 12), new THREE.SphereGeometry(1, 16, 12));
    palm.children[1].scale.set(0.042, 0.068, 0.07);
    palm.children[0].scale.set(0.042 + OUT, 0.068 + OUT, 0.07 + OUT);
    palm.position.y = -0.065; H.add(palm);
    for (let i = 0; i < 4; i++) {
      const f = grp('Finger' + i, 0, -0.115, -0.045 + i * 0.03, H);
      const len = [0.05, 0.06, 0.058, 0.045][i];
      const c = capsule(0.0165, len); c.position.y = -len / 2 - 0.01; f.add(c);
      a.fingers.push(f);
    }
    const th = grp('Thumb', -s * 0.01, -0.06, 0.07, H);
    const tc = capsule(0.018, 0.045); tc.position.y = -0.03; th.add(tc); th.rotation.x = -0.7;
    a.thumb = th;
  }

  // ---------------- Rosto ----------------
  // O rosto é PINTADO numa casca colada na cabeça (textura de canvas): olhos, sobrancelhas e boca
  // ficam sempre grudados na pele, acompanham a cabeça e são cortados pela silhueta. Para olhar
  // para baixo, a cabeça inteira inclina (setHead); as pupilas só fazem ajuste fino.
  _buildFace() {
    const R = DIM.headR;
    this.faceCanvas = document.createElement('canvas'); this.faceCanvas.width = this.faceCanvas.height = 1024;
    this.faceTex = new THREE.CanvasTexture(this.faceCanvas);
    this.faceTex.colorSpace = THREE.SRGBColorSpace; this.faceTex.anisotropy = 8;
    this.faceTex.wrapS = this.faceTex.wrapT = THREE.ClampToEdgeWrapping;
    const U0 = 0.1, U1 = 0.4, V0 = 0.22, V1 = 0.78; // pedaço da esfera onde fica o rosto
    this.faceTex.repeat.set(1 / (U1 - U0), 1 / (V1 - V0));
    this.faceTex.offset.set(-U0 / (U1 - U0), -(1 - V1) / (V1 - V0));
    this._faceUV = { U0, U1, V0, V1 };
    const mat = new THREE.MeshBasicMaterial({ map: this.faceTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(R * 1.004, 64, 48), mat);
    shell.scale.set(1, DIM.headScaleY, 1); shell.name = 'FacePaint'; shell.renderOrder = 2;
    this.head.add(shell); this.faceShell = shell;
    this._faceKey = '';
  }
  // ponto do rosto (x,y na frente da cabeça) -> pixel do canvas
  _facePx(x, y) {
    const R = DIM.headR, ry = R * DIM.headScaleY, { U0, U1, V0, V1 } = this._faceUV, N = 1024;
    const nx = x / R, ny = y / ry, nz = Math.sqrt(Math.max(0.0001, 1 - nx * nx - ny * ny));
    const u = Math.atan2(nz, -nx) / (2 * Math.PI), v = Math.acos(Math.max(-1, Math.min(1, ny))) / Math.PI;
    return [(u - U0) / (U1 - U0) * N, (v - V0) / (V1 - V0) * N];
  }
  _drawFace(ex) {
    const c = this.faceCanvas.getContext('2d'), P = (x, y) => this._facePx(x, y), N = 1024;
    c.clearRect(0, 0, N, N);
    const poly = (pts, close) => { c.beginPath(); pts.forEach(([x, y], i) => { const [px, py] = P(x, y); i ? c.lineTo(px, py) : c.moveTo(px, py); }); if (close) c.closePath(); };
    const ell = (cx, cy, rx, ry, n = 40) => { const a = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; a.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return a; };
    const curve = (pts, n = 24) => { const cv = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))); return cv.getPoints(n).map((v) => [v.x, v.y]); };
    const stroke = (pts, w) => { c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#0b0b10'; poly(curve(pts), false); c.stroke(); };
    const k = N / ((this._faceUV.U1 - this._faceUV.U0) * 2 * Math.PI * DIM.headR); // pixels por unidade no centro do rosto
    for (const sx of [1, -1]) {
      const exx = sx * 0.155, eyy = 0.06, open = Math.max(0.06, ex.eyes * (1 - ex.blink));
      // olho
      c.fillStyle = '#0b0b10'; poly(ell(exx, eyy, 0.06, 0.088 * open), true); c.fill();
      if (open > 0.3) { // brilho (pupila) — ajuste fino do olhar
        c.fillStyle = '#ffffff';
        poly(ell(exx + 0.018 + ex.look[0] * 0.014, eyy + 0.032 * open + ex.look[1] * 0.02 * open, 0.015, 0.019 * open, 20), true); c.fill();
      }
      // sobrancelha
      const by = 0.22 + (ex.eyes - 1) * 0.06 + Math.abs(ex.brows) * 0.01, tilt = -sx * ex.brows * 0.06;
      stroke([[exx - 0.07, by - tilt], [exx, by + 0.015], [exx + 0.07, by + tilt]], 0.03 * k);
    }
    const m = ex.mouth;
    if (m === 'open') {
      const o = ell(0, -0.2, 0.06, 0.085);
      c.fillStyle = '#2a0506'; poly(o, true); c.fill();
      c.lineWidth = 0.026 * k; c.strokeStyle = '#0b0b10'; poly(o, true); c.stroke();
    } else {
      const M = { neutral: [[-0.09, -0.18], [0, -0.185], [0.09, -0.18]],
        smile: [[-0.15, -0.12], [-0.08, -0.2], [0, -0.225], [0.08, -0.2], [0.15, -0.12]],
        smirk: [[-0.12, -0.17], [-0.02, -0.2], [0.08, -0.18], [0.16, -0.1]],
        frown: [[-0.12, -0.23], [-0.06, -0.18], [0, -0.17], [0.06, -0.18], [0.12, -0.23]] }[m] || [[-0.09, -0.18], [0, -0.185], [0.09, -0.18]];
      stroke(M, 0.032 * k);
    }
    this.faceTex.needsUpdate = true;
  }

  _buildHat() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.7, map: TX.pantsTexture('#1a1a20', 9) });
    const hat = grp('Hat', 0, 0.33, -0.02, this.head); hat.rotation.z = 0.12; hat.rotation.x = -0.08;
    clothMesh(new THREE.CylinderGeometry(0.30, 0.35, 0.3, 28), mat, hat, [0, 0.16, 0]);
    clothMesh(new THREE.CylinderGeometry(0.62, 0.62, 0.025, 36), mat, hat, [0, 0.01, 0], [1.02, 1.6, 1.02]);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.352, 0.352, 0.06, 28), new THREE.MeshStandardMaterial({ color: 0x9e0f18, roughness: 0.5 }));
    band.position.y = 0.06; hat.add(band);
    this.hat = hat;
  }

  // ---------------- Roupas ----------------
  _buildOutfit(kind) {
    const parts = [];
    const add = (arr) => { parts.push(...arr); return arr[0]; };
    let top, sleeve, bottom, shoeMat, soleMat;
    if (kind === 'suit') {
      top = stdMat(TX.suitTexture(), { roughness: 0.7 }); sleeve = top;
      bottom = stdMat(TX.suitTexture(), { roughness: 0.75 });
      shoeMat = new THREE.MeshStandardMaterial({ map: TX.leatherTexture('#0c0b0b'), roughness: 0.25, metalness: 0.1 });
      soleMat = new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.8 });
    } else if (kind === 'hoodie') {
      top = stdMat(TX.hoodieTexture(true), { roughness: 0.95 }); sleeve = stdMat(TX.hoodieTexture(false), { roughness: 0.95 });
      bottom = stdMat(TX.pantsTexture('#121318', 43), { roughness: 0.9 });
      shoeMat = new THREE.MeshStandardMaterial({ map: TX.sneakerTexture('#d8262e'), roughness: 0.55 });
      soleMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.7 });
    } else { // coat
      top = stdMat(TX.coatTexture(), { roughness: 0.78 }); sleeve = top;
      bottom = stdMat(TX.pantsTexture('#101012', 44));
      shoeMat = new THREE.MeshStandardMaterial({ map: TX.leatherTexture('#120c0a'), roughness: 0.3, metalness: 0.15 });
      soleMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.8 });
    }
    // Tronco (lathe achatado em Z). Frente (+Z) fica no centro (u=0.5) da textura.
    const prof = [[0.25, -0.12], [0.255, 0.1], [0.27, 0.4], [0.292, 0.62], [0.298, 0.74], [0.25, 0.835], [0.13, 0.885], [0.09, 0.9]];
    const lathe = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 32, -Math.PI, Math.PI * 2);
    lathe.scale(1, 1, 0.75);
    add(clothMesh(lathe, top, this.torso, [0, 0, 0], [1.04, 1.01, 1.05]));
    // quadril/cintura da calça (raio menor que a barra do casaco)
    const hipGeo = new THREE.CylinderGeometry(0.215, 0.225, 0.2, 24); hipGeo.scale(1, 1, 0.78);
    add(clothMesh(hipGeo, bottom, this.pelvis, [0, -0.06, 0]));
    for (const s of ['L', 'R']) {
      const a = this.arm[s], l = this.leg[s];
      add(sphereCloth(0.098, sleeve, a.shoulder));
      add(tube(DIM.upperArm, 0.09, 0.083, sleeve, a.upper));
      add(sphereCloth(0.083, sleeve, a.elbow));
      add(tube(DIM.forearm - 0.03, 0.082, 0.077, sleeve, a.forearm));
      add(sphereCloth(0.105, bottom, l.hip));
      add(tube(DIM.thigh, 0.1, 0.088, bottom, l.thigh));
      add(sphereCloth(0.088, bottom, l.knee));
      add(tube(DIM.shin - 0.02, 0.085, 0.08, bottom, l.shin));
      // calçado: frente em +Z, sola em y = -0.07 (chão)
      const shoe = new THREE.CapsuleGeometry(0.062, 0.17, 4, 14); shoe.rotateX(Math.PI / 2); shoe.scale(1.15, 0.85, 1);
      add(clothMesh(shoe, shoeMat, l.foot, [0, -0.03, 0.07], [1.08, 1.12, 1.05]));
      add(clothMesh(new THREE.BoxGeometry(0.15, 0.028, 0.32), soleMat, l.foot, [0, -0.056, 0.07]));
    }
    const front = (geo, mat, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(0, y, z); this.torso.add(m); parts.push(m); return m; };
    if (kind === 'suit') {
      const shirt = new THREE.Shape(); shirt.moveTo(-0.1, 0.84); shirt.lineTo(0.1, 0.84); shirt.lineTo(0, 0.42); shirt.closePath();
      front(new THREE.ShapeGeometry(shirt), new THREE.MeshStandardMaterial({ color: 0xf0efe9, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0.226);
      const tie = new THREE.Shape(); tie.moveTo(-0.02, 0.8); tie.lineTo(0.02, 0.8); tie.lineTo(0.035, 0.5); tie.lineTo(0, 0.45); tie.lineTo(-0.035, 0.5); tie.closePath();
      front(new THREE.ShapeGeometry(tie), new THREE.MeshStandardMaterial({ color: 0x8a0c14, roughness: 0.35, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -4 }), 0, 0.229);
      for (const sx of [1, -1]) {
        const lap = new THREE.Shape(); lap.moveTo(sx * 0.1, 0.84); lap.lineTo(sx * 0.17, 0.8); lap.lineTo(sx * 0.06, 0.5); lap.lineTo(sx * 0.005, 0.42); lap.closePath();
        front(new THREE.ShapeGeometry(lap), new THREE.MeshStandardMaterial({ color: 0x0d0e12, roughness: 0.3, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3 }), 0, 0.228);
      }
      for (const y of [0.36, 0.24]) front(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.2 }), y, 0.205);
    } else if (kind === 'hoodie') {
      const hood = new THREE.TorusGeometry(0.16, 0.065, 10, 26); hood.rotateX(Math.PI / 2); hood.scale(1, 1, 0.85);
      add(clothMesh(hood, sleeve, this.torso, [0, 0.87, -0.03]));
      const lump = new THREE.SphereGeometry(0.17, 16, 12); lump.scale(1, 0.6, 0.6);
      add(clothMesh(lump, sleeve, this.torso, [0, 0.86, -0.2]));
      const cordMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.6 });
      for (const sx of [1, -1]) {
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.2, 6), cordMat); cord.position.set(sx * 0.05, 0.74, 0.23); this.torso.add(cord); parts.push(cord);
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.03, 6), cordMat); tip.position.set(sx * 0.05, 0.63, 0.232); this.torso.add(tip); parts.push(tip);
      }
    } else {
      const skirt = new THREE.CylinderGeometry(0.255, 0.43, 0.6, 28, 1, true, -Math.PI, Math.PI * 2);
      add(clothMesh(skirt, new THREE.MeshStandardMaterial({ map: TX.coatTexture(), roughness: 0.78, side: THREE.DoubleSide }), this.pelvis, [0, -0.33, 0], [1.03, 1.0, 1.03]));
      const gold = new THREE.MeshStandardMaterial({ color: 0xd8b04a, metalness: 1, roughness: 0.25 });
      for (const y of [0.55, 0.38, 0.2]) for (const sx of [1, -1]) front(new THREE.SphereGeometry(0.02, 10, 8), gold, y, 0.212).position.x = sx * 0.08;
      const belt = new THREE.CylinderGeometry(0.262, 0.262, 0.07, 28); belt.scale(1, 1, 0.77);
      front(belt, new THREE.MeshStandardMaterial({ color: 0x120a08, roughness: 0.4 }), 0.08, 0);
      front(new THREE.BoxGeometry(0.08, 0.06, 0.02), gold, 0.08, 0.205);
      const collar = new THREE.CylinderGeometry(0.17, 0.24, 0.16, 24, 1, true); collar.scale(1, 1, 0.8);
      const cm = front(collar, new THREE.MeshStandardMaterial({ map: TX.coatTexture(), roughness: 0.8, side: THREE.DoubleSide }), 0.87, -0.01);
      cm.castShadow = true;
    }
    return parts;
  }

  setOutfit(name) {
    this.currentOutfit = name;
    for (const k in this.outfits) for (const p of this.outfits[k]) p.visible = k === name;
  }

  // ---------------- Expressões ----------------
  // eyes: escala Y (1.3 = arregalado), mouth: neutral|smile|smirk|frown|open, brows: -1 bravo .. +1 preocupado,
  // look: [x,y] direção das pupilas (-1..1), blink: 0..1
  setExpression({ eyes = 1, mouth = 'neutral', brows = 0, look = [0, 0], blink = 0 } = {}) {
    const q = (v, st) => Math.round(v / st) * st;
    const ex = { eyes: q(eyes, 0.05), mouth, brows: q(brows, 0.05), look: [q(look[0], 0.1), q(look[1], 0.1)], blink: q(blink, 0.1) };
    this.expr = { eyes, mouth, brows, look, blink };
    const key = JSON.stringify(ex);
    if (key !== this._faceKey) { this._faceKey = key; this._drawFace(ex); }
  }


  // ---------------- Poses ----------------
  resetPose() {
    this.pelvis.position.set(0, DIM.pelvisY, 0); this.pelvis.rotation.set(0, 0, 0);
    this.torso.rotation.set(0, 0, 0); this.neck.rotation.set(0, 0, 0); this.head.rotation.set(0, 0, 0);
    for (const s of ['L', 'R']) {
      const a = this.arm[s], l = this.leg[s];
      a.shoulder.rotation.set(0.04, 0, a.side * 0.2); a.elbow.rotation.set(-0.15, 0, 0); a.hand.rotation.set(0, 0, 0);
      l.hip.rotation.set(0, 0, 0); l.knee.rotation.set(0.03, 0, 0); l.foot.rotation.set(-0.03, 0, 0);
    }
    this.ik.L = this.ik.R = false;
    this.setFingers(0.35);
  }

  setFingers(curl, side = null) {
    for (const s of side ? [side] : ['L', 'R']) {
      const a = this.arm[s];
      a.fingers.forEach((f, i) => { f.rotation.set(0, 0, -a.side * curl * (1 + i * 0.08)); });
      a.thumb.rotation.z = -a.side * curl * 0.5;
    }
  }

  idle(t, k = 1) {
    const b = Math.sin(t * 1.7);
    this.torso.rotation.x += 0.015 * b * k;
    this.neck.rotation.x -= 0.01 * b * k;
    for (const s of ['L', 'R']) this.arm[s].shoulder.rotation.z += this.arm[s].side * 0.02 * (1 + b) * k;
  }

  static strideLength(A) { return 4 * LEG_LEN * Math.sin(A); } // distância por ciclo completo (2 passos)

  // Ciclo de caminhada. phase deve vir da distância percorrida (sem deslizar o pé).
  updateWalk(phase, amp = 1) {
    if (amp <= 0) return;
    const A = 0.42 * amp, s = Math.sin(phase), c = Math.cos(phase);
    const L = this.leg.L, R = this.leg.R;
    L.hip.rotation.x = -A * s; R.hip.rotation.x = A * s;
    L.knee.rotation.x = 0.06 + 1.0 * amp * Math.max(0, c) ** 1.2;
    R.knee.rotation.x = 0.06 + 1.0 * amp * Math.max(0, -c) ** 1.2;
    for (const l of [L, R]) l.foot.rotation.x = -(l.hip.rotation.x + l.knee.rotation.x) * 0.85;
    this.pelvis.rotation.y = 0.08 * s * amp; this.torso.rotation.y = -0.12 * s * amp;
    this.pelvis.rotation.z = 0.03 * c * amp;
    if (!this.ik.L) { this.arm.L.shoulder.rotation.x = A * 0.9 * s; this.arm.L.elbow.rotation.x = -0.25 - 0.25 * amp * Math.max(0, -s); }
    if (!this.ik.R) { this.arm.R.shoulder.rotation.x = -A * 0.9 * s; this.arm.R.elbow.rotation.x = -0.25 - 0.25 * amp * Math.max(0, s); }
  }

  updateRun(phase, amp = 1) {
    const A = 0.72 * amp, s = Math.sin(phase), c = Math.cos(phase);
    const L = this.leg.L, R = this.leg.R;
    L.hip.rotation.x = -A * s - 0.15 * amp; R.hip.rotation.x = A * s - 0.15 * amp;
    L.knee.rotation.x = 0.25 + 1.75 * amp * Math.max(0, c);
    R.knee.rotation.x = 0.25 + 1.75 * amp * Math.max(0, -c);
    for (const l of [L, R]) l.foot.rotation.x = -(l.hip.rotation.x + l.knee.rotation.x) * 0.7;
    this.torso.rotation.x = 0.25 * amp; // tronco inclinado para frente
    this.neck.rotation.x = -0.18 * amp;
    this.pelvis.rotation.y = 0.12 * s * amp; this.torso.rotation.y = -0.2 * s * amp;
    if (!this.ik.L) { this.arm.L.shoulder.rotation.x = 0.85 * s * amp; this.arm.L.elbow.rotation.x = -1.45; }
    if (!this.ik.R) { this.arm.R.shoulder.rotation.x = -0.85 * s * amp; this.arm.R.elbow.rotation.x = -1.45; }
    this.setFingers(1.0);
  }

  // Ajoelhar: k=0 em pé, k=1 de joelhos. A altura da pelve é resolvida pelo contato com o chão.
  kneel(k) {
    for (const s of ['L', 'R']) {
      const l = this.leg[s];
      l.hip.rotation.x = -0.12 * k;
      l.knee.rotation.x = 1.62 * k;
      const comp = -(l.hip.rotation.x + l.knee.rotation.x);
      l.foot.rotation.x = THREE.MathUtils.lerp(comp, 2.75 + comp, k);
    }
  }

  setHead(yaw, pitch = 0) {
    this.head.rotation.y = clamp(yaw, -0.45, 0.45);
    this.neck.rotation.x = clamp(pitch, -0.5, 0.55);
  }

  // IK analítica de 2 ossos. target em espaço local do Torso. pole: para onde o antebraço dobra.
  solveArmLocal(side, target, pole = new THREE.Vector3(0, 0, 1)) {
    const a = this.arm[side], L1 = DIM.upperArm, L2 = DIM.forearm;
    const t = clampHandLocal(target.clone());
    const dir = t.sub(a.shoulder.position);
    const d = clamp(dir.length(), 0.12, L1 + L2 - 0.002); dir.normalize();
    const bend = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    const alpha = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    const y = dir.clone().negate();
    let z = pole.clone().sub(y.clone().multiplyScalar(pole.dot(y)));
    if (z.lengthSq() < 1e-6) z.set(0, 0, 1).sub(y.clone().multiplyScalar(y.z));
    z.normalize();
    const x = new THREE.Vector3().crossVectors(y, z).normalize();
    _m.makeBasis(x, y, z);
    a.shoulder.quaternion.setFromRotationMatrix(_m).multiply(_q.setFromAxisAngle(AX_X, alpha));
    a.elbow.rotation.set(-bend, 0, 0);
    this.ik[side] = true;
  }
  solveArmWorld(side, worldTarget, pole) {
    this.root.updateMatrixWorld(true);
    const local = this.torso.worldToLocal(worldTarget.clone());
    this.solveArmLocal(side, local, pole);
  }

  // ---------------- Anti-clipping ----------------
  applyAntiClipping() {
    for (const s of ['L', 'R']) {
      const a = this.arm[s], l = this.leg[s];
      if (!this.ik[s]) {
        if (a.side > 0) a.shoulder.rotation.z = Math.max(a.shoulder.rotation.z, 0.18);
        else a.shoulder.rotation.z = Math.min(a.shoulder.rotation.z, -0.18);
      }
      a.elbow.rotation.x = clamp(a.elbow.rotation.x, -2.1, 0);
      l.knee.rotation.x = clamp(l.knee.rotation.x, 0, 2.2);
    }
    this.head.rotation.y = clamp(this.head.rotation.y, -0.45, 0.45);
    // mãos FK não podem entrar no cilindro do tronco: abre o ombro até sair
    this.root.updateMatrixWorld(true);
    for (const s of ['L', 'R']) {
      if (this.ik[s]) continue;
      const a = this.arm[s];
      for (let i = 0; i < 8; i++) {
        a.hand.getWorldPosition(_v); this.torso.worldToLocal(_v);
        _v.y -= 0.08;
        const inside = _v.y > -0.25 && _v.y < DIM.spine && Math.hypot(_v.x, _v.z / 0.8) < 0.36;
        if (!inside) break;
        a.shoulder.rotation.z += a.side * 0.06; a.shoulder.updateMatrixWorld(true);
      }
    }
    this.applyGroundContact();
  }

  // Ajusta Pelvis.y para que o ponto mais baixo (sola, bico, joelho) fique exatamente em y=0.005.
  applyGroundContact(clearance = 0.005) {
    this.root.updateMatrixWorld(true);
    let minY = Infinity;
    const probe = (obj, x, y, z) => { _v.set(x, y, z); obj.localToWorld(_v); this.root.worldToLocal(_v); if (_v.y < minY) minY = _v.y; };
    for (const s of ['L', 'R']) {
      const l = this.leg[s];
      probe(l.foot, 0, -0.07, -0.08); probe(l.foot, 0, -0.07, 0.22); probe(l.foot, 0, 0.03, 0.2); probe(l.foot, 0, 0.02, -0.08);
      probe(l.knee, 0, 0, 0.09); probe(l.knee, 0, -0.09, 0);
    }
    this.pelvis.position.y += clearance - minY;
    this.root.updateMatrixWorld(true);
  }

  headWorld(out = new THREE.Vector3()) { return this.head.getWorldPosition(out); }
}
