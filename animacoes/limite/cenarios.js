// LIMITE EP.01 — cenários reutilizáveis (3D toon, luz cyberpunk: azul-acinzentado + neon verde/vermelho/amarelo; dourado só na Torre/escritório).
// Cada montador: monta<X>(THREE, opts) → { grupo, anima(t), pos:{...}, cam:{pos, alvo}, fundo, nevoa, ...extras }
// O personagem fica na origem olhando para +z (câmera em +z). Ver animacoes/limite/PASSAGEM.md.
const V = (T, x, y, z) => new T.Vector3(x, y, z);
const cl = (u, a = 0, b = 1) => Math.min(b, Math.max(a, u));
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

function kit(THREE, pai) {
  const gm = new THREE.DataTexture(new Uint8Array([110, 185, 255]), 3, 1, THREE.RedFormat); gm.needsUpdate = true;
  const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: gm, ...o });
  const preto = new THREE.MeshBasicMaterial({ color: '#07080c', side: THREE.BackSide });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  const obj = (geo, cor, p = pai, ol = .01) => { const m = new THREE.Mesh(geo, typeof cor === 'string' ? toon(cor) : cor); p.add(m);
    if (ol) { const o = new THREE.Mesh(geo, preto); o.scale.setScalar(1 + ol); m.add(o); } return m; };
  const caixa = (w, h, d, cor, x, y, z, p = pai, ol = .012) => { const m = obj(new THREE.BoxGeometry(w, h, d), cor, p, ol ? ol / Math.max(.3, Math.min(w, h, d)) : 0); m.position.set(x, y, z); return m; };
  const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { g, c }; return t; };
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  const plano = (w, h, mat, x, y, z, ry = 0, p = pai) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; p.add(m); return m; };
  // letreiro neon: placa escura com texto brilhante (canvas) + luz pontual da cor
  const neon = (txt, cor, larg, x, y, z, ry = 0, o = {}) => { const W = 1024, H = Math.round(1024 * (o.prop || .22)), linhas = txt.split('\n');
    const t = tex(W, H, g => { g.fillStyle = o.fundo || 'rgba(8,10,16,.92)'; g.fillRect(0, 0, W, H); g.strokeStyle = cor; g.lineWidth = 10; g.shadowColor = cor; g.shadowBlur = 24; g.strokeRect(14, 14, W - 28, H - 28);
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const lh = (H - 40) / linhas.length;
      linhas.forEach((l, i) => { let f = Math.min(lh * .78, 200); do { g.font = `900 ${f}px "Arial Black", Arial, sans-serif`; f -= 4; } while (g.measureText(l).width > W - 80);
        g.shadowBlur = 30; g.fillStyle = cor; g.fillText(l, W / 2, 20 + lh * (i + .52)); g.shadowBlur = 6; g.fillStyle = '#ffffff'; g.globalAlpha = .55; g.fillText(l, W / 2, 20 + lh * (i + .52)); g.globalAlpha = 1; }); });
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; pai.add(g);
    const alt = larg * H / W; const pl = new THREE.Mesh(new THREE.PlaneGeometry(larg, alt), basic('#ffffff', { map: t })); g.add(pl);
    caixa(larg + .08, alt + .08, .06, '#15171d', 0, 0, -.04, g, 0);
    const luz = new THREE.PointLight(cor, o.luz ?? 6, o.alcance ?? 6, 1.6); luz.position.set(0, 0, .6); g.add(luz);
    return { g, pl, luz, cor, pisca: (t, k = 1) => { const on = o.falha ? (hash(Math.floor(t * 9) + x * 3) > o.falha ? 1 : .25) : 1; pl.material.color.setScalar(.75 + .25 * on); luz.intensity = (o.luz ?? 6) * on * k; } }; };
  // chuva: segmentos caindo dentro de uma caixa
  const chuva = (n, x0, x1, y0, y1, z0, z1, cor = '#9fb4d8', vel = 9, comp = .28) => { const pos = new Float32Array(n * 6), base = [];
    for (let i = 0; i < n; i++) base.push([x0 + hash(i * 1.3) * (x1 - x0), hash(i * 2.7 + 1) * (y1 - y0), z0 + hash(i * 3.1 + 2) * (z1 - z0)]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const ls = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: .55, depthWrite: false })); ls.frustumCulled = false; pai.add(ls);
    const H = y1 - y0; return { ls, anima: t => { for (let i = 0; i < n; i++) { const [x, yb, z] = base[i]; const y = y0 + ((yb - t * vel) % H + H) % H;
      pos.set([x, y, z, x - .03, y + comp, z], i * 6); } geo.attributes.position.needsUpdate = true; } }; };
  // poça com reflexo falso (riscos verticais das cores dos letreiros)
  const poca = (w, d, x, z, cores) => { const t = tex(256, 256, g => { const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, 'rgba(20,28,44,.95)'); gr.addColorStop(1, 'rgba(20,28,44,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      cores.forEach((c, i) => { const xx = 40 + i * (176 / Math.max(1, cores.length - 1)); const l = g.createLinearGradient(0, 30, 0, 230); l.addColorStop(0, c); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.globalAlpha = .55; g.fillRect(xx - 10, 30, 20, 200); g.globalAlpha = 1; }); });
    const m = new THREE.Mesh(new THREE.CircleGeometry(.5, 32), basic('#ffffff', { map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.scale.set(w, d, 1); m.position.set(x, .006, z); pai.add(m);
    return m; };
  // fio caído entre dois pontos (catenária)
  const fio = (a, b, queda = .5, cor = '#0c0d10', r = .012) => { const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(new THREE.Vector3().lerpVectors(a, b, u).add(new THREE.Vector3(0, -queda * 4 * u * (1 - u), 0))); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 5), basic(cor)); pai.add(m); return { m, pts }; };
  return { gm, toon, basic, obj, caixa, tex, rep, plano, neon, chuva, poca, fio, preto };
}

// textura de blocos de concreto (os Cubos)
function texConcreto(K, base = '#4a505a', esc = '#30343c') { return K.tex(256, 256, g => { g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 400; i++) { g.fillStyle = hash(i) > .5 ? esc : '#5c636e'; g.globalAlpha = .25; g.fillRect(hash(i * 2) * 256, hash(i * 3) * 256, 3 + hash(i * 4) * 10, 2 + hash(i * 5) * 6); }
  g.globalAlpha = .6; g.fillStyle = '#1c2026'; for (let i = 0; i < 6; i++) { const x = hash(i * 9) * 256; g.fillRect(x, 0, 2 + hash(i) * 3, 256 * (.4 + hash(i * 7) * .6)); }
  g.globalAlpha = 1; g.strokeStyle = '#22262c'; g.lineWidth = 5; g.strokeRect(2, 2, 252, 252); }); }

// prédios da cidade ao fundo (janelas acesas), em anel/fileira
function cidade(THREE, K, pai, n, x0, x1, z, hMin, hMax, semente = 1) {
  const tj = K.tex(128, 256, g => { g.fillStyle = '#0d1018'; g.fillRect(0, 0, 128, 256); for (let y = 6; y < 256; y += 14) for (let x = 6; x < 128; x += 14) { const h = hash(x * 7 + y * 13 + semente);
    g.fillStyle = h > .78 ? '#ffd27a' : h > .7 ? '#7ad8ff' : h > .66 ? '#ff4a7a' : '#1a1f2a'; g.fillRect(x, y, 8, 9); } });
  for (let i = 0; i < n; i++) { const w = 2 + hash(i + semente) * 4, h = hMin + hash(i * 3 + semente) * (hMax - hMin), x = x0 + (i + .5) / n * (x1 - x0);
    const t = tj.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 4, h / 8);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 3), new THREE.MeshBasicMaterial({ map: t, color: '#9aa4b8' })); m.position.set(x, h / 2 - 2, z - hash(i * 5) * 8); pai.add(m); }
}

