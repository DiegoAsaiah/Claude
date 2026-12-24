// =====================================================================================
// PARTE 3 · objetos novos da cozinha (sempre com lógica: saem dos armários, nada aparece do nada)
// =====================================================================================
const COLHER_BASE=V(.06,1.055,-.16),TIGELA=V(0,1.02,-.16),RELOGIO=V(1.15,1.82,-2.48);
const qRep=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.55,.6,.25));
colher.position.copy(COLHER_BASE);colher.quaternion.copy(qRep); // a colher fica DENTRO da tigela a parte toda
brilho.visible=false;
const achaMesh=(x,y,z)=>{let m=null;coz.children.forEach(o=>{if(!m&&o.isMesh&&Math.abs(o.position.x-x)<.01&&Math.abs(o.position.y-y)<.01&&Math.abs(o.position.z-z)<.01)m=o;});return m;};
// --- porta do armário de baixo (dobradiça à esquerda, x −.69), com o mesmo puxador da parte 2; dentro: o liquidificador
const portaB=new THREE.Group();portaB.position.set(-.69,.44,-1.83);coz.add(portaB);
caixa(.78,.86,.02,'#83b9aa',[.39,0,0],portaB,.006);caixa(.05,.1,.03,'#d9d4c8',[.39,.31,.025],portaB,0);
// --- porta do armário de cima (rente, sem puxador, como a parte 2 mostra; dobradiça à esquerda, x −.9); dentro: o saco de pão
const portaC=new THREE.Group();portaC.position.set(-.9,2.5,-2.11);coz.add(portaC);
caixa(.6,.75,.02,'#83b9aa',[.3,0,0],portaC,0);
// --- liquidificador: base branca, copo transparente com vitamina de banana pela metade, tampa preta, fio solto
const liq=new THREE.Group();coz.add(liq);
{caixa(.17,.12,.17,'#f4f4f0',[0,.06,0],liq,.006);const bt=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.01,12),toon('#3b3f48'));bt.rotation.x=Math.PI/2;bt.position.set(0,.06,.088);liq.add(bt);
 const copo=new THREE.Mesh(new THREE.CylinderGeometry(.078,.062,.24,24,1,true),new THREE.MeshStandardMaterial({color:'#e8f2f8',transparent:true,opacity:.32,roughness:.05,side:THREE.DoubleSide,depthWrite:false}));copo.position.y=.24;liq.add(copo);
 const fundoC=new THREE.Mesh(new THREE.CircleGeometry(.062,24),new THREE.MeshStandardMaterial({color:'#e8f2f8',transparent:true,opacity:.35}));fundoC.rotation.x=-Math.PI/2;fundoC.position.y=.121;liq.add(fundoC);
 const vit=new THREE.Mesh(new THREE.CylinderGeometry(.068,.061,.11,24),toon('#f3e3a6'));vit.position.y=.177;liq.add(vit);liq.userData.vit=vit;
 for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.008,12),toon('#f6edc4'));b.position.set(Math.cos(i*1.3)*.035,.236,Math.sin(i*1.3)*.035);b.rotation.set(.3*i,0,.4);liq.add(b);}
 const tampa=new THREE.Group();tampa.position.y=.365;liq.add(tampa);const tp=new THREE.Mesh(new THREE.CylinderGeometry(.082,.082,.025,24),toon('#2b2f36'));tampa.add(tp);tp.add(new THREE.Mesh(tp.geometry,contorno(.004)));
 const tq=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.02,14),toon('#2b2f36'));tq.position.y=.02;tampa.add(tq);liq.userData.tampa=tampa;
 const fio=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,.03,-.085),V(.02,.01,-.16),V(.09,.004,-.2),V(.16,.004,-.18)]),16,.005,5),toon('#f4f4f0'));liq.add(fio);
 const plug=caixa(.03,.02,.04,'#f4f4f0',[.18,.008,-.17],liq,.004);}
