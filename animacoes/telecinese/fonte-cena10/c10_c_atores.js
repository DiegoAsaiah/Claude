// =====================================================================================
// PERSONAGENS E OBJETOS
// =====================================================================================
const ESC=1.25,ESC_M=.92;
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:cl((yaw/.9*amt+.2)/.4)*.4-.2,fy:cl((pit/.55*amt+.18)/.36)*.36-.18};}
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI);
function segura(P,mao,holder,pose,ofs,hh,esc){ajustaMao(mao,pose.q);colocaNaMao(mao,holder,pose.u,pose.n,ofs);holder.scale.setScalar(esc);fechaDedos(mao,holder,hh);}
// ---------- Téo (moletom da parte 2, poder desligado) em pé atrás da ilha ----------
let ET=POSE0();
const PK=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position,semente:91});const teo=PK.grupo;teo.scale.setScalar(ESC);teo.position.copy(W2(coz,V(0,0,-.82)));cena.add(teo);
const cabK=acharCabeca(teo);const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
teo.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.material.color.getHexString()==='dedad0')o.material.color.set('#f3f1ec');}); // sem anel no olho (rev. P8)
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
// ---------- menina de Osaka (9 anos): estilo da Lara com paleta própria, proporção de criança (cabeça maior) ----------
let EM=POSE0();
const PM=criaPersonagem3D(()=>EM,{estilo:'lara',cores:{pele:'#f4dcc6',cabelo:'#17151a',cabeloFundo:'#0e0d11',moletom:'#a8d4f0',moletomEsc:'#6a9cc0',calca:'#2e3a5a',sola:'#f2c230',bochecha:'#f4a0a0',pupila:'#140e0a'},camPos:()=>camV.position,semente:57});
const menina=PM.grupo;menina.scale.setScalar(ESC_M);cena.add(menina);
const cabM=acharCabeca(menina);cabM.scale.setScalar(1.14);const faceM=()=>{menina.updateMatrixWorld(true);return cabM.localToWorld(V(0,0,0));};
// presilha amarela do lado do cabelo
{const pr=comOl(new THREE.Mesh(new RoundedBoxGeometry(.06,.022,.016,2,.006),toon('#f2c230')),.002);pr.position.set(.13,.11,.11);pr.rotation.set(0,.7,.5);cabM.add(pr);}
for(const c of [cabK,cabM])c.traverse(o=>{if(o.isMesh){o.receiveShadow=false;o.castShadow=false;}}); // rosto sem sombra própria (sem disco no olho)
const MENINA_P=W2(osa,V(0,.4+.02-.47*ESC_M,.42));
// ---------- lápis amarelo hexagonal (borracha rosa, ponta apontada) deitado na mesa ----------
const lapis=new THREE.Group();osa.add(lapis);
{const corpo=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.0042,.0042,.15,6),toon('#f2c230')),.0008);corpo.rotation.z=Math.PI/2;lapis.add(corpo);
 const mad=comOl(new THREE.Mesh(new THREE.ConeGeometry(.0042,.018,6),toon('#e8c89a')),.0006);mad.rotation.z=-Math.PI/2;mad.position.x=.084;lapis.add(mad);
 const gr=new THREE.Mesh(new THREE.ConeGeometry(.0015,.0066,8),toon('#2a2a2e'));gr.rotation.z=-Math.PI/2;gr.position.x=.0905;lapis.add(gr);
 const an=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.0045,.012,12),new THREE.MeshStandardMaterial({color:'#c8ccd2',metalness:.8,roughness:.3}));an.rotation.z=Math.PI/2;an.position.x=-.081;lapis.add(an);
 const bo=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.0043,.0043,.012,12),toon('#f29ab8')),.0006);bo.rotation.z=Math.PI/2;bo.position.x=-.093;lapis.add(bo);
 lapis.traverse(o=>{if(o.isMesh)o.castShadow=true;});}
// sombra de contato do lápis (fica colada na mesa enquanto ele gira)
const sombraLap=new THREE.Mesh(new THREE.PlaneGeometry(.18,.01),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.16,depthWrite:false}));sombraLap.rotation.x=-Math.PI/2;osa.add(sombraLap);
const LAPIS_P=V(0,MESA_O+.0042,-.06);
// ---------- celular do Téo (o mesmo das partes 5–8, capa azul-escura): segurado na mão direita ----------
const CEL_W=432,CEL_HH=936;
const rtV=new THREE.WebGLRenderTarget(270,480,{samples:0});rtV.texture.colorSpace=THREE.SRGBColorSpace;
function criaCelular(cor){const g=new THREE.Group();caixa(.072,.15,.009,cor,[0,0,0],g,.003);
  const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:rtV.texture,toneMapped:false}));tl.position.z=-.0051;tl.rotation.y=Math.PI;g.add(tl);
  const lente=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.004,14),new THREE.MeshStandardMaterial({color:'#111',metalness:.6,roughness:.2}));lente.rotation.x=Math.PI/2;lente.position.set(-.02,.058,.0055);g.add(lente);
  g.userData={tl};return g;}
const cel=criaCelular('#23324f');
const celH=new THREE.Group();celH.add(cel);cel.rotation.y=Math.PI;celH.scale.setScalar(1/ESC);cena.add(celH);
const CEL_H=[.036,.075,.0045],CEL_OFS=V(0,-.02,.0291);
const luzCel=new THREE.PointLight('#bcd4ff',1.6,1.2,1.6);cena.add(luzCel);
