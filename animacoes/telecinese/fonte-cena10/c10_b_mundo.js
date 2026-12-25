// =====================================================================================
// MUNDO. Dois lugares longe um do outro:
//   COZ x=0    a MESMA cozinha da parte 2 (código copiado de cena03-parte2.html): ilha com a tigela azul e a colher, relógio 7:12, janela de manhã.
//              Téo em pé atrás da ilha (z=−.82) olhando +z, celular na mão direita.
//   OSA x=100  quarto da menina em Osaka (vídeo da Dra. Helena): escrivaninha clara, luminária, janela com telhados e fios; lápis amarelo na mesa.
// =====================================================================================
const cena=new THREE.Scene();cena.background=new THREE.Color('#f4e2c4');
const pm=new THREE.PMREMGenerator(r);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;cena.environmentIntensity=.35;
const camK=new THREE.PerspectiveCamera(34,W/H,.03,60);cena.add(camK);
const camV=new THREE.PerspectiveCamera(34,9/16,.03,30);cena.add(camV); // câmera do vídeo (tripé no quarto de Osaka): 9:16, como vídeo de celular
const grupoEm=p=>{const g=new THREE.Group();g.position.copy(p);cena.add(g);return g;};
const COZ=V(0,0,0),OSA=V(100,0,0);
const coz=grupoEm(COZ),osa=grupoEm(OSA);
const W2=(g,p)=>g.localToWorld(p.clone());
const hemi=new THREE.HemisphereLight('#fff3de','#b48a62',1.25);cena.add(hemi);
// um sol só (sombras), levado para o lugar do quadro em prepara()
const sol=new THREE.DirectionalLight('#ffd9a2',3.2);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-3,right:3,top:3,bottom:-3,far:20});sol.shadow.bias=-.0004;sol.shadow.normalBias=.02;cena.add(sol);cena.add(sol.target);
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
// armários, bancada, geladeira, relógio (7:12)
for(let i=0;i<5;i++){kCx(.78,.88,.62,'#83b9aa',[-1.9+i*.8,.44,-2.15]);kCx(.05,.1,.03,'#d9d4c8',[-1.9+i*.8,.75,-1.82],0);}
kCx(4.1,.06,.7,'#f6f1e8',[-.3,.91,-2.12]);kCx(4.1,.75,.36,'#83b9aa',[-.3,2.5,-2.3]);
kCx(.95,2.1,.75,'#e9e9e6',[2.45,1.05,-2.05]);kCx(.04,.5,.05,'#b8b8b4',[2.05,1.45,-1.66],0);kCx(.04,.3,.05,'#b8b8b4',[2.05,.6,-1.66],0);
const torrad=kCx(.36,.24,.22,'#d74b3a',[-1.2,1.06,-2.05]);
// micro-ondas marcando 7:12 (mesma hora do relógio), ímãs na geladeira, caneca com vapor
{kCx(.56,.32,.36,'#e7e4dc',[-1.95,1.1,-2.17]);kCx(.34,.24,.01,'#2b2f36',[-2.04,1.1,-1.985],0);
 const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');g.fillStyle='#10161a';g.fillRect(0,0,128,64);g.fillStyle='#62f2a0';g.font='bold 40px monospace';g.textAlign='center';g.fillText('7:12',64,46);
 const d=new THREE.Mesh(new THREE.PlaneGeometry(.12,.06),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));d.position.set(-1.77,1.17,-1.985);coz.add(d);
 [['#e8572e',2.2,1.5],['#3b8fd9',2.6,1.35],['#f3c94a',2.35,1.12],['#7cc45a',2.7,1.62]].forEach(([c2,x,y])=>kCx(.08,.08,.02,c2,[x,y,-1.66],.006));}
