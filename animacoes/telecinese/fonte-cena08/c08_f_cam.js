// =====================================================================================
// UI 2D: termômetro 39/40/41 (mesmo desenho do monitor da parte 6), linha de distância 30/20/10 m, contador 1/38…38/38, pálpebras do desmaio
// =====================================================================================
const cvU=$('EFEITO_ui');cvU.width=W;cvU.height=H;const ui=cvU.getContext('2d');
function rr(g,x,y,w,h,r_){g.beginPath();g.moveTo(x+r_,y);g.arcTo(x+w,y,x+w,y+h,r_);g.arcTo(x+w,y+h,x,y+h,r_);g.arcTo(x,y+h,x,y,r_);g.arcTo(x,y,x+w,y,r_);g.closePath();}
function termometro(t){const [k,b]=batida(t);let a=0,T=39;
  if(t>=B.b15&&t<B.b20+1.0){a=sm((t-B.b15-.2)/.4)*(1-sm((t-B.b20-.4)/.5));const x=t-B.b15;T=x<3.5?39:x<6.5?40:41;}
  if(a<=0)return;ui.save();ui.globalAlpha=a;const w=W*.11,h=H*.62,x0=W*.86,y0=H*.17;
  ui.fillStyle='rgba(7,19,31,.82)';rr(ui,x0-w/2,y0,w,h,w*.18);ui.fill();ui.strokeStyle='#cfe2ff';ui.lineWidth=3*PX;ui.stroke();
  const yT=v=>y0+h*.88-(v-37)/(43-37)*h*.72,bx=x0-w*.12,bw=w*.24;
  ui.fillStyle='#1c2a3a';rr(ui,bx,yT(43),bw,yT(37)-yT(43),bw/2);ui.fill();
  const gr=ui.createLinearGradient(0,yT(37),0,yT(43));gr.addColorStop(0,'#4ac0ff');gr.addColorStop(.45,'#ff9a2a');gr.addColorStop(1,'#ff3a2a');ui.fillStyle=gr;
  let vv=T;if(t<B.b20){const x=t-B.b15,s0=T===39?0:T===40?3.5:6.5;vv=L(T===39?37.5:T-1,T,sm((x-s0)/.7));}
  rr(ui,bx+bw*.15,yT(vv),bw*.7,yT(37)-yT(vv),bw*.35);ui.fill();ui.beginPath();ui.arc(bx+bw/2,yT(37)+bw*.5,bw*.85,0,7);ui.fill();
  const on42=Math.floor(t*2.5)%2===0;ui.fillStyle=on42?'#ff3a2a':'#5a2a2a';ui.fillRect(bx-w*.12,yT(42)-2,bw+w*.24,4*PX);ui.font=`900 ${H*.035}px Inter,sans-serif`;ui.textAlign='left';ui.fillText('42',bx+bw+w*.13,yT(42)+H*.012);
  const pis=T===41&&t>B.b15+6.5&&Math.floor(t*3)%2===0;
  ui.fillStyle=T>=41?(pis?'#ff3a2a':'#ff6a4a'):T>=40?'#ff9a2a':'#ffd06a';ui.font=`900 ${H*.075}px Inter,sans-serif`;ui.textAlign='center';ui.fillText(T+'°',x0,y0+h*.12+H*.03);
  ui.restore();}
const proj=p=>{const v=p.clone().project(camK);return [(v.x*.5+.5)*W,(-v.y*.5+.5)*H,v.z<1];};
function linhaDist(a,b,txt,al,pos=.5,alto=.04){if(al<=0)return;const [x1,y1,o1]=proj(a),[x2,y2,o2]=proj(b);if(!o1||!o2)return;ui.save();ui.globalAlpha=al;
  ui.strokeStyle='#6fc4ff';ui.lineWidth=5*PX;ui.setLineDash([18*PX,12*PX]);ui.lineDashOffset=-performance.now()*0;ui.shadowColor='#3f8cff';ui.shadowBlur=12*PX;ui.beginPath();ui.moveTo(x1,y1);ui.lineTo(x2,y2);ui.stroke();ui.setLineDash([]);
  const mx=Math.min(W*.9,Math.max(W*.1,L(x1,x2,pos))),my=Math.max(H*.1,L(y1,y2,pos)-H*alto);ui.font=`900 ${H*.07}px Inter,sans-serif`;ui.textAlign='center';ui.lineWidth=8*PX;ui.strokeStyle='#05060a';ui.strokeText(txt,mx,my);ui.fillStyle='#ffffff';ui.fillText(txt,mx,my);ui.restore();}
