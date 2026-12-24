
// =====================================================================================
// ESTADOS POR QUADRO (tudo é função de t). k,b = batida atual e tempo dentro dela.
// =====================================================================================
const lugar=t=>{const [k,b]=batida(t);if(t<B.b8)return 'lab';if(t<B.b17)return 'cor';if((k==='b18'&&b<DB('b18')-1.4)||(k==='b20'&&b<1.8))return 'cai';return 'alo';};
const PL=(g,x,y,z)=>W2(g,V(x,y,z));
// ---------- posições ----------
function posTeo(t){const [k,b]=batida(t);let p,ry,se=0,pa=0,ph=0;
  if(t<B.b8){p=PL(lab,0,.25,-.45);ry=0;se=1;}
  else if(k==='b8'){const u=cl(b/3.2);p=PL(cor,L(-.35,.25,u),0,L(-3.3,-.15,u));ry=0;pa=1-sm((b-2.9)/.3);ph=b*8.5;}
  else if(k==='b9'||k==='b10'){p=PL(cor,.72,0,-.12);ry=.5;if(k==='b10')p.x-=.12*sm(b/.6);}
  else if(k==='b11'){p=PL(cor,.6,0,-.05);ry=angL(0,Math.PI/2,sm(b/.8));}
  else if(t<B.b17){p=PL(cor,.85,0,0);ry=Math.PI/2;if(k==='b12'){const u=sm(b/1.2);p=PL(cor,L(.6,.85,u),0,L(-.05,0,u));pa=pulso(b,0,1.2)*.6;ph=b*8;}}
  else if(t<B.b21||(k==='b21'&&b<3.8)){p=PL(alo,-.95,0,-1.3);ry=Math.PI/2;se=1;}
  else if(k==='b21'){const u=sm((b-3.8)/1.2);p=PL(alo,L(-.95,.3,u),0,L(-1.3,-.45,u));ry=Math.PI/2;se=1-u;}
  else if(k==='b22'){p=PL(alo,.3,0,-.45);ry=Math.PI/2;}
  else if(k==='b23'&&b<1.6){const u=sm(b/1.6);p=PL(alo,L(.3,-.1,u),L(0,-.55,sm((b-.6)/1.0)),L(-.45,-.55,u));ry=angL(Math.PI/2,0,u);se=sm((b-.6)/1.0);}
  else{p=PL(alo,-.1,-.55,-.55);ry=0;se=1;}
  return {p,ry,se,pa,ph};}
const angL=(a,b,u)=>{let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*u;};
const HEL0=PL(lab,.95,0,.0);
const CAD0=PL(lab,1.5,0,1.1),CAD1=PL(lab,.15,0,1.25);
// pegar a cadeira (b6): olha 1.1 → anda até ela 1.4–2.4 → alcança 1.9–2.5 → segura → puxa junto 2.7–3.8 → senta 3.9–4.7
const HPS=PL(lab,1.2,0,.8),HPD=V(0,0,0).add(CAD1).sub(CAD0),HSE=PL(lab,.15,-.12,1.25);
function cadW(t){const [k,b]=batida(t);if(t>=B.b7)return CAD1.clone();if(k!=='b6')return CAD0.clone();return CAD0.clone().lerp(CAD1,sm((b-2.7)/1.1));}
const CADPEGA=t=>cadW(t).add(V(-.17,1.12,.17));
function posHelena(t){const [k,b]=batida(t);if(k==='b6'){
    const yC=p=>RY(p,cadW(t));
    if(b<2.7){const u=sm((b-1.4)/1.0),p=HEL0.clone().lerp(HPS,u);const y0=RY(HEL0,PL(lab,0,0,-.45))+.35;return {p,ry:angL(y0,yC(p),sm((b-1.1)/.6)),se:0,pa:pulso(b,1.4,1.0)*.5,ph:b*8};}
    if(b<3.9){const u=sm((b-2.7)/1.1),p=HPS.clone().add(HPD.clone().multiplyScalar(u));return {p,ry:yC(p),se:0,pa:pulso(b,2.7,1.1)*.4,ph:b*8};}
    const S2=HPS.clone().add(HPD),u=sm((b-3.9)/.8);return {p:S2.lerp(HSE,u),ry:angL(RY(HPS.clone().add(HPD),CAD1),Math.PI,sm((b-3.8)/.6)),se:sm((b-4.0)/.8),pa:0,ph:0};}
  if(t>=B.b7)return {p:HSE.clone(),ry:Math.PI,se:1};return {p:HEL0.clone(),ry:RY(HEL0,PL(lab,0,0,-.45))+.35,se:0};}
