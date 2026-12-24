// =====================================================================================
// MUNDO. Quatro lugares longe um do outro (cada um é um grupo com origem própria):
//   LAB  x=0   laboratório à noite (maca no centro, Téo senta de frente para +z; monitor à direita; vidro escuro em z=−3)
//   COR  x=100 corredor da base ao longo de z (largura 2.4, paredes x=±1.2); bebedouro x=−1.2,z=−3; porta do Vargas x=+1.2,z=0 (dobradiça em z=−.5)
//              sala do Vargas atrás da porta: x 1.2…5.2, z −2.2…2.2; janela para o pátio na parede x=5.2
//   ALO  x=200 alojamento 3.6×3.6 (z −1.8…1.8): cama encostada em z=−1.8, porta de metal com visor na parede x=+1.8
//   CAI  x=300 quarto do Caio (pequeno, abajur, papéis "ALUGUEL ATRASADO")
// =====================================================================================
const cena=new THREE.Scene();cena.background=new THREE.Color('#05070c');
const pm=new THREE.PMREMGenerator(r);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;cena.environmentIntensity=.12;
const camK=new THREE.PerspectiveCamera(34,W/H,.02,120);cena.add(camK);
const hemi=new THREE.HemisphereLight('#c8d6f0','#3a3a44',.55);cena.add(hemi);
const LAB=V(0,0,0),COR=V(100,0,0),ALO=V(200,0,0),CAI=V(300,0,0);
const grupoEm=p=>{const g=new THREE.Group();g.position.copy(p);cena.add(g);return g;};
const lab=grupoEm(LAB),cor=grupoEm(COR),alo=grupoEm(ALO),cai=grupoEm(CAI);
const W2=(g,p)=>g.localToWorld(p.clone());
function plano(w,h,mat,p,rx,ry,pai){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),typeof mat==='string'?toon(mat):mat);m.position.set(...p);m.rotation.set(rx||0,ry||0,0);m.receiveShadow=true;pai.add(m);return m;}
// sala simples: piso, teto, 4 paredes (planos para dentro)
function sala(pai,x0,x1,z0,z1,h,cp,cw,ct){const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;
  plano(w,d,cp,[cx,.002,cz],-Math.PI/2,0,pai);plano(w,d,ct||'#d8dade',[cx,h,cz],Math.PI/2,0,pai);
  plano(w,h,cw,[cx,h/2,z0],0,0,pai);plano(w,h,cw,[cx,h/2,z1],0,Math.PI,pai);plano(d,h,cw,[x0,h/2,cz],0,Math.PI/2,pai);plano(d,h,cw,[x1,h/2,cz],0,-Math.PI/2,pai);}
const texto=(w,h,f)=>{const T=tela(w,h);f(T.g,w,h);T.t.needsUpdate=true;return T;};
// ---------- LAB à noite ----------
{const pT=texto(512,512,(g)=>{g.fillStyle='#c9ced6';g.fillRect(0,0,512,512);g.strokeStyle='rgba(120,130,145,.5)';g.lineWidth=3;for(let i=0;i<=512;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.moveTo(0,i);g.lineTo(512,i);g.stroke();}});
 pT.t.wrapS=pT.t.wrapT=THREE.RepeatWrapping;pT.t.repeat.set(4,3.5);
 sala(lab,-4,4,-3,4,3.2,new THREE.MeshStandardMaterial({map:pT.t,roughness:.5}),'#dfe4ea');
 // vidro escuro da sala de observação (vazia) e caixilhos
 plano(6,1.8,new THREE.MeshStandardMaterial({color:'#0c1218',roughness:.05,metalness:.6}),[-.5,1.7,-2.98],0,0,lab);
 for(const x of [-3.5,-.5,2.5])caixa(.1,1.9,.08,'#aab2bc',[x,1.7,-2.96],lab,.006);caixa(6.1,.1,.08,'#aab2bc',[-.5,2.62,-2.96],lab,.006);caixa(6.1,.1,.08,'#aab2bc',[-.5,.78,-2.96],lab,.006);
 // maca ao longo de z (topo y=.83): o Téo senta de frente para +z com as pernas sobre ela
 caixa(.75,.1,1.9,'#e8ecef',[0,.72,0],lab,.01);caixa(.7,.07,1.85,'#9ab8c8',[0,.8,0],lab,.008);for(const x of [-.3,.3])for(const z of [-.85,.85])caixa(.05,.68,.05,'#8a929c',[x,.34,z],lab,.004);
 caixa(.6,.3,.25,'#ffffff',[0,.97,-.82],lab,.006);
 caixa(1.2,1.9,.5,'#dfe3e8',[-3.2,.95,-2.4],lab,.01);caixa(.6,.9,.5,'#c9ced5',[3.3,.45,2.2],lab,.01);
 for(const x of [-2,2]){caixa(1.2,.03,.3,'#ffffff',[x,3.18,0],lab,0);}}
