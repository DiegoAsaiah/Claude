// Texturas procedurais (HTML5 Canvas -> THREE.CanvasTexture). Todas usam RNG com semente
// fixa, então são idênticas a cada execução (renderização determinística).
import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mk(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return { c, g: c.getContext('2d') };
}

export function tex(c, { repeat = [1, 1], color = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

function speckle(g, w, h, r, n, alpha, light = true, size = 1.5) {
  const v = light ? 255 : 0;
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(${v},${v},${v},${(alpha * r()).toFixed(3)})`;
    const s = size * (0.5 + r());
    g.fillRect(r() * w, r() * h, s, s);
  }
}

const cache = new Map();
function cached(key, fn) { if (!cache.has(key)) cache.set(key, fn()); return cache.get(key); }

// ---------- Tecidos ----------
export function suitTexture() {
  return cached('suit', () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(11);
    g.fillStyle = '#1b1d24'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(140,146,165,0.09)'; g.lineWidth = 1;
    for (let i = -H; i < W; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H, H); g.stroke(); }
    g.strokeStyle = 'rgba(175,180,198,0.25)'; g.lineWidth = 1.3;
    for (let x = 0; x < W; x += 32) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, H); g.stroke(); }
    speckle(g, W, H, r, 9000, 0.08, true, 1); speckle(g, W, H, r, 6000, 0.18, false, 1.2);
    return tex(c, { repeat: [2, 2] });
  });
}

export function hoodieTexture(print = false) {
  return cached('hoodie' + print, () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(print ? 21 : 22);
    g.fillStyle = '#3a4150'; g.fillRect(0, 0, W, H);
    speckle(g, W, H, r, 26000, 0.16, true, 1.4); speckle(g, W, H, r, 22000, 0.22, false, 1.4);
    // nervuras de malha verticais
    for (let x = 0; x < W; x += 3) { g.fillStyle = `rgba(0,0,0,${0.05 + 0.04 * (x % 6 === 0)})`; g.fillRect(x, 0, 1, H); }
    // punho/barra canelado
    g.fillStyle = '#2c323e'; g.fillRect(0, H - 40, W, 40);
    for (let x = 0; x < W; x += 6) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x, H - 40, 2, 40); }
    if (print) {
      const cx = W / 2;
      // bolso canguru
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.beginPath(); g.moveTo(cx - 95, H - 60); g.lineTo(cx - 70, H - 175); g.lineTo(cx + 70, H - 175); g.lineTo(cx + 95, H - 60); g.closePath(); g.fill();
      g.setLineDash([5, 4]); g.strokeStyle = 'rgba(220,220,230,0.5)'; g.lineWidth = 2; g.stroke(); g.setLineDash([]);
      // estampa
      g.fillStyle = '#e8e2d0'; g.font = '900 54px Arial Black, DejaVu Sans, sans-serif'; g.textAlign = 'center';
      g.fillText('10s', cx, 170);
      g.fillStyle = '#e0242b'; g.fillRect(cx - 60, 185, 120, 8);
      g.fillStyle = 'rgba(232,226,208,0.8)'; g.font = 'bold 18px DejaVu Sans, sans-serif'; g.fillText('NO REFUNDS', cx, 220);
      // dobras
      g.strokeStyle = 'rgba(0,0,0,0.15)'; g.lineWidth = 3;
      for (let i = 0; i < 6; i++) { g.beginPath(); const y = 260 + i * 30; g.moveTo(cx - 200 + r() * 40, y); g.quadraticCurveTo(cx, y + 20, cx + 200 - r() * 40, y + 5); g.stroke(); }
    }
    return tex(c);
  });
}

export function coatTexture() {
  return cached('coat', () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(31);
    g.fillStyle = '#a5101a'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,120,110,0.12)'; g.lineWidth = 2;
    for (let i = -H; i < W; i += 5) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H * 0.6, H); g.stroke(); }
    g.strokeStyle = 'rgba(60,0,0,0.18)';
    for (let i = -H; i < W; i += 7) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H * 0.6, H); g.stroke(); }
    speckle(g, W, H, r, 20000, 0.12, true, 1.2); speckle(g, W, H, r, 20000, 0.2, false, 1.5);
    return tex(c, { repeat: [2, 2] });
  });
}

export function pantsTexture(base = '#16171c', seed = 41) {
  return cached('pants' + base, () => {
    const W = 256, H = 256, { c, g } = mk(W, H), r = mulberry32(seed);
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    speckle(g, W, H, r, 9000, 0.1, true, 1); speckle(g, W, H, r, 9000, 0.2, false, 1);
    g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(W / 2 - 1, 0, 2, H); // vinco
    return tex(c, { repeat: [2, 2] });
  });
}

export function fabricBump() {
  return cached('bump', () => {
    const W = 256, H = 256, { c, g } = mk(W, H), r = mulberry32(51);
    g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
    speckle(g, W, H, r, 14000, 0.5, true, 1.5); speckle(g, W, H, r, 14000, 0.5, false, 1.5);
    return tex(c, { repeat: [4, 4], color: false });
  });
}

export function sneakerTexture(accent = '#d8262e') {
  return cached('sneaker' + accent, () => {
    const W = 256, H = 256, { c, g } = mk(W, H), r = mulberry32(61);
    g.fillStyle = '#f2f2ee'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#c9cac4'; g.beginPath(); g.ellipse(W * 0.5, H * 0.75, W * 0.6, H * 0.25, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = accent; g.lineWidth = 16; g.beginPath(); g.moveTo(10, H * 0.65); g.quadraticCurveTo(W * 0.5, H * 0.35, W - 10, H * 0.55); g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.25)';
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(r() * W, r() * H * 0.4, 1.4, 0, 7); g.fill(); }
    g.strokeStyle = '#222'; g.lineWidth = 3;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(W * 0.35, 20 + i * 14); g.lineTo(W * 0.65, 27 + i * 14); g.stroke(); }
    speckle(g, W, H, r, 3000, 0.08, false, 1);
    return tex(c);
  });
}

export function leatherTexture(base = '#1d1611') {
  return cached('leather' + base, () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(71);
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2500; i++) {
      g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 220 : 0},200,${0.05 * r()})`;
      g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 4, 0, 7); g.fill();
    }
    g.setLineDash([8, 6]); g.strokeStyle = 'rgba(210,180,140,0.55)'; g.lineWidth = 2.5;
    g.strokeRect(14, 14, W - 28, H - 28); g.setLineDash([]);
    return tex(c);
  });
}

