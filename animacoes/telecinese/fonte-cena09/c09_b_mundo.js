// =====================================================================================
// MUNDO. Dois lugares longe um do outro:
//   QUA x=0   quarto do hospital (reaproveita o laboratório branco das partes 5–6, agora de manhã).
//             Leito ao longo de z (topo y=.83), Téo senta na cabeceira olhando +z. Mesinha em x=−.8 (copo e celular).
//             Cadeira da Lara em x=+1.15 (olha −x). Janela grande na parede x=+3 (luz da manhã). Porta na parede z=+3, vão x −2.1…−1.1.
//   COR x=100 corredor da parte 6 de dia (largura 2.4, paredes x=±1.2), janela no fim (z=+8).
// =====================================================================================
const cena=new THREE.Scene();cena.background=new THREE.Color('#dfe8f2');
const pm=new THREE.PMREMGenerator(r);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;cena.environmentIntensity=.25;
const camK=new THREE.PerspectiveCamera(38,W/H,.02,120);cena.add(camK);
const hemi=new THREE.HemisphereLight('#f4f2ec','#8a8478',1.0);cena.add(hemi);
const QUA=V(0,0,0),COR=V(100,0,0);
const grupoEm=p=>{const g=new THREE.Group();g.position.copy(p);cena.add(g);return g;};
const qua=grupoEm(QUA),cor=grupoEm(COR);
const W2=(g,p)=>g.localToWorld(p.clone());
function plano(w,h,mat,p,rx,ry,pai){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),typeof mat==='string'?toon(mat):mat);m.position.set(...p);m.rotation.set(rx||0,ry||0,0);m.receiveShadow=true;pai.add(m);return m;}
const texto=(w,h,f)=>{const T=tela(w,h);f(T.g,w,h);T.t.needsUpdate=true;return T;};
// ---------- QUARTO ----------
const pisoT=texto(512,512,(g)=>{g.fillStyle='#d6dade';g.fillRect(0,0,512,512);g.strokeStyle='rgba(120,130,145,.45)';g.lineWidth=3;for(let i=0;i<=512;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.moveTo(0,i);g.lineTo(512,i);g.stroke();}});
pisoT.t.wrapS=pisoT.t.wrapT=THREE.RepeatWrapping;pisoT.t.repeat.set(3,3);
{const pw='#e6ebe8';
 plano(6,6,new THREE.MeshStandardMaterial({map:pisoT.t,roughness:.5}),[0,.002,0],-Math.PI/2,0,qua);plano(6,6,'#eef0f2',[0,3,0],Math.PI/2,0,qua);
 plano(6,3,pw,[0,1.5,-3],0,0,qua);plano(6,3,pw,[-3,1.5,0],0,Math.PI/2,qua);
 // parede da janela (x=+3) com vão z −1.6…1.2, y .9…2.4
 plano(1.4,3,pw,[3,1.5,-2.3],0,-Math.PI/2,qua);plano(1.8,3,pw,[3,1.5,2.1],0,-Math.PI/2,qua);plano(2.8,.9,pw,[3,.45,-.2],0,-Math.PI/2,qua);plano(2.8,.6,pw,[3,2.7,-.2],0,-Math.PI/2,qua);
 // parede da porta (z=+3) com vão x −2.1…−1.1, altura 2.2
 plano(.9,3,pw,[-2.55,1.5,3],0,Math.PI,qua);plano(4.1,3,pw,[.95,1.5,3],0,Math.PI,qua);plano(1.0,.8,pw,[-1.6,2.6,3],0,Math.PI,qua);
 caixa(.08,2.2,.12,'#a8b0b8',[-2.1,1.1,3],qua,.006);caixa(.08,2.2,.12,'#a8b0b8',[-1.1,1.1,3],qua,.006);caixa(1.08,.08,.12,'#a8b0b8',[-1.6,2.2,3],qua,.006);
 // folha da porta aberta para fora (encostada na parede do corredor de fora) e o corredor de fora visto pelo vão
 plano(2.4,3,'#cfd6dc',[-1.6,1.5,4.6],0,Math.PI,qua);plano(2.4,1.6,'#9aa2ae',[-1.6,.002,3.8],-Math.PI/2,0,qua);plano(1.6,3,'#cfd6dc',[-2.8,1.5,3.8],0,Math.PI/2,qua);plano(1.6,3,'#cfd6dc',[-.4,1.5,3.8],0,-Math.PI/2,qua);plano(2.4,1.6,'#e8ecef',[-1.6,2.6,3.8],Math.PI/2,0,qua);
 // rodapé
 caixa(6,.1,.02,'#9aa2ae',[0,.05,-2.99],qua,0);caixa(.02,.1,6,'#9aa2ae',[-2.99,.05,0],qua,0);
 // armário (o mesmo do laboratório) e lâmpadas do teto
 caixa(1.2,1.9,.5,'#dfe3e8',[-2.3,.95,-2.6],qua,.01);for(const x of [-1.2,1.2])caixa(1.2,.03,.3,'#ffffff',[x,2.98,0],qua,0);}