// monitor do laboratório (no pedestal, à direita da maca, virado para o Téo/câmera)
const MON=tela(800,500);
const monitor=new THREE.Group();monitor.position.set(1.15,0,-.55);monitor.rotation.y=-.35;lab.add(monitor);
{caixa(.08,1.15,.08,'#7a828c',[0,.58,0],monitor,.006);caixa(.5,.05,.5,'#7a828c',[0,.03,0],monitor,.006);caixa(.92,.6,.06,'#22262c',[0,1.45,0],monitor,.01);
 const sc=new THREE.Mesh(new THREE.PlaneGeometry(.86,.54),new THREE.MeshBasicMaterial({map:MON.t,toneMapped:false}));sc.position.set(0,1.45,.032);monitor.add(sc);}
const MON_C=()=>monitor.localToWorld(V(0,1.45,.04));
const luzMon=new THREE.PointLight('#5a9aff',3,5,1.4);luzMon.position.set(.95,1.5,.35);lab.add(luzMon);
const luzLab=new THREE.PointLight('#dfe8ff',6,9,1.3);luzLab.position.set(0,2.9,1.2);lab.add(luzLab);
// cadeira da Helena (aparece no b6)
const cadeira=new THREE.Group();lab.add(cadeira);
{caixa(.42,.05,.42,'#3a3f48',[0,.76,0],cadeira,.005);caixa(.42,.4,.05,'#3a3f48',[0,1.0,-.19],cadeira,.005);for(const x of [-.17,.17])for(const z of [-.17,.17])caixa(.03,.75,.03,'#8a929c',[x,.37,z],cadeira,0);caixa(.4,.03,.03,'#8a929c',[0,.3,.17],cadeira,0);}
// ---------- CORREDOR + sala do Vargas ----------
const pisoCor=new THREE.MeshStandardMaterial({color:'#7d8794',roughness:.18,metalness:.35});
{plano(2.4,16,pisoCor,[0,.002,0],-Math.PI/2,0,cor);plano(2.4,16,'#9aa2ae',[0,2.8,0],Math.PI/2,0,cor);
 const pw='#b9c2cc';plano(16,2.8,pw,[-1.2,1.4,0],0,Math.PI/2,cor);
 plano(7.5,2.8,pw,[1.2,1.4,-4.25],0,-Math.PI/2,cor);plano(7.5,2.8,pw,[1.2,1.4,4.25],0,-Math.PI/2,cor);plano(1.0,.6,pw,[1.2,2.5,0],0,-Math.PI/2,cor);
 plano(2.4,2.8,pw,[0,1.4,-8],0,0,cor);plano(2.4,2.8,pw,[0,1.4,8],0,Math.PI,cor);
 caixa(.02,.12,16,'#4a525c',[-1.19,.06,0],cor,0);caixa(.02,.12,16,'#4a525c',[1.19,.06,0],cor,0);
 for(let z=-7;z<=7;z+=3){caixa(.5,.03,1.1,'#f4f8ff',[0,2.78,z],cor,0);}
 // bebedouro
 caixa(.4,.95,.35,'#d8dde3',[-1.0,.48,-3],cor,.008);caixa(.32,.06,.28,'#9aa2ae',[-.98,.98,-3],cor,.004);caixa(.06,.05,.06,'#4a8ad8',[-.92,1.04,-3],cor,0);
 // batente da porta do Vargas
 caixa(.1,2.25,.08,'#6a727c',[1.2,1.1,-.54],cor,.006);caixa(.1,2.25,.08,'#6a727c',[1.2,1.1,.54],cor,.006);caixa(.1,.08,1.16,'#6a727c',[1.2,2.22,0],cor,.006);}
