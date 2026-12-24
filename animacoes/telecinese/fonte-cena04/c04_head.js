<!DOCTYPE html><html><head><meta charset="utf-8"><style>
body{margin:0;background:#000;overflow:hidden}canvas{display:block}
#EFEITO_vinheta{z-index:5;position:fixed;inset:0;pointer-events:none;opacity:.35;background:radial-gradient(ellipse 80% 75% at 50% 50%,rgba(0,0,0,0) 50%,rgba(52,28,8,.6) 100%)}
#EFEITO_flash{z-index:6;position:fixed;inset:0;pointer-events:none;opacity:0;background:#fff}
#EFEITO_escuro{z-index:7;position:fixed;inset:0;pointer-events:none;opacity:0;background:#000}
#EFEITO_rec{z-index:6;position:fixed;inset:0;pointer-events:none;opacity:0}
#EFEITO_rec .c{position:absolute;width:6vw;height:6vw;border:0 solid rgba(255,255,255,.92)}
#EFEITO_rec .c1{left:4vw;top:6vh;border-left-width:.35vw;border-top-width:.35vw}
#EFEITO_rec .c2{right:4vw;top:6vh;border-right-width:.35vw;border-top-width:.35vw}
#EFEITO_rec .c3{left:4vw;bottom:6vh;border-left-width:.35vw;border-bottom-width:.35vw}
#EFEITO_rec .c4{right:4vw;bottom:6vh;border-right-width:.35vw;border-bottom-width:.35vw}
#EFEITO_recPonto{position:absolute;left:7vw;top:9.5vh;width:1.7vw;height:1.7vw;border-radius:50%;background:#ff3030;box-shadow:0 0 .8vw rgba(255,40,40,.8)}
#TEXTO_rec{position:absolute;left:9.6vw;top:8.6vh;color:#fff;font-family:'Inter',sans-serif;font-weight:800;font-size:2.4vw;letter-spacing:.08em;text-shadow:0 0 .4vw rgba(0,0,0,.6)}
#TEXTO_recBat{position:absolute;right:7vw;top:8.6vh;color:#fff;font-family:'Inter',sans-serif;font-weight:700;font-size:2vw;text-shadow:0 0 .4vw rgba(0,0,0,.6)}
#TEXTO_regra2{z-index:8;position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;color:#fff;
  font-family:'Inter Display','Inter',sans-serif;font-weight:900;font-size:13vw;letter-spacing:.12em;text-shadow:0 0 2.6vw rgba(70,160,255,.85),0 0 .625vw rgba(150,210,255,.9),0 .4vw 1.5vw rgba(0,0,0,.45)}