liq.scale.setScalar(1.1);
// --- saco de pão francês (papel pardo) e os pães
const saco=new THREE.Group();coz.add(saco);
{const papel=toon('#c99a62');const corpo=caixa(.22,.26,.13,papel,[0,.13,0],saco,.006);saco.userData.corpo=corpo;
 const dobra=caixa(.22,.04,.135,'#b98a52',[0,.27,0],saco,.004);dobra.rotation.x=-.25;saco.userData.dobra=dobra;
 const T=tela(128,64);T.g.fillStyle='#c99a62';T.g.fillRect(0,0,128,64);T.g.fillStyle='#7a4e22';T.g.font='bold 22px sans-serif';T.g.textAlign='center';T.g.fillText('PADARIA',64,28);T.g.font='16px sans-serif';T.g.fillText('pão francês',64,50);T.t.needsUpdate=true;
 const et=new THREE.Mesh(new THREE.PlaneGeometry(.17,.085),new THREE.MeshBasicMaterial({map:T.t}));et.position.set(0,.14,.0662);saco.add(et);}
const paoGeo=new THREE.SphereGeometry(1,20,12),paoM=toon('#e0a24e'),paoC=toon('#f1d08c');
function criaPao(){const g=new THREE.Group();const m=new THREE.Mesh(paoGeo,paoM);m.scale.set(.085,.042,.05);g.add(m);m.add(new THREE.Mesh(paoGeo,contorno(.06)));
  const c=new THREE.Mesh(new THREE.BoxGeometry(.11,.006,.012),paoC);c.position.y=.04;c.rotation.y=.12;g.add(c);coz.add(g);return g;}
const paoMao=criaPao();paoMao.visible=false;const paoMesa=[...Array(2)].map(()=>{const p=criaPao();p.visible=false;return p;});
const migalhas=[...Array(40)].map((_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.006+(i%3)*.002,6,4),paoM);m.position.set(.1+((i*.37)%1)*.5-.25,.975,-.1+((i*.61)%1)*.35);m.visible=false;coz.add(m);return m;});
// --- fresta da geladeira: sombra no chão quando sobe 2 cm, luz interna pela fresta da porta, o ímã azul que cai
const sombraGel=new THREE.Mesh(new THREE.PlaneGeometry(1.02,.82),new THREE.MeshBasicMaterial({color:'#1a120a',transparent:true,opacity:0,depthWrite:false}));sombraGel.rotation.x=-Math.PI/2;sombraGel.position.set(2.45,.003,-2.05);coz.add(sombraGel);
const frestaLuz=new THREE.Mesh(new THREE.PlaneGeometry(.012,1.9),new THREE.MeshBasicMaterial({color:'#eef6ff',transparent:true,opacity:0}));frestaLuz.position.set(1.99,1.05,-1.672);coz.add(frestaLuz);
const imaCai=caixa(.08,.08,.02,'#3b8fd9',[2.6,1.35,-1.66],coz,.006);imaCai.visible=false;
// --- respingos de vitamina (no ar e nos rostos)
const vitM=new THREE.MeshToonMaterial({color:'#f3e3a6',gradientMap:gm});
const jato=[...Array(18)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),vitM);m.visible=false;coz.add(m);return m;});
// --- vapor da testa ("dá pra fritar ovo")
const vapTesta=[...Array(5)].map(()=>{const v=new THREE.Sprite(new THREE.SpriteMaterial({map:vapT,color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));coz.add(v);return v;});
const gotasSuor=[...Array(4)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.011,10,8),new THREE.MeshStandardMaterial({color:'#dff2ff',roughness:.05,metalness:0,transparent:true,opacity:.85}));m.scale.set(1,1.4,1);m.visible=false;coz.add(m);return m;});

// =====================================================================================
// CORREDOR DA FACULDADE (manhã): granitina, meia parede azul, portas de sala, mural, bebedouro, extintor, janelas FECHADAS com trinco
// O corredor corre ao longo de z; janelas na parede da esquerda (x=−1.6), portas e mural na direita (x=+1.6).
// =====================================================================================
const cor=new THREE.Scene();cor.background=new THREE.Color('#dfe8ee');cor.fog=new THREE.Fog('#e4ecf1',10,26);
cor.environment=coz.environment;cor.environmentIntensity=.3;
cor.add(new THREE.HemisphereLight('#f6f8ff','#b8a98e',1.5));{const f=new THREE.DirectionalLight('#fff6ea',.9);f.position.set(1.5,2.5,6);cor.add(f);}
const solC=new THREE.DirectionalLight('#ffe2b0',3.0);solC.position.set(-7,5,-2);solC.castShadow=true;solC.shadow.mapSize.set(2048,2048);Object.assign(solC.shadow.camera,{left:-6,right:6,top:6,bottom:-6,far:30});solC.shadow.bias=-.0004;solC.shadow.normalBias=.02;cor.add(solC);solC.target.position.set(0,0,-3);cor.add(solC.target);
const cCx=(w,h,d,c,p,ol=.02)=>caixa(w,h,d,c,p,cor,ol);
{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#d9d4ca';g.fillRect(0,0,512,512);
 let sd=3;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<5000;i++){g.fillStyle=['#b9b2a6','#ece8e0','#9e978c','#c8c1b4'][i%4];g.fillRect(rnd()*512,rnd()*512,1+rnd()*3,1+rnd()*3);}
 g.fillStyle='rgba(120,110,95,.35)';for(let i=0;i<=512;i+=128){g.fillRect(i,0,2,512);g.fillRect(0,i,512,2);}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(2,10);
 const chao=new THREE.Mesh(new THREE.PlaneGeometry(3.2,30),new THREE.MeshStandardMaterial({map:tx,roughness:.28,metalness:0}));chao.rotation.x=-Math.PI/2;chao.position.z=-6;chao.receiveShadow=true;cor.add(chao);}
