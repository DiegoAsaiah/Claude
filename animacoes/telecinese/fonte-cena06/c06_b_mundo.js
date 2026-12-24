
// =====================================================================================
// MUNDO. Casa do Téo: fachada em z=0 (rua para +z). Quarto no 1º andar (piso Y1=3): x −2.6…2.6, z −3.6…0.
//   Janela do quarto na fachada: x 0.6…1.8, y Y1+0.9…Y1+2.1. Cama encostada no fundo, criado-mudo na cabeceira (x −2.2).
// Térreo: porta da frente x −2.0…−1.0 (hall atrás dela). Calçada z 0…3, rua z 3…10, calçada de lá e casas em z ≥ 10.
// Laboratório em LAB=(300,0,0): mesa com 3 caixas, monitor, Helena; vidro em z=−2.5 com a sala de observação (Vargas).
// =====================================================================================
const cena=new THREE.Scene();
const pm=new THREE.PMREMGenerator(r);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;cena.environmentIntensity=.25;
const camK=new THREE.PerspectiveCamera(34,W/H,.02,300);cena.add(camK);
const ceuM=new THREE.MeshBasicMaterial({color:'#9cc6ec',side:THREE.BackSide,fog:false});
const ceu=new THREE.Mesh(new THREE.SphereGeometry(200,24,12),ceuM);cena.add(ceu);
cena.fog=new THREE.Fog('#bcd6ee',40,160);
const hemi=new THREE.HemisphereLight('#e8f0ff','#8a7a68',1.1);cena.add(hemi);
const sol=new THREE.DirectionalLight('#fff1dc',2.6);sol.position.set(14,18,22);sol.castShadow=true;sol.shadow.mapSize.set(4096,4096);
Object.assign(sol.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:80});sol.shadow.bias=-.0005;sol.shadow.normalBias=.03;cena.add(sol);sol.target.position.set(0,0,4);cena.add(sol.target);
const Y1=3.0;
// ---------- chão de fora, calçadas, rua ----------
{const m=new THREE.Mesh(new THREE.PlaneGeometry(260,260),toon('#8fa070'));m.rotation.x=-Math.PI/2;m.position.set(0,-.01,0);m.receiveShadow=true;cena.add(m);}
const asfT=tela(512,512);{const g=asfT.g;g.fillStyle='#4b4d52';g.fillRect(0,0,512,512);const rnd=rndS(9);for(let i=0;i<7000;i++){g.fillStyle=['#55575c','#424449','#5e5f63'][i%3];g.fillRect(rnd()*512,rnd()*512,2,2);}
  asfT.t.wrapS=asfT.t.wrapT=THREE.RepeatWrapping;asfT.t.repeat.set(16,2);}
{const rua=new THREE.Mesh(new THREE.PlaneGeometry(120,7),new THREE.MeshStandardMaterial({map:asfT.t,roughness:.95}));rua.rotation.x=-Math.PI/2;rua.position.set(0,.005,6.5);rua.receiveShadow=true;cena.add(rua);
 for(let x=-60;x<60;x+=4){const f=new THREE.Mesh(new THREE.PlaneGeometry(2,.12),new THREE.MeshBasicMaterial({color:'#e8e2cf'}));f.rotation.x=-Math.PI/2;f.position.set(x,.008,6.5);cena.add(f);}}
const calcT=tela(256,256);{const g=calcT.g;g.fillStyle='#c4bfb4';g.fillRect(0,0,256,256);g.fillStyle='rgba(90,85,80,.45)';for(let i=0;i<=256;i+=64){g.fillRect(i,0,2,256);g.fillRect(0,i,256,2);}calcT.t.wrapS=calcT.t.wrapT=THREE.RepeatWrapping;calcT.t.repeat.set(40,1.2);}
for(const [z0,z1] of [[-.2,3.0],[10.0,12.5]]){const m=new THREE.Mesh(new THREE.BoxGeometry(120,.14,z1-z0),[toon('#a39e94'),toon('#a39e94'),new THREE.MeshStandardMaterial({map:calcT.t,roughness:1}),toon('#a39e94'),toon('#a39e94'),toon('#a39e94')]);
  m.position.set(0,.07,(z0+z1)/2);m.receiveShadow=true;cena.add(m);caixa(120,.16,.16,'#d6d1c6',[0,.08,z0<5?z1-.08:z0+.08],cena,.01);}
