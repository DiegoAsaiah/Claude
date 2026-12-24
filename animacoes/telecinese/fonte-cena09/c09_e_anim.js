
// =====================================================================================
// ESTADOS POR QUADRO (tudo é função de t). k,b = batida atual e tempo dentro dela.
// =====================================================================================
const lugar=t=>(t>=B.b11&&t<B.b15)?'cor':'qua';
const PL=(g,x,y,z)=>W2(g,V(x,y,z));
// ---------- mão da Lara sobre a mão do Téo: UMA função para as duas mãos ----------
const MAO_T=()=>PL(qua,.36,.93,.02);           // dorso da mão direita do Téo, em cima do lençol
const segurando=t=>{const [k,b]=batida(t);if(k==='b6')return sm((b-.4)/.7);if(k==='b7')return 1;if(k==='b8')return 1-sm((b-.35)/.35);if(k==='b10')return sm((b-1.4)/.7);if(t>=B.b10)return 1;return 0;};
// ---------- posições ----------
const LARA_P=PL(qua,.92,.49-.47*ESC_L,.05);
const TEO_Q=PL(qua,0,.25,-.45);
function posTeo(t){const [k,b]=batida(t);
  if(lugar(t)==='qua')return {p:TEO_Q.clone(),ry:0,se:1,pa:0,ph:0};
  if(k==='b11'){const u=cl(b/3.2);return {p:PL(cor,L(.15,.3,u),0,L(-4.6,-.1,u)),ry:0,se:0,pa:1-sm((b-2.9)/.3),ph:b*8.2};}
  if(k==='b12'){return {p:PL(cor,.3,0,-.1),ry:angL(0,-Math.PI/2+.45,sm((b-1.0)/1.0)),se:0,pa:pulso(b,1.0,1.0)*.25,ph:b*6};}
  if(k==='b13'){const u=sm((b-8.5)/1.2);return {p:PL(cor,L(.3,.42,u),0,-.1),ry:-Math.PI/2+.45,se:0,pa:pulso(b,8.5,1.2)*.3,ph:b*6};}
  return {p:PL(cor,.42,0,-.1),ry:-Math.PI/2+.45,se:0,pa:0,ph:0};}
// Caio: sentado no chão encostado na parede (olha +x); no b13 o Téo puxa e ele levanta
const levanta=t=>{const [k,b]=batida(t);if(k==='b13')return sm((b-8.5)/1.3);return t>=B.b14?1:0;};
function posCaio(t){const u=levanta(t);return {p:PL(cor,L(-.9,-.62,u),L(-.6,0,u),-.1),ry:Math.PI/2-.45*u,se:1-u,ag:Math.sin(u*Math.PI)*.6};}
// ponto do aperto de mão (as duas mãos saem daqui): sobe junto com o Caio
const APERTO=t=>{const u=levanta(t);return PL(cor,L(-.12,-.1,u),L(.78,1.02,u),-.1);};
const VAR_P=PL(qua,-1.6,0,3.25);
// ---------- poder (cabelo) ----------
function poderTeo(t){const [k,b]=batida(t);
  if(k==='b6')return .55*sm((b-2.0)/.6)*(1-sm((b-5.0)/.7));
  if(k==='b7')return .38*pulso(b,3.0,1.6);
  return 0;}
// copo: sobe sozinho no b6 (nervoso), treme de novo, menor, no b7
function copoEm(t){const [k,b]=batida(t);const p=COPO_P.clone();let rx=0,rz=0;
  if(k==='b6'){const sobe=sm((b-2.3)/1.0)*(1-sm((b-4.9)/.8));const tre=sobe>0?1:0;p.y+=.25*sobe;p.x+=Math.sin(t*41)*.006*tre;p.z+=Math.sin(t*37)*.005*tre;rx=Math.sin(t*23)*.12*sobe;rz=Math.sin(t*19)*.1*sobe;
    if(b>4.9&&b<5.9){const d=sm((b-5.5)/.4);rz+=.22*pulso(b,5.5,.45);} }
  if(k==='b7'){const s=pulso(b,3.0,1.6);p.y+=.025*s;rz=Math.sin(t*35)*.06*s;}
  return {p,rx,rz};}
