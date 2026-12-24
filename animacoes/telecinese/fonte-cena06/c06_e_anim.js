
// =====================================================================================
// ESTADOS POR QUADRO. Tudo é função de t (tempo da página). k,b = batida atual e tempo dentro dela.
// =====================================================================================
function maoForma(m,forma){if(forma==='aponta'){const Y=V(0,1,0).applyQuaternion(m.quaternion),Z=V(0,-1,0);Z.addScaledVector(Y,-Z.dot(Y)).normalize();const X=V(0,0,0).crossVectors(Y,Z);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));}
  const ds=m.children.filter(c=>c.userData&&c.userData.segs&&c.position.y<-.05).sort((a,b)=>a.position.x-b.position.x),pol=m.children.find(c=>c.userData&&c.userData.segs&&c.position.y>=-.05);
  ds.forEach((d,i)=>{const c=i===ds.length-1?.02:1.3;d.rotation.x=-c*.55;d.userData.segs.forEach((j,k)=>j.rotation.x=-c*(k?1.1:1.3));});
  if(pol){pol.rotation.x=-.5;pol.userData.segs[0].rotation.x=-.9;}}
const LABP=(x,y,z)=>LAB.clone().add(V(x,y,z));
const JANELA=V(1.2,Y1+1.5,0);
const CX=i=>{const c=caixas[i];c.updateMatrixWorld(true);return c.localToWorld(V(0,CX_L/2,0));};
// ---------- lugares ----------
const TEO_Q=V(.1,Y1,-1.6),TEO_J=V(1.2,Y1,-.62),TEO_PAREDE=V(2.15,Y1,-.34);
const TEO_PORTA=V(-1.5,.01,-.5),VAR_PORTA=V(-1.5,.14,.72),VAR_SAI=V(-.8,.005,3.45);
const TEO_LAB=LABP(0,0,1.45),HEL_LAB=LABP(1.2,0,.78),VAR_LAB=LABP(-1.25,0,-3.45);
const SUV1_X=-1.4,SUV2_X=4.6,SUV_Z=5.0;
// deitado: de lado na cama (cabeça em −x, rosto para +z). Sentado: na cama, de frente para +x
const Q_DEIT=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,Math.PI/2)),Q_SENT=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,Math.PI/2,0));
const P_DEIT=V(-.1,Y1+.86,-2.95),P_SENT=V(-1.3,Y1-.04,-2.95);
// ---------- poder (cabelo) do Téo: só no laboratório. Caixa vazia = leve (fraco); caixa com o objeto = pesa (médio) ----------
const ORDEM=[2,0,0,1,2,1,0,2]; // tentativas 2–9 (índice da caixa que sobe); a 10ª é a caixa 3
function poderTeo(t){const [k,b]=batida(t);
  if(k==='b19'){if(b<2.3)return .32*sm((b-.55)/.25)*(1-sm((b-2.0)/.3))+.0;return .58*sm((b-2.45)/.3)*(1-sm((b-4.4)/.5))+.0;}
  if(k==='b20')return .45+.1*Math.sin(b*8.4);
  if(k==='b21')return .5*sm(b/.2)*(1-.4*sm((b-1.3)/.6));
  if(k==='b22')return L(.3,.22,cl(b/6));
  if(k==='b23')return .22*(1-sm((b-.6)/3.0));
  return 0;}
// ---------- caixas do laboratório: [subida, tremor] por caixa ----------
function caixasEstado(t){const [k,b]=batida(t);const s=[[0,0],[0,0],[0,0]];
  if(k==='b19'){s[0][0]=.25*sm((b-.8)/.6)*(1-sm((b-1.65)/.55));s[1][1]=(b>2.65&&b<3.05)?.006:0;s[1][0]=.2*sm((b-3.0)/.8)*(1-sm((b-4.1)/.45));if(b>3.0&&b<4.4)s[1][1]=.008;}
  if(k==='b20'){const i=Math.min(7,Math.floor(b/.75)),c=b-i*.75,j=ORDEM[i];if(c<.15)s[j][1]=.006;s[j][0]=.18*sm((c-.15)/.25)*(1-sm((c-.47)/.22));}
  if(k==='b21'){s[2][0]=.22*sm((b-.2)/1.0)*(1-sm((b-3.6)/1.0));s[2][1]=b<.2?.006:(b<1.3?.004:0);}
  return s;}
