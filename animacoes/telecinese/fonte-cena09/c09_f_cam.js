
// =====================================================================================
// TELAS 2D: monitor (batimento) e celular (a mesma função desenha a textura 3D e o insert)
// =====================================================================================
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
// batimento: acelera um pouco quando ele fica nervoso (b6) e quando bate na porta (b8)
function bpm(t){const [k,b]=batida(t);if(k==='b6')return L(72,104,sm((b-1.2)/1.0)*(1-sm((b-6)/1)));if(k==='b8'||(k==='b9'&&b<4))return 92;return 72;}
const FASE=(()=>{const a=[];let f=0;for(let i=0;i<=Math.ceil(120/.05);i++){a.push(f);f+=bpm(i*.05)/60*.05;}return t=>{const i=Math.max(0,Math.min(a.length-2,Math.floor(t/.05)));return L(a[i],a[i+1],t/.05-i);};})();
function desenhaMon(g,w,h,t){g.save();g.fillStyle='#07131f';g.fillRect(0,0,w,h);
  const fz=FASE(t);g.strokeStyle='#3ae070';g.lineWidth=6;g.beginPath();
  for(let x=0;x<w*.62;x+=4){const ph=((fz-(w*.62-x)/w*2.2)%1+1)%1;const y=h*.42-(ph>.46&&ph<.5?120:ph>.5&&ph<.53?-50:0)*(h/500);x?g.lineTo(x+20,y):g.moveTo(x+20,y);}g.stroke();
  g.fillStyle='#3ae070';g.font=`900 ${h*.2}px Inter,sans-serif`;g.textAlign='left';g.fillText('♥ '+Math.round(bpm(t)),w*.66,h*.48);
  g.fillStyle='#7fa8c8';g.font=`700 ${h*.08}px Inter,sans-serif`;g.fillText('36,8 °C',w*.68,h*.75);g.restore();}
// celular: "Dra. Helena · enviou um vídeo"; no toque o play acende
function desenhaTela(g,w,h,t){const [k,b]=batida(t);g.save();const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#16223e');gr.addColorStop(1,'#0a0f1c');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const on=k==='b15'?sm((b-.2)/.2):0;g.globalAlpha=on;
  g.fillStyle='#fff';g.font='700 30px Inter,sans-serif';g.textAlign='left';g.fillText('09:12',28,46);g.textAlign='center';
  g.fillStyle='#2e8a6a';g.beginPath();g.arc(w/2,h*.24,82,0,7);g.fill();g.fillStyle='#fff';g.font='900 96px Inter,sans-serif';g.fillText('H',w/2,h*.24+34);
  g.font='900 62px Inter,sans-serif';g.fillText('Dra. Helena',w/2,h*.4);g.font='600 44px Inter,sans-serif';g.fillStyle='#cfe2ff';g.fillText('enviou um vídeo',w/2,h*.46);
  // miniatura do vídeo com play
  g.fillStyle='#e8dcc8';rr(g,w*.1,h*.52,w*.8,h*.24,24);g.fill();g.fillStyle='#c9a46a';g.fillRect(w*.2,h*.66,w*.6,h*.03);g.fillStyle='#e8c040';g.save();g.translate(w*.5,h*.62);g.rotate(.5);g.fillRect(-90,-6,180,12);g.restore();
  const toque=k==='b15'&&b>2.2;g.fillStyle=toque?'rgba(255,255,255,.95)':'rgba(10,14,24,.7)';g.beginPath();g.arc(w/2,h*.64,62,0,7);g.fill();
  g.fillStyle=toque?'#e8402a':'#fff';g.beginPath();g.moveTo(w/2-20,h*.64-30);g.lineTo(w/2+32,h*.64);g.lineTo(w/2-20,h*.64+30);g.closePath();g.fill();
  g.globalAlpha=1;g.restore();}
