
// =====================================================================================
// MUNDO C (fim de tarde, ~17h40) e MUNDO D (a mesma rua à noite): uma cena só, a luz muda.
// Terreno baldio: x −6…4.6, z 5…−21. O Téo fica na LINHA DE PARTIDA (z=0) olhando para −z.
// Latas: vermelha no pneu (5 m), verde no caixote (10 m), azul no muro baixo de blocos (20 m).
// À direita: calçada (x 4.6–6.4, meio-fio em 6.4), rua (6.4–13.2), calçada de lá e a casa da Dona Neide (fachada em x=15).
// O carro dela (sedã bege velho) está parado no meio-fio de lá, em frente à casa; a janela de cortina florida fica ao lado.
// =====================================================================================
const cena=new THREE.Scene();
const pm=new THREE.PMREMGenerator(r);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;cena.environmentIntensity=.25;
const camK=new THREE.PerspectiveCamera(34,W/H,.03,200);cena.add(camK);
// céu: degradê do pôr do sol (dia) e noite, misturados por NOITE
const ceuT=tela(16,512),ceuN=tela(16,512);
{const g=ceuT.g,gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#5d7fb8');gr.addColorStop(.38,'#c79ab0');gr.addColorStop(.47,'#f6b37a');gr.addColorStop(.5,'#ffcf8a');gr.addColorStop(1,'#e7a46a');g.fillStyle=gr;g.fillRect(0,0,16,512);ceuT.t.needsUpdate=true;
 const h=ceuN.g,gn=h.createLinearGradient(0,0,0,512);gn.addColorStop(0,'#070b1c');gn.addColorStop(.42,'#16203e');gn.addColorStop(.5,'#2a2f52');gn.addColorStop(1,'#1a1d30');h.fillStyle=gn;h.fillRect(0,0,16,512);ceuN.t.needsUpdate=true;}
const ceuM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:ceuT.t},b:{value:ceuN.t},n:{value:0}},
  vertexShader:'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D a,b;uniform float n;varying vec3 vp;void main(){float v=clamp(.5-vp.y*.9,0.,1.);vec3 c=mix(texture2D(a,vec2(.5,1.-v)).rgb,texture2D(b,vec2(.5,1.-v)).rgb,n);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});
const ceu=new THREE.Mesh(new THREE.SphereGeometry(150,32,16),ceuM);cena.add(ceu);
const solDisco=new THREE.Sprite(new THREE.SpriteMaterial({map:brilhoT,color:'#ffd9a0',transparent:true,depthWrite:false,fog:false}));solDisco.scale.setScalar(26);solDisco.position.set(110,12,-90);cena.add(solDisco);
cena.fog=new THREE.Fog('#f0b888',35,140);
const hemi=new THREE.HemisphereLight('#ffd6b0','#7a5a48',1.15);cena.add(hemi);
const sol=new THREE.DirectionalLight('#ffb36a',3.0);sol.position.set(28,7.5,-22);sol.castShadow=true;sol.shadow.mapSize.set(4096,4096);
Object.assign(sol.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90});sol.shadow.bias=-.0005;sol.shadow.normalBias=.03;cena.add(sol);sol.target.position.set(4,0,-8);cena.add(sol.target);
const preL=new THREE.DirectionalLight('#9fb8ff',.35);preL.position.set(-10,8,12);cena.add(preL); // contraluz fria (céu)
// ---------- chão de terra batida ----------
{const T=tela(1024,1024),g=T.g;g.fillStyle='#b58a5e';g.fillRect(0,0,1024,1024);let sd=5;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
 for(let i=0;i<9000;i++){g.fillStyle=['#a67c52','#c49a6c','#9a7048','#cfa77a','#8d6a46'][i%5];const s=1+rnd()*4;g.fillRect(rnd()*1024,rnd()*1024,s,s);}
 for(let i=0;i<60;i++){g.fillStyle='rgba(110,130,60,.35)';g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,20+rnd()*60,10+rnd()*30,rnd()*3,0,7);g.fill();}
 for(let i=0;i<40;i++){g.fillStyle='rgba(80,60,40,.25)';g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,15+rnd()*40,6+rnd()*15,rnd()*3,0,7);g.fill();}
 T.t.wrapS=T.t.wrapT=THREE.RepeatWrapping;T.t.repeat.set(4,8);
 const chao=new THREE.Mesh(new THREE.PlaneGeometry(10.6,26),new THREE.MeshStandardMaterial({map:T.t,roughness:1}));chao.rotation.x=-Math.PI/2;chao.position.set(-.7,0,-8);chao.receiveShadow=true;cena.add(chao);}
