
// =====================================================================================
// TELAS 2D (monitor, celular, tablet): a mesma função desenha a textura 3D e o insert, então tudo fica DENTRO da tela
// =====================================================================================
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
// monitor: modo 'cerebro' (batimento, cérebro com barra, temperatura) ou 'termo' (termômetro 37 / 39,5 / 42)
function desenhaMon(g,w,h,t){const [k,b]=batida(t);g.save();g.fillStyle='#07131f';g.fillRect(0,0,w,h);
  const termo=k==='b4';
  if(!termo){// batimento
    g.strokeStyle='#3ae070';g.lineWidth=5;g.beginPath();for(let x=0;x<w*.55;x+=4){const ph=((x/w*3-t*.9)%1+1)%1;const y=h*.2-(ph>.46&&ph<.5?60:ph>.5&&ph<.53?-25:0)*(h/500);x?g.lineTo(x+20,y):g.moveTo(x+20,y);}g.stroke();
    g.fillStyle='#3ae070';g.font=`900 ${h*.09}px Inter,sans-serif`;g.textAlign='left';g.fillText('♥ 96',w*.62,h*.24);
    // cérebro com barra de energia
    const bx=w*.06,by=h*.38,bw=w*.5,bh=h*.54;g.fillStyle='#e88aa8';g.beginPath();g.ellipse(bx+bw*.35,by+bh*.5,bw*.3,bh*.42,0,0,7);g.fill();g.strokeStyle='#8a3a5a';g.lineWidth=5;
    for(let i=0;i<4;i++){g.beginPath();g.arc(bx+bw*(.18+i*.12),by+bh*(.35+(i%2)*.25),bh*.1,.3,2.8);g.stroke();}
    const sobe=k==='b3'?sm((b-6.0)/2.4):(t>B.b3?1:0);const v=L(.2,.6,sobe);const px=bx+bw*.75,pw_=bw*.18,ph_=bh*.86;
    g.strokeStyle='#cfe2ff';g.lineWidth=4;g.strokeRect(px,by+bh*.07,pw_,ph_);g.fillStyle=sobe>.5?'#ff9a2a':'#4ac0ff';g.fillRect(px+4,by+bh*.07+ph_*(1-v),pw_-8,ph_*v-4);
    g.fillStyle='#ffffff';g.font=`900 ${h*.1}px Inter,sans-serif`;g.textAlign='center';g.fillText(Math.round(v*100)+'%',px+pw_/2,by+bh*.07-10);
    const tp=k==='b3'?sm((b-10.0)/.6):(t>B.b3?1:0);g.fillStyle=`rgba(255,154,42,${tp})`;g.font=`900 ${h*.15}px Inter,sans-serif`;g.textAlign='center';g.fillText('39,5 °C',w*.8,h*.62);
    g.fillStyle='#7fa8c8';g.font=`700 ${h*.06}px Inter,sans-serif`;g.fillText('TEMPERATURA',w*.8,h*.44);}
  else{// termômetro grande
    const u=sm((b-.6)/2.5),T=L(37,39.5,u);const x0=w*.1,x1=w*.9,y=h*.55,tt=v=>x0+(v-36)/(43-36)*(x1-x0);
    g.fillStyle='#1c2a3a';rr(g,x0-20,y-34,x1-x0+40,68,34);g.fill();const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#4ac0ff');gr.addColorStop(.55,'#ff9a2a');gr.addColorStop(1,'#ff3a2a');
    g.fillStyle=gr;rr(g,x0-10,y-22,tt(T)-x0+10,44,22);g.fill();
    for(const [v,lb] of [[37,'37'],[39.5,'39,5'],[42,'42']]){const on=v===42?(Math.floor(b*2.5)%2===0&&b>3.2):true;g.fillStyle=v===42?(on?'#ff3a2a':'#5a2a2a'):(v===39.5?'#ff9a2a':'#cfe2ff');
      g.fillRect(tt(v)-4,y-70,8,140);g.font=`900 ${h*.16}px Inter,sans-serif`;g.textAlign='center';g.fillText(lb,tt(v),y-90);}
    g.fillStyle='#ffffff';g.font=`900 ${h*.12}px Inter,sans-serif`;g.fillText(T.toFixed(1).replace('.',',')+' °C',w/2,h*.92);}
  g.restore();}
