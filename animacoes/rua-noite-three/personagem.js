// Personagem 2D vetorial (canvas) com rig, IK nos braços/pernas e sombra cel.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const sm=x=>{x=clamp(x,0,1);return x*x*x*(x*(x*6-15)+10)};
function tk(t,keys){if(t<=keys[0][0])return keys[0][1];for(let i=0;i<keys.length-1;i++){const[a,va]=keys[i],[b,vb]=keys[i+1];if(t<=b){const u=sm((t-a)/(b-a));return va+(vb-va)*u}}return keys[keys.length-1][1]}
const LX=.6,LY=-.8;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const mix=(a,b,u)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('')}; // direção da luz (poste em cima, à direita)

const ESTILOS={
 stick:{OL:12,OC:'#17110d',headR:200,headC:[512,560],shY:845,shW:160,up:250,fo:230,armW:52,hip:[512,1335],hipW:150,thigh:300,shin:300,legW:62,footY:1990,hemY:1400,handR:46,
  pele:['#c98d62','#8f5a3f','#ffd2a8'],cabelo:['#3b2416','#1f120b','#7a4d2e'],moletom:['#1f8c8c','#0f5560','#7fe0d6'],calca:['#2a3550','#161d30','#55658f'],tenis:['#e8e4dc','#9a948c','#fff'],sola:'#3a3a3a',olhoCor:'#1b1b1b'},
 det:{OL:6,OC:'#1d1510',headR:118,headC:[512,410],shY:665,shW:185,up:300,fo:275,armW:56,hip:[512,1140],hipW:150,thigh:400,shin:400,legW:68,footY:1990,hemY:1195,handR:40,
  pele:['#b97a52','#7d4c33','#f6c59b'],cabelo:['#20140e','#0d0806','#5a3a26'],moletom:['#b5562a','#6e2c16','#ffb27a'],calca:['#2c3c5c','#172238','#5d74a3'],tenis:['#dcd8d0','#8c877f','#ffffff'],sola:'#2d2d2d',olhoCor:'#4a2c18'}
};