cCx(3.4,.1,30,'#f2f2ee',[0,3.05,-6],0); // teto
// luminárias do teto
for(let z=2;z>-16;z-=3){const l=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.2),new THREE.MeshBasicMaterial({color:'#fbfdff'}));l.rotation.x=Math.PI/2;l.position.set(0,2.995,z);cor.add(l);}
// parede DIREITA: meia parede azul + branco, portas numeradas, mural de cortiça, bebedouro, extintor, lixeiras
cCx(.12,1.1,30,'#8fbcd8',[1.66,.55,-6],0);cCx(.12,1.95,30,'#f4f2ec',[1.66,2.07,-6],0);cCx(.13,.04,30,'#5f8fae',[1.655,1.1,-6],0);
const placaSala=n=>{const T=tela(160,64);T.g.fillStyle='#2f4a62';T.g.fillRect(0,0,160,64);T.g.fillStyle='#fff';T.g.font='bold 30px sans-serif';T.g.textAlign='center';T.g.fillText('SALA '+n,80,43);T.t.needsUpdate=true;return T;};
const portasSala=[];
[[204,-1.2],[205,-5.6],[206,-10.2]].forEach(([n,z])=>{cCx(.06,2.15,1.04,'#ffffff',[1.6,1.075,z],0);const p=cCx(.05,2.05,.9,'#b97c46',[1.57,1.025,z],.01);portasSala.push(p);
  const vis=new THREE.Mesh(new THREE.PlaneGeometry(.24,.5),new THREE.MeshStandardMaterial({color:'#bcd6e6',roughness:.1}));vis.rotation.y=-Math.PI/2;vis.position.set(1.543,1.45,z+.2);cor.add(vis);
  const mac=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),new THREE.MeshStandardMaterial({color:'#d8c27a',metalness:.9,roughness:.25}));mac.position.set(1.53,1.0,z-.33);cor.add(mac);
  const T=placaSala(n);const pl=new THREE.Mesh(new THREE.PlaneGeometry(.3,.12),new THREE.MeshBasicMaterial({map:T.t}));pl.rotation.y=-Math.PI/2;pl.position.set(1.595,2.3,z);cor.add(pl);});
{const T=tela(512,320);const g=T.g;g.fillStyle='#b98a5a';g.fillRect(0,0,512,320);for(let i=0;i<900;i++){g.fillStyle=i%2?'#a97b4c':'#c89a6a';g.fillRect((i*73)%512,(i*41)%320,3,3);}
 [['#f3c94a','MONITORIA',30,30,150,110,-.05],['#e8572e','FESTA',210,40,130,150,.06],['#7cc45a','ACHADOS',360,30,120,100,-.03],['#7fb8ea','',60,170,120,120,.04],['#ffffff','',230,210,110,90,-.07],['#f29a9a','',370,160,110,130,.05]].forEach(([c,t,x,y,w,h,a])=>{
   g.save();g.translate(x+w/2,y+h/2);g.rotate(a);g.fillStyle=c;g.fillRect(-w/2,-h/2,w,h);g.fillStyle='rgba(40,40,40,.85)';g.font='bold 22px sans-serif';g.textAlign='center';if(t)g.fillText(t,0,-h/2+32);
   g.fillStyle='rgba(60,60,60,.35)';for(let k=0;k<3;k++)g.fillRect(-w/2+14,-h/2+48+k*16,w-28,6);g.fillStyle='#d33a2a';g.beginPath();g.arc(0,-h/2+8,5,0,7);g.fill();g.restore();});
 T.t.needsUpdate=true;cCx(.04,1.0,1.6,'#6b4a2c',[1.6,1.65,-3.4],.01);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.92),new THREE.MeshBasicMaterial({map:T.t}));m.rotation.y=-Math.PI/2;m.position.set(1.577,1.65,-3.4);cor.add(m);}
{const b=new THREE.Group();b.position.set(1.42,0,-7.6);cor.add(b);caixa(.32,.95,.3,'#d9dde2',[0,.475,0],b,.01);caixa(.34,.08,.32,'#b9c0c8',[0,.99,0],b,.01);
 const ext=new THREE.Group();ext.position.set(1.5,0,-8.6);cor.add(ext);const e=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.5,16),toon('#d33a2a'));e.position.y=1.15;ext.add(e);e.add(new THREE.Mesh(e.geometry,contorno(.005)));
 [['#3b6fd9',-.0],['#f3c94a',-.42],['#7cc45a',-.84]].forEach(([c,z])=>{caixa(.3,.6,.3,c,[1.42,.3,-12.2+z],cor,.008);});}
