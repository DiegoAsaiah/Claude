// =====================================================================================
// ATUAÇÃO · ETAPA 2: tempos REAIS das vozes (audio/tempos-parte3.json + transcrição por trecho do som).
// Cozinha 109.0–159.1 em tempo global direto. Corredor 159.1–193.1: usa o relógio "Gc" (tempo da etapa 1,
// aprovado), esticado/encolhido por WC(G) para cair nas falas; depois de 171.3, Gc = G − 13.
// =====================================================================================
const POSE0=()=>({olhar:V(0,1.5,2),piscar:[],semPiscar:false,bodyX:0,slouch:0,shrug:0,roll:0,breathe:0,faceY:0,faceX:0,nod:0,eyeOpen:1,pupX:0,pupY:0,
  browUp:.2,browDet:0,browSad:0,mCurve:.1,mOpen:0,hood:0,armR:[[0,'rest']],armL:[[0,'rest']],modeR:'relax',modeL:'relax',vapor:-1,gotaCai:-1,gota:-1,poder:0,passo:0,passoAmp:0,senta:0,agacha:0});
const A_=x=>Array.isArray(x)?x:[[0,x]];
const ESC_T=1.25;
const LIQ_ILHA=V(-.36,.97,-.08),LIQ_ARM=V(-.3,.025,-2.12);
const GEL_C=V(2.45,1.05,-1.67);
const CAIO_RY0=Math.atan2(TIGELA.x-.6,TIGELA.z+.74); // rotação do Caio no último quadro da parte 2
const fala=(G,jan,amp=.32)=>{for(const[a,b]of jan)if(G>a&&G<b){const e=Math.min(1,(G-a)/.06,(b-G)/.06);return e*amp*(.45+.55*Math.abs(Math.sin(G*17.3)*Math.sin(G*7.1+1)));}return 0;};
// mordidas da montagem dos 6 pães ("Comi seis pães seguidos." 122.43–124.75; a risada do Caio 125.95–126.93)
const MORD=[123.8,124.3,124.8,125.3,125.8,126.3];
const nMord=G=>MORD.filter(m=>G>=m).length;
// corredor: tempo novo → tempo da etapa 1
const WC_N=[159.1,163.4,164.6,168.4],WC_O=[148.2,150.4,151.0,155.5];
/* LANCE DO CADERNO (etapa 3): janela própria 168.4–177.5 (relógio do lance BT = G−168.4). Depois dela o corredor volta ao tempo antigo em 160.1 (Gc = G − 17.4). */
const LANCE0=168.4,LANCE1=177.5,DESL=LANCE1-160.1;let BT=null;const bt=b=>155.5+b;
function WC(G){if(G>=LANCE1)return G-DESL;if(G>=LANCE0)return 155.5+(G-LANCE0);if(G<=WC_N[0])return WC_O[0]+(G-WC_N[0]);for(let i=0;i<WC_N.length-1;i++)if(G<=WC_N[i+1])return L(WC_O[i],WC_O[i+1],(G-WC_N[i])/(WC_N[i+1]-WC_N[i]));return G-13;}
const NO_COR=G=>G>=159.1;

// ---------- objetos ----------
function estadoObjetos(G){
  portaB.rotation.y=-1.75*Math.min(sm((G-109.7)/.33),1-sm((G-110.5)/.3));
  portaC.rotation.y=-1.6*Math.min(sm((G-122.8)/.22),1-sm((G-123.3)/.22));
  liq.visible=true;liq.rotation.set(0,0,0);
  if(G<110.1){liq.position.copy(LIQ_ARM);}
  else if(G<111.1){const m=PK.maos.dir.getWorldPosition(V(0,0,0)),e=PK.maos.esq.getWorldPosition(V(0,0,0));liq.position.copy(m.add(e).multiplyScalar(.5)).add(V(0,-.2,0));liq.rotation.y=Math.PI;}
  else{let p=LIQ_ILHA.clone();
    if(G>111.75&&G<114.8){const u=sm((G-111.75)/.6),bal=Math.min(1,(G-111.75)/1.2)*(G>113.0?1.5:1);p.y+=.1*u;p.x+=Math.sin(G*9)*.012*bal;liq.rotation.z=.12*u+Math.sin(G*7.3)*.07*bal;liq.rotation.x=Math.sin(G*5.1)*.05*bal;
      if(G>114.5){const k=sm((G-114.5)/.22);p.y=L(p.y,LIQ_ILHA.y,k);liq.rotation.z*=1-k;liq.rotation.x*=1-k;}} // clac na base ≈114.7
    liq.position.copy(p);}
  const tp=liq.userData.tampa;if(G<114.05){tp.position.set(0,.365,0);tp.rotation.set(0,0,0);}
  else{const e=G-114.05;const y=.365+2.2*e-4.9*e*e;if(y>-.0){tp.position.set(.12*e,y,.05*e);tp.rotation.set(e*6,0,e*4);}else{tp.position.set(.16,.0,.09);tp.rotation.set(Math.PI/2,0,.4);}}
  liq.userData.vit.scale.y=G<114.05?1:L(1,.55,sm((G-114.05)/.3));liq.userData.vit.position.y=.177-(1-liq.userData.vit.scale.y)*.055;
  jato.forEach((m,i)=>{const e=G-114.08;if(e<0||e>.7){m.visible=false;return;}m.visible=true;liq.updateMatrixWorld(true);const o=liq.localToWorld(V(0,.37,0));
    const a=i*2.4,v=1.6+(i%5)*.25;m.position.set(o.x+Math.cos(a)*.35*e,o.y+v*e-4.9*e*e,o.z+Math.sin(a)*.35*e+.25*e);m.scale.setScalar(1-e*.6);});
  manchas[0].forEach(m=>m.visible=G>114.3&&G<115.15);manchas[1].forEach(m=>m.visible=G>114.3&&G<115.45);
  // geladeira: treme 116.3, sobe 116.6–117.2 (3 cm), cai 117.7
  let gy=0,gx=0;if(G>116.3&&G<117.7){const tre=sm((G-116.3)/1.0);gx=Math.sin(G*61)*.003*tre;gy=.02*sm((G-116.6)/.6)+Math.abs(Math.sin(G*47))*.002*tre;}
  if(G>=117.7&&G<118.05){const e=G-117.7;gy=Math.max(0,.02-4.9*e*e*3)+(e>.065?Math.sin((e-.065)/.12*Math.PI)*.004*(1-e/.35):0);}
  gy*=1.5;gel.position.set(gx,gy,0);sombraGel.material.opacity=cl(gy/.03)*.75;
  imas.forEach((m,i)=>{m.position.z=-1.66+(G>116.3&&G<117.9?Math.sin(G*80+i)*.002:0);m.rotation.z=G>116.3&&G<117.9?Math.sin(G*53+i*2)*.08:0;});
  imas[1].visible=G<117.1;imaCai.visible=G>=117.1;if(imaCai.visible){const e=G-117.1;const y=1.35-4.9*e*e;
    if(y>.012){imaCai.position.set(2.6+.08*e,y,-1.66+.15*e);imaCai.rotation.set(e*9,0,e*5);}else{imaCai.position.set(2.646,.012,-1.575);imaCai.rotation.set(-Math.PI/2,0,.6);}}
  frestaLuz.material.opacity=(G>117.15&&G<117.7)?.85*(Math.floor(G*20)%7?1:.6):0;frestaLuz.position.y=1.05+gy;
  // saco de pão: armário de cima até 123.05; na mão até 123.75; na ilha depois, esvaziando
  const PAO_ILHA=V(-.38,.97,-.12);
  if(G<123.05){saco.position.set(-.6,2.135,-2.3);saco.rotation.set(0,0,0);saco.visible=true;}
  else if(G<123.75){const m=PK.maos.dir.getWorldPosition(V(0,0,0));saco.position.copy(m).add(V(0,-.18,0));saco.rotation.set(0,0,0);}
  else{saco.position.copy(PAO_ILHA);saco.rotation.set(0,.3,0);}
  const nPao=G<123.75?0:nMord(G);
  saco.userData.corpo.scale.y=1-.07*nPao;saco.userData.corpo.position.y=.13*(1-.07*nPao);
  migalhas.forEach((m,i)=>m.visible=G>123.8&&i<nPao*7);
  // pão na mão: montagem (123.75–126.45) e o último pedaço pensativo (147.9–155.6)
  const naMao=(G>123.75&&G<126.45)||(G>147.9&&G<155.0);paoMao.visible=naMao;
  if(naMao){const m=PK.maos.dir.getWorldPosition(V(0,0,0));paoMao.position.copy(m).add(V(0,.03,.04));paoMao.rotation.set(0,.4,1.1);
    let r=1;if(G<126.45){const i=Math.max(0,nMord(G)-1),u=cl((G-MORD[i])/.5);r=1-.55*sm(u*2);}else{r=G<153.8?.4:.2;}paoMao.scale.set(r,1,1);}
  paoMesa.forEach(p=>p.visible=false);
  // vapor da testa depois da mão do Caio (127.9–130.4)
  vapTesta.forEach((v,i)=>{const u=((G*.5+i/5)%1);const on=G>127.9&&G<130.4?Math.min(1,(G-127.9)/.3,(130.4-G)/.4):0;
    if(!on){v.material.opacity=0;return;}const f=cabK.localToWorld(V(0,.12,.15));v.position.set(f.x+Math.sin(G+i)*.02,f.y+u*.25,f.z+.02);v.scale.setScalar(.04+u*.1);v.material.opacity=.3*Math.sin(u*Math.PI)*on;});
  gotasSuor.forEach((m,i)=>{const on=G>116.4&&G<122.2;m.visible=on&&teoK.parent===coz;if(!on)return;const u=((G*.6+i*.27)%1);m.position.copy(cabK.localToWorld(V([-.12,.13,-.05,.09][i],.1-u*.2,[.15,.14,.17,.16][i])));});
}