const cvU=$('EFEITO_ui');cvU.width=W;cvU.height=H;const ui=cvU.getContext('2d');
const telaIns=document.createElement('canvas');telaIns.width=CEL_W;telaIns.height=CEL_HH;const tg=telaIns.getContext('2d');
function celularInsert(t){const hh=H*.88,cx=W/2,cy=H/2,sw=hh*.462,bz=hh*.022;const gr=ui.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.6);gr.addColorStop(0,'rgba(24,34,58,.92)');gr.addColorStop(1,'rgba(6,8,14,.98)');ui.fillStyle=gr;ui.fillRect(0,0,W,H);
  ui.save();ui.fillStyle='#23324f';rr(ui,cx-sw/2-bz,cy-hh/2-bz*2,sw+bz*2,hh+bz*4,bz*3);ui.fill();
  tg.clearRect(0,0,CEL_W,CEL_HH);desenhaTela(tg,CEL_W,CEL_HH,t);rr(ui,cx-sw/2,cy-hh/2,sw,hh,bz*1.6);ui.clip();ui.drawImage(telaIns,cx-sw/2,cy-hh/2,sw,hh);ui.restore();
  // dedo do Téo: mão (punho fechado + indicador esticado com unha) entrando pela borda de baixo à direita até o play
  const [k,b]=batida(t);const u=sm((b-1.4)/.8);const tx=cx,ty=cy+hh*.14;const ang=-.55;const off=L(H*.9,0,u);
  ui.save();ui.translate(tx+Math.sin(-ang)*off*.6+W*.004,ty+off);ui.rotate(ang);ui.fillStyle='#f3f1ec';ui.strokeStyle='#0d0d10';ui.lineWidth=4*PX;const fw=W*.034;
  rr(ui,-W*.07,H*.2,W*.15,H*.6,W*.04);ui.fill();ui.stroke(); // mão/punho (sai pela borda)
  rr(ui,-fw/2,0,fw,H*.3,fw/2);ui.fill();ui.stroke(); // indicador
  ui.fillStyle='#f8e8e0';rr(ui,-fw*.3,fw*.18,fw*.6,fw*.55,fw*.25);ui.fill();ui.lineWidth=2*PX;ui.stroke(); // unha
  ui.strokeStyle='rgba(13,13,16,.5)';for(const y of [H*.1,H*.17]){ui.beginPath();ui.moveTo(-fw*.3,y);ui.lineTo(fw*.3,y);ui.stroke();}
  ui.lineWidth=4*PX;ui.strokeStyle='#0d0d10';ui.fillStyle='#f3f1ec';for(const x of [-W*.04,-W*.0,W*.04]){rr(ui,x-W*.018,H*.22,W*.036,H*.06,W*.016);ui.fill();ui.stroke();} // dedos dobrados
  ui.restore();}
