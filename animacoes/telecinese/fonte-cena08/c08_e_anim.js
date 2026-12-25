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
// chão: pista y=0, calçada (borda a LARG/2−1,1 do eixo) y=.18. Ponte mais larga (nota 58.6): o Téo fica na calçada, 1 m mais para fora que no gancho
const CALC=LARG/2-1.1,chao=x=>.18*sm((Math.abs(x)-CALC+.12)/.2);
const TEO_STOP=V(3.5,.18,8.2);                // onde o gancho mostra o Téo (na calçada)
// nota 52.6 (atravessou a porta): a porta abre TODA (1,5 rad) antes do Téo se mexer; já de pé ele a empurra de volta (mão na beira) antes de correr para −z, senão a folha fica no caminho
function portaCarro(t){const a=1.5*sm((t-B.b11-2.0)/.6);const e=t-B.b11-2.8;return a-1.25*sm((e-1.15)/.75);} // fecha em 0,75 s (mão dele acompanha a beira)
const tSai=()=>B.b11+2.8,tRun0=()=>B.b12+.2,tRun1=()=>BF.b12-.4;
const DOOR_P=t=>V(1.55,0,carZ(t)).add(V(.8*ESC_CAR+.15,0,-.25*ESC_CAR+.55*ESC_CAR));
const FORA_D=V(.75,0,.5); // de pé fora do carro: 1,46 m da dobradiça (folha 1,28 m), a porta fecha na frente dele sem varrer o corpo (checa-colisao 52,0)
const noChao=p=>{p.y=chao(p.x);return p;};
function posTeo(t){const [k,b]=batida(t);
  if(t<tSai()){const vira=k==='b4'?sm((b-3.4)/.6):k==='b5'?1:0; // b4–b5: vira o tronco para a janela da esquerda (para a Lara)
    if(k==='b11'&&b>=2.6)return {p:CARP(t).add(V(.5,.57-.47*ESC,.3)),ry:Math.PI,se:1,cd:1,ag:.9,pa:0,ph:0,onde:'ext'}; // plano de fora: ainda sentado, a porta abrindo
    return {p:PA(.5,.57-.47*ESC,.27),ry:Math.PI+.15*vira,giro:.6*vira,se:1,ag:0,pa:0,ph:0,onde:'adj'};} // nota 17.7: sentado, vira só tronco e cabeça (quadril fica no banco)
  // nota 51.8 (porta e Téo voando): sai SENTADO até a beira do banco (pernas para fora pela porta), põe os pés no chão, levanta abaixando a cabeça sob o teto, vira e corre
  if(t<tRun0()){const e=t-tSai(),sy=.57-.47*ESC;
    const s0=CARP(t).add(V(.5,sy,.3)),s1=CARP(t).add(V(1.05,sy,.4)),fora=noChao(DOOR_P(t).add(FORA_D));
    if(e<.5){const u=sm(e/.5);return {p:s0.lerp(s1,u),ry:angL(Math.PI,Math.PI/2,u),se:1,cd:1,ag:.9,pa:0,ph:0,onde:'ext'};} /* cabeça abaixada: o carro de fora é menor que o set de dentro */
    if(e<1.3){const u=sm((e-.5)/.8);const p=s1.clone().lerp(fora,u);p.y=L(s1.y,fora.y,sm((e-.5)/.6));return {p,ry:Math.PI/2,se:1-u,cd:1-u,ag:Math.max(.9*(1-u/.5),.55*Math.sin(Math.PI*u)),pa:0,ph:0,onde:'ext',mao:1-sm((e-1.1)/.2)};}
    const u=sm((e-1.25)/.7);return {p:fora,ry:angL(Math.PI/2,Math.PI+.12,u),se:0,ag:0,pa:.6*u,ph:(t-tSai())*9.5,onde:'ext'};}
  if(t<tRun1()){const u=(t-tRun0())/(tRun1()-tRun0()),a=noChao(DOOR_P(t).add(FORA_D));const e=u<.85?u/.85*.92:.92+.08*sm((u-.85)/.15);
    return {p:noChao(a.lerp(TEO_STOP,e)),ry:Math.PI+.12,se:0,ag:0,pa:u<.9?1:1-sm((u-.9)/.1),ph:(t-tRun0())*9.5,onde:'ext'};}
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
  case 'b1':case 'b2':{const u=k==='b1'?0:sm((b-(DB('b2')-1.2))/.5);return PA(-.79,1.05,-.6).lerp(faceL(),u);}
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
  const ps=posTeo(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;P.agacha=ps.ag;P.cadeira=ps.onde==='adj'?1:(ps.cd||0); // no banco: pés no assoalho, joelho dobrado
  if(ps.giro){P.giro=ps.giro;P.faceX=Math.max(P.faceX,.2*ps.giro/.6);}
  const pw=poderTeo(t);P.poder=pw;P.semPiscar=(t>=tCai()-.2&&t<tSolta())||k==='b8'||k==='b9';
  teo.updateMatrixWorld(true);const fr=(x,y,z)=>teo.localToWorld(V(x,y,z));
  if(ps.onde==='adj'){P.armR=[[0,fr(.13,.62,.32)]];P.armL=[[0,fr(-.13,.62,.32)]];}
  if(k==='b2'){P.eyeOpen=.62;P.browSad=.3;P.slouch=.2;P.roll=-.04;}
  if(k==='b3'){const s=sm((b-.3)/.3);P.eyeOpen=L(.65,1.05,s);P.browUp=L(.2,.95,s*(1-sm((b-1.8)/.6)));P.mOpen=.1*s*(1-sm((b-2.2)/.4));}
  if(k==='b4'){P.eyeOpen=.95;P.browUp=.4;P.mCurve=.1;}
  if(k==='b5'){P.armL=[[bt('b5',0),fr(-.12,.62,.32)],[bt('b5',.6),fr(-.1,1.22,.36)]];P.modeL='relax';P.palmaL=V(0,0,1); // mão espalmada erguida para ela
    P.roll=-.06*sm(b/.6);P.bodyX=-.04*sm(b/.6);const s=pulso(b,.4,1.6);P.mCurve=L(.05,.4,s);P.eyeOpen=.9;P.browUp=.35;}
  if(k==='b6'){if(b>.9){const s=sm((b-.9)/.3);P.browDet=.6*s;P.browUp=.2+.3*s;P.eyeOpen=L(.9,1.05,s);P.mCurve=-.15*s;}}
  if(k==='b7'){P.eyeOpen=1.22;P.browUp=.95;P.mOpen=.12;P.mCurve=-.2;P.armR=[[0,fr(.3,.5,.1)]];P.armL=[[0,fr(-.3,.5,.1)]];P.modeR=P.modeL='grip';}
  if(k==='b8'){const s=sm((b-3.8)/.3);P.eyeOpen=L(1.1,1.28,s);P.browUp=.95;P.browSad=.6*s;P.mOpen=L(.1,.22,s);P.mCurve=-.35;}
  if(k==='b9'){P.eyeOpen=1.15;P.browUp=.9;P.browSad=.6;P.mOpen=.12;}
  if(k==='b10'){P.browDet=.7;P.eyeOpen=1.0;P.mCurve=-.2;P.armR=[[bt('b10',.2),fr(.13,.62,.32)],[bt('b10',.9),MACA.clone().add(ADJ0)]];P.modeR='grip';}
  if(k==='b11'){P.armR=[[0,MACA.clone().add(ADJ0)]];P.modeR='grip';const s=sm((b-1.2)/.4);P.browDet=L(.6,.95,s);P.browSad=L(.3,0,s);P.mCurve=-.3;P.eyeOpen=L(1,.9,s);P.nod=.05*s;
    if(ps.onde==='ext'){const e=t-tSai(),ts=tSai();COMBOIO.porta.updateMatrixWorld(true);const beira=COMBOIO.porta.localToWorld(V(.08,.62,1.0));
      // mãos interpolam (antes trocavam de pose num quadro em 51,1 · 51,5 · 51,9): sentado → mão na BEIRA livre da porta (segura e empurra) → solta para o lado
      P.armR=[[ts+.3,fr(.13,.62,.32)],[ts+.8,beira],[ts+1.3,beira],[ts+1.95,'rest']];P.armL=[[ts+.55,fr(-.13,.62,.32)],[ts+1.15,'rest']];P.modeR=e>.7&&e<1.35?'grip':'relax';
      P.slouch=.3*(1-sm(e/1.2))+(.35+.3*(ps.ag||0))*sm((e-.3)/.3)*(1-sm((e-1.2)/.4));}} // mão na beira da porta ao levantar
  if(k==='b12'){P.slouch=.18;P.eyeOpen=1.0;P.browDet=.6;P.mOpen=.08+.04*Math.sin(t*9);if(t>tSai()+1.95)P.armR=[[0,'rest']];P.armL=[[0,'rest']];}
  // segurando o ônibus: braço direito esticado para o ônibus (palma para a frente), depois os dois
  const empurra=(s)=>{const f=faceT(),d=busW(t).sub(f).normalize();return f.clone().addScaledVector(d,.62).add(V(0,-.12,0)).addScaledVector(V(-d.z,0,d.x).normalize(),s*.12);};
  if(t>=tCai()-.45&&t<tSolta()+.85){const u=sm((t-tCai()+.45)/.5)*(1-sm((t-tSolta())/.6));
    P.armR=t<tSolta()?[[tCai()-.45,'rest'],[tCai()+.1,empurra(1)]]:[[tSolta(),empurra(1)],[tSolta()+.85,'rest']];P.modeR=u>.3?'empurra':'relax';P.poloR=V(1,-.7,-.2);P.poloL=V(-1,-.7,-.2); /* nota 78.2: polo do cotovelo para fora/baixo */ if(t>B.b15+1.3){P.armL=t<tSolta()?[[B.b15+1.3,'rest'],[B.b15+2.2,empurra(-1)]]:[[tSolta(),empurra(-1)],[tSolta()+.85,'rest']];P.modeL=t>B.b15+1.8&&u>.3?'empurra':'relax';}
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
const tLaraSai=()=>F.l03-1.6;                     // sai por último pela porta traseira, com a mão do Caio
const LARA_EDGE=V(-1.15,0,6.75);
function posLara(t){if(t<B.b11)return {p:PA(-2.45,1.25-.47*ESC_L,.05),ry:Math.PI,se:1,onde:'adj'};
  if(t<B.b18+5.3)return {p:V(0,-50,0),ry:0,se:0,onde:'fora'};
  if(t<tLaraSai()){const {A}=pontosSaida();bus.updateMatrixWorld(true);const w=bus.localToWorld(V(.32,PORTA_T.y0+.02,2.45));return {p:w.lerp(A,sm((t-tLaraSai()+.6)/.6)),ry:0,se:0,onde:'ext'};} // já espera dentro, ao lado da porta, desde o começo do plano (antes surgia do nada em 97,37)
  const e=t-tLaraSai();
  if(e<AJ.fim){const r=saida(e,LARA_EDGE,true);return {p:r.p,ry:r.ry,se:0,ag:r.ag||0,onde:'ext',mao:r.a};}
  const ryT=RY(LARA_EDGE,TEO_STOP);
  if(t<B.b21+.2)return {p:LARA_EDGE.clone(),ry:angL(.35,ryT,sm((e-AJ.fim)/.5)),se:0,ag:0,onde:'ext'};
  const u=sm((t-B.b21-.2)/2.4);const fim=noChao(TEO_STOP.clone().add(V(-.3,0,-.6)));const p=LARA_EDGE.clone().lerp(fim,u).add(V(0,0,.55*Math.sin(Math.PI*u)));noChao(p);const ryF=angL(ryT,RY(p,posTeo(t).p),sm((t-B.b21-2.0)/.5));return {p,ry:ryF,se:0,pa:sm(u/.06)*(1-sm((u-.9)/.1)),ph:t*9,ag:sm((t-B.b21-2.4)/.4)*.7,onde:'ext'};}
function estadoLara(t){const [k,b]=batida(t);const P=POSE0();const ps=posLara(t);P.senta=ps.se||0;P.cadeira=ps.onde==='adj'?1:(ps.cd||0);P.agacha=ps.ag||0;P.passoAmp=ps.pa||0;P.passo=ps.ph||0;
  P.olhar=PA(-.5,1.1,-2.0);P.eyeOpen=.8;P.mCurve=.05;P.roll=.1;P.breathe=.01*Math.sin(t*2.1);
  lara.updateMatrixWorld(true);const fr=(x,y,z)=>lara.localToWorld(V(x,y,z));
  if(ps.onde==='adj'){P.armR=[[0,fr(.13,.6,.18)]];P.armL=[[0,fr(-.13,.6,.18)]];}
  if(k==='b2'||k==='b3'){P.olhar=PA(1,1.6,-6);P.eyeOpen=.7;}
  if(k==='b3'&&b>1.2)P.olhar=faceT();
  if(k==='b4'){P.olhar=b<.8?PA(1,1.6,-6):faceT();const s=sm((b-.9)/.3);P.eyeOpen=L(.75,1.25,s);P.browUp=L(.2,.95,s);P.mOpen=.12*s*(1-sm((b-3)/.5));P.roll=.1*(1-s);
    if(b>3.4){P.armL=[[bt('b4',3.4),fr(-.13,.6,.18)],[bt('b4',4.2),fr(-.25,1.15,.3)]];P.mCurve=.15;}}
  if(k==='b5'){P.olhar=faceT();P.armL=[[0,fr(-.25,1.15,.3)]];P.mCurve=.25;P.eyeOpen=.95;P.roll=0;}
  if(k==='b6'){P.olhar=b<1.2?faceT():PA(-1.5,1.0,-6);P.eyeOpen=1.1;P.browUp=.6;P.roll=0;}
  if(k==='b7'||k==='b8'){P.olhar=PA(-1.5,1.0,-6);P.eyeOpen=1.2;P.browUp=.9;P.browSad=.5;P.mOpen=.15;P.roll=0;}
  if(k==='b9'){const vb=sm((b-4.3)/1.1);P.olhar=adjBus.localToWorld(V(2.5,-.3,6)).lerp(adjBus.localToWorld(V(-5,1.4,7)),vb); // nota 43.8: em câmera lenta ela vira do vazio para o carro do Téo
    P.breathe=.022*Math.sin(b*4.2);P.mOpen=.1+.1*pulso(b,4.9,.9);P.browSad=.7+.2*vb;P.nod=-.05*vb;P.shrug=.4*pulso(b,3.5,1.2);P.eyeOpen=1.15;P.browUp=.9;P.browSad=.7;P.mOpen=.1;P.roll=0;P.semPiscar=true;
    P.armL=[[bt('b9',3.3),fr(-.13,.6,.18)],[bt('b9',3.95),fr(-.28,.98,.12)],[bt('b9',4.55),adjBus.localToWorld(V(-2.0,1.72,-.5))],[bt('b9',DB('b9')),adjBus.localToWorld(V(-2.0,1.64,-.42))]];if(b>4.5)P.palmaL=V(-1,0,0);} // palma encostada (só quando chega ao vidro: a mão espalma ao tocar) no vidro (plano x=−1,96 do ônibus)
  if(ps.onde==='ext'){P.olhar=faceT();P.roll=0;P.eyeOpen=1.05;P.browUp=.6;P.browSad=.5;
    // mão no Caio: entra e sai por peso (sem troca de pose num quadro). Chaves [[t−w,A],[t+1−w,B]] = mistura A→B com peso w
    {const e=t-tLaraSai(),w=sm((e-AJ.s+.5)/.5)*(1-sm((e-AJ.fim)/.4));const base=(k==='b19'||e>.5&&e<AJ.fim+.45)?fr(.2,1.05,.35):'rest';
     if(w>.001&&e<AJ.fim+.45){const m=maoAjuda(Math.min(t,tLaraSai()+AJ.fim+.15))||fr(.2,1.0,.4);P.armR=[[t-w,base],[t+1-w,m]];P.armL=[[t-w,'rest'],[t+1-w,fr(-.14,1.0,.32)]];if(w>.6)P.modeR='grip';}
     else if(k==='b19')P.armR=[[0,base]];}
    if(ps.mao>0)P.olhar=faceC();
    if(k==='b19'){P.mOpen=fala(t,'l03',.36);P.browUp=.9;P.eyeOpen=1.15;}
    if(k==='b20'&&b>1.4){P.olhar=busW(t);P.eyeOpen=1.2;P.browUp=.95;}
    if(k==='b21'||k==='b22'){P.browSad=.8;P.mOpen=.1;P.armR=P.armL=[[0,'rest']];if(t>B.b21+2.2){P.armR=[[B.b21+2.2,'rest'],[B.b21+2.8,faceT().add(V(.1,-.25,.15))]];P.modeR='palma';}}}
  return P;}
// ---------- Vargas e motorista ----------
const VAR_P=PA(.51,.58-.47*ESC_V*.92,-1.42),SOLD_P=PA(-.51,.58-.47*ESC_S*.92,-1.42);
function estadoVargas(t){const [k,b]=batida(t);const P=POSE0();P.oculosEsc=0;P.quepe=1;P.senta=1;P.mCurve=-.1;P.browDet=.35;P.eyeOpen=.75;P.breathe=.008*Math.sin(t*1.8);
  vargas.updateMatrixWorld(true);const fr=(x,y,z)=>vargas.localToWorld(V(x,y,z));P.olhar=PA(.2,1.0,-6);P.armR=[[0,fr(.15,.6,.3)]];P.armL=[[0,fr(-.15,.6,.3)]];
  if(k==='b6'||k==='b7'||k==='b8'||k==='b9'){P.eyeOpen=1.0;P.browUp=.4;P.browDet=.6;}
  if(k==='b10'||k==='b11'){const hd=mirar(vargas,faceT(),.9);P.faceX=hd.fx;P.faceY=hd.fy;}
  P.giro=VGIRO;if(VGIRO>.05)P.faceX=Math.max(P.faceX,.2*VGIRO/.75);
  if(k==='b10'){P.olhar=null;P.pupX=-.3;P.pupY=0;P.mOpen=fala(t,'v04',.38);P.browDet=.9;P.eyeOpen=.95;const ap=PA(.3,1.75,-.6).add(V(0,.03*Math.sin(t*9)*sm((b-1.2)/.3),.04*Math.sin(t*9)*sm((b-1.2)/.3)));P.armR=[[bt('b10',.35),fr(.15,.6,.3)],[bt('b10',.85),fr(.22,1.25,.32)],[bt('b10',1.25),fr(.3,1.62,.05)],[bt('b10',1.65),ap]]; /* nota 46.2: o braço sobe na frente do peito e passa POR CIMA do encosto, nunca atravessa */P.modeR='aponta';P.poloR=V(1,.1,.3);} /* mão pelo vão entre os bancos, por cima do encosto (não atravessa o apoio de cabeça) */ // R2.2: olhar fixo para a esquerda da tela (onde está o Téo), os dois olhos iguais
  if(k==='b11'){P.olhar=faceT();P.browDet=.9;P.mOpen=b<1.4?.1:0;P.armR=[[0,PA(.3,1.75,-.6)],[bt('b11',2.0),PA(.3,1.78,-.55)],[bt('b11',2.5),PA(.35,1.75,-.3)]];P.modeR='palma';P.poloR=V(1,.1,.3);}
  return P;}
function estadoSold(t){const [k,b]=batida(t);const P=POSE0();P.quepe=1;P.oculosEsc=0;P.senta=1;P.eyeOpen=.7;P.browDet=.15;P.mCurve=-.05;P.olhar=PA(-.4,1.0,-6);
  sold.updateMatrixWorld(true);const fr=(x,y,z)=>sold.localToWorld(V(x,y,z));P.armR=[[0,fr(.18,.85,.42)]];P.armL=[[0,fr(-.18,.85,.42)]];P.modeR=P.modeL='grip';return P;}
// ---------- Caio e moto ----------
const MOTO_STOP=V(-2.1,0,10.2),CAIO_EDGE=V(-.3,0,6.45);
const tMoto=()=>B.b16+.3,tMotoP=()=>B.b16+3.0;
function estadoMoto(t){if(t<tMoto()){const z=carZ(t)+18;return {p:V(0,0,z),ry:0,lean:0};}
  const u=cl((t-tMoto())/(tMotoP()-tMoto())),e=(u<.15?u*u/.3:u<.6?.075+u-.15:.525+u-.6-(u-.6)**2/.8)/.725; /* trapézio: acelera 0,4 s, ~60 km/h, freia derrapando 1,1 s */const z=L(carZ(t)+18,MOTO_STOP.z,e);const x=L(0,MOTO_STOP.x,sm((z>carZ(t)+8?0:(carZ(t)+8-z)/12)))+.25*Math.sin(u*9)*(1-u)*sm((carZ(t)+8-z)/2);
  return {p:V(x,0,z),ry:-1.1*sm((u-.75)/.25),lean:.25*sm((u-.7)/.2)*(1-sm((u-.95)/.05))};}
const tDesce=()=>B.b17+.2,tChega=()=>B.b17+2.4;
// porta traseira: Caio agarra a alavanca (b17+3,6), dá 2 trancos (presa) e no 3º ela abre (b18+0,25)
const tAgarra=()=>B.b17+3.6,tAbre=()=>B.b18+.25,tSoltaPorta=()=>tAbre()+.4;
const tranco=t=>pulso(t-B.b17,4.15,.45)+pulso(t-B.b17,4.95,.45)+pulso(t-B.b18,-.15,.4);
function portaAng(t){if(t<tAbre())return -.07*tranco(t);const u=cl((t-tAbre())/.75);return -1.45*(1-Math.pow(1-u,3))-.06*Math.sin(u*Math.PI)*0+.05*Math.sin(Math.max(0,t-tAbre()-.75)*5)*Math.exp(-Math.max(0,t-tAbre()-.75)*3);}
const macaneta=()=>{portaT.updateMatrixWorld(true);return portaT.localToWorld(MACA_T.clone());};
function posCaio(t){const m=estadoMoto(t);
  // nota 5.2 (motoqueiro invertido): a moto anda para −z e o boneco olha para +z com ry=0 → Caio gira π para olhar para o guidão
  if(t<tDesce())return {p:m.p.clone().add(V(0,.18,.3).applyAxisAngle(V(0,1,0),m.ry)),ry:m.ry+Math.PI,ag:.75,moto:true};
  const ryP=RY(CAIO_EDGE,V(-.97,0,5.7));
  if(t<tChega()){const u=sm((t-tDesce()-.3)/1.8),a=m.p.clone().add(V(.55,0,0));const d=sm((t-tDesce())/.5),sobre=m.p.clone().add(V(0,.18,.3).applyAxisAngle(V(0,1,0),m.ry));return {p:sobre.lerp(a.lerp(CAIO_EDGE,u),d),ry:angL(m.ry+Math.PI,ryP,sm((t-tDesce())/.5)),ag:.75*(1-d),pa:sm(u/.08)*(1-sm((u-.9)/.1)),ph:t*10};}
  if(t<B.b20+.5){const p=CAIO_EDGE.clone();let ag=0;
    // trancos na porta: corpo vai para trás junto
    if(t<tAbre()+.8)p.z+=.12*tranco(t)+.28*sm((t-tAbre())/.35)*(1-sm((t-tAbre()-.4)/.4));
    // cada pessoa que ele ajuda: abaixa um pouco ao alcançar, dá um passo para trás ao puxar, volta
    const h=ajudaAtual(t);if(h){const e=h.e;ag=.28*pulso(e,AJ.s-.05,AJ.p-AJ.s+.35);{const pu=sm((e-AJ.r)/(AJ.p-AJ.r))*(1-sm((e-AJ.p)/(AJ.fim-AJ.p+.25)));p.z+=.1*pu;p.x+=.32*pu;} /* recua para o lado (+x), fora do caminho de quem desce: a mão da pessoa não entra no tronco dele */p.x+=-.06*sm((e-AJ.s)/.2)*(1-sm((e-AJ.p)/.3));}
    return {p,ry:ryP,ag};}
  return {p:CAIO_EDGE.clone(),ry:angL(ryP,RY(CAIO_EDGE,TEO_STOP),sm((t-B.b20-1.5)/.6)),ag:0};}
function estadoCaio(t){const [k,b]=batida(t);const P=POSE0();const ps=posCaio(t);P.agacha=ps.ag||0;P.passoAmp=ps.pa||0;P.passo=ps.ph||0;
  caio.updateMatrixWorld(true);const fr=(x,y,z)=>caio.localToWorld(V(x,y,z));P.olhar=busW(t);P.eyeOpen=1.0;P.browDet=.6;P.browSad=.4;P.mCurve=-.2;
  P.poloR=V(1,-.6,-.35);P.poloL=V(-1,-.6,-.35); // nota 78.2: cotovelos para fora/baixo, nunca para dentro
  moto.updateMatrixWorld(true);
  if(ps.moto){P.olhar=busW(t);P.armR=[[0,moto.localToWorld(V(.3,1.05,-.55))]];P.armL=[[0,moto.localToWorld(V(-.3,1.05,-.55))]];P.modeR=P.modeL='grip';}
  else if(t<tDesce()+.75){P.armR=[[tDesce(),moto.localToWorld(V(.3,1.05,-.55))],[tDesce()+.35,moto.localToWorld(V(.55,.95,-.15))],[tDesce()+.75,'rest']];P.armL=[[tDesce(),moto.localToWorld(V(-.3,1.05,-.55))],[tDesce()+.35,moto.localToWorld(V(-.5,.95,-.15))],[tDesce()+.75,'rest']];} // solta o guidão interpolando, por fora do corpo // solta o guidão interpolando
  if(k==='b17'&&t>tChega()-.3){P.olhar=faceT();P.mOpen=fala(t,'c07',.4);P.browUp=.6;}
  // porta: estende a mão (0,4 s), agarra a alavanca, trancos (dentes cerrados), abre e solta no meio do giro
  if(t>=tAgarra()-.45&&t<tSoltaPorta()+.4){const mc=macaneta();const u=sm((t-tAgarra()+.45)/.45),fora=1-sm((t-tSoltaPorta())/.4);
    const alvo=fr(.2,.95,.45).lerp(mc,fora);P.armR=t<tAgarra()?[[tAgarra()-.45,'rest'],[tAgarra(),mc]]:[[0,alvo]];P.modeR=u>.95&&fora>.5?'grip':'relax';
    if(t>tAgarra()+.3){const mL=mc.clone().add(V(.08,-.1,.08));P.armL=t<tAgarra()+.8?[[tAgarra()+.3,'rest'],[tAgarra()+.8,mL]]:[[0,fr(-.25,.95,.45).lerp(mL,fora)]];P.modeL=t>tAgarra()+.7?'grip':'relax';}
    P.olhar=mc;P.browDet=.9;P.mCurve=-.35;P.mOpen=Math.max(P.mOpen,.05);P.slouch=(.15+.25*tranco(t))*u*fora;}
  // resgate: mão direita na mão da pessoa (mesma função de posição para os dois), mão esquerda no antebraço/cotovelo dela
  const h=ajudaAtual(t);
  // base = onde a mão já está: enquanto solta a porta, a pose da porta (sem salto quando o primeiro resgate começa por cima dela)
  {const sai=t<tSoltaPorta()+.4?1-sm((t-tSoltaPorta())/.4):0,mc=macaneta();const neutro=fr(.2,.95,.45).lerp(mc,sai),neutroL=fr(-.25,.95,.45).lerp(mc.clone().add(V(.08,-.1,.08)),sai);let aR=V(),aL=V(),wR=0,wL=0;
   // do mais novo para o mais antigo: quem está sendo segurado agora (mais antigo) fica por cima, então a mão não deriva para o próximo antes de soltar
   for(const q of ajudas(t).sort((a,b)=>a.e-b.e)){const ida=sm((q.e-AJ.s+.5)/.5),volta=1-sm((q.e-AJ.p)/.35),w=ida*volta,wl=sm((q.e-AJ.s+.6)/.6)*volta;
     aR.lerp(q.mao.clone().sub(neutro),w);aL.lerp(q.cot.clone().sub(neutroL),wl);wR=Math.max(wR,w);wL=Math.max(wL,wl);}
   if(wR>.001||h){P.armR=[[0,neutro.clone().add(aR)]];P.armL=[[0,neutroL.clone().add(aL)]];P.modeR=P.modeL=wR>.9?'grip':'relax';}}
  if(h){const e=h.e;
    P.olhar=h.rosto;P.browDet=.7;P.browSad=.3;P.mCurve=-.1+.25*sm((e-AJ.p)/.3);P.mOpen=.06+.05*pulso(e,AJ.r,.5);P.slouch=.3*pulso(e,AJ.s-.1,.6)-.15*pulso(e,AJ.r,AJ.p-AJ.r+.2);}
  else if(t>tSoltaPorta()+.4&&t<tLaraSai()+AJ.fim+1.0){const T=tLaraSai()+AJ.fim+.2;P.armR=[[T,fr(.2,.95,.45)],[T+.6,'rest']];P.armL=[[T,fr(-.25,.95,.45)],[T+.6,'rest']];if(t<tLaraSai()+AJ.fim)P.olhar=V(-.97,1.2,5.6);} // depois da Lara, os braços descem interpolando // pronto para o próximo
  if(t>=B.b20+.5){P.olhar=b<2.2?busW(t):faceT();P.eyeOpen=1.1;P.browUp=.7;}
  // gritando para o Téo com a mão na porta (c07): vira o tronco e a cabeça por cima do ombro, quadril para a porta
  if(k==='b17'&&t>tChega()-.3){const g=sm((t-tChega()+.3)/.5)*(1-sm((t-F.c07-D.c07+.1)/.4));P.giro=.55*g;if(g>.05){P.olhar=faceT();P.mOpen=fala(t,'c07',.4);}}
  if(P.olhar){const hd=mirar(caio,P.olhar,.8);P.faceX=Math.max(-.2,Math.min(.2,hd.fx+(P.giro?0:0)));P.faceY=hd.fy;if(P.giro)P.faceX=.2;}
  return P;}
// ---------- resgate dos 38 (37 figurantes + Lara) ----------
// AJ: tempos de uma saída ajudada (s = chega na soleira, r = Caio segura a mão, p = fim do puxão, fim = solta)
const AJ={s:.4,r:.62,p:1.02,fim:1.22};
const AJR={s:.22,p:.5,fim:.5};   // saída rápida (plano aéreo, 1 ajuda o outro)
const AJUDADOS=[[0,1.0],[1,2.05],[NPAS-2,5.35],[NPAS-1,6.2]];   // (pessoa, b18+x): de perto, cada uma com a mão do Caio
const tR0=()=>B.b18+1.0;
function t0Pas(i){const a=AJUDADOS.find(q=>q[0]===i);if(a)return B.b18+a[1];return B.b18+2.75+(i-2)*.078;}
const ajudado=i=>AJUDADOS.some(q=>q[0]===i);
const SLOT=i=>{const c=i%7,r_=Math.floor(i/7);return V(-2.9+c*.36+(r_%2)*.18,0,10.2+r_*.7);};
// trajeto de quem sai: dentro (A) → soleira (S) → pista (E, perto do Caio) → lugar no grupo
function pontosSaida(){bus.updateMatrixWorld(true);return {A:bus.localToWorld(V(0,PORTA_T.y0+.02,2.85)),S:bus.localToWorld(V(0,PORTA_T.y0+.02,PORTA_T.z+.2))};}
function saida(e,E,ajud){const {A,S}=pontosSaida();const J=ajud?AJ:AJR;let p,ry=.35,a=0,ag=0;
  if(e<J.s){const u=sm(e/J.s);p=A.clone().lerp(S,u);ry=0;}
  else if(e<J.p){const u=sm((e-J.s)/(J.p-J.s));const w=ajud?sm((e-J.r)/(J.p-J.r)):u;p=S.clone().lerp(E,w);p.y=L(S.y,E.y,w)+.14*Math.sin(Math.PI*w);ag=.25*Math.sin(Math.PI*w);
    a=ajud?1.25*sm((e-J.s)/.2):0;}
  else {p=E.clone();a=ajud?1.25*(1-sm((e-J.p)/(J.fim-J.p))):0;}
  return {p,ry,a,ag};}
// mão (e cotovelo) da pessoa que o Caio está ajudando agora: a mesma posição move a mão dele
function ajudaAtual(t){const lst=AJUDADOS.map(q=>[q[0],B.b18+q[1]]).concat([[-1,tLaraSai()]]);
  for(const [i,t0] of lst){const e=t-t0;if(e<0||e>AJ.fim+.15)continue;
    if(i<0){const fr=(x,y,z)=>lara.localToWorld(V(x,y,z));return {e,mao:maoAjuda(t),cot:fr(.25,1.05,.15),rosto:faceL()};}
    const E=edgeDe(i),r=saida(e,E,true);const mao=pasMao(i,r.p,r.ry,r.a,1),cot=pasMao(i,r.p,r.ry,r.a*.9,1).lerp(r.p.clone().add(V(0,1.1*PTR[i].h,0)),.45);
    return {e,mao,cot,rosto:r.p.clone().add(V(0,1.32*PTR[i].h,0))};}
  return null;}
function ajudas(t){const out=[];for(const [i,t0] of AJUDADOS.map(q=>[q[0],B.b18+q[1]]).concat([[-1,tLaraSai()]])){const e=t-t0;if(e<-.2||e>AJ.fim+.3)continue;
  if(i<0){const fr=(x,y,z)=>lara.localToWorld(V(x,y,z));const m=maoAjuda(Math.min(tLaraSai()+AJ.p,Math.max(t,tLaraSai())));if(m)out.push({e,mao:m,cot:fr(.25,1.05,.15)});continue;}
  const E=edgeDe(i),r=saida(Math.min(AJ.p,Math.max(0,e)),E,true);out.push({e,mao:pasMao(i,r.p,r.ry,r.a,1),cot:pasMao(i,r.p,r.ry,r.a*.9,1).lerp(r.p.clone().add(V(0,1.1*PTR[i].h,0)),.45)});}return out;}
const edgeDe=i=>V(-.95+((i%3)-1)*.15,0,6.55);
// mão da Lara quando ajudada: braço direito dela esticado para o Caio
function maoAjuda(t){const e=t-tLaraSai();if(e<0||e>AJ.fim+.2)return null;const r=saida(e,LARA_EDGE,true);const d=V(Math.sin(r.ry),0,Math.cos(r.ry));
  return r.p.clone().add(V(0,1.3*ESC_L*.82,0)).addScaledVector(d,.42).add(V(.18,0,0).applyAxisAngle(V(0,1,0),r.ry));}
let nNoChao=0;
function poePassageiros(t){let n=0;
  for(let i=0;i<NPAS;i++){const t0=t0Pas(i),e=t-t0;if(e<0||t>=B.b23){poePas(i,null);continue;}
    const aj=ajudado(i),J=aj?AJ:AJR,E=edgeDe(i);let p,ry,a=0,ag=0;
    if(e<J.fim){const r=saida(e,E,aj);p=r.p;ry=r.ry;a=r.a;ag=r.ag;}
    else{const u=sm((e-J.fim)/2.4);const S_=SLOT(i);p=E.clone().lerp(S_,u);ry=u<1?RY(E,S_):Math.PI+(i%5-2)*.15;
      const anda=u>0&&u<1?1:0;a=anda*.35*Math.sin((e-J.fim)*9);}
    if(e>=J.p)n++;
    const bL=e>=J.fim?-a:0,olhaT=e>J.fim+2.4?1:0;
    poePas(i,p.clone().add(V(0,-.12*ag,0)),olhaT?RY(p,TEO_STOP)*.6+ry*.4:ry,1,0,a,bL);}
  // três rostos nas janelas do ônibus inclinado (b9, plano de dentro)
  for(let j=0;j<3;j++){const i=NPAS+j;if(lugar(t)==='adjB'){const p=adjBus.localToWorld(V(-2.45,.75,-2.2+j*1.6-(j>0?.6:0)));poePas(i,p,Math.PI/2*.3,1.05,adjBus.rotation.x,j===1?.9+.2*Math.sin(t*2):0);}else poePas(i,null);}
  // passageiros sentados no ônibus colado ao carro (b2–b8): dois na frente e dois atrás da Lara
  for(let j=0;j<4;j++){const i=NPAS+3+j;if(lugar(t)==='adj'&&t<B.b9){const p=adjBus.localToWorld(V(j%2?-3.1:-2.45,.75,[-1.8,-1.8,1.8,2.7][j]));poePas(i,p,Math.PI,1.0,0);}else poePas(i,null);}
  pasFim();
  if(t>=tLaraSai()+AJ.p)n++;nNoChao=n;
  busU.uVazio.value=t<tR0()?0:Math.min(1,(t-tR0())/(tLaraSai()+.6-tR0()));return n;}
