
// =====================================================================================
// CÂMERAS POR BATIDA + PLACAS. Cortes só quando a ação anterior já foi entendida (≥0,8 s por plano).
// =====================================================================================
const frT=(x,y,z)=>{teo.updateMatrixWorld(true);return teo.localToWorld(V(x,y,z));};
const frC=(x,y,z)=>{caio.updateMatrixWorld(true);return caio.localToWorld(V(x,y,z));};
// mira que passeia por alvos (cada um segurado ≥0,8 s), com transição suave
function passeia(b,lista){let a=lista[0][1];for(let i=1;i<lista.length;i++){const [t0,p]=lista[i];const u=sm((b-t0)/.45);if(u>0)a=a.clone().lerp(p,u);}return a;}
function camDe(t){const [k,b]=batida(t);let cp,ca,fov=38,esc=0,filtro='none',freeze=null;
  switch(k){
  case 'b1':esc=b<2.0?1:1-sm((b-2.0)/.35);cp=V(2.2,2.1,4.6);ca=V(3.4,.8,-8.0);fov=50;break;
  case 'b2a':if(b<1.4){cp=V(1.8,1.45,-16.4);ca=V(-.2,1.0,-20.2);fov=40;}else{cp=V(.3,1.45,-2.9);ca=V(.7,1.15,.2);fov=42;}break;
  case 'b2b':{if(b<.5){cp=V(.3,1.45,-2.9);ca=V(.7,1.15,.2);fov=42;break;}
    if(b<3.6){cp=V(-.55,1.62,1.3);ca=passeia(b,[[0,LATA5.clone().add(V(0,.1,0))],[1.4,LATA10.clone().add(V(0,.05,0))],[2.4,LATA20]]);fov=L(L(34,22,sm((b-1.4)/.45)),12,sm((b-2.4)/.45));break;}
    const f=faceT();cp=frT(.18,1.5,1.05);ca=f.clone().add(V(0,-.06,0));fov=30;break;}
  case 'b3':if(b<1.35){const f=faceT();cp=frT(.25,1.45,1.15);ca=f;fov=32;}
    else if(b<2.7){cp=V(-.2,.75,-3.2);ca=V(-1.5,.55,-6.1);fov=50;}
    else{cp=V(.45,1.45,-2.6);ca=V(.6,1.15,.35);fov=40;}break;
  case 'b4':if(b<1.5){const f=faceT();cp=frT(.25,1.45,1.15);ca=f;fov=32;}
    else if(b<2.9){cp=LATA10.clone().add(V(.45,.2,1.05));ca=LATA10.clone();fov=30;}
    else{cp=V(.45,1.45,-2.6);ca=V(.6,1.15,.35);fov=40;}break;
  case 'b5':if(b<1.6){const f=faceT();cp=frT(.1,1.3,1.7);ca=f.clone().add(V(0,-.3,0));fov=38;}
    else if(b<2.9){cp=LATA20.clone().add(V(.35,.12,1.15));ca=LATA20.clone();fov=28;}
    else{cp=V(.5,1.45,-2.8);ca=V(.55,1.0,.35);fov=42;}break;
  case 'b6':if(b<1.6){cp=V(-1.0,1.3,-1.5);ca=V(-1.2,.8,1.1);fov=42;}
    else{const c=camCad();cp=c[0];ca=c[1];fov=c[2];}break;
  case 'b7':cp=V(-1.0,1.3,-1.5);ca=V(-1.2,.8,1.1);fov=42;break;
  case 'b8':if(b<A8){const f=faceT();cp=frT(0,1.0,1.55);ca=f.clone().add(V(0,-.12,0));fov=32;}
    else{const c=camCad();cp=c[0];ca=c[1];fov=c[2];}break;
  case 'b9':{const u=sm((b-1.8)/1.4);cp=V(L(-2.9,-3.9,u),1.5,L(-5.0,-5.3,u));ca=V(L(-5.2,-5.0,u),1.15,L(-1.9,-1.6,u));fov=46;break;}
  case 'b10':if(b<2.0){const f=faceC();cp=frC(-.25,1.45,1.15);ca=f;fov=32;}
    else if(b<3.9){cp=V(-4.4,1.75,-2.0);ca=CARRO.clone().add(V(0,.75,0));fov=L(30,16,sm((b-2.0)/1.4));}
    else{cp=V(-1.7,1.45,-1.3);ca=V(-4.1,1.2,-1.85);fov=40;}break;
  case 'b11':if(b<2.4){cp=V(7.8,1.7,2.7);ca=V(10.2,.9,-2.3);fov=42;}
    else{celH.updateWorldMatrix(true,false);{const ft=faceT();cp=ft.clone().add(celH.getWorldPosition(V(0,0,0)).sub(ft).normalize().multiplyScalar(.75));}ca=faceT();fov=44;}break; // POV do celular do Caio (REC)
  case 'b12':if(b<2.6){cp=V(8.1,1.35,1.8);ca=V(11.6,.95,-2.6);fov=46;}
    else if(b<5.0){cp=V(9.7,.5,-.3);ca=V(11.7,.55,-2.3);fov=40;} // carroceria sobe nas molas, depois o pneu descola do chão
    else{const f=faceC();cp=frC(.2,1.45,1.1);ca=f;fov=32;}break;
  case 'b13':if(b<3.0){const f=faceT();cp=frT(.12,1.47,.72);ca=f.clone().add(V(0,-.06,0));fov=28;}
    else{const f=faceC();cp=frC(-.15,1.45,1.0);ca=f;fov=32;}break;
  case 'b14':if(b<.95){const f=faceT();cp=frT(.12,1.47,.72);ca=f.clone().add(V(0,-.06,0));fov=28;}
    else if(b<2.45){cp=V(7.9,1.25,1.9);ca=V(11.8,.7,-2.4);fov=46;}
    else if(b<3.6){const p=pontaDedo(PK.maos.dir);cp=frT(.25,1.25,.65);ca=p.clone().lerp(faceT(),.35);fov=30;}
    else{cp=V(11.4,1.45,-.3);ca=V(9.5,1.15,-2.0);fov=42;}break;
  case 'b15':if(b<2.0){cp=V(9.0,.32,-.1);ca=calSolta.position.clone();fov=34;}else{cp=V(11.4,1.45,-.3);ca=V(9.5,1.15,-2.0);fov=42;}break;
  case 'b16':if(b<1.0){cp=V(8.1,1.6,2.0);ca=V(11.4,1.5,-4.6);fov=48;}
    else if(b<4.2){cp=V(12.3,1.75,-7.35);ca=V(15.0,1.9,-7.12);fov=30;}
    else{cp=V(11.4,1.45,-.3);ca=V(9.5,1.1,-2.0);fov=42;}break;
  case 'b17':if(b<4.0){freeze=T_CAI()-.6;cp=V(8.0,1.35,1.9);ca=V(11.9,1.0,-2.5);fov=44;filtro='saturate(.55) contrast(1.05)';}
    else if(b<5.6){const f=faceT();cp=V(7.6,1.0,-.15);ca=f.clone().add(V(0,-.05,0));fov=34;}
    else{cp=V(4.0,.9,2.6);ca=LUZ.clone().add(V(0,-.8,0));fov=50;}break;
  case 'b18':cp=V(3.5,1.65,2.8);ca=V(8.6,.85,-1.3);fov=46;break;
  case 'b19':case 'b20':cp=V(8.5,1.25,.34);ca=V(5.72,.85,.34);fov=40;if(k==='b20'&&b>1.0&&b<3.3){const f=faceC();cp=f.clone().add(V(.75,.03,-.55));ca=f;fov=30;}break;
  case 'b21':{const f=faceC();const u=sm(b/3.5);cp=f.clone().add(V(L(1.05,.62,u),.03,L(-.75,-.45,u)));ca=f;fov=30;break;}
  case 'b22':{const f=faceC();celH.updateWorldMatrix(true,false);const cw=celH.getWorldPosition(V());const m=frC(-.02,1.14,.15);cp=m.clone().add(V(.84,.06,-.6));ca=m;fov=44;esc=sm((b-(BF.b22-B.b22-.25))/.25);break;} // gancho A (Asaiah): o celular vibra, ele lê, vira a tela para baixo e sorri
  default:cp=V(3.5,1.65,2.8);ca=V(8.6,.85,-1.3);esc=1;}
  if(k==='b23')esc=1;
  return {cp,ca,fov,esc,filtro,freeze,k,b};}