// janela: vidro claro + persiana (lâminas) + céu da manhã
const CEU=texto(512,320,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#a8d4f4');gr.addColorStop(.7,'#f6eacc');gr.addColorStop(1,'#f8dca8');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(120,140,160,.55)';for(let i=0;i<9;i++){const x=i*60+10,hh=60+((i*37)%5)*22;g.fillRect(x,h-hh,48,hh);}g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(120,70,60,16,0,0,7);g.ellipse(380,50,80,18,0,0,7);g.fill();});
{const cj=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.5),new THREE.MeshBasicMaterial({map:CEU.t,toneMapped:false}));cj.position.set(3.08,1.65,-.2);cj.rotation.y=-Math.PI/2;qua.add(cj);
 for(const z of [-1.6,-.2,1.2])caixa(.06,1.6,.06,'#f2f2f0',[2.98,1.65,z],qua,.004);for(const y of [.88,2.42])caixa(.06,.06,2.86,'#f2f2f0',[2.98,y,-.2],qua,.004);
 caixa(.22,.05,2.9,'#f2f2f0',[2.9,.88,-.2],qua,.004);
 // persiana meio aberta (lâminas finas: uma malha só)
 const ls=[];for(let i=0;i<9;i++){const g=new THREE.BoxGeometry(.05,.012,2.75);g.rotateX(0);g.translate(0,2.35-i*.08,0);ls.push(g);}
 const lam=new THREE.Mesh(BufferGeometryUtils.mergeGeometries(ls),toon('#f4f0e6'));lam.position.set(2.93,0,-.2);lam.rotation.z=.5;lam.castShadow=true;qua.add(lam);}
const sol=new THREE.DirectionalLight('#fff0d6',2.6);sol.position.set(6,4.2,-.6);sol.target.position.set(-.5,.6,0);qua.add(sol);qua.add(sol.target);
sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-3.2,right:3.2,top:3,bottom:-1.5,near:.5,far:14});sol.shadow.bias=-.0006;
const luzQua=new THREE.PointLight('#fff6ea',3.2,9,1.3);luzQua.position.set(.4,2.7,1.4);qua.add(luzQua);
// faixas de luz da persiana no chão/leito (planos aditivos, finos)
{const m=new THREE.MeshBasicMaterial({color:'#fff3d0',transparent:true,opacity:.16,depthWrite:false,blending:THREE.AdditiveBlending});
 const gs=[];for(let i=0;i<5;i++){const g=new THREE.PlaneGeometry(2.2,.12);g.translate(0,i*.26,0);gs.push(g);}const f=new THREE.Mesh(BufferGeometryUtils.mergeGeometries(gs),m);f.rotation.x=-Math.PI/2;f.position.set(1.6,.006,-.9);qua.add(f);}