const luzesCor=[-6,-3,0,3,6].map(z=>{const l=new THREE.PointLight('#e8f0ff',3.2,5.5,1.6);l.position.set(0,2.6,z);cor.add(l);return l;});
// porta do Vargas: dobradiça em z=−.5, abre para dentro da sala (+x). Vidro fosco com a silhueta (desenhada, sempre dentro do vidro)
const VID=tela(256,384);
const portaV=new THREE.Group();portaV.position.set(1.22,0,-.5);cor.add(portaV);
{const pv=new THREE.Group();portaV.add(pv);
 caixa(.05,2.15,.08,'#8a7060',[0,1.075,.04],pv,.005);caixa(.05,2.15,.08,'#8a7060',[0,1.075,.96],pv,.005);caixa(.05,.9,1.0,'#8a7060',[0,.45,.5],pv,.005);caixa(.05,.25,1.0,'#8a7060',[0,2.02,.5],pv,.005);
 const v=new THREE.Mesh(new THREE.PlaneGeometry(.84,1.0),new THREE.MeshBasicMaterial({map:VID.t,toneMapped:false}));v.position.set(-.028,1.4,.5);v.rotation.y=-Math.PI/2;pv.add(v);
 const v2=new THREE.Mesh(new THREE.PlaneGeometry(.84,1.0),toon('#c8ccd2'));v2.position.set(.028,1.4,.5);v2.rotation.y=Math.PI/2;pv.add(v2);
 caixa(.06,.04,.14,'#d8c070',[-.05,1.0,.86],pv,.003);}
const MACA_V=()=>W2(cor,V(1.14,1.0,.36));
// linha de luz por baixo da porta
const luzBaixo=plano(.9,.25,new THREE.MeshBasicMaterial({color:'#ffd9a0',transparent:true,opacity:.55,depthWrite:false}),[1.05,.004,0],-Math.PI/2,0,cor);
function desenhaVidro(sx,ab,cel){const g=VID.g;const gr=g.createLinearGradient(0,0,0,384);gr.addColorStop(0,'#e9dcc0');gr.addColorStop(1,'#cdbf9e');g.fillStyle=gr;g.fillRect(0,0,256,384);
  if(ab<.99){g.save();g.globalAlpha=.6*(1-ab);g.filter='blur(10px)';g.fillStyle='#3a3530';const x=40+sx*176;
    g.beginPath();g.ellipse(x,120,34,44,0,0,7);g.fill();g.fillRect(x-60,170,120,240);if(cel){g.beginPath();g.ellipse(x+40,130,18,30,.3,0,7);g.fill();}g.restore();}
  g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<384;i+=6)g.fillRect(0,i,256,2);VID.t.needsUpdate=true;}
