// =====================================================================================
// ESTADOS POR QUADRO (tudo é função de t). k,b = batida atual e tempo dentro dela.
// =====================================================================================
const PL=(g,x,y,z)=>W2(g,V(x,y,z));
const add_=(a,b_)=>a.clone().add(b_);
// planos dentro do vídeo (moldura vertical de celular) e na cozinha
const noVideo=k=>k==='b1'||k==='b3'||k==='b4'||k==='b6';
const naCozinha=k=>k==='b2'||k==='b5'||k==='b7';
// ---------- lápis: ângulo (eixo vertical) por quadro. Gira no b4, continua no vídeo durante o b5, para apontando para a câmera do vídeo no b6 ----------
const LAP_K=[[0,.3],[7.4,.3],[8.0,.3],[8.6,.3+Math.PI],[9.6,.3+3*Math.PI],[12.4,32.0],[13.2,Math.PI/2+10*Math.PI]];
function lapisAng(t){if(t>=FINAL0){const x=t-FINAL0;const A0=Math.PI/2+10*Math.PI,AF=Math.PI+14*Math.PI;   // tela final: gira e para apontando para a direita da tela (para o vídeo indicado)
    const u=cl(x/3.6);return L(A0,AF,1-Math.pow(1-u,3));}
  for(let i=1;i<LAP_K.length;i++){const [t1,a1]=LAP_K[i],[t0,a0]=LAP_K[i-1];if(t<t1){let u=(t-t0)/(t1-t0);if(i===3)u=u*u;if(i===LAP_K.length-1)u=1-(1-u)*(1-u);return L(a0,a1,u);}}
  return LAP_K[LAP_K.length-1][1];}
function lapisEstado(t){const [k,b]=batida(t);const p=LAPIS_P.clone();let rx=0,lift=0;
  if(k==='b4'&&b<.6){rx=Math.sin(t*70)*.06*sm(b/.15);p.x+=Math.sin(t*53)*.0008;}  // treme antes de girar
  const gir=(t>8.0&&t<13.2)||(t>FINAL0&&t<FINAL0+3.6);if(gir)lift=.0015*Math.min(1,sm((t-8.0)/.3),1-sm((t-12.9)/.3)+(t>FINAL0?1:0));
  return {p,ry:lapisAng(t),rx,lift};}
// ---------- colher: treme na tigela (b5) quando o Téo se assusta; para quando ele encosta a mão na ilha ----------
function colherTreme(t){const [k,b]=batida(t);if(k!=='b5')return 0;return sm((b-.5)/.2)*(1-sm((b-1.65)/.15));}
// ---------- poder (cabelo azul fraco por emoção) ----------
function poderTeo(t){const [k,b]=batida(t);if(k==='b5')return .22*sm((b-.4)/.3)*(1-sm((b-1.5)/.4)); /* azul FRACO (~40 %), só emoção */return 0;}
// ---------- celular na mão do Téo ----------
function celModo(t){const [k,b]=batida(t);
  if(k==='b5')return {perto:L(.55,1,sm(b/.6))*(1-sm((b-1.9)/.6))}; // já no quadro desde o 1º quadro do close (sem entrar pela borda)
  if(k==='b7')return {baixo:sm((b-1.0)/1.0)};
  if(k==='b2'&&b<1.4)return {pov:1}; /* POV: celular baixo e perto do peito, braço entra pela borda de baixo (rev. P9 #12) */
  return {};}