// parede ESQUERDA: meia parede + janelões FECHADOS com trinco; lá fora árvores e o prédio vizinho (sol da manhã)
cCx(.12,1.0,30,'#8fbcd8',[-1.66,.5,-6],0);cCx(.12,.5,30,'#f4f2ec',[-1.66,2.8,-6],0);
const foraT=tela(512,256);{const g=foraT.g;const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#bfdcf5');gr.addColorStop(1,'#f6efdc');g.fillStyle=gr;g.fillRect(0,0,512,256);
  g.fillStyle='#e6d7c1';g.fillRect(260,70,250,190);g.fillStyle='#a9c4dc';for(let y=90;y<240;y+=36)for(let x=280;x<500;x+=40)g.fillRect(x,y,24,22);
  g.fillStyle='#7fae6a';[[60,150,90],[170,130,80],[230,170,60],[20,190,70]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();});g.fillStyle='#6a9a58';[[110,175,60],[200,190,50]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();});
  g.fillStyle='#9fbf7a';g.fillRect(0,230,512,26);foraT.t.needsUpdate=true;}
const janelas=[];
for(let k=0;k<7;k++){const z=1.2-k*2.4;const f=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.5),new THREE.MeshBasicMaterial({map:foraT.t}));f.rotation.y=Math.PI/2;f.position.set(-1.72,1.78,z);cor.add(f);
  // caixilho de alumínio: moldura, travessa do meio e TRINCO (janela fechada)
  const al='#c9ced6';cCx(.06,.06,2.06,al,[-1.62,1.02,z],.006);cCx(.06,.06,2.06,al,[-1.62,2.54,z],.006);cCx(.06,1.58,.06,al,[-1.62,1.78,z-1.0],.006);cCx(.06,1.58,.06,al,[-1.62,1.78,z+1.0],.006);cCx(.05,1.52,.05,al,[-1.6,1.78,z],.006);
  const vidro=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.5),new THREE.MeshStandardMaterial({color:'#e8f4ff',transparent:true,opacity:.12,roughness:.02,metalness:.2}));vidro.rotation.y=Math.PI/2;vidro.position.set(-1.625,1.78,z);cor.add(vidro);
  const tr_=caixa(.03,.09,.025,'#6c727c',[-1.57,1.78,z+.045],cor,.004);const al2=caixa(.035,.02,.06,'#6c727c',[-1.56,1.8,z+.03],cor,.003);janelas.push(f);}
// faixas de sol no chão (aditivas) + poeira no ar
const faixaM=new THREE.MeshBasicMaterial({color:'#fff1cf',transparent:true,opacity:.16,depthWrite:false,blending:THREE.AdditiveBlending});
for(let k=0;k<7;k++){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.7),faixaM);p.rotation.x=-Math.PI/2;p.rotation.z=.35;p.position.set(-.3,.004,1.2-k*2.4-.5);cor.add(p);}
const poC=new THREE.BufferGeometry(),poCP=new Float32Array(300*3);poC.setAttribute('position',new THREE.BufferAttribute(poCP,3));
cor.add(new THREE.Points(poC,new THREE.PointsMaterial({color:'#fff6dc',size:.012,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending})));

