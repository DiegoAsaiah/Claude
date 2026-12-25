// =====================================================================================
// UI 2D: moldura do vídeo vertical (laterais escuras, barra de progresso, granulado), cartões de texto, tela final
// =====================================================================================
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
const cvU=$('EFEITO_ui');cvU.width=W;cvU.height=H;const ui=cvU.getContext('2d');
const GUIAS=/[?&]guias=1/.test(location.search); // mostra onde ficam os 2 elementos da tela final do YouTube
const ruidoC=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const d=g.createImageData(256,256);const rn=rndS(7);
  for(let i=0;i<d.data.length;i+=4){const v=rn()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}g.putImageData(d,0,0);return c;})();
const VID_W=()=>H*9/16;
const VIDEO_DUR=17.0; // duração do vídeo da Helena (barra de progresso)
function molduraVideo(t,zoom){const vw=VID_W(),x0=(W-vw)/2;
  // laterais: fundo escuro com leve degradê (como vídeo vertical num player deitado)
  const gl=ui.createLinearGradient(0,0,x0,0);gl.addColorStop(0,'#07080c');gl.addColorStop(1,'#141822');ui.fillStyle=gl;ui.fillRect(0,0,x0+1,H);
  const gr=ui.createLinearGradient(x0+vw,0,W,0);gr.addColorStop(0,'#141822');gr.addColorStop(1,'#07080c');ui.fillStyle=gr;ui.fillRect(x0+vw-1,0,W-x0-vw+1,H);
  // granulado e leve vinheta dentro do vídeo
  ui.save();ui.beginPath();ui.rect(x0,0,vw,H);ui.clip();ui.globalAlpha=.07;const ox=(Math.floor(t*24)*97)%256,oy=(Math.floor(t*24)*61)%256;
  for(let y=-oy;y<H;y+=256)for(let x=x0-ox;x<x0+vw;x+=256)ui.drawImage(ruidoC,x,y);ui.globalAlpha=1;
  const vg=ui.createRadialGradient(W/2,H/2,vw*.3,W/2,H/2,vw*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');ui.fillStyle=vg;ui.fillRect(x0,0,vw,H);ui.restore();
  // barra de progresso fina embaixo + tempo
  const p=cl(t/VIDEO_DUR);ui.fillStyle='rgba(255,255,255,.3)';ui.fillRect(x0+vw*.05,H*.955,vw*.9,4*PX);ui.fillStyle='#ff3b30';ui.fillRect(x0+vw*.05,H*.955,vw*.9*p,4*PX);
  ui.beginPath();ui.arc(x0+vw*.05+vw*.9*p,H*.955+2*PX,7*PX,0,7);ui.fill();
  const s=Math.floor(t);ui.fillStyle='rgba(255,255,255,.85)';ui.font=`600 ${20*PX}px Inter,sans-serif`;ui.textAlign='left';ui.fillText(`0:${String(s).padStart(2,'0')} / 0:17`,x0+vw*.05,H*.94);
  if(zoom){ui.textAlign='right';ui.fillText('2×',x0+vw*.95,H*.94);}}
function carregando(b){const vw=VID_W(),x0=(W-vw)/2;ui.fillStyle='#000';ui.fillRect(x0,0,vw,H);ui.strokeStyle='rgba(255,255,255,.85)';ui.lineWidth=6*PX;ui.lineCap='round';
  ui.beginPath();ui.arc(W/2,H/2,34*PX,b*9,b*9+4.2);ui.stroke();}
function textoContorno(txt,x,y,tam,cor='#fff',peso=900){ui.font=`${peso} ${tam}px 'Inter Display',Inter,sans-serif`;ui.lineJoin='round';ui.lineWidth=tam*.16;ui.strokeStyle='#000';ui.strokeText(txt,x,y);ui.fillStyle=cor;ui.fillText(txt,x,y);}
const pop=x=>x<=0?0:x>=.25?1:1+.12*Math.sin(x/.25*Math.PI)*(1-x/.25)+0*(x); // entra com um "pulinho" curto
function cartao(txt,x,y,tam,a,s,cor){if(a<=0)return;ui.save();ui.globalAlpha=a;ui.translate(x,y);ui.scale(s,s);ui.textAlign='center';ui.textBaseline='middle';textoContorno(txt,0,0,tam,cor);ui.restore();}
function cartoesFinais(t){const [k,b]=batida(t);
  // "E SE FOSSE VOCÊ?" entra em 18.1 no centro e sobe para o terço de cima quando a pergunta começa (19.0)
  const a1=sm((t-18.1)/.25),up=sm((t-19.0)/.6);cartao('E SE FOSSE VOCÊ?',W/2,L(H*.5,H*.3,up),L(118,92,up)*PX,a1,a1>0?pop(t-18.1):1,'#ffffff');
  // cartão de comentário (Decisão 3b): "COMENTA:" em "Me fala aqui nos comentários" (23.36); a pergunta do Caio em "E o Caio, merece perdão?" (25.24)
  const a3=sm((t-F.g57-6.24)/.2),a2=a3; // SIM/NÃO entra JUNTO com a pergunta do Caio (rev. P9 #7)
  cartao('O CAIO MERECE PERDÃO?',W/2,H*.52,84*PX,a3,a3>0?pop(t-F.g57-6.24):1,'#ffffff');
  if(a2>0){ui.save();ui.globalAlpha=a2;ui.textAlign='center';ui.textBaseline='middle';const y=H*.7,tam=76*PX;ui.font=`900 ${tam}px 'Inter Display',Inter,sans-serif`;
    const p1='COMENTA: ',p2='SIM',p3=' ou ',p4='NÃO';const ws=[p1,p2,p3,p4].map(s=>ui.measureText(s).width);let x=W/2-ws.reduce((a,b)=>a+b,0)/2;ui.textAlign='left';
    [[p1,'#ffffff'],[p2,'#5ee06a'],[p3,'#ffffff'],[p4,'#ff5a4a']].forEach(([s,c],i)=>{textoContorno(s,x,y,tam,c);x+=ws[i];});ui.restore();}}
function telaFinal(t){const x=t-FINAL0;ui.fillStyle='rgba(0,0,0,.4)';ui.fillRect(0,0,W,H);
  const a=sm((x-.4)/.4);ui.save();ui.globalAlpha=a;ui.textAlign='left';ui.textBaseline='middle';textoContorno('A HISTÓRIA DELA',W*.07,H*.44,86*PX);
  // seta para o espaço do vídeo indicado (à direita)
  const sx=W*.07+ui.measureText('A HISTÓRIA DELA').width+30*PX,sy=H*.44,ex=W*.555+8*PX*Math.sin(x*3.2);ui.lineCap='round';ui.lineJoin='round';
  for(const [lw,c] of [[26*PX,'#000'],[14*PX,'#f2c230']]){ui.strokeStyle=c;ui.lineWidth=lw;ui.beginPath();ui.moveTo(sx,sy);ui.lineTo(ex,sy);ui.moveTo(ex-34*PX,sy-30*PX);ui.lineTo(ex,sy);ui.lineTo(ex-34*PX,sy+30*PX);ui.stroke();}
  ui.restore();
  if(GUIAS){ui.save();ui.setLineDash([12*PX,10*PX]);ui.lineWidth=3*PX;ui.strokeStyle='rgba(255,255,255,.7)';ui.strokeRect(W*.58,H*.3,W*.34,H*.34);ui.beginPath();ui.arc(W*.26,H*.72,H*.1,0,7);ui.stroke();ui.restore();}}
function cartaoSemana(t){const a=sm((t-1.2)/.3)*(1-sm((t-3.65)/.3));if(a<=0)return;ui.save();ui.globalAlpha=a;ui.textAlign='left';ui.textBaseline='middle';textoContorno('UMA SEMANA DEPOIS',W*.05,H*.1,46*PX);ui.restore();}
function desenhaUI(c,t){const {k,b}=c;ui.clearRect(0,0,W,H);
  if(noVideo(k)){if(k==='b1'&&b<.45)carregando(b);molduraVideo(t,k==='b4'||(k==='b6'&&b<.9));}
  if(k==='b2')cartaoSemana(t);
  if(k==='b8'){ui.fillStyle=`rgba(0,0,0,${sm(b/.5)})`;ui.fillRect(0,0,W,H);}
  if(k==='b9'||k==='b10'){ui.fillStyle='#000';ui.fillRect(0,0,W,H);}
  if(k==='b8'||k==='b9'||k==='b10')cartoesFinais(t);
  if(k==='b11')telaFinal(t);}
// =====================================================================================
// PREPARA (posiciona tudo para o tempo tw)
// =====================================================================================
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
function camAtiva(){return camK;}
camV.position.copy(PL(osa,0,.95,-1.2));camV.lookAt(PL(osa,0,.92,.4));camV.fov=46;camV.updateProjectionMatrix();camV.updateMatrixWorld(true);
function prepara(tw,k){
  // sol no lugar do quadro
  const emOsa=!naCozinha(k);const base=emOsa?OSA:COZ;
  if(emOsa){sol.position.copy(base).add(V(-2.5,4,3.5));sol.color.set('#ffd2a0');sol.intensity=2.0;cena.background.set('#2a2a30');}else{sol.position.copy(base).add(V(-6,5.5,1.5));sol.color.set('#ffd9a2');sol.intensity=3.2;cena.background.set('#f4e2c4');}
  sol.target.position.copy(base).add(V(0,.8,0));sol.target.updateMatrixWorld();
  // lápis
  const lp=lapisEstado(tw);lapis.position.copy(lp.p).add(V(0,lp.lift,0));lapis.rotation.set(lp.rx,lp.ry,0,'YXZ');sombraLap.position.set(lp.p.x,MESA_O+.0008,lp.p.z);sombraLap.rotation.set(-Math.PI/2,0,lp.ry);
  cortO.rotation.x=Math.sin(tw*.9)*.025;
  // colher
  const ct=colherTreme(tw);colher.position.copy(COLHER_P);colher.quaternion.copy(COLHER_Q);if(ct>0){colher.position.x+=Math.sin(tw*61)*.0025*ct;colher.position.y+=Math.abs(Math.sin(tw*47))*.003*ct;colher.rotateZ(Math.sin(tw*53)*.06*ct);}
  // personagens
  menina.visible=k!=='b11';estojo.visible=k!=='b11';menina.position.copy(MENINA_P);menina.rotation.set(0,Math.PI,0);
  const m=celModo(tw);
  for(let pass=0;pass<2;pass++){
    ET=estadoTeo(tw);if(menina.visible)EM=estadoMenina(tw);
    if(pass===1){ET.armR=[[0,celPoseTeo(m).punho]];ET.modeR='grip';}
    PK.anima(tw);if(menina.visible)PM.anima(tw);}
  segura(PK,PK.maos.dir,celH,celPoseTeo(m),CEL_OFS,CEL_H,1/ESC);
  cel.updateWorldMatrix(true,false);luzCel.position.copy(cel.localToWorld(V(0,0,-.14)));luzCel.intensity=naCozinha(k)?.2:0;
  poderCabelo(ET.poder||0);}
// =====================================================================================
// CÂMERAS POR BATIDA
// =====================================================================================
let teoPOV=false;let mangaPOV=null;
function mangaVisivel(v){ /* POV: a manga direita (braço/antebraço/punho) entrava na frente da tela do celular; some só no POV, com o punho fora do quadro (rev. P9 #12) */
  if(!mangaPOV){mangaPOV=[];const mao=PK.maos.dir,tr=mao.parent;tr.children.forEach(o=>{if(o!==mao&&o.isMesh&&o.material&&o.material.color&&['136b62','0a4148'].includes(o.material.color.getHexString())&&o.geometry.type!=='SphereGeometry'||o.isMesh&&o.geometry.type==='SphereGeometry'&&o.material.color&&o.material.color.getHexString()==='136b62')mangaPOV.push(o);});}
  const mw=PK.maos.dir.getWorldPosition(V());mangaPOV.forEach(o=>{if(!v){o.userData.vis0=o.visible;if(o.getWorldPosition(V()).distanceTo(mw)<.4*ESC)o.visible=false;}else if(o.userData.vis0!==undefined){o.visible=o.userData.vis0;delete o.userData.vis0;}});}const peleT=matsDe(teo,PELE_T.slice(1))[0],PELE_POV='#dcbfa0';const POV_FOV=+(new URLSearchParams(location.search).get('pf')||40),POV_D=+(new URLSearchParams(location.search).get('pd')||.45),POV_Y=+(new URLSearchParams(location.search).get('py')||.12),POV_S=+(new URLSearchParams(location.search).get('ps')||0),POV_U=+(new URLSearchParams(location.search).get('pu')||.02);
function camDe(t){const [k,b]=batida(t);let cp,ca,fov=38;const f=faceT();teoPOV=false;
  switch(k){
  case 'b6':{cp=camV.position.clone();const lp=W2(osa,LAPIS_P);if(b<.9){ca=add_(lp,V(0,.02,.05));fov=14;}  /* insert 2×: o lápis freia e para apontando para a câmera */
    else{const u=sm((b-.9)/1.3);ca=add_(lp,V(0,.02,.05)).lerp(add_(faceM(),V(0,-.03,0)),sm((b-.9)/.25));fov=L(30,17,u);}break;} /* empurrão até o close do rosto: sorriso para a câmera */
  case 'b1':case 'b3':cp=camV.position.clone();ca=PL(osa,0,.92,.4);fov=46;
    if(k==='b3'){const u=sm(b/DB('b3'));fov=L(46,38,u);ca=PL(osa,0,L(.92,.95,u),L(.4,.42,u));} // empurrão lento (zoom do vídeo)
    break;
  case 'b4':{cp=camV.position.clone();const lp=W2(osa,LAPIS_P);ca=add_(lp,V(0,.02,.05));fov=L(15,13,sm(b/DB('b4')));break;} // insert do lápis: zoom digital no próprio vídeo (mesmo ponto de vista)
  case 'b2':if(b<1.4){const cc=CEL_C(),pp=celPoseTeo(celModo(t));cp=cc.clone().addScaledVector(pp.n,POV_D).addScaledVector(new THREE.Vector3().crossVectors(pp.n,V(0,1,0)).normalize(),POV_S).add(V(0,POV_U,0));ca=cc.clone().add(V(0,POV_Y,0));fov=POV_FOV;teoPOV=true;}else{const u=sm((b-1.4)/1.6);cp=PL(coz,L(.46,.38,u),1.42,L(1.2,1.08,u));ca=PL(coz,.14,1.22,-.7);fov=36;}break; /* 3/4 igual à P2 (cena03 t≈6–10): sentado, tigela na frente, relógio e cacto ao fundo */
  case 'b5':if(b>=1.1&&b<1.95){cp=add_(COLHER_P,V(.3,.2,.42));ca=add_(COLHER_P,V(.02,0,0));fov=34;}else{cp=add_(f,V(.42,-.06,.78));ca=add_(f,V(0,-.09,0));fov=36;}break;
  case 'b7':{const u=sm(b/DB('b7'));cp=add_(f,V(L(.32,.26,u),-.02,L(.86,.78,u)));ca=add_(f,V(0,-.06,0));fov=34;break;}
  case 'b8':cp=add_(f,V(.26,-.02,.78));ca=add_(f,V(0,-.06,0));fov=34;break;
  case 'b9':case 'b10':cp=add_(f,V(.26,-.02,.78));ca=f;break;
  case 'b11':{const x=b;cp=PL(osa,L(.3,.26,sm(x/20)),1.08,-.95);ca=PL(osa,-.34,.8,.9);fov=52;break;} /* aberto: luminária, mesa e janela com telhados */
  }
  return {cp,ca,fov,k,b};}
// =====================================================================================
window.renderAt=t=>{
  t=Math.max(0,Math.min(t,FIM-1e-3));
  let c=camDe(t);camK.position.copy(c.cp);camK.lookAt(c.ca);
  prepara(t,c.k);c=camDe(t);
  if(c.cp.distanceTo(camK.position)>.02){camK.position.copy(c.cp);camK.lookAt(c.ca);prepara(t,c.k);c=camDe(t);}
  if(CAM_DBG.length){c.cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);c.ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);c.fov=CAM_DBG[6]||38;}
  camK.position.copy(c.cp);camK.up.set(0,1,0);camK.lookAt(c.ca);camK.fov=c.fov;camK.aspect=W/H;camK.updateProjectionMatrix();camK.updateMatrixWorld(true);
  cabK.visible=!teoPOV;mangaVisivel(!teoPOV);peleT.color.set(teoPOV?PELE_POV:PELE_T); /* no POV a mão pega sol de frente e virava luva branca: tom de pele mais quente só enquanto o rosto está escondido (rev. P9 #12) */ // POV do Téo: só a cabeça some (mão e celular continuam)
  desenhaUI(c,t);
  const preto=c.k==='b9'||c.k==='b10'; // tela toda preta: nem desenha a cena
  if(naCozinha(c.k)){r.setRenderTarget(rtV);r.render(cena,camV);r.setRenderTarget(null);} // a tela do celular mostra o vídeo de Osaka no mesmo instante
  if(!preto)r.render(cena,camK);else{r.setClearColor('#000');r.clear();}
};
window.DUR=FIM;
window.pronto=true;window.chamadas=()=>r.info.render.calls;
</script></body></html>
