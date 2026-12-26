// Aplicação WebGL determinística: window.renderFrame(t) desenha exatamente o instante t.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createEnvironments, createBriefcase } from './environments.js';
import { StickFigure } from './character.js';
import { Timeline, DURATION, FPS } from './timeline.js';

const W = 1080, H = 1920;
const RENDER = new URLSearchParams(location.search).has('render');
document.body.classList.toggle('render', RENDER);

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, W / H, 0.03, 300);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const envs = createEnvironments(scene);
const hero = new StickFigure({ outfits: ['suit', 'hoodie'], name: 'Protagonista' });
const villain = new StickFigure({ outfits: ['coat'], hat: false, name: 'Entregador' });
scene.add(hero.root, villain.root);
const cases = [createBriefcase(), createBriefcase()]; for (const c of cases) c.scale.setScalar(1.4);
scene.add(...cases);

const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt);
composer.setPixelRatio(1); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
// limpa NaN/Inf do HDR antes do bloom (um pixel inválido vira um quadrado preto/branco gigante no blur)
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b) || max(c.r, max(c.g, c.b)) > 6.0e4) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = vec4(min(c.rgb, vec3(40.0)), c.a); }' }));
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.75, 0.55, 1.35);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const fx = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.045 }, uFade: { value: 0 }, uFlash: { value: 0 }, uRedPulse: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uGrain, uFade, uFlash, uRedPulse; varying vec2 vUv;
    float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5; d.x *= 0.5625;
      float v = smoothstep(0.62, 0.12, length(d));
      c.rgb *= mix(0.42, 1.0, v);
      c.rgb += vec3(0.28, 0.0, 0.01) * uRedPulse * (1.0 - v);
      c.rgb += (hash(vUv * vec2(1080.0, 1920.0) + floor(uTime * 60.0) * 1.618) - 0.5) * uGrain;
      c.rgb = mix(c.rgb, vec3(1.0), clamp(uFlash, 0.0, 1.0));
      c.rgb = mix(c.rgb, vec3(0.0), uFade);
      gl_FragColor = c;
    }`,
});
composer.addPass(fx);

const timeline = new Timeline({ scene, camera, renderer, envs, hero, villain, cases, bloom, fx,
  subsEl: document.getElementById('subs'), titleEl: document.getElementById('title') });

let lastSec = -1; // na troca de cena o 1º render pode sair com sombra/luz não inicializada: renderiza 2x
const secOf = (t) => [6, 16, 27, 33, 40, 48].filter((c) => t >= c).length;
window.renderFrame = (t) => {
  timeline.update(t); scene.updateMatrixWorld(); camera.updateMatrixWorld(); composer.render();
  const sec = secOf(t); if (sec !== lastSec) { lastSec = sec; timeline.update(t); composer.render(); }
  return t;
};
window.DURATION = DURATION; window.FPS = FPS;

async function boot() {
  await document.fonts.ready;
  for (const t of [1, 10, 20, 30, 36, 44, 55, 0]) window.renderFrame(t); // aquece shaders/sombras de todos os cenários
  window.__READY = true;
  if (!RENDER) preview();
}

function preview() {
  const stage = document.getElementById('stage'), bar = document.getElementById('scrub'), lbl = document.getElementById('time');
  const fit = () => { const s = Math.min(innerWidth / W, (innerHeight - 60) / H); stage.style.transform = `scale(${s})`; };
  addEventListener('resize', fit); fit();
  const som = document.getElementById('som'), btn = document.getElementById('play');
  let t = 0, playing = false, last = performance.now();
  bar.max = DURATION; bar.step = 1 / FPS;
  const setPlay = (p) => {
    playing = p; btn.textContent = p ? '❚❚ Pausar' : '▶ Tocar';
    if (p) { som.currentTime = t; som.play().catch(() => {}); } else som.pause();
  };
  const seek = (v) => { t = Math.max(0, Math.min(DURATION - 1 / FPS, v)); som.currentTime = t; };
  btn.onclick = () => setPlay(!playing);
  bar.oninput = () => seek(+bar.value);
  addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); setPlay(!playing); }
    if (e.code === 'ArrowRight') { setPlay(false); seek(t + 1 / FPS); }
    if (e.code === 'ArrowLeft') { setPlay(false); seek(t - 1 / FPS); }
  });
  som.onended = () => { seek(0); setPlay(true); };
  const loop = (now) => {
    if (playing) {
      // relógio mestre = áudio (se estiver tocando), senão relógio do navegador
      if (!som.paused && som.readyState >= 2) t = som.currentTime;
      else t = (t + (now - last) / 1000) % DURATION;
    }
    last = now;
    const tf = Math.round(t * FPS) / FPS; // trava no grid de 60 fps
    window.renderFrame(tf); bar.value = tf; lbl.textContent = tf.toFixed(2) + 's';
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
boot();