// ---------- casa do Téo (fachada) ----------
const casaT=tela(512,256);{const g=casaT.g;g.fillStyle='#bcd3c4';g.fillRect(0,0,512,256);const rnd=rndS(41);for(let i=0;i<2500;i++){g.fillStyle=i%2?'#b2cabb':'#c6dccd';g.fillRect(rnd()*512,rnd()*256,2,2);}
  casaT.t.wrapS=casaT.t.wrapT=THREE.RepeatWrapping;casaT.t.repeat.set(3,2);}
const casaM=new THREE.MeshToonMaterial({map:casaT.t,gradientMap:gm});
const pared=(x0,x1,y0,y1,z0,z1,m=casaM)=>{const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0);const o=new THREE.Mesh(g,m);o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);o.castShadow=o.receiveShadow=true;cena.add(o);o.add(new THREE.Mesh(g,contorno(.008)));return o;};
// fachada (z 0…0.2) com o vão da porta (x −2…−1, y 0…2.2) e da janela do quarto (x .6…1.8, y 3.9…5.1); janelinha do térreo fechada
pared(-4.5,-2.0,0,5.9,0,.2);pared(-2.0,-1.0,2.2,5.9,0,.2);pared(-1.0,.6,0,5.9,0,.2);pared(.6,1.8,0,Y1+.9,0,.2);pared(.6,1.8,Y1+2.1,5.9,0,.2);pared(1.8,4.5,0,5.9,0,.2);
caixa(9.4,.12,.5,'#8a5a3a',[0,5.95,.1],cena,.01); // beiral
{const tl=new THREE.Mesh(new THREE.CylinderGeometry(.01,5.4,1.9,4,1),toon('#b0553a'));tl.rotation.y=Math.PI/4;tl.scale.set(1.25,1,.85);tl.position.set(0,6.9,-1.8);cena.add(tl);}
caixa(9,5.9,.2,'#b2cabb',[0,2.95,-3.8],cena,0);caixa(.2,5.9,4,'#b2cabb',[-4.5,2.95,-1.8],cena,0);caixa(.2,5.9,4,'#b2cabb',[4.5,2.95,-1.8],cena,0);
// faixa entre andares e moldura da janela do quarto
caixa(9,.14,.08,'#e9e2d0',[0,Y1-.05,.24],cena,.008);
{const b='#ffffff';caixa(1.36,.09,.14,b,[1.2,Y1+2.15,.18],cena,.008);caixa(1.5,.07,.3,b,[1.2,Y1+.87,.22],cena,.008);caixa(.08,1.3,.14,b,[.56,Y1+1.5,.18],cena,.008);caixa(.08,1.3,.14,b,[1.84,Y1+1.5,.18],cena,.008);caixa(.04,1.2,.06,b,[1.2,Y1+1.5,.1],cena,0);}
// janelinha do térreo (vidro escuro) e floreira
caixa(1.0,.9,.06,'#55708a',[1.6,1.45,.21],cena,.01);caixa(1.15,.08,.14,'#ffffff',[1.6,.98,.26],cena,.006);
// porta da frente (abre para dentro, dobradiça em x=−2.0) e número
const portaPiv=new THREE.Group();portaPiv.position.set(-1.98,0,.12);cena.add(portaPiv);
caixa(.96,2.16,.06,'#7a4a2e',[.48,1.08,0],portaPiv,.01);caixa(.06,.06,.06,'#e0c060',[.86,1.05,.05],portaPiv,.004);
{const N=tela(128,64);N.g.fillStyle='#2f4a62';N.g.fillRect(0,0,128,64);N.g.fillStyle='#fff';N.g.font='bold 40px sans-serif';N.g.textAlign='center';N.g.fillText('112',64,48);N.t.needsUpdate=true;
 const np=new THREE.Mesh(new THREE.PlaneGeometry(.3,.15),new THREE.MeshBasicMaterial({map:N.t}));np.position.set(-.6,2.0,.21);cena.add(np);}