#TEXTO_paes{z-index:8;position:fixed;right:6vw;top:7vh;opacity:0;color:#fff;font-family:'Inter Display','Inter',sans-serif;font-weight:900;font-size:7vw;text-shadow:0 0 1.4vw rgba(70,160,255,.8),0 .3vw 1vw rgba(0,0,0,.5)}
#EFEITO_energia{z-index:7;position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;opacity:0}
#EFEITO_faixa{z-index:7;position:fixed;left:0;right:0;top:50%;height:22vw;margin-top:-11vw;opacity:0;pointer-events:none;background:linear-gradient(90deg,rgba(10,20,40,0),rgba(10,20,40,.55) 20%,rgba(10,20,40,.55) 80%,rgba(10,20,40,0))}
</style>
<script type="importmap">{"imports":{"three":"../../base/node_modules/three/build/three.module.js","three/addons/":"../../base/node_modules/three/examples/jsm/"}}</script></head><body>
<div id="EFEITO_vinheta"></div><div id="EFEITO_flash"></div><div id="EFEITO_escuro"></div>
<div id="EFEITO_rec"><div class="c c1"></div><div class="c c2"></div><div class="c c3"></div><div class="c c4"></div><div id="EFEITO_recPonto"></div><div id="TEXTO_rec">REC 00:00</div><div id="TEXTO_recBat">1080p · 60</div></div>
<div id="EFEITO_faixa"></div><div id="TEXTO_regra2">REGRA 2</div><div id="TEXTO_paes">1</div><canvas id="EFEITO_energia"></canvas>
<script type="module">
// CENA 04 · PARTE 3 (1:49–~2:50) · fim do Capítulo 1: liquidificador, geladeira, 6 pães, REGRA 2, corredor da faculdade (Lara).
// Na página t=0 é o segundo 109; o código usa G = tempo global. Plano: PLANO_PARTE3.md (aprovado com 10 correções).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { criaPersonagem3D, trilhaOlhar } from '../../base/personagem-3d.js';
const W=innerWidth||1920,H=innerHeight||1080,PX=W/1920;
const PREVIA=/[?&]previa=1/.test(location.search); // prévia na página de revisão: sem MSAA, resolução interna menor (render final igual)
const r=new THREE.WebGLRenderer(PREVIA?{antialias:false,powerPreference:"high-performance"}:{antialias:true,preserveDrawingBuffer:true});if(PREVIA)r.setPixelRatio(Math.min(1,+(new URLSearchParams(location.search).get("px"))||1));r.setSize(W,H);r.shadowMap.enabled=true;
if(PREVIA){r.shadowMap.autoUpdate=false;let nS=0,uS=0;const R0=r.render.bind(r);r.render=(s,c)=>{const a=performance.now();if(a-uS>300||++nS%3===0){r.shadowMap.needsUpdate=true;nS=0;}uS=a;R0(s,c);};} // prévia tocando: sombras a cada 3 quadros (metade das chamadas de desenho)
r.shadowMap.type=THREE.PCFSoftShadowMap;
r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;document.body.appendChild(r.domElement);
const $=id=>document.getElementById(id);
const L=(a,b,x)=>a+(b-a)*x;const cl=x=>Math.min(1,Math.max(0,x));const sm=x=>{x=cl(x);return x*x*(3-2*x);};const sm5=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10);};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ruido=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*3.1+s*2.3)*.3+Math.sin(t*7.3+s*.7)*.2;
const kf=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=0;i<ks.length-1;i++){const[a,va]=ks[i],[b,vb]=ks[i+1];if(t<=b)return va+(vb-va)*sm((t-a)/(b-a));}return ks[ks.length-1][1];};
const acharCabeca=g=>{let c=null;g.traverse(o=>{if(!c&&o.isMesh&&o.geometry.type==='SphereGeometry'&&Math.abs(o.geometry.parameters.radius-.19)<1e-6&&o.geometry.parameters.widthSegments===40)c=o.parent;});return c;};
const gm=new THREE.DataTexture(new Uint8Array([110,190,255]),3,1,THREE.RedFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
const toon=(c,o={})=>new THREE.MeshToonMaterial({color:c,gradientMap:gm,...o});
const olM=new THREE.MeshBasicMaterial({color:'#05060a',side:THREE.BackSide});
let cena;
function caixa(w,h,d,c,p,pai=cena,ol=.04){const g=new THREE.BoxGeometry(w,h,d);const m=new THREE.Mesh(g,typeof c==='string'?toon(c):c);m.castShadow=m.receiveShadow=true;
  if(ol){const o=new THREE.Mesh(g,olM);o.scale.set(1+ol*2/w,1+ol*2/h,1+ol*2/d);m.add(o);}m.position.set(...p);pai.add(m);return m;}
function contorno(w){const m=new THREE.MeshBasicMaterial({color:'#05060a',side:THREE.BackSide});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed = position + normal * '+w.toFixed(3)+';');};return m;}
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return {c,g,t};};

// =====================================================================================
// COZINHA (a MESMA da memória da parte 1: tigela, colher, relógio, micro-ondas, geladeira, janela)
// =====================================================================================
const coz=new THREE.Scene();coz.background=new THREE.Color('#f4e2c4');coz.fog=new THREE.Fog('#f4e2c4',9,22);
const pm=new THREE.PMREMGenerator(r);coz.environment=pm.fromScene(new RoomEnvironment(),.04).texture;coz.environmentIntensity=.35;
const camK=new THREE.PerspectiveCamera(34,W/H,.03,60);coz.add(camK);
coz.add(new THREE.HemisphereLight('#fff3de','#b48a62',1.25));
const sol=new THREE.DirectionalLight('#ffd9a2',3.2);sol.position.set(-6,5.5,1.5);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-4,right:4,top:4,bottom:-4,far:20});sol.shadow.bias=-.0004;sol.shadow.normalBias=.02;coz.add(sol);sol.target.position.set(0,.8,0);coz.add(sol.target);
const preK=new THREE.PointLight('#ffe9c8',4,7,1.5);preK.position.set(1.6,2.2,2.2);coz.add(preK);
const kCx=(w,h,d,c,p,ol=.02)=>caixa(w,h,d,c,p,coz,ol);
{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#d6a873';g.fillRect(0,0,512,512);
 for(let i=0;i<8;i++){g.fillStyle=i%2?'#cf9f69':'#dbb07d';g.fillRect(0,i*64,512,62);g.fillStyle='rgba(120,70,30,.35)';g.fillRect(0,i*64+62,512,2);g.fillRect(((i*173)%512),i*64,2,64);}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(3,3);
 const chao=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.MeshStandardMaterial({map:tx,roughness:.55}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;coz.add(chao);}
kCx(12,5,.2,'#f6e4c4',[0,2.5,-2.6],0);kCx(.2,5,12,'#f0d8b0',[-3.4,2.5,0],0);
// janela com luz da manhã
const janK=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.5),new THREE.MeshBasicMaterial({map:(()=>{const c=document.createElement('canvas');c.width=380;c.height=300;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,300);gr.addColorStop(0,'#cfe6ff');gr.addColorStop(1,'#fff4dc');g.fillStyle=gr;g.fillRect(0,0,380,300);
  g.fillStyle='rgba(255,252,240,.9)';g.beginPath();g.arc(300,60,38,0,7);g.fill();
  g.fillStyle='#e9d6bd';g.fillRect(20,120,150,180);g.fillStyle='#d8c0a2';g.fillRect(190,160,130,140);
  g.fillStyle='#a9c4dc';for(let y=135;y<290;y+=34)for(let x=34;x<160;x+=36)g.fillRect(x,y,22,22);for(let y=175;y<290;y+=34)for(let x=204;x<310;x+=34)g.fillRect(x,y,20,20);
  g.fillStyle='#7fae6a';g.beginPath();g.arc(330,230,60,0,7);g.fill();g.fillStyle='#6a9a58';g.beginPath();g.arc(300,260,44,0,7);g.fill();g.fillStyle='#7a5a3c';g.fillRect(325,250,12,60);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})()}));janK.position.set(-3.28,2.0,-1.3);janK.rotation.y=Math.PI/2;coz.add(janK);