const caneca=new THREE.Mesh(new THREE.CylinderGeometry(.05,.045,.11,18),toon('#f2f0ea'));caneca.position.set(.5,1.025,.18);coz.add(caneca);
{const al=new THREE.Mesh(new THREE.TorusGeometry(.03,.009,8,14),toon('#f2f0ea'));al.position.set(.555,1.03,.18);al.rotation.y=Math.PI/2;coz.add(al);}
const segundo=new THREE.Mesh(new THREE.PlaneGeometry(.004,.17),new THREE.MeshBasicMaterial({color:'#d33a2a'}));segundo.geometry.translate(0,.08,0);segundo.position.set(1.15,1.82,-2.478);segundo.renderOrder=2;coz.add(segundo);
{const vaso=new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.18,14),toon('#c97b4a'));vaso.position.set(.9,1.03,-2.1);coz.add(vaso);for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),toon('#5aa84e'));f.position.set(.9+Math.sin(i)*.07,1.2+i*.025,-2.1+Math.cos(i*2)*.06);f.scale.set(.6,1.3,.6);coz.add(f);}}
{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fffaf0';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#55524d';g.stroke();
 g.fillStyle='#333';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(128+Math.sin(a)*100-4,128-Math.cos(a)*100-4,8,8);}
 g.lineCap='round';g.strokeStyle='#222';const ang=(h,len,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(h)*len,128-Math.cos(h)*len);g.stroke();};ang((7+12/60)/12*Math.PI*2,48,16);ang(12/60*Math.PI*2,96,6);g.fillStyle='#222';g.beginPath();g.arc(128,128,10,0,7);g.fill();
 const rel=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));rel.visible=false;}
