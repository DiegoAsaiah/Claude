
// =====================================================================================
// ESTADOS POR QUADRO. Tudo é função de t (tempo da página). k,b = batida atual e tempo dentro dela.
// =====================================================================================
const bt=(k,x=0)=>B[k]+x;
const luzTela=new THREE.PointLight('#5a8cff',0,.32,2.5);cena.add(luzTela); // a tela acesa ilumina o rosto
const gy=x=>(x>4.6&&x<6.4)||(x>13.2&&x<15)?.14:0; // altura do chão (calçadas)
const angL=(a,b,u)=>{let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*u;};
const pulso=(b,a,d)=>Math.sin(cl((b-a)/d)*Math.PI); // sobe e desce entre a e a+d
const caroC=()=>carro.position.clone().add(V(0,.9+carroCx.position.y,0));
const SENTA_TIRE=.55,Y_TIRE=-.31,Y_CHAO=-.47*ESC;
// ---------- olhares ----------
const lipT=()=>cabK.localToWorld(V(0,-.55,.55)); // os olhos descem para o próprio lábio
const olharTeo=trilhaOlhar([[0,()=>faceC()],
  [bt('b2b',.35),LATA10],[bt('b2b',3.55),LATA20.clone().add(V(0,.1,0))],
  [bt('b3'),LATA5.clone().add(V(0,.1,0))],[bt('b3',1.5),()=>lataV.position],[bt('b3',3.3),()=>faceC()],
  [bt('b4'),LATA10.clone().add(V(0,.1,0))],[bt('b4',3.6),()=>faceC()],
  [bt('b5'),LATA20.clone().add(V(0,.1,0))],[bt('b5',2.95),()=>teo.localToWorld(V(0,.2,1.2))],[bt('b5',3.9),()=>faceC()],
  [bt('b6'),LATA20],[bt('b6',1.6),()=>cad.position],[bt('b7'),LATA20],
  [bt('b8'),()=>camK.position],
  [bt('b9'),()=>disco.position],
  [bt('b10'),()=>faceC()],[bt('b10',4.45),()=>caroC()],[bt('b10',5.6),()=>faceC()],
  [bt('b11'),()=>caroC()],
  [bt('b14',.3),()=>lipT()],[bt('b14',2.6),()=>pontaDedo(PK.maos.dir)],[bt('b14',4.25),()=>caroC()],[bt('b14',4.7),()=>faceC()],
  [bt('b15'),()=>calSolta.position]]);
const olharCaio=trilhaOlhar([[0,V(0,1.0,-21)],[bt('b2a'),()=>LATA20],[bt('b2a',1.0),V(1,1.4,4)],[bt('b2a',2.0),()=>faceT()],
  [bt('b2b',.25),LATA10],[bt('b2b',3.4),()=>faceT()],
  [bt('b3'),LATA5],[bt('b3',1.5),()=>lataV.position],[bt('b3',2.5),()=>faceT()],
  [bt('b4'),LATA10],[bt('b4',2.7),()=>faceT()],
  [bt('b5'),LATA20],[bt('b5',2.95),()=>faceT()],
  [bt('b6'),()=>cad.position],[bt('b9'),()=>disco.position],
  [bt('b10'),()=>faceT()],[bt('b10',.5),()=>caroC()],[bt('b10',5.7),()=>faceT()],
  [bt('b11'),()=>faceT()],
  [bt('b12',2.5),()=>caroC()],[bt('b12',5.0),()=>caroC()],
  [bt('b13',2.2),()=>faceT()],[bt('b14',1.5),()=>caroC()],[bt('b14',2.7),()=>faceT()],
  [bt('b15'),()=>calSolta.position],
  [bt('b17'),()=>celH.position],[bt('b19',1.4),()=>faceT()]]);
// ---------- posição ----------
function posTeo(t){const [k,b]=batida(t);let p=TEO0.clone(),ry=Math.PI,pa=0,ph=0,se=0,dy=0;
  if(k==='b5'&&b>3.1){const u=sm((b-3.1)/.7);p.x+=.14*u+.05*Math.sin(b*5)*(1-sm((b-4.4)/.5));p.z+=.06*Math.sin(b*3.3)*u;ry=Math.PI+.12*Math.sin(b*4)*(1-sm((b-4.5)/.6));}
  if(t>=B.b6&&t<B.b9){p=BANCO.clone();ry=Math.PI-.08;se=SENTA_TIRE;dy=Y_TIRE;}
  if(t>=B.b9&&t<B.b11){p=TEO_L.clone();const aw=RY(TEO_L,LANT_P),ac=RY(TEO_L,CARRO);ry=k==='b10'?angL(aw,ac,sm((b-4.35)/.6)):aw;}
  if(t>=B.b11&&t<B.b17+3.0){const u=k==='b11'?cl(b/2.2):1;p=V(6.6,0,-2.6).lerp(TEO_CARRO,u);ry=Math.PI/2;if(k==='b11'&&b<2.25){pa=1-sm((b-1.9)/.35);ph=u*2.55*5.5;}}
  if(t>=B.b17+3.0){p=TEO_MF.clone();ry=Math.PI/2;se=1;dy=Y_CHAO;
    if(t>=B.b19)ry=Math.PI/2-.42*sm((t-B.b19-.3)/.8);}
  p.y=gy(p.x)+dy;return {p,ry,pa,ph,se};}