caixa(.9,.12,.5,'#a39e94',[-1.5,.06,.45],cena,.008); // degrau
// muro baixo com portãozinho
caixa(2.4,.7,.15,'#e6e0cc',[-3.4,.35,2.85],cena,.01);caixa(2.6,.7,.15,'#e6e0cc',[1.9,.35,2.85],cena,.01);
// casas vizinhas e as da frente
[[-9,0,'#e6d3a8',5.2],[9,0,'#d9b8c4',5.0],[-15,0,'#b8c8e0',4.6],[15,0,'#e0d8b0',4.8]].forEach(([x,z,c,h])=>{caixa(5.6,h,6,c,[x,h/2,z-2.8],cena,.02);const t=new THREE.Mesh(new THREE.CylinderGeometry(.01,4,1.6,4),toon('#9a4a32'));t.rotation.y=Math.PI/4;t.scale.set(1,1,1.1);t.position.set(x,h+.8,z-2.8);cena.add(t);});
[[-12,'#d9e0b8',3.6],[-5,'#f0c9a8',4.2],[2,'#c9d9e8',3.8],[9,'#e8d0d8',4.0],[16,'#d0e0c0',3.6]].forEach(([x,c,h])=>{caixa(6,h,6,c,[x,h/2,16],cena,.02);caixa(1,1,.06,'#55708a',[x-1.2,h*.55,12.97],cena,.01);caixa(.9,1.9,.06,'#6a4a3a',[x+1.4,.95,12.97],cena,.01);});
// postes e árvores na calçada
[[-6,2.4],[6.5,2.4],[-2,11],[12,11]].forEach(([x,z],i)=>{if(i<2){const p=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.08,.11,6.5,10),toon('#a9a49a')),.01);p.position.set(x,3.25,z);cena.add(p);}
  else{const tr=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,2.2,8),toon('#6b4a32'));tr.position.set(x,1.1,z);cena.add(tr);const cp=comOl(new THREE.Mesh(new THREE.SphereGeometry(1.3,16,12),toon('#5f8a4a')),.03);cp.position.set(x,2.9,z);cena.add(cp);}});
// ---------- hall do térreo (atrás da porta) ----------
{const piso=new THREE.Mesh(new THREE.PlaneGeometry(4.4,3.6),toon('#b08a62'));piso.rotation.x=-Math.PI/2;piso.position.set(-1.5,.01,-1.8);cena.add(piso);
 caixa(4.4,.1,3.6,'#f2efe6',[-1.5,2.95,-1.8],cena,0);caixa(.1,2.9,3.6,'#e8dcc0',[-3.7,1.45,-1.8],cena,0);caixa(.1,2.9,3.6,'#e8dcc0',[.7,1.45,-1.8],cena,0);caixa(4.4,2.9,.1,'#e8dcc0',[-1.5,1.45,-3.55],cena,0);
 caixa(.5,.9,.35,'#8a5a3a',[.35,.45,-1.2],cena,.01); // aparador
 const q=new THREE.Mesh(new THREE.PlaneGeometry(.6,.45),toon('#c9a06a'));q.rotation.y=-Math.PI/2;q.position.set(.64,1.6,-1.2);cena.add(q);
 caixa(.55,.05,.35,'#6a3a2a',[-1.5,.03,-.5],cena,0);} // capacho