// ---------- olhares ----------
const add_=(a,b_)=>a.clone().add(b_);
const COPO_W=()=>copo.getWorldPosition(V());
function olharTeo(t){const [k,b]=batida(t);
  switch(k){
  case 'b1':return PL(qua,0,3,-.2);
  case 'b2':return b<2.6?PL(qua,.1,3,.4):faceL();
  case 'b3':case 'b4':case 'b9':return k==='b9'?faceV():faceL();
  case 'b5':return (b>2.2&&b<2.8)?PL(qua,.6,.9,.9):faceL();
  case 'b6':return b<1.4?MAO_T():(b<2.3?faceL():(b<6.0?COPO_W():faceL()));
  case 'b7':return b<2.2?COPO_W():(b<5.5?PK.maos.dir.getWorldPosition(V()):faceL());
  case 'b8':return b<1.3?faceL():faceV();
  case 'b10':return b<1.6?faceV():PL(qua,-1.6,1.5,3.1);
  case 'b11':return b<3.0?teo.localToWorld(V(0,1.2,3)):faceC();
  case 'b12':return faceC();
  case 'b13':return (b>6.4&&b<7.4)?APERTO(t):((b>2.0&&b<3.6)?add_(faceC(),V(.25,-1.1,.2)):((b>3.6&&b<4.4)?add_(teo.position,V(-.5,1.9,.8)):faceC()));
  case 'b14':return b<3.0?faceC():PL(cor,1.2,1.5,-2.0);
  case 'b15':return celT.getWorldPosition(V());
  }return faceL();}