desenhaVidro(.5,0,true);
// sala do Vargas: mesa, cadeira, janela com o pátio escuro (vidro racha no b15)
const salaV=new THREE.Group();cor.add(salaV);
{sala(salaV,1.21,5.2,-2.2,2.2,2.8,'#5a4a3e','#8a8478');
 salaV.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x-1.21)<1e-6).forEach(o=>salaV.remove(o)); // parede da porta: refeita com o vão
 plano(1.66,2.8,'#8a8478',[1.21,1.4,-1.37],0,Math.PI/2,salaV);plano(1.66,2.8,'#8a8478',[1.21,1.4,1.37],0,Math.PI/2,salaV);plano(1.08,.56,'#8a8478',[1.21,2.52,0],0,Math.PI/2,salaV);
 caixa(1.5,.06,.7,'#5a3a24',[3.4,.76,-1.6],salaV,.008);for(const x of [2.7,4.1])for(const z of [-1.9,-1.3])caixa(.05,.74,.05,'#3a2a1a',[x,.37,z],salaV,0);
 caixa(.5,.05,.5,'#2a2a30',[3.4,.48,-2.0],salaV,.005);caixa(.5,.6,.05,'#2a2a30',[3.4,.8,-2.2],salaV,.005);
 caixa(.3,.38,.03,'#c8a040',[5.18,1.9,1.5],salaV,.004); // brasão
 const bd=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,1.6,6),toon('#8a8a90'));bd.position.set(4.9,.8,1.7);salaV.add(bd);caixa(.4,.3,.01,'#2a5a3a',[4.9,1.45,1.78],salaV,0);}
const RACHA=tela(512,320);
const janelaV=new THREE.Group();janelaV.position.set(5.18,1.6,-.3);janelaV.rotation.y=-Math.PI/2;salaV.add(janelaV);
{const pat=texto(512,320,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a1020');gr.addColorStop(.55,'#141c2a');gr.addColorStop(.56,'#1a1d22');gr.addColorStop(1,'#0e1014');g.fillStyle=gr;g.fillRect(0,0,w,h);
   g.fillStyle='#f4e0a0';for(const [x,y] of [[60,150],[300,140],[470,155]]){g.beginPath();g.arc(x,y,5,0,7);g.fill();}
   for(const x of [90,250,400]){g.fillStyle='#050608';g.beginPath();g.roundRect(x,200,110,40,10);g.fill();g.fillRect(x+18,180,70,26);g.fillStyle='#202630';g.fillRect(x+24,184,58,16);}});
 plano(1.6,1.0,new THREE.MeshBasicMaterial({map:pat.t}),[0,0,-.02],0,0,janelaV);
 const rv=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.0),new THREE.MeshBasicMaterial({map:RACHA.t,transparent:true,toneMapped:false,depthWrite:false}));rv.position.z=.005;janelaV.add(rv);
 for(const [w,h,x,y] of [[1.7,.07,0,.53],[1.7,.07,0,-.53],[.07,1.1,-.83,0],[.07,1.1,.83,0],[.04,1.0,0,0]])caixa(w,h,.06,'#d8d4cc',[x,y,.02],janelaV,.005);}
// rachaduras: linhas que crescem a partir do ponto de impacto, sempre dentro do vidro (canvas = vidro)
const RACHAS=(()=>{const rnd=rndS(5),L_=[];const c=[300,140];for(let i=0;i<7;i++){const a=i/7*Math.PI*2+rnd()*.5;const pts=[c];let p=c;const n=4+Math.floor(rnd()*3);
  for(let j=0;j<n;j++){const ang=a+(rnd()-.5)*.6;p=[p[0]+Math.cos(ang)*(28+rnd()*30),p[1]+Math.sin(ang)*(20+rnd()*26)];p=[Math.max(4,Math.min(508,p[0])),Math.max(4,Math.min(316,p[1]))];pts.push(p);}L_.push(pts);}return L_;})();
let rachaU=-1;
function desenhaRacha(u){if(Math.abs(u-rachaU)<.004)return;rachaU=u;const g=RACHA.g;g.clearRect(0,0,512,320);if(u<=0){RACHA.t.needsUpdate=true;return;}
  g.strokeStyle='rgba(235,245,255,.95)';g.lineWidth=3;g.lineCap='round';
  RACHAS.forEach((pts,i)=>{const ui_=cl(u*RACHAS.length-i*.7);if(ui_<=0)return;const n=(pts.length-1)*ui_;g.beginPath();g.moveTo(...pts[0]);for(let j=1;j<=Math.ceil(n);j++){const f=Math.min(1,n-(j-1));const a=pts[j-1],b=pts[j];g.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);}g.stroke();});
  RACHA.t.needsUpdate=true;}
