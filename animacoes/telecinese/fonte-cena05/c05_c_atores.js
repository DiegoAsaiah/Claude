
// =====================================================================================
// PERSONAGENS E OBJETOS DE MÃO
// =====================================================================================
const ESC=1.25;
function mirar(obj,alvo,amt){obj.updateMatrixWorld(true);const l=obj.worldToLocal(alvo.clone());const base=V(0,1.63/obj.scale.y,0);l.sub(base);
  const yaw=Math.atan2(l.x,Math.max(.05,l.z)),pit=Math.atan2(-l.y,Math.hypot(l.x,l.z));return {fx:yaw/.9*amt,fy:pit/.55*amt};}
const tr=(t,a,f=1)=>V(ruido(t*f,1)*a,ruido(t*f,4)*a,ruido(t*f,7)*a*.5);
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
// ---------- Téo (sem mochila: passou em casa; o mesmo moletom) ----------
let ET=POSE0();
const PK=criaPersonagem3D(()=>ET,{estilo:'teo',camPos:()=>camK.position});const teo=PK.grupo;teo.scale.setScalar(ESC);cena.add(teo);
const cabK=acharCabeca(teo);
const PODER_C=new THREE.Color('#47c8ff'),PODER_F=new THREE.Color('#2a8fca');
const pontaTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=2;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,64,0);
  g.addColorStop(0,'#000');g.addColorStop(.45,'#000');g.addColorStop(.8,'#999');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,64,2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
let cabMats=null;
// cabelo do poder (o mesmo da parte 3): 0.35 = só as pontas azulando (fraco) · 0.55 = médio · 0.85 = forte · 1.0 = máximo, fios inteiros brilhando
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
poderCabelo(0);
const faceT=()=>{teo.updateMatrixWorld(true);return cabK.localToWorld(V(0,0,0));};
// suor, veia na têmpora, sangue do nariz, gelo
const suorM=new THREE.MeshStandardMaterial({color:'#dff2ff',roughness:.05,metalness:0,transparent:true,opacity:.85});
const suor=[[.11,.1,.13],[-.12,.06,.13],[.06,.15,.12]].map(p=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.011,10,8),suorM);m.scale.set(1,1.4,1);m.userData.p=V(...p);m.visible=false;cabK.add(m);return m;});
const veia=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.165,.11,.06),V(.175,.07,.075),V(.172,.04,.07),V(.178,.01,.08)]),16,.006,6),new THREE.MeshBasicMaterial({color:'#6a7fd0'}));veia.visible=false;cabK.add(veia);
// fio fino de sangue colado na pele, saindo da narina, com uma gotinha achatada na ponta (nada de bola)
const sangueM=new THREE.MeshBasicMaterial({color:'#8c0f18'});
const zPele=(x,y)=>Math.sqrt(.19*.19-x*x-y*y)+.0012;
const sangueGota=new THREE.Mesh(new THREE.SphereGeometry(.0042,10,8),sangueM);sangueGota.scale.set(1,1.5,.35);cabK.add(sangueGota);sangueGota.visible=false;
let sangueRisco=null;function risco(u){if(sangueRisco){cabK.remove(sangueRisco);sangueRisco.geometry.dispose();sangueRisco=null;}if(u<=0)return;
  const pts=[];for(let i=0;i<=6;i++){const y=L(-.046,L(-.047,-.074,u),i/6),x=.009+.002*i/6;pts.push(V(x,y,zPele(x,y)));}
  sangueRisco=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),10,.0026,6),sangueM);cabK.add(sangueRisco);}
const dedoSangue=new THREE.Mesh(new THREE.SphereGeometry(.009,8,6),sangueM);dedoSangue.scale.set(1,.6,1);dedoSangue.visible=false;cena.add(dedoSangue);
const gelo=new THREE.Group();{const sc=new THREE.Mesh(new THREE.SphereGeometry(.1,16,12),new THREE.MeshStandardMaterial({color:'#e8f4ff',transparent:true,opacity:.55,roughness:.15,metalness:0}));sc.scale.set(1,.7,.55);gelo.add(sc);
  for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,.04),new THREE.MeshStandardMaterial({color:'#f6fbff',transparent:true,opacity:.8,roughness:.1}));c.position.set(Math.sin(i*2.1)*.05,Math.cos(i*1.3)*.03,Math.sin(i)*.015);c.rotation.set(i,i*2,i*.5);gelo.add(c);}
  const no=new THREE.Mesh(new THREE.ConeGeometry(.025,.07,8),new THREE.MeshStandardMaterial({color:'#e8f4ff',transparent:true,opacity:.6}));no.position.set(.1,.02,0);no.rotation.z=-1.2;gelo.add(no);}