// ---------- Téo ----------
function estadoTeo(t){const [k,b]=batida(t);const P=POSE0();P.olhar=olharTeo(t);
  const hd=mirar(teo,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.2);P.mCurve=.05;P.browUp=.2;P.eyeOpen=.85;
  const ps=posTeo(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;
  const pw=poderTeo(t);P.poder=pw;P.semPiscar=pw>.2;
  teo.updateMatrixWorld(true);const fr=(x,y,z)=>teo.localToWorld(V(x,y,z));
  if(lugar(t)==='qua'){P.armL=[[0,fr(-.17,.78,.2)]];P.armR=[[0,MAO_T().add(V(0,.02,-.06))]];P.modeR=P.modeL='relax';P.slouch=.1;}
  if(k==='b1'){P.eyeOpen=.7;P.semPiscar=true;}
  if(k==='b2'){P.eyeOpen=L(.6,.85,sm(b/2));P.browSad=.2;}
  if(k==='b3'){const s=sm((b-1.2)/.6);P.mCurve=L(.05,.35,s);P.browUp=L(.2,.45,s);}
  if(k==='b4'){const r=pulso(b,.4,2.0);P.mCurve=.6;P.mOpen=.05+.06*r*Math.abs(Math.sin(t*11))+fala(t,'t04',.14);P.shrug=.6*r*Math.abs(Math.sin(t*9));P.eyeOpen=L(.85,.6,r);P.browUp=.4;
    if(b>1.2&&b<1.6){P.browDet=.5;P.mCurve=.3;} } // careta curta: dói a costela no meio do riso
  if(k==='b5'){P.mCurve=.35;P.browUp=.4;if(b>2.2&&b<2.8){P.mCurve=.2;}}
  if(k==='b6'){const ru=sm((b-1.2)/.6);P.mCurve=L(.3,.15,ru);P.browUp=L(.3,.6,ru);P.eyeOpen=L(.85,1.0,ru);rubor(ru);
    if(b>4.3&&b<6.0){const s=sm((b-4.3)/.3);P.eyeOpen=L(1.0,1.25,s);P.browUp=L(.6,1,s);P.mOpen=.1*s;P.mCurve=L(.15,-.05,s);}
    if(b>=6.0){P.eyeOpen=.9;P.mCurve=.3;P.browUp=.5;}}
  else if(k==='b7')rubor(1-sm((b-4)/2));else rubor(0);
  if(k==='b7'){P.browDet=.3;P.mCurve=L(0,.25,sm((b-5)/.8));
    if(b>2.0&&b<5.6){const c=V(.25,.95,.35);P.armR=[[bt('b7',2.0),MAO_T().add(V(0,.02,-.06))],[bt('b7',2.6),fr(.16,.95,.4)],[bt('b7',5.0),fr(.16,.95,.4)],[bt('b7',5.6),MAO_T().add(V(0,.02,-.06))]];P.modeR=(b>3.0&&b<4.6&&Math.floor(b*2.5)%2)?'grip':'relax';}}
  if(k==='b8'){const s=sm((b-1.4)/.4);P.shrug=.6*s;P.eyeOpen=L(.85,1.05,s);P.browSad=.5*s;P.mCurve=-.15*s;}
  if(k==='b9'){const x=t-F.v05;const s=sm((x-3.8)/.6);P.shrug=L(.5,0,s);P.eyeOpen=L(1.0,1.15,s);P.browSad=L(.5,.2,s);P.browUp=L(.3,.8,s);P.mOpen=.05*s;P.mCurve=L(-.15,.05,s);}
  if(k==='b10'){P.nod=.18*pulso(b,.3,.8);P.mCurve=L(.05,.3,sm((b-1.5)/.6));P.breathe=.025*Math.sin(t*2);}
  if(lugar(t)==='cor'){P.armR=[[0,'rest']];P.armL=[[0,'rest']];P.eyeOpen=.85;P.mCurve=0;}
  if(k==='b11'&&b>3.0){const s=sm((b-3.0)/.3);P.eyeOpen=L(.85,1.05,s);P.browUp=L(.2,.6,s);P.mCurve=-.1;}
  if(k==='b12'){P.browSad=.3;P.browDet=.2;P.mCurve=-.15;}
  if(k==='b13'){const raiva=1-sm((b-2.0)/.6),cans=sm((b-2.0)/.6)*(1-sm((b-4.3)/.6)),lemb=sm((b-4.3)/.6);
    P.browDet=.6*raiva;P.nod=-.12*cans+.05*lemb;P.eyeOpen=.95*raiva+.75*cans+.9*lemb;P.roll=.06*cans;P.browSad=.4*cans+.15*lemb;P.browUp=.2+.3*lemb;P.mCurve=-.35*raiva-.2*cans+.3*lemb;P.browDet=.8*raiva;
    // estende a mão aberta (5.8) → segura (8.0) → puxa (8.5–9.8) → mãos juntas, sorriso pequeno
    const A=APERTO(t);if(b>5.6){P.armR=b<8.0?[[bt('b13',5.6),'rest'],[bt('b13',6.3),A.clone().add(V(.06,.06,0))]]:[[0,A.clone().add(V(.03,0,0))]];P.modeR=b<8.0?'relax':'grip';
      if(b>8.5&&b<9.8){P.slouch=.15*pulso(b,8.5,1.3);P.armL=[[0,fr(-.25,.6,-.1)]];}}
    if(b>9.6){const s=sm((b-9.6)/.6);P.mCurve=L(.15,.45,s);P.eyeOpen=L(.9,.8,s);P.browUp=.35;P.browSad=.1;}}
  if(k==='b14'){P.mCurve=.4;P.eyeOpen=.85;const A=APERTO(t);if(b<1.2){P.armR=[[bt('b14',0),A.clone().add(V(.03,0,0))],[bt('b14',1.2),'rest']];P.modeR='grip';}
    if(b>3.0){P.mCurve=.5;}}
  if(k==='b15'){P.mCurve=.15;P.browUp=.4;const C=celT.getWorldPosition(V());P.armL=[[bt('b15',.6),fr(-.17,.78,.2)],[bt('b15',1.6),C.clone().add(V(0,.06,0))],[bt('b15',2.3),C.clone().add(V(0,.035,0))]];P.modeL='aponta';P.faceX-=.05;}
  return P;}
// ---------- Lara ----------
function estadoLara(t){const [k,b]=batida(t);const P=POSE0();P.senta=1;P.cadeira=1;P.olhar=faceT();P.mCurve=.15;P.browUp=.2;P.eyeOpen=.9;P.breathe=.012*Math.sin(t*1.9);
  lara.updateMatrixWorld(true);const fr=(x,y,z)=>lara.localToWorld(V(x,y,z));
  P.armR=[[0,fr(.12,.66,.3)]];P.armL=[[0,fr(-.12,.66,.3)]];
  // dormindo (b1–b3 até acordar): cabeça caída para o lado, olhos fechados (é sono, não pálpebra baixa)
  const dorme=t<B.b3+1.0,acorda=k==='b3'?sm((b-1.0)/1.2):(t>=B.b3?1:0);
  if(t<B.b3+2.2){P.roll=L(.35,0,acorda);P.slouch=L(.5,.1,acorda);P.nod=L(-.4,0,acorda);P.eyeOpen=L(.1,.6,acorda);P.semPiscar=true;P.mCurve=.05;P.olhar=null;P.pupY=.3;}
  if(k==='b3'&&b>=2.2){P.eyeOpen=L(.6,.95,sm((b-2.2)/.5));P.mCurve=L(.05,.3,sm((b-2.4)/.6));P.browUp=.4;P.mOpen=fala(t,'l04',.22);}
  if(k==='b4'){P.mCurve=.45;P.eyeOpen=.85;P.browUp=.35;}
  if(k==='b5'){P.mOpen=fala(t,'l05',.26);P.browDet=.15;P.mCurve=L(.1,.4,sm((t-F.l05-3)/.8));P.slouch=-.05;}
  const s=segurando(t);
  if(s>0){const H=MAO_T().add(V(-.005,.035,0));P.armR=[[0,fr(.12,.66,.3).lerp(H,s)]];P.modeR='relax';P.slouch=.25*s;}
  if(k==='b6'){P.olhar=b<4.3?faceT():(b<5.1?COPO_W():faceT());if(b>5.1){const u=sm((b-5.1)/.5);P.browUp=L(.2,.8,u);P.mCurve=L(.2,.5,u);P.mOpen=.04*u;}}
  if(k==='b7'){P.olhar=b<2.2?COPO_W():faceT();P.mCurve=.4;}
  if(k==='b8'||k==='b9'||(k==='b10'&&b<1.6)){P.olhar=faceV();P.mCurve=.05;P.browUp=.35;}
  if(k==='b10'&&b>1.6){P.mCurve=.45;}
  if(lugar(t)==='cor'){P.senta=0;P.cadeira=0;P.olhar=faceT();P.armR=[[0,fr(.1,.5,.38)]];P.armL=[[0,fr(-.05,.95,.2)]];P.mCurve=.5;}
  return P;}
// ---------- Vargas ----------
function estadoVargas(t){const [k,b]=batida(t);const P=POSE0();P.quepe=0;P.mCurve=-.05;P.browDet=.25;P.eyeOpen=.8;P.browUp=.05;P.breathe=.008*Math.sin(t*1.8);P.olhar=faceT();
  vargas.updateMatrixWorld(true);const fr=(x,y,z)=>vargas.localToWorld(V(x,y,z));
  const tira=t-(B.b9+0.0);P.oculosEsc=tira<.45?1:0;
  if(k==='b8'){const bate=PL(qua,-2.04,1.42,3.02);P.armR=[[bt('b8',0),'rest'],[bt('b8',.25),bate.clone().add(V(-.04,0,.06))],...[0,1].flatMap(i=>[[bt('b8',.4+i*.3),bate],[bt('b8',.55+i*.3),bate.clone().add(V(0,0,.07))]]),[bt('b8',1.3),'rest']];P.modeR='grip';P.olhar=b<.8?PL(qua,0,1.2,-.4):faceT();}
  if(k==='b9'){const oc=cabV.localToWorld(V(-.1,.02,.3));P.armR=[[bt('b9',0),'rest'],[bt('b9',.3),oc],[bt('b9',.5),oc],[bt('b9',1.0),fr(-.08,.55,.32)],[F.v05+5.4,fr(-.08,.55,.32)],[F.v05+6.0,'bolso']];P.modeR='grip';
    P.mOpen=fala(t,'v05',.26);P.mCurve=L(-.05,.12,sm((t-F.v05-4.0)/.8));P.browDet=L(.25,.05,sm((t-F.v05-3)/1));}
  if(k==='b10'){P.mCurve=.15;P.nod=.15*pulso(b,.5,.8);P.browDet=0;}
  return P;}
// ---------- Caio ----------
function estadoCaio(t){const [k,b]=batida(t);const P=POSE0();const ps=posCaio(t);P.senta=ps.se;P.agacha=ps.ag;P.slouch=.35*ps.se;P.browSad=.8;P.browUp=.5;P.mCurve=-.2;P.eyeOpen=.85;
  caio.updateMatrixWorld(true);const fr=(x,y,z)=>caio.localToWorld(V(x,y,z));
  // cabeça baixa (olha o chão entre os pés), braços nos joelhos
  P.olhar=fr(0,.2,.8);P.nod=-.3;P.armR=[[0,fr(.13,.62,.42)]];P.armL=[[0,fr(-.13,.62,.42)]];
  if(k==='b11'&&b>3.4||k==='b12'||k==='b13'||k==='b14'){const s=k==='b11'?sm((b-3.4)/.8):1;P.nod=L(-.3,0,s);P.olhar=s>.5?faceT():P.olhar;}
  if(k==='b12'){P.mOpen=fala(t,'c08',.24);const x=t-F.c08;if(x>2.6&&x<4.6){P.olhar=fr(0,.3,.9);P.nod=-.15;}}
  if(k==='b13'){P.browSad=.7;const A=APERTO(t);
    if(b>6.4&&b<7.4){P.olhar=A;P.browUp=.7;}
    if(b>=7.4){P.olhar=faceT();}
    if(b>7.6){P.armR=b<8.0?[[bt('b13',7.6),fr(.13,.62,.42)],[bt('b13',8.0),A.clone().add(V(-.03,0,0))]]:[[0,A.clone().add(V(-.03,0,0))]];P.modeR='grip';}
    if(b>8.5&&b<9.8)P.armL=[[0,fr(-.25,.2,.2)]];
    if(b>9.6){const s=sm((b-9.6)/.6);P.mCurve=L(-.2,.3,s);P.browSad=L(.7,.4,s);}}
  if(k==='b14'){P.mCurve=.35;P.browSad=.35;const A=APERTO(t);P.armL=[[0,'rest']];
    if(b<1.2){P.armR=[[bt('b14',0),A.clone().add(V(-.03,0,0))],[bt('b14',1.2),'rest']];P.modeR='grip';}
    else if(b<3.0){const om=teo.localToWorld(V(-.2,1.15,0));P.armR=[[bt('b14',1.5),'rest'],[bt('b14',2.0),om],[bt('b14',2.6),om],[bt('b14',3.0),'rest']];P.modeR='relax';}
    else P.armR=[[0,'rest']];}
  return P;}
