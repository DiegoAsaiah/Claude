
// =====================================================================================
// PERSONAGENS E OBJETOS DE MÃO
// =====================================================================================
const ESC=1.25,ESC_V=1.45,ESC_H=1.36;
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:cl((yaw/.9*amt+.2)/.4)*.4-.2,fy:cl((pit/.55*amt+.18)/.36)*.36-.18};}
const tr=(t,a,f=1)=>V(ruido(t*f,1)*a,ruido(t*f,4)*a,ruido(t*f,7)*a*.5);
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI);
const angL=(a,b,u)=>{let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*u;};
const RY=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
// ---------- Téo: dois "figurinos" (pijama até a batida 12; moletom de sempre a partir da 13) ----------
let ET=POSE0();
const PKp=criaPersonagem3D(()=>ET,{estilo:'teo',cores:{moletom:'#8aa6d6',moletomEsc:'#5d7fb0',calca:'#8aa6d6',simbolo:false},camPos:()=>camK.position,semente:77});
const PKm=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position,semente:77});
[PKp,PKm].forEach(P=>{P.grupo.scale.setScalar(ESC);cena.add(P.grupo);});
let PK=PKp,teo=PKp.grupo;
const cabKp=acharCabeca(PKp.grupo),cabKm=acharCabeca(PKm.grupo);let cabK=cabKp;
const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
// pele (para empalidecer na montagem) e bochechas (para corar com a mensagem da Lara)
const mats=(g,hex)=>{const s=new Set();g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()===hex)s.add(o.material);});return [...s];};
const PELE_T=[...mats(PKp.grupo,'f3f1ec'),...mats(PKm.grupo,'f3f1ec')],BOCH_T=[...mats(PKp.grupo,'f0a090'),...mats(PKm.grupo,'f0a090')];
function corTeo(palido,corado){PELE_T.forEach(m=>m.color.set('#f3f1ec').lerp(new THREE.Color('#d9e2e6'),palido).lerp(new THREE.Color('#f6d6cc'),corado*.5));
  BOCH_T.forEach(m=>m.color.set('#f0a090').lerp(new THREE.Color('#d9e2e6'),palido*.7).lerp(new THREE.Color('#ff4a4a'),corado));}
// casquinha de sangue seco no nariz (do esforço do carro), nos dois figurinos
for(const c of [cabKp,cabKm]){const m=new THREE.Mesh(new THREE.SphereGeometry(.0045,10,8),new THREE.MeshBasicMaterial({color:'#4a1414'}));m.scale.set(1.2,.7,.25);m.position.set(.01,-.05,Math.sqrt(.19*.19-.01*.01-.05*.05)+.0008);c.add(m);}
// cabelo do poder (o mesmo das partes 3 e 4): 0.35 = pontas azulando · 0.55 = médio · 0.85 = forte. Só o figurino de moletom usa (laboratório)
const PODER_C=new THREE.Color('#47c8ff'),PODER_F=new THREE.Color('#2a8fca');
const pontaTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=2;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,64,0);
  g.addColorStop(0,'#000');g.addColorStop(.45,'#000');g.addColorStop(.8,'#999');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,64,2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
let cabMats=null;
function poderCabelo(pw){
  if(!cabMats){let fio=null,cal=null,fun=null;
    cabKm.traverse(o=>{if(!o.isMesh||!o.material||!o.material.isMeshToonMaterial)return;const h=o.material.color.getHexString();
      if(h==='121216')fun=o.material;
      if(h==='2b2a31'||o.material===cal){cal=o.material;if(o.geometry.type==='TubeGeometry'){if(!fio){fio=o.material.clone();fio.emissiveMap=pontaTex;fio.emissive=new THREE.Color(0,0,0);}o.material=fio;}}});
    cabMats={fio,cal,fun};}
  const {fio,cal,fun}=cabMats,cheio=sm((pw-.6)/.4);
  if(fio){fio.color.set('#2b2a31').lerp(PODER_C,.75*cheio);fio.emissive.copy(PODER_C).multiplyScalar(Math.min(1,pw*1.3));fio.emissiveIntensity=1;}
  if(cal){cal.color.set('#2b2a31').lerp(PODER_C,.75*cheio);cal.emissive=cal.emissive||new THREE.Color();cal.emissive.copy(PODER_C).multiplyScalar(.3*cheio);}
  if(fun){fun.color.set('#121216').lerp(PODER_F,Math.min(1,pw*1.4));fun.emissive.copy(PODER_F).multiplyScalar(.15*Math.min(1,pw*1.6)+.25*cheio);}}