const VAR0=PL(cor,3.3,0,-.6);
function posVargas(t){const [k,b]=batida(t);let p=VAR0.clone(),ry=0,pa=0,ph=0;
  if(k==='b9'||k==='b10'){const s=Math.sin(t*.55);p=PL(cor,3.0+s*.6,0,-.1);ry=s>0?Math.PI/2*.3:-Math.PI/2*.3;pa=.6;ph=t*7;}
  else if(k==='b11'){p=PL(cor,3.2,0,-.3);ry=angL(Math.PI,-Math.PI/2,sm((b-2.6)/.6));}
  else ry=-Math.PI/2;
  return {p,ry,pa,ph};}
const SOLD_P=PL(alo,2.12,0,0);
// ---------- poder (cabelo) ----------
function poderTeo(t){const [k,b]=batida(t);
  if(k==='b11')return .55*sm((b-.3)/.6);
  if(k==='b12')return .55*(1-sm((b-.6)/.7));
  if(k==='b15')return .9*sm((b-.1)/.7);
  if(k==='b16')return .9*(1-sm((b-.5)/.8));
  if(k==='b22'){const g=F.g37-B.b22;return .75*sm((b-.6)/2.2)*(1-sm((b-(g+11.4))/.7));}
  return 0;}
// ---------- olhares ----------
const DOOR=()=>PL(cor,1.2,1.45,0),VIS=()=>PL(alo,1.78,1.6,0),FECH=()=>PL(alo,1.72,1.05,.15),JAN=()=>PL(cor,5.18,1.6,-.3),JANA=()=>PL(alo,-.5,2.25,1.8),REL=()=>relogio.getWorldPosition(V());
function olharTeo(t){const [k,b]=batida(t);
  switch(k){
  case 'b1':return MON_C();
  case 'b2':return b<1.8?faceT().add(V(.12,.32,.25)):faceH();
  case 'b3':return b<1.0?faceH():MON_C();
  case 'b5':return b<.5?MON_C():PK.maos.esq.getWorldPosition(V());
  case 'b6':case 'b19':return faceH();
  case 'b7':return teo.localToWorld(V(0,.7,.55));
  case 'b8':return b<3.2?teo.localToWorld(V(0,1.2,3)):DOOR();
  case 'b9':return DOOR();
  case 'b10':return b<1.5?DOOR():PL(cor,1.2,1.5,.2);
  case 'b11':return b<1.0?PL(cor,1.2,1.0,.4):(b<2.6?DOOR():faceV());
  case 'b12':return tab.getWorldPosition(V());
  case 'b13':return (b<3||t>F.v03+6.2&&b<DB('b13')-1.4)?tab.getWorldPosition(V()):faceV();
  case 'b14':return faceV();
  case 'b15':return b<4.6?faceV():JAN();
  case 'b16':return b<1.2?JAN():faceV();
  case 'b17':case 'b20':return celT.getWorldPosition(V());
  case 'b18':return PL(alo,1.8,1.3,-1.1);
  case 'b21':return b<1.6?celT.getWorldPosition(V()):(b<4.0?VIS():FECH());
  case 'b22':return (b>7.6&&b<9.4)?PK.maos.dir.getWorldPosition(V()):FECH();
  case 'b23':return b<3.2?JANA():REL();
  case 'b24':return teo.localToWorld(V(.05,.35,1.6));
  }return faceH();}