const luzHall=new THREE.PointLight('#ffe2b8',0,6,1.5);luzHall.position.set(-1.5,2.6,-1.5);cena.add(luzHall);
// ---------- quarto do Téo (1º andar) ----------
const quarto=new THREE.Group();cena.add(quarto);
{const piso=new THREE.Mesh(new THREE.PlaneGeometry(5.2,3.6),toon('#9a7350'));piso.rotation.x=-Math.PI/2;piso.position.set(0,Y1+.005,-1.8);piso.receiveShadow=true;quarto.add(piso);
 const pT=tela(512,256);{const g=pT.g;g.fillStyle='#6f8fb8';g.fillRect(0,0,512,256);g.fillStyle='rgba(255,255,255,.12)';for(let x=0;x<512;x+=32)g.fillRect(x,0,10,256);pT.t.wrapS=THREE.RepeatWrapping;pT.t.repeat.set(3,1);}
 const pm_=new THREE.MeshToonMaterial({map:pT.t,gradientMap:gm});
 const pq=(w,h,p,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),pm_);m.position.set(...p);m.rotation.y=ry;m.receiveShadow=true;quarto.add(m);return m;};
 pq(5.2,2.7,[0,Y1+1.35,-3.58],0);pq(3.6,2.7,[-2.58,Y1+1.35,-1.8],Math.PI/2);pq(3.6,2.7,[2.58,Y1+1.35,-1.8],-Math.PI/2);
 // parede da janela por dentro (z −.02) com o vão
 const pf=(x0,x1,y0,y1)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,y1-y0),pm_);m.position.set((x0+x1)/2,Y1+(y0+y1)/2,-.01);m.rotation.y=Math.PI;quarto.add(m);};
 pf(-2.6,.6,0,2.7);pf(1.8,2.6,0,2.7);pf(.6,1.8,0,.9);pf(.6,1.8,2.1,2.7);
 caixa(5.2,.06,3.6,'#f0ede4',[0,Y1+2.72,-1.8],quarto,0);
 caixa(5.2,.1,.03,'#e8e2d0',[0,Y1+.05,-3.56],quarto,0); // rodapé
 // cama (fundo, x −2.45…−.35), cabeceira em −x
 caixa(2.1,.32,1.05,'#6b4a32',[-1.4,Y1+.2,-3.0],quarto,.01);caixa(2.0,.2,.98,'#f3f0e8',[-1.4,Y1+.45,-3.0],quarto,.008);
 caixa(.08,1.0,1.05,'#6b4a32',[-2.48,Y1+.55,-3.0],quarto,.01);
 caixa(1.3,.06,1.0,'#3f6fa8',[-.95,Y1+.58,-3.0],quarto,.006); // edredom (meia cama)
 caixa(.42,.12,.7,'#ffffff',[-2.18,Y1+.61,-3.05],quarto,.006); // travesseiro
 // criado-mudo de madeira na cabeceira (na frente da cama)
 caixa(.55,.6,.45,'#a8743e',[-2.2,Y1+.3,-2.12],quarto,.01);caixa(.4,.03,.02,'#5a3a1e',[-2.2,Y1+.42,-1.89],quarto,0);
 // escrivaninha, cadeira, prateleira e pôsteres
 caixa(1.3,.06,.6,'#c89a62',[1.9,Y1+.75,-3.2],quarto,.01);for(const x of [1.3,2.5])caixa(.05,.75,.55,'#a8743e',[x,Y1+.375,-3.2],quarto,.005);
 caixa(.45,.05,.45,'#3a3c44',[1.7,Y1+.45,-2.6],quarto,.005);caixa(.45,.5,.05,'#3a3c44',[1.7,Y1+.72,-2.38],quarto,.005);
 caixa(1.0,.04,.25,'#c89a62',[1.9,Y1+1.6,-3.45],quarto,.005);[['#d84a3a',.1],['#3a8ad8',.12],['#e8c040',.09]].forEach(([c,w],i)=>caixa(w,.26,.18,c,[1.55+i*.14,Y1+1.75,-3.45],quarto,.004));
 const post=(c,txt,p,ry)=>{const T=tela(256,360);T.g.fillStyle=c;T.g.fillRect(0,0,256,360);T.g.fillStyle='#fff';T.g.font='900 54px Inter,sans-serif';T.g.textAlign='center';T.g.fillText(txt,128,300);
   T.g.beginPath();T.g.arc(128,140,70,0,7);T.g.fill();T.t.needsUpdate=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.7),new THREE.MeshToonMaterial({map:T.t,gradientMap:gm}));m.position.set(...p);m.rotation.y=ry;quarto.add(m);};
 post('#2a3a6a','ESPAÇO',[-.2,Y1+1.75,-3.56],0);post('#8a2a3a','ROBÔS',[2.56,Y1+1.6,-1.2],-Math.PI/2);
 // porta do quarto (parede da direita) e tapete
 caixa(.06,2.05,.9,'#e8e2d0',[2.55,Y1+1.03,-.9],quarto,.006);caixa(.04,.05,.05,'#c0a050',[2.5,Y1+1.0,-.55],quarto,0);
 const tap=new THREE.Mesh(new THREE.CircleGeometry(.9,32),toon('#c8643a'));tap.rotation.x=-Math.PI/2;tap.position.set(.2,Y1+.012,-1.6);tap.scale.set(1.3,1,1);quarto.add(tap);
 // roupa jogada na cadeira
 caixa(.4,.08,.35,'#3a6a8a',[1.7,Y1+.5,-2.6],quarto,.004);}