// ---------- Téo ----------
const olharTeo=trilhaOlhar([[0,()=>cabecaCaio()],[109.25,V(-.3,.5,-1.84)],[110.1,()=>liq.position.clone().add(V(0,.25,0))],
  [114.3,()=>camK.position],[114.85,GEL_C],[117.8,V(1.2,.5,1.5)],[118.8,()=>cabecaCaio()],[122.3,V(-.6,2.3,-2.2)],[123.4,V(-.05,1.4,.5)],[123.75,()=>paoMao.position],
  [126.4,()=>camK.position],[127.0,()=>cabecaCaio()],[127.8,()=>PC.maos.dir.getWorldPosition(V(0,0,0))],[128.6,()=>cabecaCaio()],[131.9,()=>camK.position],
  [148.0,()=>paoMao.position],[150.6,GEL_C],[153.6,()=>paoMao.position],[154.6,()=>camK.position],
  // corredor (tempo Gc)
  [1000,V(0,0,0)]]);
const olharTeoC=trilhaOlhar([[0,V(0,1.5,-14)],[150.5,()=>cabL.localToWorld(V(0,0,0))],[156.5,()=>caderno.position],[158.4,()=>caderno.position],[159.2,()=>cabL.localToWorld(V(0,0,0))],
  [160.55,V(-1.6,1.55,-1.9)],[161.3,()=>cabL.localToWorld(V(0,0,0))],[168.4,()=>cabL.localToWorld(V(0,0,0))],[170.4,V(-.2,0,-1.2)],[175.2,()=>camK.position],[176.3,()=>cabL.localToWorld(V(0,0,0))]]);
