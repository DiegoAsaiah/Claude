// =====================================================================================
// PERSONAGENS E OBJETOS DE MÃO
// =====================================================================================
const ESC=1.25,ESC_V=1.45,ESC_H=1.36,ESC_C=1.3,ESC_S=1.45;
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:cl((yaw/.9*amt+.2)/.4)*.4-.2,fy:cl((pit/.55*amt+.18)/.36)*.36-.18};}
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI);
const RY=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const mats=(g,hex)=>{const s=new Set();g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()===hex)s.add(o.material);});return [...s];};
function segura(P,mao,holder,pose,ofs,hh,esc){ajustaMao(mao,pose.q);colocaNaMao(mao,holder,pose.u,pose.n,ofs);holder.scale.setScalar(esc);fechaDedos(mao,holder,hh);}
// ---------- Téo (moletom de sempre) ----------
let ET=POSE0();
const PK=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position,semente:91});const teo=PK.grupo;teo.scale.setScalar(ESC);cena.add(teo);
const cabK=acharCabeca(teo);const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
// casquinha seca no nariz (desde o b1) e fio novo de sangue (só a partir do b22)
{const m=new THREE.Mesh(new THREE.SphereGeometry(.0045,10,8),new THREE.MeshBasicMaterial({color:'#4a1414'}));m.scale.set(1.2,.7,.25);m.position.set(.01,-.05,Math.sqrt(.19*.19-.01*.01-.05*.05)+.0008);cabK.add(m);}
const fioSangue=new THREE.Mesh(new THREE.CapsuleGeometry(.0026,.016,4,8),new THREE.MeshBasicMaterial({color:'#9a1414'}));fioSangue.position.set(.012,-.062,.182);fioSangue.rotation.x=-.25;cabK.add(fioSangue);
// eletrodos na testa (b1–b7) e cabos até o monitor (o cabo desce por trás da cabeça, sem atravessar)
const eletros=[-.06,.06].map(x=>{const g=new THREE.Group();const d=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.006,16),toon('#f2f2f2')),.002);d.rotation.x=Math.PI/2;g.add(d);
  const c=new THREE.Mesh(new THREE.SphereGeometry(.006,8,6),toon('#3a6ad8'));c.position.z=.005;g.add(c);const z=Math.sqrt(.19*.19-x*x-.07*.07);g.position.set(x,.07,z+.002);g.lookAt(V(x*2,.14,z*2));cabK.add(g);return g;});
const caboM=toon('#2a2e36');const cabos=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(),V(0,1,0)]),24,.0045,6),caboM);cena.add(m);return m;});
function poeCabos(vis){cabos.forEach((m,i)=>{m.visible=vis;if(!vis)return;const e=eletros[i];e.updateMatrixWorld(true);const a=e.localToWorld(V(0,0,.004));
  const lado=cabK.localToWorld(V((i?1:-1)*.2,.12,-.02)),atr=cabK.localToWorld(V((i?1:-1)*.12,.05,-.22)),pesc=cabK.localToWorld(V(0,-.25,-.2));
  const mon=monitor.localToWorld(V(-.2,1.15,-.05));const meio=pesc.clone().lerp(mon,.5);meio.y=Math.min(pesc.y,mon.y)-.35;
  const sobe=a.clone().add(cabK.localToWorld(V(0,1,0)).sub(cabK.localToWorld(V())).multiplyScalar(.04));
  const cv=new THREE.CatmullRomCurve3([a,sobe,lado,atr,pesc,meio,mon]);m.geometry.dispose();m.geometry=new THREE.TubeGeometry(cv,48,.0045,6);});}
// cabelo do poder: 0 = preto · .35 = pontas · .55 = médio · .85 = forte
const PODER_C=new THREE.Color('#47c8ff'),PODER_F=new THREE.Color('#2a8fca');
const pontaTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=2;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,64,0);
  g.addColorStop(0,'#000');g.addColorStop(.45,'#000');g.addColorStop(.8,'#999');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,64,2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
let cabMats=null;
function poderCabelo(pw){
  if(!cabMats){let fio=null,cal=null,fun=null;
    cabK.traverse(o=>{if(!o.isMesh||!o.material||!o.material.isMeshToonMaterial)return;const h=o.material.color.getHexString();
      if(h==='121216')fun=o.material;
      if(h==='2b2a31'||o.material===cal){cal=o.material;if(o.geometry.type==='TubeGeometry'){if(!fio){fio=o.material.clone();fio.emissiveMap=pontaTex;fio.emissive=new THREE.Color(0,0,0);}o.material=fio;}}});
    cabMats={fio,cal,fun};}
  const {fio,cal,fun}=cabMats,cheio=sm((pw-.6)/.4);
  if(fio){fio.color.set('#2b2a31').lerp(PODER_C,.75*cheio);fio.emissive.copy(PODER_C).multiplyScalar(Math.min(1,pw*1.3));fio.emissiveIntensity=1;}
  if(cal){cal.color.set('#2b2a31').lerp(PODER_C,.75*cheio);cal.emissive=cal.emissive||new THREE.Color();cal.emissive.copy(PODER_C).multiplyScalar(.3*cheio);}
  if(fun){fun.color.set('#121216').lerp(PODER_F,Math.min(1,pw*1.4));fun.emissive.copy(PODER_F).multiplyScalar(.15*Math.min(1,pw*1.6)+.25*cheio);}}