// pálpebras do POV (b1): duas tentativas de abrir
function palpebras(ab){if(ab>=1)return;const hh=H*.5*(1-ab);ui.fillStyle='#000';ui.beginPath();ui.ellipse(W/2,-H*.5+hh+H*.02,W*.8,H*.5+hh*.0,0,0,7);ui.fill();ui.beginPath();ui.ellipse(W/2,H*1.5-hh-H*.02,W*.8,H*.5,0,0,7);ui.fill();}
function aberturaPOV(b){return Math.max(0,.55*pulso(b,.3,1.2)*(b<1.5?1:0),sm((b-1.9)/1.4)*.98);}
function desenhaUI(k,b,t){ui.clearRect(0,0,W,H);if(k==='b1'){palpebras(aberturaPOV(b));}if(k==='b15'&&b>1.0&&b<3.9)celularInsert(t);}
// =====================================================================================
// PREPARA (posiciona tudo para o tempo tw)
// =====================================================================================
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
function prepara(tw){const [k,b]=batida(tw);const lg=lugar(tw);
  const pt=posTeo(tw);teo.position.copy(pt.p);teo.rotation.set(0,pt.ry,0);teo.visible=true;
  lara.visible=lg==='qua'||k==='b14'; /* no quarto já desde o corte do b14 (antes surgia em b .4 no meio do plano) */
  if(lg==='qua'){lara.position.copy(LARA_P);lara.rotation.set(0,-Math.PI/2,0);}else{const pl=posLaraCor(tw);lara.position.copy(PL(cor,pl.x,0,pl.z));lara.rotation.set(0,pl.ry,0);}
  jaqueta.visible=lg==='qua';
  vargas.visible=lg==='qua'&&tw>=B.b8&&tw<B.b11; /* fica de costas no corredor de fora até o corte (antes sumia em b10 2,0) */vargas.position.copy(VAR_P);vargas.rotation.set(0,Math.PI,0);
  if(k==='b10'&&b>1.2){const u=sm((b-1.2)/.8);vargas.position.add(V(0,0,.9*u));vargas.rotation.y=Math.PI+u*Math.PI*.9;}
  const pc=posCaio(tw);caio.position.copy(pc.p);caio.rotation.set(0,pc.ry,0);caio.visible=lg==='cor';
  const cp=copoEm(tw);copo.position.copy(cp.p);copo.rotation.set(cp.rx,0,cp.rz);agua.rotation.set(-Math.PI/2-cp.rx*.6,0,-cp.rz*.6);
  // celular vibrando (b15)
  celT.position.copy(PL0(-.72,MESA_Y+.005,-.36));if(k==='b15'&&b<1.6){celT.position.x+=Math.sin(tw*90)*.003*(Math.floor(b*3)%2);}
  desenhaTela(celT.userData.T.g,CEL_W,CEL_HH,tw);celT.userData.T.t.needsUpdate=true;
  desenhaMon(MON.g,800,500,tw);MON.t.needsUpdate=true;
  for(let pass=0;pass<2;pass++){
    ET=estadoTeo(tw);if(lara.visible)ELa=estadoLara(tw);if(vargas.visible)EV=estadoVargas(tw);if(caio.visible)EC=estadoCaio(tw);
    PK.anima(tw);if(lara.visible)PLa.anima(tw);if(vargas.visible)PV.anima(tw);if(caio.visible)PC.anima(tw);}
  // Caio levantando: o agachamento baixa o grupo (.22×agacha em escala 1)
  if(caio.visible){caio.position.y-=.22*ESC_C*(EC.agacha||0);PC.anima(tw);}
  if(ET.agacha){teo.position.y-=.22*ESC*ET.agacha;PK.anima(tw);}
  // óculos do Vargas na mão (do rosto até o bolso)
  const om=vargas.visible&&k==='b9'&&b>=.45&&tw<F.v05+5.9;oculosMao.visible=om;if(om){if(oculosMao.parent!==PV.maos.dir)PV.maos.dir.add(oculosMao);oculosMao.position.set(0,-.07,.04);oculosMao.rotation.set(.2,0,0);}
  poderCabelo(ET.poder||0);}