kCx(.12,.1,2.1,'#ffffff',[-3.25,2.78,-1.3]);kCx(.12,.1,2.1,'#ffffff',[-3.25,1.22,-1.3]);kCx(.12,1.6,.08,'#ffffff',[-3.25,2,-1.3]);kCx(.12,.08,2,'#ffffff',[-3.25,2,-1.3]);
for(const s of[-1,1]){const cort=kCx(.08,1.9,.45,'#e98f6e',[-3.2,2.0,-1.3+s*1.12]);}
// raios de sol com poeira
const raioM=new THREE.MeshBasicMaterial({color:'#fff0c8',transparent:true,opacity:.09,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.45,5.5),raioM);p.position.set(-1.4,1.55,-1.1+(i-1.5)*.42);p.rotation.set(0,0,1.0+i*.02);coz.add(p);}
const poeiraG=new THREE.BufferGeometry(),poeiraP=new Float32Array(240*3);poeiraG.setAttribute('position',new THREE.BufferAttribute(poeiraP,3));
const poeira=new THREE.Points(poeiraG,new THREE.PointsMaterial({color:'#fff3d0',size:.012,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));coz.add(poeira);
// armários, bancada, geladeira, relógio (7:12)
// parte 3: o armário de baixo do meio (x −.69….09) e um trecho do armário de cima (x −.9…−.3) são OCOS (por fora idênticos à parte 2): guardam o liquidificador e o pão
const ocoM=toon('#5f8a80');
function oco(cx,cy,cz,w,h,d,casca=true){const e=.02;if(casca){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),olM);o.scale.set(1+.04/w,1+.04/h,1+.04/d);o.position.set(cx,cy,cz);coz.add(o);}caixa(w,h,e,'#83b9aa',[cx,cy,cz-d/2+e/2],coz,0);caixa(e,h,d,'#83b9aa',[cx-w/2+e/2,cy,cz],coz,0);caixa(e,h,d,'#83b9aa',[cx+w/2-e/2,cy,cz],coz,0);
  caixa(w,e,d,'#83b9aa',[cx,cy+h/2-e/2,cz],coz,0);caixa(w,e,d,'#83b9aa',[cx,cy-h/2+e/2,cz],coz,0);
  [[w-.04,h-.04,.002,[cx,cy,cz-d/2+e+.001]],[.002,h-.04,d-.04,[cx-w/2+e+.001,cy,cz]],[.002,h-.04,d-.04,[cx+w/2-e-.001,cy,cz]],[w-.04,.002,d-.04,[cx,cy+h/2-e-.001,cz]],[w-.04,.002,d-.04,[cx,cy-h/2+e+.001,cz]]].forEach(([a,b,c,q])=>caixa(a,b,c,ocoM,q,coz,0));}