const TEO_GEL=V(.6,0,-1.0),RY_GEL=Math.atan2(GEL_C.x-.6,GEL_C.z+1.0);
function posTeo(G){ // G = global na cozinha; Gc no corredor
  if(!(teoK.parent===cor)){
    if(G<109.75){const u=sm((G-109.3)/.4);return {p:V(L(0,-.08,u),0,L(-.82,-1.22,u)),ry:L(0,Math.PI,sm((G-109.22)/.42)),ag:sm((G-109.5)/.3),pa:u>0&&u<1?.5:0};}
    if(G<111.1)return {p:V(-.1,0,-1.22),ry:Math.PI-L(0,.2,sm((G-110.1)/.5)),ag:1-sm((G-110.2)/.45)};
    if(G<114.83)return {p:V(-.05,0,-.82),ry:-.18};
    if(G<118.8)return {p:TEO_GEL,ry:L(RY_GEL,RY_GEL-.2,sm((G-117.7)/.4)),se:G>117.75?sm((G-117.75)/.3):0};
    const SENT=TEO_GEL,ARM=V(-.55,0,-1.6),DIR=Math.atan2(ARM.x-SENT.x,ARM.z-SENT.z);
    if(G<122.2)return {p:SENT,ry:RY_GEL-.2,se:1};
    if(G<122.5){const u=sm((G-122.2)/.3);return {p:SENT,ry:L(RY_GEL-.2,DIR,sm((G-122.3)/.2)),se:1-u};}
    if(G<122.85){const u=sm((G-122.5)/.35);return {p:SENT.clone().lerp(ARM,u),ry:DIR,pa:.65,ph:(G-122.5)*9};}
    if(G<123.35)return {p:ARM,ry:L(DIR,-Math.PI,sm((G-122.85)/.15))};
    if(G<123.75){const u=sm((G-123.35)/.4);return {p:ARM.clone().lerp(V(-.05,0,-.82),u),ry:L(-Math.PI,-2*Math.PI,u),pa:.6,ph:(G-123.35)*9};}
    // montagem: cada "jump-cut" deixa o Téo num lugar um pouco diferente atrás da ilha
    if(G<126.45){const i=Math.max(0,nMord(G)-1);return {p:V(-.05+[0,.06,-.05,.04,-.03,.02][i],0,-.82+[0,.02,-.03,.01,.03,0][i]),ry:[0,.12,-.1,.06,-.14,.02][i]};}
    return {p:V(-.05,0,-.82),ry:0};
  }
  // corredor (Gc)
  if(BT!==null)return {p:V(-.45,0,-2.6),ry:L(0,2.2,sm((BT-.3)/.7)),pa:0};
  if(G<151.0){const z=L(-8.5,-2.6,(G-148.2)/2.8);return {p:V(-.45,0,z),ry:0,pa:.8,ph:(G-148.2)*6.5};}
  let ry=G<155.45?0:L(0,2.2,sm((G-155.45)/.9));
  if(G>168.5)ry=L(2.2,Math.PI,sm((G-168.5)/.8));   // acompanha a Lara indo embora
  if(G>170.2)ry=L(Math.PI,2*Math.PI,sm((G-170.2)/.7)); // vira para a câmera, sozinho
  return {p:V(-.45,0,-2.6),ry,pa:G<151.35?L(.8,0,sm((G-151)/.35)):0,ph:(151.0-148.2)*6.5};
}
const TEO_TOQUE=[.2,.08,.12],TEO_VIA=[.38,-.05,.14];
function estadoTeo(G){
  const corr=teoK.parent===cor;
  const P=POSE0(),pt=posTeo(G);P.olhar=corr?olharTeoC(G):olharTeo(G);const hd=mirar(teoK,P.olhar,.4);P.faceX=hd.fx;P.faceY=hd.fy;
  P.breathe=.012*Math.sin(G*2.2);
  P.piscar=corr?[148.9,150.2,153.1,154.6,159.9,161.9,163.2,165.1,167.4,169.6,171.6,173.8,176.9,179.0]:
    [109.3,111.0,115.3,118.5,119.9,121.4,122.6,124.05,125.55,127.3,129.5,131.2,135.1,137.9,140.6,143.2,146.0,149.3,151.9,154.2,156.7,158.3];
  P.agacha=pt.ag||0;P.senta=pt.se||0;P.passoAmp=pt.pa||0;P.passo=pt.ph??G*8;
  if(!corr){
    if(G<109.6){const r=1-sm((G-109.05)/.45);P.browSad=.35*r;P.mCurve=L(.1,.12,r);P.browUp=L(.2,.1,r);}
    if(G<111.1&&G>109.62){P.slouch=2.2*sm((G-109.62)/.25);const pu=V(-.3,.62,-1.8);
      if(G<110.1){P.armR=[[0,pu]];P.modeR='grip';}else{const l=liq.position.clone().add(V(.09,.22,0)),l2=liq.position.clone().add(V(-.09,.22,0));P.armR=[[0,l]];P.armL=[[0,l2]];P.modeR=P.modeL='grip';}}
    if(G>=111.1&&G<114.83){const pw=sm((G-111.5)/.4)*(1-sm((G-114.45)/.25));P.poder=.5*pw;P.browDet=pw;P.semPiscar=pw>.1;teoK.updateMatrixWorld(true);
      P.armR=[[0,teoK.localToWorld(V(-.05,1.05,0)).lerp(liq.position.clone().add(V(0,.18,0)),.6)]];P.modeR=pw>.1?'empurra':'relax';P.mCurve=-.1;}
    if(G>=114.3&&G<114.83){const s=sm((G-114.3)/.2);P.eyeOpen=L(1,.55,s);P.browUp=.5;P.mCurve=-.15;P.olhar=camK.position.clone();} // pausa cômica, respingado
    if(G>=114.83&&G<117.75){const pw=sm((G-115.5)/.5)*(1-sm((G-117.65)/.1));P.poder=pw;P.browDet=.6+.4*pw;P.semPiscar=G>115.6;P.mCurve=-.3*pw;P.mOpen=.08*pw;P.shrug=.3*pw;
      P.slouch=-.3*pw;P.bodyX=Math.sin(G*55)*8*pw;
      if(G<115.2){P.armL=[[0,cabK.localToWorld(V(-.05,-.05,.2))]];} // limpa o rosto com a manga
      teoK.updateMatrixWorld(true);P.armR=[[0,teoK.localToWorld(V(-.3,1.28,.42))]];if(G>=115.2)P.armL=[[0,teoK.localToWorld(V(.3,1.28,.42))]];P.modeR=P.modeL=G>115.2?'empurra':'relax';}
    if(G>=117.75&&G<122.5){P.eyeOpen=.75;P.mOpen=.25+.1*Math.sin(G*9);P.browSad=.5;P.slouch=.8*(1-sm((G-122.2)/.3));P.breathe=.03*Math.sin(G*9);
      if(G<122.2){P.armL=[[0,teoK.localToWorld(V(-.05,.85,.2))]];}
      if(G>120.6&&G<121.3){const k=Math.sin(cl((G-120.6)/.7)*Math.PI);P.slouch+=.5*k;P.browSad=.5+.4*k;P.mCurve=-.25*k;} // barriga ronca
      if(G>119.8&&G<122.17)P.mOpen=Math.max(P.mOpen*.6,.15);}
    if(G>=122.85&&G<123.35){P.armR=[[122.85,'rest'],[123.0,V(-.6,2.25,-2.05)]];P.modeR='grip';}
    if(G>=123.35&&G<123.75){P.armR=[[0,teoK.localToWorld(V(.2,.95,.25))]];P.modeR='grip';}
    if(G>=123.75&&G<126.45){const i=Math.max(0,nMord(G)-1),u=cl((G-MORD[i])/.5);P.armR=[[0,cabK.localToWorld(V(.05,L(-.13,-.32,sm((u-.25)/.5)),L(.22,.3,u)))]];P.modeR='grip';
      P.nod=.12*Math.max(0,Math.sin(u*Math.PI*3));P.mOpen=u<.2?.35:.08*Math.abs(Math.sin(G*20));P.browUp=.3+.08*i;P.mCurve=.15;P.slouch=.15*i/5;}
    if(G>=126.3&&G<127.2){const k=Math.min(sm((G-126.4)/.2),1-sm((G-126.95)/.2));P.armL=[[0,teoK.localToWorld(V(-.28,1.25,.35))]];P.modeL='palma';P.mCurve=L(.15,.45,k);P.olhar=camK.position.clone();} // "joinha" de boca cheia
    if(G>=127.7&&G<129.2){P.browUp=.9;P.eyeOpen=1.1;P.olhar=G<128.6?cabK.localToWorld(V(0,.4,.2)):cabecaCaio();}
    if(G>=131.9&&G<147.9){P.olhar=camK.position.clone();P.browUp=.35;P.mCurve=.2;P.mOpen=0;}
    if(G>=147.9&&G<155.6){P.armR=[[0,G<150.4||G>153.6?cabK.localToWorld(V(.05,-.2,.24)):teoK.localToWorld(V(.18,1.0,.32))]];P.modeR='grip';P.browSad=.15;P.browDet=.2;P.mCurve=.0;
      if(G>154.6){const k=Math.sin(cl((G-154.6)/.9)*Math.PI);P.shrug=.7*k;P.browUp=.2+.5*k;P.mCurve=-.2*k;}}
    if(G>=155.6){P.olhar=camK.position.clone();P.browSad=.2;P.mCurve=G>157.9?L(0,.35,sm((G-157.9)/.3)):0;P.faceX+=G>157.9?.08:0;}
  }else{
    P.slouch=.35;P.browSad=.25;P.eyeOpen=.85;
    if(BT!==null){const b=BT;teoK.updateMatrixWorld(true);P.piscar=[bt(1.3),bt(3.2),bt(6.5),bt(8.05)];
      const laraF=()=>cabL.localToWorld(V(0,0,0)),maoT=()=>PK.maos.dir.getWorldPosition(V(0,0,0));
      P.olhar=b<.35?laraF():b<5.05?caderno.position.clone():b<6.3?laraF():b<6.85?teoK.localToWorld(V(-.5,.6,.9)):laraF();
      const hd2=mirar(teoK,P.olhar,.4);P.faceX=hd2.fx;P.faceY=hd2.fy;
      if(b>=.4&&b<2.0){P.eyeOpen=1.15;P.browUp=.75;P.mOpen=.08;}
      if(b>=2.0&&b<3.6){P.eyeOpen=1;P.browDet=.6;P.browUp=.3;P.mCurve=-.05;}
      if(b>=3.6&&b<5.1){P.browDet=1;P.semPiscar=true;P.mCurve=-.15;}
      P.poder=.6*sm((b-3.65)/.25)*(1-sm((b-4.95)/.3));
      const PT=teoK.localToWorld(V(.2,.9,.55)),ATRAS=teoK.localToWorld(V(.13,.74,-.2));
      P.armR=[[bt(3.45),'rest'],[bt(3.85),PT],[bt(6.3),PT],[bt(6.75),ATRAS]];P.modeR='relax';
      if(b>=6.3&&b<7.1){const k=sm((b-6.3)/.3);P.browSad=.55*k;P.mCurve=.22*k;P.nod=-.1*k;P.eyeOpen=.9;} /* esconde a mão, sem graça */
      if(b>=7.1){P.eyeOpen=1.2;P.browUp=1;P.mOpen=.1;P.browSad=.2;}
      return P;}
    if(G>=151.0&&G<152.5){P.eyeOpen=1.1;P.browUp=.8;P.mOpen=.08;}
    if(G>=152.5&&G<155.5){const ac=Math.sin(cl((G-153)/1.2)*Math.PI);P.armR=[[0,G<154.6?teoK.localToWorld(V(.48,1.05+.32*ac,.08)):cabK.localToWorld(V(.16,.02,-.1))]];P.modeR='palma';P.browSad=.4;} // quer acenar, desiste, coça a nuca
    if(G>=156.6&&G<159.6){const desce=G>159.3?sm((G-159.3)/.25):0;P.armR=[[0,teoK.localToWorld(V(.32,L(.82,.62,desce),L(.45,.25,desce)))]];P.modeR=desce>.5?'relax':'empurra';P.semPiscar=G<159.3;
      P.poder=G<158.25?.35:0;}
    if(G>=158.3&&G<160.1){P.eyeOpen=1.2;P.browUp=1;P.mOpen=.1;}
    if(G>=160.1&&G<162.3){P.mCurve=.35;P.browSad=.45;P.browUp=.4;P.mOpen=fala(G,[[160.27,161.44]],.3);} // "Foi o vento." sorriso amarelo
    if(G>=168.9&&G<169.5){P.nod=.25*Math.sin(cl((G-168.9)/.6)*Math.PI);P.mCurve=-.1;} // engole seco
    if(G>=170.2){P.browSad=.5;P.slouch=.5;P.mCurve=-.1;}
    if(G>=174.0&&G<175.15){const k=Math.min(sm((G-174.3)/.15),1-sm((G-174.75)/.2)); /* "E eu menti": a mão sobe por fora (cotovelo dobrado) e pousa na testa */
      const TQ=cabK.localToWorld(V(TEO_TOQUE[0],TEO_TOQUE[1],TEO_TOQUE[2])),VIA=cabK.localToWorld(V(TEO_VIA[0],TEO_VIA[1],TEO_VIA[2]));
      P.armR=[[174.05,'rest'],[174.25,VIA],[174.42,TQ],[174.75,TQ],[174.92,VIA],[175.08,'rest']];P.modeR='grip';P.eyeOpen=L(.85,.3,k);P.nod=-.12*k;}
    if(G>=176.3){P.browSad=.3;P.mCurve=.1;}
  }
  return P;}
