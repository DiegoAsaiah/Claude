// =====================================================================================
// PERSONAGENS
// =====================================================================================
const ESC=1.25,ESC_V=1.45,ESC_L=1.18,ESC_C=1.25,ESC_S=1.45;
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:cl((yaw/.9*amt+.2)/.4)*.4-.2,fy:cl((pit/.55*amt+.18)/.36)*.36-.18};}
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI);
const RY=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const angL=(a,b,u)=>{let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*u;};
// ---------- Téo ----------
let ET=POSE0();
const PK=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position,semente:91});const teo=PK.grupo;teo.scale.setScalar(ESC);cena.add(teo);
const cabK=acharCabeca(teo);const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
{const m=new THREE.Mesh(new THREE.SphereGeometry(.0045,10,8),new THREE.MeshBasicMaterial({color:'#4a1414'}));m.scale.set(1.2,.7,.25);m.position.set(.01,-.05,Math.sqrt(.19*.19-.01*.01-.05*.05)+.0008);cabK.add(m);}
// sangue novo (b15): escorre do nariz até o queixo
const fioSangue=new THREE.Mesh(new THREE.CapsuleGeometry(.0028,.05,4,8),new THREE.MeshBasicMaterial({color:'#a01212'}));fioSangue.position.set(.012,-.062,.182);fioSangue.rotation.x=-.2;fioSangue.geometry.translate(0,-.025,0);cabK.add(fioSangue);
// cabelo do poder (igual às partes 3–6): 0 preto · .55 médio · .85 forte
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
  const {fio,cal,fun}=cabMats,cheio=sm((pw-.4)/.6);
  if(fio){fio.color.set('#2b2a31').lerp(PODER_C,.75*cheio);fio.emissive.copy(PODER_C).multiplyScalar(Math.min(1,pw*1.3));fio.emissiveIntensity=1+.9*sm((pw-.9)/.1);} // acima de .9 (esforço máximo): pontas brilham mais
  if(cal){cal.color.set('#2b2a31').lerp(PODER_C,.75*cheio);cal.emissive=cal.emissive||new THREE.Color();cal.emissive.copy(PODER_C).multiplyScalar(.3*cheio);}
  if(fun){fun.color.set('#121216').lerp(PODER_F,Math.min(1,pw*1.4));fun.emissive.copy(PODER_F).multiplyScalar(.15*Math.min(1,pw*1.6)+.25*cheio+.35*sm((pw-.9)/.1));}}
poderCabelo(0);
// ---------- Vargas (banco da frente) e motorista (soldado) ----------
let EV=POSE0();const PV=criaPersonagem3D(()=>EV,{estilo:'vargas2',camPos:()=>camK.position});const vargas=PV.grupo;vargas.scale.setScalar(ESC_V*.92);cena.add(vargas);
const cabV=acharCabeca(vargas);const faceV=()=>{vargas.updateMatrixWorld(true);return cabV.localToWorld(V(0,0,0));};
let ES=POSE0();const PS=criaPersonagem3D(()=>ES,{estilo:'soldado',camPos:()=>camK.position});const sold=PS.grupo;sold.scale.setScalar(ESC_S*.92);cena.add(sold);
// ---------- Lara (de fone e capa de chuva amarela por cima do moletom) ----------
let ELa=POSE0();const PLa=criaPersonagem3D(()=>ELa,{estilo:'lara',camPos:()=>camK.position,semente:33});const lara=PLa.grupo;lara.scale.setScalar(ESC_L);cena.add(lara);
const cabL=acharCabeca(lara);const faceL=()=>{lara.updateMatrixWorld(true);return cabL.localToWorld(V(0,0,0));};
const fones=new THREE.Group();{const fm=toon('#f4f4f6');for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.SphereGeometry(.03,12,10),fm);c.scale.set(.6,1,1);c.position.set(s*.19,-.02,.0);fones.add(c);}
 const arco=new THREE.Mesh(new THREE.TorusGeometry(.2,.009,6,24,Math.PI),fm);arco.position.y=-.01;arco.rotation.y=Math.PI/2*0;fones.add(arco);}cabL.add(fones);