function contador(t,n){const a=sm((t-tR0()+.2)/.4)*(1-sm((t-B.b20-.8)/.5));if(a<=0)return;ui.save();ui.globalAlpha=a;const x=W*.06,y=H*.08,w=W*.17,h=H*.12;
  ui.fillStyle='rgba(7,19,31,.8)';rr(ui,x,y,w,h,h*.2);ui.fill();ui.strokeStyle='#cfe2ff';ui.lineWidth=3*PX;ui.stroke();
  ui.fillStyle=n>=NPAS+1?'#6fff9a':'#ffffff';ui.font=`900 ${H*.075}px Inter,sans-serif`;ui.textAlign='center';ui.fillText(n+'/'+(NPAS+1),x+w/2,y+h*.73);ui.restore();}
function palpebras(f){if(f<=0)return;const h=H*.5*f;ui.save();const g1=ui.createLinearGradient(0,0,0,h+H*.12);g1.addColorStop(0,'#000');g1.addColorStop(Math.max(.01,h/(h+H*.12)),'#000');g1.addColorStop(1,'rgba(0,0,0,0)');
  ui.fillStyle=g1;ui.fillRect(0,0,W,h+H*.12);const g2=ui.createLinearGradient(0,H,0,H-h-H*.12);g2.addColorStop(0,'#000');g2.addColorStop(Math.max(.01,h/(h+H*.12)),'#000');g2.addColorStop(1,'rgba(0,0,0,0)');ui.fillStyle=g2;ui.fillRect(0,H-h-H*.12,W,h+H*.12);ui.restore();}
