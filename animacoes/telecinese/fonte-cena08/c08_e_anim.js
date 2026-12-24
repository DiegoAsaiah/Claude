// =====================================================================================
// ESTADOS POR QUADRO (tudo é função de t). k,b = batida atual e tempo dentro dela.
// =====================================================================================
// onde a câmera está: 'ext' (ponte), 'adj' (dentro do carro, ao lado do ônibus), 'adjB' (dentro do ônibus inclinado, b9), 'preto'
function lugar(t){const [k,b]=batida(t);
  switch(k){case 'b2':return b<3.6?'ext':'adj';case 'b3':case 'b4':case 'b5':case 'b10':return 'adj';
  case 'b6':return b<2.6?'ext':'adj';case 'b7':return b<2.3?'ext':'adj';case 'b8':return b<3.4?'ext':'adj';case 'b9':return b<3.4?'ext':'adjB';
  case 'b11':return b<2.6?'adj':'ext';case 'b23':return 'preto';}return 'ext';}
// o carro preto anda atrás do Téo na corrida (b12) e para logo atrás dele, porta aberta e faróis acesos = quadro do gancho
const ZF=11.35;const tSeg0=()=>B.b12+1.4,tSeg1=()=>BF.b12+.2;
const carZ2=t=>t<tSeg0()?carZ(t):L(ZS,ZF,sm((t-tSeg0())/(tSeg1()-tSeg0())));
const CARP=t=>V(1.55,0,carZ2(t));
const toAdj=(p,t)=>p.clone().sub(CARP(t)).add(ADJ0);
const PA=(x,y,z)=>V(x,y,z).add(ADJ0);
const lado=t=>t<B.b6;                         // ônibus colado ao lado do carro (planos de dentro)
const busW=t=>{const s=estadoBus(t);return V(s.x,s.y+1.4,s.z);};
// ---------- Téo ----------
const TEO_STOP=V(2.55,.18,8.2);               // onde o gancho mostra o Téo
const tSai=()=>B.b11+2.8,tRun0=()=>B.b12+.2,tRun1=()=>BF.b12-.4;
const DOOR_P=t=>V(1.55,0,carZ(t)).add(V(.8*ESC_CAR+.15,0,-.25*ESC_CAR+.55*ESC_CAR));
function posTeo(t){const [k,b]=batida(t);
  if(t<tSai()){const vira=k==='b4'?sm((b-3.4)/.6):k==='b5'?1:0; // b4–b5: vira o tronco para a janela da esquerda (para a Lara)
    return {p:PA(.5,.57-.47*ESC,.27),ry:Math.PI+.15*vira,giro:.6*vira,se:1,ag:0,pa:0,ph:0,onde:'adj'};} // nota 17.7: sentado, vira só tronco e cabeça (quadril fica no banco)
  if(t<tRun0()){const u=sm((t-tSai())/1.2),din=CARP(t).add(V(.5,0,.3)),fora=DOOR_P(t).add(V(.55,0,0));return {p:din.lerp(fora,u).setY(.18),ry:angL(Math.PI/2,Math.PI+.12,sm((t-tSai()-.9)/.6)),se:0,ag:1-u,pa:0,ph:0,onde:'ext'};}
  if(t<tRun1()){const u=(t-tRun0())/(tRun1()-tRun0()),a=DOOR_P(t).add(V(.55,0,0)).setY(.18);const e=u<.85?u/.85*.92:.92+.08*sm((u-.85)/.15);
    return {p:a.lerp(TEO_STOP,e),ry:Math.PI+.12,se:0,ag:0,pa:u<.9?1:1-sm((u-.9)/.1),ph:(t-tRun0())*9.5,onde:'ext'};}
  const ryB=RY(TEO_STOP,V(BUS_HELD.x,0,BUS_HELD.z));let ag=0;
  if(t>=B.b21)ag=sm((t-B.b21-.2)/.6)*.95;
  return {p:TEO_STOP.clone(),ry:angL(Math.PI+.12,ryB,sm((t-tRun1())/.6)),se:0,ag,pa:0,ph:0,onde:'ext'};}