function posCaio(t){const [k,b]=batida(t);let p=CAIO_TESTE.clone(),ry=RY(CAIO_TESTE,TEO0),pa=0,ph=0,se=0,dy=0;
  if(k==='b1'){const u=b/4.5;p=V(-.2,0,L(-11.5,-19.95,u));ry=Math.PI;pa=1;ph=u*8.45*5.5;}
  else if(k==='b2a'){if(b<1.4){p=V(-.2,0,-19.95);ry=Math.PI;if(b>.95){ry=angL(Math.PI,0,sm((b-.95)/.35));}if(b>1.15){p.z+=1.2*(b-1.15);pa=1.2;ph=b*14;}}
    else{const u=sm((b-1.4)/.95);p=V(1.0,0,-3.6).lerp(V(1.15,0,.35),u);ry=b<2.2?0:angL(0,RY(CAIO_TESTE,TEO0),sm((b-2.2)/.4));pa=1.2*(1-sm((b-2.15)/.25));ph=b*14;}}
  else if(k==='b2b'||k==='b3'||k==='b4'){ry=angL(RY(CAIO_TESTE,TEO0),Math.PI+.3,k==='b2b'?sm((b-.05)/.4):1);if(k==='b2b'&&b>3.3)ry=angL(Math.PI+.3,RY(CAIO_TESTE,TEO0),sm((b-3.3)/.5)*.6);}
  else if(k==='b5'){ry=Math.PI+.3;if(b>3.3){const u=sm((b-3.3)/.4);p=CAIO_TESTE.clone().lerp(V(.66,0,.48),u);ry=angL(Math.PI+.3,RY(V(.66,0,.48),TEO0),u);}}
  else if(t>=B.b6&&t<B.b9){p=V(-.75,0,1.05);ry=-2.75;}
  else if(k==='b9'){p=CAIO_L0.clone();ry=-Math.PI/2;if(b>2.0){const u=sm((b-2.0)/1.0);p=CAIO_L0.clone().lerp(CAIO_L1,u);pa=.6*pulso(b,2.0,1.0);ph=-b*9;}}
  else if(k==='b10'){p=CAIO_L1.clone();ry=L(-Math.PI/2,RY(CAIO_L1,CARRO),sm((b-.15)/1.6));}
  else if(t>=B.b11&&t<B.b17+3.0){const u=k==='b11'?cl(b/2.4):1;p=V(6.7,0,-.95).lerp(CAIO_FILM,u);const rf=RY(CAIO_FILM,V(10.0,0,-3.0)); // entre o rosto do Téo e o carro
    ry=k==='b11'?(b<2.2?Math.PI/2+.05:angL(Math.PI/2,rf,sm((b-2.2)/.45))):rf;if(k==='b11'&&b<2.45){pa=1-sm((b-2.1)/.35);ph=u*3.3*5.5;}
    if(k==='b16')ry=rf-.75*sm((b-.05)/.6)*(1-sm((b-3.9)/.6));}
  else if(t>=B.b17+3.0){p=CAIO_MF.clone();ry=Math.PI/2;se=1;dy=Y_CHAO;if(t>=B.b19)ry=Math.PI/2+.42*sm((t-B.b19-1.4)/.8);}
  p.y=gy(p.x)+dy;return {p,ry,pa,ph,se};}
// ---------- poder (cabelo) do Téo: 5 m fraco < 10 m médio < 20 m forte < carro máximo, apaga entre os testes ----------
function poderTeo(t){const [k,b]=batida(t);
  if(k==='b3')return .35*sm((b-.65)/.3)*(1-sm((b-2.2)/.5));
  if(k==='b4')return .55*sm((b-.25)/.3)*(1-sm((b-2.6)/.4));
  if(k==='b5')return .85*sm((b-.05)/1.2)*(1-sm((b-2.9)/.35));
  if(k==='b12')return L(.72,1,sm((b-.3)/3))*sm(b/.45);
  if(k==='b13')return 1;
  if(k==='b14'){if(b<.9)return 1;if(b>=1.5)return 0;const s=[.15,.95,0,.7,.1,0][Math.floor((b-.9)/.1)];return s;} // pisca e apaga
  return 0;}