// celular do Téo: 'chama' (Chamando… Caio) · 'fala' (00:xx) · 'fim' (Chamada encerrada → apaga)
function desenhaTela(g,w,h,t){const [k,b]=batida(t);g.save();const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#16223e');gr.addColorStop(1,'#0a0f1c');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#fff';g.font='700 30px Inter,sans-serif';g.textAlign='left';g.fillText('22:4'+(t<B.b20?'1':'3'),28,46);g.textAlign='center';
  const fim=k==='b20'&&b>2.4,ap=k==='b20'?sm((b-3.0)/.5):0;
  g.fillStyle='#c8502e';g.beginPath();g.arc(w/2,h*.3,95,0,7);g.fill();g.fillStyle='#fff';g.font='900 110px Inter,sans-serif';g.fillText('C',w/2,h*.3+40);
  g.font='900 76px Inter,sans-serif';g.fillText('Caio',w/2,h*.47);
  g.font='600 46px Inter,sans-serif';g.fillStyle=fim?'#ff7a6a':'#cfe2ff';
  g.font=fim?'700 38px Inter,sans-serif':g.font;g.fillText(fim?'Chamada encerrada':(k==='b17'?'Chamando'+'…'.slice(0,1+Math.floor(b*2)%1):'00:'+String(Math.floor(Math.max(0,t-B.b18))).padStart(2,'0')),w/2,h*.54);
  if(!fim){g.fillStyle='#e8402a';g.beginPath();g.arc(w/2,h*.82,62,0,7);g.fill();g.fillStyle='#fff';g.font='900 60px Inter,sans-serif';g.fillText('✆',w/2,h*.82+20);}
  if(k==='b17'){const pu=(b*1.2)%1;g.strokeStyle=`rgba(200,80,46,${1-pu})`;g.lineWidth=8;g.beginPath();g.arc(w/2,h*.3,95+pu*60,0,7);g.stroke();}
  if(ap>0){g.fillStyle=`rgba(0,0,0,${ap})`;g.fillRect(0,0,w,h);}g.restore();}
function desenhaTablet(g,w,h){g.save();g.fillStyle='#f4f6f9';g.fillRect(0,0,w,h);g.fillStyle='#1c2a44';g.fillRect(0,0,w,84);
  g.fillStyle='#fff';g.font='900 42px Inter,sans-serif';g.textAlign='left';g.fillText('TRANSFERÊNCIA',34,57);
  g.fillStyle='#5a6a80';g.font='600 34px Inter,sans-serif';g.fillText('Contrato de cessão · confidencial',34,140);
  g.fillStyle='#14161c';g.font='800 52px Inter,sans-serif';g.fillText('Nome: CAIO',34,250);
  g.fillStyle='#1a8a3a';g.font='900 96px Inter,sans-serif';g.fillText('R$ 200.000,00',34,380);
  g.fillStyle='#9aa3ad';for(let i=0;i<3;i++)g.fillRect(34,430+i*36,w-68-i*120,12);g.restore();}
const cvU=$('EFEITO_ui');cvU.width=W;cvU.height=H;const ui=cvU.getContext('2d');
const telaIns=document.createElement('canvas');telaIns.width=CEL_W;telaIns.height=CEL_HH;const tg=telaIns.getContext('2d');
const tabIns=document.createElement('canvas');tabIns.width=TAB_W;tabIns.height=TAB_HH;const tbg=tabIns.getContext('2d');
const monIns=document.createElement('canvas');monIns.width=800;monIns.height=500;const mg=monIns.getContext('2d');
function fundoInsert(){const gr=ui.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.6);gr.addColorStop(0,'rgba(24,34,58,.92)');gr.addColorStop(1,'rgba(6,8,14,.98)');ui.fillStyle=gr;ui.fillRect(0,0,W,H);}
function celularInsert(t){const hh=H*.88,cx=W/2,cy=H/2,sw=hh*.462,bz=hh*.022;ui.save();ui.fillStyle='#23324f';rr(ui,cx-sw/2-bz,cy-hh/2-bz*2,sw+bz*2,hh+bz*4,bz*3);ui.fill();ui.strokeStyle='#0a0c12';ui.lineWidth=3*PX;ui.stroke();
  tg.clearRect(0,0,CEL_W,CEL_HH);desenhaTela(tg,CEL_W,CEL_HH,t);ui.save();rr(ui,cx-sw/2,cy-hh/2,sw,hh,bz*1.6);ui.clip();ui.drawImage(telaIns,cx-sw/2,cy-hh/2,sw,hh);ui.restore();
  ui.fillStyle='#f3efe6';ui.strokeStyle='#14141a';ui.lineWidth=3*PX;for(let i=0;i<3;i++){rr(ui,cx-sw/2-bz*3.2,cy+hh*(.08+i*.11),bz*3.4,hh*.085,bz*1.6);ui.fill();ui.stroke();}
  ui.beginPath();ui.ellipse(cx+sw/2+bz*.2,cy+hh*.36,bz*1.9,hh*.075,-.25,0,7);ui.fill();ui.stroke();ui.restore();}