// chão de fora (terra além dos muros) bem grande
{const m=new THREE.Mesh(new THREE.PlaneGeometry(300,300),toon('#8f7a5e'));m.rotation.x=-Math.PI/2;m.position.y=-.01;m.receiveShadow=true;cena.add(m);}
// ---------- calçadas, meio-fio e rua ----------
const asfT=tela(512,512);{const g=asfT.g;g.fillStyle='#4b4d52';g.fillRect(0,0,512,512);let sd=9;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<7000;i++){g.fillStyle=['#55575c','#424449','#5e5f63'][i%3];g.fillRect(rnd()*512,rnd()*512,2,2);}
  g.strokeStyle='rgba(30,30,32,.6)';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-.5)*60;y+=rnd()*50;g.lineTo(x,y);}g.stroke();}
  asfT.t.wrapS=asfT.t.wrapT=THREE.RepeatWrapping;asfT.t.repeat.set(2,16);}
{const rua=new THREE.Mesh(new THREE.PlaneGeometry(6.8,120),new THREE.MeshStandardMaterial({map:asfT.t,roughness:.95}));rua.rotation.x=-Math.PI/2;rua.position.set(9.8,.005,-10);rua.receiveShadow=true;cena.add(rua);
 // faixa amarela tracejada no meio
 for(let z=40;z>-60;z-=4){const f=new THREE.Mesh(new THREE.PlaneGeometry(.12,2),new THREE.MeshBasicMaterial({color:'#d8b84a'}));f.rotation.x=-Math.PI/2;f.position.set(9.8,.008,z);cena.add(f);}}
const calcT=tela(256,256);{const g=calcT.g;g.fillStyle='#b9b4aa';g.fillRect(0,0,256,256);g.fillStyle='rgba(90,85,80,.5)';for(let i=0;i<=256;i+=64){g.fillRect(0,i,256,2);}for(let i=0;i<2500;i++){g.fillStyle=i%2?'#aaa59b':'#c6c1b7';g.fillRect((i*73)%256,(i*41)%256,2,2);}calcT.t.wrapS=calcT.t.wrapT=THREE.RepeatWrapping;calcT.t.repeat.set(1,40);}
for(const [x0,x1] of [[4.6,6.4],[13.2,15.0]]){const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,.14,120),[toon('#9c978d'),toon('#9c978d'),new THREE.MeshStandardMaterial({map:calcT.t,roughness:1}),toon('#9c978d'),toon('#9c978d'),toon('#9c978d')]);
  m.position.set((x0+x1)/2,.07,-10);m.receiveShadow=m.castShadow=true;cena.add(m);
  const mf=caixa(.16,.16,120,'#d2cdc2',[x0<10?x1-.08:x0+.08,.08,-10],cena,.01);} // meio-fio
// bueiro
caixa(.9,.02,.5,'#2f3034',[6.75,.01,-6.5],cena,.01);
// ---------- muros ----------
const muroT=tela(512,256);{const g=muroT.g;g.fillStyle='#e0c89a';g.fillRect(0,0,512,256);let sd=17;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(let i=0;i<30;i++){g.fillStyle='rgba(150,120,80,.25)';g.beginPath();g.ellipse(rnd()*512,200+rnd()*60,30+rnd()*60,20+rnd()*40,0,0,7);g.fill();}
  for(let i=0;i<14;i++){g.fillStyle='rgba(120,110,100,.35)';const x=rnd()*512;g.fillRect(x,0,2+rnd()*3,60+rnd()*90);} // escorrido
  for(let i=0;i<8;i++){g.fillStyle='#b9a58a';g.fillRect(rnd()*512,rnd()*200,30+rnd()*40,18+rnd()*20);} // reboco caído
  muroT.t.wrapS=muroT.t.wrapT=THREE.RepeatWrapping;muroT.t.repeat.set(6,1);}
{const m=new THREE.Mesh(new THREE.BoxGeometry(.25,2.6,27),new THREE.MeshToonMaterial({map:muroT.t,gradientMap:gm}));m.position.set(-6.15,1.3,-8);m.castShadow=m.receiveShadow=true;cena.add(m);m.add(new THREE.Mesh(m.geometry,contorno(.012)));
 caixa(.4,.08,27,'#b98a64',[-6.15,2.64,-8],cena,.01);
 // telhado da casa de trás aparecendo por cima do muro
 const tg=new THREE.Mesh(new THREE.CylinderGeometry(.01,3.2,1.8,4,1),toon('#b5583a'));tg.rotation.y=Math.PI/4;tg.scale.set(1,1,4.5);tg.position.set(-9,3.4,-8);cena.add(tg);
 caixa(6,1.0,12,'#e8d9b8',[-9,2.5,-8],cena,0);}