function contagem(t){const [k,b]=batida(t);if(t<B.b19)return [1,false,0];if(k==='b19')return [1,b>4.6,b>4.6?1-sm((b-4.6)/.5):0];
  if(k==='b20'){const i=Math.min(7,Math.floor(b/.75)),c=b-i*.75;const n=c>.45?i+2:i+1;return [n,true,c>.45?1-sm((c-.45)/.3):0];}
  if(k==='b21')return b>1.3?[10,true,1-sm((b-1.3)/.6)]:[9,true,0];return [10,true,0];}
// ---------- posição do Téo ----------
function posTeo(t){const [k,b]=batida(t);let p=TEO_Q.clone(),ry=0,q=null,pa=0,ph=0,se=0;
  if(t<B.b4){if(k==='b3'&&b>4.1){const u=sm((b-4.1)/.4);q=Q_DEIT.clone().slerp(Q_SENT,u);p=P_DEIT.clone().lerp(P_SENT,u);se=u;}else{q=Q_DEIT.clone();p=P_DEIT.clone();}}
  else if(k==='b8'){if(b<3.9){p=TEO_J.clone();ry=0;}else{p=TEO_PAREDE.clone();ry=Math.PI;}}
  else if(k==='b13'){const u=sm(b/1.4);p=TEO_Q.clone().lerp(V(1.0,Y1,-.66),u);ry=RY(TEO_Q,V(1.0,Y1,-.66))*(1-sm((b-1.1)/.4));pa=1-sm((b-1.2)/.3);ph=b*13;}
  else if(k==='b14'){p=V(1.0,Y1,-.66);ry=0;if(b>5.9){p.z-=.35*sm((b-5.9)/.5);}}
  else if(k==='b15'||k==='b16'){p=TEO_PORTA.clone();ry=0;}
  else if(t>=B.b17){p=TEO_LAB.clone();ry=Math.PI;}
  return {p,ry,q,pa,ph,se};}
// ---------- celular do Téo: onde está e o que mostra ----------
// tela: 'bloq' (notificações) · 'video' · 'mont' · 'pausa' · 'chama' · 'lara'
function celModo(t){const [k,b]=batida(t);
  if(k==='b1')return {mesa:true,tela:'bloq',vib:0,n:2};
  if(k==='b2')return {mesa:true,tela:'bloq',vib:1,n:2+Math.floor(b*2.2)};
  if(k==='b3')return {mao:'lendo',tela:'video',u:b};
  if(k==='b4')return {mao:'lendo',tela:'video',u:b,quarenta:b>1.2};
  if(k==='b5')return {mao:'lendo',tela:'mont',u:b};
  if(k==='b6')return {mao:'lendo',perto:sm((b-.9)/1.0),tela:b<.35?'video':'pausa',u:b};
  if(k==='b7')return {mao:'lendo',baixo:sm((b-3.7)/1.6),tela:'chama',u:b};
  if(k==='b22'&&b>1.8)return {mao:'lendo',sai:1-sm((b-1.8)/.6),tela:'lara',u:b-2.0};
  if(k==='b23')return {mao:'lendo',tela:'lara',u:9};
  return null;}