poderCabelo(0);
// ---------- Coronel Vargas (estilo vargas2, cabeça triângulo invertido) ----------
let EV=POSE0();
const PV=criaPersonagem3D(()=>EV,{estilo:'vargas2',camPos:()=>camK.position});const vargas=PV.grupo;vargas.scale.setScalar(ESC_V);cena.add(vargas);
const cabV=acharCabeca(vargas);const faceV=()=>{vargas.updateMatrixWorld(true);return cabV.localToWorld(V(0,0,0));};
// óculos escuros e quepe podem ir para a mão (guarda o lugar original para voltar)
const lugar=o=>({pai:o.parent,p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()});
const OC0=lugar(PV.vargas.oculos),QP0=lugar(PV.vargas.quepe);
function volta(o,L0){if(o.parent!==L0.pai)L0.pai.add(o);o.position.copy(L0.p);o.quaternion.copy(L0.q);o.scale.copy(L0.s);}
function naMao(o,mao,p,rx=0,ry=0,rz=0){if(o.parent!==mao)mao.add(o);o.position.copy(p);o.rotation.set(rx,ry,rz);}
// ---------- Dra. Helena (jaleco, óculos redondos, rabo de cavalo) ----------
let EH=POSE0();
const PH=criaPersonagem3D(()=>EH,{estilo:'helena',camPos:()=>camK.position});const helena=PH.grupo;helena.scale.setScalar(ESC_H);cena.add(helena);
const cabH=acharCabeca(helena);const faceH=()=>{helena.updateMatrixWorld(true);return cabH.localToWorld(V(0,0,0));};
const oculosH=cabH.children.filter(o=>o.isMesh&&((o.geometry.type==='TorusGeometry'&&Math.abs(o.geometry.parameters.radius-.042)<1e-6)||(o.geometry.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-.03)<1e-6&&Math.abs(o.geometry.parameters.radiusTop-.004)<1e-6)));
const oculosMao=new THREE.Group();{const om=toon('#2a2a30');for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.TorusGeometry(.042,.005,8,28),om);a.position.x=s*.058;oculosMao.add(a);}
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.03,6),om);h.rotation.z=Math.PI/2;oculosMao.add(h);for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.003,.003,.14,6),om);p.rotation.x=Math.PI/2;p.position.set(s*.1,0,-.06);oculosMao.add(p);}}
oculosMao.scale.setScalar(1/ESC_H);oculosMao.visible=false;
// prancheta da Helena (folha com tabela, caneta presa)
const PRAN_T=tela(256,340);{const g=PRAN_T.g;g.fillStyle='#fbfaf4';g.fillRect(0,0,256,340);g.fillStyle='#2a3a5a';g.font='bold 22px Inter,sans-serif';g.fillText('TESTE CEGO',20,40);
  g.strokeStyle='#9aa3ad';g.lineWidth=2;for(let i=0;i<10;i++){g.strokeRect(20,60+i*26,216,26);g.fillStyle='#4a5a7a';g.font='16px Inter,sans-serif';g.fillText(String(i+1),28,79+i*26);}PRAN_T.t.needsUpdate=true;}
let pranMarcas=-1;
function desenhaPrancheta(n){if(n===pranMarcas)return;pranMarcas=n;const g=PRAN_T.g;for(let i=0;i<10;i++){g.fillStyle='#fbfaf4';g.fillRect(60,62+i*26,170,22);if(i<n){g.fillStyle='#1a8a3a';g.font='bold 20px Inter,sans-serif';g.fillText('✔',190,80+i*26);}}PRAN_T.t.needsUpdate=true;}
const pranH=new THREE.Group();const pran=new THREE.Group();pranH.add(pran);pranH.scale.setScalar(1/ESC_H);cena.add(pranH);
{caixa(.23,.31,.008,'#b08050',[0,0,0],pran,.003);const f=new THREE.Mesh(new THREE.PlaneGeometry(.2,.265),new THREE.MeshBasicMaterial({map:PRAN_T.t}));f.position.set(0,-.012,.0045);pran.add(f);
  caixa(.09,.03,.014,'#9aa0a6',[0,.14,.007],pran,.002);}
const PRAN_H=[.115,.155,.006];
// ---------- celular do Téo (capa azul-escura). Tela desenhada pela mesma função dos inserts ----------
const CEL_W=432,CEL_HH=936;
function criaCelular(cor){const g=new THREE.Group();caixa(.072,.15,.009,cor,[0,0,0],g,.003);
  const T=tela(CEL_W,CEL_HH);const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:T.t}));tl.position.z=-.0051;tl.rotation.y=Math.PI;g.add(tl);
  const lente=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.004,14),new THREE.MeshStandardMaterial({color:'#111',metalness:.6,roughness:.2}));lente.rotation.x=Math.PI/2;lente.position.set(-.02,.058,.0055);g.add(lente);
  g.userData={T,tl};return g;}