// muro baixo de blocos (20 m) com reboco descascado
const blocoT=tela(512,128);{const g=blocoT.g;g.fillStyle='#a7a39a';g.fillRect(0,0,512,128);g.strokeStyle='#7d7a72';g.lineWidth=3;for(let y=0;y<128;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke();for(let x=(y/32)%2*32;x<512;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+32);g.stroke();}}
  let sd=23;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<10;i++){g.fillStyle='#d9ccb4';g.beginPath();g.ellipse(rnd()*512,rnd()*128,30+rnd()*50,14+rnd()*20,0,0,7);g.fill();}
  blocoT.t.wrapS=THREE.RepeatWrapping;blocoT.t.repeat.set(3,1);}
const MURO20_Z=-20.6;
{const m=new THREE.Mesh(new THREE.BoxGeometry(10.6,1.0,.22),new THREE.MeshToonMaterial({map:blocoT.t,gradientMap:gm}));m.position.set(-.7,.5,MURO20_Z);m.castShadow=m.receiveShadow=true;cena.add(m);m.add(new THREE.Mesh(m.geometry,contorno(.012)));}
// além do muro de blocos: casinhas e árvores (silhuetas quentes)
[[-4,-27,'#d9b48a',3.2],[1,-28,'#c99a8a',4],[6,-26,'#b8a5c4',3.5]].forEach(([x,z,c,h])=>{caixa(4,h,3,c,[x,h/2,z],cena,.02);const t=new THREE.Mesh(new THREE.CylinderGeometry(.01,3,1.4,4),toon('#9a4a32'));t.rotation.y=Math.PI/4;t.scale.set(1,1,.8);t.position.set(x,h+.7,z);cena.add(t);});
[[-1.5,-23.5],[3.5,-24],[-5,-24.5]].forEach(([x,z],i)=>{const tr=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,2,8),toon('#6b4a32'));tr.position.set(x,1,z);cena.add(tr);const cp=comOl(new THREE.Mesh(new THREE.SphereGeometry(1.4+i*.2,16,12),toon('#5f8a4a')),.03);cp.position.set(x,2.8,z);cena.add(cp);});
// ---------- linha de partida e marcas de cal ----------
const calM=new THREE.MeshBasicMaterial({color:'#f4f1e8',transparent:true,opacity:.9});
{const l=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.09),calM);l.rotation.x=-Math.PI/2;l.position.set(0,.012,0);cena.add(l);}
function marcaCal(txt,p,esc=1,parede=false){const T=tela(512,256),g=T.g;g.clearRect(0,0,512,256);g.fillStyle='rgba(248,246,238,.95)';g.font='900 170px "Inter Display",Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,128);
  g.globalCompositeOperation='destination-out';let sd=txt.length*7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<900;i++){g.fillRect(rnd()*512,rnd()*256,2+rnd()*3,1+rnd()*2);}T.t.needsUpdate=true;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.2*esc,.6*esc),new THREE.MeshBasicMaterial({map:T.t,transparent:true,depthWrite:false}));if(!parede)m.rotation.x=-Math.PI/2;m.position.copy(p);cena.add(m);return m;}
const TEO0=V(0,0,.25); // onde o Téo fica, na linha
const LATA5=V(-.75,.22,-4.75),LATA10=V(.85,.34,-9.75),LATA20=V(0,1.0,MURO20_Z);
marcaCal('5 m',V(.35,.013,-4.55),1.1);marcaCal('10 m',V(-.55,.013,-9.45),1.25);marcaCal('20 m',V(1.6,.013,-19.7),1.5);
{const m=marcaCal('20 m',V(1.35,.55,MURO20_Z+.115),1.0,true);}
// pneu velho deitado (5 m) e pilha de pneus perto da linha (banco)
function pneu(p,ry=0){const g=new THREE.Group();g.position.copy(p);g.rotation.y=ry;cena.add(g);const t=comOl(new THREE.Mesh(new THREE.TorusGeometry(.3,.11,12,28),toon('#2a2a2e')),.01);t.rotation.x=Math.PI/2;t.position.y=.11;g.add(t);
  const fr=new THREE.Mesh(new THREE.TorusGeometry(.3,.06,6,28),toon('#3a3a40'));fr.rotation.x=Math.PI/2;fr.position.y=.2;g.add(fr);return g;}