// insert do caderno: por cima do ombro direito do Caio, longe da manga esquerda
const CV=+(new URLSearchParams(location.search).get('cv')||0);
let UPX=null,PREV_CP=null;
function camCad(){cad.updateMatrixWorld(true);const c=cad.position.clone();const n=cad.localToWorld(V(0,1,0)).sub(cad.position).normalize();return [c.clone().addScaledVector(n,.62).add(V(0,.03,0)),c,40];}
// ---------- rótulos de giz do replay (batida 17) ----------
const cvG=$('EFEITO_giz');cvG.width=W;cvG.height=H;const gz=cvG.getContext('2d');
function desenhaGiz(k,b){gz.clearRect(0,0,W,H);if(k!=='b17'||b>=4.0)return;
  const R=[['0,5 m',.3,[.62,.28]],['1 tonelada',1.9,[.62,.42]],['3 s',3.2,[.62,.56]]];
  gz.font=`900 ${Math.round(74*PX)}px "Inter Display",Inter,sans-serif`;gz.textBaseline='middle';
  for(const [txt,t0,[x,y]] of R){const a=sm((b-t0)/.3);if(a<=0)continue;gz.globalAlpha=a;gz.fillStyle='rgba(250,248,238,.95)';gz.strokeStyle='rgba(20,20,20,.55)';gz.lineWidth=6*PX;
    const w=gz.measureText(txt).width*sm((b-t0)/.5);gz.save();gz.beginPath();gz.rect(x*W-10,y*H-60*PX,w+20,120*PX);gz.clip();gz.strokeText(txt,x*W,y*H);gz.fillText(txt,x*W,y*H);gz.restore();}
  gz.globalAlpha=1;}