// Torre Áurea ao longe (dourada, furando as nuvens)
function torreLonge(THREE, K, pai, x, z, alt = 60, esc = 1) {
  const g = new THREE.Group(); g.position.set(x, -4, z); g.scale.setScalar(esc); pai.add(g);
  const tt = K.tex(128, 512, c => { const l = c.createLinearGradient(0, 0, 128, 0); l.addColorStop(0, '#7a5a12'); l.addColorStop(.5, '#ffd76a'); l.addColorStop(1, '#8a6414'); c.fillStyle = l; c.fillRect(0, 0, 128, 512);
    c.fillStyle = 'rgba(255,250,210,.9)'; for (let y = 4; y < 512; y += 10) for (let xx = 8; xx < 128; xx += 16) if (hash(xx + y * 3) > .35) c.fillRect(xx, y, 9, 4); });
  const corpo = new THREE.Mesh(new THREE.CylinderGeometry(alt * .045, alt * .09, alt, 8), new THREE.MeshBasicMaterial({ map: tt, fog: false })); corpo.position.y = alt / 2; g.add(corpo);
  const top = new THREE.Mesh(new THREE.ConeGeometry(alt * .045, alt * .22, 8), new THREE.MeshBasicMaterial({ color: '#ffe08a', fog: false })); top.position.y = alt * 1.11; g.add(top);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(alt * .16, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffcf4a', transparent: true, opacity: .18, depthWrite: false, fog: false })); halo.position.y = alt * .95; g.add(halo);
  return g;
}

// céu (esfera com degradê)
function ceu(THREE, K, pai, cima, meio, baixo, raio = 150) {
  const t = K.tex(16, 512, g => { const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, cima); l.addColorStop(.5, meio); l.addColorStop(1, baixo); g.fillStyle = l; g.fillRect(0, 0, 16, 512); });
  const m = new THREE.Mesh(new THREE.SphereGeometry(raio, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, depthWrite: false, fog: false })); pai.add(m); return m;
}

// ---------- drone de cobrança do Banco Áurea (olho vermelho, logo, hélices) ----------
export function criaDroneCobranca(THREE, opts = {}) {
  const g = new THREE.Group(), K = kit(THREE, g);
  const corpo = K.obj(new THREE.SphereGeometry(.16, 24, 16), '#2a2d36', g, .06); corpo.scale.set(1.25, .62, 1);
  const aro = K.obj(new THREE.TorusGeometry(.2, .022, 8, 32), '#c9a23a', g, .05); aro.rotation.x = Math.PI / 2;
  const olho = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), K.basic('#ff1a2a')); olho.position.set(0, -.01, .15); g.add(olho);
  const anel = new THREE.Mesh(new THREE.RingGeometry(.055, .07, 24), K.basic('#ff6a6a')); anel.position.set(0, -.01, .182); g.add(anel);
  const luz = new THREE.PointLight('#ff2a2a', 2.5, 3, 1.5); luz.position.set(0, -.02, .3); g.add(luz);
  const lt = K.tex(512, 128, c => { c.fillStyle = '#16181e'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#ffcf4a'; c.font = '900 72px "Arial Black", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BANCO ÁUREA', 256, 68); });
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(.3, .075), K.basic('#ffffff', { map: lt })); logo.position.set(0, .062, .105); logo.rotation.x = -.55; g.add(logo);
  const hel = [];
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { K.caixa(.14, .02, .02, '#22252c', x * .14, .02, z * .1, g, 0).rotation.y = x * z * .5;
    const h = new THREE.Mesh(new THREE.CircleGeometry(.075, 20), new THREE.MeshBasicMaterial({ color: '#c8d2e0', transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false })); h.rotation.x = -Math.PI / 2; h.position.set(x * .2, .045, z * .15); g.add(h); hel.push(h);
    const pa = K.caixa(.13, .004, .016, '#111', x * .2, .048, z * .15, g, 0); hel.push(pa); }
  // projeção (cone de luz + texto holográfico); projetar(texto|null, alvoLocal)
  const pt = K.tex(512, 160, () => {}); const proj = new THREE.Sprite(new THREE.SpriteMaterial({ map: pt, transparent: true, depthWrite: false })); proj.visible = false; proj.scale.set(.8, .25, 1); g.add(proj);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.35, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#ff2a3a', transparent: true, opacity: .12, side: THREE.DoubleSide, depthWrite: false })); cone.visible = false; g.add(cone);
  const projetar = (txt, alvo = null, cor = '#ff3a3a') => { proj.visible = cone.visible = !!txt; if (!txt) return; const c = pt.userData.g; c.clearRect(0, 0, 512, 160); c.fillStyle = 'rgba(30,0,4,.6)'; c.fillRect(6, 6, 500, 148); c.strokeStyle = cor; c.lineWidth = 6; c.strokeRect(8, 8, 496, 144);
    c.fillStyle = cor; c.shadowColor = cor; c.shadowBlur = 16; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = 100; do { c.font = `900 ${f}px "Arial Black", Arial, sans-serif`; f -= 4; } while (c.measureText(txt).width > 470); c.fillText(txt, 256, 84); c.shadowBlur = 0; pt.needsUpdate = true;
    const a = alvo || V(THREE, 0, -.4, 1.2); proj.position.copy(a); const d = a.length(); cone.scale.set(Math.max(.3, d * .35), d, Math.max(.3, d * .35)); cone.position.copy(a).multiplyScalar(.5); cone.quaternion.setFromUnitVectors(V(THREE, 0, -1, 0), a.clone().normalize()); };
  return { grupo: g, olho, luz, projetar, anima: (t, oscila = 1) => { hel.forEach((h, i) => h.rotation[i % 2 ? 'y' : 'z'] = t * 40 + i); g.children[0].position.y = 0; g.position.y += 0;
    corpo.position.y = Math.sin(t * 2.2) * .02 * oscila; olho.material.color.setRGB(1, .1 + .1 * Math.sin(t * 6), .15); luz.intensity = 2 + Math.sin(t * 6); } };
}

// ---------- urubu-drone (pássaro-máquina; cabeça vira) ----------
export function criaUrubuDrone(THREE) {
  const g = new THREE.Group(), K = kit(THREE, g);
  const corpo = K.obj(new THREE.SphereGeometry(.16, 16, 12), '#1c1d22', g, .06); corpo.scale.set(.8, .9, 1.3);
  const cab = new THREE.Group(); cab.position.set(0, .16, .14); g.add(cab);
  K.obj(new THREE.SphereGeometry(.07, 14, 10), '#3a2a2e', cab, .06);
  const bico = K.obj(new THREE.ConeGeometry(.03, .1, 8), '#8a8f98', cab, .05); bico.rotation.x = Math.PI / 2; bico.position.set(0, -.01, .09);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(.016, 8, 6), K.basic('#ff1a1a')); o.position.set(s * .045, .02, .045); cab.add(o); }
  const luz = new THREE.PointLight('#ff2020', 1.2, 1.5, 2); luz.position.set(0, .03, .15); cab.add(luz);
  const asas = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .11, .05, 0); g.add(a);
    const p = K.obj(new THREE.BoxGeometry(.32, .02, .26), '#16171b', a, .05); p.position.x = s * .16; p.rotation.z = s * -.25;
    for (let i = 0; i < 4; i++) K.caixa(.03, .012, .2, '#5a5e66', s * (.06 + i * .07), .012, -.02, a, 0).rotation.z = s * -.25; return a; });
  for (const s of [-1, 1]) { const p = K.obj(new THREE.CylinderGeometry(.012, .012, .14, 6), '#7a7e86', g, .05); p.position.set(s * .05, -.18, 0); }
  // anima(t, olharX, abreAsa)
  return { grupo: g, cabeca: cab, anima: (t, olhar = Math.sin(t * .7) * .8, asa = 0) => { cab.rotation.y = olhar; cab.rotation.z = Math.sin(t * 3.1) * .05; asas.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * (.1 + asa * (.8 + .4 * Math.sin(t * 14)))); } };
}