const CAIO_TOQUE=[.1,.235,.06],CAIO_VIA=[.3,.42,.12];
// ---------- Caio ----------
const olharCaio=trilhaOlhar([[0,()=>faceW()],[114.3,()=>camK.position],[114.83,()=>faceW()],[116.0,GEL_C],[118.0,()=>faceW()],[126.9,()=>faceW()],[127.75,()=>cabK.localToWorld(V(0,.2,.12))],[128.3,()=>PC.maos.dir.getWorldPosition(V(0,0,0))],[129.0,()=>faceW()]]);
function estadoCaio(G){const P=POSE0();P.olhar=olharCaio(G);const hd=mirar(caio,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(G*2.6);
  P.piscar=[110.2,112.1,115.7,119.4,122.0,124.9,129.3,131.0,149.5,152.8,156.2];P.mCurve=.4;P.browUp=.55;
  caio.updateMatrixWorld(true);P.armL=G<109.6?[[0,'rest']]:[[109.6,'rest'],[110.1,caio.localToWorld(V(-.14,1.0,.3))]];P.modeL='grip';
  if(G<109.8){const r=1-sm((G-109.1)/.7);P.mCurve=L(.4,.37,r);P.browUp=L(.55,.78,r);P.eyeOpen=L(1,1.12,r);P.shrug=.22*r;P.slouch=.05*r;}
  if(G>117.6&&G<118.3){P.shrug=.5;P.browUp=1;P.eyeOpen=1.2;P.mOpen=.3;}
  if(G>=115.0&&G<115.5){P.armR=[[0,cabC.localToWorld(V(.02,-.2,.15))]];} // limpa o rosto com a gola
  if(G>125.95&&G<126.93){const k=Math.abs(Math.sin(G*16));P.mOpen=.35+.25*k;P.mCurve=.8;P.shrug=.25+.15*k;P.eyeOpen=.6;P.slouch=.15;} // risada
  if(G>127.68&&G<131.49){P.mOpen=fala(G,[[127.68,131.49]],.35);P.mCurve=.5;}
  if(G>=127.3&&G<129.3){const sac=G>128.45&&G<129.2?Math.sin((G-128.45)*40)*.05:0; /* sobe por fora, a palma pousa no alto da testa, tira (quente!) e sacode */
    const TOPO=cabK.localToWorld(V(CAIO_TOQUE[0],CAIO_TOQUE[1],CAIO_TOQUE[2])),FORA=cabK.localToWorld(V(CAIO_VIA[0],CAIO_VIA[1],CAIO_VIA[2])),BAIXO=caio.localToWorld(V(.25+sac,1.05,.25));
    P.armR=[[127.3,'rest'],[127.6,FORA],[127.85,TOPO],[128.3,TOPO],[128.42,FORA],[128.6,BAIXO]];P.modeR=G<128.4?'grip':'palma';if(G>128.3)P.mCurve=-.1;P.browUp=1;}
  if(G>130.7&&G<131.6){P.mCurve=.8;P.browUp=.9;}
  return P;}
function posCaio(G){
  const ry=p=>Math.atan2(TEO_GEL.x-p.x,TEO_GEL.z-p.z);
  if(G<114.83){const u=sm((G-109.6)/.5);return [V(L(.6,.62,u),0,L(-.74,-.76,u)),L(CAIO_RY0,-.55,u),0];}
  if(G<117.9)return [V(1.75,0,-.05),-2.75,0];
  if(G<118.2){const u=sm((G-117.9)/.3);return [V(L(1.75,1.85,u),0,L(-.05,.3,u)),-2.75,.5];} // passo para trás
  if(G<119.0)return [V(1.85,0,.3),-2.75,0];
  if(G<119.8){const u=sm((G-119.0)/.8),p=V(L(1.85,1.5,u),0,L(.3,-1.0,u));return [p,L(-2.75,ry(V(1.5,0,-1)),u),.7];}
  if(G<126.9)return [V(1.5,0,-1.0),Math.atan2(-.05-1.5,-.82+1.0),0];
  if(G<127.6){const u=sm((G-126.9)/.7);return [V(L(1.5,.62,u),0,L(-1.0,-.92,u)),L(Math.atan2(-1.55,.18),-1.45,u),.7];}
  return [V(.62,0,-.92),-1.45,0];}
// ---------- Lara (Gc) ----------
const larT=trilhaOlhar([[0,V(0,1.4,-12)],[155.4,()=>figs[4].P.grupo.position.clone().add(V(0,1.6,0))],[155.7,()=>caderno.position],[158.4,()=>faceW()],
  [166.3,V(-1.65,1.7,-4.2)],[167.05,()=>faceW()],[167.95,V(0,1.5,-14)],[177.6,()=>faceW()],[178.3,V(0,1.5,-14)]]);
function posLara(G){
  if(BT!==null){const b=BT;const ry=b<5.3?Math.PI+(b<.45?.14*Math.sin(b/.45*Math.PI):0):L(Math.PI,Math.PI+2.27,sm((b-5.3)/.5));return [V(.62,0,-3.4),ry,0];}
  if(G<150.4)return [V(.75,0,4.5),Math.PI,0];
  if(G<155.5){const u=(G-150.4)/5.1;return [V(L(.75,.62,u),0,L(1.9,-3.4,u)),Math.PI,.75];}
  if(G<158.3)return [V(.62,0,-3.4),Math.PI,0];
  if(G<168.4){const ry=G<167.9?L(Math.PI,Math.PI+2.27,sm((G-158.3)/.7)):L(Math.PI+2.27,Math.PI,sm((G-167.9)/.5));return [V(.62,0,-3.4),ry,0];}
  const u=(G-168.4)/9,olha=Math.sin(cl((G-177.5)/.9)*Math.PI);
  return [V(L(.62,.35,u),0,L(-3.4,-12.5,u)),Math.PI+1.4*olha,.7*(1-olha*.6)];}
function estadoLara(G){const P=POSE0();P.olhar=larT(G);const hd=mirar(lara,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(G*2.3);
  P.piscar=[152.3,154.2,157.9,160.3,162.0,164.9,168.9,172.5,175.8];P.mCurve=.25;P.browUp=.3;const [,,pa]=posLara(G);P.passoAmp=pa;P.passo=G*6.5;
  lara.updateMatrixWorld(true);
  if(BT!==null){const b=BT;const cadP=caderno.position.clone(),tF=()=>faceW(),tM=()=>PK.maos.dir.getWorldPosition(V(0,0,0));
    P.olhar=b<.3?figs[4].P.grupo.position.clone().add(V(0,1.6,0)):b<5.3?cadP:b<5.95?tF():b<6.55?tM():tF();
    const hd3=mirar(lara,P.olhar,.45);P.faceX=hd3.fx;P.faceY=hd3.fy;P.piscar=[bt(2.4),bt(2.65),bt(6.0),bt(8.5)];
    const segR=lara.localToWorld(V(.08,.96,.19)),segL=lara.localToWorld(V(-.05,.86,.2)),aberta=lara.localToWorld(V(.17,.82,.26)),pega=lara.localToWorld(V(.16,.9,.33));
    if(b<.2){P.armR=[[0,segR]];P.armL=[[0,segL]];P.modeR=P.modeL='grip';}
    else if(b<4.95){P.armR=[[bt(.2),segR],[bt(.6),aberta],[bt(4.5),aberta],[bt(4.9),pega]];P.armL=[[bt(.2),segL],[bt(.6),'rest']];P.modeR='palma';P.modeL='relax';}
    else{P.armR=[[bt(4.95),pega],[bt(5.4),segR]];P.armL=[[bt(4.95),'rest'],[bt(5.4),segL]];P.modeR=P.modeL='grip';}
    if(b>=.3&&b<1.9){P.eyeOpen=1.12;P.browUp=.7;P.mOpen=.12;P.mCurve=0;}
    if(b>=1.9&&b<4.55){const k=sm((b-1.95)/.35);P.roll=.16*k;P.faceX+=.08*k;P.browUp=L(.7,.95,k);P.browDet=.25*k;P.mCurve=-.18*k;P.mOpen=.07;P.eyeOpen=1.05;} /* parou?! cabeça inclinada, estranhando */
    if(b>=4.55&&b<5.3){P.eyeOpen=1.25;P.browUp=1;P.mOpen=.2;P.mCurve=0;}
    if(b>=5.3&&b<7.1){P.eyeOpen=.88;P.browUp=.3;P.browDet=.35;P.mCurve=.05;} /* desconfiada */
    if(b>=7.1){P.browUp=.75;P.mCurve=.05;P.mOpen=fala(G,[[bt(7.15),bt(8.25)]],.3);}
    return P;}
  const segura=G<155.55||G>158.25;
  if(segura){P.armL=[[0,lara.localToWorld(V(-.05,.86,.2))]];P.armR=[[0,lara.localToWorld(V(.08,.96,.19))]];P.modeL=P.modeR='grip';}
  else{const pR=lara.localToWorld(V(.08,.96,.19)),pL=lara.localToWorld(V(-.05,.86,.2));
    P.armR=[[155.55,pR],[155.95,lara.localToWorld(V(.17,.8,.24))],[156.6,lara.localToWorld(V(.17,.8,.24))],[157.4,lara.localToWorld(V(.15,.88,.3))]];P.armL=[[155.55,pL],[155.95,'rest']];P.modeR=G>158.08?'grip':'palma';P.modeL='relax';P.eyeOpen=1.1;P.browUp=.7;P.mOpen=.12;}
  if(G>158.3){P.browUp=.2;P.mCurve=0;}
  if(G>158.3&&G<159.5){P.browUp=.75;P.browDet=0;} // sobrancelha levantada: "Foi você?"
  P.mOpen=Math.max(P.mOpen,fala(G,[[158.48,159.27],[162.47,162.99],[163.65,164.65],[166.4,167.88]],.3));
  if(G>165.4&&G<166.9){P.mCurve=.55;P.mOpen=Math.max(P.mOpen,.06*Math.abs(Math.sin(G*14)));} // risadinha
  if(G>167.05&&G<168.4){P.mCurve=.5;P.browUp=.55;} // meio sorriso irônico
  if(G>177.5&&G<178.4){P.mCurve=.55;P.browUp=.5;} /* olhada por cima do ombro: meio sorriso */
  if(G>167.95&&G<168.7){P.armR=[[167.95,lara.localToWorld(V(.08,.96,.19))],[168.2,cabL.localToWorld(V(.14,0,.02))],[168.55,cabL.localToWorld(V(.14,0,.02))],[168.7,lara.localToWorld(V(.08,.96,.19))]];P.modeR='palma';} // põe o fone
  return P;}
function estadoFone(G){const k=sm((G-168.15)/.35);const R=.145;
  fone.children.forEach(c=>{if(c.geometry.type==='TorusGeometry'){c.rotation.set(L(-Math.PI/2+.35,0,k),0,0);c.position.set(0,L(1.095,1.31,k),L(0,-.01,k));c.scale.setScalar(L(1,1.42,k));}
    else{const s=Math.sign(c.position.x)||c.userData.s||1;c.userData.s=s;c.position.set(s*L(R-.005,.215,k),L(1.075,1.235,k),L(.06,-.035,k));c.rotation.set(L(.3,0,k),0,L(s*1.25,s*Math.PI/2,k));}});}
// ---------- figurantes (Gc) ----------
const FIG_ROTAS=[
  {par:true,p:V(1.22,0,-6.6),ry:-Math.PI/2+.5},
  {par:true,p:V(1.05,0,-7.45),ry:-Math.PI/2-.4},
  {x:-1.05,z0:3.2,dir:-1,t0:143,v:1.05},
  {x:-1.18,z0:-.2,dir:-1,t0:148.2,v:.95},
  {x:1.22,z0:-11.3,dir:1,t0:148.6,v:1.12}];
const voltaZ=z=>{if(z>-20&&z<8)return z;return -20+(((z+20)%28)+28)%28;}; // quem sai do corredor volta lá no fundo (longe da câmera)
function estadoFigs(G){figs.forEach((f,i)=>{const R=FIG_ROTAS[i],g=f.P.grupo;const P=POSE0();P.breathe=.012*Math.sin(G*2+i);
  if(R.par){g.position.copy(R.p);g.rotation.y=R.ry;const outro=figs[i?0:1].cab;P.olhar=(Math.floor((G+i*1.7)/3.1)%2?f.cel.position.clone():outro.localToWorld(V(0,0,.1)));
    P.mOpen=i===0?Math.max(0,Math.sin(G*7))*.25*(Math.floor(G/2.3)%2):0;P.mCurve=.35;f.cel.visible=true;g.updateMatrixWorld(true);f.cel.position.copy(g.localToWorld(V(.14,1.1,.32)));f.cel.lookAt(f.cab.localToWorld(V(0,0,0)));
    P.armR=[[0,g.localToWorld(V(.13,1.05,.3))]];P.modeR='grip';}
  else{let z=R.z0+R.dir*R.v*(G-R.t0);if(i===4&&G>155.4)z=R.z0+R.dir*R.v*(155.4-R.t0)+R.dir*R.v*(G-155.4)*.95;
    let dir=R.dir;
    if(G>160.1&&BT===null){const ph=((G-160.1)*R.v/9+i*.37)%2,tri=ph<1?ph:2-ph;z=-9-9*tri;dir=ph<1?-1:1;} /* depois do corte: andam lá no fundo, indo e voltando (nunca passam pela câmera) */
    g.position.set(R.x+(i===4&&G>155.2&&G<155.7?-.1*Math.sin((G-155.2)/.5*Math.PI):0),0,z);g.rotation.y=dir>0?0:Math.PI;P.passo=G*7+i;P.passoAmp=.75;
    P.olhar=g.position.clone().add(V(0,1.5,(G>160.1?(g.rotation.y?-1:1):R.dir)*4));f.cel.visible=i===2;if(i===2){g.updateMatrixWorld(true);f.cel.position.copy(g.localToWorld(V(.1,1.15,.3)));f.cel.lookAt(f.cab.localToWorld(V(0,0,0)));P.olhar=f.cel.position.clone();P.armR=[[0,g.localToWorld(V(.1,1.1,.27))]];P.modeR='grip';}
    if((i===3||i===4)&&G>158.4&&G<159.3)P.olhar=cabL.localToWorld(V(0,0,0));}
  const hd=mirar(g,P.olhar,.4);P.faceX=hd.fx;P.faceY=hd.fy;f.st.e=P;});}
// ---------- caderno (Gc) ----------
function estadoCaderno(G){lara.updateMatrixWorld(true);
  const peito=()=>{const p=lara.localToWorld(V(.02,.91,.22));caderno.position.copy(p);caderno.rotation.set(-.15,lara.rotation.y,0);};
  if(G<155.55&&BT===null){peito();return;}
  const base=lara.localToWorld(V(.12,.04,.4));
  if(BT!==null){const b=BT,ry=lara.rotation.y;
    if(b<.2){peito();return;}
    peito();const p0=caderno.position.clone(),HOV=base.clone().setY(.5);
    const pairo=()=>{const bo=b<2.15?-.025*Math.sin(cl((b-1.9)/.25)*Math.PI):.008*Math.sin(b*6);const p=HOV.clone();p.y+=bo;return p;};
    if(b<1.9){const u=(b-.2)/1.7;caderno.position.set(L(p0.x,HOV.x,sm(u)),L(p0.y,HOV.y,Math.pow(u,1.7)),L(p0.z,HOV.z,sm(u)));caderno.rotation.set(-.15+2.2*u,ry,1.4*u);return;} /* cai devagar... */
    if(b<4.55){caderno.position.copy(pairo());caderno.rotation.set(2.05+.04*Math.sin(b*5),ry,1.4+.04*Math.sin(b*4));return;} /* ...e PARA no ar */
    const mao=PL.maos.dir.getWorldPosition(V(0,0,0)).add(V(0,.05,0));
    if(b<4.95){const u=cl((b-4.55)/.4),e=1-(1-u)*(1-u);caderno.position.copy(HOV.lerp(mao,e));caderno.rotation.set(L(2.05,-.4,e),ry,L(1.4,0,e));return;} /* volta voando para ela */
    if(b<5.4){const k=sm((b-4.95)/.45);peito();const pc=caderno.position.clone();caderno.position.copy(mao.lerp(pc,k));caderno.rotation.set(L(-.4,-.15,k),ry,0);return;}
    peito();return;}
  if(G<156.0){const e=G-155.55;peito();const p0=caderno.position.clone();caderno.position.set(L(p0.x,base.x,e/.45),p0.y-4.9*e*e,L(p0.z,base.z,e/.45));caderno.rotation.set(-.15+e*5,lara.rotation.y,e*3);
    if(caderno.position.y<.22){caderno.position.y=.22;}return;}
  if(G<156.6){caderno.position.copy(base).setY(.22+.01*Math.sin(G*9));caderno.rotation.set(-1.2+.05*Math.sin(G*7),lara.rotation.y,.3);return;} /* para no ar, ~10 cm do chão */
  if(G<158.25){const u=G<157.55?.5*(G-156.6)/.95:Math.min(1,.5+.5*(1-Math.pow(1-cl((G-157.55)/.6),2))), /* metade sobe antes do brilho; a chegada na mão aparece depois */mao=PL.maos.dir.getWorldPosition(V(0,0,0));
    caderno.position.copy(base.setY(.22).lerp(mao.add(V(0,.05,0)),u));caderno.rotation.set(L(-1.2,-.4,u)+Math.sin(G*2)*.08,lara.rotation.y+Math.sin(G*1.5)*.2*u,L(.3,0,u));return;}
  peito();}

// ---------- esquema de giz (EFEITO_energia) ----------
const cvE=$('EFEITO_energia');cvE.width=W;cvE.height=H;const gx=cvE.getContext('2d');
const GZ='rgba(250,250,245,.94)',AZ='#5fd2ff';
function giz(pts,prog=1,cor=GZ,lw=7){ // traço de giz que vai se desenhando (prog 0..1)
  if(prog<=0)return;const n=pts.length;let tot=0;const seg=[];for(let i=1;i<n;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d;}
  let lim=tot*cl(prog);gx.strokeStyle=cor;gx.lineWidth=lw*PX;gx.lineCap=gx.lineJoin='round';
  for(let pass=0;pass<2;pass++){gx.globalAlpha=pass?.35:1;gx.beginPath();gx.moveTo(pts[0][0]*PX+pass*1.5,pts[0][1]*PX);let acc=0;
    for(let i=1;i<n;i++){const d=seg[i-1];if(acc+d>lim){const f=(lim-acc)/d;gx.lineTo(L(pts[i-1][0],pts[i][0],f)*PX+pass*1.5,L(pts[i-1][1],pts[i][1],f)*PX);break;}acc+=d;gx.lineTo(pts[i][0]*PX+pass*1.5,pts[i][1]*PX+ruido(i,pass)*1.2);}
    gx.stroke();}gx.globalAlpha=1;}
const circ=(cx,cy,r,a0=0,a1=Math.PI*2,n=40)=>Array.from({length:n+1},(_,i)=>{const a=L(a0,a1,i/n);return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];});
const ret=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];
function bonecoGiz(cx,cy,s,prog,{bracoE=1,bracoD=1,bracoDcima=false,caixaY=null}={}){ // boneco simples do Téo em giz
  const p=k=>cl(prog*6-k);
  giz(circ(cx,cy-150*s,42*s),p(0));
  giz([[cx-30*s,cy-108*s],[cx-50*s,cy+60*s],[cx+50*s,cy+60*s],[cx+30*s,cy-108*s]],p(1));
  giz([[cx-22*s,cy+60*s],[cx-26*s,cy+170*s]],p(2));giz([[cx+22*s,cy+60*s],[cx+26*s,cy+170*s]],p(2));
  if(bracoE>0)giz([[cx-40*s,cy-90*s],[cx-95*s,cy-10*s],[cx-110*s,cy+50*s]],p(3)*bracoE);
  if(bracoD>0)giz(bracoDcima?[[cx+40*s,cy-90*s],[cx+100*s,cy-150*s],[cx+105*s,cy-215*s]]:[[cx+40*s,cy-90*s],[cx+95*s,cy-10*s],[cx+110*s,cy+50*s]],p(3)*bracoD);
  giz(circ(cx-14*s,cy-155*s,5*s),p(4));giz(circ(cx+14*s,cy-155*s,5*s),p(4));}
