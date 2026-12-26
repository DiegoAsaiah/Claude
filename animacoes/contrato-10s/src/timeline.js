// Orquestrador determinístico: tudo é função pura de t (0..61 s). Nenhum estado acumulado
// entre quadros, então qualquer quadro pode ser renderizado isoladamente e em qualquer ordem.
import * as THREE from 'three';
import { StickFigure } from './character.js';
import { CARRY, createCard } from './environments.js';

export const FPS = 60, DURATION = 61;
const { clamp, lerp } = THREE.MathUtils;
const sat = (x) => clamp(x, 0, 1);
const seg = (t, a, b) => sat((t - a) / (b - a));
const smooth = (x) => x * x * (3 - 2 * x);
const ease = (t, a, b) => smooth(seg(t, a, b));
const easeIO = (t, a, b) => { const x = seg(t, a, b); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const SCENES = [
  { caption: 'Uma maleta apareceu na minha porta. Com um botão... e uma regra.' },
  { caption: 'Eu tava pra ser despejado; li a regra duas vezes... e apertei. O dinheiro caiu na hora.' },
  { caption: 'No dia seguinte, a maleta acendeu sozinha. Tinha um nome no visor. O meu. Alguém tinha recebido a outra.' },
  { caption: 'Na terça, a vidraça explodiu.' },
  { caption: 'Na quarta, um carro sem motorista veio direto pra cima de mim.' },
  { caption: 'Aí eu li o verso. Só tem um jeito de sair: passar a maleta pra frente.' },
  { caption: 'Toquei a campainha... e fui embora.' },
  { caption: 'Então, se uma maleta aparecer na sua porta... não aperte.' },
];
const RED = ['10 milhões', 'despejado', 'o meu', 'explodiu', 'carro sem motorista', 'passar a maleta pra frente', 'não aperte', 'se você apertar esse botão', 'botão', 'contra você', 'golpe', 'estilhaçou', 'carro sem motorista', 'letras miúdas', 'desiste', 'desistir', 'inclusive o ar', 'outra maleta'];
const YELLOW = ['regra', 'apertei', 'dinheiro', 'nome', 'verso', 'campainha', 'na hora', 'dinheiro', 'cobertura', 'não desligou', 'duas pessoas', 'tudo', 'campainha', 'segunda-feira', 'terça', 'quarta', 'entregador'];

// ---------------------------------------------------------------- Legendas
// Trechos em que a narração está falando (segundos globais), medidos de narracao/voz.wav.
const VOICED = [[[0.16, 2.26], [3.04, 3.84], [4.86, 5.53]], [[6.54, 9.84], [10.82, 11.35], [12.3, 13.52]], [[16.79, 17.52], [18.12, 19.43], [20.45, 21.77], [23.0, 23.27], [24.38, 25.83]], [[27.53, 28.2], [28.6, 29.79]], [[33.78, 36.82]], [[40.76, 41.88], [42.91, 43.28], [43.89, 44.66], [45.38, 46.59]], [[49.53, 50.43], [51.41, 51.9]], [[55.55, 55.9], [56.76, 58.43], [59.14, 59.81]]];
const norm = (w) => w.toLowerCase().replace(/[.,…!?'"“”—:;]/g, '');
class Subtitles {
  constructor(el, titleEl) {
    this.el = el; this.titleEl = titleEl; this.last = '';
    this.data = SCENES.map((s, si) => {
      const words = s.caption.split(/\s+/).filter((w) => w !== '—');
      const n = words.map(norm), color = words.map(() => '');
      for (const [list, cls] of [[YELLOW, 'ky'], [RED, 'kr']]) for (const ph of list) {
        const p = ph.split(' ');
        for (let i = 0; i + p.length <= n.length; i++) if (p.every((w, k) => n[i + k] === w)) for (let k = 0; k < p.length; k++) color[i + k] = cls;
      }
      // orações (terminam em pontuação) ↔ trechos falados do VOICED; se a contagem não bater, junta as pausas menores
      const clauses = []; let cl = [];
      words.forEach((w, i) => { cl.push(i); if (/[.,…?:!]['"]?$/.test(w)) { clauses.push(cl); cl = []; } });
      if (cl.length) clauses.push(cl);
      while (clauses.length > VOICED[si].length) { // mais orações que trechos de voz: junta o par mais curto
        let bi = 0, bl = 1e9; for (let i = 0; i < clauses.length - 1; i++) { const l = clauses[i].length + clauses[i + 1].length; if (l < bl) { bl = l; bi = i; } }
        clauses.splice(bi, 2, clauses[bi].concat(clauses[bi + 1]));
      }
      // cada fim de oração vai para a pausa da voz mais próxima (pela proporção de letras); dentro da oração
      // as palavras correm só pelo tempo falado, pulando pausas internas
      const iv = VOICED[si], wt = (i) => words[i].length + 1;
      const totW = words.reduce((a, _, i) => a + wt(i), 0), totV = iv.reduce((a, [x, y]) => a + y - x, 0);
      const cumV = []; { let a = 0; iv.forEach(([x, y]) => { a += y - x; cumV.push(a / totV); }); }
      const cut = []; let gi = 0, cw = 0; // cut[k] = índice do último trecho da oração k
      clauses.forEach((c, ci) => {
        cw += c.reduce((a, i) => a + wt(i), 0);
        if (ci === clauses.length - 1) { cut.push(iv.length - 1); return; }
        const left = clauses.length - 1 - ci; let best = gi, bd = 9;
        for (let g = gi; g <= iv.length - 1 - left; g++) { const d = Math.abs(cumV[g] - cw / totW); if (d < bd) { bd = d; best = g; } }
        cut.push(best); gi = best + 1;
      });
      const wStart = [], wEnd = [], timed = [];
      let first = 0;
      clauses.forEach((c, ci) => {
        const sub = iv.slice(first, cut[ci] + 1); first = cut[ci] + 1;
        const sp = sub.reduce((a, [x, y]) => a + y - x, 0), tot = c.reduce((a, i) => a + wt(i), 0);
        const at = (u) => { let r = u * sp; for (const [x, y] of sub) { if (r <= y - x + 1e-6) return x + r; r -= y - x; } return sub[sub.length - 1][1]; };
        let acc = 0;
        c.forEach((i) => { wStart[i] = at(acc / tot + 1e-4); acc += wt(i); wEnd[i] = at(acc / tot); });
        // blocos de até 4 palavras, quebrando também onde a voz pausa
        let blk = [];
        const flush = () => { if (blk.length) timed.push({ idx: blk, a: wStart[blk[0]], b: wEnd[blk[blk.length - 1]] }); blk = []; };
        c.forEach((i, k) => { const left = c.length - k; const full = blk.length >= 4 || (blk.length >= 3 && left === 2); if (blk.length && !(left === 1 && blk.length < 5 && wStart[i] - wEnd[blk[blk.length - 1]] <= 0.15) && (full || wStart[i] - wEnd[blk[blk.length - 1]] > 0.15)) flush(); blk.push(i); });
        flush();
      });
      // fica na tela até o próximo bloco, mas some 0,4 s depois de falar se vier uma pausa longa
      timed.forEach((o, k) => { const nx = timed[k + 1]; o.show = nx && nx.a - o.b < 0.6 ? nx.a : o.b + 0.4; });
            return { words, color, timed, wStart };
    });
  }
  update(t) {
    let html = '';
    let sc = -1;
    for (let k = 0; k < VOICED.length; k++) if (t >= VOICED[k][0][0] - 0.05) sc = k;
    if (sc >= 0) {
      const d = this.data[sc], ch = d.timed.find((c) => t >= c.a - 0.05 && t < c.show);
      if (ch) {
        // palavra ativa = a que a voz está falando agora
        let active = 0; ch.idx.forEach((i, k) => { if (t >= d.wStart[i] - 0.03) active = k; });
        const pop = Math.min(1, (t - ch.a) / 0.12);
        html = `<div class="chunk" style="transform:scale(${(0.86 + 0.14 * pop).toFixed(3)})">` + ch.idx.map((i, k) =>
          `<span class="w ${d.color[i]} ${k === active ? 'on' : ''} ${k > active ? 'next' : ''}">${d.words[i].replace(/['"]/g, '')}</span>`).join(' ') + '</div>';
      }
    }
    if (html !== this.last) { this.el.innerHTML = html; this.last = html; }
    const ta = t < 3 ? Math.min(1, t / 0.3) * (1 - ease(t, 2.3, 3)) : 0;
    this.titleEl.style.opacity = ta.toFixed(3);
  }
}

// ---------------------------------------------------------------- Caminhada integrada (pés sem deslizar)
// segs: [{t0,t1,from,to}] em uma coordenada escalar. Velocidade com rampas suaves; fase = distância / passada.
function walkIntegrate(segs, tau, A = 0.42, ramp = 0.4) {
  let pos = segs[0].from, phase = 0, amp = 0, dir = Math.sign(segs[0].to - segs[0].from) || 1;
  const dt = 1 / 240;
  for (const s of segs) {
    if (tau <= s.t0) break;
    const dur = s.t1 - s.t0, dist = s.to - s.from, sgn = Math.sign(dist) || 1;
    const vNom = Math.abs(dist) / (dur - ramp);
    const env = (x) => smooth(sat(x / ramp)) * smooth(sat((dur - x) / ramp));
    const end = Math.min(tau, s.t1) - s.t0;
    let x = 0, p = s.from;
    while (x < end - 1e-9) {
      const h = Math.min(dt, end - x), e = env(x + h / 2);
      const v = vNom * e, stride = StickFigure.strideLength(A * Math.max(e, 0.02));
      p += sgn * v * h; phase += 2 * Math.PI * v * h / stride; x += h;
    }
    pos = end >= dur ? s.to : p; amp = tau < s.t1 ? env(end) : 0; dir = sgn;
  }
  return { pos, phase, amp, dir };
}

// ---------------------------------------------------------------- Câmera
function shake(t, amp) {
  return V(Math.sin(t * 11.3) * 0.6 + Math.sin(t * 23.7) * 0.4, Math.sin(t * 13.9 + 1) * 0.6 + Math.sin(t * 31.1) * 0.3, Math.sin(t * 9.1 + 2) * 0.5).multiplyScalar(amp);
}
function keyCam(keys, t) { // keys: [{t, p:V, l:V, fov}] interpolação cúbica suave entre chaves
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) { const k = easeIO(t, a.t, b.t); return { p: a.p.clone().lerp(b.p, k), l: a.l.clone().lerp(b.l, k), fov: lerp(a.fov, b.fov, k) }; }
  }
  return keys[keys.length - 1];
}

export class Timeline {
  constructor(ctx) {
    Object.assign(this, ctx);
    this.subs = new Subtitles(ctx.subsEl, ctx.titleEl);
    this.caseA = ctx.cases[0]; this.caseB = ctx.cases[1];
    this.card = createCard(); this.scene.add(this.card);
    this.camTarget = new THREE.Vector3();
  }

  setCam(p, l, fov = 35, roll = 0) {
    const c = this.camera; c.position.copy(p); c.up.set(Math.sin(roll), Math.cos(roll), 0); c.lookAt(l);
    if (c.fov !== fov) { c.fov = fov; c.updateProjectionMatrix(); }
  }
  // Plano detalhe da placa + botão, idêntico no quadro 0 e no fim (loop perfeito).
  caseCloseCam(caseObj) {
    caseObj.updateMatrixWorld(true);
    const btn = caseObj.userData.api.buttonWorld(new THREE.Vector3());
    const q = caseObj.getWorldQuaternion(new THREE.Quaternion());
    const p = V(0, 0.95, 0.85).applyQuaternion(q).add(btn);
    return { p, l: btn.clone().add(V(0, 0.1, -0.2).applyQuaternion(q)), fov: 40 };
  }
  attach(obj, parent) { if (obj.parent !== parent) parent.add(obj); }
  // A maleta na porta do corredor (mesma posição na cena 1 e no fim = loop)
  placeDoorCase(C) {
    const H = this.envs.hall.userData;
    this.attach(C, this.envs.hall); C.position.set(H.doorX, 0.002, H.wallZ + 0.75); C.rotation.set(0, 0, 0);
  }
  // Câmera olhando de frente para um objeto plano (lê o texto do cartão)
  readCam(obj, dist, fov = 30) {
    obj.updateMatrixWorld(true);
    const c = obj.getWorldPosition(new THREE.Vector3());
    const n = V(0, 0, 1).applyQuaternion(obj.getWorldQuaternion(new THREE.Quaternion()));
    return { p: c.clone().addScaledVector(n, dist), l: c, fov };
  }

  update(t) {
    t = clamp(t, 0, DURATION - 1e-6);
    const { hero, villain, fx } = this;
    hero.resetPose(); villain.resetPose(); hero.head.visible = true;
    villain.root.visible = false; hero.root.visible = true;
    this.caseB.visible = false; this.caseA.visible = true; this.card.visible = false;
    for (const C of [this.caseA, this.caseB]) { const a = C.userData.api; a.press(0); a.setDisplay(''); a.setLed(0); a.setGlow(0.6); }
    fx.uniforms.uTime.value = t; fx.uniforms.uFlash.value = 0; fx.uniforms.uFade.value = 0; fx.uniforms.uRedPulse.value = 0; fx.uniforms.uGrain.value = 0.045;
    this.bloom.strength = 0.75;
    if (t < 6) this.scene1(t);
    else if (t < 16) this.scene2(t - 6);
    else if (t < 27) this.scene3(t - 16);
    else if (t < 33) this.scene4a(t - 27);
    else if (t < 40) this.scene4b(t - 33);
    else if (t < 48) this.scene5(t - 40);
    else this.scene6(t - 48);
    hero.applyAntiClipping(); if (villain.root.visible) villain.applyAntiClipping();
    this.scene.updateMatrixWorld(true);
    if (this._camFn) this._camFn();
    this.subs.update(t);
  }

  // ======================================================= CENA 1 — A maleta na porta (0–6 s)
  scene1(t) {
    const { hero, envs } = this, A = this.caseA, api = A.userData.api, H = envs.hall.userData;
    envs.show('hall'); envs.update('hall', t); H.setDoor(1, 0.04);
    H.bellLed.material.color.setRGB(0.2, 1, 0.3);
    this.placeDoorCase(A); api.setOpen(1); api.setGlow(0.5);
    // ele saiu do apartamento e se ajoelhou diante da maleta
    hero.setOutfit('hoodie');
    hero.root.position.set(A.position.x, 0, A.position.z - 0.78); hero.root.rotation.set(0, 0, 0);
    hero.kneel(1); hero.torso.rotation.x = 0.28; hero.idle(t, 0.4);
    hero.solveArmLocal('L', V(0.3, 0.32, 0.36), V(-0.4, 0.2, 1)); hero.solveArmLocal('R', V(-0.3, 0.32, 0.36), V(0.4, 0.2, 1));
    hero.setFingers(0.5);
    const up = easeIO(t, 4.5, 5.2); // ergue o rosto para a câmera em "e uma regra"
    hero.setHead(0, lerp(0.5, 0.05, up));
    hero.setExpression({ eyes: lerp(1.05, 1.25, up), mouth: up > 0.5 ? 'open' : 'frown', brows: lerp(0.4, 0.8, up), look: [0, 0], blink: t > 2.8 && t < 2.92 ? 1 : 0 });
    this._camFn = () => {
      const close = this.caseCloseCam(A), hp = hero.headWorld(new THREE.Vector3());
      const keys = [
        { t: 0, ...close },
        { t: 2.2, p: close.p.clone().add(V(0.05, 0.1, 0.2)), l: close.l, fov: 40 },
        { t: 4.4, p: V(A.position.x + 1.6, 2.1, A.position.z + 4.2), l: V(A.position.x, 1.2, A.position.z - 0.6), fov: 40 },
        { t: 6, p: V(A.position.x + 0.8, hp.y - 0.1, A.position.z + 3.7), l: hp.clone().add(V(0, -0.3, 0)), fov: 38 },
      ];
      const c = keyCam(keys, t);
      this.setCam(c.p.clone().add(shake(t, 0.004 * ease(t, 2, 3))), c.l, c.fov);
    };
  }

  // ======================================================= CENA 2 — Despejo e o botão (6–16 s)
  scene2(tau) {
    const { hero, envs, fx } = this, A = this.caseA, api = A.userData.api, E = envs.apartment.userData;
    envs.show('apartment'); envs.update('apartment', tau);
    hero.setOutfit('hoodie'); hero.root.position.set(0, 0, -0.12); hero.root.rotation.set(0, 0, 0);
    this.attach(A, envs.apartment); A.position.copy(E.tableTop).add(V(0, 0.003, 0)); A.rotation.set(0, Math.PI, 0); api.setOpen(1);
    // lê a regra (cabeça baixa), aperta em "e apertei" (5,0 s), celular acende em "o dinheiro" (6,3 s)
    const lean = 0.3 * ease(tau, 1.6, 2.6) * (1 - ease(tau, 7.4, 8.4));
    hero.torso.rotation.x = lean; hero.idle(tau, 0.6);
    const reach = ease(tau, 4.3, 4.9) * (1 - ease(tau, 5.6, 6.3));
    const press = ease(tau, 4.85, 5.0) * (1 - ease(tau, 5.35, 5.55));
    api.press(press); api.setGlow(0.75 + press);
    if (press > 0.5) fx.uniforms.uFlash.value = 0.15 * press;
    if (reach > 0.001) {
      this.scene.updateMatrixWorld(true);
      const btn = api.buttonWorld(new THREE.Vector3());
      const hover = btn.clone().add(V(0.02, 0.17 - 0.12 * ease(tau, 4.6, 4.95) - 0.012 * press, -0.03));
      const rest = hero.torso.localToWorld(V(-0.44, 0.02, 0.1));
      hero.solveArmWorld('R', rest.lerp(hover, reach), V(0.3, 0.3, 1));
      hero.setFingers(0.3, 'R');
    }
    E.setPhone(tau > 6.3 ? 1 : 0);
    const happy = ease(tau, 7.6, 8.4);
    hero.setHead(0.06 * Math.sin(tau * 0.8) * happy, lerp(0.05, 0.5, ease(tau, 1.6, 2.4)) * (1 - ease(tau, 6.0, 6.6)) + 0.38 * ease(tau, 6.0, 6.6) * (1 - happy));
    hero.setExpression({ eyes: tau > 6.3 ? lerp(1.3, 1.1, happy) : 1, mouth: happy > 0.5 ? 'smile' : tau > 6.4 ? 'open' : 'frown', brows: happy > 0.5 ? 0 : 0.6, look: [0, 0], blink: (tau % 3.3) < 0.1 ? 1 : 0 });
    if (happy > 0) { // braços para cima, comemorando
      hero.solveArmLocal('L', V(0.44, 0.02, 0.08).lerp(V(0.5, 1.75, 0.15), happy), V(-1, 0, 0.3));
      if (reach < 0.01) hero.solveArmLocal('R', V(-0.44, 0.02, 0.08).lerp(V(-0.5, 1.75, 0.15), happy), V(1, 0, 0.3));
      hero.setFingers(lerp(0.3, 1.1, happy));
    }
    this._camFn = () => {
      const hp = hero.headWorld(new THREE.Vector3()), btn = api.buttonWorld(new THREE.Vector3());
      const ph = E.phone.getWorldPosition(new THREE.Vector3());
      let c;
      if (tau < 1.6) { const k = easeIO(tau, 0, 1.6); c = { p: V(-0.5 + 0.03 * k, lerp(1.3, 1.18, k), 1.12), l: V(-0.52, 0.78, 0.72), fov: lerp(34, 30, k) }; }
      else if (tau < 4.3) { const k = ease(tau, 1.6, 4.3); c = { p: V(lerp(2.5, 2.2, k), 2.5, lerp(3.8, 3.4, k)), l: V(0, 1.6, 0.2), fov: 40 }; }
      else if (tau < 6.1) c = { p: V(2.6, 1.45, 1.3), l: btn.clone().add(V(-0.3, 0.3, 0)), fov: 40 };
      else if (tau < 7.6) { const k = ease(tau, 6.1, 7.6); c = { p: ph.clone().add(V(0.02, lerp(0.42, 0.34, k), 0.12)), l: ph, fov: 34 }; }
      else { const k = easeIO(tau, 7.6, 10); c = { p: V(0.4, lerp(2.2, 2.4, k), lerp(5.0, 4.5, k)), l: V(0, 2.0, 0), fov: 42 }; }
      this.setCam(c.p.add(shake(tau, 0.005)), c.l, c.fov);
    };
  }

  // ======================================================= CENA 3 — O nome no visor (16–27 s)
  scene3(tau) {
    const { hero, envs, fx } = this, A = this.caseA, api = A.userData.api, E = envs.penthouse.userData;
    envs.show('penthouse'); envs.update('penthouse', tau); E.setGlass(-5); E.lamp.intensity = 22; E.pend.intensity = 8;
    hero.setOutfit('suit');
    const SIDE = V(2.7, 0.92, -2.6);
    this.attach(A, envs.penthouse); A.position.copy(SIDE); A.rotation.set(0, -Math.PI / 2, 0); api.setOpen(1);
    // acende sozinha em "acendeu sozinha" (2,1 s); nome em "tinha um nome" (4,5 s)
    const on = ease(tau, 2.1, 2.4);
    api.setLed(on * (Math.sin(tau * 8) > 0 ? 1 : 0.3)); api.setGlow(0.3 + 0.7 * on);
    if (tau > 2.1) api.setDisplay(tau < 4.5 ? (Math.floor(tau * 6) % 2 ? '- - -' : ' - - ') : 'MARCOS', true);
    // olhando a cidade -> vira para a maleta -> se aproxima -> recua com medo
    const turn = easeIO(tau, 2.4, 3.2);
    const w = walkIntegrate([{ t0: 3.0, t1: 4.4, from: 0.6, to: 1.95 }, { t0: 8.5, t1: 9.6, from: 1.95, to: 1.35 }], tau, 0.3);
    hero.root.position.set(w.pos, 0, -2.6); hero.root.rotation.set(0, lerp(Math.PI, Math.PI / 2, turn) + (tau > 8.5 ? 0 : 0), 0);
    hero.updateWalk(w.phase, w.amp); hero.idle(tau, 1 - w.amp);
    const look = ease(tau, 4.4, 5.0) * (1 - ease(tau, 7.0, 7.6));
    hero.torso.rotation.x = 0.22 * look;
    const scared = ease(tau, 6.9, 7.3);
    const around = ease(tau, 8.6, 9.2);
    hero.setHead(around * 0.42 * Math.sin((tau - 8.6) * 2.2), 0.5 * look);
    hero.setExpression({ eyes: lerp(1, 1.3, scared), mouth: scared > 0.5 ? 'open' : 'neutral', brows: lerp(0, 0.9, scared), look: [0, 0], blink: (tau > 1.2 && tau < 1.3) ? 1 : 0 });
    this.bloom.strength = 0.8;
    this._camFn = () => {
      const hp = hero.headWorld(new THREE.Vector3()), disp = api.displayWorld(new THREE.Vector3());
      let c;
      if (tau < 2.0) { const k = easeIO(tau, 0, 2.0); c = { p: V(lerp(3.3, 3.0, k), 2.6, lerp(2.6, 2.2, k)), l: V(0.6, 2.2, -3.4), fov: 42 }; }
      else if (tau < 4.4) { const k = ease(tau, 2.0, 4.4); c = { p: SIDE.clone().add(V(lerp(-1.0, -0.85, k), 0.85, 1.0)), l: SIDE.clone().add(V(0, 0.15, 0)), fov: 38 }; }
      else if (tau < 6.6) { const k = ease(tau, 4.4, 6.6); c = { p: disp.clone().add(V(lerp(-0.8, -0.65, k), 0.1, 0.04)), l: disp, fov: 34 }; }
      else if (tau < 8.4) c = { p: V(hp.x + 3.0, hp.y + 0.1, -1.3), l: hp.clone().add(V(0, -0.2, 0)), fov: 38 };
      else { const k = easeIO(tau, 8.4, 11); c = { p: V(lerp(-1.6, -2.0, k), 2.6, lerp(2.2, 2.7, k)), l: V(1.4, 1.8, -2.6), fov: 42 }; }
      this.setCam(c.p.add(shake(tau, 0.004)), c.l, c.fov);
    };
  }

  // ======================================================= CENA 4a — A vidraça explode (27–33 s)
  scene4a(tau) {
    const { hero, envs, fx } = this, A = this.caseA, api = A.userData.api, E = envs.penthouse.userData;
    envs.show('penthouse'); envs.update('penthouse', tau + 11);
    const BOOM = 2.3; // "explodiu" ≈ 29,3 s
    E.setGlass(tau - BOOM); E.lamp.intensity = 22; E.pend.intensity = 8;
    hero.setOutfit('suit');
    this.attach(A, envs.penthouse); A.position.set(2.7, 0.921, -2.6); A.rotation.set(0, -Math.PI / 2, 0); api.setOpen(1); api.setDisplay('MARCOS', true); api.setGlow(0.9);
    // de costas para a vidraça, olhando a maleta; ouve o estalo, vira; explode; se joga no chão
    hero.root.position.set(1.0, 0, -2.2); hero.root.rotation.set(0, lerp(Math.PI / 2, Math.PI * 0.85, easeIO(tau, 1.5, 2.0)) - (Math.PI * 0.85 + 0.25) * easeIO(tau, BOOM, BOOM + 0.4), 0);
    hero.idle(tau, 0.6);
    const duck = easeIO(tau, BOOM + 0.05, BOOM + 0.55);
    hero.kneel(duck); hero.torso.rotation.x = 0.55 * duck;
    if (duck > 0) {
      hero.solveArmLocal('L', V(0.44, 0.02, 0.08).lerp(V(0.25, 1.62, 0.32), duck), V(-1, 0.2, 0.4));
      hero.solveArmLocal('R', V(-0.44, 0.02, 0.08).lerp(V(-0.25, 1.62, 0.32), duck), V(1, 0.2, 0.4));
      hero.setFingers(0.4);
    }
    const peek = ease(tau, 4.2, 4.8);
    hero.setHead(-0.3 * peek, lerp(0.05, 0.35, duck) - 0.3 * peek);
    hero.setExpression({ eyes: tau > 1.6 ? 1.3 : 1.05, mouth: tau > 1.6 ? 'open' : 'neutral', brows: tau > 1.6 ? 1 : 0.3, look: [0, 0] });
    const dt = tau - BOOM;
    if (dt >= 0) fx.uniforms.uFlash.value = Math.max(0, 0.3 - dt * 1.5);
    this.bloom.strength = 0.85;
    this._camFn = () => {
      const hp = hero.headWorld(new THREE.Vector3());
      let c, sh = 0.004;
      if (tau < BOOM + 0.6) { const k = ease(tau, 0, BOOM); c = { p: V(lerp(3.8, 3.5, k), 2.3, lerp(2.8, 2.4, k)), l: V(0.2, 2.0, -3.6), fov: 46 }; }
      else c = { p: V(-1.9, 1.0, 2.3), l: V(0.6, 1.0, -2.8), fov: 48 };
      if (dt > 0) sh += 0.06 * Math.exp(-dt * 3);
      this.setCam(c.p.add(shake(tau * 1.3, sh)), c.l, c.fov);
    };
  }

  // ======================================================= CENA 4b — O carro sem motorista (33–40 s)
  scene4b(tau) {
    const { hero, envs, fx } = this, A = this.caseA, api = A.userData.api, E = envs.street.userData, car = E.car;
    envs.show('street'); envs.update('street', tau);
    hero.setOutfit('suit');
    // anda para a câmera levando a maleta
    const w = walkIntegrate([{ t0: 0, t1: 2.6, from: -1.6, to: 0.8 }], tau, 0.4);
    const LIGHT = 1.0, GO = 2.0, DIVE = 3.25; // faróis 34,0 · acelera 35,0 · pulo 36,25
    // carro: parado com faróis apagados, acende, acelera reto pela faixa x = -0.3
    const zc = tau < GO ? -9 : -9 + 0.5 * 7.66 * (tau - GO) ** 2;
    car.position.set(-0.3, 0, zc); car.visible = zc < 30;
    car.userData.setLights(ease(tau, LIGHT, LIGHT + 0.15));
    for (const wh of car.userData.wheels) wh.rotation.x = -(zc + 9) / 0.34;
    // queda: encolhe com os braços no rosto -> salto com braços abertos -> bate de lado, quica, fica caído -> ergue-se no cotovelo
    const dive = easeIO(tau, DIVE, DIVE + 0.45), LAND = DIVE + 0.45;
    const x = lerp(-0.15, 1.85, dive);
    const td = tau - LAND, landed = td > 0;
    const bounce = landed ? 0.22 * Math.abs(Math.sin(td * 9)) * Math.exp(-td * 6) : 0;
    const settle = landed ? 1 - Math.exp(-td * 7) * Math.cos(td * 11) : 0; // rola de lado com rebote
    const rise = ease(tau, 5.3, 6.6); // apoia no cotovelo e olha o carro sumindo
    const lieRoll = 1.38 * settle - 0.45 * rise;
    hero.root.position.set(x - 0.25 * settle, 0.35 * Math.sin(Math.PI * dive) + (0.3 + 0.12 * rise) * settle + bounce, tau < DIVE ? w.pos : 0.8);
    const turnBack = easeIO(tau, 1.5, 2.1);
    hero.root.rotation.set(0.15 * settle, lerp(0, -0.45, dive), -0.6 * Math.sin(Math.PI * dive) + lieRoll);
    if (tau < DIVE) { hero.updateWalk(w.phase, w.amp); hero.idle(tau, 1 - w.amp); }
    const flinch = ease(tau, 2.75, 3.15) * (1 - dive);
    hero.kneel(0.55 * ease(tau, DIVE, DIVE + 0.25) * (1 - settle) + (0.42 + 0.1 * Math.sin(td * 2)) * settle * (landed ? 1 : 0) + 0.25 * flinch);
    hero.torso.rotation.y += 0.35 * turnBack * (1 - dive);
    hero.torso.rotation.x += 0.25 * flinch + 0.35 * Math.sin(Math.PI * dive) + 0.2 * settle * (1 - rise);
    const air = Math.sin(Math.PI * dive);
    if (flinch > 0.001 || air > 0.001 || landed) {
      const armL = V(0.44, 0.02, 0.08), armR = V(-0.44, 0.02, 0.08);
      armL.lerp(V(0.22, 1.2, 0.5), flinch).lerp(V(0.85, 1.35, 0.15), air);
      armR.lerp(V(-0.22, 1.2, 0.5), flinch).lerp(V(-0.85, 1.35, 0.15), air);
      if (landed) { // braço de baixo esticado no chão, o de cima mole; depois empurra o chão
        const k = Math.min(1, settle);
        armL.lerp(V(0.75, 0.75 + 0.05 * Math.sin(td * 3), 0.55), k).lerp(V(0.55, -0.15, 0.45), rise);
        armR.lerp(V(-0.4, 0.25, 0.45), k);
      }
      hero.solveArmLocal('L', armL, V(-1, -0.3, 0.4)); hero.solveArmLocal('R', armR, V(1, -0.3, 0.4));
      hero.setFingers(landed ? 0.55 : 0.2);
    }
    hero.setHead(0.45 * turnBack * (1 - dive) - 0.4 * rise, -0.05 - 0.3 * flinch * 0 + (landed ? 0.35 * (1 - rise) : 0) - 0.15 * rise);
    // maleta: na mão até o pulo, depois cai no chão
    if (tau < DIVE) { this.attach(A, hero.arm.R.hand); CARRY.hand(A); }
    else { this.attach(A, envs.street); const k = easeIO(tau, DIVE, DIVE + 0.5); A.position.set(lerp(0.2, 0.9, k), 0.002 + 0.9 * Math.sin(Math.PI * k) * (1 - k * 0.6), lerp(0.9, 1.6, k)); A.rotation.set(0, 0.6, Math.PI / 2 - 0.05); }
    api.setOpen(0);
    const fear = ease(tau, 1.6, 1.9);
    hero.setExpression({ eyes: lerp(1, 1.3, fear), mouth: fear > 0.5 ? 'open' : 'neutral', brows: lerp(0.2, 1, fear), look: [0, 0], blink: (tau > LAND && tau < LAND + 0.35) || (tau > 5.0 && tau < 5.1) ? 1 : 0 });
    this.bloom.strength = 0.9;
    this._camFn = () => {
      const hp = hero.headWorld(new THREE.Vector3());
      let c, sh = 0.005;
      if (tau < 1.5) c = { p: V(0.8, 2.4, 6.5), l: V(-0.1, 1.8, -2), fov: 42 };
      else if (tau < 2.6) c = { p: V(-1.7, 2.9, w.pos + 2.6), l: V(0.2, 1.4, -12), fov: 44 }; // por cima do ombro: faróis no fundo
      else if (tau < 4.1) { c = { p: V(3.1, 0.9, 6.0), l: V(-0.4, 1.0, -3), fov: 50 }; sh = 0.012 + 0.05 * Math.exp(-((tau - 3.6) ** 2) * 12); }
      else { const k = easeIO(tau, 4.1, 7); c = { p: V(lerp(0.1, 0.4, k), lerp(2.7, 2.4, k), lerp(5.6, 5.0, k)), l: V(0.55, 0.55, 0.8), fov: 50 }; }
      this.setCam(c.p.add(shake(tau * 1.5, sh)), c.l, c.fov);
    };
  }

  // ======================================================= CENA 5 — O verso do cartão (40–48 s)
  scene5(tau) {
    const { hero, envs, fx } = this, A = this.caseA, api = A.userData.api, E = envs.penthouse.userData, card = this.card;
    envs.show('penthouse'); envs.update('penthouse', tau + 30); E.setGlass(30);
    E.lamp.intensity = 4; E.pend.intensity = 2;
    hero.setOutfit('suit');
    this.attach(A, envs.penthouse); A.position.set(2.7, 0.921, -2.6); A.rotation.set(0, -Math.PI / 2, 0);
    api.setOpen(1 - easeIO(tau, 6.3, 7.3)); api.setDisplay('MARCOS', true);
    hero.root.position.set(1.95, 0, -2.6); hero.root.rotation.set(0, Math.PI / 2, 0); hero.idle(tau, 0.5);
    // segura o cartão à frente do peito e vira (frente -> verso) em "li o verso"
    card.visible = true; this.attach(card, hero.torso);
    const flip = easeIO(tau, 0.6, 1.5);
    card.position.set(0, 0.62, 0.42); card.rotation.set(-0.35, Math.PI + Math.PI * flip, 0); // frente voltada para ele, depois o verso
    hero.solveArmLocal('L', V(0.1, 0.55, 0.38), V(-0.6, -0.4, 0.5)); hero.solveArmLocal('R', V(-0.1, 0.55, 0.38), V(0.6, -0.4, 0.5));
    hero.setFingers(0.8);
    const decide = ease(tau, 5.0, 5.6);
    hero.setHead(0, lerp(0.42, 0.1, decide));
    hero.setExpression({ eyes: lerp(1.15, 0.85, decide), mouth: decide > 0.5 ? 'frown' : 'neutral', brows: lerp(0.6, -0.6, decide), look: [0, 0], blink: tau > 3.0 && tau < 3.1 ? 1 : 0 });
    if (tau >= 1.9 && tau < 5.0) { // plano subjetivo: o cartão sai da mão para o mundo e o herói some do quadro
      this.scene.updateMatrixWorld(true); envs.penthouse.attach(card); hero.root.visible = false;
    }
    if (tau > 6.0) { card.visible = false; hero.solveArmLocal('R', V(-0.3, 0.3, 0.5), V(0.4, 0.2, 1)); }
    this.bloom.strength = 0.7;
    this._camFn = () => {
      const hp = hero.headWorld(new THREE.Vector3());
      let c;
      if (tau < 1.9) c = { p: V(hp.x + 3.1, hp.y - 0.3, -0.5), l: hp.clone().add(V(0.2, -0.6, 0)), fov: 40 };
      else if (tau < 5.0) { // o verso, legível
        const r = this.readCam(card, -lerp(0.55, 0.48, ease(tau, 1.9, 5)), 30); r.l.y -= 0.07; c = r; // verso = lado oposto à frente
      } else { const k = easeIO(tau, 5.0, 8); c = { p: V(hp.x + lerp(3.4, 3.0, k), hp.y, -1.5), l: hp.clone().add(V(0, -0.2, 0)), fov: 36 }; }
      this.setCam(c.p.add(shake(tau, 0.003)), c.l, c.fov);
    };
  }

  // ======================================================= CENA 6 — Passa adiante e o loop (48–61 s)
  scene6(tau) {
    const { hero, villain, envs, fx } = this, H = envs.hall.userData, B = this.caseB, api = B.userData.api;
    envs.show('hall'); envs.update('hall', tau);
    this.caseA.visible = false; B.visible = true;
    const door = easeIO(tau, 5.6, 7.0); H.setDoor(door, 0.05);
    const bell = tau > 1.9 && tau < 2.5;
    H.bellLed.material.color.setRGB(0.2, bell ? 3 : 1, bell ? 0.6 : 0.3);
    // --- herói: chega, deixa a maleta, toca a campainha, vai embora
    hero.setOutfit('suit');
    const DZ = H.wallZ + 0.75; // z da maleta
    const w = walkIntegrate([{ t0: 0, t1: 0.6, from: DZ + 1.05, to: DZ + 0.62 }, { t0: 3.1, t1: 5.8, from: DZ + 0.62, to: 4.2 }], tau, 0.42);
    const away = tau > 2.6;
    const turn = easeIO(tau, 2.6, 3.2);
    const hx = lerp(H.doorX, 0.6, ease(tau, 1.3, 1.6) * (1 - ease(tau, 2.6, 3.0)));
    hero.root.position.set(hx, 0, w.pos); hero.root.rotation.set(0, lerp(Math.PI, 0, turn), 0);
    hero.root.visible = w.pos < 3.3;
    hero.updateWalk(w.phase, w.amp); hero.idle(tau, 1 - w.amp);
    const put = easeIO(tau, 0.6, 1.0) * (1 - easeIO(tau, 1.0, 1.35));
    hero.kneel(put * 0.8); hero.torso.rotation.x = 0.35 * put;
    if (tau < 0.95) { this.attach(B, hero.arm.R.hand); CARRY.hand(B); api.setOpen(0); }
    else this.placeDoorCase(B);
    // campainha
    const ring = ease(tau, 1.55, 1.85) * (1 - ease(tau, 2.2, 2.5));
    if (ring > 0) { this.scene.updateMatrixWorld(true); const bw = V(H.doorX + 1.05, 1.35, H.wallZ + 0.13); const rest = hero.torso.localToWorld(V(-0.44, 0.02, 0.1)); hero.solveArmWorld('R', rest.lerp(bw, ring), V(0.4, 0.3, 1)); hero.setFingers(0.2, 'R'); }
    const glance = ease(tau, 4.0, 4.3) * (1 - ease(tau, 4.8, 5.1));
    hero.setHead(-0.45 * glance, 0.05);
    hero.setExpression({ eyes: 0.9, mouth: 'frown', brows: -0.4, look: [0, 0], blink: tau > 3.5 && tau < 3.6 ? 1 : 0 });
    // --- vizinho: abre a porta, vê a maleta, ajoelha, abre
    villain.root.visible = door > 0.25;
    const vw = walkIntegrate([{ t0: 6.3, t1: 7.6, from: H.wallZ - 1.6, to: DZ - 0.78 }], tau, 0.38);
    villain.root.position.set(H.doorX, 0, vw.pos); villain.root.rotation.set(0, 0, 0);
    villain.updateWalk(vw.phase, vw.amp); villain.idle(tau, 1 - vw.amp);
    const vk = easeIO(tau, 8.0, 8.8);
    villain.kneel(vk); villain.torso.rotation.x = 0.28 * vk;
    villain.setHead(0, lerp(0.1, 0.5, ease(tau, 7.4, 8.0)));
    const vreach = ease(tau, 8.8, 9.1) * (1 - ease(tau, 10.0, 10.4));
    villain.solveArmLocal('L', V(0.3, 0.32, 0.36).lerp(V(0.18, 0.12, 0.62), vreach), V(-0.4, 0.2, 1));
    villain.solveArmLocal('R', V(-0.3, 0.32, 0.36).lerp(V(-0.18, 0.12, 0.62), vreach), V(0.4, 0.2, 1));
    villain.setExpression({ eyes: lerp(1, 1.25, ease(tau, 9.6, 10)), mouth: tau > 9.8 ? 'open' : 'neutral', brows: 0.3, look: [0, 0] });
    if (tau >= 0.95) { api.setOpen(easeIO(tau, 9.0, 10.2)); api.setGlow(0.75); }
    this._camFn = () => {
      const hp = hero.headWorld(new THREE.Vector3()), vp = villain.headWorld(new THREE.Vector3());
      let c;
      if (tau < 3.0) c = { p: V(2.3, 2.4, DZ + 5.6), l: V(H.doorX + 0.2, 1.4, H.wallZ + 0.4), fov: 40 };
      else if (tau < 5.8) { const k = ease(tau, 3.0, 5.8); c = { p: V(lerp(2.3, 2.1, k), 2.3, lerp(DZ + 5.6, DZ + 6.6, k)), l: V(H.doorX, 1.4, H.wallZ + 0.5), fov: 42 }; }
      else if (tau < 10.2) { const k = ease(tau, 5.8, 10.2); c = { p: V(1.2, lerp(2.4, 2.1, k), DZ + 4.4), l: V(H.doorX + 0.15, lerp(2.0, 1.1, k), lerp(H.wallZ - 0.6, DZ - 0.3, k)), fov: 40 }; }
      else {
        const close = this.caseCloseCam(B);
        const from = { p: V(1.2, 2.1, DZ + 4.4), l: V(H.doorX + 0.15, 1.1, DZ - 0.3) };
        const k = easeIO(tau, 10.2, 12.6);
        c = { p: from.p.clone().lerp(close.p, k), l: from.l.clone().lerp(close.l, k), fov: lerp(40, close.fov, k) };
      }
      this.setCam(c.p.add(shake(tau, 0.004 * (1 - ease(tau, 11, 13)))), c.l, c.fov);
    };
  }
}