// =====================================================================================
// PREPARA (posiciona tudo para o tempo t)
// =====================================================================================
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
let ultCubo=-99,VGIRO=0;
function prepara(t){const [k,b]=batida(t);const lg=lugar(t);const dentro=lg==='adj'||lg==='adjB';
  EXT.forEach(o=>o.visible=!dentro);adj.visible=dentro;adjCar.visible=lg==='adj';asf.visible=asf2.visible=passa.visible=lg==='adj';
  // comboio
  const cp=CARP(t);COMBOIO.preto.g.position.copy(cp);COMBOIO.pes[0].g.position.set(-1.55,0,carZ(t)+9.6);COMBOIO.pes[1].g.position.set(1.55,0,carZ(t)+13.4);
  COMBOIO.porta.rotation.y=portaCarro(t);COMBOIO.update(t,t>B.b6+.5);
  // trecho: inclina (b7), ponta quebra (b8), toco quebra (b13)
  const th=tiltT(t);let ty=0,trx=th;if(t>tCai()){const e=t-tCai();trx=th-e*.35;ty=-3*e*e;}trecho.rotation.x=trx;trecho.position.y=Math.max(-40,ty)+((k==='b6'&&b>.2)?Math.sin(t*70)*.012:0);
  if(t>tPonta()){const e=t-tPonta();ponta.position.set(0,-1*e*e*4.9*0-4.9*e*e*.0,0);ponta.rotation.x=-.5*sm(e/1.2);ponta.position.y=Math.max(-40,-4.9*e*e);ponta.position.z=-.6*e;}else{ponta.position.set(0,0,0);ponta.rotation.x=0;}
  ponta.visible=ponta.position.y>-30;trecho.visible=trecho.position.y>-30;
  desenhaRacha(k==='b6'?sm((b-.15)/1.45):(t>=B.b7?1:0));
  // cabos do trecho: 2 estalam no b6 (cada estalo ≥ 0,6 s), o resto arrebenta quando o trecho inclina
  cabosTrecho.forEach(([c,a,bb,s,z],i)=>{c.visible=true;const t0=z<7?B.b6+1.85:z<9?B.b6+2.3:B.b7+.15+i*.035;const e=t-t0;if(e<0){poeCabo(c,a,bb);return;}const kk=Math.min(1,e*2.2);
    const b2=bb.clone().lerp(a,kk*.75).add(V(Math.sin(e*12+i)*.6*(1-kk),0,Math.cos(e*9+i)*.6*(1-kk)));poeCabo(c,a,b2);});
  entulho.forEach(bx=>{const u=bx.userData,t0=(u.grupo?tPonta():tCai())+u.dt,e=t-t0;if(e<0||e>4){bx.position.y=-100;return;}const zb=u.grupo?-1:Z1-.3;bx.position.set(u.x+u.vx*e,-.4+u.vy*e-4.9*e*e,zb+(u.grupo?-.5:-.4)*e);bx.rotation.set(u.rx+e*4,u.ry+e*3,0);});
  MUNDO.respingo(0,0,-4.5,t-(tPonta()+1.9),3);MUNDO.respingo(1,BUS_RESC.x,BUS_RESC.z-2.5,t-(tSolta()+1.75),4.5);
  // ônibus + campo
  const S=estadoBus(t);bus.position.set(S.x,S.y,S.z);bus.rotation.set(S.tx,S.yaw,S.rl);portaT.rotation.y=portaAng(t);bus.visible=S.y>-40;farois.forEach(f=>f.intensity=t<tSolta()?30:0);
  const pe=t-tPega()+.25,on=t<tSolta()?Math.max(0,pe)/.2:Math.max(0,1-(t-tSolta())/.5)*(Math.max(0,pe)/.2);campoU.uT.value=t;campoU.uOn.value=on;campoU.uE.value=pe;
  campo.visible=pe>0&&on>.01;const czC=L(5.2,3.6,traz(t));campo.scale.set(2.4+Math.sin(t*3)*.03,2.9+Math.sin(t*2.6)*.03,czC); /* no resgate o campo encolhe no comprimento: a porta traseira fica para fora, ao alcance do Caio */
  {bus.updateMatrixWorld();campoU.uHit.value.copy(bus.worldToLocal(teo.position.clone().add(V(0,1.5,0))).sub(campo.position).divide(campo.scale).normalize());}
  const pw=sm(Math.max(0,pe)/.4)*(t<tSolta()?1:Math.max(0,1-(t-tSolta())/.5));
  faisS.forEach((q,i)=>{const th_=q[0]+t*q[2]*.5,ph=q[1]+Math.sin(t*q[2]+q[3])*.15;faisP[i*3]=Math.sin(ph)*Math.cos(th_)*2.42;faisP[i*3+1]=1.45+Math.cos(ph)*2.92;faisP[i*3+2]=Math.sin(ph)*Math.sin(th_)*(czC+.02);});
  faisG.attributes.position.needsUpdate=true;fais.material.opacity=pw*.9;fais.visible=campo.visible;
  azul.intensity=pw*(5+1.5*Math.sin(t*15));azul.position.set(S.x+2.2,S.y+1.5,S.z+1);
  {const e=t-tPega();onda.material.opacity=e>0&&e<.7?(1-e/.7)*.9:0;onda.scale.setScalar(1+Math.max(0,e)*9);onda.position.set(S.x,S.y+1.5,S.z);onda.lookAt(camK.position);}
  {const bp=V();bus.getWorldPosition(bp);MUNDO.campo(bp.x,bp.z,campo.visible?Math.min(1,on):0);}
  // ADJ: lado do ônibus colado (b2–b8) ou inclinado (b9); asfalto andando
  const vel=carVel(t);asfT.offset.y=-(t*0+carZ(0)-carZ(t))/40*12%1;passa.position.z=((carZ(0)-carZ(t))%8+8)%8;
  if(lg==='adjB'){adjBus.position.set(0,-.3,0);adjBus.rotation.set(S.tx*.55,0,S.rl*.5);} /* dentro do ônibus: inclinação mais leve (menos tombado no quadro) */ else{adjBus.position.set(0,0,0);adjBus.rotation.set(0,0,Math.sin(t*1.3)*.004*vel/V0);}
  adjBus.visible=lado(t)||lg==='adjB';
  vidroChuva.offset.y=t*.05;
  // moto e Caio
  const M=estadoMoto(t);moto.position.copy(M.p);moto.rotation.set(0,M.ry,M.lean);
  {const ma=toAdj(M.p.clone().add(V(0,.92,-.78)),t);farolMoto.position.copy(ma).sub(ADJ0);farolMoto.visible=lg==='adj'&&(k==='b10'||k==='b2');farolMoto.scale.setScalar(2.4);}
  {const e=t-(tMotoP()-.9);spray.material.opacity=e>0&&e<1.6?.8*(1-e/1.6):0;if(spray.material.opacity>0){sprayS.forEach((q,i)=>{const ee=Math.max(0,e-q[3]*.4);sprayP[i*3]=M.p.x+q[0]*.8+ee*(1.5+q[0]);sprayP[i*3+1]=Math.max(0,q[1]*.9*ee*3-4.9*ee*ee);sprayP[i*3+2]=M.p.z+.5+q[2]*.6+ee*1.2;});sprayG.attributes.position.needsUpdate=true;}}
  const pc=posCaio(t);caio.position.copy(pc.p);caio.position.y-=.22*ESC_C*(pc.ag||0);caio.rotation.set(0,pc.ry,0);caio.visible=!dentro&&t<B.b23; /* já vem de moto atrás do comboio desde o b2 (decisão 2c) */
  capacete.visible=t<tDesce()+.15;capChao.visible=!capacete.visible&&!dentro;
  {const chao_=M.p.clone().add(V(1.0,.12,.75)),u=sm((t-tDesce()-.15)/.55); /* o capacete sai da cabeça e cai do lado, atrás dele (antes aparecia no chão num quadro e encostava na canela) */
   if(u<1&&capChao.visible){caio.updateMatrixWorld(true);const h=capacete.getWorldPosition(V());const fora_=chao_.clone().sub(caio.position).setY(0).normalize();capChao.position.copy(h.lerp(chao_,u)).addScaledVector(fora_,.5*Math.sin(Math.PI*Math.min(1,u*1.6)));capChao.position.y+=.35*Math.sin(Math.PI*u);capChao.rotation.set(L(-.25,-1.8,u),L(0,.4,u),0);}
   else{capChao.position.copy(chao_);capChao.rotation.set(-1.8,.4,0);}}
  moto.visible=!dentro&&t<B.b23;
  // Téo
  const pt=posTeo(t);teo.position.copy(pt.p);teo.position.y-=.22*ESC*(pt.ag||0);teo.rotation.set(0,pt.ry,0);teo.visible=(pt.onde==='adj')===(lg==='adj')&&lg!=='preto'&&lg!=='adjB'&&k!=='b22';
  fioSangue.visible=t>=B.b15+.8&&teo.visible;if(fioSangue.visible){const u=sm((t-B.b15-.8)/2.5);fioSangue.scale.set(1,Math.max(.05,u),1);}
  // Lara, Vargas, motorista
  const pl=posLara(t);lara.position.copy(pl.p);lara.position.y-=.22*ESC_L*(pl.ag||0);
  if(pl.onde==='adj'){lara.position.copy(adjBus.localToWorld(pl.p.clone().sub(ADJ0)));lara.rotation.set(adjBus.rotation.x,pl.ry,0);}else lara.rotation.set(0,pl.ry,0);
  lara.visible=(pl.onde==='adj'&&dentro&&adjBus.visible)||(pl.onde==='ext'&&!dentro);
  {const vv=(k==='b10'||k==='b11')?(k==='b11'&&b>2.6?0:sm((t-B.b10-.15)/.75)+.06*pulso(t-B.b10,.75,.6)):0; // vira para trás por cima do ombro esquerdo, inclinando para o vão entre os bancos
  vargas.position.copy(VAR_P).add(V(-.16*vv,-.03*vv,-.04*vv));vargas.rotation.set(0,Math.PI+1.05*vv,0);VGIRO=.75*vv;} /* notas 43.8/46.0: quadril fica no banco, gira tronco + cabeça */vargas.visible=lg==='adj';
  sold.position.copy(SOLD_P);sold.rotation.set(0,Math.PI,0);sold.visible=lg==='adj';
  for(let pass=0;pass<2;pass++){
    if(teo.visible){ET=estadoTeo(t);PK.anima(t);}if(lara.visible){ELa=estadoLara(t);PLa.anima(t);}if(vargas.visible){EV=estadoVargas(t);PV.anima(t);ES=estadoSold(t);PS.anima(t);}if(caio.visible){EC=estadoCaio(t);PC.anima(t);}}
  poderCabelo(poderTeo(t));
  const n=poePassageiros(t);
  // reflexo (cubemap): caro; atualiza só de vez em quando, perto do ônibus
  if(!dentro&&Math.abs(t-ultCubo)>(PREVIA?3:.5)){const cv=campo.visible;campo.visible=fais.visible=false;cubo.position.set(S.x,1.2,Math.max(-4,Math.min(30,S.z)));cubo.update(r,cena);campo.visible=cv;fais.visible=cv;ultCubo=t;}
  return n;}