cena.add(gelo);gelo.visible=false;
function maoForma(m,forma){if(forma==='aponta'){const Y=V(0,1,0).applyQuaternion(m.quaternion),Z=V(0,-1,0);Z.addScaledVector(Y,-Z.dot(Y)).normalize();const X=V(0,0,0).crossVectors(Y,Z);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));}
  const ds=m.children.filter(c=>c.userData&&c.userData.segs&&c.position.y<-.05).sort((a,b)=>a.position.x-b.position.x),pol=m.children.find(c=>c.userData&&c.userData.segs&&c.position.y>=-.05);
  ds.forEach((d,i)=>{const c=forma==='plana'?-.05:(i===ds.length-1?.02:1.3);d.rotation.x=-c*.55;d.userData.segs.forEach((j,k)=>j.rotation.x=-c*(k?1.1:1.3));if(forma==='plana')d.rotation.z=(i-1.5)*.08;});
  if(pol){if(forma==='aponta'){pol.rotation.x=-.5;pol.userData.segs[0].rotation.x=-.9;}else{pol.rotation.x=.05;pol.userData.segs[0].rotation.x=0;}}}
// ponta do indicador (o dedo do lado do polegar que fica esticado em 'aponta')
function pontaDedo(m){const ds=m.children.filter(c=>c.userData&&c.userData.segs&&c.position.y<-.05).sort((a,b)=>a.position.x-b.position.x);const d=ds[ds.length-1];const s=d.userData.segs[d.userData.segs.length-1];s.updateWorldMatrix(true,false);return s.localToWorld(V(0,-.014,0));}
// ---------- Caio: celular prateado (o mesmo das partes 2 e 3) e o caderninho de anotações ----------
let EC=POSE0();
const PC=criaPersonagem3D(()=>EC,{estilo:'caio',camPos:()=>camK.position});const caio=PC.grupo;caio.scale.setScalar(ESC);cena.add(caio);
const cabC=acharCabeca(caio);
const faceC=()=>{caio.updateMatrixWorld(true);return cabC.localToWorld(V(0,0,0));};
function criaCelular(cor){const g=new THREE.Group();caixa(.072,.15,.009,cor,[0,0,0],g,.003);
  const T=tela(144,300);const tl=new THREE.Mesh(new THREE.PlaneGeometry(.064,.138),new THREE.MeshBasicMaterial({map:T.t}));tl.position.z=-.0051;tl.rotation.y=Math.PI;g.add(tl);
  const lente=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.004,14),new THREE.MeshStandardMaterial({color:'#111',metalness:.6,roughness:.2}));lente.rotation.x=Math.PI/2;lente.position.set(-.02,.058,.0055);g.add(lente);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.0045,10,8),new THREE.MeshBasicMaterial({color:'#ff2a2a'}));led.position.set(.0,.058,.006);led.visible=false;led.scale.setScalar(1.8);g.add(led);
  const flash=new THREE.Mesh(new THREE.CircleGeometry(.005,10),new THREE.MeshBasicMaterial({color:'#fffbe8'}));flash.position.set(-.004,.058,.0056);g.add(flash);
  g.userData={T,led,tl,flash};cena.add(g);return g;}