// ---------- Cenários ----------
export function metalPanelTexture() {
  return cached('metalpanel', () => {
    const W = 1024, H = 1024, { c, g } = mk(W, H), r = mulberry32(81);
    g.fillStyle = '#8c949c'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y++) { g.fillStyle = `rgba(255,255,255,${0.06 * r()})`; g.fillRect(0, y, W, 1); g.fillStyle = `rgba(0,0,0,${0.08 * r()})`; g.fillRect(r() * W, y, r() * 300, 1); }
    g.strokeStyle = 'rgba(20,24,28,0.8)'; g.lineWidth = 4;
    for (let x = 0; x <= W; x += 256) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 512) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let x = 0; x < W; x += 256) for (let y = 0; y < H; y += 512) {
      for (const [dx, dy] of [[16, 16], [240, 16], [16, 496], [240, 496]]) {
        g.fillStyle = '#5c636b'; g.beginPath(); g.arc(x + dx, y + dy, 6, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.arc(x + dx - 2, y + dy - 2, 2, 0, 7); g.fill();
      }
    }
    return tex(c, { repeat: [3, 1] });
  });
}

export function depositBoxesTexture() {
  return cached('deposit', () => {
    const W = 1024, H = 512, { c, g } = mk(W, H), r = mulberry32(82);
    g.fillStyle = '#3c4148'; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 64) for (let y = 0; y < H; y += 48) {
      const v = 120 + r() * 40 | 0;
      g.fillStyle = `rgb(${v},${v + 6},${v + 12})`; g.fillRect(x + 3, y + 3, 58, 42);
      g.fillStyle = '#d9c48a'; g.fillRect(x + 26, y + 10, 12, 6);
      g.fillStyle = '#2a2e33'; g.beginPath(); g.arc(x + 32, y + 30, 4, 0, 7); g.fill();
    }
    return tex(c, { repeat: [2, 1] });
  });
}