function tanque(cx,cy,s,nivel,prog,alerta=0){ // "tanque" de energia na barriga
  giz(ret(cx-24*s,cy-36*s,48*s,72*s),prog,GZ,5);
  if(prog>=1&&nivel>0){const h=68*s*nivel;gx.fillStyle=alerta&&Math.floor(alerta*6)%2?'rgba(255,90,80,.85)':'rgba(95,210,255,.85)';gx.fillRect((cx-21*s)*PX,(cy+34*s-h)*PX,42*s*PX,h*PX);}}
function puf(cx,cy,u){if(u<=0||u>=1)return;for(let i=0;i<16;i++){const a=i*2.4,r=(20+60*u)*(1+(i%3)*.3);gx.globalAlpha=(1-u)*.8;gx.fillStyle=GZ;gx.beginPath();gx.arc((cx+Math.cos(a)*r)*PX,(cy+Math.sin(a)*r*.7-30*u)*PX,(10+8*(i%2))*(1-u*.5)*PX,0,7);gx.fill();}gx.globalAlpha=1;}
function textoGiz(t,x,y,tam,a=1,cor=GZ){gx.globalAlpha=a;gx.fillStyle=cor;gx.font=`900 ${tam*PX}px 'Inter Display','Inter',sans-serif`;gx.textAlign='center';gx.fillText(t,x*PX,y*PX);gx.globalAlpha=1;}
function icone(tipo,cx,cy,prog){
  if(tipo==='colher'){giz([[cx-6,cy+70],[cx-6,cy-10]],prog);giz(circ(cx-6,cy-40,22,0,Math.PI*2),prog);}
  if(tipo==='liq'){giz([[cx-40,cy+70],[cx+40,cy+70],[cx+34,cy+40],[cx-34,cy+40],[cx-40,cy+70]],prog);giz([[cx-30,cy+40],[cx-38,cy-60],[cx+38,cy-60],[cx+30,cy+40]],prog);}
  if(tipo==='gel'){giz(ret(cx-50,cy-90,100,180),prog);giz([[cx-50,cy-20],[cx+50,cy-20]],prog);giz([[cx+35,cy-60],[cx+35,cy-35]],prog);giz([[cx+35,cy+5],[cx+35,cy+40]],prog);}}