const cel=criaCelular('#e9edf2');
// suporte do celular para a pegada: +z do suporte = TELA (o criaCelular tem a tela em −z); escala compensa a mão do Caio (×1.25)
const celH=new THREE.Group();cena.remove(cel);celH.add(cel);cel.rotation.y=Math.PI;celH.scale.setScalar(1/ESC);cena.add(celH);
const CEL_H=[.036,.075,.0045],CEL_OFS=V(0,-.02,.0291);
function telaCel(modo,t){const g=cel.userData.T.g;g.fillStyle=modo==='lanterna'?'#1a1d24':'#223';g.fillRect(0,0,144,300);
  if(modo==='rec'){g.fillStyle='#4a5a6a';g.fillRect(8,40,128,200);g.fillStyle='#f3f1ec';g.beginPath();g.arc(72,135,40,0,7);g.fill();g.fillStyle='#121214';g.beginPath();g.arc(58,128,6,0,7);g.arc(86,128,6,0,7);g.fill();g.fillStyle='#2b2a31';g.fillRect(36,86,72,18);
    g.fillStyle=Math.floor(t*2)%2?'#ff3030':'#7a1010';g.beginPath();g.arc(72,268,15,0,7);g.fill();}
  else if(modo==='lanterna'){g.fillStyle='#e8eef6';g.beginPath();g.arc(72,150,30,0,7);g.fill();g.fillStyle='#1a1d24';g.fillRect(64,128,16,44);}
  else if(modo==='notif'){g.fillStyle='#2c3e58';g.fillRect(0,0,144,300);g.filter='blur(3px)';g.fillStyle='#f4f7fb';g.fillRect(10,70,124,70);g.fillStyle='#8a96a8';g.fillRect(20,84,60,10);g.fillRect(20,104,100,8);g.fillRect(20,118,84,8);g.filter='none';g.fillStyle='#5bd46a';g.beginPath();g.arc(118,89,7,0,7);g.fill();} // notificação ilegível de propósito
  else{g.fillStyle='#2c3e58';g.fillRect(0,0,144,300);for(let i=0;i<5;i++){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(14,30+i*50,116,30);}}
  cel.userData.T.t.needsUpdate=true;}