const foneMao=new THREE.Mesh(new THREE.SphereGeometry(.03,12,10),toon('#f4f4f6'));foneMao.scale.set(.6,1,1);
// ---------- Caio (capacete aberto, na moto) ----------
let EC=POSE0();const PC=criaPersonagem3D(()=>EC,{estilo:'caio',camPos:()=>camK.position});const caio=PC.grupo;caio.scale.setScalar(ESC_C);cena.add(caio);
const cabC=acharCabeca(caio);const faceC=()=>{caio.updateMatrixWorld(true);return cabC.localToWorld(V(0,0,0));};
const capacete=new THREE.Mesh(new THREE.SphereGeometry(.235,24,16,0,Math.PI*2,0,Math.PI*.62),toon('#c8302a'));capacete.position.set(0,.03,-.01);capacete.rotation.x=-.25;capacete.add(new THREE.Mesh(capacete.geometry,contorno(.006)));cabC.add(capacete);
const capChao=new THREE.Mesh(capacete.geometry,toon('#c8302a'));capChao.scale.setScalar(ESC_C);cena.add(capChao);
// moto simples (frente para −z): 2 rodas, tanque, banco, guidão, farol
const moto=new THREE.Group();cena.add(moto);
{const rM=toon('#121317');for(const z of[-.62,.62]){const w=new THREE.Mesh(new THREE.TorusGeometry(.3,.09,10,24),rM);w.rotation.y=Math.PI/2;w.position.set(0,.36,z);moto.add(w);w.add(new THREE.Mesh(w.geometry,contorno(.008)));}
 caixa(.26,.26,.7,'#1f3c7a',[0,.72,-.12],moto,.015);caixa(.22,.1,.55,'#16161a',[0,.86,.32],moto,.012);caixa(.12,.32,.12,'#2a2a30',[0,.6,.45],moto,.01);
 caixa(.7,.04,.04,'#2a2a30',[0,1.05,-.55],moto,.006);caixa(.05,.5,.05,'#3a3a40',[0,.8,-.6],moto,.006);caixa(.2,.16,.12,'#2a2a30',[0,.92,-.68],moto,.008);
 brilho('#fff4d6',1.4,moto,[0,.92,-.78]);const f=new THREE.SpotLight('#fff1c8',14,16,.45,.5,1.5);f.position.set(0,.92,-.75);moto.add(f);const tg=new THREE.Object3D();tg.position.set(0,0,-8);moto.add(tg);f.target=tg;}
// spray de água da derrapagem
const sprayN=120,sprayG=new THREE.BufferGeometry(),sprayP=new Float32Array(sprayN*3);sprayG.setAttribute('position',new THREE.BufferAttribute(sprayP,3));
const sprayS=[...Array(sprayN)].map((_,i)=>{const rr=rndS(1300+i);return [rr()-.5,rr(),rr()-.5,rr()];});
const spray=new THREE.Points(sprayG,new THREE.PointsMaterial({color:'#bcd0f0',size:.05,transparent:true,opacity:0,depthWrite:false}));spray.frustumCulled=false;cena.add(spray);
// ---------- passageiros (38): figuras simples instanciadas (2 chamadas de desenho para todos) ----------
const NPAS=38;
const pasCorpo=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.2,.62,4,10).translate(0,.62,0),toon('#ffffff'),NPAS+12);
const pasCab=new THREE.InstancedMesh(new THREE.SphereGeometry(.15,14,10).translate(0,1.3,0),toon('#e8bc98'),NPAS+12);
pasCorpo.castShadow=pasCab.castShadow=true;pasCorpo.frustumCulled=pasCab.frustumCulled=false;cena.add(pasCorpo,pasCab);
{const rr=rndS(321);const roupas=['#c84a4a','#3a6aa8','#4a8a4a','#8a5ac8','#d8a030','#2a2f3a','#a85a3a','#5a8aa8'],peles=['#f1d2bc','#c99470','#8a5a3e','#e8bc98','#a8714f'];
 for(let i=0;i<NPAS+12;i++){pasCorpo.setColorAt(i,new THREE.Color(roupas[Math.floor(rr()*roupas.length)]));pasCab.setColorAt(i,new THREE.Color(peles[Math.floor(rr()*peles.length)]));}}
const pasOl=new THREE.InstancedMesh(pasCorpo.geometry,contorno(.012),NPAS+12);pasOl.frustumCulled=false;cena.add(pasOl);
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_s=V(1,1,1);
for(let i=0;i<NPAS+12;i++){pasCorpo.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));pasCab.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));pasOl.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));}
function poePas(i,p,ry,esc=1,inc=0){if(!p){_m4.makeScale(0,0,0);}else{_q.setFromEuler(new THREE.Euler(inc,ry,0));_s.setScalar(esc);_m4.compose(p,_q,_s);}pasCorpo.setMatrixAt(i,_m4);pasCab.setMatrixAt(i,_m4);pasOl.setMatrixAt(i,_m4);}