function tabletInsert(){const th=H*.7,tw=th*TAB_W/TAB_HH,cx=W/2,cy=H/2,bz=th*.04;ui.save();ui.fillStyle='#1a1c20';rr(ui,cx-tw/2-bz,cy-th/2-bz,tw+bz*2,th+bz*2,bz);ui.fill();
  tbg.clearRect(0,0,TAB_W,TAB_HH);desenhaTablet(tbg,TAB_W,TAB_HH);ui.save();rr(ui,cx-tw/2,cy-th/2,tw,th,bz*.4);ui.clip();ui.drawImage(tabIns,cx-tw/2,cy-th/2,tw,th);ui.restore();
  ui.fillStyle='#c99470';ui.strokeStyle='#14141a';ui.lineWidth=3*PX;for(const s of [-1,1]){ui.beginPath();ui.ellipse(cx+s*(tw/2+bz*.9),cy,bz*.9,th*.09,0,0,7);ui.fill();ui.stroke();}ui.restore();}
function monitorInsert(t){const mh=H*.8,mw=mh*1.6,cx=W/2,cy=H/2,bz=mh*.04;ui.save();ui.fillStyle='#22262c';rr(ui,cx-mw/2-bz,cy-mh/2-bz,mw+bz*2,mh+bz*2,bz*.6);ui.fill();
  mg.clearRect(0,0,800,500);desenhaMon(mg,800,500,t);ui.beginPath();ui.rect(cx-mw/2,cy-mh/2,mw,mh);ui.clip();ui.drawImage(monIns,cx-mw/2,cy-mh/2,mw,mh);ui.restore();}