pneu(V(-.75,0,-4.75));
const BANCO=V(-1.7,0,1.2);pneu(BANCO);pneu(BANCO.clone().add(V(0,.22,0)),.4);
// caixote de feira virado (10 m)
{const g=new THREE.Group();g.position.set(.85,0,-9.75);g.rotation.y=.2;cena.add(g);const mad='#c79a5c';
  for(let i=0;i<4;i++)caixa(.56,.05,.04,mad,[0,.05+i*.085,.2],g,.006),caixa(.56,.05,.04,mad,[0,.05+i*.085,-.2],g,.006),caixa(.04,.05,.38,mad,[.26,.05+i*.085,0],g,.006),caixa(.04,.05,.38,mad,[-.26,.05+i*.085,0],g,.006);
  for(let i=0;i<6;i++)caixa(.08,.025,.44,mad,[-.22+i*.088,.325,0],g,.004);}
// ---------- latas ----------
function lata(cor){const g=new THREE.Group();const c=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.034,.034,.12,20),toon(cor)),.004);c.position.y=.06;g.add(c);
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(.031,.034,.008,20),new THREE.MeshStandardMaterial({color:'#d7dade',metalness:.8,roughness:.3}));tp.position.y=.124;g.add(tp);
  const fx=new THREE.Mesh(new THREE.CylinderGeometry(.0345,.0345,.02,20,1,true),toon('#f4f4f0'));fx.position.y=.07;g.add(fx);cena.add(g);return g;}
const lataV=lata('#d8322e'),lataG=lata('#3faa4a'),lataA=lata('#2f6fd6');
lataV.position.copy(LATA5);lataG.position.copy(LATA10);lataA.position.copy(LATA20);
// brilho do poder no alvo (fraco; não aparece na lata de 20 m: o poder não chega lá)
const auraM=new THREE.SpriteMaterial({map:brilhoT,color:'#6fd2ff',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
const aura=new THREE.Sprite(auraM);cena.add(aura);
// ---------- mato baixo (instanciado, balança com o vento) ----------
const MATO=[];{let sd=31;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
  const tufos=[];for(let i=0;i<70;i++){let x=-5.8+rnd()*10.2,z=4.5-rnd()*25;if(Math.abs(x)<1.7&&z>-21&&z<2.5&&rnd()<.75)continue;tufos.push([x,z,.5+rnd()*1.2]);}
  tufos.push([-2.6,-8.6,1.8],[-3.1,-8.1,1.4],[-2.2,-9.2,1.3],[-5.6,-20,1.5],[3.8,-20,1.6],[4.1,-6,1.2],[4.2,2,1.0]); // a lata de 5 m cai no tufo em (−2.6, −8.6)
  for(const [x,z,s] of tufos)for(let k=0;k<14;k++){const a=rnd()*6.28,d=rnd()*.35*s;MATO.push([x+Math.cos(a)*d,z+Math.sin(a)*d,(.18+rnd()*.32)*s,rnd()*6.28,(rnd()-.5)*.5,(rnd()-.5)*.5]);}}
const matoGeo=new THREE.ConeGeometry(.025,1,4,1);matoGeo.translate(0,.5,0);
const matoI=new THREE.InstancedMesh(matoGeo,toon('#7d9a48'),MATO.length);matoI.castShadow=true;matoI.receiveShadow=true;cena.add(matoI);
{const c=new THREE.Color();MATO.forEach((m,i)=>{c.set(['#7d9a48','#93a852','#6a8a3e','#a8a35a'][i%4]);matoI.setColorAt(i,c);});}
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler();
function mato(t,vento=1){MATO.forEach(([x,z,h,f,ax,az],i)=>{const w=(Math.sin(t*1.6+f+x*.4)*.12+Math.sin(t*3.7+f*2)*.04)*vento;_e.set(ax+w*.5,0,az+w);_q.setFromEuler(_e);_m4.compose(V(x,0,z),_q,V(1,h,1));matoI.setMatrixAt(i,_m4);});matoI.instanceMatrix.needsUpdate=true;}
mato(0);
// ---------- poste, fios e passarinhos ----------
const POSTE=V(5.9,0,-1.0),LUZ=V(7.15,6.25,-1.0);
{const p=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,7.4,10),toon('#a9a49a')),.01);p.position.set(POSTE.x,3.7,POSTE.z);cena.add(p);
 const br=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.45,8),toon('#7d7a72')),.006);br.rotation.z=Math.PI/2-.12;br.position.set(6.6,6.35,-1.0);cena.add(br);
 const cab=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.08,.2,.22,12),toon('#55585e')),.006);cab.position.set(LUZ.x,LUZ.y+.1,LUZ.z);cena.add(cab);
 caixa(.9,.08,.08,'#7d7a72',[POSTE.x,6.9,POSTE.z],cena,.005);}