// relógio de parede (em cima da cama)
const relT=tela(256,256);
function desenhaRelogio(h,m){const g=relT.g;g.clearRect(0,0,256,256);g.fillStyle='#fbf8ee';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineWidth=12;g.strokeStyle='#2a2a30';g.stroke();
  g.fillStyle='#2a2a30';g.font='bold 34px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;g.fillText(i,128+Math.sin(a)*90,128-Math.cos(a)*90);}
  const ponteiro=(a,c,w)=>{g.strokeStyle='#1a1a20';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*c,128-Math.cos(a)*c);g.stroke();};
  ponteiro((h%12+m/60)/12*Math.PI*2,52,12);ponteiro(m/60*Math.PI*2,80,7);g.fillStyle='#c0201c';g.beginPath();g.arc(128,128,9,0,7);g.fill();relT.t.needsUpdate=true;}
desenhaRelogio(6,0);
const relogio=new THREE.Mesh(new THREE.CircleGeometry(.24,40),new THREE.MeshBasicMaterial({map:relT.t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));relogio.position.set(-.6,Y1+2.0,-3.548);relogio.renderOrder=2;quarto.add(relogio);
// cortina do quarto (azul, duas bandas que correm)
const cortQ=[-1,1].map(s=>{const g=new THREE.PlaneGeometry(.7,1.35,18,1);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*30)*.025);g.computeVertexNormals();
  const m=new THREE.Mesh(g,toon('#2f4f86',{side:THREE.DoubleSide}));m.position.set(1.2+s*.3,Y1+1.48,-.12);m.userData.s=s;quarto.add(m);return m;});