// leito (a maca da parte 6 com cabeceira levantada) — topo do colchão y=.83
{caixa(.85,.1,2.0,'#e8ecef',[0,.72,.05],qua,.01);caixa(.8,.07,1.95,'#dfeaf2',[0,.8,.05],qua,.008);for(const x of [-.36,.36])for(const z of [-.88,.98])caixa(.05,.68,.05,'#8a929c',[x,.34,z],qua,.004);
 const enc=caixa(.8,.75,.08,'#e2e8ee',[0,1.15,-.86],qua,.008);enc.rotation.x=-.32;caixa(.62,.28,.2,'#ffffff',[0,1.2,-.74],qua,.006).rotation.x=-.32;
 // grade lateral do lado da mesinha e lençol sobre as pernas
 caixa(.03,.2,.8,'#b8c0c8',[-.44,.98,.3],qua,.003);caixa(.84,.06,1.15,'#c9dcec',[0,.86,.42],qua,.008);
 caixa(.9,.6,.05,'#c8ced6',[0,.8,1.06],qua,.006);caixa(.9,.95,.05,'#c8ced6',[0,.98,-.98],qua,.006);}
// mesinha de cabeceira (topo y=.76) com o copo e o celular
{caixa(.5,.04,.42,'#dcd4c4',[-.82,.74,-.45],qua,.005);caixa(.46,.7,.38,'#cfc6b4',[-.82,.37,-.45],qua,.006);caixa(.2,.05,.02,'#8a8070',[-.82,.5,-.25],qua,0);}
const MESA_Y=.76,COPO_P=PL0(-.88,MESA_Y+.05,-.5);function PL0(x,y,z){return W2(qua,V(x,y,z));}
// monitor (o mesmo do laboratório) no pedestal atrás da mesinha, virado para o leito
const MON=tela(800,500);
const monitor=new THREE.Group();monitor.position.set(-1.2,0,-1.5);monitor.rotation.y=.6;qua.add(monitor);
{caixa(.08,1.15,.08,'#7a828c',[0,.58,0],monitor,.006);caixa(.5,.05,.5,'#7a828c',[0,.03,0],monitor,.006);caixa(.92,.6,.06,'#22262c',[0,1.45,0],monitor,.01);
 const sc=new THREE.Mesh(new THREE.PlaneGeometry(.86,.54),new THREE.MeshBasicMaterial({map:MON.t,toneMapped:false}));sc.position.set(0,1.45,.032);monitor.add(sc);}