function celPoseTeo(m){teo.updateMatrixWorld(true);const f=faceT();const loc=V(.04,1.02,.34);if(m.perto)loc.lerp(V(.03,1.22,.27),m.perto);if(m.baixo)loc.lerp(V(.1,.72,.25),m.baixo);if(m.sai)loc.lerp(V(.16,.62,.1),m.sai);
  const C=teo.localToWorld(loc);const up=teo.localToWorld(V(0,1,0)).sub(teo.localToWorld(V(0,0,0))).normalize();
  const n=f.clone().sub(C).normalize();if(m.baixo)n.lerp(up.clone().multiplyScalar(1).add(n),m.baixo*.4).normalize();const u=up.clone().addScaledVector(n,-up.dot(n)).normalize();
  const lado=teo.localToWorld(V(-1,0,0)).sub(teo.localToWorld(V(0,0,0)));const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();
  return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
const CEL_MESA=V(-2.12,Y1+.605,-2.05);
// ---------- olhares ----------
const olharTeo=t=>{const [k,b]=batida(t);
  if(t<B.b4){if(k==='b2'&&b>2.5)return CEL_MESA.clone();if(k==='b3')return cel.getWorldPosition(V());return teo.localToWorld(V(0,1.6,1.5));}
  if(t<B.b8||k==='b22'&&b>2.0||k==='b23')return cel.getWorldPosition(V());
  if(k==='b8'){if(b<3.9)return b<1.0?JANELA.clone().add(V(.25,0,1)):V(-.5,.5,3.5);return V(.6,Y1+1.4,-2.5);}
  if(k==='b13')return b<1.2?V(1.0,Y1+1.5,0):V(.5,0,5);
  if(k==='b14')return faceV();
  if(k==='b15')return faceV();
  if(k==='b16'){if(b>.3&&b<1.5)return V(.2,1.5,3.0);return faceV();}
  if(k==='b17')return b<6?faceH():CX(1);
  if(k==='b18'){if(b<.6)return CX(1);if(b<1.7)return CX(0);if(b<2.8)return CX(1);if(b<3.9)return CX(2);return monitor.localToWorld(V(0,1.4,0));}
  if(k==='b19'){if(b<2.35)return CX(0);if(b<4.6)return CX(1);return monitor.localToWorld(V(0,1.4,0));}
  if(k==='b20'){const i=Math.min(7,Math.floor(b/.75));return CX(ORDEM[i]);}
  if(k==='b21'){if(b<1.4)return CX(2);return faceH();}
  if(k==='b22'){if(b<.6)return teo.localToWorld(V(.1,.6,.3));return faceH();}
  return faceH();};
// ---------- Téo ----------
function estadoTeo(t){const [k,b]=batida(t);const P=POSE0();P.olhar=olharTeo(t);
  const hd=mirar(teo,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.breathe=.012*Math.sin(t*2.2);P.mCurve=.05;P.browUp=.25;
  const ps=posTeo(t);P.passoAmp=ps.pa;P.passo=ps.ph;P.senta=ps.se;
  const pw=poderTeo(t);P.poder=pw;P.semPiscar=pw>.4;
  teo.updateMatrixWorld(true);const frente=(x,y,z)=>teo.localToWorld(V(x,y,z));
  if(k==='b1'||(k==='b2'&&b<2.5)){P.eyeOpen=0;P.semPiscar=true;P.faceX=0;P.faceY=0;P.mCurve=0;P.mOpen=.04;P.breathe=.03*Math.sin(t*1.4);P.browUp=0;
    P.armR=[[0,frente(.18,.95,.25)]];P.modeR='relax';}
  if(k==='b2'){P.armR=[[bt('b2',1.4),frente(.18,.95,.25)],[bt('b2',2.6),CEL_MESA.clone().add(V(.25,.12,0))],[bt('b2',3.4),CEL_MESA.clone().add(V(0,.06,0))]];P.modeR='relax';
    if(b>=2.5){P.eyeOpen=L(.0,.55,sm((b-2.5)/.25));P.semPiscar=b<3.2;P.browUp=.05;P.browSad=.3;P.mCurve=-.05;}}
  if(k==='b3'){P.eyeOpen=.55;P.browSad=.3;P.mCurve=-.05;if(b>3.3){const s=sm((b-3.3)/.2);P.eyeOpen=L(.55,1.3,s);P.browUp=L(.1,1,s);P.browSad=.2;P.mOpen=.15*s;P.mCurve=-.1;P.breathe=.03*Math.sin(t*6)*s;}}
  if(k==='b4'){P.eyeOpen=1.15;P.browUp=.8;P.mOpen=.08;if(b>2.8){const s=sm((b-2.8)/.5);P.eyeOpen=L(1.15,1.3,s);P.browSad=.85*s;P.browUp=L(.8,1,s);P.mOpen=L(.08,.22,s);P.mCurve=-.35*s;P.shrug=.3*s;P.breathe=.03*Math.sin(t*9)*s;}}
  if(k==='b5'){P.eyeOpen=1.15;P.browSad=.6+.3*sm(b/5);P.browUp=.7;P.mCurve=-.25-.15*sm(b/5);P.mOpen=.06;P.armL=[[0,frente(-.02,1.0,.38)]];P.modeL='relax';}
  if(k==='b6'){P.browDet=.2+.6*sm((b-.5)/.4);P.browUp=.4;P.eyeOpen=.92;P.mCurve=-.15;
    P.armL=[[bt('b6',.0),'rest'],[bt('b6',.25),frente(.0,1.03,.4)],[bt('b6',.55),frente(-.1,.95,.3)],[bt('b6',.85),'rest']];
    if(b>5.0){const s=sm((b-5.0)/.5);P.browDet=.9;P.eyeOpen=L(.92,1.12,s);P.browSad=.4*s;P.mOpen=.1*s;P.mCurve=-.25;}}
  if(k==='b7'){P.browSad=.5;P.browUp=.55;P.eyeOpen=1.0;P.mCurve=-.1;if(b>3.6){const s=sm((b-3.6)/.6);P.browSad=.75;P.eyeOpen=L(1,.8,s);P.slouch=.35*s;P.mCurve=-.25*s;P.nod=-.15*s;}}
  if(k==='b8'){if(b<3.9){P.armR=[[bt('b8',.15),'rest'],[bt('b8',.35),V(1.52,Y1+1.6,-.24)],[bt('b8',.85),V(1.82,Y1+1.6,-.24)]];P.modeR='relax';P.eyeOpen=1.1;P.browUp=.6;
      if(b>2.6){const s=sm((b-2.6)/.3);P.eyeOpen=L(1.1,1.3,s);P.browUp=1;P.mOpen=.15*s;P.armR=[[bt('b8',2.95),V(1.82,Y1+1.6,-.24)],[bt('b8',3.3),V(1.48,Y1+1.6,-.24)],[bt('b8',3.8),'rest']];}}
    else{P.eyeOpen=1.25;P.browUp=.9;P.browSad=.5;P.mOpen=.14;P.mCurve=-.2;P.breathe=.05*Math.sin(t*7);P.slouch=-.1;P.armR=[[0,frente(.24,.75,-.08)]];P.armL=[[0,frente(-.24,.75,-.08)]];P.modeR=P.modeL='palma';}}
  if(k==='b13'){P.browDet=.5;P.eyeOpen=1.0;P.mCurve=-.1;if(b>1.2){P.armR=[[bt('b13',1.2),'rest'],[bt('b13',1.6),V(1.42,Y1+1.55,-.24)]];P.modeR='relax';}}
  if(k==='b14'){P.armR=[[0,V(1.42,Y1+1.55,-.24)]];P.eyeOpen=1.05;P.browDet=.5;if(b>5.9){const s=sm((b-5.9)/.3);P.eyeOpen=L(1.05,1.3,s);P.browUp=1;P.browSad=.5;P.mOpen=.18*s;P.armR=[[bt('b14',5.9),V(1.42,Y1+1.55,-.24)],[bt('b14',6.3),'rest']];}}
  if(k==='b15'){P.eyeOpen=1.15;P.browUp=.75;P.browSad=.45;P.mCurve=-.15;P.armL=[[0,V(-1.15,1.05,-.35)]];P.modeL='relax';
    if(b>5.0&&b<5.9){const s=pulso(b,5.05,.8);P.nod=.12*s;P.shrug=.15*s;P.mOpen=0;P.eyeOpen=L(1.15,.95,s);}}
  if(k==='b16'){P.eyeOpen=1.1;P.browSad=.5;P.browUp=.6;P.mCurve=-.15;if(b>1.5){const s=sm((b-1.5)/1.0);P.browSad=L(.5,.1,s);P.browDet=.55*s;P.browUp=L(.6,.25,s);P.mCurve=L(-.15,-.05,s);P.eyeOpen=L(1.1,.95,s);}
    if(b>2.55)P.nod=.3*pulso(b,2.55,.6);}
  if(t>=B.b17){P.eyeOpen=1.0;P.browDet=.15;P.mCurve=.0;P.browUp=.35;
    if(k==='b19'&&b>2.4&&b<4.5){P.browDet=.75;P.eyeOpen=.85;P.mCurve=-.2;P.armR=[[bt('b19',2.5),'rest'],[bt('b19',2.9),frente(.15,1.1,.45)]];P.modeR='empurra';P.bodyX=Math.sin(t*40)*3*pw;}
    if(k==='b19'&&b>=4.5){P.armR=[[bt('b19',4.5),frente(.15,1.1,.45)],[bt('b19',4.9),'rest']];P.modeR='relax';P.mCurve=.15;}
    if(k==='b20'){P.browDet=.5;P.eyeOpen=.92;const c=b%.75;if(c<.5){P.armR=[[0,frente(.15,1.1,.45)]];P.modeR='empurra';}}
    if(k==='b21'){P.browDet=.6*(1-sm((b-1.4)/.5));P.eyeOpen=L(.92,1.08,sm((b-1.4)/.5));P.mCurve=L(0,.12,sm((b-2.5)/.8));}
    if(k==='b22'){P.eyeOpen=1.05;if(b<.6){P.eyeOpen=1.15;P.browUp=.7;}
      P.armR=[[bt('b22',1.4),'rest'],[bt('b22',1.7),'bolso']];P.modeR='grip';
      if(b>4.2){const s=sm((b-4.2)/.5);P.eyeOpen=L(1.05,1.2,s);P.browUp=L(.35,.85,s);P.browSad=.45*s;P.mCurve=L(0,.32,s);P.mOpen=.05*s;}}
    if(k==='b23'){P.eyeOpen=1.12;P.browUp=.75;P.browSad=.4;P.mCurve=.3+.06*Math.sin(b*1.3);P.nod=-.05;P.piscar=[bt('b23',3.1),bt('b23',6.2)];if(b>5.5&&b<6.5){P.eyeOpen=1.2;P.browUp=.9;}}}
  return P;}
// ---------- Vargas ----------
function posVargas(t){const [k,b]=batida(t);let p=V(0,-50,0),ry=Math.PI,pa=0,ph=0,vis=false;
  if(k==='b14'&&b>2.35){vis=true;const u=sm((b-2.35)/.95);p=V(-.78,.005,4.55).lerp(VAR_SAI,u);if(b<2.6)p.y=.25*(1-sm((b-2.35)/.25));pa=.8*pulso(b,2.4,.9);ph=b*12;}
  if(k==='b15'||k==='b16'){vis=true;p=VAR_PORTA.clone();}
  if(t>=B.b17){vis=true;p=VAR_LAB.clone();ry=0;}
  return {p,ry,pa,ph,vis};}
function estadoVargas(t){const [k,b]=batida(t);const P=POSE0();P.oculosEsc=1;P.quepe=1;P.mCurve=-.1;P.browDet=.35;P.eyeOpen=.8;P.browUp=.05;P.breathe=.008*Math.sin(t*1.8);
  vargas.updateMatrixWorld(true);const frente=(x,y,z)=>vargas.localToWorld(V(x,y,z));
  P.olhar=faceT();
  const ps=posVargas(t);P.passoAmp=ps.pa;P.passo=ps.ph;
  if(k==='b14'){P.olhar=b<4.6?V(-1.2,1.4,1.0):JANELA.clone();P.eyeOpen=.55;if(b>4.6){P.browDet=.5;}
    }
  if(k==='b15'||k==='b16'){P.olhar=faceT();P.eyeOpen=.8;P.oculosEsc=1;
    const OC=cabV.localToWorld(V(.04,.0,.3));
    P.armR=[[bt('b15',.9),'rest'],[bt('b15',1.3),OC],[bt('b15',1.45),OC],[bt('b15',1.95),frente(.14,1.0,.3)]];P.modeR='grip';
    if(k==='b16')P.armR=[[0,frente(.14,1.0,.3)]];
    P.mOpen=fala(t,'v01',.28);if(t>F.v01&&t<F.v01+D.v01){P.browDet=.45;P.nod=.03*Math.sin((t-F.v01)*5);}}
  if(t>=B.b17){P.oculosEsc=0;P.eyeOpen=.8;
    if(k!=='b24'&&k!=='b25'){P.olhar=faceT();P.armR=[[0,frente(-.07,1.0,.27)]];P.armL=[[0,frente(.07,.93,.21)]];P.modeR=P.modeL='relax';P.poloR=V(.3,-1,.4);P.poloL=V(-.3,-1,.4);}
    else{P.olhar=k==='b24'&&b<1.6?faceT():tab.getWorldPosition(V());P.armR=[[0,'rest']];
      if(k==='b24'&&b>1.6)P.eyeOpen=.72;
      if(k==='b25'){P.eyeOpen=b>1.9?.56:.72;P.browDet=b>1.9?.85:.5;P.mCurve=-.18;P.armR=[[bt('b25',1.0),'rest'],[bt('b25',1.4),tab.getWorldPosition(V()).add(V(.05,0,.02))],[bt('b25',1.9),'rest']];}}}
  return P;}
function tabPose(t){const [k,b]=batida(t);vargas.updateMatrixWorld(true);const f=faceV();let loc=V(-.02,1.08,.32);if(k==='b25'&&b>1.95)loc.lerp(V(-.16,.72,.12),sm((b-1.95)/.9));
  const C=vargas.localToWorld(loc);const n=f.clone().sub(C).normalize();const fw=vargas.localToWorld(V(1,0,0)).sub(vargas.localToWorld(V(0,0,0))).normalize();
  const u=fw.clone().addScaledVector(n,-fw.dot(n)).normalize();const up=V(0,1,0);const fd=up.clone().addScaledVector(n,-up.dot(n)).normalize();
  return {...poseMao(C,u,n,fd,V(0,-.055,.02)),C,u,n};}
// ---------- Helena ----------
function estadoHelena(t){const [k,b]=batida(t);const P=POSE0();P.olhar=faceT();const hd=mirar(helena,P.olhar,.45);P.faceX=hd.fx;P.faceY=hd.fy;P.mCurve=.2;P.browUp=.12;P.breathe=.01*Math.sin(t*2);
  helena.updateMatrixWorld(true);const frente=(x,y,z)=>helena.localToWorld(V(x,y,z));
  const REST=frente(.27,.6,.05);P.armR=[[0,REST]];P.modeR='relax';P.armL=[[0,frente(-.27,.6,.05)]];P.modeL='relax'; // mão solta fora do jaleco (o REST padrão entrava no quadril)
  if(k==='b17'){P.mCurve=L(.1,.38,sm((b-1.0)/.5));P.mOpen=fala(t,'h01',.3);if(t>F.h01&&t<F.h01+D.h01)P.nod=.03*Math.sin((t-F.h01)*4);
    if(b>5.5&&b<8.4){P.armR=[[bt('b17',5.5),REST],[bt('b17',5.9),frente(.2,1.05,.32)]];P.modeR='palma';}}
  const MON_P=monitor.localToWorld(V(0,1.4,0));
  if(k==='b18')P.olhar=b<3?faceT():MON_P;
  if(k==='b19'){P.olhar=b<4.7?CX(b<2.3?0:1):(b<5.5?MON_P:faceT());P.browUp=b>5.5?.6:.4;P.mCurve=b>5.5?.3:.2;}
  const escreve=(k==='b18'&&b>3)||(k==='b19'&&b<4.6)||(k==='b20'&&b<3.0);
  if(escreve){const pr=pranH.getWorldPosition(V());P.armR=[[0,pr.clone().add(V(Math.sin(t*9)*.02,.02+Math.sin(t*13)*.01,.03))]];P.modeR='grip';}
  if(k==='b20'){P.olhar=b<3?pranH.getWorldPosition(V()):faceT();if(b>3){P.eyeOpen=1.12;P.browUp=.75;P.mCurve=.1;P.mOpen=.04;}}
  if(k==='b21'){P.olhar=b<1.3?MON_P:faceT();P.eyeOpen=1.12;if(b>1.3&&b<3.6)P.semPiscar=true;P.browUp=.35;P.mCurve=.05;
    const OC=cabH.localToWorld(V(.05,.01,.28));P.armR=[[bt('b21',1.4),REST],[bt('b21',1.75),OC],[bt('b21',1.85),OC],[bt('b21',2.3),frente(.12,1.0,.3)]];P.modeR='grip';
    P.mOpen=fala(t,'h02',.22);if(b>4.0)P.mCurve=.25;}
  if(k==='b22'){P.armR=[[0,frente(.12,1.0,.3)]];P.modeR='grip';P.mCurve=.25;if(b>1.0&&b<1.6)P.nod=.25*pulso(b,1.0,.55);if(b>4.2)P.mCurve=.35;}
  if(t>=B.b23)P.armR=[[0,frente(.12,1.0,.3)]],P.modeR='grip';
  return P;}
function pranPose(){helena.updateMatrixWorld(true);const f=faceH();const C=helena.localToWorld(V(-.1,.98,.3));const fw=helena.localToWorld(V(0,0,1)).sub(helena.localToWorld(V(0,0,0))).normalize();
  const n=f.clone().sub(C).normalize().lerp(fw,.35).normalize();const up=V(0,1,0);const u=up.clone().addScaledVector(n,-up.dot(n)).normalize();
  const lado=helena.localToWorld(V(1,0,0)).sub(helena.localToWorld(V(0,0,0)));const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();
  return {...poseMao(C,u,n,fd,V(0,-.07,.022)),C,u,n};}
// ---------- figurantes ----------
function figPos(i,t){const f=FIG[i];const p=f.p.clone();const [k,b]=batida(t);
  if(t>=B.b14){const u=k==='b14'?sm((b-1.0)/1.2):1;if(i===5)p.lerp(V(-.2,.14,2.7),u);if(i===6)p.lerp(V(3.3,.14,2.65),u);if(i===3)p.lerp(V(.6,.14,1.9),u*.0);}
  if(t>=B.b15){if(i===2)p.set(.9,.14,2.5);if(i===5)p.set(-.4,.14,2.75);}
  return p;}
function figEstado(fg,t){const [k,b]=batida(t);const P=POSE0();const g=fg.P.grupo;g.updateMatrixWorld(true);
  let alvo=JANELA.clone();if(k==='b14')alvo=b<2.3?V(-1.4+(1-sm(b/1.6))*12,1.2,5.0):(b<4.6?faceV():JANELA.clone());if(k==='b15'||k==='b16')alvo=V(-1.5,1.7,0);
  P.olhar=alvo.clone().add(V(Math.sin(fg.i*2.1)*.3,0,0));const hd=mirar(g,P.olhar,.5);P.faceX=hd.fx;P.faceY=hd.fy;P.mCurve=.15;P.browUp=.6;P.eyeOpen=1.1;P.breathe=.01*Math.sin(t*2+fg.i);
  if(fg.f.rep){P.mOpen=(k==='b8'&&b>1.5)?.12*Math.abs(Math.sin(t*9)):0;}
  if(fg.i===1&&k==='b8'&&b>2.35&&b<3.9){const ap=g.localToWorld(V(-.18,1.4,.4)).lerp(JANELA,.12);P.armL=[[bt('b8',2.35),'rest'],[bt('b8',2.65),ap]];P.modeL='relax';P.mOpen=.12;}
  return P;}
function figCel(fg){const g=fg.P.grupo;g.updateMatrixWorld(true);const cab=fg.cab.localToWorld(V(0,0,0));const C=g.localToWorld(fg.f.rep?V(.05,1.25,.32):V(.07,1.5,.34));
  const n=cab.clone().sub(C).normalize();const up=V(0,1,0);const u=up.clone().addScaledVector(n,-up.dot(n)).normalize();
  const lado=g.localToWorld(V(-1,0,0)).sub(g.localToWorld(V(0,0,0)));const fd=new THREE.Vector3().crossVectors(u,n);if(fd.dot(lado)<0)fd.negate();
  return {...poseMao(C,u,n,fd,V(0,-.02,.0291)),C,u,n};}
// ---------- carros e van ----------
function carrosEstado(t){const [k,b]=batida(t);
  const chegou=t>=B.b14,u=k==='b14'?1-Math.pow(1-cl(b/1.6),3):(chegou?1:0);
  suv1.position.set(chegou?L(16,SUV1_X,u):60,0,SUV_Z);suv2.position.set(chegou?L(24,SUV2_X,u):70,0,SUV_Z);
  const giro=k==='b14'?(1-cl(b/1.6))*14*b:0;[suv1,suv2].forEach(s=>s.userData.rodas.forEach(r=>r.rotation.z=giro));
  const pa=k==='b14'?sm((b-2.0)/.45):(t>=B.b15?1.05:0);suv1.userData.porta.rotation.y=1.05*pa;
  const uv=k==='b8'?1-Math.pow(1-cl((b-1.0)/2.0),3):(t>=B.b8?1:0);van.position.set(t>=B.b8?L(26,8.6,uv):80,0,7.9);}
function estadoPorta(t){portaPiv.rotation.y=(t>=B.b15&&t<B.b17)?1.35:0;}
// ---------- luz por lugar ----------
function estadoLuz(t,k,b){const madrugada=t<B.b4,lab_=t>=B.b17,quadro=k==='b10'||k==='b11'||k==='b12';
  if(madrugada){hemi.intensity=.12;hemi.color.set('#7a8ac8');sol.intensity=0;luzNoite.intensity=.9;luzJanela.intensity=.6;luzJanela.color.set('#8aa8ff');luzQuarto.intensity=0;ceuM.color.set('#1a2648');cena.fog.color.set('#1a2648');r.toneMappingExposure=1.15;}
  else{hemi.intensity=1.0;hemi.color.set('#e8f0ff');sol.intensity=2.6;luzNoite.intensity=0;luzJanela.intensity=7;luzJanela.color.set('#fff2dc');luzQuarto.intensity=.7;ceuM.color.set('#9cc6ec');cena.fog.color.set('#bcd6ee');r.toneMappingExposure=1.1;}
  luzHall.intensity=(k==='b15'||k==='b16')?1.6:0;luzLab.intensity=lab_?2.2:0;if(lab_){hemi.intensity=1.25;}}