// =====================================================================================
// PERSONAGENS
// =====================================================================================
let camAtual=new THREE.Vector3(0,1.5,2);
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:yaw/.9*amt,fy:pit/.55*amt};}
const tr=(G,a,f=1)=>V(ruido(G*f,1)*a,ruido(G*f,4)*a,ruido(G*f,7)*a*.5);
// estado do Téo calculado por quadro em estadoTeo(G) (ver linha do tempo); o TK só lê
let ET={};const TK=G=>ET;
const PK=criaPersonagem3D(TK,{estilo:'teo',camPos:()=>camK.position});const teoK=PK.grupo;teoK.scale.setScalar(1.25);coz.add(teoK);
const cabK=acharCabeca(teoK);
// poder no cabelo (sobrepõe o da base, só nesta página): 0.5 = só as PONTAS dos fios e o fundo raspado azulando, anel meio aceso;
// 1.0 = fios inteiros azuis e brilhando (emissivo), também vistos por trás, onde a luz não bate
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
  if(fun){fun.color.set('#121216').lerp(PODER_F,Math.min(1,pw*1.4));fun.emissive.copy(PODER_F).multiplyScalar(.15*Math.min(1,pw*1.6)+.25*cheio);}
}
poderCabelo(0); // identifica os materiais com as cores iniciais
function criaMochila(cor,cor2,pai,esc=1){const g=new THREE.Group();pai.add(g);
  const corpo=new THREE.Mesh(new RoundedBoxGeometry(.3,.36,.14,4,.05),toon(cor));corpo.castShadow=true;corpo.position.set(0,.86,-.215);g.add(corpo);corpo.add(new THREE.Mesh(corpo.geometry,contorno(.006)));
  const bolso=new THREE.Mesh(new RoundedBoxGeometry(.22,.13,.05,3,.02),toon(cor2));bolso.position.set(0,.76,-.29);g.add(bolso);bolso.add(new THREE.Mesh(bolso.geometry,contorno(.004)));
  const ziper=new THREE.Mesh(new THREE.BoxGeometry(.2,.006,.004),toon('#c9ced6'));ziper.position.set(0,.8,-.316);g.add(ziper);
  [-1,1].forEach(s=>{const a=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s*.085,1.0,-.15),V(s*.1,1.07,-.07),V(s*.11,1.06,.03),V(s*.12,.96,.1),V(s*.11,.8,.07),V(s*.1,.72,-.14)]),20,.016,6),toon(cor));g.add(a);});
  g.scale.setScalar(esc);return g;}
const mochila=criaMochila('#2f3a4a','#3c4a5e',teoK);
mochila.visible=false;
let EC={};const TC=G=>EC;
const PC=criaPersonagem3D(TC,{estilo:'caio',camPos:()=>camK.position});const caio=PC.grupo;caio.scale.setScalar(1.25);coz.add(caio);
const cabC=acharCabeca(caio);
const cabecaCaio=()=>{caio.updateMatrixWorld(true);return cabC.localToWorld(V(0,0,.1));};
const faceW=()=>{teoK.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
// (celular prateado do Caio: o mesmo da parte 2, criado acima)
// manchas de vitamina no rosto (Téo e Caio), somem quando os dois se limpam
const manchas=[[cabK,[[.06,.02,.17],[-.08,-.06,.16],[.02,.12,.15]]],[cabC,[[-.05,.04,.17],[.07,-.05,.165]]]].map(([cab,ps])=>ps.map(p=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.018,10,8),vitM);m.scale.set(1,1,.35);m.position.set(...p);m.visible=false;cab.add(m);return m;}));
// Lara (a mesma da parte 1) + fone no pescoço, caderno no peito, ecobag no ombro
let EL={};const TL=G=>EL;
const PL=criaPersonagem3D(TL,{estilo:'lara',camPos:()=>camK.position});const lara=PL.grupo;lara.scale.setScalar(1.18);cor.add(lara);
const cabL=acharCabeca(lara);
const fone=new THREE.Group();lara.add(fone);
{const fm=toon('#f6f4f2'),rm=toon('#e86a8a');const R=.145;
 // pescoço em y≈1.10 (local): o arco passa por TRÁS do pescoço, as conchas ficam na clavícula, na frente, abaixo do queixo
 const arco=new THREE.Mesh(new THREE.TorusGeometry(R,.011,8,28,Math.PI),fm);arco.rotation.set(-Math.PI/2+.35,0,0);arco.position.set(0,1.095,.0);fone.add(arco);arco.add(new THREE.Mesh(arco.geometry,contorno(.003)));
 [-1,1].forEach(s=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.042,.042,.03,20),fm);c.position.set(s*(R-.005),1.075,.06);c.rotation.set(.3,0,s*1.25);fone.add(c);c.add(new THREE.Mesh(c.geometry,contorno(.004)));
   const a=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.006,18),rm);a.position.set(0,.017,0);c.add(a);});}