function insert(k,b){if(k==='b3'&&b>5.6&&b<11.4)return 'mon';if(k==='b4')return 'mon';if(k==='b12'&&b>1.6)return 'tab';if(k==='b17'&&b>1.6&&b<4.6)return 'cel';if(k==='b20'&&b>1.8)return 'cel';return null;}
function desenhaUI(k,b,t){ui.clearRect(0,0,W,H);const i=insert(k,b);if(!i)return;fundoInsert();if(i==='mon')monitorInsert(t);if(i==='tab')tabletInsert();if(i==='cel')celularInsert(t);}
// =====================================================================================
// PREPARA (posiciona tudo para o tempo tw)
// =====================================================================================
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
function prepara(tw){const [k,b]=batida(tw);const lg=lugar(tw);
  const pt=posTeo(tw);teo.position.copy(pt.p);teo.rotation.set(0,pt.ry,0);teo.visible=lg!=='cai';
  const ph=posHelena(tw);helena.position.copy(ph.p);helena.rotation.set(0,ph.ry,0);helena.visible=lg==='lab';
  cadeira.position.copy(k==='b6'?CAD0.clone().lerp(CAD1,sm((b-1.7)/.7)).sub(LAB):(tw>=B.b7?CAD1.clone().sub(LAB):CAD0.clone().sub(LAB)));cadeira.rotation.y=Math.PI;
  const pv=posVargas(tw);vargas.position.copy(pv.p);vargas.rotation.set(0,pv.ry,0);vargas.visible=lg==='cor';
  caio.position.copy(CAIO_P);caio.rotation.set(0,0,0);caio.visible=lg==='cai';
  const sv=k==='b21'&&b>.7&&b<3.7;sold.visible=sv;sold.position.copy(SOLD_P);sold.rotation.set(0,-Math.PI/2,0);
  // porta do Vargas (abre sozinha no b11), silhueta, rachadura
  const ab=tw<B.b11?0:(k==='b11'?sm((b-1.0)/2.4):1);portaV.rotation.y=1.25*ab;
  const sx=.5+.4*Math.sin(tw*.55);desenhaVidro(sx,ab,tw<B.b11+2.6);
  const ra=k==='b15'?Math.min(1,Math.floor((b-.3)/.7+1)/5)*(b>.3?1:0):(tw>=B.b16?(k==='b16'?Math.min(1,(5+ (b<.6?0:0))/5):1):0);desenhaRacha(ra*.85);
  // alojamento: sombra dos pés e luz no rosto do soldado
  sombraPes.material.opacity=k==='b21'?.55*sm((b-.3)/.4)*(1-sm((b-3.7)/.4)):0;luzRosto.intensity=sv?2.6:0;fresta.material.opacity=.45-sombraPes.material.opacity*.5;
  const tremeF=k==='b22'?poderTeo(tw):0;fechadura.position.set(1.72+Math.sin(tw*70)*.004*tremeF,1.05+Math.sin(tw*53)*.004*tremeF,.15);maca_.position.set(1.72,1.0+Math.sin(tw*61)*.003*tremeF,.3);
  // relógio: 22:47 andando; no b25 o contador 23:59:59 sobre o mostrador
  {const s=(tw-B.b23)+12;let cont=null,ca=0;if(k==='b25'){const n=Math.floor((b-.6)/1.0);if(b>.6){cont='23:59:'+String(59-Math.max(0,n)).padStart(2,'0');ca=sm((b-.6)/.15);}}
   desenhaRelogio(22,47+Math.max(0,Math.floor(s/60)),Math.floor(Math.max(0,s))%60,cont,ca);}
  desenhaMon(MON.g,800,500,tw);MON.t.needsUpdate=true;luzMon.intensity=lg==='lab'?3:0;
  for(let pass=0;pass<2;pass++){
    ET=estadoTeo(tw);if(lg==='lab')EH=estadoHelena(tw);if(lg==='cor')EV=estadoVargas(tw);if(lg==='cai'||(k==='b20'))EC=estadoCaio(tw);if(sv)ES=estadoSold(tw);
    if(pass===1){if(k==='b17'||k==='b18'||k==='b19'||k==='b20'||(k==='b21'&&b<1.6)){ET.armR=[[0,celPoseTeo().punho]];ET.modeR='grip';}
      if(lg==='cai'){EC.armR=[[0,celOrelha(EC,cabC).punho]];}
      if(lg==='cor'&&(k==='b9'||k==='b10'||(k==='b11'&&b<2.6))){EV.armL=[[0,celOrelhaE().punho]];}}
    teo.position.copy(pt.p);if(pt.se){} if(teo.visible)PK.anima(tw);if(helena.visible)PH.anima(tw);if(vargas.visible)PV.anima(tw);if(caio.visible)PC.anima(tw);if(sv)PS.anima(tw);}
  if(sv){sold.position.y+=1.6-faceS().y;PS.anima(tw);}
  // objetos de mão
  const celOn=k==='b17'||k==='b18'||k==='b19'||k==='b20'||(k==='b21'&&b<1.6);celTH.visible=celOn&&teo.visible;if(celTH.visible){segura(PK,PK.maos.dir,celTH,celPoseTeo(),CEL_OFS,CEL_H,1/ESC);desenhaTela(celT.userData.T.g,CEL_W,CEL_HH,tw);celT.userData.T.t.needsUpdate=true;}
  celCH.visible=caio.visible;if(celCH.visible){segura(PC,PC.maos.dir,celCH,celOrelha(EC,cabC),CEL_OFS,CEL_H,1/ESC_C);celC.updateMatrixWorld(true);luzCaiCel.position.copy(celC.localToWorld(V(0,0,-.1)));luzCaiCel.intensity=1.2;}
  const vCel=vargas.visible&&(k==='b9'||k==='b10'||(k==='b11'&&b<3.1));celVH.visible=vCel;if(vCel)segura(PV,PV.maos.esq,celVH,celOrelhaE(),CEL_OFS,CEL_H,1/ESC_V);
  const tp=vargas.visible&&(k==='b12'||k==='b13')?tabPose(tw):null;tabH.visible=(vargas.visible&&tw>=B.b12);
  if(tp)segura(PV,PV.maos.esq,tabH,tp,V(0,-.075,.075),TAB_HALF,1/ESC_V);else if(tabH.visible){if(tabH.parent!==cena)cena.add(tabH);tabH.scale.setScalar(1);tabH.position.copy(PL(cor,3.2,.795,-1.42));tabH.rotation.set(-Math.PI/2,0,.2);}
  if(tabH.visible){desenhaTablet(TABT.g,TAB_W,TAB_HH);TABT.t.needsUpdate=true;}
  copoH.visible=teo.visible&&tw>=B.b8&&tw<B.b17;if(copoH.visible){segura(PK,PK.maos.esq,copoH,copoPose(),V(0,-.05,.05),COPO_H,1/ESC);const am=k==='b14'?sm((b-.6)/1.2):(tw>=B.b15?1:0);copo.scale.set(1-.22*am,1-.06*am,1+.08*am);}
  // óculos da Helena
  const semOc=(k==='b6'&&b>=.65)||tw>=B.b7;oculosH.forEach(o=>o.visible=!semOc);oculosMao.visible=semOc&&helena.visible;if(oculosMao.visible){if(oculosMao.parent!==PH.maos.dir)PH.maos.dir.add(oculosMao);oculosMao.position.set(0,-.07,.05);oculosMao.rotation.set(.3,0,0);}
  eletros.forEach(e=>e.visible=lg==='lab');poeCabos(lg==='lab'&&teo.visible);
  fioSangue.visible=tw>=B.b22+4.0;if(fioSangue.visible){const u=k==='b22'?sm((b-4.0)/1.5):1;fioSangue.scale.set(1,Math.max(.05,u),1);fioSangue.position.y=-.058-.008*u;}
  poderCabelo(ET.poder||0);}