const lampM=new THREE.MeshBasicMaterial({color:'#6a6050'});const lamp=new THREE.Mesh(new THREE.SphereGeometry(.1,12,8),lampM);lamp.scale.y=.5;lamp.position.copy(LUZ);cena.add(lamp);
const lampGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:brilhoT,color:'#ffcf6a',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));lampGlow.scale.setScalar(2.4);lampGlow.position.copy(LUZ);cena.add(lampGlow);
const luzPoste=new THREE.SpotLight('#ffc66a',0,22,.85,.55,1.2);luzPoste.position.copy(LUZ);luzPoste.target.position.set(6.4,0,-1.0);luzPoste.castShadow=true;luzPoste.shadow.mapSize.set(1024,1024);luzPoste.shadow.bias=-.0006;cena.add(luzPoste);cena.add(luzPoste.target);
// cone de luz (poeira iluminada)
const coneM=new THREE.MeshBasicMaterial({color:'#ffd88a',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
{const c=new THREE.Mesh(new THREE.ConeGeometry(2.6,6.2,24,1,true),coneM);c.position.set(LUZ.x,LUZ.y-3.1,LUZ.z);cena.add(c);}
const FIO_Y=6.75;const fioCurva=z=>FIO_Y-.25*Math.sin(((z+1)%14+14)%14/14*Math.PI);
{const pts=[];for(let z=30;z>-50;z-=1)pts.push(V(POSTE.x,fioCurva(z),z));for(const dx of [-.35,.35]){const c=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>p.clone().add(V(dx,0,0)))),160,.012,4),new THREE.MeshBasicMaterial({color:'#222'}));cena.add(c);}
 for(const zz of [13,-15,-29]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,7.4,8),toon('#a9a49a'));p.position.set(POSTE.x,3.7,zz);cena.add(p);}}
const passaros=[...Array(6)].map((_,i)=>{const g=new THREE.Group();const c=comOl(new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),toon(i%2?'#5a4a3e':'#4a4a52')),.006);c.scale.set(1,.85,1.4);g.add(c);
  const cab=comOl(new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),toon(i%2?'#5a4a3e':'#4a4a52')),.005);cab.position.set(0,.06,.07);g.add(cab);
  const bico=new THREE.Mesh(new THREE.ConeGeometry(.012,.04,6),toon('#e0a040'));bico.rotation.x=Math.PI/2;bico.position.set(0,.055,.12);g.add(bico);
  const asas=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.PlaneGeometry(.16,.07),toon('#3e342c',{side:THREE.DoubleSide}));const piv=new THREE.Group();piv.position.set(s*.04,.02,0);a.position.x=s*.08;piv.add(a);g.add(piv);return piv;});
  const z0=-.4-i*.55+(i%2)*.1,x0=POSTE.x+(i%2?.35:-.35);g.userData={z0,x0,asas,f:i*1.7};g.position.set(x0,fioCurva(z0)+.07,z0);g.rotation.y=i%3?Math.PI/2:-Math.PI/2;cena.add(g);return g;});
// ---------- casa da Dona Neide (do outro lado da rua) ----------
const CASA_X=15.0,JAN=V(CASA_X,1.75,-7.0);
const casaT=tela(512,256);{const g=casaT.g;g.fillStyle='#efc9c0';g.fillRect(0,0,512,256);let sd=41;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<2500;i++){g.fillStyle=i%2?'#e6bdb3':'#f4d4cc';g.fillRect(rnd()*512,rnd()*256,2,2);}
  g.fillStyle='rgba(140,100,90,.2)';g.fillRect(0,226,512,30);casaT.t.wrapS=THREE.RepeatWrapping;casaT.t.repeat.set(3,1);}