for(let i=0;i<5;i++){if(i===2){oco(-.3,.44,-2.15,.78,.88,.62);continue;}kCx(.78,.88,.62,'#83b9aa',[-1.9+i*.8,.44,-2.15]);kCx(.05,.1,.03,'#d9d4c8',[-1.9+i*.8,.75,-1.82],0);}
kCx(4.1,.06,.7,'#f6f1e8',[-.3,.91,-2.12]);
// armário de cima: mesma silhueta da parte 2 (um contorno só, sem emendas); o trecho do pão é oco por dentro
{const o=new THREE.Mesh(new THREE.BoxGeometry(4.1,.75,.36),olM);o.scale.set(1+.04/4.1,1+.04/.75,1+.04/.36);o.position.set(-.3,2.5,-2.3);coz.add(o);}
kCx(1.45,.75,.36,'#83b9aa',[-1.625,2.5,-2.3],0);kCx(2.05,.75,.36,'#83b9aa',[.725,2.5,-2.3],0);oco(-.6,2.5,-2.3,.6,.75,.36,false);
const gel=new THREE.Group();coz.add(gel);caixa(.95,2.1,.75,'#e9e9e6',[2.45,1.05,-2.05],gel,.007);caixa(.04,.5,.05,'#b8b8b4',[2.05,1.45,-1.66],gel,0);caixa(.04,.3,.05,'#b8b8b4',[2.05,.6,-1.66],gel,0);
const torrad=kCx(.36,.24,.22,'#d74b3a',[-1.2,1.06,-2.05]);
// micro-ondas marcando 7:12 (mesma hora do relógio), ímãs na geladeira, caneca com vapor
let imas;
{kCx(.56,.32,.36,'#e7e4dc',[-1.95,1.1,-2.17]);kCx(.34,.24,.01,'#2b2f36',[-2.04,1.1,-1.985],0);
 const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');g.fillStyle='#10161a';g.fillRect(0,0,128,64);g.fillStyle='#62f2a0';g.font='bold 40px monospace';g.textAlign='center';g.fillText('7:12',64,46);
 const d=new THREE.Mesh(new THREE.PlaneGeometry(.12,.06),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));d.position.set(-1.77,1.17,-1.985);coz.add(d);
 imas=[['#e8572e',2.2,1.5],['#3b8fd9',2.6,1.35],['#f3c94a',2.35,1.12],['#7cc45a',2.7,1.62]].map(([c2,x,y])=>caixa(.08,.08,.02,c2,[x,y,-1.66],gel,.006));}
const caneca=new THREE.Mesh(new THREE.CylinderGeometry(.05,.045,.11,18),toon('#f2f0ea'));caneca.position.set(.5,1.025,.18);coz.add(caneca);
{const al=new THREE.Mesh(new THREE.TorusGeometry(.03,.009,8,14),toon('#f2f0ea'));al.position.set(.555,1.03,.18);al.rotation.y=Math.PI/2;coz.add(al);}
const vapT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
const vapores=[...Array(6)].map(()=>{const v=new THREE.Sprite(new THREE.SpriteMaterial({map:vapT,color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));coz.add(v);return v;});
const segundo=new THREE.Mesh(new THREE.PlaneGeometry(.004,.17),new THREE.MeshBasicMaterial({color:'#d33a2a'}));segundo.geometry.translate(0,.08,0);segundo.position.set(1.15,1.82,-2.478);segundo.renderOrder=2;coz.add(segundo);
{const vaso=new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.18,14),toon('#c97b4a'));vaso.position.set(.9,1.03,-2.1);coz.add(vaso);for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),toon('#5aa84e'));f.position.set(.9+Math.sin(i)*.07,1.2+i*.025,-2.1+Math.cos(i*2)*.06);f.scale.set(.6,1.3,.6);coz.add(f);}}
{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fffaf0';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#55524d';g.stroke();
 g.fillStyle='#333';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(128+Math.sin(a)*100-4,128-Math.cos(a)*100-4,8,8);}
 g.lineCap='round';g.strokeStyle='#222';const ang=(h,len,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(h)*len,128-Math.cos(h)*len);g.stroke();};ang((7+12/60)/12*Math.PI*2,48,16);ang(12/60*Math.PI*2,96,6);g.fillStyle='#222';g.beginPath();g.arc(128,128,10,0,7);g.fill();
 const rel=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));rel.visible=false;}