function celOrelhaE(){return celOrelhaV(cabV);}
function celOrelhaV(cab){const C=cab.localToWorld(V(-.24,-.07,.06));const n=cab.localToWorld(V(1,0,0)).sub(cab.localToWorld(V())).normalize();
  const u=cab.localToWorld(V(0,1,-.5)).sub(cab.localToWorld(V())).normalize();u.addScaledVector(n,-u.dot(n)).normalize();const fd=cab.localToWorld(V(0,0,1)).sub(cab.localToWorld(V())).normalize();
  return {...poseMao(C,u,n,fd,CEL_OFS),C,u,n};}
// =====================================================================================
// CÂMERAS POR BATIDA (uma função por batida; ajustar aqui)
// =====================================================================================
const add=(a,b_)=>a.clone().add(b_);
function camDe(t){const [k,b]=batida(t);let cp,ca,fov=38,esc=0;const fT=faceT,fH=faceH,fV=faceV,fC=faceC;
  switch(k){
  case 'b1':cp=PL(lab,-1.2,2.1,3.8);ca=PL(lab,.3,1.0,0);fov=46;esc=.55*(1-sm((b-1.6)/.8));break;
  case 'b2':{const u=sm(b/DB('b2'));cp=PL(lab,L(-1.1,-.8,u),1.85,L(3.6,2.9,u));ca=PL(lab,.35,1.1,-.1);fov=44;break;}
  case 'b3':cp=PL(lab,-1.2,1.6,2.7);ca=PL(lab,.45,1.25,-.3);fov=42;break;
  case 'b4':cp=PL(lab,-1.2,1.6,2.7);ca=MON_C();break;
  case 'b5':{const f=fT();cp=add(f,teo.localToWorld(V(.15,0,.95)).sub(teo.position).add(V(0,.02,0)));ca=add(f,V(0,-.06,0));fov=34;break;}
  case 'b6':{const f=fT(),h=fH();if(b<2.8){cp=PL(lab,-1.2,1.6,2.9);ca=PL(lab,.4,1.2,.3);fov=44;break;}cp=add(f,V(-.62,.1,-.25));ca=add(h,V(.1,-.1,0));fov=42;break;}
  case 'b7':{const f=fT();cp=add(f,V(.4,.0,1.1));ca=add(f,V(0,-.12,0));fov=36;break;}
  case 'b8':cp=PL(cor,-.6,.45,3.6);ca=add(teo.position,V(0,1.0,0));fov=46;break;
  case 'b9':cp=PL(cor,-.7,1.5,2.0);ca=PL(cor,.75,1.4,-.15);fov=44;break;
  case 'b10':{const f=fT();cp=add(f,teo.localToWorld(V(-.3,.0,.95)).sub(teo.position));ca=add(f,V(0,-.06,0));fov=34;break;}
  case 'b11':cp=PL(cor,-.9,1.9,-1.7);ca=PL(cor,1.7,1.3,.2);fov=50;break;
  case 'b12':{const v=fV();cp=PL(cor,1.5,1.6,-.4);ca=add(v,V(0,-.25,0));fov=40;break;}
  case 'b13':{const sh=Math.floor(Math.max(0,t-F.v03)/3.1)%2;if(sh===0){cp=PL(cor,1.5,1.6,-.4);ca=add(fV(),V(0,-.15,0));fov=36;}else{const f=fT();cp=PL(cor,2.0,1.6,.45);ca=f;fov=30;}break;}
  case 'b14':{const f=fT(),u=sm(b/DB('b14'));cp=add(f,V(L(1.35,.95,u),.0,L(.4,.25,u)));ca=add(f,V(0,-.05,0));fov=32;break;}
  case 'b15':if(b<3.2){cp=PL(cor,1.9,1.7,.55);ca=PL(cor,4.4,1.5,-.4);fov=42;}else{const f=fT();cp=add(f,V(1.15,.03,.42));ca=add(f,V(0,-.06,0));fov=34;}break;
  case 'b16':{const f=fT();cp=add(f,V(1.1,.02,.35));ca=add(f,V(0,-.06,0));fov=34;break;}
  case 'b17':cp=PL(alo,.9,1.5,.6);ca=PL(alo,-.7,.9,-1.2);fov=46;break;
  case 'b18':{const x=t-F.c06;if(x>3.0&&x<4.5){cp=PL(cai,.85,1.05,-.7);ca=PL(cai,.8,.47,-1.05);fov=36;}else if(b>DB('b18')-1.4){const f=fT();cp=add(f,V(1.1,.0,.45));ca=add(f,V(0,-.06,0));fov=36;}else{cp=PL(cai,.7,.95,.9);ca=PL(cai,-.2,.95,-1.2);fov=44;}break;}
  case 'b19':{const f=fT();cp=add(f,V(1.05,.02,.45));ca=add(f,V(0,-.06,0));fov=34;break;}
  case 'b20':{const c=fC();cp=add(c,V(.2,.05,1.1));ca=add(c,V(0,-.06,0));fov=36;break;}
  case 'b21':if(b>.8&&b<1.6||b>2.4&&b<3.6){cp=PL(alo,.9,1.62,-.05);ca=PL(alo,1.8,1.6,0);fov=34;}else{cp=PL(alo,-.3,1.8,1.6);ca=PL(alo,.45,1.0,-.5);fov=58;}break;
  case 'b22':{const g=F.g37-B.b22;if(b>3.5&&b<6.0){cp=PL(alo,.95,1.35,.9);ca=PL(alo,1.72,1.1,.1);fov=40;}else if(b>=6.0){const f=fT();cp=PL(alo,1.5,1.5,-.2);ca=add(f,V(.2,-.22,0));fov=44;}else{cp=PL(alo,-1.3,1.6,1.3);ca=PL(alo,.9,1.15,-.2);fov=44;}break;}
  case 'b23':if(b<3.4){cp=PL(alo,1.55,2.45,-1.45);ca=PL(alo,-.45,.85,.9);fov=58;}else{const f=fT();cp=PL(alo,1.5,2.2,1.4);ca=add(f,V(.3,-.2,.3));fov=44;}break;
  case 'b24':{const f=fT(),u=sm(b/DB('b24'));cp=add(f,V(.2,.05,L(1.7,1.05,u)));ca=f;fov=34;break;}
  case 'b25':{const c=REL();cp=add(c,V(0,0,-.62));ca=c;fov=40;esc=sm((b-(DB('b25')-.12))/.1);break;}
  }
  if(t>=FIM)esc=1;
  return {cp,ca,fov,esc,k,b};}
// =====================================================================================
window.renderAt=t=>{
  let c=camDe(t);camK.position.copy(c.cp);camK.lookAt(c.ca);
  prepara(t);c=camDe(t);
  if(c.cp.distanceTo(camK.position)>.05){camK.position.copy(c.cp);camK.lookAt(c.ca);prepara(t);c=camDe(t);} // corte: refaz com a câmera certa (pupilas)
  if(CAM_DBG.length){c.cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);c.ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);c.fov=CAM_DBG[6]||38;}
  camK.position.copy(c.cp);camK.up.set(0,1,0);camK.lookAt(c.ca);camK.fov=c.fov;camK.updateProjectionMatrix();camK.updateMatrixWorld(true);
  const {k,b}=c;
  {const e=$('TEXTO_dia');e.style.opacity=k==='b1'?(sm((b-.2)/.3)*(1-sm((b-2.0)/.35))).toFixed(3):0;}
  desenhaUI(k,b,t);
  r.render(cena,camK);
  $('EFEITO_escuro').style.opacity=c.esc;
};
window.DUR=FIM;
window.pronto=true;
</script></body></html>