const casa=new THREE.Group();cena.add(casa);
{const mat=new THREE.MeshToonMaterial({map:casaT.t,gradientMap:gm});
 // fachada com o vão da janela (z −7.6…−6.4, y 1.25…2.25) e da porta (z −2.6…−1.6, y 0…2.1)
 const pe=(z0,z1,y0,y1)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.25,y1-y0,z1-z0),mat);m.position.set(CASA_X+.125,(y0+y1)/2,(z0+z1)/2);m.castShadow=m.receiveShadow=true;casa.add(m);m.add(new THREE.Mesh(m.geometry,contorno(.01)));};
 pe(-13,-7.7,0,3.2);pe(-7.7,-6.3,0,1.34);pe(-7.7,-6.3,2.6,3.2);pe(-6.3,-2.6,0,3.2);pe(-2.6,-1.6,2.1,3.2);pe(-1.6,3,0,3.2);
 caixa(5.5,3.2,16,'#e2b8ae',[CASA_X+4.45,1.6,-5],casa,0);caixa(1.5,3.2,4.7,'#e2b8ae',[CASA_X+.95,1.6,-10.65],casa,0);caixa(1.5,3.2,8.7,'#e2b8ae',[CASA_X+.95,1.6,-1.35],casa,0); // casa oca atrás da janela: a sala da Dona Neide
 caixa(1.5,.05,2.6,'#8a6a50',[CASA_X+.95,.6,-7],casa,0);caixa(1.5,.05,2.6,'#f0e0c8',[CASA_X+.95,2.78,-7],casa,0);
 const tl=new THREE.Mesh(new THREE.CylinderGeometry(.01,4.6,1.7,4,1),toon('#b0553a'));tl.rotation.y=Math.PI/4;tl.scale.set(1.15,1,2.6);tl.position.set(CASA_X+3.4,4.05,-5);casa.add(tl);tl.add(new THREE.Mesh(tl.geometry,contorno(.015)));
 caixa(.35,.12,16.4,'#9a4a32',[CASA_X-.05,3.25,-5],casa,.01);
 // porta e muretinha com portão
 caixa(.06,2.1,1.0,'#7a5a9a',[CASA_X+.2,1.05,-2.1],casa,.01);caixa(.08,.08,.08,'#e8c25a',[CASA_X+.15,1.0,-1.75],casa,.004);
 caixa(.15,.6,3,'#efc9c0',[13.3,.44,-10.2],casa,.01);
 // vasos na calçada
 [[-8.4,'#e8433a'],[-5.6,'#f2b632']].forEach(([z,c])=>{caixa(.35,.3,.35,'#c8643a',[14.6,.29,z],casa,.008);for(let i=0;i<5;i++){const f=comOl(new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),toon(i%2?c:'#5f8a4a')),.004);f.position.set(14.6+Math.sin(i*1.3)*.1,.55+(i%2)*.06,z+Math.cos(i*1.3)*.1);casa.add(f);}});
 // número
 const N=tela(128,64);N.g.fillStyle='#2f4a62';N.g.fillRect(0,0,128,64);N.g.fillStyle='#fff';N.g.font='bold 40px sans-serif';N.g.textAlign='center';N.g.fillText('47',64,48);N.t.needsUpdate=true;
 const np=new THREE.Mesh(new THREE.PlaneGeometry(.3,.15),new THREE.MeshBasicMaterial({map:N.t}));np.rotation.y=-Math.PI/2;np.position.set(CASA_X-.01,2.35,-2.1);casa.add(np);}
// janela: moldura branca, peitoril, vidro aberto, dentro uma sala quente; cortina florida em duas bandas que correm nas argolas
{const b='#ffffff';caixa(.18,.07,1.52,b,[CASA_X-.02,2.62,-7],casa,.008);caixa(.36,.07,1.6,b,[CASA_X-.08,1.33,-7],casa,.008);caixa(.18,1.27,.07,b,[CASA_X-.02,1.975,-7.73],casa,.008);caixa(.18,1.27,.07,b,[CASA_X-.02,1.975,-6.27],casa,.008);
 caixa(.06,2.3,2.6,'#7a4e3e',[CASA_X+1.6,1.65,-7],casa,0); // parede do fundo da sala
 const q=new THREE.Mesh(new THREE.PlaneGeometry(.5,.36),new THREE.MeshBasicMaterial({color:'#c9a06a'}));q.rotation.y=-Math.PI/2;q.position.set(CASA_X+1.56,1.95,-7.3);casa.add(q);}
