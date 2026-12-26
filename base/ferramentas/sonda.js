// Sonda que roda DENTRO da página da cena (injetada por comum.mjs). Lê window.__cena:
//   { THREE, cena, camera, renderer?, personagens:{nome: P|grupo}, contatos?:[...], ignorar?:[Object3D], cortes?:[t], soCortes?:bool, fps? }
// Partes do boneco de base/personagem-3d.js achadas pela geometria (sem mexer na base):
//   cilindros abertos de altura 1: coxa .062/.066 · canela .054/.06 · braço .05/.055 · antebraço .042/.05 (1º achado = lado E, 2º = lado D).
(() => {
  const C = window.__cena; if (!C || !C.THREE) throw new Error('window.__cena sem THREE');
  const T = C.THREE, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  const RAIOS = { '0.066/0.062': 'coxa', '0.06/0.054': 'canela', '0.055/0.05': 'braco', '0.05/0.042': 'antebraco' };

  // ---------- partes de cada personagem ----------
  const pers = Object.entries(C.personagens || {}).map(([nome, P]) => {
    const g = P.grupo || P, maos = P.maos || null, seg = {}, cont = {};
    g.traverse(o => {
      if (!o.isMesh || (o.parent && o.parent.isMesh)) return; // pula contornos (filhos de malha)
      const gp = o.geometry && o.geometry.parameters;
      if (o.geometry.type !== 'CylinderGeometry' || !gp || gp.height !== 1 || !gp.openEnded) return;
      const k = RAIOS[`${+gp.radiusTop.toFixed(3)}/${+gp.radiusBottom.toFixed(3)}`]; if (!k) return;
      cont[k] = (cont[k] || 0) + 1; seg[k + (cont[k] === 1 ? 'E' : 'D')] = { m: o, r: Math.max(gp.radiusTop, gp.radiusBottom) };
    });
    let cabeca = null, tronco = null;
    g.traverse(o => { if (!cabeca && o.isGroup && o.parent && o.parent.isGroup && Math.abs(o.position.y - .17) < 1e-6 && Math.abs(o.position.z - .01) < 1e-6) cabeca = o; });
    if (cabeca) tronco = cabeca.parent.parent; // cabeca → cabecaPiv → tronco
    return { nome, g, maos, seg, cabeca, tronco };
  });
  const ehDePersonagem = new Set(); pers.forEach(p => p.g.traverse(o => ehDePersonagem.add(o)));
  const ignorar = new Set(); (C.ignorar || []).forEach(o => o && o.traverse(x => ignorar.add(x)));

  const visivel = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
  const escala = g => g.getWorldScale(V()).x;
  const ponta = (m, y) => m.localToWorld(V(0, y, 0)); // y=-.5 início do osso, +.5 fim

  // cápsulas (segmento a–b + raio) em coordenadas do mundo
  function capsulas(p) {
    const s = escala(p.g), out = [];
    p.g.updateMatrixWorld(true);
    for (const [k, { m, r }] of Object.entries(p.seg)) if (visivel(m)) out.push({ parte: k, a: ponta(m, -.5), b: ponta(m, .5), r: r * s });
    if (p.maos) for (const [lado, mo] of [['D', p.maos.dir], ['E', p.maos.esq]]) if (mo && visivel(mo)) { const c = mo.localToWorld(V(0, -.045, 0)); out.push({ parte: 'mao' + lado, a: c, b: c.clone(), r: .045 * s }); }
    if (p.cabeca && visivel(p.cabeca)) { const c = p.cabeca.localToWorld(V(0, 0, 0)); out.push({ parte: 'cabeca', a: c, b: c.clone(), r: .17 * s }); }
    if (p.tronco && p.cabeca && visivel(p.tronco)) { const a = p.tronco.localToWorld(V(0, .05, 0)), b = p.cabeca.parent.localToWorld(V(0, -.08, 0)); out.push({ parte: 'tronco', a, b, r: .12 * s }); }
    return out;
  }
  // articulações para a sonda de velocidade (em unidades do boneco: dividir por escala)
  function juntas(p) {
    p.g.updateMatrixWorld(true); const j = {}, sg = p.seg;
    const add = (n, v) => { j[n] = v; };
    for (const L of ['E', 'D']) {
      if (sg['braco' + L]) add('cotovelo' + L, ponta(sg['braco' + L].m, .5));
      if (sg['antebraco' + L]) add('punho' + L, ponta(sg['antebraco' + L].m, .5));
      if (sg['coxa' + L]) add('joelho' + L, ponta(sg['coxa' + L].m, .5));
      if (sg['canela' + L]) add('tornozelo' + L, ponta(sg['canela' + L].m, .5));
    }
    if (p.maos) { add('maoD', p.maos.dir.localToWorld(V(0, -.045, 0))); add('maoE', p.maos.esq.localToWorld(V(0, -.045, 0))); }
    if (p.cabeca) add('cabeca', p.cabeca.localToWorld(V()));
    add('raiz', p.g.getWorldPosition(V()));
    return { j, s: escala(p.g), vis: visivel(p.g) };
  }

  // ---------- geometria do cenário ----------
  function malhasCenario() {
    const L = [];
    C.cena.traverse(o => {
      if (!o.isMesh || o.isSprite || o.isInstancedMesh || ehDePersonagem.has(o) || ignorar.has(o) || o.userData.semColisao) return;
      if (o.parent && o.parent.isMesh && o.geometry === o.parent.geometry) return; // contorno
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.side === T.BackSide || (m.transparent && m.opacity < .25) || m.depthWrite === false && m.transparent) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      L.push(o);
    });
    return L;
  }
  const DIRS = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[-1,1,1],[-1,1,-1],[-1,-1,1],[-1,-1,-1]].map(d => V(...d).normalize());
  const FECHADAS = /^(Box|RoundedBox|Sphere|Cylinder|Capsule|Icosahedron|Dodecahedron|Torus)Geometry$/;
  const rc = new T.Raycaster(); const bx = new T.Box3();
  // distância da superfície mais próxima (negativa = ponto dentro de um sólido fechado)
  // grade de triângulos por geometria (feita uma vez): a busca do ponto mais próximo só olha as células perto
  const GRADES = new Map();
  function grade(geo) {
    let g = GRADES.get(geo.uuid); if (g) return g;
    const pos = geo.attributes.position, idx = geo.index, n = (idx ? idx.count : pos.count) / 3, bb = geo.boundingBox;
    const sz = bb.getSize(V()), cel = Math.max(.05, Math.max(sz.x, sz.y, sz.z) / Math.max(1, Math.cbrt(n) * 1.5));
    const cells = new Map(), tri = [];
    const P = i => V().fromBufferAttribute(pos, idx ? idx.getX(i) : i);
    for (let t = 0; t < n; t++) {
      const A = P(3 * t), B = P(3 * t + 1), Cc = P(3 * t + 2); tri.push([A, B, Cc]);
      const lo = A.clone().min(B).min(Cc), hi = A.clone().max(B).max(Cc);
      for (let x = Math.floor(lo.x / cel); x <= Math.floor(hi.x / cel); x++) for (let y = Math.floor(lo.y / cel); y <= Math.floor(hi.y / cel); y++) for (let z = Math.floor(lo.z / cel); z <= Math.floor(hi.z / cel); z++) {
        const k = x + ',' + y + ',' + z; let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(t);
      }
    }
    g = { cel, cells, tri }; GRADES.set(geo.uuid, g); return g;
  }
  const triT = new T.Triangle(), cp = V(), inv = new T.Matrix4();
  // distância da superfície mais próxima (negativa = ponto dentro de um sólido fechado)
  function distSuperficie(p, lista, alcance) {
    let best = { d: Infinity };
    for (const o of lista) {
      bx.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).expandByScalar(alcance); if (!bx.containsPoint(p)) continue;
      const g = grade(o.geometry); inv.copy(o.matrixWorld).invert();
      const pl = p.clone().applyMatrix4(inv), sc = o.getWorldScale(V()), rl = alcance / Math.max(1e-6, Math.min(sc.x, sc.y, sc.z));
      const vistos = new Set();
      for (let x = Math.floor((pl.x - rl) / g.cel); x <= Math.floor((pl.x + rl) / g.cel); x++) for (let y = Math.floor((pl.y - rl) / g.cel); y <= Math.floor((pl.y + rl) / g.cel); y++) for (let z = Math.floor((pl.z - rl) / g.cel); z <= Math.floor((pl.z + rl) / g.cel); z++) {
        const c = g.cells.get(x + ',' + y + ',' + z); if (!c) continue;
        for (const t of c) { if (vistos.has(t)) continue; vistos.add(t);
          const [A, B, Cc] = g.tri[t]; triT.set(A, B, Cc); triT.closestPointToPoint(pl, cp);
          const w = cp.clone().applyMatrix4(o.matrixWorld), d = w.distanceTo(p);
          if (d < best.d && d <= alcance) { const n = triT.getNormal(V()).transformDirection(o.matrixWorld); const m = Array.isArray(o.material) ? o.material[0] : o.material;
            best = { d, obj: o, dentro: m.side === T.FrontSide && FECHADAS.test(o.geometry.type) && !(o.geometry.parameters || {}).openEnded && n.dot(p.clone().sub(w)) < 0 }; }
        }
      }
    }
    if (best.dentro) best.d = -best.d;
    return best;
  }
  const nomeObj = o => { if (!o) return '?'; for (let x = o; x; x = x.parent) if (x.name) return x.name; const g = o.geometry ? o.geometry.type.replace('Geometry', '') : 'obj'; const m = Array.isArray(o.material) ? o.material[0] : o.material; return g + (m && m.color ? '#' + m.color.getHexString() : ''); };

  // distância entre segmentos (para cápsulas)
  function distSeg(p1, q1, p2, q2) {
    const d1 = q1.clone().sub(p1), d2 = q2.clone().sub(p2), r = p1.clone().sub(p2);
    const a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r); let s, t;
    if (a < 1e-9 && e < 1e-9) return p1.distanceTo(p2);
    if (a < 1e-9) { s = 0; t = Math.min(1, Math.max(0, f / e)); }
    else { const c = d1.dot(r); if (e < 1e-9) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else { const b = d1.dot(d2), den = a * e - b * b; s = den > 1e-9 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0; t = (b * s + f) / e; if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); } } }
    return p1.clone().addScaledVector(d1, s).distanceTo(p2.clone().addScaledVector(d2, t));
  }
  const frust = new T.Frustum(), pm = new T.Matrix4();
  function noQuadro(p, r = 0) { const c = C.camera; c.updateMatrixWorld(true); pm.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); frust.setFromProjectionMatrix(pm); return frust.intersectsSphere(new T.Sphere(p, r + .05)); }

  // o ponto está escondido atrás de cenário (visto da câmera)?
  function oculto(q, r, lista, alvo) {
    const c = C.camera.getWorldPosition(V()), dir = q.clone().sub(c), dist = dir.length(); rc.set(c, dir.normalize()); rc.near = 0; rc.far = Math.max(0, dist - r - .3);
    const h = rc.intersectObjects(lista.filter(o => o !== alvo), false)[0]; return !!h;
  }
  // pares do próprio corpo que não podem se cruzar (mão na perna, antebraço no tronco/perna)
  const PROPRIO = [[/^mao/, /^(coxa|canela|tronco)/], [/^antebraco/, /^(coxa|canela)/], [/^mao/, /^cabeca$/]];
  const contatoAtivo = (t, a, b) => (C.contatos || []).some(k => t >= k.t0 && t <= k.t1 && k.livre && k.livre.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));

  window.__sonda = {
    personagens: pers.map(p => ({ nome: p.nome, partes: Object.keys(p.seg).length + (p.maos ? 2 : 0) + (p.cabeca ? 2 : 0) })),
    colisoes(t, opt) {
      C.cena.updateMatrixWorld(true); const tol = opt.tol, todos = opt.todos, achados = [];
      const lista = malhasCenario(); const caps = {};
      for (const p of pers) caps[p.nome] = visivel(p.g) ? capsulas(p) : [];
      // 1) corpo x cenário: amostras ao longo de cada osso
      for (const p of pers) for (const c of caps[p.nome]) {
        const n = c.a.distanceTo(c.b) > 1e-6 ? 3 : 1;
        let pior = null;
        for (let i = 0; i < n; i++) {
          const q = n === 1 ? c.a : c.a.clone().lerp(c.b, (i + .5) / n);
          if (!todos && !noQuadro(q, c.r)) continue;
          const h = distSuperficie(q, lista, c.r + .15); if (!isFinite(h.d)) continue;
          const pen = c.r - h.d; if (pen > tol && (!pior || pen > pior.v)) pior = { v: pen, o: h.obj, dentro: h.dentro, q };
        }
        if (pior && !(C.contatos || []).some(k => t >= k.t0 && t <= k.t1 && liberaCenario(k, p.nome, c.parte, pior.o) && pior.v <= tol + (k.maxEntra ?? .03)))
          achados.push({ quem: p.nome, parte: c.parte, prob: 'atravessa ' + nomeObj(pior.o) + (oculto(pior.q, c.r, lista, pior.o) ? ' (oculto)' : ''), v: pior.v });
      }
      // 2) personagem x personagem e 3) próprio corpo
      for (let i = 0; i < pers.length; i++) for (let j = i; j < pers.length; j++) {
        const A = caps[pers[i].nome], B = caps[pers[j].nome], mesmo = i === j;
        for (const a of A) for (const b of B) {
          if (mesmo && !PROPRIO.some(([x, y]) => (x.test(a.parte) && y.test(b.parte)))) continue;
          if (mesmo && a.parte.slice(-1) === b.parte.slice(-1) && /^antebraco/.test(a.parte) && /^mao/.test(b.parte)) continue;
          const qa = pers[i].nome + '.' + a.parte, qb = pers[j].nome + '.' + b.parte;
          if (contatoAtivo(t, qa, qb)) continue;
          const pen = a.r + b.r - distSeg(a.a, a.b, b.a, b.b);
          if (pen > tol * (mesmo ? (/^mao/.test(a.parte) && /^tronco/.test(b.parte) ? 2 : 5) : 1)) {
            if (!todos && !noQuadro(a.a.clone().lerp(a.b, .5), a.r)) continue;
            achados.push({ quem: pers[i].nome, parte: a.parte, prob: (mesmo ? 'atravessa o próprio ' : 'atravessa ' + pers[j].nome + '.') + b.parte, v: pen });
          }
        }
      }
      // 4) medidor de contato declarado (mão que tem que encostar)
      for (const k of (C.contatos || [])) {
        if (t < k.t0 || t > k.t1 || !k.mao) continue;
        const pm_ = k.mao.localToWorld(V(0, -.045, 0)); let d;
        if (k.alvo && k.alvo.isObject3D && k.alvoMao) d = k.mao.getWorldPosition(V()).distanceTo(k.alvo.getWorldPosition(V())); // mão com mão: origem dos grupos (como window.__mao)
        else if (k.alvo && k.alvo.isObject3D) { bx.setFromObject(k.alvo); d = bx.distanceToPoint(pm_); }
        else if (typeof k.alvo === 'function') d = pm_.distanceTo(k.alvo(t));
        if (d === undefined) continue;
        if (d > k.max) achados.push({ quem: k.nome || 'contato', parte: 'mao', prob: 'mão não encosta (folga)', v: d - k.max });
        if (k.min !== undefined && d < k.min) achados.push({ quem: k.nome || 'contato', parte: 'mao', prob: 'mão entra demais', v: k.min - d });
      }
      return achados;
    },
    estado(t) {
      C.cena.updateMatrixWorld(true); const c = C.camera; c.updateMatrixWorld(true);
      const cam = { p: c.getWorldPosition(V()).toArray(), q: c.getWorldQuaternion(new T.Quaternion()).toArray(), fov: c.fov };
      const ps = {}; for (const p of pers) { const r = juntas(p); ps[p.nome] = { s: r.s, vis: r.vis, j: Object.fromEntries(Object.entries(r.j).map(([k, v]) => [k, v.toArray()])) }; }
      // objetos do cenário: filhos diretos da cena (e grupos de 1º nível) — visível no quadro, opacidade, posição
      const obs = {};
      C.cena.children.forEach((o, i) => {
        if (o.isLight || o.isCamera || ehDePersonagem.has(o) || ignorar.has(o)) return;
        const id = (o.name || o.type) + '#' + i; let vis = visivel(o), op = 1, q = false;
        if (vis) { bx.setFromObject(o); if (!bx.isEmpty()) { const sz = bx.getSize(V()).length(); if (sz < 40) q = noQuadro(bx.getCenter(V()), sz / 2); } }
        o.traverse(x => { if (x.material && !Array.isArray(x.material) && x.material.transparent) op = Math.min(op, x.material.opacity); });
        obs[id] = { vis: vis && q, liga: vis, op, p: o.getWorldPosition(V()).toArray(), s: o.getWorldScale(V()).x };
      });
      return { cam, ps, obs };
    },
  };
  // contato declarado com o cenário: { quem:'vargas', partes:/^(mao|antebraco)D/, alvoCor:'a8b0b8' | alvo:Object3D, t0, t1 }
  function liberaCenario(k, quem, parte, obj) {
    if (!obj || (k.quem && k.quem !== quem) || (k.partes && !k.partes.test(parte))) return false;
    if (k.alvoCor) { const m = Array.isArray(obj.material) ? obj.material[0] : obj.material; return !!(m && m.color && [].concat(k.alvoCor).includes(m.color.getHexString())); }
    if (!k.alvo || !k.alvo.isObject3D || k.alvoMao) return false; let dentro = false; k.alvo.traverse(x => { if (x === obj) dentro = true; }); return dentro;
  }
})();