// =====================================================================================
// CÂMERAS POR BATIDA
// =====================================================================================
const add=(a,b_)=>a.clone().add(b_);
function camDe(t){const [k,b]=batida(t);let cp,ca,fov=38,esc=0,blur=0;const fT=faceT,fL=faceL,fV=faceV,fC=faceC;
  switch(k){
  case 'b1':{const f=fT();cp=add(f,V(0,.08,.12));ca=PL(qua,L(.1,.5,sm((b-2.6)/1.4)),3,L(-.2,.6,sm((b-2.6)/1.4)));fov=60;blur=L(10,0,sm((b-1.6)/2.2));esc=b<.3?1:0;break;}
  case 'b2':{if(b<2.6){const f=fT();cp=add(f,V(0,.08,.12));ca=PL(qua,L(.5,.9,sm(b/2.6)),L(3,1.2,sm((b-.8)/1.8)),L(.6,.2,sm(b/2.6)));fov=58;blur=L(2,0,sm(b/1.2));}
    else{const u=sm((b-2.6)/(DB('b2')-2.6));const f=fT();cp=PL(qua,L(1.7,1.5,u),1.55,L(1.9,1.6,u));ca=add(f,V(.15,-.2,0));fov=40;}break;}
  case 'b3':{const l=faceL();cp=add(fT(),V(-.2,.12,.55));ca=add(l,V(0,-.12,0));fov=36;break;}
  case 'b4':{const f=fT();cp=add(f,V(.75,.02,.95));ca=add(f,V(0,-.06,0));fov=34;break;}
  case 'b5':cp=PL(qua,.45,1.35,2.6);ca=PL(qua,.45,1.0,-.1);fov=42;break;
  case 'b6':{if(b>=2.4&&b<4.3){const c=COPO_P.clone().add(V(0,.13,0));cp=add(c,V(-.25,.12,.62));ca=c;fov=36;}else if(b>=1.4&&b<2.4){const f=fT();cp=add(f,V(.7,.02,.9));ca=add(f,V(0,-.06,0));fov=34;}
    else{cp=PL(qua,-1.35,1.55,1.75);ca=PL(qua,-.15,1.05,-.3);fov=44;}break;}
  case 'b7':{if(b<2.2){const c=COPO_W();cp=add(c,V(-.3,.22,.7));ca=add(c,V(0,.02,0));fov=34;}else{const f=fT();cp=add(f,V(.6,-.05,1.0));ca=add(f,V(.08,-.2,0));fov=40;}break;}
  case 'b8':if(b<1.3){cp=PL(qua,-1.2,1.55,2.1);ca=PL(qua,-1.9,1.45,3.0);fov=40;break;}cp=PL(qua,1.9,1.7,-1.6);ca=PL(qua,-.9,1.2,2.2);fov=52;break;
  case 'b9':{const x=t-F.v05;if(b<1.2||x>3.4&&x<4.6){const f=fT();if(b<1.2){const v=fV();cp=PL(qua,-.9,1.55,1.4);ca=add(v,V(0,-.15,0));fov=36;}else{cp=add(f,V(.55,.05,1.0));ca=add(f,V(0,-.06,0));fov=34;}}
    else{const v=fV();cp=PL(qua,-1.1,1.5,1.6);ca=add(v,V(0,-.12,0));fov=36;}break;}
  case 'b10':{if(b<1.4){const f=fT();cp=add(f,V(.55,.05,1.0));ca=add(f,V(0,-.06,0));fov=34;}else{cp=PL(qua,1.9,1.7,-1.6);ca=PL(qua,-.5,1.0,1.2);fov=52;}break;}
  case 'b11':cp=PL(cor,-.6,.5,3.4);ca=add(teo.position,V(0,1.0,0));fov=48;if(b>3.0){cp=PL(cor,.9,1.5,-1.6);ca=PL(cor,-.8,.6,-.05);fov=44;}break;
  case 'b12':{const x=t-F.c08;if(b<.6||x<2.6){const c=fC();cp=add(c,V(.9,.45,.35));ca=add(c,V(0,-.1,0));fov=36;}else{const f=fT();cp=add(f,V(-.7,-.25,.75));ca=add(f,V(0,-.06,0));fov=36;}break;}
  case 'b13':{const f=fT();if(b<5.6){cp=add(f,V(-.95,.02,.55));ca=add(f,V(0,-.04,0));fov=32;}
    else if(b<9.9){const u=sm((b-AP.puxa)/1.4);cp=PL(cor,L(.9,.8,u),L(1.8,1.75,u),L(1.8,2.0,u));ca=PL(cor,L(-.4,-.3,u),L(.78,1.0,u),-.1);fov=44;} // de cima-lado: a mão oferecida e o contato leem contra o chão; sobe junto quando o Caio levanta
    else{const c=faceC(),m=f.clone().lerp(c,.5);cp=add(m,V(0,-.05,1.25));ca=add(m,V(0,-.05,0));fov=40;}break;}
  case 'b14':{if(b>4.0&&b<5.4){const l=faceL(),a=lara.rotation.y-.35;cp=add(l,V(Math.sin(a)*1.3,.02,Math.cos(a)*1.3));ca=add(l,V(0,-.18,0));fov=40;break;}const u=sm(b/DB('b14'));cp=PL(cor,L(.75,.4,u),L(1.4,1.65,u),L(2.2,4.3,u));ca=PL(cor,L(.05,.15,u),1.05,-1.0);fov=46;break;} /* câmera à direita do eixo: a porta do quarto fica livre ao lado do Téo (a Lara entra por ela) */
  case 'b15':{const c=celT.getWorldPosition(V());cp=add(c,V(.25,.55,.45));ca=c;fov=42;esc=sm((b-3.9)/.25);break;}
  }
  if(t>=FIM)esc=1;
  return {cp,ca,fov,esc,blur,k,b};}