telaCel('rec',0);
// luz da lanterna do celular (batida 9): spot + disco aditivo na parede (pequeno e forte → grande e fraco)
const lant=new THREE.SpotLight('#fff6e0',0,9,.32,.35,1.3);cena.add(lant);cena.add(lant.target);
const discoM=new THREE.MeshBasicMaterial({map:brilhoT,color:'#fff4d8',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
const disco=new THREE.Mesh(new THREE.PlaneGeometry(1,1),discoM);disco.rotation.y=Math.PI/2;cena.add(disco);
const feixeM=new THREE.MeshBasicMaterial({color:'#fff2cc',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
const feixe=new THREE.Mesh(new THREE.ConeGeometry(1,1,20,1,true),feixeM);feixe.geometry.translate(0,-.5,0);feixe.geometry.rotateX(-Math.PI/2);cena.add(feixe);
// caderninho do Caio (capa laranja, espiral, folha quadriculada desenhada em canvas) + caneta
const cad=new THREE.Group();cena.add(cad);
const CADT=tela(512,720);
{caixa(.15,.008,.21,'#e07a2e',[0,-.005,0],cad,.003);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(.142,.2),new THREE.MeshBasicMaterial({map:CADT.t}));fl.rotation.x=-Math.PI/2;fl.position.y=.0005;cad.add(fl);
 for(let i=0;i<9;i++){const e=new THREE.Mesh(new THREE.TorusGeometry(.006,.0015,6,10),new THREE.MeshStandardMaterial({color:'#c0c4ca',metalness:.8,roughness:.3}));e.position.set(-.06+i*.015,.002,-.104);e.rotation.y=Math.PI/2;cad.add(e);}}
const caneta=new THREE.Group();{const c=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.0045,.13,10),toon('#2a5ad8'));caneta.add(c);const p=new THREE.Mesh(new THREE.ConeGeometry(.0045,.015,10),toon('#e8e8e8'));p.position.y=-.072;p.rotation.x=Math.PI;caneta.add(p);}cena.add(caneta);
// barra de 16× que "sai do papel" (insert da batida 8)
const barra16=new THREE.Mesh(new THREE.PlaneGeometry(.026,1),new THREE.MeshBasicMaterial({color:'#2a5ad8',side:THREE.DoubleSide}));barra16.geometry.translate(0,.5,0);cena.add(barra16);barra16.visible=false;
// folha do caderno: anotações dos testes (prog = 0..3 linhas) e barras (b = [1×, 4×, 16×] de 0..1, só as duas primeiras cabem)
function desenhaCaderno(prog,bar){const g=CADT.g;g.fillStyle='#fbf8ee';g.fillRect(0,0,512,720);g.strokeStyle='rgba(120,160,210,.35)';g.lineWidth=2;
  for(let y=40;y<720;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke();}g.strokeStyle='rgba(220,90,90,.5)';g.beginPath();g.moveTo(60,0);g.lineTo(60,720);g.stroke();
  g.fillStyle='#1f3a8a';g.font='bold 40px "Comic Sans MS","Segoe Print",cursive';g.fillText('TESTE LATAS',90,70);
  const lin=[['5 m','✓','#1a8a3a'],['10 m','~','#c07a10'],['20 m','✗','#c0201c']];
  lin.forEach(([a,b,c],i)=>{const u=cl(prog-i);if(u<=0)return;g.save();g.beginPath();g.rect(0,0,90+380*u,720);g.clip();g.fillStyle='#1f3a8a';g.font='bold 54px "Comic Sans MS","Segoe Print",cursive';g.fillText(a,90,170+i*80);
    g.fillStyle=c;g.font='bold 64px "Comic Sans MS","Segoe Print",cursive';g.fillText(b,300,172+i*80);g.restore();});
  if(bar){const base=650,bx=[130,250,370],h=[14,54,215];bar.slice(0,3).forEach((u,i)=>{if(u<=0)return;g.fillStyle='#2a5ad8';const hh=h[i]*u;g.fillRect(bx[i],base-Math.min(hh,base-10),70,Math.min(hh,base-10));
      g.fillStyle='#1f3a8a';g.font='bold 34px "Comic Sans MS",cursive';g.fillText(['1×','4×','16×'][i],bx[i]+(i==2?0:10),base-Math.min(hh,base-10)-12);});
    g.fillStyle='#1f3a8a';g.font='bold 30px "Comic Sans MS",cursive';['5 m','10 m','20 m'].forEach((s,i)=>g.fillText(s,bx[i]+4,base+40));g.fillRect(110,base,360,4);
    if(bar[3]>0){g.strokeStyle='#c0201c';g.lineWidth=6;g.beginPath();g.ellipse(398,base-215-24,52,34,-.15,-Math.PI/2,-Math.PI/2+Math.PI*2*bar[3]);g.stroke();}}
  CADT.t.needsUpdate=true;}
desenhaCaderno(0,null);
// ---------- Dona Neide (opção 1, escolhida pelo Asaiah) ----------
let EN=POSE0();
const NEIDE_ESTILO='neide';
const PN=criaPersonagem3D(()=>EN,{estilo:NEIDE_ESTILO,camPos:()=>camK.position});const neide=PN.grupo;cena.add(neide);
neide.position.set(CASA_X+.42,.2,-7.0);neide.rotation.y=-Math.PI/2;neide.visible=false;
const cabN=acharCabeca(neide);
// celular antigo da Dona Neide (o da folha de visual): tijolinho com antena, tela verde, teclado
const celN=new THREE.Group();{caixa(.055,.13,.025,'#3c4149',[0,0,0],celN,.003);const ant=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.045,8),toon('#2a2d33'));ant.position.set(.018,.085,0);celN.add(ant);
  const t=new THREE.Mesh(new THREE.PlaneGeometry(.038,.03),new THREE.MeshBasicMaterial({color:'#c4f0a8'}));t.position.set(0,.032,.0131);celN.add(t);const aro=new THREE.PointLight('#d8f5c8',.04,.12,2);aro.position.set(0,.03,.04);celN.add(aro);
  for(let y=0;y<4;y++)for(let x=0;x<3;x++){const k=new THREE.Mesh(new THREE.BoxGeometry(.011,.007,.004),toon('#d9dde2'));k.position.set((x-1)*.015,-.008-y*.012,.013);celN.add(k);}}
cena.add(celN);celN.visible=false;const CELN_H=[.0275,.065,.0125];
