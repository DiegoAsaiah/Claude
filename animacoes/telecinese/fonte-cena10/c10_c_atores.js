// =====================================================================================
// PERSONAGENS E OBJETOS
// =====================================================================================
const ESC=1.25,ESC_M=.92;
const TEO_Y=-.17,TEO_Z=-1.0; // Téo SENTADO no banquinho da ilha (P.senta+P.cadeira; pés no chão), como na parte 2
const PELE_T='#e4d4bf';
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:cl((yaw/.9*amt+.2)/.4)*.4-.2,fy:cl((pit/.55*amt+.18)/.36)*.36-.18};}
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI);
function segura(P,mao,holder,pose,ofs,hh,esc){ajustaMao(mao,pose.q);colocaNaMao(mao,holder,pose.u,pose.n,ofs);holder.scale.setScalar(esc);fechaDedos(mao,holder,hh);}
// ---------- Téo (moletom da parte 2, poder desligado) em pé atrás da ilha ----------
let ET=POSE0();
const PK=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position,semente:91});const teo=PK.grupo;teo.scale.setScalar(ESC);teo.position.copy(W2(coz,V(0,TEO_Y,TEO_Z)));cena.add(teo);
// figurino e pele copiados da parte 2 (cena03-parte2.html): mesmo estilo 'teo' + bochechas; tons ajustados para o render bater com a P2 (lá a cabeça fica em meia-sombra: bege, moletom verde-escuro)
const matsDe=(g,hex)=>{const s=new Set();g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()===hex)s.add(o.material);});return [...s];};
matsDe(teo,'f3f1ec').forEach(m=>m.color.set(PELE_T));matsDe(teo,'1f8c8c').forEach(m=>m.color.set('#136b62'));matsDe(teo,'0f5560').forEach(m=>m.color.set('#0a4148'));
const cabK=acharCabeca(teo);const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
// branco do olho = o MESMO material toon da pele (iluminado igual ao rosto em qualquer luz): some o disco/monóculo (rev. P8 e P9 #2)
const olhoPele=(g,hexPele)=>{const pele=matsDe(g,hexPele)[0];g.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.material.color.getHexString()==='dedad0'){o.material=pele;o.visible=false;}});}; /* some de vez: o bojo do olho pegava outra faixa de luz toon e virava disco */
olhoPele(teo,PELE_T.slice(1));
{const bochM=new THREE.MeshToonMaterial({color:'#e8d6c6',gradientMap:gm});[-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.046,20,14),bochM);m.position.set(s*.1,-.072,.118);cabK.add(m);m.add(new THREE.Mesh(m.geometry,contorno(.0045)));});} // bochechas da P2
// banquinho da ilha (assento y=.5) embaixo do Téo
{const bq=new THREE.Group();bq.position.copy(W2(coz,V(0,0,TEO_Z-.02)));cena.add(bq);caixa(.38,.05,.34,'#c98a52',[0,.48,0],bq,.01);for(const x of [-.15,.15])for(const z of [-.13,.13])caixa(.035,.46,.035,'#6b4a2c',[x,.23,z],bq,.006);caixa(.32,.025,.025,'#6b4a2c',[0,.18,.13],bq,.004);}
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
const PM=criaPersonagem3D(()=>EM,{estilo:'lara',cores:{cabeloTipo:'franja',pele:'#f4dcc6',cabelo:'#17151a',cabeloFundo:'#0e0d11',moletom:'#5fa6dc',moletomEsc:'#3a78ac',calca:'#2e3a5a',sola:'#f2c230',bochecha:'#f4a0a0',pupila:'#140e0a'},camPos:()=>camV.position,semente:57});
const menina=PM.grupo;menina.scale.setScalar(ESC_M);cena.add(menina);
olhoPele(menina,'f4dcc6');const cabM=acharCabeca(menina);cabM.scale.setScalar(1.14);const faceM=()=>{menina.updateMatrixWorld(true);return cabM.localToWorld(V(0,0,0));};
// presilha amarela GRANDE do lado da franja (visível no plano do vídeo e no close)
{const pr=comOl(new THREE.Mesh(new RoundedBoxGeometry(.095,.03,.02,2,.008),toon('#ffc61a',{emissive:'#5a4200'})),.003);const n=V(.11,.1,0);n.z=Math.sqrt(.198*.198-n.x*n.x-n.y*n.y);pr.position.copy(n);pr.lookAt(n.clone().multiplyScalar(2));pr.rotateZ(.5);cabM.add(pr);}
// visual próprio da menina (rev. P9 #15: não ser clone do Téo): cabelo chanel em capacete (laterais retas até o queixo, abrindo embaixo),
// olhos maiores com cílios, sem as sobrancelhas grossas dele, nariz de botão rosado. Tudo feito aqui na cena: base/personagem-3d.js não muda.
{const cabMat=toon('#17151a'),HRm=.19,gap=2.05;
 const g=new THREE.SphereGeometry(HRm*1.1,48,24,Math.PI/2+gap/2,Math.PI*2-gap,0,Math.PI*.64);
 const bob=comOl(new THREE.Mesh(g,cabMat),.006);bob.scale.set(1.1,1.02,1.04);bob.position.set(0,.012,-.008);cabM.add(bob);
 const pontas=comOl(new THREE.Mesh(new THREE.TorusGeometry(HRm*1.13,.016,8,48,Math.PI*2-gap),cabMat),.004); /* pontas curvadas para dentro na altura do queixo */
 pontas.rotation.set(Math.PI/2,0,Math.PI/2+gap/2);pontas.scale.set(1.1,1.04,1);pontas.position.set(0,-.088+.012,-.008);cabM.add(pontas);
 const pupM=[];cabM.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='140e0a'&&o.parent&&o.parent.parent)pupM.push(o.parent);});
 const cil=new THREE.MeshBasicMaterial({color:'#140e0a'});
 pupM.forEach(pu=>{pu.scale.setScalar(1.28);const piv=pu.parent.parent,sg=Math.sign(piv.position.x)||1;
   for(let i=0;i<2;i++){const l=new THREE.Mesh(new THREE.CapsuleGeometry(.003,.012,3,6),cil);l.position.set(sg*(.025+i*.007),.019-i*.008,.034);l.rotation.z=-sg*(.7+i*.45);piv.add(l);} /* cílios no canto de fora */
   piv.children.forEach(c=>{if(c!==pu.parent)c.children.forEach(m=>{if(m.isMesh&&m.geometry.type==='CapsuleGeometry')m.visible=false;});});}); /* sem sobrancelha grossa (a do Téo): a franja reta cobre a testa e o contorno dela vazava pela franja */
 const nz=new THREE.Mesh(new THREE.SphereGeometry(.012,14,10),toon('#f0a8a0'));nz.position.set(0,-.03,HRm*1.0);nz.scale.set(1.9,1.45,.7);cabM.add(nz);}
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
  // tela igual à da parte 8 (fundo azul-marinho, "Dra. Helena · vídeo" no alto); o vídeo de Osaka toca no meio (9:16)
  const T=tela(216,468);{const x=T.g,gr=x.createLinearGradient(0,0,0,468);gr.addColorStop(0,'#16223e');gr.addColorStop(1,'#0a0f1c');x.fillStyle=gr;x.fillRect(0,0,216,468);
   x.fillStyle='#fff';x.font='700 15px Inter,sans-serif';x.fillText('09:12',14,22);x.fillStyle='#2e8a6a';x.beginPath();x.arc(28,52,14,0,7);x.fill();x.fillStyle='#fff';x.font='900 16px Inter,sans-serif';x.textAlign='center';x.fillText('H',28,58);
   x.textAlign='left';x.font='800 15px Inter,sans-serif';x.fillText('Dra. Helena',50,50);x.fillStyle='#cfe2ff';x.font='600 12px Inter,sans-serif';x.fillText('enviou um vídeo',50,66);T.t.needsUpdate=true;}
  const fundo=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:T.t,toneMapped:false}));fundo.position.z=-.0051;fundo.rotation.y=Math.PI;g.add(fundo);
  const tl=new THREE.Mesh(new THREE.PlaneGeometry(.056,.0996),new THREE.MeshBasicMaterial({map:rtV.texture,toneMapped:false}));tl.position.set(0,-.012,-.0053);tl.rotation.y=Math.PI;g.add(tl);
  const lente=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.004,14),new THREE.MeshStandardMaterial({color:'#111',metalness:.6,roughness:.2}));lente.rotation.x=Math.PI/2;lente.position.set(-.02,.058,.0055);g.add(lente);
  g.userData={tl};return g;}
const cel=criaCelular('#23324f');
const celH=new THREE.Group();celH.add(cel);cel.rotation.y=Math.PI;celH.scale.setScalar(1/ESC);cena.add(celH);
const CEL_H=[.036,.075,.0045],CEL_OFS=V(0,-.02,.0291);
const luzCel=new THREE.PointLight('#bcd4ff',1.6,1.2,1.6);cena.add(luzCel);