// ---------- Téo ----------
function estadoTeo(t){const [k,b]=batida(t);const P=POSE0();P.olhar=olharTeo(t);
  const hd=mirar(teo,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.2);P.mCurve=0;P.browUp=.2;P.eyeOpen=.85;
  const ps=posTeo(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;
  const pw=poderTeo(t);P.poder=pw;P.semPiscar=pw>.3||k==='b11'||k==='b14'||k==='b15'||k==='b22';
  teo.updateMatrixWorld(true);const fr=(x,y,z)=>teo.localToWorld(V(x,y,z));
  const colo=[[0,fr(.11,.8,.17)]],coloL=[[0,fr(-.11,.8,.17)]]; // mãos apoiadas nos joelhos (antes atravessavam a canela)
  if(t<B.b8){P.armR=colo;P.armL=coloL;P.modeR=P.modeL='relax';P.eyeOpen=.62;P.browSad=.25;P.slouch=.25;}
  if(k==='b3'){const s=sm((b-6.2)/.4)*(1-sm((b-7.8)/.5));P.browUp=L(.2,1,s);P.eyeOpen=L(.62,.95,s);}
  if(k==='b5'){P.eyeOpen=.8;P.browSad=.5;P.mCurve=-.15;P.armL=[[bt('b5',.2),fr(-.1,.62,.32)],[bt('b5',.6),cabK.localToWorld(V(.02,-.06,.3))],[bt('b5',1.1),cabK.localToWorld(V(.02,-.06,.3))],[bt('b5',1.4),cabK.localToWorld(V(-.04,-.2,.42))]];P.modeL='aponta';
    P.nod=-.08*pulso(b,1.3,1.0);P.mOpen=.03;}
  if(k==='b6'){P.eyeOpen=.8;P.browSad=.3;P.mCurve=-.05;}
  if(k==='b7'){P.slouch=.4;P.eyeOpen=.7;P.browSad=.45;const s=pulso(b,2.0,2.4);P.mCurve=L(-.05,.28,s);P.roll=.05*s;}
  if(t>=B.b8&&t<B.b17){P.armL=[[0,fr(-.18,.72,.25)]];P.modeL='grip';P.armR=[[0,'rest']];P.eyeOpen=.9;P.browUp=.25;}
  if(k==='b8'&&b>3.2){P.eyeOpen=1.0;P.browUp=.5;}
  if(k==='b9'){P.slouch=.15;P.roll=-.12;P.eyeOpen=.95;const s=sm((t-F.v02-2.4)/.3);P.eyeOpen=L(.95,1.2,s);P.browUp=L(.35,.9,s);}
  if(k==='b10'){P.eyeOpen=L(1.1,.8,sm((b-.9)/.4));P.browSad=L(.4,0,sm((b-.9)/.4));P.browDet=L(0,.7,sm((b-.9)/.4));P.mOpen=fala(t,'t02',.15);P.mCurve=-.1;}
  if(k==='b11'){P.browDet=.6;P.eyeOpen=.95;P.armR=[[0,fr(.26,.62,.08)]];P.modeR='palma';P.bodyX=Math.sin(t*38)*2*pw;}
  if(k==='b12'||k==='b13'){P.eyeOpen=1.05;P.browUp=.55;P.browSad=.4;P.mCurve=-.1;}
  if(k==='b14'){const s=sm((b-.3)/1.0);P.eyeOpen=L(1.1,.9,s);P.browSad=L(.5,.95,s);P.browUp=.5;P.mCurve=L(-.1,-.4,s);P.mOpen=.04+.015*Math.sin(t*30)*s;P.nod=-.05*s;}
  if(k==='b15'){P.browDet=.9;P.eyeOpen=.92;P.mCurve=-.35;P.bodyX=Math.sin(t*40)*3*pw;if(b>4.6){const s=sm((b-4.6)/.3);P.eyeOpen=L(.92,1.25,s);P.browUp=L(.2,.9,s);P.browDet=L(.9,.2,s);P.mOpen=.1*s;}}
  if(k==='b16'){const s=sm((b-.4)/.6);P.armL=[[0,fr(-.2,.72,.2)]];P.eyeOpen=L(1.1,.8,s);P.browSad=.8;P.browDet=.2;P.mCurve=-.3;P.breathe=.035*Math.sin(t*2.6);P.nod=-.06*s;}
  if(t>=B.b17&&k!=='b22'&&!(k==='b23'||k==='b24'||k==='b25')){P.eyeOpen=.85;P.browSad=.5;P.mCurve=-.2;}
  if(k==='b17'){P.browDet=.6;P.mCurve=-.3;}
  if(k==='b18'){P.eyeOpen=.75;P.browSad=.7;}
  if(k==='b19'){P.eyeOpen=.85;P.browSad=.75;P.browDet=.3;P.mOpen=fala(t,'t03',.22);P.mCurve=-.25;}
  if(k==='b20'){P.eyeOpen=.75;P.browSad=.6;}
  if(k==='b21'){if(b>1.6){const s=sm((b-1.6)/.3);P.eyeOpen=L(.8,1.25,s);P.browUp=L(.2,.95,s);P.mOpen=.12*s;P.browSad=.3;}if(b>3.4){P.eyeOpen=1.05;P.browUp=.5;P.browDet=.4;P.mOpen=0;}}
  if(k==='b22'){const g=F.g37-B.b22;const raiva=1-sm((b-5.5)/.6),duv=sm((b-5.5)/.6)*(1-sm((b-9.5)/.6)),dec=sm((b-9.5)/.6);
    P.browDet=.9*raiva+.1*dec;P.browSad=.6*duv+.3*dec;P.browUp=.2+.4*duv;P.eyeOpen=.92*raiva+1.0*duv+.85*dec;P.mCurve=-.35*raiva-.1*duv-.15*dec;P.bodyX=Math.sin(t*40)*3*pw;
    const mao=PL(alo,1.0,1.25,-.1);
    if(b<g+11.4)P.armR=[[bt('b22',.4),'rest'],[bt('b22',1.2),mao]];else P.armR=[[bt('b22',g+11.4),mao],[bt('b22',g+12.0),'rest'],[bt('b22',g+12.4),cabK.localToWorld(V(.0,-.1,.32))],[bt('b22',g+13.1),'rest']];
    P.modeR=b<g+11.4?'empurra':'relax';if(b>7.6&&b<9.4)P.nod=.15;}
  if(k==='b23'){P.eyeOpen=.7;P.browSad=.4;P.mCurve=-.1;P.piscar=[bt('b23',2.4),bt('b23',4.4)];P.armR=P.armL=[[0,'rest']];if(b>1.6){P.armR=[[0,fr(.15,.38,.4)]];P.armL=[[0,fr(-.15,.38,.4)]];}}
  if(k==='b24'){P.eyeOpen=.58;P.browSad=.45;P.mCurve=-.08;P.armR=[[0,fr(.15,.38,.4)]];P.armL=[[0,fr(-.15,.38,.4)]];P.piscar=[bt('b24',1.9)];}
  if(fala(t,'t02')||fala(t,'t03'))P.mOpen=Math.max(P.mOpen,fala(t,'t02',.15)+fala(t,'t03',.22));
  return P;}
// ---------- Helena ----------
function estadoHelena(t){const [k,b]=batida(t);const P=POSE0();P.olhar=faceT();P.mCurve=.05;P.browUp=.15;P.breathe=.01*Math.sin(t*2);P.eyeOpen=.9;
  const ps=posHelena(t);P.senta=ps.se;P.passoAmp=ps.pa||0;P.passo=ps.ph||0;
  helena.updateMatrixWorld(true);const fr=(x,y,z)=>helena.localToWorld(V(x,y,z));
  const REST=fr(.27,.6,.05),RESTL=fr(-.27,.6,.05);if(!P.senta){P.armR=[[0,REST]];P.armL=[[0,RESTL]];P.modeR=P.modeL='relax';} // mãos soltas fora do jaleco
  if(k==='b3'){P.olhar=(b<1.0||b>11.5)?faceT():MON_C();P.mOpen=fala(t,'h03',.3);P.browDet=.25;
    if(b>.8&&b<11.5){P.armR=[[bt('b3',.8),REST],[bt('b3',1.3),MON_C().add(V(-.25,-.05,.25))]];P.modeR='aponta';}}
  if(k==='b6'){P.mOpen=fala(t,'h04',.28);P.mCurve=-.05;P.browSad=.35;
    if(b<1.4){const OC=cabH.localToWorld(V(.05,.01,.28));P.armR=[[bt('b6',.2),REST],[bt('b6',.55),OC],[bt('b6',.7),OC],[bt('b6',1.2),fr(.12,1.0,.3)]];P.modeR='grip';}
    else{P.armR=[[0,fr(.12,1.0,.3)]];P.modeR='grip';const c=CADPEGA(t);P.armL=b<2.5?[[bt('b6',1.85),RESTL],[bt('b6',2.0),fr(-.25,.55,-.02)],[bt('b6',2.5),c]]:b<4.0?[[0,c]]:[[bt('b6',4.0),c],[bt('b6',4.6),fr(-.1,.55,.3)]];P.modeL='grip';
      if(b>1.05&&b<3.6)P.olhar=cadW(t).add(V(0,.9,0));}}
  if(t>=B.b7){P.armR=[[0,fr(.1,.6,.3)]];P.modeR='grip';P.armL=[[0,fr(-.1,.55,.3)]];P.browSad=.3;}
  return P;}
// ---------- Vargas ----------
function estadoVargas(t){const [k,b]=batida(t);const P=POSE0();P.oculosEsc=0;P.quepe=0;P.mCurve=-.1;P.browDet=.35;P.eyeOpen=.75;P.browUp=.05;P.breathe=.008*Math.sin(t*1.8);
  P.piscar=[];vargas.updateMatrixWorld(true);const fr=(x,y,z)=>vargas.localToWorld(V(x,y,z));P.olhar=faceT();
  const ps=posVargas(t);P.passoAmp=ps.pa;P.passo=ps.ph;
  const orelha=cabV.localToWorld(V(-.2,-.02,.02));
  if(k==='b9'||k==='b10'||(k==='b11'&&b<2.6)){P.olhar=fr(0,1.0,1.5);P.armL=[[0,orelha]];P.modeL='grip';P.mOpen=fala(t,'v02',.28);}
  if(k==='b11'&&b>=2.6){P.armL=[[bt('b11',2.6),orelha],[bt('b11',3.2),'bolso']];P.modeL='grip';}
  if(k==='b12'||(k==='b13'&&t<F.v03+6.2)){P.armL=[[0,fr(-.05,1.05,.38)]];P.modeL='grip';}
  if(k==='b13'){P.mOpen=fala(t,'v03',.26);P.browDet=.45;const x=t-F.v03-6.2;if(x>0){P.armL=[[bt('b13',0),fr(-.05,1.05,.38)],[F.v03+6.2,fr(-.05,1.05,.38)],[F.v03+6.9,PL(cor,3.15,.88,-1.32)],[F.v03+7.5,'rest']];P.modeL='grip';P.olhar=x<.8?PL(cor,3.2,.8,-1.3):faceT();}}
  if(k==='b15'){const c1=.3;P.olhar=(b>c1+.25&&b<c1+1.25)?JAN():faceT();P.mCurve=L(-.1,.18,sm((b-1.7)/.5));P.browDet=.2;}
  if(k==='b16')P.mCurve=.15;
  return P;}
function tabPose(t){const [k,b]=batida(t);vargas.updateMatrixWorld(true);
  if(k==='b13'&&t>F.v03+6.9){return null;}
  const C=PV.maos.esq.getWorldPosition(V());const n=faceT().sub(C).normalize();const up=vargas.localToWorld(V(1,0,0)).sub(vargas.position).normalize();const u=up.clone().addScaledVector(n,-up.dot(n)).normalize();
  const fd=vargas.localToWorld(V(0,-1,0)).sub(vargas.position).normalize();
  return {...poseMao(C,u,n,fd,V(0,-.075,.075)),C,u,n};}
// ---------- Caio ----------
const CAIO_P=PL(cai,.1,-.6,-1.05);
function estadoCaio(t){const [k,b]=batida(t);const P=POSE0();P.senta=1;P.slouch=.35;P.eyeOpen=.95;P.browSad=.8;P.browUp=.5;P.mCurve=-.25;
  caio.updateMatrixWorld(true);{caio.updateMatrixWorld(true);const hp=cabC.getWorldPosition(V());const fw=caio.localToWorld(V(0,0,1)).sub(caio.getWorldPosition(V())).setY(0).normalize();P.olhar=hp.clone().addScaledVector(fw,.9).add(V(0,-1.1,0));}P.nod=-.4;P.eyeOpen=.6;const hd=mirar(caio,P.olhar,.5);P.faceX=hd.fx;P.faceY=hd.fy;P.olhar=null;P.pupY=1;P.nod=-.3;
  P.armR=[[0,cabC.localToWorld(V(.22,-.04,.04))]];P.modeR='grip';P.armL=[[0,caio.localToWorld(V(-.15,.42,.38))]];
  if(k==='b18')P.mOpen=fala(t,'c06',.25);
  if(k==='b20'){P.mOpen=.12*pulso(b,.2,1.0);P.nod=-.3*sm((b-.9)/.6);}
  return P;}
// ---------- soldado ----------
function estadoSold(t){const [k,b]=batida(t);const P=POSE0();P.quepe=1;P.oculosEsc=0;P.eyeOpen=.7;P.browDet=.15;P.mCurve=-.05;P.olhar=faceT();P.armR=[[0,'rest']];
  if(b<1.0)P.olhar=sold.localToWorld(V(0,1.0,2));return P;}
// ---------- celulares ----------
function celPoseTeo(){teo.updateMatrixWorld(true);const f=faceT();const C=teo.localToWorld(V(.05,.92,.36));const up=teo.localToWorld(V(0,1,0)).sub(teo.position).normalize();
  const n=f.clone().sub(C).normalize();const u=up.clone().addScaledVector(n,-up.dot(n)).normalize();const lado=teo.localToWorld(V(-1,0,0)).sub(teo.position);const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();
  return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
// celular na orelha: tela virada para a bochecha, eixo comprido da orelha para a boca
function celOrelha(P,cab,mao){const C=cab.localToWorld(V(.24,-.07,.06));const n=cab.localToWorld(V(-1,0,0)).sub(cab.localToWorld(V())).normalize();
  const u=cab.localToWorld(V(0,1,-.5)).sub(cab.localToWorld(V())).normalize();u.addScaledVector(n,-u.dot(n)).normalize();const fd=cab.localToWorld(V(0,0,1)).sub(cab.localToWorld(V())).normalize();
  return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
function copoPose(){teo.updateMatrixWorld(true);const C=PK.maos.esq.getWorldPosition(V());const u=V(0,1,0);const n=teo.localToWorld(V(1,0,0)).sub(teo.position).normalize();const fd=teo.localToWorld(V(0,0,1)).sub(teo.position).normalize();
  return {...poseMao(C,u,n,fd,V(0,-.05,.05)),C,u,n};}