const luzSalaV=new THREE.PointLight('#ffd9a0',4,7,1.4);luzSalaV.position.set(3.2,2.4,.6);salaV.add(luzSalaV);
// ---------- ALOJAMENTO ----------
{sala(alo,-1.8,1.8,-1.8,1.8,2.7,'#6a6e74','#c9c4b4');
 // cama de ferro encostada no fundo (colchão topo y=.55)
 caixa(1.95,.14,.85,'#e8e4d8',[-.4,.48,-1.35],alo,.008);caixa(1.9,.04,.8,'#4a5a6a',[-.4,.56,-1.33],alo,.005);caixa(.5,.1,.6,'#ffffff',[-1.15,.6,-1.35],alo,.005);
 for(const x of [-1.38,.58]){caixa(.04,.85,.04,'#3a3e44',[x,.42,-1.76],alo,0);caixa(.04,.55,.04,'#3a3e44',[x,.28,-.94],alo,0);}
 caixa(1.98,.04,.04,'#3a3e44',[-.4,.82,-1.76],alo,0);caixa(1.98,.04,.04,'#3a3e44',[-.4,.38,-.94],alo,0);
 // mesinha
 caixa(.6,.04,.4,'#8a6a4a',[1.3,.7,-1.4],alo,.005);for(const x of [1.05,1.55])caixa(.04,.68,.35,'#6a4a2a',[x,.34,-1.4],alo,0);
 // janela alta com grade (luz azul da noite)
 plano(.7,.4,new THREE.MeshBasicMaterial({color:'#1a2c4a'}),[-.5,2.25,1.79],0,Math.PI,alo);for(let i=0;i<5;i++)caixa(.025,.42,.03,'#2a2e34',[-.78+i*.14,2.25,1.77],alo,0);caixa(.76,.04,.05,'#2a2e34',[-.5,2.46,1.77],alo,0);caixa(.76,.04,.05,'#2a2e34',[-.5,2.04,1.77],alo,0);}
// porta de metal com visor (parede x=+1.8). Visor: z −.15….15, y 1.45…1.75 (vazado com vidro)
{const pm_='#6a7480';const P_=(w,h,y,z)=>caixa(.06,h,w,pm_,[1.78,y,z],alo,.006);
 P_(.9,1.45,.725,0);P_(.9,.3,1.9,0);P_(.3,.3,1.6,-.3);P_(.3,.3,1.6,.3);
 caixa(.06,.06,.34,'#2a2e34',[1.75,1.43,0],alo,0);caixa(.06,.06,.34,'#2a2e34',[1.75,1.77,0],alo,0);caixa(.06,.36,.04,'#2a2e34',[1.75,1.6,-.17],alo,0);caixa(.06,.36,.04,'#2a2e34',[1.75,1.6,.17],alo,0);
 const vg=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshStandardMaterial({color:'#aac8e0',transparent:true,opacity:.12,roughness:.05,depthWrite:false}));vg.position.set(1.78,1.6,0);vg.rotation.y=-Math.PI/2;alo.add(vg);
 caixa(.06,2.1,.08,'#3a3e44',[1.79,1.05,-.49],alo,.004);caixa(.06,2.1,.08,'#3a3e44',[1.79,1.05,.49],alo,.004);caixa(.06,.08,1.06,'#3a3e44',[1.79,2.08,0],alo,.004);
 // parede ao redor da porta (o resto da parede x=1.8 é o plano da sala; aqui só por fora o corredor do alojamento)
 plano(3,.4,'#6a6e74',[2.6,.002,0],-Math.PI/2,0,alo);plano(3,2.7,'#8a909a',[3.4,1.35,0],0,-Math.PI/2,alo);}