poderCabelo(0);
// ---------- Coronel Vargas ----------
let EV=POSE0();
const PV=criaPersonagem3D(()=>EV,{estilo:'vargas2',camPos:()=>camK.position});const vargas=PV.grupo;vargas.scale.setScalar(ESC_V);cena.add(vargas);
const cabV=acharCabeca(vargas);const faceV=()=>{vargas.updateMatrixWorld(true);return cabV.localToWorld(V(0,0,0));};
// ---------- Dra. Helena ----------
let EH=POSE0();
const PH=criaPersonagem3D(()=>EH,{estilo:'helena',camPos:()=>camK.position});const helena=PH.grupo;helena.scale.setScalar(ESC_H);cena.add(helena);
const cabH=acharCabeca(helena);const faceH=()=>{helena.updateMatrixWorld(true);return cabH.localToWorld(V(0,0,0));};
const oculosH=cabH.children.filter(o=>o.isMesh&&((o.geometry.type==='TorusGeometry'&&Math.abs(o.geometry.parameters.radius-.042)<1e-6)||(o.geometry.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-.03)<1e-6&&Math.abs(o.geometry.parameters.radiusTop-.004)<1e-6)));
const oculosMao=new THREE.Group();{const om=toon('#2a2a30');for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.TorusGeometry(.042,.005,8,28),om);a.position.x=s*.058;oculosMao.add(a);}
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.03,6),om);h.rotation.z=Math.PI/2;oculosMao.add(h);}
oculosMao.scale.setScalar(1/ESC_H);oculosMao.visible=false;
// ---------- Caio e soldado ----------
let EC=POSE0();
const PC=criaPersonagem3D(()=>EC,{estilo:'caio',camPos:()=>camK.position});const caio=PC.grupo;caio.scale.setScalar(ESC_C);cena.add(caio);
const cabC=acharCabeca(caio);const faceC=()=>{caio.updateMatrixWorld(true);return cabC.localToWorld(V(0,0,0));};
let ES=POSE0();
const PS=criaPersonagem3D(()=>ES,{estilo:'soldado',camPos:()=>camK.position});const sold=PS.grupo;sold.scale.setScalar(ESC_S);cena.add(sold);
const cabS=acharCabeca(sold);const faceS=()=>{sold.updateMatrixWorld(true);return cabS.localToWorld(V(0,0,0));};
// ---------- celulares (Téo, Caio) ----------
const CEL_W=432,CEL_HH=936;
function criaCelular(cor){const g=new THREE.Group();caixa(.072,.15,.009,cor,[0,0,0],g,.003);
  const T=tela(CEL_W,CEL_HH);const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:T.t,toneMapped:false}));tl.position.z=-.0051;tl.rotation.y=Math.PI;g.add(tl);
  const lente=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.004,14),new THREE.MeshStandardMaterial({color:'#111',metalness:.6,roughness:.2}));lente.rotation.x=Math.PI/2;lente.position.set(-.02,.058,.0055);g.add(lente);
  g.userData={T,tl};return g;}
const CEL_H=[.036,.075,.0045],CEL_OFS=V(0,-.02,.0291);
const celT=criaCelular('#23324f');const celTH=new THREE.Group();celTH.add(celT);celT.rotation.y=Math.PI;cena.add(celTH);
const celC=criaCelular('#d8dae0');const celCH=new THREE.Group();celCH.add(celC);celC.rotation.y=Math.PI;cena.add(celCH);
const celV=criaCelular('#111216');const celVH=new THREE.Group();celVH.add(celV);celV.rotation.y=Math.PI;cena.add(celVH);
// ---------- tablet do Vargas (mesmo da parte 5) ----------
const TAB_W=800,TAB_HH=560;const TABT=tela(TAB_W,TAB_HH);
const tabH=new THREE.Group();const tab=new THREE.Group();tabH.add(tab);cena.add(tabH);
{caixa(.25,.18,.01,'#1a1c20',[0,0,0],tab,.003);const s=new THREE.Mesh(new THREE.PlaneGeometry(.23,.161),new THREE.MeshBasicMaterial({map:TABT.t,toneMapped:false}));s.position.z=.0055;tab.add(s);}
tab.rotation.z=Math.PI/2;
const TAB_HALF=[.09,.125,.005];
// ---------- copo de plástico do Téo (amassa no b14 sem sumir) ----------
const copoH=new THREE.Group();const copo=new THREE.Group();copoH.add(copo);cena.add(copoH);
{const m=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.036,.028,.1,18,1,true),toon('#eef2f6',{side:THREE.DoubleSide})),.002);copo.add(m);
 const f=new THREE.Mesh(new THREE.CircleGeometry(.028,16),toon('#d8dde3'));f.rotation.x=-Math.PI/2;f.position.y=-.05;copo.add(f);
 const ag=new THREE.Mesh(new THREE.CircleGeometry(.032,16),new THREE.MeshStandardMaterial({color:'#bcdcf0',transparent:true,opacity:.7}));ag.rotation.x=-Math.PI/2;ag.position.y=.02;copo.add(ag);}
const COPO_H=[.036,.05,.036];