const caderno=new THREE.Group();cor.add(caderno);
{const cap=caixa(.17,.23,.018,'#5fc4b4',[0,0,0],caderno,.004);const fol=caixa(.16,.22,.012,'#fbfbf6',[.004,0,.0],caderno,0);fol.position.z=.0;cap.position.z=.0;
 for(let i=0;i<9;i++){const e=new THREE.Mesh(new THREE.TorusGeometry(.009,.002,5,10),new THREE.MeshStandardMaterial({color:'#c9ced6',metalness:.8,roughness:.3}));e.position.set(-.088,-.1+i*.025,0);e.rotation.y=Math.PI/2;caderno.add(e);}
 const et=caixa(.1,.04,.002,'#fbfbf6',[.01,.05,.0101],caderno,0);}
const ecobag=new THREE.Group();lara.add(ecobag);ecobag.visible=false; // revisão: a bolsa confundia com o caderno; fica só o caderno
{caixa(.24,.28,.06,'#efe6d2',[-.25,.68,-.01],ecobag,.006);const al=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.25,.82,.02),V(-.2,.98,.05),V(-.15,1.04,.0),V(-.16,1.02,-.07),V(-.25,.82,-.04)]),20,.01,5),toon('#efe6d2'));ecobag.add(al);}
// figurantes: mesma base, cores variadas e um pouco dessaturadas; sempre no plano médio, olhos vivos
const FIG_CORES=[
 {pele:'#d9b08c',cabelo:'#2a1f18',cabeloFundo:'#1c1510',moletom:'#7d8fa6',moletomEsc:'#56657a',calca:'#4a4f5a',tenis:'#e6e2da',sola:'#7d8fa6',bochecha:'#d99a84',cabeloTipo:'liso'},
 {pele:'#8a5a3e',cabelo:'#1a120c',cabeloFundo:'#120c08',moletom:'#a8836a',moletomEsc:'#7a5c48',calca:'#3a3f4a',tenis:'#e6e2da',sola:'#a8836a',bochecha:'#b06a56',cabeloTipo:'cachos'},
 {pele:'#f0d4c0',cabelo:'#8a6a3a',cabeloFundo:'#6a502a',moletom:'#9aa889',moletomEsc:'#6e7a60',calca:'#5a5f6e',tenis:'#e6e2da',sola:'#9aa889',bochecha:'#e8a898',cabeloTipo:'longo'},
 {pele:'#c08a66',cabelo:'#2e2a2a',cabeloFundo:'#1e1b1b',moletom:'#b98a8e',moletomEsc:'#8a6266',calca:'#44485a',tenis:'#e6e2da',sola:'#b98a8e',bochecha:'#c8806c',cabeloTipo:'liso'},
 {pele:'#e2bda0',cabelo:'#3a2416',cabeloFundo:'#26180e',moletom:'#8aa2a8',moletomEsc:'#62787e',calca:'#3c4250',tenis:'#e6e2da',sola:'#8aa2a8',bochecha:'#d8988a',cabeloTipo:'cachos'}];
const figs=FIG_CORES.map((c,i)=>{const st={};const P=criaPersonagem3D(G=>st.e,{estilo:'lara',cores:{...c,toon:true},semente:100+i*37,camPos:()=>camK.position});P.grupo.scale.setScalar(1.12+(i%3)*.05);cor.add(P.grupo);
  if(i!==2)criaMochila(['#4a5a6a','#6a5a4a','#5a6a5a','#5a4a5a','#4a4a5a'][i],'#6b6f78',P.grupo,.95);
  const cel=new THREE.Group();caixa(.07,.14,.009,'#2b2f36',[0,0,0],cel,.003);cor.add(cel);return {P,st,cab:acharCabeca(P.grupo),cel,i};});

// =====================================================================================
// RENDER (o Téo vai da cozinha para o corredor: troca de cena em 148.2)
// =====================================================================================
const cv=r.domElement;
function renderCena(cena_){camK.updateMatrixWorld(true);r.render(cena_,camK);}