const maca_=new THREE.Group();maca_.position.set(1.72,1.0,.3);alo.add(maca_);
{caixa(.08,.05,.18,'#c0b060',[0,0,0],maca_,.003);caixa(.05,.1,.04,'#c0b060',[-.02,-.06,-.07],maca_,0);}
const fechadura=caixa(.04,.08,.06,'#2a2e34',[1.72,1.05,.15],alo,.003);
// buraco do visor na parede da sala: tira a parede da sala (plano x=1.8) só onde está a porta → refaz a parede x=1.8 em pedaços
alo.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x-1.8)<1e-6&&Math.abs(o.rotation.y+Math.PI/2)<1e-6).forEach(o=>alo.remove(o));
plano(1.3,2.7,'#c9c4b4',[1.8,1.35,-1.15],0,-Math.PI/2,alo);plano(1.3,2.7,'#c9c4b4',[1.8,1.35,1.15],0,-Math.PI/2,alo);plano(1.0,.6,'#c9c4b4',[1.8,2.4,0],0,-Math.PI/2,alo);
// relógio de parede (sem números digitais; o contador do gancho aparece em cima do mostrador)
const RELT=tela(512,512);
function desenhaRelogio(h,m,s,cont,ca){const g=RELT.g;g.clearRect(0,0,512,512);g.fillStyle='#fbf8ee';g.beginPath();g.arc(256,256,244,0,7);g.fill();g.lineWidth=22;g.strokeStyle='#2a2a30';g.stroke();
  g.strokeStyle='#2a2a30';for(let i=0;i<60;i++){const a=i/60*Math.PI*2,r0=i%5?212:190;g.lineWidth=i%5?4:10;g.beginPath();g.moveTo(256+Math.sin(a)*r0,256-Math.cos(a)*r0);g.lineTo(256+Math.sin(a)*226,256-Math.cos(a)*226);g.stroke();}
  const pont=(a,c,w,cor)=>{g.strokeStyle=cor||'#1a1a20';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(256-Math.sin(a)*c*.15,256+Math.cos(a)*c*.15);g.lineTo(256+Math.sin(a)*c,256-Math.cos(a)*c);g.stroke();};
  pont((h%12+m/60)/12*Math.PI*2,110,18);pont(m/60*Math.PI*2,165,11);pont(s/60*Math.PI*2,190,4,'#c0201c');g.fillStyle='#c0201c';g.beginPath();g.arc(256,256,14,0,7);g.fill();
  if(cont&&ca>0){g.save();g.globalAlpha=ca;g.fillStyle='rgba(10,12,18,.72)';g.beginPath();g.roundRect(46,196,420,120,24);g.fill();
    g.font='900 104px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='#05060a';g.strokeText(cont,256,258);g.fillStyle='#ffffff';g.fillText(cont,256,258);g.restore();}
  RELT.t.needsUpdate=true;}
desenhaRelogio(10,47,0);
const relogio=new THREE.Mesh(new THREE.CircleGeometry(.26,48),new THREE.MeshBasicMaterial({map:RELT.t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
relogio.position.set(.75,2.0,1.795);relogio.rotation.y=Math.PI;alo.add(relogio);
const luzAlo=new THREE.PointLight('#ffe8c8',2.2,6,1.4);luzAlo.position.set(0,2.4,.2);alo.add(luzAlo);
const luzLua=new THREE.SpotLight('#8aa8e8',3,6,.6,.6,1);luzLua.position.set(-.5,2.3,1.6);luzLua.target.position.set(-.2,0,-.9);alo.add(luzLua);alo.add(luzLua.target);
// luz do corredor do alojamento (fora da porta) + luz que ilumina o rosto do soldado no visor (fica do lado de fora, entre a porta e ele)
const luzFora=new THREE.PointLight('#e8f0ff',4,4,1.4);luzFora.position.set(2.8,2.4,0);alo.add(luzFora);
const luzRosto=new THREE.PointLight('#fff2dc',0,1.2,1.2);luzRosto.position.set(2.0,1.62,.0);alo.add(luzRosto);
const fresta=plano(.9,.3,new THREE.MeshBasicMaterial({color:'#dfe8ff',transparent:true,opacity:.45,depthWrite:false}),[1.62,.004,0],-Math.PI/2,0,alo);
const sombraPes=plano(.5,.22,new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0,depthWrite:false}),[1.68,.006,0],-Math.PI/2,0,alo);
// ---------- QUARTO DO CAIO ----------
const papelT=(rot)=>texto(512,660,(g,w,h)=>{g.fillStyle='#f8f6ee';g.fillRect(0,0,w,h);g.fillStyle='#c41e1a';g.fillRect(0,0,w,26);
  g.save();g.translate(w/2,170);g.rotate(rot);g.strokeStyle='#c41e1a';g.lineWidth=10;g.strokeRect(-230,-95,460,190);g.fillStyle='#c41e1a';g.font='900 82px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText('ALUGUEL',0,-40);g.fillText('ATRASADO',0,45);g.restore();g.fillStyle='#8a8a90';for(let i=0;i<9;i++)g.fillRect(50,330+i*34,w-100-(i%3)*60,10);});
const PAP=[papelT(-.05),papelT(.04),papelT(-.02)];
{sala(cai,-1.6,1.6,-1.4,1.4,2.5,'#5a4636','#6a7a8a','#4a4a50');
 const pw=new THREE.Mesh(new THREE.PlaneGeometry(.56,.72),new THREE.MeshToonMaterial({map:PAP[0].t,gradientMap:gm}));pw.position.set(-.62,1.45,-1.39);pw.rotation.z=.04;cai.add(pw);
 caixa(.03,.03,.01,'#c8c8c8',[-.62,1.8,-1.38],cai,0); // fita
 // mesa baixa com papéis
 caixa(.9,.04,.5,'#8a6a4a',[.75,.45,-1.05],cai,.005);for(const x of [.36,1.14])caixa(.04,.43,.45,'#6a4a2a',[x,.22,-1.05],cai,0);
 [[.6,-1.02,.12],[.92,-1.08,-.18]].forEach(([x,z,ry],i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.39),new THREE.MeshToonMaterial({map:PAP[i+1].t,gradientMap:gm}));m.rotation.set(-Math.PI/2,0,ry);m.position.set(x,.472+i*.002,z);cai.add(m);});
 // abajur
 const ab=new THREE.Mesh(new THREE.CylinderGeometry(.07,.13,.16,16,1,true),toon('#e8d6a0',{side:THREE.DoubleSide,emissive:'#5a4a20'}));ab.position.set(1.12,.75,-1.15);cai.add(ab);
 const hs=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.26,6),toon('#3a3a3a'));hs.position.set(1.12,.6,-1.15);cai.add(hs);
 // mochila e colchão no chão
 caixa(.32,.4,.18,'#3a5a8a',[-1.2,.2,-.6],cai,.008);caixa(.24,.14,.06,'#2a4a7a',[-1.2,.16,-.49],cai,.004);
 caixa(1.9,.14,.8,'#7a8a6a',[-.6,.07,.9],cai,.006);}
const luzAbajur=new THREE.PointLight('#ffcf8a',2.2,4,1.4);luzAbajur.position.set(1.12,.82,-1.0);cai.add(luzAbajur);
const luzCaiCel=new THREE.PointLight('#7aa8ff',0,1.2,1.5);cai.add(luzCaiCel);
const luzCaiAmb=new THREE.PointLight('#8a9ac8',1.1,5,1.2);luzCaiAmb.position.set(0,2.2,1.2);cai.add(luzCaiAmb);