const lumi=new THREE.Mesh(new THREE.CylinderGeometry(.08,.32,.24,20,1,true),toon('#f1c24a',{side:THREE.DoubleSide}));lumi.position.set(0,2.55,-.2);coz.add(lumi);kCx(.015,1.2,.015,'#333',[0,3.2,-.2],0);
// mesa/ilha, tigela de cereal, colher
kCx(1.7,.08,1.0,'#f7f0e2',[0,.93,-.05]);kCx(1.5,.85,.8,'#e58a5e',[0,.46,-.05]);
const tigM=new THREE.MeshStandardMaterial({color:'#3b8fd9',roughness:.25,metalness:0});
const tigela=new THREE.Mesh(new THREE.LatheGeometry([V(0,0,0),V(.06,0,0),V(.065,.01,0),V(.1,.04,0),V(.125,.085,0),V(.13,.095,0),V(.122,.095,0),V(.115,.085,0)].map(p=>new THREE.Vector2(p.x,p.y)),40),tigM);
tigela.position.set(.0,.97,-.18);tigela.castShadow=tigela.receiveShadow=true;coz.add(tigela);tigela.add(new THREE.Mesh(tigela.geometry,contorno(.004)));
const leite=new THREE.Mesh(new THREE.CircleGeometry(.112,32),new THREE.MeshStandardMaterial({color:'#fbf7ee',roughness:.3}));leite.rotation.x=-Math.PI/2;leite.position.set(0,.07,0);tigela.add(leite);
for(let i=0;i<22;i++){const a=i*2.4,rr=.02+((i*.37)%1)*.08;const c=new THREE.Mesh(new THREE.TorusGeometry(.013,.006,6,12),toon(['#f0a22c','#e8572e','#f3c94a','#7cc45a'][i%4]));c.position.set(Math.cos(a)*rr,.074,Math.sin(a)*rr);c.rotation.set(Math.PI/2+Math.sin(i)*.5,i,0);tigela.add(c);}
const colher=new THREE.Group();colher.scale.setScalar(1.25);coz.add(colher);
{const met=new THREE.MeshStandardMaterial({color:'#e2e7ee',metalness:1,roughness:.14,envMapIntensity:2.6,emissive:'#6a6f78',emissiveIntensity:.55});
 const conc=new THREE.Mesh(new THREE.SphereGeometry(1,24,14),met);conc.scale.set(.026,.008,.04);conc.position.z=.0;colher.add(conc);
 const cabo_=new THREE.Mesh(new THREE.BoxGeometry(.012,.005,.16),met);cabo_.position.set(0,.004,.115);cabo_.rotation.x=-.12;colher.add(cabo_);
 const pont=new THREE.Mesh(new THREE.SphereGeometry(.011,12,8),met);pont.scale.set(1,.4,1.4);pont.position.set(0,.014,.19);colher.add(pont);
 [conc,cabo_,pont].forEach(m=>{m.castShadow=true;});}
