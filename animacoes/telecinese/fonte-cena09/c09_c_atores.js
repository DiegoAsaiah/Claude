// =====================================================================================
// PERSONAGENS E OBJETOS
// =====================================================================================
const ESC=1.25,ESC_V=1.45,ESC_L=1.18,ESC_C=1.3;
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:cl((yaw/.9*amt+.2)/.4)*.4-.2,fy:cl((pit/.55*amt+.18)/.36)*.36-.18};}
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI);
const RY=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const angL=(a,b,u)=>{let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*u;};
const matsDe=(g,hex)=>{const s=new Set();g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()===hex)s.add(o.material);});return [...s];};
function segura(P,mao,holder,pose,ofs,hh,esc){ajustaMao(mao,pose.q);colocaNaMao(mao,holder,pose.u,pose.n,ofs);holder.scale.setScalar(esc);fechaDedos(mao,holder,hh);}
// ---------- Téo (camisola de hospital azul-clara no lugar do moletom; casquinha de sangue já sarou) ----------
let ET=POSE0();
const PK=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position,semente:91});const teo=PK.grupo;teo.scale.setScalar(ESC);cena.add(teo);
matsDe(teo,'1f8c8c').forEach(m=>m.color.set('#a9cfe6'));matsDe(teo,'0f5560').forEach(m=>m.color.set('#7aa8c8'));
const cabK=acharCabeca(teo);const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
// bochechas: o rubor do b6 sobe a opacidade e avermelha
const bochT=[];teo.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.material.color.getHexString()==='f0a090')bochT.push(o.material);});const bochT0=bochT.map(m=>m.opacity);
function rubor(u){bochT.forEach((m,i)=>{m.opacity=L(bochT0[i],.85,u);m.color.set('#f0a090').lerp(new THREE.Color('#ff4a4a'),u);});}
// curativo pequeno na testa (lembrança da ponte)
teo.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.material.color.getHexString()==='dedad0')o.material.color.set('#f3f1ec');}); // branco do olho = cor da cabeça: sem anel/disco no close (rev. P8 #8)
{const m=comOl(new THREE.Mesh(new THREE.BoxGeometry(.03,.011,.004),toon('#f4e6d4')),.001);const n=V(0,.035,0);n.z=Math.sqrt(.19*.19-n.y*n.y)+.004;m.position.copy(n);m.lookAt(n.clone().multiplyScalar(2));cabK.add(m);} // curativo na ponte do nariz
// cabelo do poder (mesma função das partes 6–7): 0 preto · .35 pontas · .55 médio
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
// ---------- Lara (sem o casaco de chuva) + jaqueta jeans dele por cima das pernas, como cobertor ----------
let ELa=POSE0();const PLa=criaPersonagem3D(()=>ELa,{estilo:'lara',camPos:()=>camK.position,semente:33});const lara=PLa.grupo;lara.scale.setScalar(ESC_L);cena.add(lara);
const cabL=acharCabeca(lara);const faceL=()=>{lara.updateMatrixWorld(true);return cabL.localToWorld(V(0,0,0));};
const jaqueta=new THREE.Group();lara.add(jaqueta);
{const jm=toon('#7ea4d4'),jc=toon('#4a6a98');const c=comOl(new THREE.Mesh(new RoundedBoxGeometry(.5,.05,.42,3,.02),jm),.004);c.position.set(0,.66,.2);c.rotation.x=.12;jaqueta.add(c);
 // manga caída do lado e gola/costura mais escuras
 const mg=comOl(new THREE.Mesh(new RoundedBoxGeometry(.12,.3,.08,2,.03),jm),.004);mg.position.set(.27,.5,.26);mg.rotation.z=.15;jaqueta.add(mg);
 const gl=new THREE.Mesh(new THREE.BoxGeometry(.5,.012,.06),jc);gl.position.set(0,.69,.02);jaqueta.add(gl);
 for(const x of [-.12,.12]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.01,10),toon('#c8a050'));b.position.set(x,.695,.24);jaqueta.add(b);}}
// ---------- Coronel Vargas ----------
let EV=POSE0();
const PV=criaPersonagem3D(()=>EV,{estilo:'vargas2',camPos:()=>camK.position});const vargas=PV.grupo;vargas.scale.setScalar(ESC_V);cena.add(vargas);
const cabV=acharCabeca(vargas);const faceV=()=>{vargas.updateMatrixWorld(true);return cabV.localToWorld(V(0,0,0));};
// óculos escuros na mão (depois de tirar do rosto): mesmo desenho, dobrado
const oculosMao=new THREE.Group();{const om=toon('#15161a');for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(.05,.034,.008),om);a.position.x=s*.03;oculosMao.add(a);}
  const h=new THREE.Mesh(new THREE.BoxGeometry(.11,.006,.006),om);h.position.y=.016;oculosMao.add(h);}
oculosMao.scale.setScalar(1/ESC_V);oculosMao.visible=false;
// ---------- Caio ----------
let EC=POSE0();
const PC=criaPersonagem3D(()=>EC,{estilo:'caio',camPos:()=>camK.position});const caio=PC.grupo;caio.scale.setScalar(ESC_C);cena.add(caio);
matsDe(caio,'c8502e').forEach(m=>m.color.set('#5a1a14'));matsDe(caio,'7d2c17').forEach(m=>m.color.set('#3a100c'));matsDe(caio,'2f3542').forEach(m=>m.color.set('#1c1e26'));
const cabC=acharCabeca(caio);
// rosto sem sombra própria: a sombra do olho/sobrancelha virava um disco em volta do olho nos closes (rev. P8 #8)
for(const c of [cabK,cabL,cabV,cabC])c.traverse(o=>{if(o.isMesh){o.receiveShadow=false;o.castShadow=false;}});const faceC=()=>{caio.updateMatrixWorld(true);return cabC.localToWorld(V(0,0,0));};
// ---------- copo de plástico (o mesmo da parte 6) na mesinha ----------
const copo=new THREE.Group();cena.add(copo);
{const m=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.036,.028,.1,18,1,true),toon('#eef2f6',{side:THREE.DoubleSide})),.002);copo.add(m);
 const f=new THREE.Mesh(new THREE.CircleGeometry(.028,16),toon('#d8dde3'));f.rotation.x=-Math.PI/2;f.position.y=-.05;copo.add(f);}
const agua=new THREE.Mesh(new THREE.CircleGeometry(.032,16),new THREE.MeshStandardMaterial({color:'#9cd0f0',transparent:true,opacity:.8}));agua.rotation.x=-Math.PI/2;agua.position.y=.02;copo.add(agua);
copo.scale.setScalar(1.15);
// ---------- celular do Téo deitado na mesinha (gancho) ----------
const CEL_W=432,CEL_HH=936;
function criaCelular(cor){const g=new THREE.Group();caixa(.072,.15,.009,cor,[0,0,0],g,.003);
  const T=tela(CEL_W,CEL_HH);const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:T.t,toneMapped:false}));tl.position.z=.0051;g.add(tl);
  g.userData={T,tl};return g;}
const celT=criaCelular('#23324f');celT.rotation.set(-Math.PI/2,0,.35);celT.position.copy(PL0(-.72,MESA_Y+.005,-.36));cena.add(celT);celT.scale.setScalar(1.15);