const salaLuz=new THREE.PointLight('#ffc98a',0,4,1.5);salaLuz.position.set(CASA_X+.9,2.1,-7);casa.add(salaLuz);
const tvLuz=new THREE.PointLight('#7fa8ff',0,4,1.5);tvLuz.position.set(CASA_X+1.2,1.4,-6.6);casa.add(tvLuz);
const cortT=tela(128,128);{const g=cortT.g;g.fillStyle='#f6e7d0';g.fillRect(0,0,128,128);for(let i=0;i<10;i++){const x=(i*37)%128,y=(i*53)%128;g.fillStyle=['#e86a8a','#f2b632','#9b6fd0'][i%3];for(let k=0;k<5;k++){const a=k*1.256;g.beginPath();g.arc(x+Math.cos(a)*6,y+Math.sin(a)*6,5,0,7);g.fill();}g.fillStyle='#fff3a0';g.beginPath();g.arc(x,y,3,0,7);g.fill();}cortT.t.wrapS=cortT.t.wrapT=THREE.RepeatWrapping;cortT.t.repeat.set(1.5,3);}
const cortinas=[-1,1].map(s=>{const g=new THREE.PlaneGeometry(.75,1.25,18,1);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*28)*.02);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshToonMaterial({map:cortT.t,gradientMap:gm,side:THREE.DoubleSide}));m.rotation.y=-Math.PI/2;m.position.set(CASA_X+.22,1.97,-7+s*.3);casa.add(m);m.userData.s=s;return m;});
caixa(.03,.03,1.6,'#c9a26a',[CASA_X+.22,2.58,-7],casa,0);
// ---------- casas vizinhas e fundo da rua ----------
[[CASA_X+3.5,-19,'#d9e0b8',3],[CASA_X+3.5,9,'#b8d4e0',3.4],[-3,12,'#e6d3a8',3]].forEach(([x,z,c,h])=>{caixa(7,h,10,c,[x,h/2,z],cena,.02);});
caixa(2,1.4,4,'#7d93a8',[11.8,.7,-30],cena,.02); // um carro lá longe
// =====================================================================================
// O CARRO DA DONA NEIDE: sedã bege velho, pneu dianteiro murcho (do lado da rua), folhas no capô, poeira.
// Grupo carro (no meio-fio, frente para +z) → carro.userData.caixa (carroceria que sobe nas molas) + rodas.
// =====================================================================================
const CARRO=V(12.25,0,-2.6);
const carro=new THREE.Group();carro.position.copy(CARRO);cena.add(carro);
const carroCx=new THREE.Group();carro.add(carroCx);
const pinT=tela(512,256);{const g=pinT.g;g.fillStyle='#d8c39a';g.fillRect(0,0,512,256);let sd=53;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(let i=0;i<4000;i++){g.fillStyle=`rgba(${190+rnd()*40|0},${170+rnd()*30|0},${130+rnd()*30|0},.5)`;g.fillRect(rnd()*512,rnd()*256,2+rnd()*3,2+rnd()*3);}
  g.fillStyle='rgba(150,130,100,.25)';for(let i=0;i<12;i++){g.beginPath();g.ellipse(rnd()*512,rnd()*256,40+rnd()*60,10+rnd()*20,0,0,7);g.fill();}pinT.t.wrapS=pinT.t.wrapT=THREE.RepeatWrapping;}
const pinM=new THREE.MeshToonMaterial({map:pinT.t,gradientMap:gm});
const vidroM=new THREE.MeshStandardMaterial({color:'#4c5a66',roughness:.15,metalness:.3});
const cromo=new THREE.MeshStandardMaterial({color:'#cfd3d8',metalness:.85,roughness:.28});
{const corpo=comOl(new THREE.Mesh(new RoundedBoxGeometry(1.72,.62,4.3,4,.1),pinM),.012);corpo.position.y=.6;carroCx.add(corpo);
 const cab=comOl(new THREE.Mesh(new RoundedBoxGeometry(1.5,.52,2.1,4,.12),pinM),.012);cab.position.set(0,1.15,-.2);carroCx.add(cab);
 // vidros: laterais, para-brisa, traseiro
 for(const s of [-1,1]){const v=new THREE.Mesh(new THREE.PlaneGeometry(1.75,.36),vidroM);v.rotation.y=s*Math.PI/2;v.position.set(s*.752,1.18,-.2);carroCx.add(v);
   caixa(.02,.4,.07,'#d8c39a',[s*.755,1.17,-.2],carroCx,.004);}
 const pb=new THREE.Mesh(new THREE.PlaneGeometry(1.32,.42),vidroM);pb.position.set(0,1.17,.862);pb.rotation.x=-.12;carroCx.add(pb);
 const tr=new THREE.Mesh(new THREE.PlaneGeometry(1.32,.4),vidroM);tr.position.set(0,1.17,-1.262);tr.rotation.y=Math.PI;carroCx.add(tr);
 // faróis, lanternas, grade, placa
 for(const s of [-1,1]){const f=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.04,16),new THREE.MeshStandardMaterial({color:'#f4f1e0',emissive:'#3a3520',roughness:.2}));f.rotation.x=Math.PI/2;f.position.set(s*.6,.68,2.16);carroCx.add(f);
   const lt=caixa(.32,.13,.04,'#a8231e',[s*.6,.7,-2.16],carroCx,.004);}
 caixa(.7,.16,.03,'#3a3c40',[0,.66,2.16],carroCx,.004);
 const P=tela(256,80);P.g.fillStyle='#e8e6de';P.g.fillRect(0,0,256,80);P.g.fillStyle='#1f2f6a';P.g.fillRect(0,0,256,16);P.g.fillStyle='#222';P.g.font='bold 50px monospace';P.g.textAlign='center';P.g.fillText('BRA 1987',128,66);P.t.needsUpdate=true;
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(.4,.125),new THREE.MeshBasicMaterial({map:P.t}));pl.position.set(0,.5,-2.18);pl.rotation.y=Math.PI;carroCx.add(pl);
 // maçanetas e friso
 for(const s of [-1,1]){caixa(.02,.03,4.0,'#cfd3d8',[s*.865,.66,0],carroCx,0);for(const z of [.4,-.7])caixa(.03,.03,.14,'#cfd3d8',[s*.87,.8,z],carroCx,.003);}
 // para-choques cromados (o da frente entorta na queda)
 const pcF=new THREE.Group();pcF.position.set(0,.4,2.2);carroCx.add(pcF);comOl(new THREE.Mesh(new RoundedBoxGeometry(1.8,.13,.12,2,.04),cromo),.006);pcF.add(new THREE.Mesh(new RoundedBoxGeometry(1.8,.13,.12,2,.04),cromo));pcF.children[0].add(new THREE.Mesh(pcF.children[0].geometry,contorno(.006)));
 const pcT=new THREE.Mesh(new RoundedBoxGeometry(1.8,.13,.12,2,.04),cromo);pcT.position.set(0,.4,-2.2);pcT.add(new THREE.Mesh(pcT.geometry,contorno(.006)));carroCx.add(pcT);
 carro.userData.pcF=pcF;
 // pisca-alerta (4 cantos, laranja)
 carro.userData.pisca=[[.8,.64,2.15],[-.8,.64,2.15],[.8,.64,-2.15],[-.8,.64,-2.15]].map(p=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.05),new THREE.MeshBasicMaterial({color:'#7a4a10'}));m.position.set(...p);carroCx.add(m);
   const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:brilhoT,color:'#ffa030',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));gl.scale.setScalar(.7);gl.position.set(...p);carroCx.add(gl);return [m,gl];});
 // antena
 const an=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.7,6),cromo);an.position.set(.7,1.2,1.6);an.rotation.x=-.25;carroCx.add(an);}