function celPoseTeo(m){teo.updateMatrixWorld(true);const f=faceT();const loc=V(.04,1.02,.34);if(m.perto)loc.lerp(V(.03,1.16,.29),m.perto);if(m.baixo)loc.lerp(V(.1,.84,.3),m.baixo);if(m.pov)loc.set(.04,1.0,.36);
  const C=teo.localToWorld(loc);const up=teo.localToWorld(V(0,1,0)).sub(teo.localToWorld(V(0,0,0))).normalize();
  const n=f.clone().sub(C).normalize();if(m.baixo)n.lerp(up.clone().add(n),m.baixo*.4).normalize();const u=up.clone().addScaledVector(n,-up.dot(n)).normalize();
  const lado=teo.localToWorld(V(-1,0,0)).sub(teo.localToWorld(V(0,0,0)));const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();
  return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
const CEL_C=()=>cel.getWorldPosition(V());
const MAO_ILHA=PL(coz,.22,1.0,-.36); // onde a mão esquerda do Téo encosta na ilha (ao lado da tigela) para a colher parar
// ---------- Téo ----------
function olharTeo(t){const [k,b]=batida(t);
  if(k==='b5'&&b>1.1&&b<1.95)return COLHER_P.clone();
  if(k==='b7'&&b>1.3)return teo.localToWorld(V(-.3,1.7,3));
  return CEL_C();}
function estadoTeo(t){const [k,b]=batida(t);const P=POSE0();P.senta=1;P.cadeira=1; /* sentado no banquinho da ilha */P.olhar=olharTeo(t);
  const hd=mirar(teo,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.2);P.mCurve=.05;P.browUp=.3;P.eyeOpen=.9;
  const pw=poderTeo(t);P.poder=pw;
  teo.updateMatrixWorld(true);const fr=(x,y,z)=>teo.localToWorld(V(x,y,z));
  P.armL=[[0,'rest']];P.modeL='relax'; // braço esquerdo solto ao lado do corpo
  if(k==='b2'){P.browUp=.35;P.browDet=.15;P.mCurve=0;}
  if(k==='b3'||k==='b4'){P.browUp=.4;P.browDet=.2;P.mCurve=0;}
  if(k==='b5'){const s=sm(b/.3);P.eyeOpen=L(.9,1.25,s);P.browUp=L(.4,1,s);P.mOpen=.12*s*(1-sm((b-1.9)/.5));P.mCurve=L(0,-.05,s);P.semPiscar=b<1.9;
    // mão esquerda vai até a ilha e encosta (1.2 → 1.6); a colher para em 1.65
    P.breathe=.03*pulso(b,1.5,.8); // respira fundo e a colher para (sem mão na mesa: nada para atravessar)
    if(b>1.9){const u=sm((b-1.9)/.6);P.eyeOpen=L(1.25,1.0,u);P.browUp=L(1,.6,u);P.mCurve=L(-.05,.1,u);}}
  if(k==='b6'){P.eyeOpen=1.0;P.browUp=.6;P.mCurve=L(.1,.3,sm((b-1.6)/.6));}
  if(k==='b7'){const s=sm(b/.5);P.mCurve=L(.3,.5,s);P.eyeOpen=L(1,.85,s);P.browUp=.45;P.shrug=-.2*pulso(b,.6,1.0);P.breathe=.025*Math.sin(t*1.8);P.nod=.06*pulso(b,1.4,.8);}
  return P;}
// ---------- menina ----------
function olharMenina(t){const [k,b]=batida(t);const lap=W2(osa,LAPIS_P);
  if(t>=B.b6+.95&&t<B.b8)return camV.position.clone(); // olha direto para a câmera do vídeo (para o Téo, para nós)
  return lap;}
function estadoMenina(t){const [k,b]=batida(t);const P=POSE0();P.senta=1;P.cadeira=1;P.olhar=olharMenina(t);
  const hd=mirar(menina,P.olhar,.5);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.014*Math.sin(t*2.4);P.eyeOpen=1.05;P.browUp=.35;P.mCurve=.1;
  menina.updateMatrixWorld(true);const fr=(x,y,z)=>menina.localToWorld(V(x,y,z));
  const mz=W2(osa,V(0,MESA_O+.025,.06));P.armR=[[0,mz.clone().add(V(-.27,0,0))]];P.armL=[[0,mz.clone().add(V(.27,0,0))]];P.modeR=P.modeL='relax';  // mãos abertas apoiadas na beira da mesa, bem longe do lápis (o público vê que ela não toca)
  const conc=(t>=B.b3+.8&&t<B.b6+.8)?1:0;if(t>=B.b3){const c=sm((t-B.b3-.8)/.8)*(1-sm((t-B.b6-.6)/.4));P.browDet=.35*c;P.eyeOpen=L(1.05,.95,c);P.mCurve=L(.1,-.02,c);P.semPiscar=c>.5&&t>B.b4&&t<B.b4+1.6;}
  if(t>=B.b6+.95){const u=sm((t-B.b6-.95)/.3),s=sm((t-B.b6-1.5)/.6);P.eyeOpen=L(.95,1.1,u);P.browUp=L(.35,.55,u);P.mCurve=L(.05,.42,s);P.roll=-.05*s;}
  return P;}