export function concreteTexture(base = '#6a6d70', seed = 91) {
  return cached('concrete' + base, () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(seed);
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 300; i++) {
      const v = r() > 0.5 ? 255 : 0;
      const grd = g.createRadialGradient(0, 0, 0, 0, 0, 10 + r() * 60);
      grd.addColorStop(0, `rgba(${v},${v},${v},${0.06 * r()})`); grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.translate(r() * W, r() * H); g.fillStyle = grd; g.fillRect(-70, -70, 140, 140); g.restore();
    }
    speckle(g, W, H, r, 20000, 0.15, false, 1.3); speckle(g, W, H, r, 10000, 0.1, true, 1);
    return tex(c, { repeat: [4, 4] });
  });
}

export function tileTexture() {
  return cached('tile', () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(101);
    g.fillStyle = '#4a4f52'; g.fillRect(0, 0, W, H);
    for (let row = 0; row < 16; row++) for (let col = -1; col < 9; col++) {
      const x = col * 64 + (row % 2) * 32, y = row * 32, v = 205 + r() * 30 | 0;
      g.fillStyle = `rgb(${v},${v},${v - 8})`; g.fillRect(x + 2, y + 2, 60, 28);
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 4, y + 4, 56, 4);
    }
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, 'rgba(40,35,20,0.05)'); grd.addColorStop(1, 'rgba(40,30,10,0.45)');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(30,25,10,${0.15 * r()})`; g.fillRect(r() * W, r() * H * 0.5, 2 + r() * 3, 40 + r() * 200); }
    return tex(c, { repeat: [10, 2] });
  });
}

export function marbleTexture() {
  return cached('marble', () => {
    const W = 1024, H = 1024, { c, g } = mk(W, H), r = mulberry32(111);
    g.fillStyle = '#e9e6e1'; g.fillRect(0, 0, W, H);
    for (let v = 0; v < 40; v++) {
      let x = r() * W, y = r() * H, a = r() * Math.PI * 2;
      g.strokeStyle = `rgba(90,85,80,${0.1 + 0.25 * r()})`; g.lineWidth = 0.5 + r() * 2.5;
      g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 120; s++) { a += (r() - 0.5) * 0.5; x += Math.cos(a) * 6; y += Math.sin(a) * 6; g.lineTo(x, y); }
      g.stroke();
    }
    g.strokeStyle = 'rgba(60,60,60,0.25)'; g.lineWidth = 2;
    for (let i = 0; i <= W; i += 512) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, H); g.moveTo(0, i); g.lineTo(W, i); g.stroke(); }
    return tex(c, { repeat: [4, 3] });
  });
}

export function woodTexture(base = [120, 78, 45], seed = 121, herring = false) {
  return cached('wood' + base + herring, () => {
    const W = 1024, H = 1024, { c, g } = mk(W, H), r = mulberry32(seed);
    const pw = herring ? 64 : 128;
    for (let x = 0; x < W; x += pw) for (let y = 0; y < H; y += 256) {
      const k = 0.8 + r() * 0.35, oy = herring ? ((x / pw) % 2) * 128 : 0;
      g.fillStyle = `rgb(${base[0] * k | 0},${base[1] * k | 0},${base[2] * k | 0})`; g.fillRect(x, y + oy - 256, pw, 512);
      for (let l = 0; l < 14; l++) { g.strokeStyle = `rgba(40,20,5,${0.18 * r()})`; g.lineWidth = 1 + r() * 2; const lx = x + r() * pw; g.beginPath(); g.moveTo(lx, y + oy - 256); g.bezierCurveTo(lx + 8, y, lx - 8, y + 120, lx + 3, y + 256 + oy); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(x, y + oy, pw, 3); g.fillRect(x, 0, 2, H);
    }
    return tex(c, { repeat: [3, 3] });
  });
}

export function plasterTexture(base = '#8b8378') {
  return cached('plaster' + base, () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(131);
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    speckle(g, W, H, r, 30000, 0.06, true, 2); speckle(g, W, H, r, 30000, 0.08, false, 2);
    return tex(c, { repeat: [3, 2] });
  });
}

export function windowsTexture() {
  return cached('windows', () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(141);
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const cols = ['#ffd38a', '#ffe9c2', '#9fd3ff', '#ffb36b', '#ffffff'];
    for (let x = 0; x < W; x += 32) for (let y = 0; y < H; y += 32) {
      if (r() < 0.42) { g.fillStyle = cols[(r() * cols.length) | 0]; g.globalAlpha = 0.4 + r() * 0.6; g.fillRect(x + 6, y + 8, 20, 18); }
    }
    g.globalAlpha = 1;
    return tex(c);
  });
}

export function skyTexture() {
  return cached('sky', () => {
    const { c, g } = mk(16, 512), grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, '#04050c'); grd.addColorStop(0.55, '#141a3a'); grd.addColorStop(0.8, '#43285a'); grd.addColorStop(1, '#7a3a58');
    g.fillStyle = grd; g.fillRect(0, 0, 16, 512);
    const t = tex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  });
}

export function coneAlpha() {
  return cached('cone', () => {
    const { c, g } = mk(8, 256), grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, '#fff'); grd.addColorStop(0.4, '#666'); grd.addColorStop(1, '#000');
    g.fillStyle = grd; g.fillRect(0, 0, 8, 256);
    return tex(c, { color: false });
  });
}

export function spriteTexture(kind = 'dot') {
  return cached('sprite' + kind, () => {
    const { c, g } = mk(64, 64);
    if (kind === 'streak') {
      const grd = g.createLinearGradient(0, 0, 0, 64);
      grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.5, 'rgba(220,235,255,0.9)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(30, 0, 4, 64);
    } else {
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    }
    const t = new THREE.CanvasTexture(c); return t;
  });
}

export function hazardTexture() {
  return cached('hazard', () => {
    const { c, g } = mk(256, 64);
    g.fillStyle = '#e8b81c'; g.fillRect(0, 0, 256, 64);
    g.fillStyle = '#151515';
    for (let x = -64; x < 256; x += 48) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 24, 64); g.lineTo(x + 88, 0); g.lineTo(x + 64, 0); g.fill(); }
    return tex(c);
  });
}

export function textPanel(text, { w = 512, h = 128, bg = '#0b2', fg = '#fff', font = '900 72px Arial Black, DejaVu Sans, sans-serif' } = {}) {
  const { c, g } = mk(w, h);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 4);
  return tex(c);
}

export function paintingTexture() {
  return cached('painting', () => {
    const W = 512, H = 640, { c, g } = mk(W, H), r = mulberry32(151);
    g.fillStyle = '#efe7da'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) {
      g.fillStyle = ['#b3121b', '#1b1d24', '#d9a441', '#2c4a6b'][i % 4]; g.globalAlpha = 0.85;
      g.beginPath(); g.arc(r() * W, r() * H, 40 + r() * 140, 0, 7); g.fill();
    }
    g.globalAlpha = 1; return tex(c);
  });
}

export function rugTexture() {
  return cached('rug', () => {
    const W = 512, H = 512, { c, g } = mk(W, H), r = mulberry32(161);
    g.fillStyle = '#2a2430'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#a08a5a'; g.lineWidth = 6; g.strokeRect(24, 24, W - 48, H - 48); g.lineWidth = 2; g.strokeRect(44, 44, W - 88, H - 88);
    speckle(g, W, H, r, 30000, 0.15, true, 1.3);
    return tex(c);
  });
}