// =====================================================================================
// CÂMERAS POR BATIDA
// =====================================================================================
const add=(a,b_)=>a.clone().add(b_);
const frenteDe=(o,d)=>o.localToWorld(V(0,0,d)).sub(o.position);
// contra-plano Lara → Téo pelos dois vidros: Lara de 3/4 só na borda, rosto do Téo de frente no meio
function camLT(z=1){const f=faceL(),g=faceT();const d=g.clone().sub(f).setY(0).normalize(),pp=V(-d.z,0,d.x);
  const cp=f.clone().addScaledVector(d,-.5).addScaledVector(pp,.45);cp.y=(f.y+g.y)/2+.12;return {cp,ca:g.clone().add(V(0,-.06,0)).addScaledVector(pp,.1),fov:28*z};}
function camDe(t){const [k,b]=batida(t);let cp,ca,fov=38,esc=0,lento=1;const cz=carZ(t);
  const fT=()=>faceT(),fL=()=>faceL();
  switch(k){
  case 'b1':cp=V(10,5.5,cz+16);ca=V(0,1,cz-8);fov=44;esc=.6*(1-sm((b-1.4)/1.0));break;
  case 'b2':if(b<3.6){cp=V(12,6.5,cz+25-b*.6);ca=V(-.5,1,cz+6.5);fov=40;}else{const f=fT();cp=PA(-.35,1.5,-.85);ca=add(f,V(-.25,-.15,0));fov=50;}break;
  case 'b3':if(b<1.4){const f=fT();cp=PA(-.25,1.6,.55);ca=PA(-2.2,1.9,-.2);fov=44;}else{const f=fT();cp=add(f,V(-.35,.02,-.95));ca=add(f,V(0,-.03,0));fov=36;}break;
  case 'b4':if(b<3.3){const f=fL();cp=add(f,V(-.42,.02,-.85));ca=add(f,V(.05,-.03,0));fov=38;}else{({cp,ca,fov}=camLT());}break;
  case 'b5':({cp,ca,fov}=camLT(.9));break;
  case 'b6':if(b<1.7){cp=V(.9,1.05,Z1+2.9);ca=V(-.2,0,Z1-.2);fov=42;}else if(b<2.6){cp=V(-1.0,1.0,Z1+6.2);ca=V(-3.0,2.4,Z1+1.8);fov=52;} /* rachadura andando → cabos estalando */ else{const f=fT();cp=add(f,V(-.3,.02,-.95));ca=add(f,V(0,-.03,0));fov=36;}break;
  case 'b7':if(b<2.3){cp=V(7,4.5,46-b*.5);ca=V(-1.8,-.5,5);fov=24;} /* nota 30.5: por trás do comboio parado (viatura, carro do Téo) olhando o ônibus no trecho que inclina: a história no quadro */else{const f=fT();cp=add(f,V(-.3,.03,-.95));ca=f;fov=34;}break;
  case 'b8':if(b<3.4){cp=V(9.5,.6,4.5);ca=V(-1,-1.6,-1.5);fov=44;}else{const f=fT();cp=add(f,V(-.3,.02,-.95));ca=f;fov=34;}break;
  case 'b9':lento=.35;if(b<3.4){cp=V(8.5,1.0,7.5+b*.15);ca=V(-1.0,-1.6,1.5);fov=46;}else{const f=fL();const u9=sm((b-3.4)/(DB('b9')-3.4));const ad=adjBus.localToWorld(V(-1.15+.12*u9,1.8-.05*u9,-.95+.2*u9));cp=ad;ca=adjBus.localToWorld(adjBus.worldToLocal(f.clone()).add(V(.18,-.22,-.1)));fov=L(44,38,u9);}break; /* empurra devagar */
  case 'b10':if(b<2.1){cp=PA(-.1,1.62,-.05);ca=PA(.3,1.53,-1.25);fov=50;} // do banco de trás: Vargas vira, grita e aponta para o Téo (rosto 3/4 e mão lidos)
    else{const f=fT();cp=add(f,V(-.42,.05,-.85));ca=add(f,V(-.2,-.03,0));fov=42;}break; // Téo encara o Vargas, sem responder
  case 'b11':if(b<2.6){const f=fT();cp=add(f,V(-.3,.02,-.95));ca=f;fov=36;}else{const c=CARP(t);cp=add(c,V(1.7,1.45,4.3));ca=add(c,V(1.15,.85,-.2));fov=46;}break; /* da calçada, por trás da porta que abre: vê a saída */
  case 'b12':if(b<3.8){const p=teo.position;cp=add(p,V(-1.5,2.0,2.9));ca=add(p,V(.3,.7,-6));fov=44;} /* do lado da pista: grade e cabos não ficam na frente */else{const p=teo.position;cp=V(1.4,1.55,p.z-4.6);ca=add(p,V(0,1.4,0));fov=40;}break;
  case 'b13':if(b<.85){cp=V(-2.4,2.3,14.5);ca=V(.4,.5,3.6);fov=44;}else if(t<tPega()+.9){const B_=estadoBus(t);cp=V(-8.5,.8,5);ca=V(B_.x,B_.y+1.2,B_.z);fov=L(36,30,sm((t-tPega())/.4));}else{const o=add(TEO_STOP,V(0,1.37,0));cp=V(5.3,2.05,6.0);ca=o;fov=30;}break;
  case 'b14':{const u=sm(b/DB('b14'));const o=add(TEO_STOP,V(0,1.37,0));cp=V(4.9,1.95,6.2).lerp(V(11,3,6.5),u);ca=o.clone().lerp(V(.9,-.9,4.2),u);fov=L(30,42,u);break;}
  case 'b15':case 'b16':case 'b17':case 'b20':{
    if(k==='b16'&&b<2.8){cp=V(1.2,3.0,3.2);ca=V(-.8,.8,22);fov=46;break;}
    if(k==='b17'&&b<2.8){const c=caio.position;cp=V(-3.6,1.6,c.z+4.5);ca=add(c,V(0,1.0,0));fov=42;break;}
    if(k==='b17'&&b>=3.9){const f=faceC();cp=V(1.6,1.6,5.0);ca=add(f,V(-.3,-.2,0));fov=42;break;} /* Caio agarra a alavanca e dá os trancos: de lado, fora do ônibus (que agora está na beira) */
    if(k==='b20'&&b<2.0){cp=V(8,2.2,15);ca=V(-1,-3,1);fov=44;break;}
    const f=fT();const d=busW(t).sub(f).setY(0).normalize();const lado_=V(-d.z,0,d.x);cp=add(f,d.clone().multiplyScalar(k==='b15'?1.15:.85).addScaledVector(lado_,.3).add(V(0,.02,0)));ca=add(f,V(0,-.04,0));fov=k==='b15'?L(38,33,sm(b/DB('b15'))):34; /* b15: mais aberto (topo da cabeça e termômetro com folga) */break;}
  case 'b18':if(b<2.7){cp=V(.2,3.6,12.2);ca=V(-1.1,.2,6.3);fov=46;} /* porta de trás vista da ponte: campo só na borda */else if(b<5.3){cp=V(6.5,7.5,17);ca=V(-1.2,-1,7);fov=40;}else{cp=V(1.9,1.5,4.9);ca=V(-.6,1.0,6.5);fov=44;}break; /* por trás do Caio: ele puxa cada um pela mão */
  case 'b19':{if(t<tLaraSai()+1.0){cp=V(1.9,1.5,4.9);ca=V(-.6,1.0,6.5);fov=44;break;}const f=fL();const d=fT().sub(f).setY(0).normalize();cp=add(f,d.clone().multiplyScalar(.95).addScaledVector(V(-d.z,0,d.x),.25));ca=add(f,V(0,-.04,0));fov=34;break;}
  case 'b21':cp=add(TEO_STOP,V(2.2,1.25,-2.3));ca=add(teo.position,V(-.3,.8,0));fov=44;break;
  case 'b22':{const f=fT(),l=fL();const d=f.clone().sub(l);d.y=0;d.normalize();cp=l.clone().addScaledVector(d,1.15).add(V(0,.05,0));ca=l;fov=40;esc=0;break;} /* nota 109.3: POV recuado 1,15 m, Lara de frente para a câmera */
  case 'b23':cp=V(0,1,20);ca=V(0,1,0);esc=1;break;
  }
  if(t>=FIM)esc=1;
  return {cp,ca,fov,esc,k,b,lento};}