const brilhoT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.15,'rgba(255,250,230,.6)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(62,8,4,112);g.fillRect(8,62,112,4);return new THREE.CanvasTexture(c);})();
const brilho=new THREE.Sprite(new THREE.SpriteMaterial({map:brilhoT,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));brilho.scale.setScalar(.05);coz.add(brilho);
// ---------- parede direita com vão da PORTA (z 0..0.9) e corredor atrás ----------
const PORTA_Z0=0,PORTA_Z1=.9,PORTA_H=2.08;
kCx(.2,5,6,'#f3dcb6',[4.2,2.5,-3],0);kCx(.2,5,5.1,'#f3dcb6',[4.2,2.5,3.45],0);kCx(.2,5-PORTA_H,.9,'#f3dcb6',[4.2,PORTA_H+(5-PORTA_H)/2,.45],0);
kCx(.24,.08,1.04,'#ffffff',[4.1,PORTA_H+.04,.45]);kCx(.24,PORTA_H,.07,'#ffffff',[4.1,PORTA_H/2,-.035]);kCx(.24,PORTA_H,.07,'#ffffff',[4.1,PORTA_H/2,.935]);
// corredor (o que se vê pela porta aberta)
kCx(2.4,.02,1.6,'#b98d5e',[5.4,.0,.45],0);kCx(.15,3,2.2,'#e2cfae',[6.55,1.5,.45],0);kCx(2.4,3,.12,'#dcc6a2',[5.4,1.5,-.4],0);kCx(2.4,3,.12,'#dcc6a2',[5.4,1.5,1.3],0);kCx(2.4,.1,1.8,'#efe2cb',[5.4,2.6,.45],0);
{const q=new THREE.PointLight('#ffe7c2',3,4,1.5);q.position.set(5.6,2.2,.45);coz.add(q);
 // quadrinho e cabideiro no corredor
 kCx(.02,.4,.55,'#3b8fd9',[6.46,1.55,.3]);kCx(.04,1.6,.04,'#6b4a2c',[6.3,.8,1.05]);}
const portaPiv=new THREE.Group();portaPiv.position.set(4.12,0,PORTA_Z0+.02);coz.add(portaPiv);
{const p=caixa(.05,PORTA_H-.04,.86,'#c98a52',[0,(PORTA_H-.04)/2,.43],portaPiv,.012);
 caixa(.012,.6,.6,'#b97c46',[.03,1.45,.43],portaPiv,0);caixa(.012,.6,.6,'#b97c46',[.03,.55,.43],portaPiv,0);
 const mac=new THREE.Mesh(new THREE.SphereGeometry(.03,12,8),new THREE.MeshStandardMaterial({color:'#d8c27a',metalness:.9,roughness:.25}));mac.position.set(-.06,1.0,.78);portaPiv.add(mac);
 const mac2=mac.clone();mac2.position.x=.06;portaPiv.add(mac2);}
kCx(.6,.015,.9,'#a8553a',[3.75,.008,.45],0); // capacho
// ---------- janela: rua de manhã (redesenhada a cada quadro: carros e ônibus passando, árvore balançando) ----------
const JT=tela(380,300);JT.t.colorSpace=THREE.SRGBColorSpace;janK.material.map=JT.t;janK.material.needsUpdate=true;
function desenhaJanela(G,hora){const g=JT.g;const d=cl((hora-7.2)/1.4);
  const gr=g.createLinearGradient(0,0,0,300);gr.addColorStop(0,d>.5?'#b9dcff':'#cfe6ff');gr.addColorStop(1,'#fff4dc');g.fillStyle=gr;g.fillRect(0,0,380,300);
  g.fillStyle='rgba(255,252,240,.9)';g.beginPath();g.arc(L(300,250,d),L(60,30,d),38,0,7);g.fill();
  // prédios do outro lado da rua
  g.fillStyle='#e9d6bd';g.fillRect(20,110,150,140);g.fillStyle='#d8c0a2';g.fillRect(190,150,130,100);g.fillStyle='#cdb69a';g.fillRect(-10,170,40,80);
  g.fillStyle='#a9c4dc';for(let y=125;y<240;y+=34)for(let x=34;x<160;x+=36)g.fillRect(x,y,22,22);for(let y=165;y<240;y+=34)for(let x=204;x<310;x+=34)g.fillRect(x,y,20,20);
  // calçada, rua, faixa
  g.fillStyle='#c9c2b6';g.fillRect(0,248,380,10);g.fillStyle='#6d6f76';g.fillRect(0,258,380,30);g.fillStyle='#f1efe6';for(let x=0;x<380;x+=46)g.fillRect(x+8,272,24,3);g.fillStyle='#c9c2b6';g.fillRect(0,288,380,12);
  // ônibus amarelo da linha (52.2–54.6) e carros
  const veic=(x,y,w,h,cor,rodas)=>{g.fillStyle=cor;g.fillRect(x,y,w,h);g.fillStyle='rgba(30,40,55,.75)';for(let i=x+6;i<x+w-12;i+=Math.max(14,w/5))g.fillRect(i,y+4,Math.min(12,w/6),h*.38);
    g.fillStyle='#1c1c1e';rodas.forEach(rx=>{g.beginPath();g.arc(x+rx,y+h,5,0,7);g.fill();});};
  {const u=(G-52.2)/2.4;if(u>0&&u<1){const x=L(-150,400,u);veic(x,232,140,40,'#f2c230',[22,118]);g.fillStyle='#2a2a2a';g.fillRect(x,262,140,4);}}
  [[0,6.5,'#d74b3a',1],[2.4,8.1,'#3b6fd9',-1],[4.1,7.3,'#e9e9e6',1],[1.3,9.7,'#5b5f6a',-1]].forEach(([o,per,cor,dir])=>{const u=((G+o*3.1)%per)/per*2.2;if(u>1)return;const x=dir>0?L(-70,400,u):L(400,-70,u);veic(x,dir>0?262:250,62,20,cor,[12,50]);});
  // árvore (balança com o vento)
  const bal=Math.sin(G*1.4)*4;g.fillStyle='#7a5a3c';g.fillRect(325,200,12,60);g.fillStyle='#7fae6a';g.beginPath();g.arc(330+bal,190,60,0,7);g.fill();g.fillStyle='#6a9a58';g.beginPath();g.arc(300+bal*.7,215,44,0,7);g.fill();
  // passarinhos
  g.strokeStyle='#4a4a4a';g.lineWidth=2;for(let i=0;i<2;i++){const bx=((G*18+i*140)%460)-40,by=70+i*22+Math.sin(G*2+i)*6;g.beginPath();g.moveTo(bx-6,by-3);g.quadraticCurveTo(bx-3,by-6,bx,by);g.quadraticCurveTo(bx+3,by-6,bx+6,by-3);g.stroke();}
  JT.t.needsUpdate=true;}
// ---------- relógio de parede e micro-ondas com a HORA que passa (7:12 → 7:35 → 8:35) ----------
const RT=tela(256,256);const relD=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({map:RT.t}));relD.material.polygonOffset=true;relD.material.polygonOffsetFactor=-1;relD.material.polygonOffsetUnits=-4;relD.position.set(1.15,1.82,-2.49);relD.renderOrder=1;coz.add(relD);
{const aro=new THREE.Mesh(new THREE.TorusGeometry(.243,.012,8,48),toon('#55524d'));aro.position.set(1.15,1.82,-2.485);coz.add(aro);
 const pino=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.008,16),new THREE.MeshBasicMaterial({color:'#222'}));pino.rotation.x=Math.PI/2;pino.position.set(1.15,1.82,-2.474);pino.renderOrder=3;coz.add(pino);}