const MON_C=()=>monitor.localToWorld(V(0,1.45,.04));
// cadeira de visita (a mesma da Helena na parte 6), virada para o leito (−x)
const cadeira=new THREE.Group();cadeira.position.set(1.15,0,.05);cadeira.rotation.y=-Math.PI/2;qua.add(cadeira);
{caixa(.46,.05,.46,'#3a3f48',[0,.46,0],cadeira,.005);caixa(.46,.45,.05,'#3a3f48',[0,.72,-.21],cadeira,.005);for(const x of [-.19,.19])for(const z of [-.19,.19])caixa(.03,.45,.03,'#8a929c',[x,.22,z],cadeira,0);}
// ---------- CORREDOR (o da parte 6, de dia) ----------
const pisoCor=new THREE.MeshStandardMaterial({color:'#7d8794',roughness:.18,metalness:.35});
{plano(2.4,16,pisoCor,[0,.002,0],-Math.PI/2,0,cor);plano(2.4,16,'#9aa2ae',[0,2.8,0],Math.PI/2,0,cor);
 const pw='#b9c2cc';plano(16,2.8,pw,[-1.2,1.4,0],0,Math.PI/2,cor);
 plano(5.5,2.8,pw,[1.2,1.4,-5.25],0,-Math.PI/2,cor);plano(9.5,2.8,pw,[1.2,1.4,3.25],0,-Math.PI/2,cor);plano(1.0,.6,pw,[1.2,2.5,-2],0,-Math.PI/2,cor);
 plano(2.4,2.8,pw,[0,1.4,-8],0,0,cor);
 caixa(.02,.12,16,'#4a525c',[-1.19,.06,0],cor,0);caixa(.02,.12,5.46,'#4a525c',[1.19,.06,-5.27],cor,0);caixa(.02,.12,9.46,'#4a525c',[1.19,.06,3.27],cor,0); // rodapé interrompido no vão da porta do quarto (z −2,54…−1,46): a Lara passa por ali
 caixa(.04,.08,14,'#a8b4c0',[-1.17,.95,0],cor,0); // corrimão de hospital
 for(let z=-7;z<=7;z+=3){caixa(.5,.03,1.1,'#f4f8ff',[0,2.78,z],cor,0);}
 // bebedouro
 caixa(.4,.95,.35,'#d8dde3',[1.0,.48,3.2],cor,.008);caixa(.32,.06,.28,'#9aa2ae',[.98,.98,3.2],cor,.004);caixa(.06,.05,.06,'#4a8ad8',[.92,1.04,3.2],cor,0);
 // porta do quarto do Téo (vão na parede x=+1.2, z −2.5…−1.5), batente
 caixa(.1,2.25,.08,'#6a727c',[1.2,1.1,-2.54],cor,.006);caixa(.1,2.25,.08,'#6a727c',[1.2,1.1,-1.46],cor,.006);caixa(.1,.08,1.16,'#6a727c',[1.2,2.22,-2],cor,.006);
 plano(1.0,2.2,'#eef0f2',[2.2,1.1,-2],0,-Math.PI/2,cor);plano(1.0,1.0,'#d6dade',[1.7,.002,-2],-Math.PI/2,0,cor);
 // janela no fim do corredor (z=+8) com a manhã
 plano(2.4,.7,pw,[0,.35,8],0,Math.PI,cor);plano(2.4,.6,pw,[0,2.5,8],0,Math.PI,cor);
 const cj=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.5),new THREE.MeshBasicMaterial({map:CEU.t,toneMapped:false}));cj.position.set(0,1.45,8.02);cj.rotation.y=Math.PI;cor.add(cj);
 caixa(.06,1.5,.06,'#f2f2f0',[0,1.45,7.98],cor,.004);caixa(2.4,.06,.06,'#f2f2f0',[0,1.45,7.98],cor,.004);
 // banco encostado na parede (vazio: o Caio prefere o chão)
 caixa(1.2,.06,.4,'#6a8aa8',[-1.0,.45,4.5],cor,.006);for(const z of [4.0,5.0])caixa(.35,.45,.05,'#4a5a6a',[-1.0,.22,z],cor,0);}
// porta de madeira com vidro fosco (igual à da parte 6), aberta para dentro do quarto
{const pd=new THREE.Group();pd.position.set(1.22,0,-2.5);pd.rotation.y=1.35;cor.add(pd);
 caixa(.05,2.15,.08,'#8a7060',[0,1.075,.04],pd,.005);caixa(.05,2.15,.08,'#8a7060',[0,1.075,.96],pd,.005);caixa(.05,.9,1.0,'#8a7060',[0,.45,.5],pd,.005);caixa(.05,.25,1.0,'#8a7060',[0,2.02,.5],pd,.005);
 for(const sx of[-1,1]){const v=new THREE.Mesh(new THREE.PlaneGeometry(.84,1.0),toon('#e2d8c2'));v.position.set(.028*sx,1.4,.5);v.rotation.y=sx*Math.PI/2;pd.add(v);}
 caixa(.06,.04,.14,'#d8c070',[-.05,1.0,.86],pd,.003);}
const luzesCor=[-6,-2,2,6].map(z=>{const l=new THREE.PointLight('#f4f6ff',4.2,6.5,1.4);l.position.set(0,2.6,z);cor.add(l);return l;});
const solCor=new THREE.SpotLight('#fff0d0',14,14,.5,.7,1.2);solCor.position.set(0,1.8,8.6);solCor.target.position.set(0,0,-1);cor.add(solCor);cor.add(solCor.target);