// =====================================================================================
window.renderAt=t=>{
  let c=camDe(t);camK.position.copy(c.cp);camK.lookAt(c.ca);
  let n=prepara(t);c=camDe(t);
  if(c.cp.distanceTo(camK.position)>.05){camK.position.copy(c.cp);camK.lookAt(c.ca);n=prepara(t);c=camDe(t);} // corte: refaz com a câmera certa (pupilas)
  if(CAM_DBG.length){c.cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);c.ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);c.fov=CAM_DBG[6]||38;}
  const {k,b}=c;
  // tremor da câmera: estalo (b6), queda da ponta (b8), queda e pega (b13), ônibus caindo (b20)
  const sh=(k==='b6'&&b<2.6?.025:0)+Math.max(0,.1*Math.exp(-(t-tPonta())*2.5)*(t>tPonta()?1:0))+Math.max(0,.12*Math.exp(-(t-tPega())*3)*(t>tPega()?1:0))+(k==='b15'?.006:0);
  c.cp.x+=Math.sin(t*61)*sh;c.cp.y+=Math.sin(t*47)*sh;
  camK.position.copy(c.cp);camK.up.set(0,1,0);camK.lookAt(c.ca);camK.fov=c.fov;camK.updateProjectionMatrix();camK.updateMatrixWorld(true);
  {const e=$('TEXTO_dia');e.style.opacity=k==='b1'?(sm((b-.2)/.3)*(1-sm((b-2.0)/.35))).toFixed(3):0;}
  chove(t*c.lento+(k==='b9'?B.b9*(1-c.lento):0),camK.position,c.lento);MUNDO.update(t,camK);
  MUNDO.raio(Math.max(0,1-Math.abs(t-B.b6-.25)/.25)*.8);
  $('EFEITO_flash').style.opacity=Math.max(t>tPega()&&t<tPega()+.25?.45*(1-(t-tPega())/.25):0,0).toFixed(3);
  if(/dbg=1/.test(location.search))console.log('dbg',t,JSON.stringify({T:faceT().sub(ADJ0),Vg:faceV().sub(ADJ0),L:faceL().sub(ADJ0),teo:teo.position,lara:lara.position}));
  {const q=new URLSearchParams(location.search).get('esc');if(q)q.split(',').forEach(n=>{const o=eval(n);if(o)o.visible=false;});}
  // cabos do leque da direita: somem quando passam na frente do Téo ou colados na câmera (mesma regra do gancho)
  {const fora=lugar(t)!=='adj'&&lugar(t)!=='adjB'&&teo.visible;let rect=null;
   if(fora){const bx=new THREE.Box3();teo.traverse(o=>{if(o.isMesh&&o.visible&&!(o.material&&o.material.blending===THREE.AdditiveBlending))bx.expandByObject(o);});
     const pts=[];for(let i=0;i<8;i++)pts.push(proj(V(i&1?bx.max.x:bx.min.x,i&2?bx.max.y:bx.min.y,i&4?bx.max.z:bx.min.z)));
     const dT=camK.position.distanceTo(teo.position);rect=[Math.min(...pts.map(p=>p[0]))-W*.03,Math.max(...pts.map(p=>p[0]))+W*.03,Math.min(...pts.map(p=>p[1]))-H*.03,Math.max(...pts.map(p=>p[1]))+H*.03,dT];}
   const q=V();cabosPerto.forEach(([m,A,Bb])=>{let vis=true;if(fora){new THREE.Line3(A,Bb).closestPointToPoint(camK.position,true,q);if(q.distanceTo(camK.position)<3.2)vis=false;
     if(vis&&rect)for(let i=0;i<=24&&vis;i++){const p=A.clone().lerp(Bb,i/24);const [x,y,o]=proj(p);if(o&&x>rect[0]&&x<rect[1]&&y>rect[2]&&y<rect[3]&&p.distanceTo(camK.position)<rect[4])vis=false;}}m.visible=vis;});}
  r.render(cena,camK);
  ui.clearRect(0,0,W,H);
  if(k==='b9'&&b<3.4)linhaDist(CARP(t).add(V(0,1.6,-1.8)),busW(t).add(V(0,.5,2.5)),'30 m',sm((b-.4)/.4));
  if(k==='b12'||(k==='b13'&&b<.85)){const d=teo.position.distanceTo(busW(t));const txt=d>24?'30 m':d>14?'20 m':'10 m';linhaDist(teo.position.clone().add(V(0,1.0,0)),busW(t).add(V(0,.4,2.5)),txt,sm((t-B.b12-.4)/.4)*(1-sm((t-B.b13-.5)/.3)),.62,.12);} /* etiqueta acima da linha, mais perto do ônibus (longe do poste) */
  termometro(t);contador(t,n);
  if(k==='b22')palpebras(sm((b-1.2)/1.6)*(.75+.25*Math.sin(b*7)*0)+(b>1.0&&b<1.4?.35*pulso(b,1.0,.4):0));
  $('EFEITO_escuro').style.opacity=Math.max(c.esc,k==='b22'?sm((b-2.6)/.4):0).toFixed(3);
};
window.DUR=FIM;
// ---------- gancho dos detectores (base/ferramentas/checa-colisao.mjs e checa-velocidade.mjs) ----------
{const bracoD=['maoD','antebracoD','bracoD'],braco=['maoE','antebracoE','bracoE',...bracoD];
 // cortes = cada troca de plano de camDe (início das batidas + trocas dentro delas). soCortes: a câmera que acompanha o comboio/a corrida anda > 0,25 m por quadro e NÃO é corte
 const C_=[...Object.values(B).filter(x=>x>0),B.b2+3.6,B.b3+1.4,B.b4+3.3,B.b6+1.7,B.b6+2.6,B.b7+2.3,B.b8+3.4,B.b9+3.4,B.b10+2.1,B.b11+2.6,B.b12+3.8,B.b13+.85,tPega()+.9,
   B.b16+2.8,B.b17+2.8,B.b17+3.9,B.b18+2.7,B.b18+5.3,tLaraSai()+1.0,B.b20+2.0].sort((a,b_)=>a-b_);
 const aj=AJUDADOS.map(([i,x])=>B.b18+x);
 window.__cena={THREE,cena,camera:camK,renderer:r,personagens:{teo:PK,vargas:PV,soldado:PS,lara:PLa,caio:PC},cortes:C_,soCortes:true,
  ignorar:[MUNDO.fundo,                                 /* fundo: morros e prédios a 200 m; a caixa dos morros mesclados engloba a ponte toda (falso 'dentro') */
          moto,                                   /* moto: as pernas do Caio ficam em volta do tanque/banco e nas rodas (montado); o corpo da moto não é sólido para ele */
    ...cabosPerto.map(c=>c[0]),                    /* leque de cabos da direita: SOMEM de propósito quando passam na frente do Téo ou colam na câmera (regra do gancho) */
    ...cabosTrecho.map(c=>c[0]),                   /* cabos do trecho: estalam e chicoteiam rápido de propósito (b6, b7) */
    ...entulho,spray,                              /* entulho caindo em queda livre (> 0,3 m/quadro é física) e spray d'água da derrapagem */
    ...PAS_TODOS],                                 /* passageiros (instanciados): entram no quadro saindo de DENTRO do ônibus pela porta traseira */
  contatos:[
   // resgate: a mão direita do Caio segura a mão de cada passageiro (mesma função de posição) do agarrar ao fim do puxão
   ...aj.map(t0=>({nome:'resgate',mao:PC.maos.dir,alvo:t=>{const h=ajudaAtual(t);return h?h.mao:PC.maos.dir.localToWorld(V(0,-.045,0));},t0:t0+AJ.r,t1:t0+AJ.p-.04,max:.07})),
   // Lara: mão com mão com o Caio; braços dos dois se encontram de frente (antebraço de um encosta na mão do outro)
   {nome:'aperto Lara',mao:PLa.maos.dir,alvo:PC.maos.dir,alvoMao:true,t0:tLaraSai()+AJ.r,t1:tLaraSai()+AJ.p-.04,max:.07},
   {nome:'Lara e Caio',t0:tLaraSai()+AJ.s-.25,t1:tLaraSai()+AJ.fim+.25,livre:braco.flatMap(a=>braco.map(b_=>['lara.'+a,'caio.'+b_]))},
   // b21–b22: a Lara põe a palma no rosto do Téo (encosta de propósito)
   {nome:'palma no rosto',t0:B.b21+2.2,t1:FIM,livre:bracoD.flatMap(a=>['cabeca','tronco'].map(b_=>['lara.'+a,'teo.'+b_]))}]};}
window.pronto=true;
</script></body></html>