// ---------- Téo ----------
const TEO_TOQUE=[.2,.08,.12],TEO_VIA=[.38,-.05,.14];
function estadoTeo(t){const [k,b]=batida(t);const P=POSE0();P.olhar=olharTeo(t);
  const hd=mirar(teo,P.olhar,.42);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.2);P.mCurve=.08;P.browUp=.25;
  const ps=posTeo(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;
  const pw=poderTeo(t);P.poder=pw;P.semPiscar=pw>.08;
  teo.updateMatrixWorld(true);const frente=(x,y,z)=>teo.localToWorld(V(x,y,z));
  if(k==='b1'||k==='b2a'){P.mCurve=.18;P.browUp=.35;}
  if(k==='b2b'){P.browUp=.4;if(b>3.6){const s=pulso(b,3.7,.7);P.nod=.18*s;P.browSad=.35;P.eyeOpen=1.12;P.mCurve=-.05;P.browUp=.5;}}
  if(k==='b3'){P.browDet=.45*sm(b/.5);if(pw>.05){P.armR=[[0,frente(.16,1.12,.42)]];P.modeR='empurra';}
    if(b>2.6){P.eyeOpen=1.15;P.browUp=.75;P.browDet=0;P.mOpen=.08*pulso(b,2.6,.6);P.mCurve=L(.1,.35,sm((b-3.2)/.4));}}
  if(k==='b4'){P.eyeOpen=L(1,.74,sm(b/.4));P.browDet=.85;if(pw>.05){P.armR=[[0,frente(.16,1.12,.44)]];P.modeR='empurra';P.bodyX=Math.sin(t*40)*2*pw;}
    if(b>2.5){P.eyeOpen=.88;P.browDet=.65;P.browSad=.25;P.mCurve=-.18;P.faceX+=.05;}}
  if(k==='b5'){const ef=sm(b/1.2)*(1-sm((b-2.9)/.3));P.browDet=.6+.4*ef;P.mCurve=-.35*ef;P.mOpen=.06*ef;P.shrug=.35*ef;P.slouch=-.25*ef;P.bodyX=Math.sin(t*55)*7*ef;P.eyeOpen=L(1,.78,ef);
    if(b<3.1){P.armR=[[0,frente(.17,1.13,.46)]];P.armL=[[0,frente(-.17,1.13,.46)]];P.modeR=P.modeL='empurra';}
    P.semPiscar=b<3.0;
    if(b>=2.9){const s=sm((b-2.9)/.3);P.mOpen=.35*pulso(b,2.9,.8);P.slouch=1.1*s*(1-sm((b-5.2)/1.0));P.eyeOpen=L(1,.5,s);P.browSad=.45*s;P.browDet=.2;P.mCurve=-.1;P.roll=.12*Math.sin(b*4)*s*(1-sm((b-4.6)/.8));P.breathe=.035*Math.sin(t*8)*s;}}
  if(t>=B.b6&&t<B.b8){P.slouch=.7;P.breathe=.03*Math.sin(t*7);P.eyeOpen=.85;P.browSad=.3;P.mOpen=.12+.06*Math.sin(t*7);P.armR=[[0,frente(.22,.62,.3)]];P.armL=[[0,frente(-.22,.62,.3)]];}
  if(k==='b8'){P.slouch=.35;P.eyeOpen=.95;P.browUp=.45;P.mCurve=.05;P.nod=.08*pulso(b,.4,.6);P.armR=[[0,frente(.22,.62,.3)]];P.armL=[[0,frente(-.22,.62,.3)]];}
  if(k==='b9'){P.browUp=.4;P.eyeOpen=1.05;P.mCurve=.15;}
  if(k==='b10'){P.mCurve=.12;if(b>4.4&&b<5.6){P.eyeOpen=1.2;P.browUp=.9;P.mOpen=.08;}
    if(b>=5.6){const s=sm((b-5.6)/.3);P.browUp=.85;P.browDet=-.2;P.eyeOpen=1.1;P.mOpen=.14*s;P.mCurve=-.12;P.roll=.12*s;P.shrug=.25*s;P.armR=[[bt('b10',5.6),'rest'],[bt('b10',5.95),frente(.17,1.02,.36)]];P.armL=[[bt('b10',5.6),'rest'],[bt('b10',6.0),frente(-.13,.98,.34)]];P.modeR=P.modeL='palma';}}
  if(k==='b11'){P.browDet=.4;if(b>2.3){const r=pulso(b,2.4,1.1);P.breathe=.05*r;P.shrug=.35*r;P.browDet=.7;P.semPiscar=true;P.mCurve=-.1;}}
  if(k==='b12'||k==='b13'||(k==='b14'&&b<1.0)){const ef=k==='b12'?sm(b/1.0):1;P.armR=[[0,frente(.18,1.14,.47)]];P.armL=[[0,frente(-.18,1.14,.47)]];P.modeR=P.modeL='empurra';
    P.browDet=1;P.mCurve=-.38*ef;P.mOpen=.08*ef;P.shrug=.4*ef;P.slouch=-.3*ef;P.eyeOpen=.85;P.bodyX=Math.sin(t*60)*(5+6*pw)*ef;P.semPiscar=true;}
  if(k==='b14'){if(b>.3&&b<1.6){P.eyeOpen=.95;P.browDet=.4;}
    if(b>=1.0&&b<2.6){P.armR=[[bt('b14',1.0),frente(.18,1.14,.47)],[bt('b14',1.4),'rest']];P.armL=[[bt('b14',1.0),frente(-.18,1.14,.47)],[bt('b14',1.4),'rest']];P.modeR=P.modeL='relax';P.eyeOpen=1.1;P.browUp=.6;}
    if(b>=2.5&&b<4.3){const L1=cabK.localToWorld(V(.0,-.075,.24)),VIA=cabK.localToWorld(V(.16,-.3,.3)),VE=frente(.12,1.22,.36);
      P.armR=[[bt('b14',2.5),'rest'],[bt('b14',2.8),VIA],[bt('b14',3.05),L1],[bt('b14',3.35),L1],[bt('b14',3.6),VE]];P.modeR='relax';P.browSad=.3;P.browUp=.6;}
    if(b>=4.2){const s=sm((b-4.2)/.25);P.eyeOpen=1.28;P.browUp=1;P.mOpen=.18*s;P.mCurve=-.15;P.breathe=0;P.shrug=.3*s;P.armR=[[0,frente(.12,1.0,.3)]];}}
  if(k==='b15'){P.eyeOpen=1.2;P.browUp=.85;P.browSad=.35;P.mOpen=.1;P.mCurve=-.2;P.shrug=.25;P.breathe=.004*Math.sin(t*2);
    P.olhar=calSolta.position.clone().lerp(faceC(),sm((b-1.9)/1.0));const h2=mirar(teo,P.olhar,.42);P.faceX=h2.fx;P.faceY=h2.fy;}
  if(k==='b16'){const vira=sm((b-.05)/.6);P.olhar=faceC().lerp(JAN.clone().add(V(.2,.15,0)),vira);if(b>4.3)P.olhar=JAN.clone().lerp(faceC(),sm((b-4.3)/.5));const h2=mirar(teo,P.olhar,.5);P.faceX=h2.fx;P.faceY=h2.fy;
    P.eyeOpen=1.2;P.browUp=.9;P.mOpen=.1;P.browSad=.3;
    if(b>4.5){const s=pulso(b,4.6,1.2);P.shrug=.75*s;P.browUp=.4+.5*s;P.mCurve=-.22*s;P.armR=[[0,frente(.3,.9,.22)]];P.armL=[[0,frente(-.3,.9,.22)]];P.modeR=P.modeL=s>.2?'palma':'relax';}}
  if(k==='b17'&&b>=3.0){const TQ=cabK.localToWorld(V(...TEO_TOQUE)),VIA=cabK.localToWorld(V(...TEO_VIA));
    P.armR=[[bt('b17',3.05),'rest'],[bt('b17',3.45),VIA],[bt('b17',3.8),TQ]];P.modeR='relax';P.eyeOpen=.58;P.browSad=.8;P.mCurve=-.32;P.slouch=.6;P.nod=-.12;
    P.olhar=teo.localToWorld(V(0,.3,1.5));const h2=mirar(teo,P.olhar,.4);P.faceX=h2.fx;P.faceY=h2.fy;P.armL=[[0,frente(-.2,.62,.35)]];}
  if(t>=B.b18){P.olhar=t<B.b19+.3?teo.localToWorld(V(.1,.4,2)):faceC();const h2=mirar(teo,P.olhar,.45);P.faceX=h2.fx;P.faceY=h2.fy;P.slouch=.45;P.armR=[[0,frente(.2,.6,.35)]];
    const GL=cabK.localToWorld(V(-.02,.17,.2));P.armL=[[0,GL.clone().add(V(0,-.05,0))]];P.modeL='palma';P.eyeOpen=.7;P.browSad=.4;P.mCurve=-.05;
    if(t>=B.b19){const b9=t-B.b19;const tira=sm((b9-1.2)/.8);P.eyeOpen=L(.7,.95,sm((b9-.3)/.5));P.browSad=.25;P.browDet=.35;P.mCurve=-.08;
      P.armL=[[B.b19+1.2,GL.clone().add(V(0,-.05,0))],[B.b19+1.55,frente(-.22,1.0,.38)],[B.b19+2.0,frente(-.2,.62,.33)]];
      P.mOpen=fala(t,'t01',.3);}
    if(t>=B.b20){const b0=t-B.b20;P.browDet=.2;P.browSad=.3;P.mCurve=0;P.eyeOpen=.95;
      const M=MEIO_MAO();P.armR=[[B.b20+2.6,frente(.2,.6,.35)],[B.b20+3.2,M]];P.modeR='grip';
      if(b0>4.2){P.armR=[[B.b20+4.2,M],[B.b20+4.7,frente(.2,.6,.35)]];}
      if(b0>3.4){const s=sm((b0-3.4)/.5);P.mCurve=.3*s;P.browSad=.35;P.browDet=0;P.breathe=.03*pulso(b0,3.5,1.0);P.nod=.06*s;}}
    if(t>=B.b21){P.mCurve=.25;P.browSad=.2;P.armR=[[0,frente(.2,.6,.35)]];}}
  return P;}