// ---------- T: fachada da Torre Áurea, andar 312 ----------
// opts.raios: [t, ...] instantes de relâmpago. Devolve corda(ponto) para ligar a corda da âncora ao guincho.
export function montaTorre(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo);
  const sky = ceu(THREE, K, grupo, '#0b0f1c', '#3a4660', '#8a93a8');
  const hemi = new THREE.HemisphereLight('#a8b8d8', '#3a3020', 1.2); grupo.add(hemi);
  const sol = new THREE.DirectionalLight('#ffe2a0', 1.4); sol.position.set(3, 5, 6); grupo.add(sol);
  const flash = new THREE.DirectionalLight('#dfe8ff', 0); flash.position.set(-6, 8, 4); grupo.add(flash);
  // vidro: painéis com reflexo (nuvens + cidade dourada) — o reflexo corre devagar
  const ref = K.tex(512, 512, g => { const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, '#141c30'); l.addColorStop(.55, '#3a4866'); l.addColorStop(.7, '#8a7440'); l.addColorStop(1, '#1c1e2a'); g.fillStyle = l; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(190,200,225,${.1 + hash(i) * .18})`; g.beginPath(); g.ellipse(hash(i * 2) * 512, 120 + hash(i * 3) * 200, 40 + hash(i * 4) * 90, 12 + hash(i * 5) * 20, 0, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(0, 512); g.lineTo(120, 0); g.lineTo(190, 0); g.lineTo(70, 512); g.fill(); });
  K.rep(ref, 1, 1);
  const vidroM = new THREE.MeshBasicMaterial({ map: ref, transparent: true, opacity: .82 });
  const fach = new THREE.Group(); fach.position.z = -.45; grupo.add(fach);
  const PW = 1.3, PH = 1.7, NX = 13, NY = 22;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), vidroM.clone()); m.material.map = ref.clone(); m.material.map.needsUpdate = true; m.material.map.wrapS = m.material.map.wrapT = THREE.RepeatWrapping;
    m.material.map.offset.set(i * .08, j * .05); m.material.map.repeat.set(.25, .25); m.position.set((i - NX / 2 + .5) * PW, (j - 10) * PH, 0); fach.add(m); }
  const mont = K.toon('#6a5220');
  for (let i = 0; i <= NX; i++) { const b = K.obj(new THREE.BoxGeometry(.05, NY * PH, .08), mont, fach, .08); b.position.set((i - NX / 2) * PW, (NY / 2 - 10.5) * PH, .04); }
  for (let j = 0; j <= NY; j++) { const b = K.obj(new THREE.BoxGeometry(NX * PW, .045, .08), mont, fach, .08); b.position.set(0, (j - 10.5) * PH, .04); }
  // interior: escritório dourado com silhuetas andando atrás do vidro
  const intM = K.tex(512, 256, g => { g.fillStyle = '#4a3a1c'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(255,214,120,.5)'; g.fillRect(i * 64 + 10, 20, 40, 8); } g.fillStyle = '#2a2010'; g.fillRect(0, 180, 512, 76); });
  const inter = K.plano(NX * PW, NY * PH, K.basic('#ffffff', { map: K.rep(intM, 4, 12) }), 0, (NY / 2 - 10.5) * PH, -2.2, 0, grupo);
  const silM = K.basic('#120e08');
  const silhuetas = [-3.5, -.6, 2.4, 4.8].map((x, i) => { const s = new THREE.Group(); s.position.set(x, -.85 + (i % 2) * PH * 1, -1.4); grupo.add(s);
    const c = new THREE.Mesh(new THREE.CapsuleGeometry(.17, .7, 4, 8), silM); c.position.y = .55; s.add(c); const h = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), silM); h.position.y = 1.15; s.add(h); return s; });
  // número do andar no montante
  const nt = K.tex(256, 128, g => { g.fillStyle = '#1a1408'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ffd76a'; g.font = '900 86px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('312', 128, 68); });
  K.plano(.36, .18, K.basic('#ffffff', { map: nt }), -.72, 1.86, -.36, 0, grupo);
  // nuvens abaixo (correm) e nuvens de tempestade ao fundo
  const nuvT = K.tex(256, 128, g => { for (let i = 0; i < 14; i++) { const gr = g.createRadialGradient(0, 0, 2, 0, 0, 50); gr.addColorStop(0, 'rgba(200,208,224,.9)'); gr.addColorStop(1, 'rgba(200,208,224,0)'); g.save(); g.translate(30 + hash(i) * 196, 50 + hash(i * 2) * 40); g.scale(1.6, 1); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.restore(); } });
  const nuvens = []; for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nuvT, transparent: true, depthWrite: false, color: i % 3 ? '#b8c0d0' : '#8a93a8', opacity: .9 })); const s = 6 + hash(i) * 8; sp.scale.set(s * 2, s, 1);
    sp.userData = { x0: -30 + hash(i * 3) * 60, y: -9 - hash(i * 5) * 8, z: 6 - hash(i * 7) * 30, v: .5 + hash(i * 9) }; grupo.add(sp); nuvens.push(sp); }
  const tempest = []; for (let i = 0; i < 10; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nuvT, transparent: true, depthWrite: false, color: '#3a4258', opacity: .95 })); sp.scale.set(40, 18, 1); sp.position.set(-60 + i * 13, 20 + hash(i) * 14, -70); grupo.add(sp); tempest.push(sp); }
  // relâmpago (raio quebrado ao fundo)
  const rp = [V(THREE, 14, 34, -60)]; for (let i = 0; i < 10; i++) { const p = rp[i]; rp.push(V(THREE, p.x + (hash(i * 4) - .5) * 5, p.y - 4, -60)); }
  const raio = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp, false, 'catmullrom', 0), 40, .25, 5), K.basic('#eef4ff', { transparent: true, opacity: 0 })); grupo.add(raio);
  // corda: da âncora (topo) até o guincho
  const ancora = V(THREE, -.12, 9, -.28); K.caixa(.4, .2, .25, '#5a5e66', ancora.x, ancora.y + .1, ancora.z - .05);
  const corda = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 8), K.toon('#d8d0b8')); grupo.add(corda);
  const ligaCorda = (p) => { const d = p.clone().sub(ancora); corda.scale.y = d.length(); corda.position.copy(ancora).addScaledVector(d, .5); corda.quaternion.setFromUnitVectors(V(THREE, 0, 1, 0), d.clone().normalize()); };
  ligaCorda(V(THREE, -.12, .78, .05));
  // drone de cobrança
  const drone = criaDroneCobranca(THREE); drone.grupo.position.set(.62, 1.72, .9); drone.grupo.rotation.y = -.5; grupo.add(drone.grupo);
  // chuva (vento lateral)
  const ch = K.chuva(1400, -6, 6, -6, 8, -.3, 6, '#b0c0e0', 11, .35); ch.ls.rotation.z = -.12;
  const raios = opts.raios || [3.2, 41.5];
  return { grupo, ancora, drone, corda: ligaCorda, silhuetas, raio, fundo: '#2a3450', nevoa: ['#5a6680', 30, 120],
    pos: { jussara: V(THREE, 0, 0, 0), vidro: -.45, ancora, drone: V(THREE, .62, 1.72, .9), andar312: V(THREE, -.72, 1.86, -.36) },
    cam: { pos: V(THREE, .2, 1.1, 4.0), alvo: V(THREE, 0, 1.0, 0) },
    anima(t) { const f = raios.reduce((a, r) => a + (t >= r ? Math.exp(-(t - r) * 7) * (1 + .6 * Math.sin((t - r) * 60)) : 0), 0);
      flash.intensity = f * 5; raio.material.opacity = cl(f); sky.material.color.setScalar(1 + f * 1.2); tempest.forEach(s => s.material.color.set('#3a4258').lerp(new THREE.Color('#c8d4ff'), cl(f * .8)));
      nuvens.forEach(s => { const u = s.userData; s.position.set(((u.x0 + t * u.v + 30) % 60 + 60) % 60 - 30, u.y, u.z); });
      fach.children.forEach((m, i) => { if (m.material.map && m.material.map.offset) m.material.map.offset.x = (i % NX) * .08 + t * .004; });
      silhuetas.forEach((s, i) => { s.position.x = -5 + ((i * 2.6 + t * (.3 + i * .07)) % 10); s.children[0].position.y = .55 + Math.abs(Math.sin(t * 4 + i)) * .02; });
      drone.anima(t); ch.anima(t); }
  };
}

// ---------- P: base da Torre (calçada dourada molhada, para o pouso da Jussara) ----------
export function montaBaseTorre(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo);
  ceu(THREE, K, grupo, '#0a0d18', '#1c2236', '#3a3450');
  grupo.add(new THREE.HemisphereLight('#9ab0d8', '#4a3a18', 1.1));
  const ouro = new THREE.PointLight('#ffc84a', 8, 12, 1.5); ouro.position.set(0, 3, -2); grupo.add(ouro);
  const pis = K.tex(256, 256, g => { g.fillStyle = '#8a6a2a'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c8a04a'; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
    for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(255,230,150,.35)'; g.fillRect(hash(i) * 256, hash(i * 2) * 256, 6, 60); } });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), K.toon('#ffffff', { map: K.rep(pis, 10, 10) })); chao.rotation.x = -Math.PI / 2; grupo.add(chao);
  for (let i = 0; i < 6; i++) K.poca(1 + hash(i) * 1.4, .6 + hash(i * 2) * .6, -3 + hash(i * 3) * 6, -1 + hash(i * 4) * 4, ['#ffd76a', '#ffe8a0', '#39ff7a']);
  // pé da torre: vidro escuro com montantes dourados e porta
  for (let i = -5; i <= 5; i++) { K.caixa(.12, 12, .2, '#c8a040', i * 1.3, 6, -3); if (i < 5) { const p = K.plano(1.2, 12, K.basic('#2a2a38', { transparent: true, opacity: .9 }), i * 1.3 + .65, 6, -3.05); } }
  const lt = K.tex(1024, 160, g => { g.fillStyle = '#ffd76a'; g.font = '900 120px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ffb020'; g.shadowBlur = 20; g.fillText('TORRE ÁUREA', 512, 86); });
  K.plano(5, .8, K.basic('#ffffff', { map: lt, transparent: true }), 0, 3.6, -2.9);
  const corda = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 20, 8), K.toon('#d8d0b8')); corda.position.set(-.12, 10.8, .05); grupo.add(corda);
  const ch = K.chuva(1000, -5, 5, 0, 8, -2, 5);
  return { grupo, corda, fundo: '#1c2236', nevoa: ['#2a2a3a', 10, 60], pos: { pouso: V(THREE, 0, 0, 0) }, cam: { pos: V(THREE, 0, 1.0, 3.4), alvo: V(THREE, 0, .8, 0) }, anima(t) { ch.anima(t); } };
}

// ---------- C: beco dos Cubos ----------
export function montaBeco(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo);
  ceu(THREE, K, grupo, '#05070d', '#141a28', '#2a3348');
  grupo.add(new THREE.HemisphereLight('#7a8cb0', '#1a1a24', .9));
  const lua = new THREE.DirectionalLight('#9ab0d8', .5); lua.position.set(-2, 6, 4); grupo.add(lua);
  // chão molhado
  const asf = K.tex(256, 256, g => { g.fillStyle = '#1e2230'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 500; i++) { g.fillStyle = hash(i) > .5 ? '#262b3a' : '#161a24'; g.fillRect(hash(i * 2) * 256, hash(i * 3) * 256, 3, 3); } g.strokeStyle = '#121520'; g.lineWidth = 3; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.stroke(); });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(6, 40), K.toon('#ffffff', { map: K.rep(asf, 3, 20) })); chao.rotation.x = -Math.PI / 2; chao.position.z = -16; grupo.add(chao);
  // paredes de blocos empilhados (os Cubos): cada lado é uma pilha irregular de caixas
  const conc = [texConcreto(K), texConcreto(K, '#565b64', '#383c44'), texConcreto(K, '#3e434c', '#2a2e36')];
  const janT = K.tex(64, 64, g => { g.fillStyle = '#0c0e14'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffcf7a'; g.fillRect(8, 8, 48, 48); g.fillStyle = '#0c0e14'; g.fillRect(30, 8, 4, 48); g.fillRect(8, 30, 48, 4); });
  const janelas = [];
  for (const s of [-1, 1]) for (let z = 3; z > -34; z -= 2.2) { let y = 0; const nivel = 3 + Math.floor(hash(z * 3 + s) * 3);
    for (let n = 0; n < nivel; n++) { const w = 1.6 + hash(z + n * 7 + s) * 1.2, h = 1.8 + hash(z * 2 + n) * .9, d = 2.1;
      const x = s * (1.9 + w / 2 + (hash(n * 5 + z + s * 3) - .5) * .5);
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), K.toon('#ffffff', { map: conc[(n + Math.round(z)) % 3] })); m.position.set(x, y + h / 2, z); grupo.add(m);
      const o = new THREE.Mesh(m.geometry, K.preto); o.scale.setScalar(1.008); m.add(o);
      if (hash(z * 7 + n * 3 + s) > .45) { const j = K.plano(.5, .5, K.basic('#ffffff', { map: janT }), x - s * (w / 2 + .005), y + h * .55, z + (hash(n + z) - .5) * .8, -s * Math.PI / 2); janelas.push(j); }
      y += h; } }
  // fios cruzando o beco + varais com roupa
  for (let i = 0; i < 12; i++) { const z = 2 - i * 2.8, y = 3.4 + hash(i) * 3; K.fio(V(THREE, -2.1, y, z), V(THREE, 2.1, y + (hash(i * 3) - .5), z - 1 + hash(i * 2) * 2), .4 + hash(i * 5) * .4); }
  const roupas = []; const cores = ['#c83a3a', '#3a7ac8', '#e8d24a', '#e8e4da', '#3aa86a', '#a83ac8'];
  for (let i = 0; i < 4; i++) { const z = -1.5 - i * 6, y = 3.1 + i * .3; K.fio(V(THREE, -2.1, y, z), V(THREE, 2.1, y, z), .25, '#2a2a30', .008);
    for (let k = 0; k < 5; k++) { const x = -1.5 + k * .75 + hash(i * 9 + k) * .2; const r = K.plano(.22, .3, K.toon(cores[(i + k) % 6], { side: THREE.DoubleSide }), x, y - .17 - .25 * 4 * ((x + 2.1) / 4.2) * (1 - (x + 2.1) / 4.2), z); roupas.push(r); } }
  // letreiros neon (texto PT legível)
  const L = [K.neon('CONSERTO\nDE CROMO', '#39ff7a', 1.3, -1.05, 2.7, -2.2, .25, { prop: .45, falha: .12, luz: 3 }),
    K.neon('ACEITA PIX NEURAL', '#ffe21a', 1.6, 1.0, 3.3, -4.2, -.25, { prop: .22, luz: 3 }),
    K.neon('CONSERTO DE CROMO\nIARA →', '#ffe21a', 1.8, .95, 2.3, -9, -.2, { prop: .32, luz: 5, alcance: 9 }),
    K.neon('BAR DO ZÉ', '#ff2a4a', 1.1, -1.35, 4.0, -6.5, .25, { prop: .3, falha: .3, luz: 3 }),
    K.neon('CHIP $ BARATO', '#2af0ff', 1.3, -1.3, 2.6, -13, .2, { prop: .25, luz: 3 })];
  // poças com reflexo dos letreiros
  const P = [[-.6, .8], [.7, -.8], [-.3, -3], [.9, -5.2], [-.8, -7.5], [.3, -10], [-.5, -13]].map(([x, z], i) => K.poca(.9 + hash(i) * .8, .6 + hash(i * 2) * .5, x, z, ['#39ff7a', '#ffe21a', '#ff2a4a', '#2af0ff'].slice(i % 2, i % 2 + 3)));
  // ar-condicionado + urubu-drone pousado
  K.caixa(.6, .4, .4, '#8a8f98', 1.95, 3.3, -2.2); const urubu = criaUrubuDrone(THREE); urubu.grupo.position.set(1.85, 3.72, -2.2); urubu.grupo.rotation.y = -1.2; grupo.add(urubu.grupo);
  // lixo / caixotes / poste de luz
  K.caixa(.6, .5, .5, '#3a5a3a', -1.5, .25, .4); K.caixa(.5, .4, .5, '#5a4a2a', -1.6, .7, .4); const lata = K.obj(new THREE.CylinderGeometry(.25, .22, .7, 14), '#2a4a6a'); lata.position.set(1.5, .35, -1.2);
  // Torre Áurea ao longe, no fim do beco
  const torre = torreLonge(THREE, K, grupo, 1.6, -230, 70, .7);
  const fill = new THREE.PointLight('#b8c8ff', 3, 9, 1.2); fill.position.set(0, 2.2, 3); grupo.add(fill);
  cidade(THREE, K, grupo, 10, -40, 40, -90, 10, 30, 3);
  const ch = K.chuva(1800, -2, 2, 0, 9, -16, 3.5);
  return { grupo, urubu, letreiros: L, torre, fundo: '#141a28', nevoa: ['#1a2234', 6, 70],
    pos: { kaua: V(THREE, 0, 0, 0), urubu: urubu.grupo.position.clone(), letreiroIara: V(THREE, .95, 2.3, -9), torre: V(THREE, 1.6, 40, -230), saida: V(THREE, 0, 0, -16) },
    cam: { pos: V(THREE, -.2, 1.15, 4.4), alvo: V(THREE, 0, 1.7, -3) },
    anima(t) { L.forEach(l => l.pisca(t)); urubu.anima(t); ch.anima(t); roupas.forEach((r, i) => r.rotation.x = Math.sin(t * 1.4 + i) * .15); } };
}

// ---------- V: viaduto ----------
export function montaViaduto(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo);
  ceu(THREE, K, grupo, '#05070d', '#1a2032', '#3a3a50');
  grupo.add(new THREE.HemisphereLight('#7a8cb0', '#1a1a24', 1.0));
  const pista = K.tex(256, 256, g => { g.fillStyle = '#1c2030'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 400; i++) { g.fillStyle = hash(i) > .5 ? '#242a3a' : '#141824'; g.fillRect(hash(i * 2) * 256, hash(i * 3) * 256, 3, 3); }
    g.fillStyle = '#e8d24a'; g.fillRect(0, 124, 256, 8); g.fillStyle = '#d8d8d8'; for (let x = 0; x < 256; x += 64) { g.fillRect(x, 60, 34, 5); g.fillRect(x, 192, 34, 5); } });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(80, .6, 8), [K.toon('#3a3e48'), K.toon('#3a3e48'), K.toon('#ffffff', { map: K.rep(pista, 10, 1) }), K.toon('#2a2e38'), K.toon('#3a3e48'), K.toon('#3a3e48')]); deck.position.set(0, -.3, -2.5); grupo.add(deck);
  const calc = K.caixa(80, .15, 1.6, '#4a4e58', 0, .075, 2.1, grupo, 0);
  for (let x = -40; x < 40; x += 1.2) { K.caixa(.06, .9, .06, '#6a6e78', x, .6, -6.4, grupo, 0); } K.caixa(80, .07, .08, '#8a8e98', 0, 1.05, -6.4, grupo, 0);
  for (let i = 0; i < 10; i++) { const x = -22.5 + i * 5; K.caixa(.12, 4.5, .12, '#2a2e36', x, 2.25, 2.5, grupo, 0); const l = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), K.basic('#ffe8b0')); l.position.set(x, 4.5, 2.3); grupo.add(l); const pl = new THREE.PointLight('#ffd890', 2.5, 6, 1.6); pl.position.set(x, 4.3, 2.2); grupo.add(pl); }
  // outdoor holográfico do Banco Áurea
  const out = new THREE.Group(); out.position.set(0, 5.6, -7); out.scale.setScalar(.72); grupo.add(out);
  K.caixa(.25, 6, .25, '#2a2e36', -2.6, -3.2, -.2, out); K.caixa(.25, 6, .25, '#2a2e36', 2.6, -3.2, -.2, out);
  const ot = K.tex(1024, 512, g => { const l = g.createLinearGradient(0, 0, 1024, 512); l.addColorStop(0, 'rgba(90,60,10,.75)'); l.addColorStop(1, 'rgba(30,20,6,.75)'); g.fillStyle = l; g.fillRect(0, 0, 1024, 512);
    g.strokeStyle = '#ffd76a'; g.lineWidth = 12; g.strokeRect(10, 10, 1004, 492); g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ffb020'; g.shadowBlur = 30; g.fillStyle = '#ffe08a';
    let f = 150; do { g.font = `900 ${f}px "Arial Black", Arial, sans-serif`; f -= 4; } while (g.measureText('BANCO ÁUREA').width > 940); g.fillText('BANCO ÁUREA', 512, 150); g.fillStyle = '#ffffff'; f = 86; do { g.font = `900 ${f}px "Arial Black", Arial, sans-serif`; f -= 4; } while (g.measureText('SEU LIMITE É O CÉU').width > 940); g.fillText('SEU LIMITE É O CÉU', 512, 320);
    g.fillStyle = '#ffd76a'; g.font = '700 44px Arial, sans-serif'; g.fillText('crédito neural em 1 piscada*', 512, 430); });
  const holo = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ map: ot, transparent: true, side: THREE.DoubleSide, depthWrite: false })); out.add(holo);
  const holoL = new THREE.PointLight('#ffc84a', 10, 14, 1.4); holoL.position.set(0, -1, 2); out.add(holoL);
  // cidade ao fundo + Torre
  cidade(THREE, K, grupo, 16, -60, 60, -30, 8, 28, 7); torreLonge(THREE, K, grupo, -30, -230, 80, .7);
  // carros nas duas mãos (sempre passando)
  const carros = []; const coresC = ['#c83a3a', '#3a5ac8', '#d8d8d8', '#2a2a2e', '#e8b02a', '#3aa86a'];
  for (let i = 0; i < 8; i++) { const c = new THREE.Group(); const mao = i % 2 ? 1 : -1; grupo.add(c);
    K.caixa(1.7, .4, .8, coresC[i % 6], 0, .35, 0, c); K.caixa(1, .32, .72, '#1a2030', -.1, .7, 0, c);
    for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(.07, 10), K.basic(s * mao > 0 ? '#fff6d0' : '#ff2a2a')); f.position.set(s * .86, .38, .25); f.rotation.y = s * Math.PI / 2; c.add(f); const f2 = f.clone(); f2.position.z = -.25; c.add(f2); }
    for (const [x, z] of [[.55, .4], [-.55, .4], [.55, -.4], [-.55, -.4]]) { const r = K.obj(new THREE.CylinderGeometry(.16, .16, .1, 12), '#111', c, 0); r.rotation.x = Math.PI / 2; r.position.set(x, .16, z); }
    c.userData = { mao, z: mao > 0 ? -.8 : -4.2, v: 7 + hash(i) * 5, x0: hash(i * 3) * 60 }; carros.push(c); }
  const ch = K.chuva(1500, -6, 6, 0, 9, -6, 4);
  return { grupo, holo, carros, fundo: '#1a2032', nevoa: ['#1e2436', 10, 90],
    pos: { kaua: V(THREE, 0, .15, 2.0), outdoor: V(THREE, 0, 5.6, -7) }, cam: { pos: V(THREE, .5, 1.0, 6.6), alvo: V(THREE, 0, 2.6, -2) },
    anima(t) { carros.forEach(c => { const u = c.userData; c.position.set(u.mao * (((u.x0 + t * u.v) % 60) - 30), 0, u.z); c.rotation.y = u.mao > 0 ? 0 : Math.PI; });
      holo.material.opacity = .85 + .15 * Math.sin(t * 13) * (hash(Math.floor(t * 4)) > .85 ? 1 : .2); holo.position.y = Math.sin(t * 1.3) * .03; ch.anima(t); } };
}

// ---------- B: borracharia da Dona Iara ----------
export function montaBorracharia(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo);
  grupo.add(new THREE.HemisphereLight('#c8d8c8', '#3a3020', .7));
  const parede = K.tex(256, 256, g => { g.fillStyle = '#6a7a6a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#3a4a3a'; g.fillRect(0, 150, 256, 106); for (let i = 0; i < 0; i++) { g.fillStyle = 'rgba(30,24,16,.12)'; g.fillRect(hash(i) * 256, hash(i * 2) * 256, 4 + hash(i * 3) * 30, 3 + hash(i * 4) * 40); } });
  const piso = K.tex(256, 256, g => { g.fillStyle = '#3a3a3e'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(10,10,10,.35)'; g.beginPath(); g.ellipse(hash(i) * 256, hash(i * 2) * 256, 10 + hash(i * 3) * 30, 6 + hash(i * 4) * 16, 0, 0, 7); g.fill(); } });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(8, 11), K.toon('#ffffff', { map: K.rep(piso, 3, 4) })); chao.rotation.x = -Math.PI / 2; chao.position.z = 2; grupo.add(chao);
  const pm = K.toon('#ffffff', { map: K.rep(parede, 3, 1), side: THREE.DoubleSide });
  K.plano(8, 3.4, pm, 0, 1.7, -3.5); K.plano(11, 3.4, pm, -4, 1.7, 2, Math.PI / 2); K.plano(11, 3.4, pm, 4, 1.7, 2, -Math.PI / 2);
  const teto = K.plano(8, 11, K.toon('#2a2c30', { side: THREE.DoubleSide }), 0, 3.4, 2); teto.rotation.x = Math.PI / 2;
  // lâmpadas fluorescentes (piscam)
  const lamps = [-1.6, 1.6].map((x, i) => { const tb = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.4, 10), K.basic('#e8fff0')); tb.rotation.z = Math.PI / 2; tb.position.set(x, 3.25, -1); grupo.add(tb);
    const l = new THREE.PointLight('#d8ffe8', 9, 10, 1.2); l.position.set(x, 3.0, -.2); grupo.add(l); return { tb, l, i }; });
  // pilhas de pneus
  const pneu = (x, z, n) => { for (let i = 0; i < n; i++) { const p = K.obj(new THREE.TorusGeometry(.32, .13, 10, 24), '#18181a', grupo, .03); p.rotation.x = Math.PI / 2; p.position.set(x + (hash(i + x) - .5) * .06, .13 + i * .26, z); } };
  pneu(-3.2, -2.6, 6); pneu(-2.4, -2.9, 4); pneu(-3.3, -1.6, 3); pneu(3.2, .9, 4);
  // elevador de carro virado mesa (tampo a .85)
  const mesa = new THREE.Group(); mesa.position.set(.9, 0, -1.6); mesa.rotation.y = -.15; grupo.add(mesa);
  K.caixa(2.0, .1, .8, '#c83a2a', 0, .85, 0, mesa); for (const s of [-1, 1]) { K.caixa(.15, .8, .15, '#8a8f98', s * .7, .4, 0, mesa); K.caixa(.4, .05, .7, '#3a3e46', s * .7, .02, 0, mesa); }
  K.caixa(1.9, .03, .7, '#3a3e46', 0, .915, 0, mesa, 0);
  // bancada no fundo com potes, rádio, caderno, peças militares
  K.caixa(3.6, .1, .7, '#6a4a2a', .4, 1.0, -3.1); for (const x of [-1.3, 2.1]) K.caixa(.1, 1, .6, '#4a3420', x, .5, -3.1);
  for (let i = 0; i < 7; i++) { const p = K.obj(new THREE.CylinderGeometry(.08, .08, .18 + hash(i) * .1, 12), K.toon(['#c8d8e8', '#e8c87a', '#a8e8b8'][i % 3], { transparent: true, opacity: .8 }), grupo, .04); p.position.set(-1.0 + i * .22, 1.15, -3.2); }
  const radio = K.caixa(.55, .3, .2, '#2a2a2e', 1.2, 1.2, -3.15); const dial = new THREE.Mesh(new THREE.CircleGeometry(.07, 16), K.basic('#ffb02a')); dial.position.set(1.05, 1.2, -3.04); grupo.add(dial);
  const caderno = K.caixa(.32, .03, .24, '#c8b88a', .1, 1.07, -2.95); caderno.rotation.y = .2;
  for (let i = 0; i < 3; i++) { const cx = K.caixa(.5, .28, .3, '#4a5a2a', -2.6 + i * .1, .14 + i * .28, -.3 + i * .05); }
  const ct = K.tex(256, 128, g => { g.fillStyle = '#4a5a2a'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#e8e0c8'; g.font = '900 44px Arial, sans-serif'; g.textAlign = 'center'; g.fillText('MUNIÇÃO', 128, 60); g.font = '700 26px monospace'; g.fillText('LOTE 0 · EB', 128, 100); });
  K.plano(.48, .24, K.basic('#ffffff', { map: ct }), -2.6, .14, -.14);
  const peca = K.obj(new THREE.CylinderGeometry(.06, .1, .5, 10), '#5a6040', grupo, .04); peca.rotation.z = 1.3; peca.position.set(1.8, 1.12, -3.0);
  // calendário com outra mão cromada (pin-up de prótese)
  const cal = K.tex(512, 720, g => { g.fillStyle = '#f0ece0'; g.fillRect(0, 0, 512, 720); g.fillStyle = '#1a2a4a'; g.fillRect(0, 0, 512, 380);
    g.fillStyle = '#c8ccd4'; g.beginPath(); g.ellipse(256, 230, 70, 90, 0, 0, 7); g.fill(); for (let i = 0; i < 4; i++) { g.fillRect(196 + i * 36, 60, 26, 110); } g.fillRect(140, 200, 60, 26);
    g.strokeStyle = '#5a6068'; g.lineWidth = 4; g.strokeRect(186, 140, 140, 4); g.fillStyle = '#5fd4ff'; g.beginPath(); g.arc(256, 240, 30, 0, 7); g.fill();
    g.fillStyle = '#ffd21a'; g.font = '900 46px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.fillText('CROMO & CIA', 256, 350);
    g.fillStyle = '#1a1a1a'; g.font = '900 40px Arial, sans-serif'; g.fillText('DEZEMBRO 2087', 256, 430); g.font = '700 28px monospace';
    for (let d = 0; d < 31; d++) g.fillText(String(d + 1), 60 + (d % 7) * 66, 490 + Math.floor(d / 7) * 50); });
  K.plano(.7, .98, K.toon('#ffffff', { map: cal }), -1.25, 1.95, -3.48);
  // cortina de tiras na entrada (lado direito)
  const tiras = []; for (let i = 0; i < 10; i++) { const tr = K.plano(.12, 2.2, K.toon('#8ab8c8', { transparent: true, opacity: .55, side: THREE.DoubleSide }), 3.97, 1.1, 1.4 + i * .14, -Math.PI / 2); tiras.push(tr); }
  const rt = K.tex(512, 128, g => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#1a1a1a'; g.font = '900 64px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BORRACHARIA', 256, 66); });
  K.plano(1.6, .4, K.toon('#ffffff', { map: rt }), 1.1, 2.9, -3.48);
  return { grupo, mesa, tiras, lamps, caderno, fundo: '#1a1c20', nevoa: ['#1a1c20', 8, 30],
    pos: { iara: V(THREE, -.7, 0, -1.0), kaua: V(THREE, .55, 0, .7), mesaTopo: V(THREE, .9, .93, -1.6), entrada: V(THREE, 3.9, 0, 2.0), caderno: V(THREE, .1, 1.09, -2.95), calendario: V(THREE, -1.25, 1.95, -3.48), radio: V(THREE, 1.2, 1.2, -3.15) },
    cam: { pos: V(THREE, 0, 1.45, 5.0), alvo: V(THREE, 0, 1.1, -1.2) },
    anima(t) { lamps.forEach(L => { const f = L.i === 1 && hash(Math.floor(t * 12)) > .82 ? .15 : 1; L.l.intensity = 9 * f; L.tb.material.color.setScalar(.35 + .65 * f); }); tiras.forEach((tr, i) => tr.rotation.z = Math.sin(t * 1.6 + i * .7) * .03); } };
}

// ---------- F: Baile do Buraco (sob o viaduto) ----------
export function montaBaile(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo), BPM = opts.bpm || 128;
  ceu(THREE, K, grupo, '#04050a', '#0c0f1a', '#1a1428');
  grupo.add(new THREE.HemisphereLight('#5a6a9a', '#1a1024', .8));
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), K.toon('#1a1c24')); chao.rotation.x = -Math.PI / 2; grupo.add(chao);
  // tabuleiro do viaduto por cima + pilares
  K.caixa(40, .8, 14, '#2a2e38', 0, 7.4, -4, grupo, 0); for (const x of [-6, 6]) for (const z of [-9, 1]) K.caixa(1, 7, 1, '#3a3e48', x, 3.5, z);
  // grafite no muro do fundo
  const gt = K.tex(1024, 512, g => { g.fillStyle = '#2a2c34'; g.fillRect(0, 0, 1024, 512); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.font = '900 104px "Arial Black", Arial, sans-serif'; for (const [txt, y, c] of [['O CÉU NÃO TEM', 150, '#ffe21a'], ['LIMITE,', 270, '#ff2a6a'], ['TEM DONO', 390, '#39ff7a']]) { g.lineWidth = 22; g.strokeStyle = '#111'; g.strokeText(txt, 512, y); g.fillStyle = c; g.fillText(txt, 512, y); }
    g.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 40; i++) g.fillRect(hash(i) * 1024, hash(i * 2) * 512, 3, 30 + hash(i * 3) * 60); });
  K.plano(5.2, 2.6, K.basic('#ffffff', { map: gt }), .1, 4.7, -10.5);
  K.caixa(30, 7, .4, '#24262e', 0, 3.5, -10.9, grupo, 0);
  // paredões de som (caixas que pulsam)
  const cones = [], paredoes = [];
  const pared = (x, z, ry) => { const p = new THREE.Group(); p.position.set(x, 0, z); p.rotation.y = ry; grupo.add(p); paredoes.push(p);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { K.caixa(1, .95, .8, '#16171c', (i - 1) * 1.02, .48 + j * .97, 0, p);
      const c = new THREE.Mesh(new THREE.CircleGeometry(.36, 24), K.toon('#2a2c34')); c.position.set((i - 1) * 1.02, .48 + j * .97, .41); p.add(c);
      const a = new THREE.Mesh(new THREE.RingGeometry(.36, .42, 24), K.basic(j % 2 ? '#39ff7a' : '#ff2a6a')); a.position.copy(c.position); a.position.z += .005; p.add(a); cones.push({ c, a, f: i + j }); }
    return p; };
  pared(-2.9, -4.6, .35); pared(2.9, -4.6, -.35);
  const topoNina = V(THREE, 2.9, 3.88, -4.6);
  // multidão em silhueta pulando
  const silM = K.basic('#07070c'); const povo = [];
  for (let i = 0; i < 70; i++) { const p = new THREE.Group(); const x = (hash(i) - .5) * 12, z = -1.5 - hash(i * 2) * 8; if (Math.abs(x) < .8 && z > -2.6) continue; p.position.set(x, 0, z); grupo.add(p);
    const c = new THREE.Mesh(new THREE.CapsuleGeometry(.2, .75, 4, 8), silM); c.position.y = .6; p.add(c); const h = new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 8), silM); h.position.y = 1.25; p.add(h);
    if (hash(i * 5) > .5) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .5, 3, 6), silM); b.position.set(.15, 1.4, 0); b.rotation.z = -.3; p.add(b); }
    p.userData = { f: hash(i * 7) * 6, a: .1 + hash(i * 9) * .15 }; povo.push(p); }
  // contraluz roxo/verde atrás da multidão
  const back = new THREE.PointLight('#8a3aff', 20, 18, 1.2); back.position.set(0, 2.5, -8); grupo.add(back);
  const verde = new THREE.PointLight('#39ff7a', 8, 14, 1.4); verde.position.set(-3, 5, -2); grupo.add(verde);
  // lasers verdes
  const lasers = []; for (let i = 0; i < 8; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 18, 5), K.basic('#39ff7a', { transparent: true, opacity: .75, depthWrite: false })); l.geometry.translate(0, 9, 0); l.position.set(i < 4 ? -5 : 5, 6.8, -8); grupo.add(l); lasers.push(l); }
  // névoa (sprites)
  const nt = K.tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(160,140,220,.35)'); r.addColorStop(1, 'rgba(160,140,220,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const nevoa = []; for (let i = 0; i < 18; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: nt, transparent: true, depthWrite: false })); s.scale.set(7, 3.5, 1); s.position.set((hash(i) - .5) * 14, .6 + hash(i * 2) * 1.6, -2 - hash(i * 3) * 8); grupo.add(s); nevoa.push(s); }
  // drones de ronda
  const drones = [0, 1, 2].map(i => { const d = criaDroneCobranca(THREE); d.grupo.scale.setScalar(1.5); grupo.add(d.grupo); return d; });
  return { grupo, drones, paredoes, povo, lasers, bpm: BPM, fundo: '#0c0f1a', nevoa: ['#120f1e', 8, 40],
    pos: { kaua: V(THREE, 0, 0, -1.2), nina: topoNina, paredaoNina: V(THREE, 2.9, 0, -4.6), grafite: V(THREE, .1, 4.7, -10.5) },
    cam: { pos: V(THREE, .2, 1.9, 6.4), alvo: V(THREE, .9, 2.5, -3) },
    batida: t => { const b = (t * BPM / 60) % 1; return Math.exp(-b * 6); },
    anima(t) { const b = (t * BPM / 60) % 1, k = Math.exp(-b * 6);
      cones.forEach(({ c, a, f }) => { const s = 1 + k * .14; c.scale.setScalar(s); a.scale.setScalar(s); a.material.color.setScalar(.5 + .5 * k); });
      povo.forEach(p => { const u = p.userData; p.position.y = Math.abs(Math.sin((t * BPM / 60 + u.f) * Math.PI)) * u.a; });
      lasers.forEach((l, i) => { l.rotation.z = (i < 4 ? -1 : 1) * (.3 + i % 4 * .25 + Math.sin(t * .8 + i) * .2); l.rotation.x = .5 + Math.sin(t * .6 + i * 2) * .3; l.visible = hash(Math.floor(t * BPM / 60) * 3 + i) > .25; });
      back.intensity = 14 + 10 * k; nevoa.forEach((s, i) => s.position.x += Math.sin(t * .2 + i) * .002);
      drones.forEach((d, i) => { const a = t * .35 + i * 2.1; if (!d.livre) { d.grupo.position.set(Math.cos(a) * 3.5, 5.2 + Math.sin(t + i) * .2, -4 + Math.sin(a) * 2.5); d.grupo.rotation.y = -a; } d.anima(t); }); } };
}

// ---------- E: escritório no topo da Torre ----------
export function montaEscritorio(THREE, opts = {}) {
  const grupo = new THREE.Group(), K = kit(THREE, grupo);
  grupo.add(new THREE.HemisphereLight('#ffe8b8', '#4a3a18', .9));
  const ouro = K.toon('#c8a040'), ouroE = K.toon('#8a6a24');
  const piso = K.tex(256, 256, g => { g.fillStyle = '#6a5020'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#d8b050'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256); g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 256); g.moveTo(256, 0); g.lineTo(0, 256); g.stroke(); });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), K.toon('#ffffff', { map: K.rep(piso, 7, 7) })); chao.rotation.x = -Math.PI / 2; grupo.add(chao);
  K.plano(14, 6, ouroE, 0, 3, -6); for (const s of [-1, 1]) K.plano(14, 6, ouroE, s * 5, 3, 0, -s * Math.PI / 2);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const c = K.obj(new THREE.CylinderGeometry(.22, .26, 6, 16), ouro, grupo, .02); c.position.set(s * 3.6, 3, -5 + i * 2.4); }
  // janelas laterais com nuvens e silhuetas atrás
  // tela grande com mapa (zoom configurável) e ponto UNIDADE ZERO
  const mapa = K.tex(1024, 1024, g => { g.fillStyle = '#04121a'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = '#1a6a8a'; g.lineWidth = 2;
    for (let i = 0; i < 1024; i += 32) { g.beginPath(); g.moveTo(i + hash(i) * 10, 0); g.lineTo(i, 1024); g.moveTo(0, i); g.lineTo(1024, i + hash(i * 2) * 10); g.stroke(); }
    g.strokeStyle = '#3ad8ff'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 600); g.bezierCurveTo(300, 500, 600, 700, 1024, 560); g.stroke();
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(58,216,255,.25)'; g.fillRect(hash(i) * 1000, hash(i * 2) * 1000, 20 + hash(i * 3) * 60, 20 + hash(i * 4) * 60); }
    g.fillStyle = '#ffd76a'; g.font = '700 30px monospace'; g.fillText('NOVA GUANABARA · SETOR CUBOS', 30, 50); });
  const tela = new THREE.Group(); tela.position.set(0, 3.1, -5.9); grupo.add(tela);
  K.caixa(7.4, 4.3, .2, '#2a2010', 0, 0, -.12, tela);
  const tm = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.9), K.basic('#ffffff', { map: mapa })); tela.add(tm);
  const ponto = new THREE.Mesh(new THREE.CircleGeometry(.12, 20), K.basic('#ff2a2a')); ponto.position.set(.3, -.4, .02); tela.add(ponto);
  const anel = new THREE.Mesh(new THREE.RingGeometry(.16, .2, 24), K.basic('#ff2a2a', { transparent: true })); anel.position.copy(ponto.position); tela.add(anel);
  const rot = K.tex(512, 96, g => { g.fillStyle = '#ff3a3a'; g.font = '900 64px "Arial Black", Arial, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('UNIDADE ZERO', 6, 50); });
  const rotulo = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .34), K.basic('#ffffff', { map: rot, transparent: true })); rotulo.position.set(1.45, -.15, .02); tela.add(rotulo);
  const telaL = new THREE.PointLight('#3ad8ff', 4, 8, 1.5); telaL.position.set(0, 2.5, -4); grupo.add(telaL);
  const lumes = [-2.4, 0, 2.4].map(x => { const l = new THREE.PointLight('#ffcf6a', 4, 8, 1.5); l.position.set(x, 5.6, -2); grupo.add(l); return l; });
  // mesa dourada simétrica
  K.caixa(3, .12, 1.1, ouro, 0, .9, -2.6); K.caixa(2.6, .8, .9, ouroE, 0, .45, -2.6);
  // silhueta sem rosto (de costas, respira)
  const silM = K.basic('#050403'); const sil = new THREE.Group(); sil.position.set(0, 0, -1.4); grupo.add(sil);
  const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(.26, .9, 6, 12), silM); corpo.position.y = .85; sil.add(corpo);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(.19, 16, 12), silM); cab.position.y = 1.62; sil.add(cab);
  const ombro = new THREE.Mesh(new THREE.CapsuleGeometry(.14, .55, 4, 8), silM); ombro.rotation.z = Math.PI / 2; ombro.position.y = 1.3; sil.add(ombro);
  const bracoT = new THREE.Group(); bracoT.position.set(.34, 1.3, 0); sil.add(bracoT); const bm = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .6, 4, 8), silM); bm.position.y = -.35; bracoT.add(bm);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(.1, .5, 4, 8), silM); p.position.set(s * .12, .3, 0); sil.add(p); }
  const z0 = { s: 1, x: 0, y: 0 };
  return { grupo, tela, ponto, silhueta: sil, bracoSilhueta: bracoT, fundo: '#2a2010', nevoa: ['#2a2010', 10, 40],
    pos: { silhueta: V(THREE, 0, 0, -1.4), tela: V(THREE, 0, 3.1, -5.9), ponto: V(THREE, .3, 2.7, -5.88) },
    cam: { pos: V(THREE, 0, 1.7, 6.5), alvo: V(THREE, 0, 2.3, -4) },
    // zoom(s, x, y): aproxima o mapa (s>1) centrado em (x,y) do mapa 0..1 — para o "zoom no beco"
    zoom(s = 1, x = .5, y = .5) { mapa.repeat.set(1 / s, 1 / s); mapa.offset.set(x - .5 / s, y - .5 / s); ponto.scale.setScalar(Math.min(3, s)); },
    anima(t, toque = 0) { const b = Math.sin(t * 1.4); corpo.scale.set(1 + b * .02, 1 + b * .012, 1 + b * .02); cab.position.y = 1.62 + b * .01;
      const on = Math.sin(t * 6) > -.2; ponto.material.color.set(on ? '#ff2a2a' : '#5a0a0a'); const f = (t * .8) % 1; anel.scale.setScalar(1 + f * 2); anel.material.opacity = 1 - f;
      bracoT.rotation.x = -toque * 1.3; bracoT.rotation.z = toque * .15; } };
}

export const MONTADORES = { T: montaTorre, P: montaBaseTorre, C: montaBeco, V: montaViaduto, B: montaBorracharia, F: montaBaile, E: montaEscritorio };