function seta(pts,prog,cor=AZ){giz(pts,prog,cor,8);if(prog>=1){const a=pts[pts.length-1],b=pts[pts.length-2],an=Math.atan2(a[1]-b[1],a[0]-b[0]);
  giz([[a[0]-Math.cos(an-.5)*30,a[1]-Math.sin(an-.5)*30],a,[a[0]-Math.cos(an+.5)*30,a[1]-Math.sin(an+.5)*30]],1,cor,8);}}
const tela3D=v=>{const p=v.clone().project(camK);return [(p.x*.5+.5)*1920,(-p.y*.5+.5)*1080];};
function desenhaEnergia(G){gx.setTransform(1,0,0,1,0,0);gx.clearRect(0,0,W,H);let vis=0;
  const esc=(k,ax,ay,bx,by)=>{gx.setTransform(k,0,0,k,(bx-k*ax)*PX,(by-k*ay)*PX);}; /* amplia o esquema (celular) */
  if(G>=134.0&&G<139.6){vis=sm((G-134.0)/.25); // plano 11: o tanque cheio e a energia saindo de mim
    esc(1.6,1380,630,1250,540);
    const cx=1380,cy=560,s=1.25;bonecoGiz(cx,cy,s,cl((G-134.3)/1.0));tanque(cx,cy-20*s,s,sm((G-135.9)/1.2),cl((G-135.3)/.4));
    textoGiz('NÃO VEM DO NADA',cx,920,54,sm((G-136.3)/.3));
    if(G>138.07){const u=cl((G-138.07)/1.0);seta([[cx,cy-30*s],[cx+4,cy-100*s],[cx+14*s,cy-150*s],[cx+120*s,cy-170*s],[cx+260*s,cy-175*s]],u);}}
  else if(G>=139.6&&G<143.4){vis=1; // plano 12: braço × sem braço, o tanque baixa o MESMO tanto
    esc(1.7,1025,495,960,540);const s=1.0,l=[620,600],d=[1300,600];const k=sm((G-140.2)/.8),k2=sm((G-141.6)/.8);
    bonecoGiz(l[0],l[1],s,cl((G-139.7)/.6),{bracoDcima:true});giz(ret(l[0]+60,l[1]-300-40*k,90,80),cl((G-140.0)/.4));tanque(l[0],l[1]-20,s,1-.25*k,1);
    const semBraco=G>142.3;bonecoGiz(d[0],d[1],s,cl((G-140.6)/.6),{bracoD:semBraco?0:1});giz(ret(d[0]+150,d[1]-120-180*k2,90,80),cl((G-140.9)/.4));tanque(d[0],d[1]-20,s,1-.25*k2,1);
    if(G>141.3)seta([[d[0]+20,d[1]-155],[d[0]+120,d[1]-170-90*k2],[d[0]+170,d[1]-150-180*k2]],cl((G-141.3)/.4));
    puf(d[0]+100,d[1]-20,cl((G-142.3)/.5));
    giz([[960,330],[960,860]],cl((G-139.7)/.5),'rgba(250,250,245,.35)',4);}
  else if(G>=143.4&&G<147.9){vis=1-sm((G-147.75)/.15); // plano 13: quanto mais pesado, mais o corpo paga
    esc(1.9,960,555,960,540);const X=[620,960,1300],tipos=['colher','liq','gel'],niv=[.8,.5,.1];
    X.forEach((x,i)=>{const t0=143.5+i*.7;icone(tipos[i],x,430,cl((G-t0)/.5));const p=cl((G-t0-.3)/.3);
      tanque(x,700,1.4,L(1,niv[i],sm((G-t0-.6)/.5)),p,i===2&&G>145.6?(G-145.6):0);});
    if(G>146.7){const u=sm((G-146.7)/.25);gx.save();gx.translate(1110*PX,720*PX);gx.rotate(-.06);gx.scale(u*.75,u*.75);gx.fillStyle='#fbf8ee';gx.fillRect(-170*PX,-70*PX,340*PX,140*PX);
      gx.fillStyle='#1d2330';gx.font=`900 ${46*PX}px 'Inter Display','Inter',sans-serif`;gx.textAlign='center';gx.fillText('CONTA:',0,-8*PX);gx.fillText('6 PÃES',0,44*PX);gx.restore();}}
  else if(G>=150.4&&G<153.7){vis=Math.min(sm((G-150.4)/.2),1-sm((G-153.4)/.3)); // plano 14: a energia troca de lugar: pão → barriga → olho → geladeira
    teoK.updateMatrixWorld(true);const a=tela3D(paoMao.position),b=tela3D(teoK.localToWorld(V(0,.78,.22))),c=tela3D(cabK.localToWorld(V(.05,.02,.17))),d=tela3D(GEL_C.clone().add(V(-.3,.2,.1)));
    seta([a,[L(a[0],b[0],.5)-40,L(a[1],b[1],.5)],b,[L(b[0],c[0],.5)+50,L(b[1],c[1],.5)],c,[L(c[0],d[0],.5),Math.min(c[1],d[1])-120],d],cl((G-150.5)/2.6));}
  gx.setTransform(1,0,0,1,0,0);cvE.style.opacity=vis.toFixed(3);}