// cabelo: preto no carro; azulando na corrida desde que sai do carro (→ .55); forte .9 ao segurar; 1,0 no esforço do termômetro (b15) até soltar
function poderTeo(t){if(t<tSai()+.3)return 0;
  if(t<tCai()-.15)return .65*sm((t-tSai()-.3)/(BF.b12-.6-tSai()-.3)); // R2.1: chega a ~.65 no fim do b12 (cabelo já azul no plano aberto)
  const top=t<tSolta()?.9+.1*sm((t-B.b15-.2)/1.0):0;
  if(t<tSolta())return L(.65,top,sm((t-tCai()+.15)/.3));
  return (.9+.1*sm((tSolta()-B.b15-.2)/1.0))*(1-sm((t-tSolta())/.7));}
// alvo do olhar (mundo)
function olharTeo(t){const [k,b]=batida(t);const lg=posTeo(t).onde;
  const busA=lg==='adj'?toAdj(busW(t),t):busW(t);
  switch(k){
  case 'b1':case 'b2':return b<DB('b2')-1.2?PA(-.79,1.05,-.6):faceL();
  case 'b3':case 'b4':return faceL();
  case 'b5':return faceL();
  case 'b6':return b<1.0?faceL():PA(-.2,.5,-5);
  case 'b7':return PA(-.6,.2,-6);
  case 'b8':return b<.8?PA(-.6,.2,-6):busA;
  case 'b9':return busA;
  case 'b10':return b<1.3?MACA.clone().add(ADJ0):faceV();
  case 'b11':return b<1.0?faceV():busA;
  case 'b12':return busW(t);
  case 'b16':return (b>1.6&&b<1.9)?caio.position.clone().add(V(0,1,0)):busW(t);
  case 'b17':return (b>2.8&&b<3.9)?faceC():busW(t);
  case 'b19':return b<1.0?busW(t):faceL();
  case 'b20':return b<.9?faceL():busW(t);
  case 'b21':case 'b22':return faceL();
  }return busW(t);}