const MT=tela(128,64);const micD=new THREE.Mesh(new THREE.PlaneGeometry(.12,.06),new THREE.MeshBasicMaterial({map:MT.t}));micD.position.set(-1.77,1.17,-1.983);coz.add(micD);
let ultHora=-1;
function desenhaHora(hora){if(Math.abs(hora-ultHora)<1/600)return;ultHora=hora;const g=RT.g;const hh=Math.floor(hora),mm=Math.floor((hora-hh)*60+1e-6);
  g.clearRect(0,0,256,256);g.fillStyle='#fffaf0';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#55524d';g.stroke();
  g.fillStyle='#333';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(128+Math.sin(a)*100-4,128-Math.cos(a)*100-4,8,8);}
  g.lineCap='round';g.strokeStyle='#222';const ang=(h,len,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(h)*len,128-Math.cos(h)*len);g.stroke();};
  ang((hora%12)/12*Math.PI*2,48,16);ang((hora-hh)*Math.PI*2,96,6);g.fillStyle='#222';g.beginPath();g.arc(128,128,10,0,7);g.fill();RT.t.needsUpdate=true;
  const m=MT.g;m.fillStyle='#10161a';m.fillRect(0,0,128,64);m.fillStyle='#62f2a0';m.font='bold 40px monospace';m.textAlign='center';m.fillText(hh+':'+String(mm).padStart(2,'0'),64,46);MT.t.needsUpdate=true;}
// hora da cena: 7:12 até o telefonema; 7:35 quando o Caio chega; a montagem "em uma hora" vai de 7:35 a 8:35
function horaDe(G){ // 8:35 contínuo com a parte 2; depois do corte do liquidificador 8:50; geladeira ~9:20; pães ~9:25
  if(G<111.1)return 8+35/60+(G-97.1)/3600;if(G<114.83)return 8+50/60+(G-111.1)/3600;if(G<122.2)return 9+20/60+(G-114.83)/3600;return 9+25/60+(G-122.2)/3600;}
// ---------- ventilador DE CHÃO, desligado (botão no 0, luz apagada, hélice parada, TOMADA FORA) ----------
const vent=new THREE.Group();vent.position.set(1.62,0,-1.32);coz.add(vent);
{const pl=toon('#f2f2ee'),az=toon('#3b8fd9'),es=toon('#2b2f36');
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.19,.22,.06,28),pl);base.position.y=.03;vent.add(base);base.add(new THREE.Mesh(base.geometry,contorno(.006)));
 const haste=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.88,12),toon('#c9ced8'));haste.position.y=.5;vent.add(haste);haste.add(new THREE.Mesh(haste.geometry,contorno(.004)));
 // painel de botões na base: 0 1 2 3, o 0 aceso de vermelho? não: luz APAGADA
 const PT=tela(256,96);{const g=PT.g;g.fillStyle='#e8e8e2';g.fillRect(0,0,256,96);['0','1','2','3'].forEach((n,i)=>{const x=40+i*58;g.fillStyle=i===0?'#3b3f48':'#cfd2d6';g.fillRect(x-22,18,44,44);g.fillStyle=i===0?'#ffffff':'#3b3f48';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText(n,x,52);});
   g.fillStyle='#55585e';g.beginPath();g.arc(236,84,6,0,7);g.fill();PT.t.needsUpdate=true;}
 const painel=new THREE.Mesh(new THREE.PlaneGeometry(.17,.064),new THREE.MeshBasicMaterial({map:PT.t}));painel.position.set(0,.062,.12);painel.rotation.x=-1.1;vent.add(painel);
 const cab=new THREE.Group();cab.position.y=.98;vent.add(cab);vent.userData.cab=cab;
 const motor=new THREE.Mesh(new THREE.CylinderGeometry(.075,.085,.14,20),pl);motor.rotation.x=Math.PI/2;motor.position.z=-.07;cab.add(motor);motor.add(new THREE.Mesh(motor.geometry,contorno(.005)));
 const aro=new THREE.Mesh(new THREE.TorusGeometry(.24,.012,8,40),pl);cab.add(aro);aro.position.z=.04;
 for(let i=0;i<12;i++){const raio_=new THREE.Mesh(new THREE.BoxGeometry(.006,.48,.006),pl);raio_.rotation.z=i/12*Math.PI;raio_.position.z=.07;cab.add(raio_);}
 const cubo=new THREE.Mesh(new THREE.SphereGeometry(.045,14,10),az);cubo.position.z=.05;cab.add(cubo);
 for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(1,14,8),toon('#7fb8ea',{transparent:true,opacity:.92}));p.scale.set(.07,.17,.012);const g2=new THREE.Group();g2.rotation.z=i/3*Math.PI*2+.4;p.position.y=.12;p.rotation.y=.35;g2.add(p);g2.position.z=.03;cab.add(g2);}
 // fio até a tomada: o PLUGUE está caído no chão, FORA da tomada (tomada vazia na lateral da geladeira)
 const pts=[V(1.62,.03,-1.42),V(1.68,.01,-1.5),V(1.74,.01,-1.58),V(1.8,.012,-1.64)];
 const fio=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.007,6),es);coz.add(fio);
 const plugue=new THREE.Group();plugue.position.set(1.83,.02,-1.67);plugue.rotation.y=-.9;coz.add(plugue);
 caixa(.06,.034,.07,'#f4f4f0',[0,0,0],plugue,.005);[-1,1].forEach(s=>{const pino=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.035,8),new THREE.MeshStandardMaterial({color:'#e0c070',metalness:.9,roughness:.3}));pino.rotation.x=Math.PI/2;pino.position.set(s*.014,0,.05);plugue.add(pino);});
 const tom=caixa(.012,.12,.09,'#f6f4ee',[1.968,.3,-1.9],coz,.004);[-1,1].forEach(s=>{const f=new THREE.Mesh(new THREE.CircleGeometry(.008,10),new THREE.MeshBasicMaterial({color:'#2a2a2a'}));f.position.set(-.007,0,s*.014);f.rotation.y=-Math.PI/2;tom.add(f);});
 vent.lookAt(0,0,-.82);}