// =====================================================================================
// renderAt
// =====================================================================================
function maoForma(m,forma){if(forma==='aponta'){const Y=V(0,1,0).applyQuaternion(m.quaternion),Z=V(0,-1,0);Z.addScaledVector(Y,-Z.dot(Y)).normalize();const X=V(0,0,0).crossVectors(Y,Z);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));} /* palma para baixo: o dedo aponta */
  const ds=m.children.filter(c=>c.userData&&c.userData.segs&&c.position.y<-.05).sort((a,b)=>a.position.x-b.position.x),pol=m.children.find(c=>c.userData&&c.userData.segs&&c.position.y>=-.05);
  ds.forEach((d,i)=>{const c=forma==='plana'?-.05:(i===ds.length-1?.02:1.3);d.rotation.x=-c*.55;d.userData.segs.forEach((j,k)=>j.rotation.x=-c*(k?1.1:1.3));if(forma==='plana')d.rotation.z=(i-1.5)*.08;});
  if(pol){if(forma==='aponta'){pol.rotation.x=-.5;pol.userData.segs[0].rotation.x=-.9;}else{pol.rotation.x=.05;pol.userData.segs[0].rotation.x=0;}}}
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
let RUBOR=null;{const m=new THREE.MeshBasicMaterial({color:'#ff6f7d',transparent:true,opacity:0,depthWrite:false});RUBOR=[-1,1].map(s=>{const d=new THREE.Mesh(new THREE.CircleGeometry(.05,20),m);d.position.set(s*.105,-.06,.175);d.rotation.y=s*.5;cabK.add(d);return d;});RUBOR.m=m;}
function prepara(G){
  const corr=NO_COR(G);const alvo=corr?cor:coz;if(teoK.parent!==alvo)alvo.add(teoK);mochila.visible=corr;
  BT=corr&&G>=LANCE0&&G<LANCE1?G-LANCE0:null;
  const T=corr?WC(G):G;
  const pt=posTeo(T);teoK.position.copy(pt.p);teoK.position.y=-.22*(pt.ag||0)*ESC_T-.47*(pt.se||0)*ESC_T;teoK.rotation.y=pt.ry;
  caio.visible=!corr;celCaio.visible=!corr;
  if(!corr){const [pc,ry,pa]=posCaio(G);caio.position.copy(pc);caio.rotation.y=ry;caio.userData.pa=pa;}
  const [pl,rl]=posLara(T);lara.position.copy(pl);lara.rotation.y=rl;lara.visible=corr;caderno.visible=corr;figs.forEach(f=>{f.P.grupo.visible=corr;f.cel.visible=false;});
  RUBOR.m.opacity=!corr?0:BT!==null?.5*sm((BT-6.4)/.5):.55*Math.min(T<160.1?0:1,1-sm((T-163.5)/1.0));
  if(!corr){const hora=horaDe(G);desenhaHora(hora);desenhaJanela(G,hora);const dh=cl((hora-7.2)/1.4);sol.position.set(L(-6,-5,dh),L(5.5,7.2,dh),L(1.5,-.5,dh));
    ET=estadoTeo(G);EC=estadoCaio(G);EC.passoAmp=caio.userData.pa||0;EC.passo=G*10;PK.anima(G);PC.anima(G);estadoObjetos(G);ET=estadoTeo(G);PK.anima(G);
    const a=PC.maos.esq.getWorldPosition(V(0,0,0)).add(V(0,.05,0));celCaio.position.copy(a);celCaio.lookAt(a.clone().add(V(0,-1,0)).lerp(faceW(),sm((G-109.7)/.4)));celCaio.rotateZ(Math.PI/2);celCaio.userData.led.visible=G>110.1&&Math.floor(G*2)%2===0;
    segundo.rotation.z=-Math.floor(G)*Math.PI/30;
    vapores.forEach((v,i)=>{const u=((G*.35+i/6)%1);v.position.set(.5+Math.sin(G*1.3+i*2)*.02*u*3,1.09+u*.32,.18+Math.cos(G+i)*.015);v.scale.setScalar(.05+u*.11);v.material.opacity=.16*Math.sin(u*Math.PI);});
    for(let i=0;i<240;i++){const a=i*7.31,u=((G*.03+i*.0137)%1);poeiraP[i*3]=-2.6+((i*.618)%1)*2.4+Math.sin(G*.3+a)*.05;poeiraP[i*3+1]=.9+((i*.377)%1)*1.8+u*.3;poeiraP[i*3+2]=-1.9+((i*.271)%1)*1.8;}poeiraG.attributes.position.needsUpdate=true;
  }else{
    estadoFigs(T);estadoCaderno(T);EL=estadoLara(T);estadoFone(T);PL.anima(T);ET=estadoTeo(T);PK.anima(T);estadoCaderno(T);EL=estadoLara(T);PL.anima(T);ET=estadoTeo(T);PK.anima(T);figs.forEach(f=>f.P.anima(T));estadoCaderno(T);
    for(let i=0;i<300;i++){const u=((G*.02+i*.0131)%1);poCP[i*3]=-1.4+((i*.618)%1)*1.6;poCP[i*3+1]=.4+((i*.377)%1)*2.2+u*.2;poCP[i*3+2]=2-((i*.271)%1)*14;}poC.attributes.position.needsUpdate=true;
  }
  return T;
}
function camLance(b){let cp,ca,fov=38;teoK.updateMatrixWorld(true);lara.updateMatrixWorld(true);const h=cabL.localToWorld(V(0,0,0));
  if(b<.9){cp=V(-.25,1.45,-5.75);ca=V(.15,1.3,-3.1);fov=40;}                                   /* esbarrão, o caderno escapa */
  else if(b<1.5){cp=teoK.localToWorld(V(.62,1.4,.7));ca=faceW().add(V(0,-.08,0));fov=34;}      /* o Téo vê */
  else if(b<2.6||(b>=4.55&&b<5.3)){cp=V(1.0,1.45,-5.9);ca=V(.15,.95,-3.2);fov=44;}             /* caderno caindo... para / volta para a mão */
  else if(b<3.6){cp=h.clone().add(V(-.3,-.32,-1.0));ca=h.clone().add(V(0,-.14,0));fov=36;}     /* a Lara estranha */
  else if(b<4.55){cp=teoK.localToWorld(V(.75,1.3,1.0));ca=teoK.localToWorld(V(.15,1.02,.4));fov=42;} /* o Téo aponta o dedo, olho e cabelo acesos */
  else if(b<7.1){cp=V(1.1,1.5,-.95);ca=V(.05,1.2,-3.0);fov=42;}                                 /* ela olha para ele, para a mão; ele esconde */
  else if(b<8.3){cp=V(-.6,1.75,-.9);ca=V(.3,1.55,-3.2);fov=38;}                                 /* "...Foi você?" */
  else{cp=lara.localToWorld(V(-.75,1.72,-1.1));ca=faceW().add(V(0,-.25,0));fov=36;}           /* ele congela */
  cp.add(tr(b+155,.005));return {cp,ca,fov};}