caixa(1.7,.03,.03,'#c9a26a',[1.2,Y1+2.18,-.12],quarto,0);
// luzes do quarto: luz fria da madrugada pela janela · luz do dia (9h) · abajur desligado
const luzJanela=new THREE.SpotLight('#cfe2ff',0,9,.7,.6,1.2);luzJanela.position.set(1.2,Y1+2.0,.8);luzJanela.target.position.set(0,Y1,-2.4);quarto.add(luzJanela);quarto.add(luzJanela.target);luzJanela.castShadow=true;luzJanela.shadow.mapSize.set(1024,1024);
const luzQuarto=new THREE.PointLight('#fff0dc',0,8,1.3);luzQuarto.position.set(0,Y1+2.4,-1.6);quarto.add(luzQuarto);
const luzNoite=new THREE.PointLight('#5a78c8',0,7,1.4);luzNoite.position.set(.8,Y1+1.8,-.8);quarto.add(luzNoite);
// ---------- carros pretos e van da TV ----------
const vidroM=new THREE.MeshStandardMaterial({color:'#20262e',roughness:.1,metalness:.4});
const pretoM=new THREE.MeshStandardMaterial({color:'#121418',roughness:.25,metalness:.55});
const cromo=new THREE.MeshStandardMaterial({color:'#cfd3d8',metalness:.85,roughness:.28});
function roda(pai,x,z,r=.34){const g=new THREE.Group();g.position.set(x,r,z);pai.add(g);const pn=comOl(new THREE.Mesh(new THREE.CylinderGeometry(r,r,.24,24),toon('#1c1c20')),.008);pn.rotation.x=Math.PI/2;g.add(pn);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r*.6,.25,16),cromo);c.rotation.x=Math.PI/2;g.add(c);return g;}
// SUV preto (frente para −x; lado da calçada = −z). Porta traseira da calçada abre (pivô na frente da porta).
function suv(){const g=new THREE.Group();cena.add(g);
  const corpo=comOl(new THREE.Mesh(new RoundedBoxGeometry(4.8,.9,1.95,4,.12),pretoM),.012);corpo.position.y=.85;g.add(corpo);
  const cab=comOl(new THREE.Mesh(new RoundedBoxGeometry(3.3,.75,1.8,4,.12),pretoM),.012);cab.position.set(.35,1.6,0);g.add(cab);
  for(const s of [-1,1]){const v=new THREE.Mesh(new THREE.PlaneGeometry(3.0,.5),vidroM);v.position.set(.35,1.62,s*.905);if(s<0)v.rotation.y=Math.PI;g.add(v);}
  const pb=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.55),vidroM);pb.position.set(-1.33,1.6,0);pb.rotation.y=-Math.PI/2;pb.rotation.x=0;g.add(pb);
  for(const s of [-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(.04,.12,.32),new THREE.MeshStandardMaterial({color:'#f4f1e0',emissive:'#8a8570'}));f.position.set(-2.41,.95,s*.7);g.add(f);}
  caixa(.04,.25,1.2,'#26282c',[-2.41,.72,0],g,.004);
  const rodas=[[-1.55,-.85],[-1.55,.85],[1.55,-.85],[1.55,.85]].map(([x,z])=>roda(g,x,z));
  // porta traseira (lado −z): pivô em x=.05 (frente da porta), a porta vai de x .05 até 1.15
  const piv=new THREE.Group();piv.position.set(.05,0,-.985);g.add(piv);
  const pt=comOl(new THREE.Mesh(new THREE.BoxGeometry(1.1,1.25,.06),pretoM),.008);pt.position.set(.55,1.05,0);piv.add(pt);
  const vj=new THREE.Mesh(new THREE.PlaneGeometry(.95,.45),vidroM);vj.position.set(.55,1.6,-.035);vj.rotation.y=Math.PI;piv.add(vj);
  caixa(.14,.03,.03,'#9aa0a6',[.95,1.15,-.04],piv,0);
  g.userData={rodas,porta:piv};return g;}
const suv1=suv(),suv2=suv();
const van=new THREE.Group();cena.add(van);
{const b=comOl(new THREE.Mesh(new RoundedBoxGeometry(4.6,2.0,2.0,4,.12),toon('#f2f2f0')),.012);b.position.y=1.35;van.add(b);
 const T=tela(512,128);T.g.fillStyle='#d8322e';T.g.fillRect(0,0,512,128);T.g.fillStyle='#fff';T.g.font='900 80px Inter,sans-serif';T.g.textAlign='center';T.g.fillText('TV CIDADE',256,95);T.t.needsUpdate=true;
 for(const s of [-1,1]){const lg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),new THREE.MeshBasicMaterial({map:T.t}));lg.position.set(.4,1.4,s*1.005);if(s<0)lg.rotation.y=Math.PI;van.add(lg);}
 const pb=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.7),vidroM);pb.position.set(-2.31,1.8,0);pb.rotation.y=-Math.PI/2;van.add(pb);
 const pr=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.6,8),cromo);pr.position.set(.8,2.65,0);van.add(pr);
 const ant=comOl(new THREE.Mesh(new THREE.SphereGeometry(.5,20,10,0,Math.PI*2,0,Math.PI/2.6),toon('#e8e8e8',{side:THREE.DoubleSide})),.008);ant.rotation.z=1.0;ant.position.set(.8,3.0,0);van.add(ant);
 [[-1.4,-.9],[-1.4,.9],[1.4,-.9],[1.4,.9]].forEach(([x,z])=>roda(van,x,z,.36));}