function estadoTeo(t){const [k,b]=batida(t);const P=POSE0();P.olhar=olharTeo(t);
  const hd=mirar(teo,P.olhar,.5);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.2);P.mCurve=0;P.browUp=.2;P.eyeOpen=.85;
  const ps=posTeo(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;P.agacha=ps.ag;P.cadeira=ps.onde==='adj'?1:0; // no banco: pés no assoalho, joelho dobrado
  if(ps.giro){P.giro=ps.giro;P.faceX=Math.max(P.faceX,.2*ps.giro/.6);}
  const pw=poderTeo(t);P.poder=pw;P.semPiscar=(t>=tCai()-.2&&t<tSolta())||k==='b8'||k==='b9';
  teo.updateMatrixWorld(true);const fr=(x,y,z)=>teo.localToWorld(V(x,y,z));
  if(ps.onde==='adj'){P.armR=[[0,fr(.13,.62,.32)]];P.armL=[[0,fr(-.13,.62,.32)]];}
  if(k==='b2'){P.eyeOpen=.62;P.browSad=.3;P.slouch=.2;P.roll=-.04;}
  if(k==='b3'){const s=sm((b-.3)/.3);P.eyeOpen=L(.65,1.05,s);P.browUp=L(.2,.95,s*(1-sm((b-1.8)/.6)));P.mOpen=.1*s*(1-sm((b-2.2)/.4));}
  if(k==='b4'){P.eyeOpen=.95;P.browUp=.4;P.mCurve=.1;}
  if(k==='b5'){P.armL=[[bt('b5',0),fr(-.12,.62,.32)],[bt('b5',.6),fr(-.1,1.22,.36)]];P.modeL='relax';if(b>.35)P.palmaL=V(0,0,1); // mão espalmada erguida para ela
    P.roll=-.06*sm(b/.6);P.bodyX=-.04*sm(b/.6);const s=pulso(b,.4,1.6);P.mCurve=L(.05,.4,s);P.eyeOpen=.9;P.browUp=.35;}
  if(k==='b6'){if(b>.9){const s=sm((b-.9)/.3);P.browDet=.6*s;P.browUp=.2+.3*s;P.eyeOpen=L(.9,1.05,s);P.mCurve=-.15*s;}}
  if(k==='b7'){P.eyeOpen=1.22;P.browUp=.95;P.mOpen=.12;P.mCurve=-.2;P.armR=[[0,fr(.3,.5,.1)]];P.armL=[[0,fr(-.3,.5,.1)]];P.modeR=P.modeL='grip';}
  if(k==='b8'){const s=sm((b-3.8)/.3);P.eyeOpen=L(1.1,1.28,s);P.browUp=.95;P.browSad=.6*s;P.mOpen=L(.1,.22,s);P.mCurve=-.35;}
  if(k==='b9'){P.eyeOpen=1.15;P.browUp=.9;P.browSad=.6;P.mOpen=.12;}
  if(k==='b10'){P.browDet=.7;P.eyeOpen=1.0;P.mCurve=-.2;P.armR=[[bt('b10',.2),fr(.13,.62,.32)],[bt('b10',.9),MACA.clone().add(ADJ0)]];P.modeR='grip';}
  if(k==='b11'){P.armR=[[0,MACA.clone().add(ADJ0)]];P.modeR='grip';const s=sm((b-1.2)/.4);P.browDet=L(.6,.95,s);P.browSad=L(.3,0,s);P.mCurve=-.3;P.eyeOpen=L(1,.9,s);P.nod=.05*s;
    if(ps.onde==='ext'){P.armR=[[0,'rest']];P.modeR='relax';P.slouch=.3*(1-sm((t-tSai())/1.2));}}
  if(k==='b12'){P.slouch=.18;P.eyeOpen=1.0;P.browDet=.6;P.mOpen=.08+.04*Math.sin(t*9);P.armR=[[0,'rest']];P.armL=[[0,'rest']];}
  // segurando o ônibus: braço direito esticado para o ônibus (palma para a frente), depois os dois
  const empurra=(s)=>{const f=faceT(),d=busW(t).sub(f).normalize();return f.clone().addScaledVector(d,.62).add(V(0,-.12,0)).addScaledVector(V(-d.z,0,d.x).normalize(),s*.12);};
  if(t>=tCai()-.25&&t<tSolta()+.3){const u=sm((t-tCai()+.25)/.3)*(1-sm((t-tSolta())/.4));
    P.armR=u>.01?[[0,empurra(1)]]:[[0,'rest']];P.modeR='empurra';if(t>B.b15+1.5){P.armL=[[0,empurra(-1)]];P.modeL='empurra';}
    P.browDet=.95;P.mCurve=-.35;P.eyeOpen=.92;P.mOpen=.05;P.bodyX=Math.sin(t*40)*(t>B.b15?3.5:2)*pw;}
  if(k==='b13'&&t<tCai()){P.eyeOpen=1.0;P.browDet=.6;P.mOpen=.12;P.breathe=.03*Math.sin(t*5);}
  if(k==='b15'){const s=sm(b/DB('b15'));P.eyeOpen=L(.92,.72,s);P.browSad=.6*s;P.browDet=.95;P.mCurve=-.45;P.mOpen=.04+.03*s;P.slouch=.12*s;}
  if(k>='b16'&&k<='b19'&&k.length===3){P.eyeOpen=.75;P.browSad=.55;P.browDet=.9;P.slouch=.15;}
  if(k==='b16'&&b>1.6&&b<1.9){P.pupX=.6;}
  if(k==='b17'&&b>2.8&&b<3.9){const s=sm((b-3.0)/.3);P.browUp=.2+.6*s;P.browSad=.7;P.eyeOpen=.85;}
  if(k==='b19'&&b>1.0){const s=sm((b-1.0)/.4);P.browDet=L(.9,.4,s);P.browSad=.7;P.mCurve=L(-.35,.05,s);}
  if(k==='b20'){P.eyeOpen=L(.75,.55,sm((b-1)/1.5));P.browSad=.7;P.browDet=.2;P.mCurve=.05;P.piscar=[bt('b20',1.3),bt('b20',2.6)];P.slouch=.3;P.mOpen=.08;}
  if(k==='b21'||k==='b22'){P.eyeOpen=.55;P.browSad=.7;P.slouch=.55;P.mOpen=.08;P.nod=-.1;P.piscar=[bt('b21',1.2),bt('b22',.5)];P.armR=[[0,fr(.2,.3,.25)]];P.armL=[[0,fr(-.2,.3,.25)]];}
  return P;}