// =====================================================================================
window.renderAt=t=>{
  let c=camDe(t);const tw=c.freeze!==null?c.freeze:t;
  // primeiro posiciona a câmera (os personagens usam a posição dela para o contorno/olhar)
  camK.position.copy(c.cp||V(0,1.6,3));camK.lookAt(c.ca||V(0,1,0));
  prepara(tw);c=camDe(t); // de novo, com os personagens no lugar
  if(c.cp.distanceTo(camK.position)>.05){camK.position.copy(c.cp);camK.lookAt(c.ca);prepara(tw);c=camDe(t);} // corte/primeiro quadro: refaz com a câmera certa (pupilas)
  if(!PREV_CP||c.cp.distanceTo(PREV_CP)>.3){for(let i=0;i<4;i++){prepara(tw);}c=camDe(t);} // corte: assenta o rig (sem herdar a pose suavizada do plano anterior)
  PREV_CP=c.cp.clone();
  if(CAM_DBG.length){c.cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);c.ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);c.fov=CAM_DBG[6]||38;}
  c.cp.add(tr(t,.004));camK.position.copy(c.cp);if(UPX)camK.up.copy(UPX);else camK.up.set(0,1,0);UPX=null;camK.lookAt(c.ca);camK.fov=c.fov;camK.updateProjectionMatrix();camK.updateMatrixWorld(true);
  const {k,b}=c;let filtro=c.filtro,esc=c.esc;
  // placa REGRA 3: mesma entrada das regras 1 e 2 (escala, espaçamento, faixa, flash)
  if(k==='b7'){const a=sm((b-.1)/.3)*(1-sm((b-2.1)/.3));filtro=`blur(${((a*8)*PX).toFixed(2)}px) brightness(${(1-a*.25).toFixed(2)})`;const e=$('TEXTO_regra3');e.style.opacity=a.toFixed(3);
    e.style.transform=`scale(${L(1.25,1,sm((b-.1)/.4)).toFixed(3)})`;e.style.letterSpacing=`${L(.3,.12,sm((b-.1)/.45)).toFixed(3)}em`;$('EFEITO_faixa').style.opacity=(a*.9).toFixed(3);$('EFEITO_flash').style.opacity=((1-sm(b/.2))*.3).toFixed(3);}
  else{$('TEXTO_regra3').style.opacity=0;$('EFEITO_faixa').style.opacity=0;$('EFEITO_flash').style.opacity=0;}
  // cartão MESMO DIA · 17h40
  {const e=$('TEXTO_dia');e.style.opacity=k==='b1'?(sm((b-.15)/.3)*(1-sm((b-1.7)/.3))).toFixed(3):0;}
  // REC (POV do celular do Caio)
  {const on=k==='b11'&&b>=2.4;$('EFEITO_rec').style.opacity=on?1:0;if(on){$('EFEITO_recPonto').style.opacity=Math.floor(t*2)%2?.25:1;const s=Math.floor(b-2.4);$('TEXTO_rec').textContent='REC 00:0'+s;}}
  desenhaGiz(k,b);
  r.render(cena,camK);
  r.domElement.style.filter=filtro;$('EFEITO_escuro').style.opacity=esc;
};
if(window.DBG)window.DBG();
window.pronto=true;
</script></body></html>