const cel=criaCelular('#23324f');
const celH=new THREE.Group();celH.add(cel);cel.rotation.y=Math.PI;celH.scale.setScalar(1/ESC);cena.add(celH);
const CEL_H=[.036,.075,.0045],CEL_OFS=V(0,-.02,.0291);
const luzCel=new THREE.PointLight('#4a8aff',0,1.6,1.6);cena.add(luzCel);
// ---------- tablet do Vargas ----------
const TAB_W=800,TAB_HH=560;const TABT=tela(TAB_W,TAB_HH);
const tabH=new THREE.Group();const tab=new THREE.Group();tabH.add(tab);tabH.scale.setScalar(1/ESC_V);cena.add(tabH);
{caixa(.25,.18,.01,'#1a1c20',[0,0,0],tab,.003);const s=new THREE.Mesh(new THREE.PlaneGeometry(.23,.161),new THREE.MeshBasicMaterial({map:TABT.t}));s.position.z=.0055;tab.add(s);}
tab.rotation.z=Math.PI/2; // eixo comprido do tablet na horizontal da pegada (u = eixo y do suporte)
const TAB_HALF=[.09,.125,.005];
// ---------- figurantes na calçada (celulares erguidos; um repórter com microfone; um cinegrafista) ----------
const FIG=[
  {e:'caio',c:{moletom:'#4a7a3a',moletomEsc:'#2f5226',calca:'#3a3f4a',pele:'#c08a62',cabelo:'#1a1410'},p:V(-3.0,.14,2.3)},
  {e:'lara',c:{moletom:'#d86a8a',moletomEsc:'#9a4a62',calca:'#2f3a5a',cabelo:'#2a1a10'},p:V(-2.2,.14,2.6)},
  {e:'helena',c:{moletom:'#e8c040',moletomEsc:'#a88a20',calca:'#4a3a2a',pele:'#d8a880',cabelo:'#3a2a1a'},p:V(.1,.14,2.5)},
  {e:'caio',c:{moletom:'#3a5a9a',moletomEsc:'#24386a',calca:'#2a2a30',pele:'#8a5a3e',cabelo:'#141010'},p:V(1.0,.14,2.2)},
  {e:'lara',c:{moletom:'#8a5ac8',moletomEsc:'#5a3a8a',calca:'#3a4a6a',pele:'#e8c0a0',cabelo:'#c89040'},p:V(2.0,.14,2.6)},
  {e:'caio',c:{moletom:'#d8643a',moletomEsc:'#9a4426',calca:'#3a3f4a',pele:'#e0b090',cabelo:'#5a3a20'},p:V(-1.0,.005,3.6)},
  {e:'helena',c:{moletom:'#2a2f3a',moletomEsc:'#1a1d24',calca:'#2a2a30',pele:'#c89a78',cabelo:'#1a1a1a',oculos:false},p:V(3.4,.005,4.2),rep:true},
];
const figs=FIG.map((f,i)=>{let E=POSE0();const P=criaPersonagem3D(()=>E,{estilo:f.e,cores:f.c,camPos:()=>camK.position,semente:100+i*13});P.grupo.scale.setScalar(1.3+(i%3)*.06);cena.add(P.grupo);P.grupo.position.copy(f.p);
  const ch=new THREE.Group();const c=new THREE.Group();ch.add(c);caixa(.072,.15,.009,['#1a1a1e','#e8e8ea','#c84a4a','#2a4a8a'][i%4],[0,0,0],c,.003);
  const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({color:'#9ac8ff'}));tl.position.z=.0051;c.add(tl);ch.scale.setScalar(1/P.grupo.scale.x);cena.add(ch);
  if(f.rep){c.visible=false;const mic=new THREE.Group();const cb=new THREE.Mesh(new THREE.CylinderGeometry(.015,.012,.2,10),toon('#1a1a1e'));mic.add(cb);const bola=comOl(new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),toon('#3a3a40')),.004);bola.position.y=.12;mic.add(bola);
    const cubo=caixa(.07,.05,.07,'#d8322e',[0,.06,0],mic,.003);ch.add(mic);ch.userData.mic=mic;}
  return {P,get E(){return E;},set E(v){E=v;},f,ch,cab:acharCabeca(P.grupo),i};});
// cinegrafista com a câmera no ombro (perto da van)
let ECam=POSE0();
const PCam=criaPersonagem3D(()=>ECam,{estilo:'caio',cores:{moletom:'#5a5a62',moletomEsc:'#3a3a40',calca:'#2a2a30',pele:'#b07a58',cabelo:'#1a1410'},camPos:()=>camK.position,semente:333});
PCam.grupo.scale.setScalar(1.4);cena.add(PCam.grupo);const cabCam=acharCabeca(PCam.grupo);
const camTV=new THREE.Group();{caixa(.16,.2,.42,'#2a2a30',[0,0,0],camTV,.006);const l=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.16,14),toon('#141416'));l.rotation.x=Math.PI/2;l.position.z=.28;camTV.add(l);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.012,8,6),new THREE.MeshBasicMaterial({color:'#ff2020'}));led.position.set(.05,.11,.18);camTV.add(led);}
cena.add(camTV);