// ---------- Lara ----------
const tLaraSai=()=>F.l03-1.6;                     // sai por último pela traseira
const LARA_EDGE=V(-1.25,.15,6.7);
const busTras=()=>{bus.updateMatrixWorld(true);return bus.localToWorld(V(0,1.05,4.75));};
function posLara(t){if(t<B.b11)return {p:PA(-2.45,1.25-.47*ESC_L,.05),ry:Math.PI,se:1,onde:'adj'};
  if(t<tLaraSai())return {p:V(0,-50,0),ry:0,se:0,onde:'fora'};
  if(t<tLaraSai()+1.0){const u=sm((t-tLaraSai())/1.0);const a=busTras();return {p:a.lerp(LARA_EDGE,u),ry:0,se:0,ag:1-u*.6,onde:'ext'};}
  const ryT=RY(LARA_EDGE,TEO_STOP);
  if(t<B.b21+.2)return {p:LARA_EDGE.clone(),ry:angL(0,ryT,sm((t-tLaraSai()-1.0)/.5)),se:0,ag:.4*(1-sm((t-tLaraSai()-1.0)/.4)),onde:'ext'};
  const u=sm((t-B.b21-.2)/2.4);const fim=TEO_STOP.clone().add(V(-.75,0,-.35));return {p:LARA_EDGE.clone().lerp(fim,u),ry:ryT,se:0,pa:u<.95?1:0,ph:t*9,ag:sm((t-B.b21-2.4)/.4)*.7,onde:'ext'};}
function estadoLara(t){const [k,b]=batida(t);const P=POSE0();const ps=posLara(t);P.senta=ps.se||0;P.cadeira=ps.onde==='adj'?1:0;P.agacha=ps.ag||0;P.passoAmp=ps.pa||0;P.passo=ps.ph||0;
  P.olhar=PA(-.5,1.1,-2.0);P.eyeOpen=.8;P.mCurve=.05;P.roll=.1;P.breathe=.01*Math.sin(t*2.1);
  lara.updateMatrixWorld(true);const fr=(x,y,z)=>lara.localToWorld(V(x,y,z));
  if(ps.onde==='adj'){P.armR=[[0,fr(.12,.55,.3)]];P.armL=[[0,fr(-.12,.55,.3)]];}
  if(k==='b2'||k==='b3'){P.olhar=PA(1,1.6,-6);P.eyeOpen=.7;}
  if(k==='b3'&&b>1.2)P.olhar=faceT();
  if(k==='b4'){P.olhar=b<.8?PA(1,1.6,-6):faceT();const s=sm((b-.9)/.3);P.eyeOpen=L(.75,1.25,s);P.browUp=L(.2,.95,s);P.mOpen=.12*s*(1-sm((b-3)/.5));P.roll=.1*(1-s);
    if(b>3.4){P.armL=[[bt('b4',3.4),fr(-.12,.55,.3)],[bt('b4',4.2),fr(-.25,1.15,.3)]];P.mCurve=.15;}}
  if(k==='b5'){P.olhar=faceT();P.armL=[[0,fr(-.25,1.15,.3)]];P.mCurve=.25;P.eyeOpen=.95;P.roll=0;}
  if(k==='b6'){P.olhar=b<1.2?faceT():PA(-1.5,1.0,-6);P.eyeOpen=1.1;P.browUp=.6;P.roll=0;}
  if(k==='b7'||k==='b8'){P.olhar=PA(-1.5,1.0,-6);P.eyeOpen=1.2;P.browUp=.9;P.browSad=.5;P.mOpen=.15;P.roll=0;}
  if(k==='b9'){P.olhar=adjBus.localToWorld(V(2.5,-.3,6));P.eyeOpen=1.15;P.browUp=.9;P.browSad=.7;P.mOpen=.1;P.roll=0;P.semPiscar=true;
    P.armL=[[bt('b9',3.6),fr(-.12,.55,.3)],[bt('b9',4.4),adjBus.localToWorld(V(-2.0,1.72,-.5))]];if(b>3.9)P.palmaL=V(-1,0,0);} // palma encostada no vidro (plano x=−1,96 do ônibus)
  if(ps.onde==='ext'){P.olhar=faceT();P.roll=0;P.eyeOpen=1.05;P.browUp=.6;P.browSad=.5;
    if(k==='b19'){P.mOpen=fala(t,'l03',.36);P.browUp=.9;P.eyeOpen=1.15;P.armR=[[0,fr(.2,1.05,.35)]];}
    if(k==='b20'&&b>1.4){P.olhar=busW(t);P.eyeOpen=1.2;P.browUp=.95;}
    if(k==='b21'||k==='b22'){P.browSad=.8;P.mOpen=.1;P.armR=P.armL=[[0,'rest']];if(t>B.b21+2.4){P.armR=[[0,faceT().add(V(.1,-.25,.15))]];P.modeR='palma';}}}
  return P;}