// folhas secas no capô e no teto (escorregam quando a carroceria sobe)
const folhas=[...Array(16)].map((_,i)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.06,8),toon(['#b8742c','#9a5a22','#c99a3a','#7a5a2a'][i%4],{side:THREE.DoubleSide}));m.scale.set(1,.55,1);
  const p=i<10?V(-.6+((i*.37)%1)*1.2,.915,1.0+((i*.61)%1)*.95):V(-.55+((i*.53)%1)*1.1,1.415,-.9+((i*.29)%1)*1.4);m.rotation.set(-Math.PI/2,0,i*1.3);carroCx.add(m);m.userData.p0=p;m.position.copy(p);return m;});
// rodas: [x, z]; a dianteira do lado da rua (x −) está murcha
const rodas=[[-.8,1.35],[.8,1.35],[-.8,-1.35],[.8,-1.35]].map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,.3,z);carro.add(g);
  const pn=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.21,24),toon('#26262a')),.008);pn.rotation.z=Math.PI/2;g.add(pn);
  const cal=new THREE.Group();cal.position.x=Math.sign(x)*.108;g.add(cal);
  const cm=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.2,.21,.025,24),cromo),.004);cm.rotation.z=Math.PI/2;cal.add(cm);
  const cc=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.03,12),toon('#8a8e94'));cc.rotation.z=Math.PI/2;cc.position.x=Math.sign(x)*.012;cal.add(cc);
  for(let k=0;k<6;k++){const raio=new THREE.Mesh(new THREE.BoxGeometry(.03,.012,.15),toon('#9aa0a6'));raio.rotation.x=k*Math.PI/3;raio.position.x=Math.sign(x)*.01;cal.add(raio);}
  g.userData={pn,cal,murcho:i===0};return g;});
// calota solta (cópia, para rolar na rua depois da queda)
const calSolta=new THREE.Group();{const cm=comOl(new THREE.Mesh(new THREE.CylinderGeometry(.2,.21,.025,24),cromo),.004);calSolta.add(cm);const cc=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.03,12),toon('#8a8e94'));calSolta.add(cc);
  for(let k=0;k<6;k++){const raio=new THREE.Mesh(new THREE.BoxGeometry(.15,.03,.012),toon('#9aa0a6'));raio.rotation.y=k*Math.PI/3;calSolta.add(raio);}}
cena.add(calSolta);calSolta.visible=false;
// poeira da queda
const poeira=[...Array(26)].map((_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:fumT,color:'#d9c3a0',transparent:true,opacity:0,depthWrite:false}));cena.add(s);return s;});