// ---------- LABORATÓRIO (x=300) ----------
const LAB=V(300,0,0);
const lab=new THREE.Group();lab.position.copy(LAB);cena.add(lab);
{const pisoT=tela(512,512);{const g=pisoT.g;g.fillStyle='#e9ecef';g.fillRect(0,0,512,512);g.strokeStyle='rgba(150,160,170,.5)';g.lineWidth=3;for(let i=0;i<=512;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.moveTo(0,i);g.lineTo(512,i);g.stroke();}pisoT.t.wrapS=pisoT.t.wrapT=THREE.RepeatWrapping;pisoT.t.repeat.set(5,4);}
 const piso=new THREE.Mesh(new THREE.PlaneGeometry(10,9),new THREE.MeshStandardMaterial({map:pisoT.t,roughness:.6}));piso.rotation.x=-Math.PI/2;piso.position.set(0,.005,-.5);piso.receiveShadow=true;lab.add(piso);
 const pM=toon('#f4f6f8');const pp=(w,h,p,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),pM);m.position.set(...p);m.rotation.y=ry;m.receiveShadow=true;lab.add(m);};
 pp(10,3.4,[0,1.7,4],Math.PI);pp(9,3.4,[-5,1.7,-.5],Math.PI/2);pp(9,3.4,[5,1.7,-.5],-Math.PI/2);pp(10,3.4,[0,1.7,-5],0);
 caixa(10,.05,9,'#ffffff',[0,3.4,-.5],lab,0);
 for(const x of [-2.5,0,2.5])for(const z of [-3.5,-.5,2.5]){caixa(1.2,.03,.3,'#ffffff',[x,3.37,z],lab,0);const e=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.22),new THREE.MeshBasicMaterial({color:'#ffffff'}));e.rotation.x=Math.PI/2;e.position.set(x,3.35,z);lab.add(e);}
 // faixa de rodapé azul e painéis nas paredes
 caixa(9.9,.12,.02,'#7aa8d8',[0,.06,3.98],lab,0);caixa(.02,.12,8.9,'#7aa8d8',[4.98,.06,-.5],lab,0);caixa(.02,.12,8.9,'#7aa8d8',[-4.98,.06,-.5],lab,0);
 // parede de vidro (z=−2.5) com caixilhos; atrás, a sala de observação mais escura
 caixa(10,.6,.12,'#dfe3e8',[0,.3,-2.5],lab,.01);caixa(10,.5,.12,'#dfe3e8',[0,3.15,-2.5],lab,.01);for(const x of [-4.95,-1.6,1.6,4.95])caixa(.1,2.4,.12,'#c9ced5',[x,1.8,-2.5],lab,.008);
 const vid=new THREE.Mesh(new THREE.PlaneGeometry(9.9,2.3),new THREE.MeshStandardMaterial({color:'#bcd8e8',transparent:true,opacity:.16,roughness:.05,metalness:.2,depthWrite:false}));vid.position.set(0,1.75,-2.5);lab.add(vid);
 const obs=new THREE.Mesh(new THREE.PlaneGeometry(10,3.4),toon('#5d6670'));obs.position.set(0,1.7,-4.95);lab.add(obs);
 caixa(3,.08,.8,'#3a3f48',[-1.4,.95,-4.4],lab,.01);for(let i=0;i<3;i++){caixa(.5,.32,.04,'#1a1d22',[-2.3+i*.9,1.3,-4.6],lab,.005);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.44,.26),new THREE.MeshBasicMaterial({color:['#2a6a9a','#2a8a6a','#6a4a9a'][i]}));sc.position.set(-2.3+i*.9,1.3,-4.575);lab.add(sc);}
 // estantes e equipamentos nos cantos
 caixa(1.4,2.0,.5,'#dfe3e8',[-4.2,1.0,2.6],lab,.01);for(let i=0;i<3;i++)caixa(1.2,.04,.45,'#c9ced5',[-4.2,.5+i*.6,2.6],lab,0);
 [['#7aa8d8',-4.5],['#e8c040',-4.1],['#d8643a',-3.8]].forEach(([c,x],i)=>caixa(.18,.3,.2,c,[x,1.27,2.6],lab,.005));
 caixa(.6,1.6,.6,'#c9ced5',[4.3,.8,2.6],lab,.01);const led=new THREE.Mesh(new THREE.CircleGeometry(.04,12),new THREE.MeshBasicMaterial({color:'#40e070'}));led.position.set(4.3,1.3,2.29);led.rotation.y=Math.PI;lab.add(led);
 // a mesa do teste
 caixa(2.2,.06,.9,'#ffffff',[0,.9,0],lab,.01);for(const x of [-1,1])for(const z of [-.38,.38])caixa(.05,.87,.05,'#b8bec6',[x,.435,z],lab,.004);
 // fita no chão: onde o Téo fica
 const fita=new THREE.Mesh(new THREE.PlaneGeometry(.8,.06),new THREE.MeshBasicMaterial({color:'#e8b030'}));fita.rotation.x=-Math.PI/2;fita.position.set(0,.01,1.25);lab.add(fita);}