// ---------- Vargas e motorista ----------
const VAR_P=PA(.51,.58-.47*ESC_V*.92,-1.42),SOLD_P=PA(-.51,.58-.47*ESC_S*.92,-1.42);
function estadoVargas(t){const [k,b]=batida(t);const P=POSE0();P.oculosEsc=0;P.quepe=1;P.senta=1;P.mCurve=-.1;P.browDet=.35;P.eyeOpen=.75;P.breathe=.008*Math.sin(t*1.8);
  vargas.updateMatrixWorld(true);const fr=(x,y,z)=>vargas.localToWorld(V(x,y,z));P.olhar=PA(.2,1.0,-6);P.armR=[[0,fr(.15,.6,.3)]];P.armL=[[0,fr(-.15,.6,.3)]];
  if(k==='b6'||k==='b7'||k==='b8'||k==='b9'){P.eyeOpen=1.0;P.browUp=.4;P.browDet=.6;}
  if(k==='b10'||k==='b11'){const hd=mirar(vargas,faceT(),.9);P.faceX=hd.fx;P.faceY=hd.fy;}
  if(k==='b10'){P.olhar=null;P.pupX=-.3;P.pupY=0;P.mOpen=fala(t,'v04',.38);P.browDet=.9;P.eyeOpen=.95;const ap=faceV().lerp(faceT(),.42).add(V(0,-.12,0));P.armR=[[bt('b10',.4),fr(.15,.6,.3)],[bt('b10',.9),ap]];P.modeR='aponta';} // R2.2: olhar fixo para a esquerda da tela (onde está o Téo), os dois olhos iguais
  if(k==='b11'){P.olhar=faceT();P.browDet=.9;P.mOpen=b<1.4?.1:0;P.armR=[[bt('b11',2.0),fr(.05,1.05,-.25)],[bt('b11',2.5),fr(.1,.95,-.55)]];P.modeR='palma';}
  return P;}
function estadoSold(t){const [k,b]=batida(t);const P=POSE0();P.quepe=1;P.oculosEsc=0;P.senta=1;P.eyeOpen=.7;P.browDet=.15;P.mCurve=-.05;P.olhar=PA(-.4,1.0,-6);
  sold.updateMatrixWorld(true);const fr=(x,y,z)=>sold.localToWorld(V(x,y,z));P.armR=[[0,fr(.18,.85,.42)]];P.armL=[[0,fr(-.18,.85,.42)]];P.modeR=P.modeL='grip';return P;}
// ---------- Caio e moto ----------
const MOTO_STOP=V(-2.1,0,10.2),CAIO_EDGE=V(-.55,.18,6.45);
const tMoto=()=>B.b16+.3,tMotoP=()=>B.b16+3.0;
function estadoMoto(t){if(t<tMoto()){const z=carZ(t)+18;return {p:V(.1,0,z),ry:0,lean:0};}
  const u=cl((t-tMoto())/(tMotoP()-tMoto())),e=1-Math.pow(1-u,2.2);const z=L(carZ(t)+18,MOTO_STOP.z,e);const x=L(.1,MOTO_STOP.x,sm(u*1.6))+.25*Math.sin(u*9)*(1-u);
  return {p:V(x,0,z),ry:-1.1*sm((u-.75)/.25),lean:.25*sm((u-.7)/.2)*(1-sm((u-.95)/.05))};}
const tDesce=()=>B.b17+.2,tChega=()=>B.b17+2.4;
function posCaio(t){const m=estadoMoto(t);
  // nota 5.2 (motoqueiro invertido): a moto anda para −z e o boneco olha para +z com ry=0 → Caio gira π para olhar para o guidão
  if(t<tDesce())return {p:m.p.clone().add(V(0,.18,.3).applyAxisAngle(V(0,1,0),m.ry)),ry:m.ry+Math.PI,ag:.75,moto:true};
  if(t<tChega()){const u=sm((t-tDesce()-.3)/1.8),a=m.p.clone().add(V(.55,.18,0));return {p:a.lerp(CAIO_EDGE,u),ry:angL(m.ry+Math.PI,Math.PI,sm((t-tDesce())/.5)),ag:sm((t-tChega()+.4)/.4),pa:u>0&&u<1?1:0,ph:t*10};}
  if(t<B.b20+.5)return {p:CAIO_EDGE.clone(),ry:Math.PI-.15,ag:1};
  return {p:CAIO_EDGE.clone(),ry:angL(Math.PI-.15,RY(CAIO_EDGE,TEO_STOP),sm((t-B.b20-1.5)/.6)),ag:1-sm((t-B.b20-.5)/.8)};}