// =====================================================================================
window.renderAt=t=>{
  let c=camDe(t);camK.position.copy(c.cp);camK.lookAt(c.ca);
  prepara(t);c=camDe(t);
  if(c.cp.distanceTo(camK.position)>.05){camK.position.copy(c.cp);camK.lookAt(c.ca);prepara(t);c=camDe(t);}
  if(CAM_DBG.length){c.cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);c.ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);c.fov=CAM_DBG[6]||38;}
  camK.position.copy(c.cp);camK.up.set(0,1,0);camK.lookAt(c.ca);camK.fov=c.fov;camK.updateProjectionMatrix();camK.updateMatrixWorld(true);
  // POV: a cabeça do próprio Téo não aparece
  teo.visible=!(c.k==='b1'||(c.k==='b2'&&c.b<2.6));
  r.domElement.style.filter=c.blur>.05?`blur(${(c.blur*PX).toFixed(2)}px)`:'';
  desenhaUI(c.k,c.b,t);
  r.render(cena,camK);
  $('EFEITO_escuro').style.opacity=c.esc;
};
// GANCHO DAS CHECAGENS (base/ferramentas/checa-colisao.mjs e checa-velocidade.mjs; ver .claude/skills/animar-cena/SKILL.md).
// Só leitura: não muda nada no render. personagens = o que criaPersonagem3D devolveu; contatos = mãos que DEVEM encostar (medidor de folga)
// e pares liberados durante o contato; ignorar = malhas que o boneco atravessa de propósito (com o porquê).
{const lencol=[];qua.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&['c9dcec','dfeaf2'].includes(o.material.color.getHexString()))lencol.push(o);}); // lençol e colchão: as pernas do Téo ficam debaixo do lençol (b1–b10)
 const t0=B.b13+AP.toca,t1=B.b14+1.0, /* o aperto continua de pé no começo do b14 */ braco=['antebracoD','maoD'],caioP=['antebracoD','maoD','tronco','braco'+'D'];
 window.__cena={THREE,cena,camera:camK,renderer:r,personagens:{teo:PK,lara:PLa,vargas:PV,caio:PC},ignorar:lencol,
  cortes:Object.values(B).filter(x=>x>0),
  contatos:[{nome:'aperto',mao:PK.maos.dir,alvo:PC.maos.dir,alvoMao:true,t0:t0+.05,t1:B.b13+AP.sobe+AP.dur,max:.07,
    livre:braco.flatMap(a=>caioP.map(b=>['teo.'+a,'caio.'+b]))},
   {nome:'mãos chegando',t0:t0-.25,t1:t0+.05,livre:braco.flatMap(a=>caioP.map(b=>['teo.'+a,'caio.'+b]))}, /* as mãos se encontram de frente: antebraço de um encosta na mão do outro */
   {nome:'batida na porta',quem:'vargas',partes:/^(mao|antebraco)D/,alvoCor:'a8b0b8',t0:B.b8,t1:BF.b8}, /* os nós dos dedos batem no batente */
   {nome:'tapinha',t0:B.b13+AP.sobe+AP.dur,t1,livre:braco.flatMap(a=>caioP.map(b=>['teo.'+a,'caio.'+b]))}]};}
window.__mao=()=>{const a=PK.maos.dir.getWorldPosition(V()),c=PC.maos.dir.getWorldPosition(V());const f=v=>cor.worldToLocal(v.clone()).toArray().map(x=>+x.toFixed(3));return {t:f(a),c:f(c),d:+a.distanceTo(c).toFixed(3)};};
window.DUR=FIM;
window.pronto=true;window.chamadas=()=>r.info.render.calls;
</script></body></html>