function camCorredor(T){if(BT!==null)return camLance(BT);let cp,ca,fov=36;
  if(T<150.4){cp=V(.25,1.55,3.2);ca=V(-.2,1.25,-6);fov=40;}
  else if(T<152.0){cp=V(.15,1.6,1.6);ca=V(-.3,1.5,-3);fov=36;}
  else if(T<155.5){teoK.updateMatrixWorld(true);const f=faceW();const k=sm((T-152)/3.5);cp=f.clone().add(V(L(.42,.36,k),-.05,L(1.3,1.1,k)));ca=f.clone().add(V(-.1,-.05,0));fov=32;}
  else if(T<156.6){cp=V(-.25,1.45,-5.75);ca=V(.15,1.3,-3.1);fov=40;}
  else if(T<158.25){if(T>157.15&&T<157.55){teoK.updateMatrixWorld(true);const f=cabK.localToWorld(V(-.06,.03,.15));cp=teoK.localToWorld(V(.05,1.27,.55));ca=f;fov=18;} // lampejo azul no olho
    else{cp=V(-.15,.42,-5.0);ca=caderno.position.clone();fov=38;}}
  else if(T<159.3){cp=V(-.6,1.75,-.9);ca=V(.3,1.55,-3.2);fov=38;}
  else if(T<160.1){lara.updateMatrixWorld(true);cp=lara.localToWorld(V(-.75,1.72,-1.1));ca=faceW().add(V(0,-.25,0));fov=36;}
  else if(T<162.3){teoK.updateMatrixWorld(true);const f=faceW();cp=teoK.localToWorld(V(.22,1.33,.85));ca=f;fov=30;}
  else if(T<166.75||(T>=167.15&&T<169.9)){teoK.updateMatrixWorld(true);cp=teoK.localToWorld(V(-.72,1.6,-1.0));ca=cabL.localToWorld(V(0,-.1,0));fov=32;}
  else if(T<167.15){cp=V(.2,1.6,-3.0);ca=V(-1.66,1.75,-4.6);fov=40;} // as janelas FECHADAS
  else if(T>=177.65&&T<178.25){lara.updateMatrixWorld(true);const h=cabL.localToWorld(V(0,0,0));cp=V(lara.position.x-1.15,h.y+.03,lara.position.z+.6);ca=h.clone().add(V(0,-.05,0));fov=28;} /* insert: ela olha para trás */
  else{const k=sm((T-169.9)/10);cp=V(L(-.2,-.1,k),L(1.6,1.68,k),L(-.6,.5,k));ca=V(-.4,1.3,-3.6);fov=40;}
  cp.add(tr(T,.006));return {cp,ca,fov};}
window.renderAt=t=>{
  const G=t+109;let cp,ca,fov=34,escuro=0,filtro='none',regra=0;
  const T=prepara(G);
  if(G<111.1){if(G<109.5){const k=sm((G-109)/.5);cp=V(L(.85,.82,k),L(1.6,1.6,k),L(2.15,2.05,k));ca=V(.4,1.38,-.6);fov=38;cp.add(tr(G,.005));}else{const k=sm((G-109.5)/1.6);cp=V(L(-1.8,-1.7,k),L(1.55,1.5,k),L(-.3,-.4,k));ca=V(-.3,.8,-1.6);fov=40;}}
  else if(G<113.0){const k=sm((G-111.1)/1.9);cp=V(L(.95,.85,k),1.6,L(1.05,.85,k));ca=V(-.25,1.45,-.5);fov=34;cp.add(tr(G,.006*(1+k)));}
  else if(G<114.3){cp=V(-1.1,1.15,-.6);ca=LIQ_ILHA.clone().add(V(0,.4,0));fov=26;cp.add(tr(G,.012));}
  else if(G<114.83){cp=V(.3,1.75,1.45);ca=V(.3,1.68,-.75);fov=36;} // pausa cômica: câmera parada
  else if(G<116.3){teoK.updateMatrixWorld(true);const k=sm((G-114.83)/1.47);cp=teoK.localToWorld(V(-.75,1.9,L(-1.05,-.9,k)));ca=GEL_C.clone().add(V(0,.1,0));fov=40;cp.add(tr(G,.006));}
  else if(G<117.5){const sh=.008+.02*sm((G-116.3)/1.2);if(Math.floor((G-116.3)/.4)%2===0){cp=V(1.8,.4,-.5);ca=V(2.35,.22,-1.7);fov=40;}else{teoK.updateMatrixWorld(true);const f=faceW();cp=teoK.localToWorld(V(.28,1.6,.85));ca=f;fov=30;}cp.add(tr(G*2,sh));}
  else if(G<118.8){cp=V(-.7,1.85,1.75);ca=V(1.4,.95,-1.1);fov=42;cp.add(tr(G*3,G>117.7&&G<118.1?.03*(1-(G-117.7)/.4):.004));} // a queda balança a cozinha
  else if(G<122.2){const k=sm((G-118.8)/3.4);cp=V(L(1.65,1.5,k),.5,L(.4,.2,k));ca=V(.6,.85,-1.0);fov=40;cp.add(tr(G,.005));}
  else if(G<123.75){cp=V(.75,1.65,.95);ca=V(-.5,1.75,-2.0);fov=40;}
  else if(G<127.0){const i=Math.max(0,nMord(G)-1);cp=V(.05+[0,-.08,.06,-.04,.08,0][i],1.5+[0,.03,-.02,.02,0,-.02][i],1.4+[0,-.1,.05,-.15,0,-.05][i]);ca=V(-.05,1.35,-.6);fov=36;} // jump-cuts
  else if(G<131.9){cp=V(-.45,1.6,1.45);ca=V(.25,1.55,-.85);fov=36;cp.add(tr(G,.006));}
  else if(G<134.0){const k=sm((G-131.9)/2.1);cp=V(L(.4,.3,k),1.7,L(2.5,2.3,k));ca=V(.2,1.4,-.6);fov=38;regra=1;}
  else if(G<147.9){cp=V(.75,1.5,1.55);ca=V(.6,1.35,-.6);fov=36;escuro=G<139.6?.4*sm((G-134)/.3):.6;if(G>=139.6){filtro=`blur(${(8*PX).toFixed(2)}px)`;}if(G>147.75)escuro*=1-sm((G-147.75)/.15);}
  else if(G<155.6){const k=sm((G-147.9)/7.7);cp=V(L(-.6,-.5,k),1.55,L(1.5,1.3,k));ca=V(.6,1.25,-.9);fov=42;cp.add(tr(G,.005));}
  else if(G<159.1){teoK.updateMatrixWorld(true);const f=faceW();const k=sm((G-155.6)/3.2);cp=teoK.localToWorld(V(-.1,1.3,L(1.0,.72,k)));ca=f.clone().add(V(.06,0,0));fov=30;
    if(G>158.8){const w=sm((G-158.8)/.3);ca.add(V(3.5*w,0,0));filtro=`blur(${(10*w*PX).toFixed(2)}px)`;}} // whip-pan para a direita
  else{const c=camCorredor(T);cp=c.cp;ca=c.ca;fov=c.fov;if(G<159.45){const w=1-sm((G-159.1)/.35);ca.add(V(-3*w,0,0));filtro=`blur(${(10*w*PX).toFixed(2)}px)`;}}
  if(CAM_DBG.length){cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);fov=CAM_DBG[6]||36;}
  camK.position.copy(cp);camK.up.set(0,1,0);camK.lookAt(ca);camK.fov=fov;camK.updateProjectionMatrix();camAtual.copy(cp);
  camK.updateMatrixWorld(true);PK.anima(T);poderCabelo(ET.poder||0);if(NO_COR(G)){PL.anima(T);figs.forEach(f=>f.P.anima(T));}else PC.anima(G);
  if(BT!==null&&BT>3.7&&BT<6.45)maoForma(PK.maos.dir,'aponta');if(BT===null&&NO_COR(G)&&T>174.1&&T<175.05)maoForma(PK.maos.dir,'plana');if(!NO_COR(G)&&G>127.5&&G<128.4)maoForma(PC.maos.dir,'plana');
  renderCena(NO_COR(G)?cor:coz);
  // placa REGRA 2: igual à REGRA 1 (mesma entrada, escala, espaçamento, faixa e flash)
  if(regra){const a=sm((G-132.0)/.3)*(1-sm((G-133.7)/.3));filtro=`blur(${((a*8)*PX).toFixed(2)}px) brightness(${(1-a*.25).toFixed(2)})`;const e=$('TEXTO_regra2');e.style.opacity=a.toFixed(3);e.style.transform=`scale(${L(1.25,1,sm((G-132.0)/.4)).toFixed(3)})`;e.style.letterSpacing=`${L(.3,.12,sm((G-132.0)/.45)).toFixed(3)}em`;$('EFEITO_faixa').style.opacity=(a*.9).toFixed(3);$('EFEITO_flash').style.opacity=((1-sm((G-131.9)/.2))*.3*(G>131.9?1:0)).toFixed(3);}
  else{$('TEXTO_regra2').style.opacity=0;$('EFEITO_faixa').style.opacity=0;$('EFEITO_flash').style.opacity=0;}
  // contador dos pães
  const np=G>=123.75&&G<127.0?nMord(G):0;const tp=$('TEXTO_paes');tp.style.opacity=np?'1':'0';if(np){tp.textContent=String(np);const u=cl((G-MORD[np-1])/.2);tp.style.transform=`scale(${L(1.4,1,sm(u)).toFixed(3)})`;}
  desenhaEnergia(G);
  r.domElement.style.filter=filtro;
  $('EFEITO_escuro').style.opacity=escuro;
};
if(window.DBG)window.DBG();
window.pronto=true;
</script></body></html>