const MEIO_MAO=()=>V(6.08,.62,(TEO_MF.z+CAIO_MF.z)/2);
// ---------- Caio ----------
function estadoCaio(t){const [k,b]=batida(t);const P=POSE0();P.olhar=olharCaio(t);
  const hd=mirar(caio,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.6);P.mCurve=.35;P.browUp=.5;
  const ps=posCaio(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;
  caio.updateMatrixWorld(true);const frente=(x,y,z)=>caio.localToWorld(V(x,y,z));
  if(k==='b1'){P.armR=[[0,frente(.2,.82,.2)]];P.modeR='grip';P.mCurve=.45;}
  if(k==='b2a'){if(b<.9){P.armR=[[bt('b2a',0),frente(.2,.82,.2)],[bt('b2a',.75),LATA20.clone().add(V(.02,.1,.06))]];P.modeR='grip';}
    if(b>2.2){const s=sm((b-2.2)/.3);P.slouch=1.4*s;P.breathe=.05*Math.sin(t*10)*s;P.mOpen=.3*s;P.armR=[[0,frente(.12,.55,.32)]];P.armL=[[0,frente(-.12,.55,.32)]];P.mCurve=.5;P.eyeOpen=.85;}}
  if(k==='b2b'){P.mCurve=.5;P.browUp=.7;P.eyeOpen=1.1;if(b>.1&&b<3.4){P.armR=[[bt('b2b',.1),'rest'],[bt('b2b',.45),frente(.12,1.35,.55)]];P.modeR='relax';}P.breathe=.03*Math.sin(t*8)*(1-sm(b/2));}
  if(k==='b3'){P.browUp=.55;if(b>2.5){const s=pulso(b,2.55,1.5);P.mCurve=.6;P.mOpen=.35*s;P.eyeOpen=1.2;P.browUp=1;P.shrug=.4*s;P.slouch=-.3*s;P.armR=[[0,frente(.25,1.5*1+.0*s,.1)]];P.modeR='relax';}}
  if(k==='b4'){P.browUp=.45;if(b>2.7){const s=sm((b-2.8)/.4);P.roll=-.2*s;P.browSad=.2*s;P.browDet=.35*s;P.mCurve=L(.35,.02,s);P.faceX-=.05*s;}}
  if(k==='b5'){P.mCurve=.2;P.browDet=.3;if(b>3.3){P.armR=[[bt('b5',3.4),'rest'],[bt('b5',3.75),teo.localToWorld(V(-.24,1.02,.02))]];P.modeR='grip';P.eyeOpen=1.2;P.browUp=.9;P.browSad=.6;P.mCurve=-.2;P.mOpen=.12;}}
  if(t>=B.b6&&t<B.b9){P.mCurve=.25;P.browUp=.35;P.browDet=.15;P.nod=.06;}
  if(k==='b9'){P.mCurve=.4;P.browUp=.55;}
  if(k==='b10'){const s=sm((b-.3)/1.2);P.mCurve=L(.35,.7,s);P.browDet=.5*s;P.browUp=.2;P.eyeOpen=L(1,.8,s);P.faceX+=.12*s*(1-sm((b-5.6)/.4));P.mOpen=fala(t,'c03',.3);}
  if(k==='b11'){P.mCurve=.55;P.browUp=.6;}
  if(k==='b12'){P.mCurve=.5;P.browUp=.6;if(b>2.6){const s=sm((b-2.7)/.5);P.eyeOpen=L(1,1.3,s);P.browUp=L(.6,1.05,s);P.mOpen=L(0,.42,sm((b-4.6)/.3));P.mCurve=L(.5,.2,s);P.slouch=-.25*s;}}
  if(k==='b13'){P.eyeOpen=1.25;P.browUp=1;P.mOpen=.3;P.mCurve=.35;if(b>2.9){const s=sm((b-2.9)/.5);P.mCurve=L(.35,-.28,s);P.browSad=.85*s;P.browUp=L(1,.75,s);P.mOpen=L(.3,.1,s)+fala(t,'c04',.32);}}
  if(k==='b14'){P.eyeOpen=1.2;P.browSad=.7;P.browUp=.8;P.mCurve=-.25;if(b>1.5&&b<2.6){P.eyeOpen=1.35;P.mOpen=.25;}if(b>4.2){P.eyeOpen=1.3;P.browUp=1;P.mOpen=.18;P.breathe=0;}}
  if(k==='b15'){P.eyeOpen=1.25;P.browUp=.9;P.browSad=.4;P.mOpen=.12;P.mCurve=-.2;P.breathe=.004*Math.sin(t*2);
    P.olhar=calSolta.position.clone().lerp(faceT(),sm((b-1.9)/1.0));const h2=mirar(caio,P.olhar,.45);P.faceX=h2.fx;P.faceY=h2.fy;}
  if(k==='b16'){const vira=sm((b-.05)/.6);P.olhar=faceT().lerp(JAN.clone().add(V(.2,.15,0)),vira);if(b>4.6)P.olhar=JAN.clone().lerp(faceT(),sm((b-4.6)/.5));const h2=mirar(caio,P.olhar,.5);P.faceX=h2.fx;P.faceY=h2.fy;
    P.eyeOpen=1.25;P.browUp=.95;P.mOpen=.12;P.mCurve=-.1;if(b>3.9){P.mCurve=.3;P.browSad=.4;P.browUp=.7;P.mOpen=0;}}
  if(t>=B.b17+3.0){P.mCurve=.15;P.browUp=.35;P.armR=[[0,frente(.15,.66,.35)]];P.slouch=.3;}
  if(t>=B.b19){const b9=t-B.b19;P.eyeOpen=b9>1.4?1.05:1;if(b9>1.4){P.mCurve=.1;P.browUp=.55;}}
  if(t>=B.b20){const b0=t-B.b20;P.mCurve=.3;P.browSad=.15;P.browUp=.45;P.eyeOpen=1.05;P.semPiscar=b0>1.0&&b0<3.3; // olho no olho no "Prometo"
    P.mOpen=fala(t,'c05',.3);const M=MEIO_MAO();P.armR=[[B.b20+2.6,frente(.15,.66,.35)],[B.b20+3.2,M]];P.modeR='grip';if(b0>4.2)P.armR=[[B.b20+4.2,M],[B.b20+4.7,frente(.15,.66,.35)]];}
  if(t>=B.b21){P.mCurve=.42;P.browSad=0;P.browUp=.5;P.armR=[[0,frente(.15,.66,.35)]];P.semPiscar=t<B.b21+2.2;}
  if(k==='b20'||k==='b21'){P.olhar=faceT().add(V(0,-.35,0));if(k==='b21'){const fim=BF.b21-B.b21;P.olhar.lerp(frC(.5,1.45,3),sm((b-(fim-.7))/.5));}const h2=mirar(caio,P.olhar,.45);P.faceX=h2.fx;P.faceY=h2.fy;} // olho no olho
  if(k==='b22'){ // vibra → olha (0,8 s) → luz da tela no rosto → vira a tela para baixo → sorriso segurado (1,2 s) → preto
    {const cw=frC(-.03,.92,.34),up=frC(.5,1.45,3);const w=sm((b-.3)/.8)*(1-sm((b-2.75)/.7));P.olhar=up.lerp(cw,w);} // suave: desce até o celular e volta (sem saltos)
    const h2=mirar(caio,P.olhar,.45);P.faceX=h2.fx;P.faceY=h2.fy;
    P.mCurve=b<.25?.42:b<2.45?L(.42,.1,sm((b-.3)/.4)):L(.1,.5,sm((b-2.6)/.4));P.eyeOpen=b>=1.0&&b<2.3?1.1:1;P.browUp=b>=1.0&&b<2.3?.65:.4;P.browDet=b>=2.6?.25:0;P.semPiscar=b>2.7||b<.45;}
  return P;}
// ---------- celular do Caio (com a pegada: os dedos fecham até encostar) ----------
// modo: null = no bolso · {alvo} = filmando/iluminando o alvo (lente aponta para ele, tela para o Caio) · 'mao' = só segurando (a mão manda)
function celModo(t){const [k,b]=batida(t);
  if(k==='b3'||k==='b4'||(k==='b5'&&b<3.3))return {alvo:k==='b3'?LATA5:k==='b4'?LATA10:LATA20,tela:'rec'};
  if(k==='b5')return {mao:'rest',tela:'rec'};
  if(k==='b9')return {alvo:V(MURO_E,1.3,-2.5),tela:'lanterna',longe:b>2.0?sm((b-2.0)/1.0):0};
  if(k==='b10')return {mao:'rest',tela:'normal'};
  if(t>=B.b11&&t<B.b16+3.9)return {alvo:'rosto',tela:'rec'};
  if(k==='b16')return {mao:'costas',tela:'rec'};
  if(k==='b17'&&b<3.0)return {alvo:'rosto',tela:'rec'};
  if(t>=B.b17+3.0&&t<B.b20+.25)return {lendo:true,tela:'normal',sai:t>=B.b19+1.4?sm((t-B.b19-1.4)/.5):0};
  if(t>=B.b20+.25&&t<B.b20+1.0)return {mao:'bolso',tela:'normal'};
  if(k==='b22'&&b>=.45)return {lendo:true,alto:1,tela:b<2.3?'notif':'normal',sai:1-sm((b-.45)/.55),vira:sm((b-2.3)/.45)};
  return null;}
function celPose(t,m){caio.updateMatrixWorld(true);const f=faceC();const lado=caio.localToWorld(V(1,0,0)).sub(caio.position).normalize();
  const alvo=m.alvo==='rosto'?faceT():m.alvo;const d=alvo.clone().sub(f).normalize();
  let C=f.clone().addScaledVector(d,.34).add(V(0,-.1,0)).addScaledVector(lado,-.07);
  if(m.longe)C=C.clone().lerp(f.clone().addScaledVector(d,.42).add(V(0,-.12,0)),m.longe);
  const n=C.clone().sub(alvo).normalize(); // tela (+z do suporte) para o Caio
  const u=V(0,1,0);u.addScaledVector(n,-u.dot(n)).normalize();const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();
  return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
function celLendo(t,m){caio.updateMatrixWorld(true);const f=faceC();const lado=caio.localToWorld(V(1,0,0)).sub(caio.position).normalize();
  const C=caio.localToWorld(m.alto?V(-.03,.92,.34):V(-.02,.68,.34)).lerp(caio.localToWorld(V(-.13,.5,.12)),m.sai||0);if(m.vira)C.lerp(caio.localToWorld(V(-.07,.6,.3)),m.vira);const n=f.clone().sub(C).normalize();if(m.vira)n.lerp(V(0,-1,0),m.vira).normalize();const u=caio.localToWorld(V(0,0,1)).sub(caio.position).normalize();u.addScaledVector(n,-u.dot(n)).normalize();
  const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
// ---------- Dona Neide (na janela, só na batida 16): aponta com a direita e segura o celular antigo com a esquerda ----------
function estadoNeide(t){const P=POSE0();const b=t-B.b16;P.olhar=TEO_CARRO.clone().lerp(CAIO_FILM,.5).add(V(0,1.5,0));const hd=mirar(neide,P.olhar,.5);P.faceX=hd.fx;P.faceY=hd.fy;
  P.browUp=.55;P.browDet=.6;P.browArco=.7;P.eyeOpen=.78;P.mCurve=-.1;P.mOpen=fala(t,'n01',.38);P.breathe=.01*Math.sin(t*2);
  neide.updateMatrixWorld(true);const ap=neide.localToWorld(V(.3,1.22,.4)).lerp(P.olhar,.04);P.poloR=V(.6,-1,-.3); // cotovelo dobrado, mão acima do peitoril
  P.armR=[[bt('b16',.9),neide.localToWorld(V(.2,1.0,.15))],[bt('b16',1.25),ap]];P.modeR='relax';P.poloL=V(-.25,-1,-.1);
  if(t>=F.n01&&t<F.n01+D.n01){P.nod=.06*Math.sin((t-F.n01)*9);P.browArco=.9;}
  return P;}
function celNPose(){const g=neide;g.updateWorldMatrix(true,true);const C=g.localToWorld(V(-.07,1.02,.3));const cab=cabN.getWorldPosition(V(0,0,0)); // mesma pose aprovada pelo Asaiah (tela virada para o rosto)
  const n=cab.clone().sub(C).normalize();const u=V(0,1,0);u.addScaledVector(n,-u.dot(n)).normalize();const f=new THREE.Vector3().crossVectors(u,n).negate();
  const lado=g.localToWorld(V(1,1.02,.3)).sub(g.localToWorld(V(0,1.02,.3)));if(f.dot(lado)<0)f.negate();return {...poseMao(C,u,n,f),C,u,n};}
// =====================================================================================
// OBJETOS
// =====================================================================================
function estadoLatas(t){
  // 5 m: parada no pneu → voa girando (1.5) → cai no mato (2.4) e fica lá
  const v0=bt('b3',1.5),v1=bt('b3',2.4),FIM5=V(-2.6,.05,-8.6);
  if(t<v0){lataV.position.copy(LATA5);lataV.rotation.set(0,0,0);}
  else if(t<v1){const u=(t-v0)/(v1-v0);lataV.position.copy(LATA5).lerp(FIM5,u);lataV.position.y=L(LATA5.y,FIM5.y,u)+1.1*4*u*(1-u);lataV.rotation.set(u*9,u*3,u*12);}
  else{lataV.position.copy(FIM5);lataV.rotation.set(Math.PI/2,0,.7);}
  // 10 m: arrasta 6 cm no caixote (1.0→2.0) e balança até parar
  const a0=bt('b4',1.0);const ua=sm((t-a0)/1.0);lataG.position.copy(LATA10).add(V(.04*ua,0,.045*ua));const w=t>a0+.9?Math.exp(-(t-a0-.9)*3)*Math.sin((t-a0-.9)*18)*.09*(t<a0+.9?0:1):0;lataG.rotation.set(w,0,w*.5);
  // 20 m: na mão do Caio até ele pôr no muro (b2a .75); depois NÃO mexe nada
  if(t<bt('b2a',.78)){lataA.position.copy(lataCaio());lataA.rotation.set(0,0,0);}else{lataA.position.copy(LATA20);lataA.rotation.set(0,0,0);}
  // brilho fraco no alvo (5 m e 10 m apenas)
  const [k,b]=batida(t);const pw=poderTeo(t);auraM.opacity=0;
  if(k==='b3'&&pw>.02){aura.position.copy(lataV.position).add(V(0,.06,0));aura.scale.setScalar(.35);auraM.opacity=.55*pw/.35;}
  if(k==='b4'&&pw>.02){aura.position.copy(lataG.position).add(V(0,.06,0));aura.scale.setScalar(.3);auraM.opacity=.4*pw/.55;}
}
function estadoCarro(t){const E=carroEstado(t);carroCx.position.y=E.mola+E.sobe;
  const tr_=t>T_CAI()&&t<T_CAI()+1.2?Math.exp(-(t-T_CAI())*5)*.02:0;carroCx.position.x=Math.sin(t*70)*tr_;carroCx.rotation.z=E.sobe>.02?Math.sin(t*37)*.004:0;
  rodas.forEach((r,i)=>{const mur=r.userData.murcho;r.position.y=.3+E.sobe-(mur?.05:0);r.userData.pn.scale.x=mur?.82:1;
    if(mur&&t>=B.b12&&t<T_CAI()){const g=E.gruda,sob=E.sobe;r.position.y=.25+Math.max(0,sob-.05*g);r.userData.pn.scale.x=.82+Math.min(sob,.05)*3.6*g;}
    r.userData.cal.visible=!(mur&&t>=T_CAL());});
  // para-choque torto depois da queda
  const pc=carro.userData.pcF;if(t>=T_CAI()+.3){pc.rotation.z=.1;pc.position.y=.37;pc.rotation.y=.05;}else{pc.rotation.set(0,0,0);pc.position.y=.4;}
  // folhas escorregam do capô quando a carroceria sobe nas molas
  folhas.forEach((f,i)=>{const u=sm((t-B.b12-.6-i*.08)/1.4);const p=f.userData.p0;f.position.copy(p);if(u>0){f.position.z+=(i<10?1:-1)*u*1.3*(i<10?1:.8);f.position.x+=(i%2?1:-1)*u*.5;f.position.y-=u*u*.85;f.rotation.z=i*1.3+u*4;}
    f.visible=u<.98;});
  // pisca-alerta (alarme) a partir de 2.8 da batida 12; morre engasgado na 15
  const a0=bt('b12',2.8),a1=bt('b15',1.2);let on=0;if(t>a0&&t<a1){on=Math.floor((t-a0)*2.4)%2===0?1:0;if(t>bt('b15',0)){on*=[1,0,1,1,0,0,1,0][Math.floor((t-B.b15)*6)%8]*(1-sm((t-B.b15-.6)/.6));}}
  carro.userData.pisca.forEach(([m,g])=>{m.material.color.set(on?'#ffb040':'#7a4a10');g.material.opacity=on*.9;});
  // calota
  const cs=calotaEstado(t);calSolta.visible=!!cs&&t<B.b17+3.0||(t>=B.b17+3.0); // depois fica caída na rua
  if(cs){calSolta.position.copy(cs.p);calSolta.rotation.set(0,0,0);calSolta.rotateY(-.18+cs.prec);calSolta.rotateX(Math.PI/2-cs.incl);calSolta.rotateY(cs.giro);calSolta.position.y=Math.max(.012,.21*Math.cos(cs.incl)+.012*Math.sin(cs.incl));}
  else calSolta.visible=false;
  // poeira
  poeira.forEach((s,i)=>{const c=t-T_CAI()-.3;if(c<0||c>2.6){s.material.opacity=0;return;}const a=i*2.4,r0=.8+(i%4)*.25;const u=c/2.6;
    s.position.set(CARRO.x+Math.cos(a)*(r0+u*1.4),.15+u*.6+(i%3)*.08,CARRO.z+Math.sin(a)*(r0*1.8+u*1.6));s.scale.setScalar(.6+u*1.6);s.material.opacity=.55*(1-u)*sm(c/.15);});
}
function estadoPassaros(t){const v0=bt('b12',3.4);passaros.forEach((g,i)=>{const {z0,x0,asas,f}=g.userData;const c=t-v0-i*.07;
  if(c<0){g.position.set(x0,fioCurva(z0)+.07,z0);g.rotation.x=0;asas.forEach((a,s)=>a.rotation.z=(s?-1:1)*.15);g.children[0].rotation.y=Math.sin(t*3+f)*.3;g.visible=true;return;}
  if(c>4){g.visible=false;return;}g.visible=true;const dir=V(Math.sin(f*3)*.8,1,i%2?.6:-.6).normalize();g.position.set(x0,fioCurva(z0)+.07,z0).addScaledVector(dir,c*3.5+c*c*1.5);
  asas.forEach((a,s)=>a.rotation.z=(s?-1:1)*Math.sin(c*38+f)*1.1);g.rotation.x=-.4;});}
function estadoCortina(t){const ab=sm((t-bt('b16',.6))/.55)*(t<B.b17?1:1);cortinas.forEach(m=>{const s=m.userData.s;m.position.z=-7+s*(.36+.3*ab);m.scale.x=1-.5*ab;});
  neide.visible=t>=bt('b16',.6)&&t<B.b17;celN.visible=neide.visible;}
// luz: dia → anoitecer → noite
const C_=c=>new THREE.Color(c);
const preenche=new THREE.DirectionalLight('#d6deff',0);preenche.position.set(14,4,2);cena.add(preenche); // luz de preenchimento da noite (rostos legíveis)
function estadoLuz(t){const n=noiteDe(t),p=posteDe(t);
  sol.intensity=3.0*Math.pow(1-n,1.6);sol.color.copy(C_('#ffb36a').lerp(C_('#ff7040'),cl(n*3)));
  hemi.color.copy(C_('#ffd6b0').lerp(C_('#4a5c96'),n));hemi.groundColor.copy(C_('#7a5a48').lerp(C_('#1a1c28'),n));hemi.intensity=L(1.15,.6,n);
  preL.intensity=L(.35,.45,n);cena.fog.color.copy(C_('#f0b888').lerp(C_('#151b33'),n));ceuM.uniforms.n.value=sm(n);solDisco.material.opacity=1-cl(n*2.5);
  cena.environmentIntensity=L(.25,.1,n);r.toneMappingExposure=L(1.1,1.3,n);
  luzPoste.intensity=40*p;lampM.color.copy(C_('#6a6050').lerp(C_('#fff2b8'),p));lampGlow.material.opacity=.95*p;coneM.opacity=.07*p;
  preenche.intensity=L(0,.9,sm((n-.5)/.5));salaLuz.intensity=n>.5?1.5*n:0;tvLuz.intensity=n>.5?(1.2+.8*Math.sin(t*13)*Math.sin(t*5.3))*n:0;}
// =====================================================================================
// PREPARA (posiciona tudo para o tempo tw)
// =====================================================================================
const _q_=new URLSearchParams(location.search);const POLX=+(_q_.get('px')||-1.4),POLY=+(_q_.get('py')||0),POLZ=+(_q_.get('pz')||.6);
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
function prepara(tw){
  const pt=posTeo(tw);teo.position.copy(pt.p);teo.rotation.y=pt.ry;const pc=posCaio(tw);caio.position.copy(pc.p);caio.rotation.y=pc.ry;
  neide.position.set(CASA_X+.18,.63,-7.0);neide.rotation.y=-Math.PI/2;
  estadoLuz(tw);mato(tw);estadoCortina(tw);estadoPassaros(tw);
  // dois passes: o primeiro posiciona os corpos, o segundo usa as posições (alvos de mão/olhar) atualizadas
  for(let pass=0;pass<2;pass++){estadoLatas(tw);estadoCarro(tw);ET=estadoTeo(tw);EC=estadoCaio(tw);
    const m=celModo(tw);if(m&&pass===1){if(m.alvo){const cp=celPose(tw,m);EC.armL=[[0,cp.punho]];EC.modeL='grip';}else if(m.lendo){const cp=celLendo(tw,m);EC.armL=[[0,cp.punho]];EC.modeL='grip';}
      else if(m.mao==='costas'){const b=tw-B.b16;const AT=caio.localToWorld(V(-.1,.8,-.2)),FR=celPose(tw,{alvo:'rosto'}).punho;EC.armL=[[B.b16+3.9,FR],[B.b16+4.6,AT]];EC.modeL='grip';EC.poloL=V(-.4,-1,-.4);}
      else if(m.mao==='bolso'){EC.armL=[[B.b20+.25,caio.localToWorld(V(-.05,.68,.34))],[B.b20+.9,'bolso']];EC.modeL='grip';}
      else {EC.armL=[[0,'rest']];EC.modeL='grip';}}
    if(m&&m.alvo)EC.poloL=V(-.3,-1,-.2);
    if(neide.visible){EN=estadoNeide(tw);if(pass===1){const np=celNPose();EN.armL=[[0,np.punho]];EN.modeL='grip';}}
    PK.anima(tw);PC.anima(tw);if(neide.visible)PN.anima(tw);}
  // pegadas
  const m=celModo(tw);celH.visible=!!m;
  luzTela.intensity=0;if(m&&(m.tela==='notif'||m.lendo)){cel.updateWorldMatrix(true,false);luzTela.position.copy(cel.localToWorld(V(0,0,-.06)));luzTela.intensity=m.tela==='notif'?.3*(1-(m.vira||0)):.15*(1-(m.vira||0));}
  if(m){const mao=PC.maos.esq;let pose=null;if(m.alvo)pose=celPose(tw,m);else if(m.lendo)pose=celLendo(tw,m);
    if(pose){ajustaMao(mao,pose.q);colocaNaMao(mao,celH,pose.u,pose.n,CEL_OFS);}
    else{if(celH.parent!==mao)mao.add(celH);celH.position.copy(CEL_OFS);celH.quaternion.setFromAxisAngle(V(0,0,1),Math.PI/2);}
    fechaDedos(mao,celH,CEL_H);telaCel(m.tela,tw);cel.userData.led.visible=m.tela==='rec'&&Math.floor(tw*2)%2===0;}
  if(neide.visible){const np=celNPose();ajustaMao(PN.maos.esq,np.q);colocaNaMao(PN.maos.esq,celN,np.u,np.n);fechaDedos(PN.maos.esq,celN,CELN_H);}
  // lanterna (batida 9): perto = círculo pequeno e forte; longe = grande e fraco
  const [k,b]=batida(tw);
  if(k==='b9'&&b>.45){cel.updateWorldMatrix(true,false);const pL=cel.localToWorld(V(-.004,.058,.01));const alvo=V(MURO_E+.01,pL.y,pL.z);const d=Math.max(.3,pL.x-MURO_E);
    lant.position.copy(pL);lant.target.position.copy(alvo);lant.intensity=6;const R=d*Math.tan(.32)*1.1;disco.position.copy(alvo);disco.scale.setScalar(R*2.4);discoM.opacity=Math.min(1,.55/(d*d));
    feixe.position.copy(pL);feixe.lookAt(alvo);feixe.scale.set(R,R,d);feixeM.opacity=.05;}
  else{lant.intensity=0;discoM.opacity=0;feixeM.opacity=0;}
  const INSERT_CAD=tw=>{const [k2,b2]=batida(tw);return (k2==='b6'&&b2>=1.6)||(k2==='b8'&&b2>=A8);};
  // caderninho e caneta (batidas 6 e 8): na mão esquerda do Caio; a caneta na direita
  const cadOn=(tw>=B.b6+1.0&&tw<B.b7)||(tw>=B.b8&&tw<B.b9);cad.visible=caneta.visible=cadOn;barra16.visible=false;
  if(cadOn){caio.updateMatrixWorld(true);cad.position.copy(caio.localToWorld(V(-.02,.86,.33)));cad.rotation.set(0,0,0,'YXZ');cad.rotation.set(.55,caio.rotation.y+Math.PI,0,'YXZ');
    if(INSERT_CAD(tw)){cad.position.copy(caio.localToWorld(V(0,1.04,.37)));const f=caio.localToWorld(V(0,0,1)).sub(caio.position).normalize();const zl=V(0,-1,0),xl=V().crossVectors(f,zl).normalize();
      cad.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xl,f,zl));cad.scale.setScalar(1.6);}else cad.scale.setScalar(1);
    let prog=0,bar=null,esc=null;if(k==='b6'){prog=cl((b-1.7)/.55);if(b>2.3)prog=1+cl((b-2.3)/.5);if(b>2.85)prog=2+cl((b-2.85)/.55);}
    if(k==='b8'){prog=3;const a=b-A8;bar=[sm((a-.3)/.8),sm((a-1.4)/.9),sm((a-2.5)/1.4),sm((a-4.1)/.6)];}
    desenhaCaderno(prog,bar);
    // ponta da caneta: onde está escrevendo
    const lin=Math.min(2,Math.floor(prog)),ul=prog-Math.floor(prog);let px=90+380*ul,py=150+lin*80+Math.sin(tw*40)*8;if(bar){const i=bar[1]<1?(bar[0]<1?0:1):2;px=[165,285,405][i];py=640-[14,54,215][i]*Math.min(1,i===2?(esc||0):bar[i]);py=Math.max(py,20);}
    if(k==='b6'&&prog>=3)px=470;const tip=cad.localToWorld(V(-.071+px/512*.142,.002,-.1+py/720*.2));
    const ax=cad.localToWorld(V(1,.5,-.2)).sub(cad.position).normalize();caneta.quaternion.setFromUnitVectors(V(0,1,0),ax);caneta.position.copy(tip).addScaledVector(ax,.075);
    if(false){barra16.visible=true;if(barra16.parent!==cad){cad.add(barra16);barra16.rotation.x=-Math.PI/2;}barra16.position.set(-.071+370/512*.142+.0097,.0015,-.1+640/720*.2);barra16.scale.set(.0194/.026*1,L(.02,.62,esc),1);}
    if(INSERT_CAD(tw)){caneta.visible=false; // segura pelas laterais: palma nas costas do caderno, dedos atrás, polegar na borda da frente
      const fw=cad.localToWorld(V(0,1,0)).sub(cad.position).normalize(),xw=cad.localToWorld(V(1,0,0)).sub(cad.position).normalize(),up=V(0,1,0);
      const PG=s=>{const C=cad.localToWorld(V(s*.067,-.02,.035));const dir=up.clone().addScaledVector(xw,-s*.25).normalize();return poseMao(C,up,fw,dir,V(0,-.03,.014));};
      const gL=PG(1),gR=PG(-1);EC.armL=[[0,gL.punho]];EC.modeL='grip';EC.armR=[[0,gR.punho]];EC.modeR='grip';EC.poloL=V(.4,-1,-.3);EC.poloR=V(-.4,-1,-.3);PC.anima(tw);
      for(const [mao,g,sz] of [[PC.maos.esq,gL,1],[PC.maos.dir,gR,-1]]){ajustaMao(mao,g.q);fechaDedos(mao,cad,[.075,.006,.105],[],{polegar:false});const pol=mao.children.find(c=>c.userData&&c.userData.segs&&c.position.y>=-.05);if(pol){pol.rotation.set(POLX,POLY,sz*POLZ);pol.userData.segs[0].rotation.set(-.4,0,0);}}}
    else{EC.armL=[[0,cad.localToWorld(V(-.03,-.03,.05))]];EC.modeL='palma';EC.armR=[[0,caneta.position.clone().addScaledVector(ax,.02)]];EC.modeR='grip';PC.anima(tw);}}
  // Téo: suor, veia, sangue, gelo
  const [kk,bb]=[k,b];const sOn=(k==='b5'&&b>.8&&b<5)||((k==='b12'&&b>1.5)||k==='b13'||(k==='b14'&&b<1.5));
  suor.forEach((s,i)=>{s.visible=sOn;const ph=((tw*.35+i*.33)%1);s.position.copy(s.userData.p).add(V(0,-.06*ph,.0));});
  veia.visible=(k==='b12'&&b>2.5)||k==='b13'||(k==='b14'&&b<1.2);
  const sang=(k==='b13'&&b>.4)?sm((b-.4)/1.0):(tw>=B.b14&&tw<B.b17)?1:0;risco(sang);sangueGota.visible=sang>0;if(sang>0){const gy=L(-.049,-.076,sang);sangueGota.position.set(.011,gy,zPele(.011,gy));}
  dedoSangue.visible=tw>=bt('b14',3.1)&&tw<B.b17;if(dedoSangue.visible)dedoSangue.position.copy(pontaDedo(PK.maos.dir));
  gelo.visible=tw>=B.b18;if(gelo.visible){const m2=PK.maos.esq;m2.updateWorldMatrix(true,false);gelo.position.copy(m2.localToWorld(V(0,-.05,.06)));gelo.lookAt(faceT());}
  if((k==='b14'&&b>2.7&&b<4.3)||(k==='b17'&&false))maoForma(PK.maos.dir,'aponta');
  if(neide.visible&&tw>bt('b16',1.1))maoForma(PN.maos.dir,'aponta');
  poderCabelo(ET.poder||0);
}