const luzLab=new THREE.PointLight('#ffffff',0,14,1.2);luzLab.position.set(0,3.0,0);lab.add(luzLab);
// caixas do teste (iguais, numeradas). Topo da mesa em y=.93
const MESA_Y=.93,CX_L=.32;
const caixas=[1,2,3].map((n,i)=>{const g=new THREE.Group();g.position.set((i-1)*.62,MESA_Y,0);lab.add(g);
  const T=tela(256,256);T.g.fillStyle='#d9dde3';T.g.fillRect(0,0,256,256);T.g.strokeStyle='#9aa3ad';T.g.lineWidth=10;T.g.strokeRect(8,8,240,240);T.g.fillStyle='#2a3a5a';T.g.font='900 150px Inter,sans-serif';T.g.textAlign='center';T.g.textBaseline='middle';T.g.fillText(n,128,140);T.t.needsUpdate=true;
  const lisa=toon('#d9dde3'),num=new THREE.MeshToonMaterial({map:T.t,gradientMap:gm});
  const m=new THREE.Mesh(new THREE.BoxGeometry(CX_L,CX_L,CX_L),[lisa,lisa,lisa,lisa,num,lisa]);m.position.y=CX_L/2;m.castShadow=m.receiveShadow=true;m.add(new THREE.Mesh(m.geometry,contorno(.006)));g.add(m);
  const sombra=new THREE.Mesh(new THREE.CircleGeometry(.2,20),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0,depthWrite:false}));sombra.rotation.x=-Math.PI/2;sombra.position.set((i-1)*.62,MESA_Y+.002,0);lab.add(sombra);
  g.userData={sombra,x:(i-1)*.62};return g;});
// monitor do computador (à direita da mesa, virado para o Téo e a câmera)
const MON=tela(640,400);
const monitor=new THREE.Group();monitor.position.set(1.55,0,-.05);monitor.rotation.y=-.45;lab.add(monitor);
{caixa(.7,.9,.5,'#dfe3e8',[0,.45,0],monitor,.01);caixa(.06,.28,.06,'#3a3f48',[0,1.04,0],monitor,.004);caixa(.78,.5,.05,'#22262c',[0,1.4,0],monitor,.01);
 const sc=new THREE.Mesh(new THREE.PlaneGeometry(.72,.44),new THREE.MeshBasicMaterial({map:MON.t}));sc.position.set(0,1.4,.027);monitor.add(sc);}
function desenhaMonitor(n,ok,bip){const g=MON.g;g.fillStyle='#0f2436';g.fillRect(0,0,640,400);g.fillStyle='#7fb8e8';g.font='700 34px Inter,sans-serif';g.textAlign='center';g.fillText('TESTE CEGO',320,60);
  g.fillStyle='#ffffff';g.font='900 88px Inter,sans-serif';g.fillText('TENTATIVA',320,175);g.font='900 120px Inter,sans-serif';g.fillStyle=ok?'#5be07a':'#ffffff';g.fillText(`${n}/10${ok?' ✔':''}`,320,320);
  if(bip>0){g.strokeStyle=`rgba(91,224,122,${bip})`;g.lineWidth=14;g.strokeRect(8,8,624,384);}MON.t.needsUpdate=true;}
desenhaMonitor(1,false,0);