const lumi=new THREE.Mesh(new THREE.CylinderGeometry(.08,.32,.24,20,1,true),toon('#f1c24a',{side:THREE.DoubleSide}));lumi.position.set(0,2.55,-.2);coz.add(lumi);kCx(.015,1.2,.015,'#333',[0,3.2,-.2],0);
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
desenhaHora(7+12/60); // 7:12, rima com o começo do vídeo
// colher deitada dentro da tigela, cabo apoiado na borda (para +x)
const COLHER_P=W2(coz,V(-.03,1.045,-.18));colher.position.copy(COLHER_P);colher.rotation.set(0,Math.PI/2,0);colher.rotateX(-.22);const COLHER_Q=colher.quaternion.clone();
// ---------- OSAKA: quarto pequeno, de tarde ----------
const texto=(w,h,f)=>{const T=tela(w,h);f(T.g,w,h);T.t.needsUpdate=true;return T;};
function plano(w,h,mat,p,rx,ry,pai){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),typeof mat==='string'?toon(mat):mat);m.position.set(...p);m.rotation.set(rx||0,ry||0,0);m.receiveShadow=true;pai.add(m);return m;}
const oCx=(w,h,d,c,p,ol=.02)=>caixa(w,h,d,c,p,osa,ol);
{const tat=texto(256,256,g=>{g.fillStyle='#d9c79a';g.fillRect(0,0,256,256);g.strokeStyle='rgba(120,100,60,.5)';g.lineWidth=3;g.strokeRect(2,2,124,252);g.strokeRect(130,2,124,252);for(let i=0;i<256;i+=6){g.fillStyle='rgba(150,130,80,.12)';g.fillRect(0,i,256,2);}});
 tat.t.wrapS=tat.t.wrapT=THREE.RepeatWrapping;tat.t.repeat.set(2,2);
 plano(5,5,new THREE.MeshStandardMaterial({map:tat.t,roughness:.8}),[0,.002,0],-Math.PI/2,0,osa); // tatame
 const pw='#efe6d6';plano(5,3,pw,[0,1.5,-1.4],0,0,osa);plano(5,3,pw,[-1.8,1.5,0],0,Math.PI/2,osa);plano(5,3,'#eadfcc',[1.8,1.5,0],0,-Math.PI/2,osa);
 plano(5,3,pw,[0,1.5,1.6],0,Math.PI,osa);plano(5,3,'#f6f0e4',[0,2.6,0],Math.PI/2,0,osa);oCx(3.6,.08,.02,'#9a7a56',[0,.04,1.59],0); // parede de trás da menina (com a janela) e rodapé
}
// janela (parede do fundo, atrás da menina, à direita): telhados, poste com fios, céu de fim de tarde
const OSA_J=texto(512,384,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9ec6ea');gr.addColorStop(.7,'#f8dcb4');gr.addColorStop(1,'#f4c898');g.fillStyle=gr;g.fillRect(0,0,w,h);
  // telhados (casas japonesas, telhas cinza-azuladas)
  const casa=(x,y,cw,cor)=>{g.fillStyle='#e8e0d2';g.fillRect(x,y,cw,h-y);g.fillStyle=cor;g.beginPath();g.moveTo(x-14,y);g.lineTo(x+cw/2,y-38);g.lineTo(x+cw+14,y);g.closePath();g.fill();g.fillStyle='rgba(60,70,90,.35)';g.fillRect(x+cw*.2,y+20,cw*.25,26);g.fillRect(x+cw*.6,y+20,cw*.25,26);};
  casa(-20,250,170,'#4c5a72');casa(190,270,150,'#5b6680');casa(360,240,180,'#46526a');
  // poste e fios
  g.fillStyle='#5a5048';g.fillRect(150,40,10,h);g.fillRect(126,70,58,6);g.strokeStyle='#2c2a2a';g.lineWidth=2;
  for(const y of [72,90,108]){g.beginPath();g.moveTo(0,y+30);g.quadraticCurveTo(80,y+48,155,y);g.quadraticCurveTo(330,y+50,w,y+18);g.stroke();}
  g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(380,70,70,14,0,0,7);g.fill();});
{const j=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.9),new THREE.MeshBasicMaterial({map:OSA_J.t}));j.position.set(-.55,1.45,1.585);j.rotation.y=Math.PI;osa.add(j);
 for(const x of [.05,-.55,-1.15])oCx(.05,.96,.05,'#f6f2ea',[x,1.45,1.57],.004);for(const y of [1.0,1.9])oCx(1.26,.05,.05,'#f6f2ea',[-.55,y,1.57],.004);
 // cortina leve (balança um pouco)
}
const cortO=caixa(.36,.86,.03,'#f0d8e0',[.27,1.56,1.53],osa,.006); /* cortina do lado esquerdo da janela (visto da mesa): fora do retângulo do vídeo na tela final (rev. P9 #14) */
// escrivaninha baixa clara (topo y=.62) + cadeira; luminária, caderno, estojo
const MESA_O=.62;let estojo;
{oCx(1.1,.04,.55,'#e8d6b6',[0,MESA_O-.02,-.15]);for(const x of [-.5,.5])for(const z of [-.38,.08])oCx(.04,MESA_O-.04,.04,'#cdb894',[x,(MESA_O-.04)/2,z],.004);
 // caderno aberto
 oCx(.24,.012,.2,'#fbfaf4',[.39,MESA_O+.006,.0],.003);oCx(.004,.014,.2,'#c8c0b0',[.39,MESA_O+.008,.0],0); // caderno longe do lápis (o canto dele virava 'traço preto' no insert)
 // estojo rosa
 estojo=oCx(.2,.05,.07,'#f29ab8',[-.36,MESA_O+.025,-.3],.004);
 // luminária (base, haste, cúpula)
 { /* luminária no canto de trás à direita da mesa (vista da tela final): fora do círculo de inscrever-se (rev. P9 #13) */
  const LX=+(new URLSearchParams(location.search).get('lx')||.52),LZ=+(new URLSearchParams(location.search).get('lz')||.06),sg=Math.sign(LX);
  oCx(.12,.02,.12,'#3a5a8a',[LX,MESA_O+.01,LZ],.004);oCx(.02,.26,.02,'#3a5a8a',[LX,MESA_O+.14,LZ],.002);
  const cup=new THREE.Mesh(new THREE.ConeGeometry(.08,.1,16,1,true),toon('#3a5a8a',{side:THREE.DoubleSide}));cup.position.set(LX+.03,MESA_O+.28,LZ-.05);cup.rotation.x=-.6; /* cúpula virada para a frente (para a câmera do vídeo), não para o círculo */osa.add(cup);}
 // cadeira (assento y=.40) virada para a mesa (olha −z)
 oCx(.38,.04,.36,'#b89a74',[0,.4,.42],.004);oCx(.38,.36,.04,'#b89a74',[0,.6,.6],.004);for(const x of [-.16,.16])for(const z of [.27,.57])oCx(.03,.4,.03,'#8a7050',[x,.2,z],0);}
const luzOsa=new THREE.PointLight('#ffe2b8',1.3,4,1.4);luzOsa.position.set(.3,1.0,-.1);osa.add(luzOsa);
const luzOsa2=new THREE.PointLight('#dfe8ff',1.1,5,1.4);luzOsa2.position.set(.3,1.7,1.6);osa.add(luzOsa2);