// ---------- foto na geladeira: Téo e Caio com 6 anos ----------
{const F=tela(256,200);const g=F.g;g.fillStyle='#fffdf6';g.fillRect(0,0,256,200);g.fillStyle='#bfe0f5';g.fillRect(12,12,232,150);g.fillStyle='#8cc56a';g.fillRect(12,120,232,42);
 const kid=(x,pele,cab,blusa,cach)=>{g.fillStyle=blusa;g.fillRect(x-24,92,48,46);g.fillStyle=pele;g.beginPath();g.arc(x,72,26,0,7);g.fill();g.fillStyle=cab;
   if(cach){for(let i=0;i<9;i++){g.beginPath();g.arc(x-22+i*5.5,52+Math.sin(i)*3,8,0,7);g.fill();}}else{g.beginPath();g.moveTo(x-26,66);for(let i=0;i<=6;i++)g.lineTo(x-26+i*8.6,i%2?40:52);g.lineTo(x+26,66);g.quadraticCurveTo(x,48,x-26,66);g.fill();}
   g.fillStyle='#121214';g.beginPath();g.arc(x-9,74,3.5,0,7);g.arc(x+9,74,3.5,0,7);g.fill();g.strokeStyle='#121214';g.lineWidth=2.5;g.beginPath();g.arc(x,80,9,.2,Math.PI-.2);g.stroke();};
 kid(92,'#f3f1ec','#2b2a31','#1f8c8c',false);kid(164,'#a8714f','#24170f','#c8502e',true);
 g.strokeStyle='#3b8fd9';g.lineWidth=5;g.beginPath();g.moveTo(112,100);g.lineTo(144,100);g.stroke(); // abraço
 g.fillStyle='#444';g.font='italic 22px sans-serif';g.textAlign='center';g.fillText('Téo & Caio · 6 anos',128,188);F.t.needsUpdate=true;
 const foto=new THREE.Mesh(new THREE.PlaneGeometry(.17,.133),new THREE.MeshBasicMaterial({map:F.t}));foto.position.set(2.27,1.42,-1.663);foto.rotation.z=-.06;gel.add(foto);
 caixa(.035,.035,.015,'#e8572e',[2.27,1.48,-1.657],gel,.004);}
// ---------- celulares ----------
function criaCelular(cor,lado){const g=new THREE.Group();const corpo=caixa(.072,.15,.009,cor,[0,0,0],g,.003);
  const T=tela(144,300);const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:T.t}));tl.position.z=-.0051;tl.rotation.y=Math.PI;g.add(tl);
  const lente=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.004,14),new THREE.MeshStandardMaterial({color:'#111',metalness:.6,roughness:.2}));lente.rotation.x=Math.PI/2;lente.position.set(-.02,.058,.0055);g.add(lente);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.0045,10,8),new THREE.MeshBasicMaterial({color:'#ff2a2a'}));led.position.set(.0,.058,.006);led.visible=false;g.add(led);
  g.userData={T,led};coz.add(g);return g;}
const celTeo=criaCelular('#2b2f36');{const g=celTeo.userData.T.g;g.fillStyle='#10324f';g.fillRect(0,0,144,300);g.fillStyle='#fff';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('CAIO',72,110);g.font='18px sans-serif';g.fillText('chamando…',72,140);
  g.fillStyle='#e8433a';g.beginPath();g.arc(72,240,22,0,7);g.fill();celTeo.userData.T.t.needsUpdate=true;}
const celCaio=criaCelular('#e9edf2');celCaio.userData.led.scale.setScalar(1.8);{const g=celCaio.userData.T.g;g.fillStyle='#223';g.fillRect(0,0,144,300);g.fillStyle='#ff3030';g.beginPath();g.arc(72,260,16,0,7);g.fill();celCaio.userData.T.t.needsUpdate=true;}
celCaio.userData.led.visible=true;