function estadoCaio(t){const [k,b]=batida(t);const P=POSE0();const ps=posCaio(t);P.agacha=ps.ag||0;P.passoAmp=ps.pa||0;P.passo=ps.ph||0;
  caio.updateMatrixWorld(true);const fr=(x,y,z)=>caio.localToWorld(V(x,y,z));P.olhar=busW(t);P.eyeOpen=1.0;P.browDet=.6;P.browSad=.4;P.mCurve=-.2;
  if(ps.moto){moto.updateMatrixWorld(true);P.olhar=busW(t);P.armR=[[0,moto.localToWorld(V(.3,1.05,-.55))]];P.armL=[[0,moto.localToWorld(V(-.3,1.05,-.55))]];P.modeR=P.modeL='grip';}
  if(k==='b17'&&t>tChega()-.3){P.olhar=faceT();P.mOpen=fala(t,'c07',.4);P.browUp=.6;}
  if(t>=tR0()&&t<tLaraSai()+1.1){const ph=((t-tR0())/dtR())%1;const baixo=busTras().lerp(CAIO_EDGE,.35),alto=fr(0,.9,.3);
    const u=sm(ph<.5?ph/.5:1-(ph-.5)/.5);P.armR=[[0,baixo.clone().lerp(alto,u).add(V(.12,0,0))]];P.armL=[[0,baixo.clone().lerp(alto,u).add(V(-.12,0,0))]];P.modeR=P.modeL='grip';P.olhar=baixo;P.mOpen=.06+.05*u;P.slouch=.25;}
  if(t>=B.b20+.5){P.olhar=b<2.2?busW(t):faceT();P.eyeOpen=1.1;P.browUp=.7;}
  return P;}
// ---------- resgate dos 38 ----------
const tR0=()=>tChega()+.6,dtR=()=>(tLaraSai()-.5-tR0())/NPAS;
const nSaiu=t=>t<tR0()?0:Math.min(NPAS,Math.floor((t-tR0())/dtR())+1);
const SLOT=i=>{const c=i%7,r_=Math.floor(i/7);return V(-2.55+c*.42+(r_%2)*.2,.0,11.0+r_*.75);};
function poePassageiros(t){const bt_=busTras();let n=0;
  for(let i=0;i<NPAS;i++){const t0=tR0()+i*dtR();const e=t-t0;if(e<0||t>=B.b23){poePas(i,null);continue;}n++;
    let p,ry=0,inc=0;const edge=V(-1.05+((i%3)-1)*.2,0,6.6);
    if(e<.7){const u=sm(e/.7);p=bt_.clone().lerp(edge,u);p.y=L(bt_.y-.6,0,u);inc=-.5*(1-u);ry=Math.PI;}
    else{const u=sm((e-.7)/2.6);p=edge.clone().lerp(SLOT(i),u);ry=u<1?RY(edge,SLOT(i)):Math.PI+(i%5-2)*.15;}
    poePas(i,p,ry,1.0+(i%4)*.05,inc);}
  // três rostos nas janelas do ônibus inclinado (b9, plano de dentro)
  for(let j=0;j<3;j++){const i=NPAS+j;if(lugar(t)==='adjB'){const p=adjBus.localToWorld(V(-2.45,.75,-2.2+j*1.6-(j>0?.6:0)));poePas(i,p,Math.PI/2*.3,1.05,adjBus.rotation.x);}else poePas(i,null);}
  // passageiros sentados no ônibus colado ao carro (b2–b8): dois na frente e dois atrás da Lara
  for(let j=0;j<4;j++){const i=NPAS+3+j;if(lugar(t)==='adj'&&t<B.b9){const p=adjBus.localToWorld(V(j%2?-3.1:-2.45,.75,[-1.8,-1.8,1.8,2.7][j]));poePas(i,p,Math.PI,1.0,0);}else poePas(i,null);}
  pasCorpo.instanceMatrix.needsUpdate=pasCab.instanceMatrix.needsUpdate=pasOl.instanceMatrix.needsUpdate=true;
  busU.uVazio.value=t<tR0()?0:Math.min(1,(t-tR0())/(tLaraSai()+.6-tR0()));return n;}