export function criaPersonagem(nome){
 const c=document.createElement('canvas');c.width=1024;c.height=2048;const g=c.getContext('2d');const E=ESTILOS[nome];const det=nome==='det';
 const OLw=E.OL;
 function parte(path,cores,k=30,opt={}){
  if(!opt.noLine){g.lineWidth=(opt.lw??OLw)*2;g.strokeStyle=E.OC;g.lineJoin='round';g.lineCap='round';g.stroke(path)}
  g.save();g.clip(path);
  g.fillStyle=cores[1];g.globalAlpha=1;g.fillRect(-3000,-3000,8000,8000);
  if(opt.sa!==undefined){g.globalAlpha=1-opt.sa;g.fillStyle=cores[0];g.fillRect(-3000,-3000,8000,8000);g.globalAlpha=1}
  const kr=opt.noRim?0:k*.28;
  if(!opt.noRim){g.save();g.translate(LX*k,LY*k);g.fillStyle=mix(cores[0],cores[2],.55);g.fill(path);g.restore()}
  g.save();if(kr){g.translate(-LX*kr,-LY*kr);g.clip(path);g.translate(LX*kr,LY*kr)}g.translate(LX*k,LY*k);g.fillStyle=cores[0];g.fill(path);g.restore();
  if(det&&!opt.noGrad){const b=opt.box;if(b){const gr=g.createLinearGradient(b[0]+b[2],b[1],b[0],b[1]+b[3]);gr.addColorStop(0,'rgba(255,220,180,.10)');gr.addColorStop(1,'rgba(0,10,40,.18)');g.fillStyle=gr;g.fill(path)}}
  if(opt.extra)opt.extra();
  g.restore();
 }
 function linha(pts,w,cor=E.OC,fechar=false){g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);if(fechar)g.closePath();g.lineWidth=w;g.strokeStyle=cor;g.lineCap='round';g.lineJoin='round';g.stroke()}
 function curva(a,c1,b,w,cor=E.OC){g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...c1,...b);g.lineWidth=w;g.strokeStyle=cor;g.lineCap='round';g.stroke()}
 function capsula(a,b,ra,rb){const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);const p=new Path2D();p.arc(a[0],a[1],ra,ang+Math.PI/2,ang-Math.PI/2);p.arc(b[0],b[1],rb,ang-Math.PI/2,ang+Math.PI/2);p.closePath();return p}
 function elipse(x,y,rx,ry,rot=0){const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,Math.PI*2);return p}
 function ik(S,T,a,b,side,pref=.6){let dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy);const mx=a+b-2;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx}const mn=Math.abs(a-b)+2;if(d<mn)d=mn;
  const base=Math.atan2(dy,dx),al=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));
  const sol=[base+al,base-al].map(an=>[S[0]+Math.cos(an)*a,S[1]+Math.sin(an)*a]);
  const sc=e=>side*(e[0]-S[0])+pref*(e[1]-S[1]);const Eb=sc(sol[0])>=sc(sol[1])?sol[0]:sol[1];return[Eb,[S[0]+dx,S[1]+dy]]}

 // ---------- linha do tempo da atuação (8 s) ----------
 function pose(t){
  const blink=[1.0,2.55,6.35,7.7].some(b=>t>b&&t<b+.14)?.05:1;
  const shiver=t>2.75&&t<3.35?Math.sin((t-2.75)/.6*Math.PI):0;
  return{
   slouch:tk(t,[[0,1],[1.3,1],[2.0,0]]),
   shrug:tk(t,[[0,0],[2.7,0],[2.9,.7],[3.35,.25],[5.4,.25],[6.0,.55],[8,.55]]),
   shiver,bodyX:Math.sin(t*1.3)*6+Math.sin(t*68)*9*shiver,
   breathe:Math.sin(t*2.3)*.012,
   roll:tk(t,[[0,.03],[1.3,.03],[1.9,-.05],[2.3,.08],[3.0,.08],[3.4,0],[5.0,0],[5.4,-.06],[6.2,-.02],[6.8,.0]])+(t>7&&t<7.5?Math.sin((t-7)/.5*Math.PI)*.0:0),
   nod:t>6.95&&t<7.45?Math.sin((t-6.95)/.5*Math.PI):0,
   faceX:tk(t,[[0,0],[1.4,0],[1.9,-.05],[2.3,.32],[3.0,.32],[3.4,0],[8,0]]),
   faceY:tk(t,[[0,.22],[1.3,.22],[1.9,-.32],[2.3,.08],[3.0,.08],[3.4,0],[5.0,0],[5.4,.1],[6.2,.05],[6.8,0]]),
   pupX:tk(t,[[0,0],[1.4,0],[2.2,0],[2.4,.55],[3.0,.55],[3.4,0],[8,0]]),
   pupY:tk(t,[[0,.55],[1.3,.55],[1.9,-.75],[2.25,-.6],[2.45,.55],[3.0,.55],[3.4,.1],[5.4,.3],[6.2,.2],[6.7,0]]),
   eyeOpen:tk(t,[[0,.75],[1.3,.75],[1.8,1],[2.9,1],[3.05,.45],[3.4,.6],[4.8,.6],[5.2,.4],[5.9,.45],[6.4,1],[8,.92]])*blink,
   browSad:tk(t,[[0,1],[1.5,1],[2.0,.2],[2.8,.3],[3.1,.8],[4.8,.5],[6.2,.45],[6.8,0]]),
   browDet:tk(t,[[0,0],[6.2,0],[6.8,1],[8,1]]),
   browUp:tk(t,[[0,0],[1.4,0],[1.9,1],[2.5,.3],[3.0,0]]),
   mCurve:tk(t,[[0,-.6],[1.4,-.6],[1.9,0],[2.6,-.1],[3.0,-.7],[3.6,-.3],[5.0,-.3],[6.2,-.35],[6.8,0],[7.5,.45]]),
   mOpen:tk(t,[[0,0],[1.5,0],[1.9,.25],[2.3,0],[2.95,0],[3.05,.3],[3.3,0],[5.05,0],[5.25,.55],[5.75,.5],[6.0,0]]),
   hood:tk(t,[[0,0],[3.7,0],[4.2,.75],[4.7,1]]),
   armL:[[0,'rest'],[3.2,'rest'],[3.7,'nuca'],[4.2,'topo'],[4.7,'boch'],[5.0,'boch'],[5.7,'bolso']],
   armR:[[0,'rest'],[1.7,'rest'],[2.3,'palma'],[3.0,'palma'],[3.7,'nuca'],[4.2,'topo'],[4.7,'boch'],[5.0,'boch'],[5.7,'bolso']],
   modeL:t<3.55?'relax':t<4.8?'grip':t<5.5?'relax':'hidden',
   modeR:t<1.95?'relax':t<3.2?'palma':t<4.8?'grip':t<5.5?'relax':'hidden',
   vapor:t>5.15&&t<6.8?(t-5.15)/1.65:-1,
   gota:t>2.45&&t<2.85?(t-2.45)/.4:-1
  }}
 function alvo(nome,side,R){const{Sh,Hc,hr,A,pocket}=R;
  switch(nome){
   case'rest':return[Sh[side][0]+side*.12*A,Sh[side][1]+.94*A];
   case'palma':return[Sh[side][0]+side*.4*A,Sh[side][1]+.56*A];
   case'nuca':return[Hc[0]+side*(det?.95:.82)*hr,Hc[1]+(det?1.45:1.0)*hr];
   case'topo':return[Hc[0]+side*1.05*hr,Hc[1]-.7*hr];
   case'boch':return[Hc[0]+side*(det?1.0:.95)*hr,Hc[1]+(det?.7:.5)*hr];
   case'bolso':return[pocket[0]+side*pocket[2]*.3,pocket[1]+8];}}
 function alvoT(keys,t,side,R){if(t<=keys[0][0])return alvo(keys[0][1],side,R);for(let i=0;i<keys.length-1;i++){const[a,na]=keys[i],[b,nb]=keys[i+1];if(t<=b){const u=sm((t-a)/(b-a)),pa=alvo(na,side,R),pb=alvo(nb,side,R);return[pa[0]+(pb[0]-pa[0])*u,pa[1]+(pb[1]-pa[1])*u]}}return alvo(keys[keys.length-1][1],side,R)}

 // ---------- partes ----------
 function cabeca(Hc,hr,P){
  const fx=P.faceX*hr*.24,fy=P.faceY*hr*.2;
  // orelhas
  for(const s of[-1,1]){const ox=Hc[0]+s*hr*(det?.98:1.0)-fx*.6,oy=Hc[1]+(det?.25:.12)*hr;const p=elipse(ox,oy,hr*(det?.16:.2),hr*(det?.24:.24));parte(p,E.pele,10,{noGrad:true});
   if(det){curva([ox+s*-hr*.04,oy-hr*.12],[ox+s*hr*.08,oy],[ox+s*-hr*.02,oy+hr*.14],3,E.pele[1])}else{curva([ox-s*hr*.06,oy-hr*.08],[ox+s*hr*.06,oy],[ox-s*hr*.05,oy+hr*.08],5,E.pele[1])}}
  // crânio
  let cab;
  if(det){cab=new Path2D();const a0=Math.PI*.97,a1=Math.PI*2.03;cab.moveTo(Hc[0]+Math.cos(a0)*hr,Hc[1]+Math.sin(a0)*hr);cab.arc(Hc[0],Hc[1],hr,a0,a1);
   cab.bezierCurveTo(Hc[0]+hr*.98+fx*.2,Hc[1]+hr*.75,Hc[0]+hr*.5+fx*.5,Hc[1]+hr*1.32,Hc[0]+fx*.6,Hc[1]+hr*1.4);
   cab.bezierCurveTo(Hc[0]-hr*.5+fx*.5,Hc[1]+hr*1.32,Hc[0]-hr*.98+fx*.2,Hc[1]+hr*.75,Hc[0]+Math.cos(a0)*hr,Hc[1]+Math.sin(a0)*hr);cab.closePath()}
  else cab=elipse(Hc[0],Hc[1],hr,hr*1.02);
  parte(cab,E.pele,hr*.32,{box:[Hc[0]-hr,Hc[1]-hr,2*hr,2.4*hr],extra:()=>{g.fillStyle='rgba(255,90,90,.16)';for(const s of[-1,1]){g.beginPath();g.ellipse(Hc[0]+s*hr*.48+fx,Hc[1]+hr*(det?.55:.38)+fy,hr*.17,hr*.1,0,0,7);g.fill()}}});
  cabelo(Hc,hr,P,fx);
  // olhos
  const ey=Hc[1]+(det?.18:-.02)*hr+fy,ex=hr*(det?.4:.34);
  for(const s of[-1,1]){
   const cx=Hc[0]+s*ex+fx*(1+s*.12),rx=hr*(det?.2:.25),ry=hr*(det?.13:.3)*Math.max(P.eyeOpen,.06);
   let olho;if(det){olho=new Path2D();olho.moveTo(cx-rx,ey);olho.bezierCurveTo(cx-rx*.5,ey-ry*1.6,cx+rx*.5,ey-ry*1.7,cx+rx,ey-ry*.15);olho.bezierCurveTo(cx+rx*.5,ey+ry*1.1,cx-rx*.5,ey+ry*1.1,cx-rx,ey);olho.closePath()}
   else olho=elipse(cx,ey,rx,ry);
   g.fillStyle='#fbfaf6';g.fill(olho);g.save();g.clip(olho);
   const px=cx+P.pupX*rx*.45,py=ey+P.pupY*hr*(det?.05:.12);
   if(det){g.fillStyle=E.olhoCor;g.beginPath();g.arc(px,py,hr*.105,0,7);g.fill();g.fillStyle='#120a06';g.beginPath();g.arc(px,py,hr*.05,0,7);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(cx-rx,ey-ry*2,rx*2,ry*.9)}
   else{g.fillStyle=E.olhoCor;g.beginPath();g.arc(px,py,hr*.115,0,7);g.fill()}
   g.fillStyle='#fff';g.beginPath();g.arc(px+hr*.035,py-hr*.04,hr*(det?.028:.04),0,7);g.fill();g.restore();
   g.lineWidth=det?4:OLw*.8;g.strokeStyle=E.OC;g.stroke(olho);
   if(det){g.beginPath();g.moveTo(cx-rx*1.05,ey+1);g.bezierCurveTo(cx-rx*.5,ey-ry*1.75,cx+rx*.5,ey-ry*1.85,cx+rx*1.08,ey-ry*.2);g.lineWidth=7;g.stroke();
    for(let k=0;k<3;k++){const u=.6+k*.18;linha([[cx+s*rx*u,ey-ry*(1.5-k*.35)],[cx+s*rx*(u+.12),ey-ry*(1.85-k*.35)-4]],3)}
    curva([cx-rx*.7,ey+ry*1.35+6],[cx,ey+ry*1.7+8],[cx+rx*.7,ey+ry*1.35+6],2.5,E.pele[1])}
   // sobrancelha
   const by=ey-hr*(det?.25:.42)-P.browUp*hr*.08-(det?0:(1-Math.min(P.eyeOpen,1))*-hr*.03);
   const rot=s*(P.browSad*.33-P.browDet*.38);
   g.save();g.translate(cx,by);g.rotate(rot);
   if(det){const b=new Path2D();b.moveTo(-s*rx*1.05,4);b.quadraticCurveTo(-s*rx*.2,-hr*.09,s*rx*1.1,-2);b.quadraticCurveTo(0,-hr*.02,-s*rx*1.05,4);g.fillStyle=E.cabelo[1];g.fill(b)}
   else{g.fillStyle=E.cabelo[1];g.beginPath();g.roundRect(-rx*1.05,-hr*.07,rx*2.1,hr*.14,hr*.07);g.fill()}
   g.restore()}
  // nariz
  const nx=Hc[0]+fx*1.15,ny=Hc[1]+(det?.62:.24)*hr+fy;
  if(det){curva([nx-hr*.02,ny-hr*.28],[nx+hr*.09,ny-hr*.05],[nx+hr*.02,ny+hr*.02],3.5,E.pele[1]);curva([nx-hr*.1,ny+hr*.02],[nx-hr*.02,ny+hr*.08],[nx+hr*.08,ny+hr*.03],4,E.OC)}
  else curva([nx-hr*.07,ny],[nx,ny+hr*.12],[nx+hr*.07,ny],OLw*.7);
  // boca
  const my=Hc[1]+(det?.95:.55)*hr+fy*1.05,mx=Hc[0]+fx*1.1,mw=hr*(det?.24:.2)*(1-P.mOpen*.35);
  if(P.mOpen>.06){const o=elipse(mx,my+hr*.03,mw*.8,hr*.12*P.mOpen+hr*.03);g.fillStyle='#4a1712';g.fill(o);g.save();g.clip(o);g.fillStyle='#c4504a';g.beginPath();g.ellipse(mx,my+hr*.03+hr*.1*P.mOpen,mw*.6,hr*.06,0,0,7);g.fill();g.restore();g.lineWidth=det?4:OLw*.75;g.strokeStyle=E.OC;g.stroke(o)}
  else{curva([mx-mw,my-P.mCurve*hr*.05],[mx,my+P.mCurve*hr*.14],[mx+mw,my-P.mCurve*hr*.05],det?4.5:OLw*.75);if(det)curva([mx-mw*.5,my+hr*.1],[mx,my+hr*.14],[mx+mw*.5,my+hr*.1],3,E.pele[1])}
 }
 function cabelo(Hc,hr,P,fx){
  if(det){
   const h=new Path2D();const x=Hc[0],y=Hc[1];
   h.moveTo(x-hr*1.06,y+hr*.35);h.bezierCurveTo(x-hr*1.25,y-hr*.6,x-hr*.7,y-hr*1.3,x,y-hr*1.22);h.bezierCurveTo(x+hr*.8,y-hr*1.32,x+hr*1.3,y-hr*.6,x+hr*1.07,y+hr*.35);
   h.lineTo(x+hr*.98,y-hr*.05);h.lineTo(x+hr*.85,y-hr*.2);
   const pts=[[.8,-.32],[.62,-.05],[.5,-.42],[.28,-.08],[.12,-.45],[-.1,-.1],[-.25,-.48],[-.45,-.12],[-.6,-.45],[-.8,-.15],[-.92,-.28],[-.98,.05]];
   for(let i=0;i<pts.length;i++){const[px,py]=pts[i];h.lineTo(x+px*hr+fx*.5,y+py*hr+(i%2?hr*.02:0))}h.closePath();
   parte(h,E.cabelo,hr*.25,{box:[x-hr,y-hr*1.3,2*hr,hr*1.6]});
   for(let k=0;k<7;k++){const u=-.7+k*.22;curva([x+u*hr,y-hr*1.05],[x+(u+.15)*hr,y-hr*.7],[x+(u+.08)*hr+fx*.4,y-hr*.35],2.5,'rgba(120,80,50,.6)')}
   curva([x+hr*.1,y-hr*1.12],[x+hr*.55,y-hr*1.0],[x+hr*.75,y-hr*.65],5,'rgba(170,120,80,.45)');
  }else{
   const h=new Path2D();const x=Hc[0],y=Hc[1];
   h.moveTo(x-hr*1.03,y+hr*.15);h.bezierCurveTo(x-hr*1.15,y-hr*.8,x-hr*.45,y-hr*1.22,x+hr*.1,y-hr*1.13);h.bezierCurveTo(x+hr*.75,y-hr*1.1,x+hr*1.18,y-hr*.55,x+hr*1.03,y+hr*.12);
   h.quadraticCurveTo(x+hr*.95,y-hr*.25,x+hr*.78,y-hr*.4);h.quadraticCurveTo(x+hr*.55,y-hr*.25,x+hr*.42+fx*.3,y-hr*.22);h.quadraticCurveTo(x+hr*.3,y-hr*.5,x+hr*.05,y-hr*.55);
   h.quadraticCurveTo(x-hr*.15,y-hr*.3,x-hr*.42+fx*.3,y-hr*.3);h.quadraticCurveTo(x-hr*.6,y-hr*.55,x-hr*.78,y-hr*.5);h.quadraticCurveTo(x-hr*.95,y-hr*.25,x-hr*1.03,y+hr*.15);h.closePath();
   parte(h,E.cabelo,hr*.22);
   const t=new Path2D();t.moveTo(x-hr*.05,y-hr*1.1);t.quadraticCurveTo(x+hr*.05,y-hr*1.45,x+hr*.35,y-hr*1.38);t.quadraticCurveTo(x+hr*.15,y-hr*1.25,x+hr*.2,y-hr*1.1);t.closePath();parte(t,E.cabelo,12);
   curva([x-hr*.55,y-hr*.85],[x-hr*.2,y-hr*1.0],[x+hr*.2,y-hr*.95],OLw*.45,'rgba(140,90,60,.8)');
  }}
 function mao(W,ang,modo,side){if(modo==='hidden')return;const r=E.handR;const d=[Math.cos(ang),Math.sin(ang)],n=[-d[1],d[0]];
  const pc=[W[0]+d[0]*r*.75,W[1]+d[1]*r*.75];
  const comp=modo==='grip'?.5:modo==='palma'?1.0:.85,fan=modo==='palma'?.16:.1;
  const dedos=[];for(let i=0;i<4;i++){const o=(i-1.5);const a=ang+o*fan;const base=[pc[0]+n[0]*o*r*.38+d[0]*r*.5,pc[1]+n[1]*o*r*.38+d[1]*r*.5];
   const L=r*comp*(i===0||i===3?.8:1);dedos.push(capsula(base,[base[0]+Math.cos(a)*L,base[1]+Math.sin(a)*L],r*(det?.2:.26),r*(det?.17:.24)))}
  const ts=-side;const tb=[pc[0]+n[0]*ts*r*.55,pc[1]+n[1]*ts*r*.55],ta=ang+ts*(modo==='grip'?.4:.9);
  const pol=capsula(tb,[tb[0]+Math.cos(ta)*r*.7,tb[1]+Math.sin(ta)*r*.7],r*.26,r*.22);
  for(const p of dedos)parte(p,E.pele,8,{noGrad:true,lw:det?4:OLw*.7});parte(pol,E.pele,8,{noGrad:true,lw:det?4:OLw*.7});
  const palm=elipse(pc[0],pc[1],r*.78,r*.66,ang);parte(palm,modo==='palma'?['#e0a67c','#a06a48','#ffe0c0']:E.pele,r*.3,{lw:det?4:OLw*.7});
  if(det&&modo!=='grip')curva([pc[0]-n[0]*r*.3,pc[1]-n[1]*r*.3],[pc[0]+d[0]*r*.2,pc[1]+d[1]*r*.2],[pc[0]+n[0]*r*.35,pc[1]+n[1]*r*.35],2.5,E.pele[1])}
 function braco(Sh,T,modo,side,pref){const[El,W]=ik(Sh,T,E.up,E.fo,side,pref);const aw=E.armW;
  const sup=capsula(Sh,El,aw,aw*.88),ant=capsula(El,W,aw*.88,aw*.72);const br=new Path2D();br.addPath(sup);br.addPath(ant);
  parte(br,E.moletom,aw*.55,{box:[Sh[0]-aw,Sh[1],aw*2,E.up+E.fo],extra:()=>{const a1=Math.atan2(El[1]-Sh[1],El[0]-Sh[0]),a2=Math.atan2(W[1]-El[1],W[0]-El[0]);let db=a2-a1;while(db>Math.PI)db-=2*Math.PI;while(db<-Math.PI)db+=2*Math.PI;
   const sg=Math.sign(db)||1,am=a1+db/2;const ix=El[0]+Math.cos(am+sg*Math.PI/2)*aw*.55,iy=El[1]+Math.sin(am+sg*Math.PI/2)*aw*.55;
   if(Math.abs(db)>.35){for(let k=0;k<(det?3:2);k++){const o=(k-.5)*aw*.28;curva([ix+Math.cos(am)*(-aw*.5)+Math.cos(am+Math.PI/2)*o,iy+Math.sin(am)*(-aw*.5)+Math.sin(am+Math.PI/2)*o],[ix,iy],[ix+Math.cos(am)*aw*.5+Math.cos(am+Math.PI/2)*o,iy+Math.sin(am)*aw*.5+Math.sin(am+Math.PI/2)*o],det?3:OLw*.45,E.moletom[1])}}
   if(det){curva([Sh[0]-side*aw*.2,Sh[1]+aw*.4],[Sh[0]+(El[0]-Sh[0])*.5,Sh[1]+(El[1]-Sh[1])*.5],[El[0]-side*aw*.3,El[1]-aw*.2],2.5,'rgba(60,20,8,.5)')}}});
  const ang=Math.atan2(W[1]-El[1],W[0]-El[0]);const pu=[W[0]-Math.cos(ang)*aw*.35,W[1]-Math.sin(ang)*aw*.35];
  if(modo!=='hidden'){const punho=capsula(pu,[W[0]+Math.cos(ang)*aw*.1,W[1]+Math.sin(ang)*aw*.1],aw*.74,aw*.72);parte(punho,[E.moletom[1],'#3d170a','#e07a4a'],10,{noGrad:true});
   if(det){for(let k=-2;k<=2;k++){const nn=[-Math.sin(ang),Math.cos(ang)];linha([[pu[0]+nn[0]*k*aw*.28,pu[1]+nn[1]*k*aw*.28],[pu[0]+nn[0]*k*aw*.28+Math.cos(ang)*aw*.4,pu[1]+nn[1]*k*aw*.28+Math.sin(ang)*aw*.4]],1.5,'rgba(0,0,0,.35)')}}}
  mao(W,ang,modo,side);return W}
 function perna(Hj,F,side){const[K,A]=ik(Hj,F,E.thigh,E.shin,side,-.2);const lw=E.legW;
  const p=capsula(Hj,K,lw,lw*.9),q=capsula(K,A,lw*.9,lw*.82);const pq=new Path2D();pq.addPath(p);pq.addPath(q);
  parte(pq,E.calca,lw*.6,{box:[Hj[0]-lw,Hj[1],lw*2,E.thigh+E.shin]});
  if(det){g.save();g.clip(q);linha([[K[0]+side*lw*.55,K[1]],[A[0]+side*lw*.5,A[1]]],2,'rgba(220,200,150,.5)');for(let k=0;k<3;k++)curva([K[0]-lw*.6,K[1]-20+k*16],[K[0],K[1]-8+k*16],[K[0]+lw*.6,K[1]-24+k*16],2,E.calca[1]);g.restore();
   g.save();g.clip(p);linha([[Hj[0]+side*lw*.55,Hj[1]],[K[0]+side*lw*.55,K[1]]],2,'rgba(220,200,150,.5)');g.restore()}
  // tênis
  const fx=A[0]+side*14,fy=E.footY,w=det?110:118,h=det?62:78;
  const t=new Path2D();t.moveTo(fx-w*.55*(side<0?1.15:.85),fy-6);t.bezierCurveTo(fx-w*.6,fy-h*.9,fx-w*.1,fy-h*1.15,fx+w*.15,fy-h*.95);t.bezierCurveTo(fx+w*.45,fy-h*.7,fx+w*.65,fy-h*.45,fx+w*.62*(side>0?1.15:.85),fy-6);t.closePath();
  parte(t,E.tenis,22,{box:[fx-w*.6,fy-h,w*1.2,h]});
  const sola=new Path2D();sola.roundRect(fx-w*.62*(side<0?1.15:.85),fy-18,w*.62*((side<0?1.15:.85)+(side>0?1.15:.85)),22,10);parte(sola,[E.sola,'#111','#666'],6,{noGrad:true,noRim:true,lw:det?4:OLw*.7});
  if(det){for(let k=0;k<3;k++)linha([[fx-w*.12+k*4,fy-h*(.78-k*.14)],[fx+w*.18+k*4,fy-h*(.82-k*.14)]],3,'#55504a');curva([fx-w*.45,fy-h*.35],[fx,fy-h*.15],[fx+w*.4,fy-h*.4],4,'#c24a2a')}
  else{curva([fx-w*.2,fy-h*.75],[fx,fy-h*.6],[fx+w*.25,fy-h*.72],OLw*.5,'#9a948c')}
  return K}
 function vapor(P,mx,my){if(P.vapor<0)return;const u=P.vapor;for(let i=0;i<6;i++){const k=u*1.3-i*.12;if(k<0||k>1)continue;const x=mx+k*120+Math.sin(k*6+i)*12,y=my-k*90-i*4;g.fillStyle=`rgba(235,240,250,${.32*(1-k)})`;g.beginPath();g.arc(x,y,18+k*55,0,7);g.fill()}}
 function gota(P,pt){if(P.gota<0)return;const u=P.gota;g.strokeStyle=`rgba(200,225,255,${1-u})`;g.lineWidth=4;g.lineCap='round';
  if(u<.3){const y=pt[1]-200*(1-u/.3);linha([[pt[0],y-30],[pt[0],y]],4,'rgba(200,225,255,.9)')}else{for(let k=0;k<6;k++){const a=-Math.PI*(.15+k*.14);const r1=10+u*30,r2=r1+12;linha([[pt[0]+Math.cos(a)*r1,pt[1]-10+Math.sin(a)*r1],[pt[0]+Math.cos(a)*r2,pt[1]-10+Math.sin(a)*r2]],3,`rgba(200,225,255,${1-u})`)}}}

 function desenha(t){
  const P=pose(t);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1024,2048);
  g.translate(P.bodyX,0);
  const sl=P.slouch,shr=P.shrug;
  const hr=E.headR,shY=E.shY+sl*18-shr*22,hip=E.hip;
  const Hc=[E.headC[0]+P.roll*hr*.4,E.headC[1]+sl*34-shr*14+P.nod*12];
  const N=[512,shY-(det?40:30)];
  const Sh={'-1':[512-E.shW,shY],'1':[512+E.shW,shY]};
  const pocket=[512,det?1050:1215,det?230:250,det?110:120];
  const R={Sh,Hc,hr,A:E.up+E.fo,pocket};
  // capuz (parte de trás)
  const hp=P.hood;const hc=[N[0]+(Hc[0]-N[0])*hp,N[1]+hr*.25+(Hc[1]-hr*.1-N[1]-hr*.25)*hp];const hrx=hr*(1.05+.22*hp),hry=hr*(.5+.85*hp)*(det?1.15:1);
  parte(elipse(hc[0],hc[1],hrx,hry),[E.moletom[1],'#2a0f05','#c86a40'],14,{noGrad:true});
  // pernas
  for(const s of[-1,1])perna([hip[0]+s*E.hipW*.5,hip[1]],[hip[0]+s*E.hipW*.55-P.bodyX*.6,E.footY-30],s);
  // pescoço
  parte(capsula([Hc[0],Hc[1]+hr*(det?1.1:.8)],[512,shY],hr*(det?.33:.28),hr*(det?.36:.3)),E.pele,16,{noGrad:true});
  // tronco (moletom)
  const tr=new Path2D(),b=1+P.breathe;const L=Sh['-1'],Rr=Sh['1'],hy=E.hemY;
  tr.moveTo(L[0]-10,L[1]+E.armW*.4);tr.quadraticCurveTo(L[0]-8,L[1]-E.armW*.9,L[0]+60,L[1]-E.armW*.75);tr.lineTo(N[0]-hr*.35,N[1]+10);tr.quadraticCurveTo(N[0],N[1]+hr*(det?.45:.35),N[0]+hr*.35,N[1]+10);
  tr.lineTo(Rr[0]-60,Rr[1]-E.armW*.75);tr.quadraticCurveTo(Rr[0]+8,Rr[1]-E.armW*.9,Rr[0]+10,Rr[1]+E.armW*.4);
  tr.quadraticCurveTo(Rr[0]+12*b,(Rr[1]+hy)/2,hip[0]+E.hipW+12,hy);tr.lineTo(hip[0]-E.hipW-12,hy);tr.quadraticCurveTo(L[0]-12*b,(L[1]+hy)/2,L[0]-10,L[1]+E.armW*.4);tr.closePath();
  parte(tr,E.moletom,E.shW*.35,{box:[L[0],L[1],Rr[0]-L[0],hy-L[1]],extra:()=>{
   g.fillStyle=E.moletom[1];g.fillRect(hip[0]-E.hipW-20,hy-(det?42:50),2*E.hipW+40,det?42:50);
   if(det){linha([[512,N[1]+hr*.42],[512,hy-42]],4,'#3a1608');for(let y=N[1]+hr*.5;y<hy-46;y+=12)linha([[506,y],[518,y]],2,'#d9c2a8');
    for(const s of[-1,1]){curva([512+s*E.shW*.9,shY+60],[512+s*E.shW*.55,shY+200],[512+s*E.shW*.75,shY+330],2.5,E.moletom[1]);curva([512+s*E.hipW*.9,hy-140],[512+s*E.hipW*.6,hy-100],[512+s*E.hipW*.85,hy-60],2.5,E.moletom[1])}}
   else{linha([[512-E.hipW-20,hy-50],[512+E.hipW+20,hy-50]],OLw*.5)}}});
  // gola / ombro do capuz caído
  if(hp<.6){const gola=new Path2D();gola.moveTo(N[0]-hr*.55,N[1]+8);gola.quadraticCurveTo(N[0],N[1]+hr*(det?.75:.6),N[0]+hr*.55,N[1]+8);gola.quadraticCurveTo(N[0],N[1]+hr*(det?.45:.35),N[0]-hr*.55,N[1]+8);gola.closePath();g.globalAlpha=1-hp/.6;parte(gola,E.moletom,10,{noGrad:true});g.globalAlpha=1}
  // cordões
  for(const s of[-1,1]){const x0=N[0]+s*hr*(det?.22:.2),y0=N[1]+hr*(det?.4:.32);const sw=Math.sin(t*2+s)*6;linha([[x0,y0],[x0+s*6+sw,y0+(det?150:130)]],det?5:OLw*.55,'#efe6d8');g.fillStyle='#bbb';g.beginPath();g.arc(x0+s*6+sw,y0+(det?156:136),det?6:9,0,7);g.fill()}
  // cabeça
  g.save();g.translate(N[0],N[1]);g.rotate(P.roll);g.translate(-N[0],-N[1]);
  cabeca(Hc,hr,P);
  // capuz (aba da frente deslizando sobre a cabeça)
  const q=clamp((hp-.6)/.4,0,1);
  if(q>0){const aba=new Path2D();aba.ellipse(hc[0],hc[1],hrx,hry,0,0,Math.PI*2);aba.ellipse(Hc[0],Hc[1]+hr*(det?.42:.15),hr*(det?.82:.86),hr*(det?1.12:.98),0,0,Math.PI*2);
   g.save();const lim=Hc[1]-hr*1.5+q*hr*3.4;g.beginPath();g.rect(-500,-500,2500,lim+500);g.clip();
   g.fillStyle=E.moletom[0];g.fill(aba,'evenodd');g.save();g.clip(aba,'evenodd');const pp=new Path2D();pp.rect(-3000,-3000,8000,8000);pp.addPath(aba,new DOMMatrix().translate(LX*22,LY*22));g.fillStyle=E.moletom[1];g.fill(pp,'evenodd');
   g.strokeStyle=E.moletom[1];g.lineWidth=det?6:OLw*.7;g.beginPath();g.ellipse(Hc[0],Hc[1]+hr*(det?.42:.15),hr*(det?.9:.94),hr*(det?1.2:1.06),0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.restore();
   g.lineWidth=OLw;g.strokeStyle=E.OC;g.stroke(aba);g.restore()}
  const mouth=[Hc[0]+P.faceX*hr*.26,Hc[1]+(det?1.0:.58)*hr];
  g.restore();
  // braços (por cima de tudo, menos o bolso)
  const tR=P.t;
  const WR=braco(Sh['1'],alvoT(P.armR,t,1,R),P.modeR,1,tk(t,[[0,.6],[1.6,3],[3.1,3],[3.6,.6]]));
  braco(Sh['-1'],alvoT(P.armL,t,-1,R),P.modeL,-1,.6);
  // bolso canguru
  const pk=new Path2D(),[px,py,pw,ph]=pocket;pk.moveTo(px-pw*.5,py+ph*.5);pk.lineTo(px-pw*.38,py-ph*.5);pk.lineTo(px+pw*.38,py-ph*.5);pk.lineTo(px+pw*.5,py+ph*.5);pk.closePath();
  parte(pk,E.moletom,18,{noGrad:true,noRim:true,lw:det?4:OLw*.6,extra:()=>{for(const s of[-1,1])curva([px+s*pw*.38,py-ph*.5],[px+s*pw*.32,py],[px+s*pw*.5,py+ph*.5],det?4:OLw*.6,E.moletom[1])}});
  vapor(P,mouth[0],mouth[1]);
  gota(P,[WR[0]+40,WR[1]-10]);
 }
 return{canvas:c,desenha};
}
