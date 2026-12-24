
// =====================================================================================
// DESENHOS 2D: telas do celular / tablet (servem para a textura 3D e para os inserts) e o quadro-negro
// =====================================================================================
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
// rostinho do Téo em desenho (meme / quadro pausado): esforço 0..1, azul 0..1 nas pontas do cabelo
function rostoTeo(g,cx,cy,R,esf,azul){g.save();g.fillStyle='#f3efe6';g.strokeStyle='#14141a';g.lineWidth=R*.06;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.stroke();
  g.fillStyle='#24232a';g.beginPath();g.moveTo(cx-R*1.02,cy-R*.15);for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI;const rr_=R*(i%2?1.38:1.08);g.lineTo(cx+Math.cos(a)*rr_,cy+Math.sin(a)*rr_*.95-R*.18);}g.lineTo(cx+R*1.02,cy-R*.15);g.quadraticCurveTo(cx,cy-R*.55,cx-R*1.02,cy-R*.15);g.fill();
  if(azul>0){g.fillStyle=`rgba(71,200,255,${azul})`;for(let i=1;i<8;i+=2){const a=Math.PI+i/8*Math.PI;g.beginPath();g.arc(cx+Math.cos(a)*R*1.3,cy+Math.sin(a)*R*1.25-R*.18,R*.12,0,7);g.fill();}}
  for(const s of [-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(cx+s*R*.36,cy+R*.05,R*.2,R*.24*(1-esf*.45),0,0,7);g.fill();g.stroke();g.fillStyle='#121214';g.beginPath();g.arc(cx+s*R*.33,cy+R*.07,R*.09,0,7);g.fill();
    g.lineWidth=R*.07;g.beginPath();g.moveTo(cx+s*R*.16,cy-R*.22+esf*R*.08);g.lineTo(cx+s*R*.55,cy-R*.3-esf*R*.02);g.stroke();}
  g.lineWidth=R*.07;g.beginPath();if(esf>.5){g.rect(cx-R*.28,cy+R*.45,R*.56,R*.16);g.fillStyle='#fff';g.fill();}else{g.arc(cx,cy+R*.42,R*.2,.2,Math.PI-.2);}g.stroke();
  g.fillStyle='rgba(240,140,130,.5)';for(const s of [-1,1]){g.beginPath();g.arc(cx+s*R*.6,cy+R*.35,R*.13,0,7);g.fill();}g.restore();}
// quadro do vídeo vazado: o Téo de perto erguendo o sedã bege, fim de tarde (a gravação do Caio)
function quadroCarro(g,x,y,w,h,t){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#c79ab0');gr.addColorStop(.55,'#f6b37a');gr.addColorStop(.56,'#8c8a80');gr.addColorStop(1,'#5c5a56');g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.fillStyle='#efc9c0';g.fillRect(x+w*.55,y+h*.18,w*.45,h*.4);g.fillStyle='#f6e7d0';g.fillRect(x+w*.7,y+h*.26,w*.14,h*.16);
  const sobe=h*.06*(1+.05*Math.sin(t*30));g.fillStyle='#d8c39a';g.strokeStyle='#222';g.lineWidth=w*.008;rr(g,x+w*.42,y+h*.47-sobe,w*.5,h*.17,w*.02);g.fill();g.stroke();rr(g,x+w*.5,y+h*.37-sobe,w*.32,h*.12,w*.02);g.fill();g.stroke();
  g.fillStyle='#4c5a66';g.fillRect(x+w*.53,y+h*.39-sobe,w*.12,h*.08);g.fillRect(x+w*.67,y+h*.39-sobe,w*.12,h*.08);
  g.fillStyle='#222';for(const rx of [.5,.84]){g.beginPath();g.arc(x+w*rx,y+h*.66-sobe*.5,h*.055,0,7);g.fill();}
  g.fillStyle='rgba(120,210,255,.35)';g.beginPath();g.ellipse(x+w*.6,y+h*.6,w*.25,h*.2,0,0,7);g.fill();
  rostoTeo(g,x+w*.2,y+h*.55,h*.2,1,.9);g.fillStyle='#1f8c8c';g.fillRect(x+w*.12,y+h*.76,w*.16,h*.24);g.restore();}
const NOTIF=[['Caio','CARA. olha isso','#c8502e'],['Vídeos','Você foi marcado em um vídeo','#d8322e'],['Mensagens','23 conversas novas','#3aa85a'],['Lara?','Número desconhecido','#f2b632'],['Escola','Grupo da turma: 148 msgs','#3a7ad8']];
function cartao(g,x,y,w,i,esc=1){const [a,b,c]=NOTIF[i%NOTIF.length];g.fillStyle='rgba(245,248,252,.94)';rr(g,x,y,w,96*esc,22*esc);g.fill();g.fillStyle=c;rr(g,x+16*esc,y+18*esc,60*esc,60*esc,14*esc);g.fill();
  g.fillStyle='#fff';g.font=`900 ${34*esc}px Inter,sans-serif`;g.textAlign='center';g.fillText(a[0],x+46*esc,y+60*esc);g.textAlign='left';g.fillStyle='#14161c';g.font=`800 ${30*esc}px Inter,sans-serif`;g.fillText(a,x+92*esc,y+42*esc);
  g.font=`500 ${26*esc}px Inter,sans-serif`;g.fillStyle='#3a3f4a';g.fillText(b,x+92*esc,y+76*esc);}
function topo(g,w,hora,claro){g.fillStyle=claro?'#14161c':'#fff';g.font='700 30px Inter,sans-serif';g.textAlign='left';g.fillText(hora,28,46);g.textAlign='right';g.fillText('▮▮▮ 100%',w-28,46);g.textAlign='left';}
// telas do celular (sistema de coordenadas CEL_W × CEL_HH). m = celModo
function desenhaTela(g,w,h,m,t){g.save();const hora=t<B.b4?'6:00':(t<B.b17?'9:0'+Math.min(9,Math.floor((t-B.b4)/12)):'10:42');
  if(m.tela==='bloq'){const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1b2a5a');gr.addColorStop(1,'#0c1226');g.fillStyle=gr;g.fillRect(0,0,w,h);topo(g,w,'',false);
    g.fillStyle='#fff';g.textAlign='center';g.font='200 150px Inter,sans-serif';g.fillText('6:00',w/2,250);g.font='500 30px Inter,sans-serif';g.fillText('terça-feira',w/2,300);
    for(let i=0;i<Math.min(5,m.n);i++)cartao(g,20,340+i*108,w-40,i);}
  else if(m.tela==='video'||m.tela==='pausa'||m.tela==='mont'){g.fillStyle='#0f1116';g.fillRect(0,0,w,h);topo(g,w,hora,false);
    const vh=w*9/16+40,vy=70;
    if(m.tela==='pausa'){const z=1+.25*sm((m.u-1.9)/2.5);g.save();g.beginPath();g.rect(0,vy,w,vh*1.9);g.clip();g.translate(w/2,vy+vh*.95);g.scale(z,z);g.translate(-w/2,-(vy+vh*.95));
      const gy=vy,gh=vh*1.9;const gr=g.createLinearGradient(0,gy,0,gy+gh);gr.addColorStop(0,'#e8b090');gr.addColorStop(1,'#a86a50');g.fillStyle=gr;g.fillRect(0,gy,w,gh);
      g.filter='blur(7px)';g.fillStyle='#efc9c0';g.fillRect(w*.52,gy+gh*.04,w*.5,gh*.42);g.fillStyle='#ffffff';g.fillRect(w*.6,gy+gh*.08,w*.34,gh*.3);
      for(let i=0;i<14;i++){g.fillStyle=['#e86a8a','#f2b632','#9b6fd0'][i%3];g.beginPath();g.arc(w*.63+(i*41)%120,gy+gh*.12+((i*67)%140),11,0,7);g.fill();}g.filter='none';
      rostoTeo(g,w*.42,gy+gh*.58,w*.27,.85,.7);g.fillStyle='#1f8c8c';g.beginPath();g.ellipse(w*.42,gy+gh*1.02,w*.4,gh*.18,0,0,7);g.fill();g.restore();
      g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(w/2,vy+vh*.95,58,0,7);g.fill();g.fillStyle='#fff';g.fillRect(w/2-24,vy+vh*.95-30,16,60);g.fillRect(w/2+8,vy+vh*.95-30,16,60);
      g.fillStyle='#d8322e';g.fillRect(0,vy+vh*1.9,w*.37,8);g.fillStyle='#555';g.fillRect(w*.37,vy+vh*1.9,w*.63,8);
      g.fillStyle='#fff';g.font='800 36px Inter,sans-serif';g.textAlign='left';g.fillText('0:07 / 0:19',24,vy+vh*1.9+60);
      g.font='900 40px Inter,sans-serif';g.fillText('GAROTO LEVANTA',24,vy+vh*1.9+130);g.fillText('CARRO SEM TOCAR?!',24,vy+vh*1.9+178);}
    else if(m.tela==='mont'){const it=Math.min(3,Math.floor(m.u/1.25)),c=m.u-it*1.25,sl=it>0?(1-sm(c/.22))*h*.5:0;if(sl>0){g.save();g.translate(0,sl-h);desenhaItem(g,w,h,it-1,(it-1)*1.25+1.2,true);g.restore();}g.save();g.translate(0,sl);desenhaItem(g,w,h,it,m.u,sl>0);g.restore();if(sl>0){g.fillStyle='#0f1116';g.fillRect(0,0,w,62);topo(g,w,'9:04',false);}}
    else{quadroCarro(g,0,vy,w,vh,t);g.fillStyle='#d8322e';g.fillRect(0,vy+vh,w*.6,8);g.fillStyle='#555';g.fillRect(w*.6,vy+vh,w*.4,8);
      g.fillStyle='#fff';g.textAlign='left';g.font='900 40px Inter,sans-serif';g.fillText('GAROTO LEVANTA',24,vy+vh+70);g.fillText('CARRO SEM TOCAR?!',24,vy+vh+118);
      const v=m.quarenta?'40 mi':(4.0+.1*sm((m.u-.4)/2.2)).toFixed(1).replace('.',',')+' mi';
      g.fillStyle=m.quarenta?'#ffde3a':'#ffffff';g.font='900 88px Inter,sans-serif';g.fillText(v,24,vy+vh+235);g.font='600 34px Inter,sans-serif';g.fillStyle='#c8ccd4';g.fillText('visualizações',24,vy+vh+285);
      g.fillStyle='#3a3f4a';rr(g,24,vy+vh+320,w-48,70,35);g.fill();g.fillStyle='#fff';g.font='700 30px Inter,sans-serif';g.fillText('👍 980 mil      💬 52 mil',48,vy+vh+366);
      const n=m.quarenta?3:Math.min(4,Math.floor(sm((m.u-.5)/2.4)*4.99));for(let i=0;i<n;i++)cartao(g,16,60+i*84,w-32,i+1,.82);}}
  else if(m.tela==='chama'){const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1d3a4a');gr.addColorStop(1,'#0c1820');g.fillStyle=gr;g.fillRect(0,0,w,h);topo(g,w,hora,false);
    const cx=w/2,cy=330;const cx_=m.u>2.9;
    if(!cx_)for(let i=0;i<3;i++){const ph=(m.u-.3-i*.9);if(ph>0&&ph<.9){g.strokeStyle=`rgba(120,220,160,${1-ph/.9})`;g.lineWidth=8;g.beginPath();g.arc(cx,cy,100+ph*120,0,7);g.stroke();}}
    g.fillStyle='#c8502e';g.beginPath();g.arc(cx,cy,100,0,7);g.fill();g.fillStyle='#fff';g.font='900 110px Inter,sans-serif';g.textAlign='center';g.fillText('C',cx,cy+40);
    g.font='900 76px Inter,sans-serif';g.fillText('Caio',cx,cy+200);g.font='600 44px Inter,sans-serif';g.fillStyle=cx_?'#ff8a7a':'#cfe8dc';
    g.fillText(cx_?'Caixa postal':'Chamando'+'.'.repeat(1+Math.floor(m.u*3)%3),cx,cy+270);
    g.fillStyle=cx_?'#555':'#e8433a';g.beginPath();g.arc(cx,h-150,62,0,7);g.fill();g.fillStyle='#fff';g.font='900 50px Inter,sans-serif';g.fillText('✕',cx,h-133);}
  else if(m.tela==='lara'){g.fillStyle='#eef1f5';g.fillRect(0,0,w,h);g.fillStyle='#1f8c8c';g.fillRect(0,0,w,150);topo(g,w,hora,false);
    g.fillStyle='#f2b632';g.beginPath();g.arc(70,105,36,0,7);g.fill();g.fillStyle='#fff';g.font='900 44px Inter,sans-serif';g.textAlign='center';g.fillText('L',70,121);g.textAlign='left';g.font='800 44px Inter,sans-serif';g.fillText('Lara',122,121);
    const a=sm((m.u-.15)/.3);if(m.u<.15){g.fillStyle='#fff';rr(g,24,220,130,70,35);g.fill();g.fillStyle='#9aa3ad';for(let i=0;i<3;i++){g.beginPath();g.arc(60+i*28,255,9+3*Math.sin(t*9+i),0,7);g.fill();}}
    g.globalAlpha=a;g.fillStyle='#ffffff';rr(g,24,210,w-60,330,34);g.fill();g.fillStyle='#14161c';g.font='800 56px Inter,sans-serif';
    ['Era você no','vídeo. E não','foi o vento.'].forEach((s,i)=>g.fillText(s,52,300+i*72));g.fillStyle='#7a8290';g.font='500 28px Inter,sans-serif';g.fillText('10:42',w-150,520);g.globalAlpha=1;}
  g.restore();}
function desenhaItem(g,w,h,it,u,semTopo){const y0=80;g.fillStyle='#0f1116';g.fillRect(0,0,w,h);if(!semTopo)topo(g,w,'9:04',false);
  if(it===0){g.fillStyle='#fff';g.font='900 46px Inter,sans-serif';g.textAlign='center';g.fillText('REAÇÃO: GAROTO',w/2,y0+70);g.fillText('LEVANTA CARRO',w/2,y0+122);
    const cores=['#f2d2b0','#a8714f','#e8c4a6','#d8a880'];for(let i=0;i<4;i++){const x=w*(i%2?.73:.27),y=y0+330+Math.floor(i/2)*290;g.fillStyle='#2a2f3a';rr(g,x-w*.22,y-130,w*.44,260,20);g.fill();
      g.fillStyle=cores[i];g.beginPath();g.arc(x,y,80,0,7);g.fill();g.fillStyle='#fff';for(const s of [-1,1]){g.beginPath();g.arc(x+s*28,y-14,20,0,7);g.fill();}g.fillStyle='#111';for(const s of [-1,1]){g.beginPath();g.arc(x+s*28,y-12,9,0,7);g.fill();}
      g.fillStyle='#3a1010';g.beginPath();g.ellipse(x,y+38,24,30,0,0,7);g.fill();}}
  else if(it===1){g.fillStyle='#fff';g.fillRect(20,y0+40,w-40,h-y0-120);rostoTeo(g,w/2,y0+430,150,1,.8);g.fillStyle='#000';g.font='900 54px Impact,Inter,sans-serif';g.textAlign='center';
    g.fillText('EU TENTANDO',w/2,y0+130);g.fillText('ACORDAR',w/2,y0+190);g.fillText('NA SEGUNDA',w/2,y0+700);}
  else if(it===2){quadroCarro(g,0,y0+40,w,w*.62,u);g.fillStyle='#d8322e';g.fillRect(0,y0+40+w*.62,w,80);g.fillStyle='#fff';g.font='900 52px Inter,sans-serif';g.textAlign='left';g.fillText('URGENTE',24,y0+100+w*.62);
    g.fillStyle='#fff';g.fillRect(0,y0+120+w*.62,w,240);g.fillStyle='#14161c';g.font='900 60px Inter,sans-serif';g.fillText('GAROTO',24,y0+200+w*.62);g.fillText('LEVANTA',24,y0+262+w*.62);g.fillText('CARRO?',24,y0+324+w*.62);
    g.fillStyle='#9aa3ad';g.font='600 30px Inter,sans-serif';g.fillText('TV CIDADE · ao vivo',24,y0+410+w*.62);}
  else{quadroCarro(g,0,y0+120,w,w*.9,u);const a=sm((u-3.85)/.15),s=L(1.8,1,a);g.save();g.globalAlpha=a;g.translate(w/2,y0+120+w*.45);g.rotate(-.22);g.scale(s,s);
    g.strokeStyle='#e8231e';g.lineWidth=14;rr(g,-180,-80,360,160,18);g.stroke();g.fillStyle='#e8231e';g.font='900 100px Inter,sans-serif';g.textAlign='center';g.fillText('É FAKE?',0,36);g.restore();
    g.fillStyle='#fff';g.font='800 40px Inter,sans-serif';g.textAlign='left';g.fillText('Especialistas analisam',24,y0+220+w*.9);g.fillText('o vídeo quadro a quadro',24,y0+270+w*.9);}}
// tablet do Vargas (TAB_W × TAB_HH): 'conta' · 'bloq'
function desenhaTablet(g,w,h,modo){g.save();if(modo==='bloq'){g.fillStyle='#050608';g.fillRect(0,0,w,h);g.restore();return;}
  g.fillStyle='#0d1a14';g.fillRect(0,0,w,h);g.fillStyle='#7fd8a0';g.font='700 34px Inter,sans-serif';g.textAlign='left';g.fillText('TESTE CEGO · SUJEITO 01',36,62);
  g.fillStyle='#ffffff';g.font='900 120px Inter,sans-serif';g.fillText('10/10',36,200);g.fillStyle='#5be07a';g.fillText('✔',380,200);
  g.fillStyle='#d8e8dc';g.font='600 40px Inter,sans-serif';g.fillText('acaso: (1/3)¹⁰ = 1 em 59.049',36,280);g.fillText('alcance: ~3 m · carga: 1 t',36,336);
  g.fillStyle='#ffffff';g.font='900 54px Inter,sans-serif';g.fillText('PROJETO',36,h-30);g.save();g.filter='blur(9px)';g.fillStyle='#e8f0ea';g.fillText('QUINTA FORÇA',290,h-30);g.restore();
  g.fillStyle='#0d1a14';g.fillRect(0,h-22,w,22);g.restore();}
// ---------- quadro-negro (canvas da tela inteira; tudo recortado dentro da área verde) ----------
const QD={x0:.07,y0:.08,x1:.93,y1:.92};
function giz(gz,pts,u,lw=6){if(u<=0)return;let tot=0;for(let i=1;i<pts.length;i++)tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);let fal=tot*cl(u);
  gz.lineWidth=lw*PX;gz.lineCap=gz.lineJoin='round';gz.beginPath();gz.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length&&fal>0;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i];const d=Math.hypot(bx-ax,by-ay);const f=Math.min(1,fal/d);gz.lineTo(ax+(bx-ax)*f,ay+(by-ay)*f);fal-=d;}gz.stroke();}
const circ=(cx,cy,r,a0=0,a1=Math.PI*2,n=40)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];});
function texto(gz,s,x,y,px,u,al='center',mx=0){if(u<=0)return;gz.font=`900 ${Math.round(px*PX)}px "Inter Display",Inter,sans-serif`;gz.textAlign=al;gz.textBaseline='middle';let w=gz.measureText(s).width;if(mx&&w>mx){px*=mx/w;gz.font=`900 ${Math.round(px*PX)}px "Inter Display",Inter,sans-serif`;w=gz.measureText(s).width;}
  const x0=al==='center'?x-w/2:x;gz.save();gz.beginPath();gz.rect(x0-4,y-px*PX,(w+8)*cl(u),px*2*PX);gz.clip();gz.fillText(s,x,y);gz.restore();}
// bonequinho do Téo (cabelo espetado) em (cx, pé em fy), altura hh
function boneco(gz,cx,fy,hh,u,brilho=0){const r=hh*.13,hy=fy-hh+r;giz(gz,circ(cx,hy,r),u*4);
  giz(gz,[[cx-r*.9,hy-r*.5],[cx-r*.6,hy-r*1.5],[cx-r*.2,hy-r*.95],[cx+r*.15,hy-r*1.6],[cx+r*.45,hy-r*.95],[cx+r*.9,hy-r*1.4],[cx+r*.95,hy-r*.5]],u*4-1);
  giz(gz,[[cx,hy+r],[cx,fy-hh*.38]],u*4-1.6);giz(gz,[[cx-hh*.18,fy],[cx,fy-hh*.38],[cx+hh*.18,fy]],u*4-2.2);giz(gz,[[cx-hh*.2,fy-hh*.52],[cx,fy-hh*.62],[cx+hh*.24,fy-hh*.62]],u*4-2.8);
  if(brilho>0){gz.save();gz.globalAlpha=brilho;gz.strokeStyle='rgba(120,210,255,.95)';giz(gz,circ(cx,hy,r*1.35),1,5);gz.restore();}
  return {hx:cx,hy,r,mao:[cx+hh*.24,fy-hh*.62]};}
function caixaForca(gz,i,x,y,w,h,u,esc=1){const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];giz(gz,pts,u*2.4);const ic=u*2.4-1,lb=u*2.4-1.6;const cx=x+w/2,cy=y+h*.38,R=Math.min(w,h)*.2;
  if(i===0){giz(gz,circ(cx,cy+R*.2,R*.8),ic);giz(gz,[[cx,cy-R*.6],[cx+R*.2,cy-R*1.1]],ic);giz(gz,[[cx+R*1.4,cy-R*.4],[cx+R*1.4,cy+R*.8],[cx+R*1.2,cy+R*.5],[cx+R*1.4,cy+R*.8],[cx+R*1.6,cy+R*.5]],ic);}
  if(i===1){giz(gz,[[cx-R*1.1,cy-R*.8],[cx-R*1.1,cy+R*.3],...circ(cx-R*.5,cy+R*.3,R*.6,Math.PI,0,14),[cx+R*.1,cy-R*.8]],ic);giz(gz,[[cx+R*1.2,cy-R],[cx+R*.6,cy+R*.1],[cx+R*1.2,cy],[cx+R*.7,cy+R*1.1]],ic);}
  if(i>=2){giz(gz,circ(cx,cy,R*.3),ic);giz(gz,circ(cx,cy,R*1.1).map(([a,b])=>[cx+(a-cx),cy+(b-cy)*.38]),ic);giz(gz,circ(cx,cy,R*1.1).map(([a,b])=>[cx+(a-cx)*.38,cy+(b-cy)]),ic);
    if(i===2){giz(gz,[[cx-R*.75,cy],[cx-R*.38,cy]],ic-.3);giz(gz,[[cx+R*.75,cy],[cx+R*.38,cy]],ic-.3);}else{giz(gz,[[cx+R*.35,cy-R*.2],[cx+R*1.0,cy-R*.75]],ic-.3);giz(gz,circ(cx+R*1.1,cy-R*.85,R*.12),ic-.3);}}
  const L1=[['GRAVIDADE',''],['ELETRO-','MAGNETISMO'],['FORÇA','FORTE'],['FORÇA','FRACA']][i];const mx=w*.86;const px=Math.min(38*esc,h*.11/PX);
  if(L1[1]){texto(gz,L1[0],cx,y+h*.7,px,lb,'center',mx);texto(gz,L1[1],cx,y+h*.7+px*1.1*PX,px,lb-.3,'center',mx);}else texto(gz,L1[0],cx,y+h*.78,px,lb,'center',mx);}
function desenhaQuadro(gz,k,b){const X=f=>f*W,Y=f=>f*H;let sx=0,sy=0;if(k==='b12'&&b>DB('b12')-1.6){const a=sm((b-(DB('b12')-1.6))/1.2);sx=Math.sin(b*67)*2.5*a*PX;sy=Math.sin(b*83)*2*a*PX;}
  gz.save();gz.translate(sx,sy);gz.fillStyle='#7a5432';gz.fillRect(X(QD.x0-.018),Y(QD.y0-.03),X(QD.x1-QD.x0+.036),Y(QD.y1-QD.y0+.06));
  const gr=gz.createRadialGradient(X(.5),Y(.5),0,X(.5),Y(.5),X(.55));gr.addColorStop(0,'#2f5a46');gr.addColorStop(1,'#1f3d30');gz.fillStyle=gr;gz.fillRect(X(QD.x0),Y(QD.y0),X(QD.x1-QD.x0),Y(QD.y1-QD.y0));
  gz.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<9;i++){gz.beginPath();gz.ellipse(X(.15+i*.09),Y(.3+(i%3)*.2),X(.07),Y(.05),.3,0,7);gz.fill();}
  gz.fillStyle='#8a6a4a';gz.fillRect(X(QD.x0+.05),Y(QD.y1+.005),X(.18),Y(.015));gz.fillStyle='#f4f2ea';gz.fillRect(X(QD.x0+.08),Y(QD.y1-.004),X(.03),Y(.01));
  gz.beginPath();gz.rect(X(QD.x0),Y(QD.y0),X(QD.x1-QD.x0),Y(QD.y1-QD.y0));gz.clip();
  gz.strokeStyle='rgba(246,246,236,.93)';gz.fillStyle='rgba(246,246,236,.95)';
  if(k==='b10'){const t1=(b-.4)/2.0;boneco(gz,X(.27),Y(.78),Y(.42),t1);giz(gz,circ(X(.68),Y(.47),Y(.2)),(b-3.0)/1.3);
      giz(gz,[[X(.64),Y(.36)],[X(.6),Y(.42)],[X(.66),Y(.48)],[X(.62),Y(.55)]],(b-4.2)/.5);giz(gz,[[X(.72),Y(.32)],[X(.75),Y(.4)],[X(.71),Y(.47)]],(b-4.5)/.4);giz(gz,[[X(.68)-Y(.32),Y(.47)],[X(.68)+Y(.32),Y(.47)]].concat([]),(b-4.8)/.4);
      texto(gz,'MINHA VIDA',X(.27),Y(.86),44,(b-3.9)/.6);giz(gz,[[X(.37),Y(.5)],[X(.53),Y(.5)],[X(.51),Y(.47)],[X(.53),Y(.5)],[X(.51),Y(.53)]],(b-5.2)/.5);texto(gz,'A CIÊNCIA INTEIRA',X(.68),Y(.8),44,(b-5.8)/.8);}
  if(k==='b11'||k==='b12'){const enc=k==='b12'?sm(b/.8):0;const bw=.17,gap=.03;
    if(k==='b11'){texto(gz,'AS 4 FORÇAS DA FÍSICA',X(.5),Y(.2),58,(b-.6)/1.2);giz(gz,[[X(.32),Y(.255)],[X(.68),Y(.255)]],(b-1.7)/.5);}
    const t0=[4.9,6.3,7.5,8.5];for(let i=0;i<4;i++){const u=k==='b12'?2:(b-t0[i])/1.0;if(u<=0)continue;const es=L(1,.6,enc);const w=X(bw)*es,h=Y(.32)*es;const x=L(X(.105+i*(bw+gap)),X(.27+i*(bw*.6+.02)),enc),y=L(Y(.33),Y(.11),enc);caixaForca(gz,i,x,y,w,h,u,es);}
    if(k==='b11'){giz(gz,[[X(.505),Y(.69)],[X(.505),Y(.72)],[X(.865),Y(.72)],[X(.865),Y(.69)]],(b-8.6)/.5);texto(gz,'DENTRO DO ÁTOMO',X(.685),Y(.79),42,(b-8.9)/.7);}
    if(k==='b12'){const voa=sm((b-9.9)/1.0);const bn=boneco(gz,X(.2),Y(.85),Y(.36),(b-.8)/1.2,sm((b-10.9)/.4));
      const cx=X(.62),cy=Y(.74),cw=X(.2),chh=Y(.09),lev=(b>3.8?Y(.03)*sm((b-3.8)/.5):0);
      giz(gz,[[cx,cy-lev],[cx+cw,cy-lev],[cx+cw,cy+chh*.6-lev],[cx,cy+chh*.6-lev],[cx,cy-lev]],(b-2.0)/.5);giz(gz,[[cx+cw*.2,cy-lev],[cx+cw*.3,cy-chh*.6-lev],[cx+cw*.7,cy-chh*.6-lev],[cx+cw*.8,cy-lev]],(b-2.4)/.4);
      giz(gz,circ(cx+cw*.22,cy+chh*.7-lev,chh*.32),(b-2.7)/.3);giz(gz,circ(cx+cw*.78,cy+chh*.7-lev,chh*.32),(b-2.9)/.3);
      giz(gz,[bn.mao,[cx-X(.02),cy+chh*.2]],(b-3.0)/.6);for(let j=0;j<3;j++)giz(gz,circ(bn.mao[0]+X(.06+j*.07),bn.mao[1]+Y(.02),Y(.03+j*.01),-.9,.9,8),(b-3.3-j*.15)/.3);
      gz.save();gz.globalAlpha=1-sm((b-6.8)/.4);texto(gz,'?',X(.46),Y(.55),190,(b-4.2)/.5);for(let i=0;i<4;i++)giz(gz,[[X(.355+i*.122),Y(.32)],[X(.44+i*.012),Y(.43)]],(b-5.0-i*.12)/.4,4);gz.restore();
      if(b>7.0){const bx=L(X(.84),bn.hx,voa),by=L(Y(.206),bn.hy,voa),es=1-voa*.95;const bw2=X(.1)*es,bh=Y(.192)*es;gz.save();gz.globalAlpha=1-sm((voa-.85)/.15);gz.setLineDash([14*PX*es,10*PX*es]);
        giz(gz,[[bx-bw2/2,by-bh/2],[bx+bw2/2,by-bh/2],[bx+bw2/2,by+bh/2],[bx-bw2/2,by+bh/2],[bx-bw2/2,by-bh/2]],(b-7.0)/.6);gz.setLineDash([]);texto(gz,'5ª?',bx,by,60*es,(b-7.6)/.6,'center',bw2*.8);gz.restore();}}}
  gz.restore();}
// ---------- inserts (celular / tablet) ----------
const cvU=$('EFEITO_ui');cvU.width=W;cvU.height=H;const ui=cvU.getContext('2d');
const telaIns=document.createElement('canvas');telaIns.width=CEL_W;telaIns.height=CEL_HH;const tg=telaIns.getContext('2d');
const tabIns=document.createElement('canvas');tabIns.width=TAB_W;tabIns.height=TAB_HH;const tbg=tabIns.getContext('2d');
function fundoInsert(){const gr=ui.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.6);gr.addColorStop(0,'rgba(24,34,58,.9)');gr.addColorStop(1,'rgba(6,8,14,.97)');ui.fillStyle=gr;ui.fillRect(0,0,W,H);}
function celularInsert(cx,cy,hh,m,t,polegar){const sw=hh*.462,bz=hh*.022;ui.save();ui.fillStyle='#23324f';rr(ui,cx-sw/2-bz,cy-hh/2-bz*2,sw+bz*2,hh+bz*4,bz*3);ui.fill();ui.strokeStyle='#0a0c12';ui.lineWidth=3*PX;ui.stroke();
  tg.clearRect(0,0,CEL_W,CEL_HH);desenhaTela(tg,CEL_W,CEL_HH,m,t);ui.save();rr(ui,cx-sw/2,cy-hh/2,sw,hh,bz*1.6);ui.clip();ui.drawImage(telaIns,cx-sw/2,cy-hh/2,sw,hh);ui.restore();
  // mão do Téo segurando (dedos na borda esquerda, polegar à direita)
  ui.fillStyle='#f3efe6';ui.strokeStyle='#14141a';ui.lineWidth=3*PX;for(let i=0;i<3;i++){rr(ui,cx-sw/2-bz*3.2,cy+hh*(.08+i*.11),bz*3.4,hh*.085,bz*1.6);ui.fill();ui.stroke();}
  const py=polegar===null?cy+hh*.36:polegar;ui.beginPath();ui.ellipse(cx+sw/2+bz*.2,py,bz*1.9,hh*.075,-.25,0,7);ui.fill();ui.stroke();ui.restore();}
function tabletInsert(modo,ap){const th=H*.74,tw=th*TAB_W/TAB_HH,cx=W/2,cy=H/2,bz=th*.04;ui.save();ui.fillStyle='#1a1c20';rr(ui,cx-tw/2-bz,cy-th/2-bz,tw+bz*2,th+bz*2,bz);ui.fill();
  tbg.clearRect(0,0,TAB_W,TAB_HH);desenhaTablet(tbg,TAB_W,TAB_HH,modo);ui.save();rr(ui,cx-tw/2,cy-th/2,tw,th,bz*.4);ui.clip();ui.drawImage(tabIns,cx-tw/2,cy-th/2,tw,th);
  if(modo==='bloq'){ui.fillStyle='rgba(255,255,255,.5)';ui.font=`900 ${Math.round(70*PX)}px Inter,sans-serif`;ui.textAlign='center';ui.fillText('🔒',cx,cy+25*PX);}ui.restore();
  // polegar do Vargas no botão lateral
  ui.fillStyle='#c99470';ui.strokeStyle='#14141a';ui.lineWidth=3*PX;ui.beginPath();ui.ellipse(cx+tw/2+bz*.9,cy-th*.2+L(0,th*.04,ap),bz*.9,th*.09,0,0,7);ui.fill();ui.stroke();ui.restore();}
function desenhaUI(k,b,t){ui.clearRect(0,0,W,H);
  const quadro=k==='b10'||k==='b11'||k==='b12'||(k==='b9'&&b>=.5);if(quadro){desenhaQuadro(ui,k==='b9'?'b9':k,b);return;}
  const m=celModo(t);let ins=false;
  if(k==='b3'&&b<3.0)ins=true;if(k==='b4'&&b>1.4&&b<2.8)ins=true;if(k==='b6'&&b>1.9&&b<5.0)ins=true;if(k==='b7'&&b<3.6)ins=true;if(k==='b22'&&b>2.4&&b<4.2)ins=true;
  if(ins&&m){fundoInsert();celularInsert(W/2,H/2,H*.9,m,t,null);return;}
  if(k==='b5'&&m){const it=Math.floor(b/1.25),c=b-it*1.25;const py=c>.95&&it<3?H*L(.86,.3,sm((c-.95)/.3)):null;celularInsert(W*.69,H*.5,H*.88,m,t,py);return;}
  if(k==='b25'&&b<1.9){fundoInsert();tabletInsert(b<1.55?'conta':'bloq',sm((b-1.35)/.2));}}
// =====================================================================================
// PREPARA (posiciona tudo para o tempo tw)
// =====================================================================================
const CAM_DBG=(new URLSearchParams(location.search).get('cam')||'').split(',').filter(x=>x!=='').map(Number);
function cortinaAbre(t){const [k,b]=batida(t);if(k==='b8')return .9*sm((b-.35)/.5)*(1-sm((b-3.7)/.35));if(k==='b13')return .22*sm((b-1.6)/.4);if(k==='b14')return .22*(1-sm((b-5.9)/.4));return 0;}
function segura(P,mao,holder,pose,ofs,hh,esc){ajustaMao(mao,pose.q);colocaNaMao(mao,holder,pose.u,pose.n,ofs);holder.scale.setScalar(esc);fechaDedos(mao,holder,hh);}
function prepara(tw){const [k,b]=batida(tw);
  const moletom=tw>=B.b13;PK=moletom?PKm:PKp;teo=PK.grupo;cabK=moletom?cabKm:cabKp;PKp.grupo.visible=!moletom;PKm.grupo.visible=moletom;
  const pt=posTeo(tw);teo.position.copy(pt.p);if(pt.q)teo.quaternion.copy(pt.q);else teo.rotation.set(0,pt.ry,0);
  const pv=posVargas(tw);vargas.position.copy(pv.p);vargas.rotation.set(0,pv.ry,0);vargas.visible=pv.vis;
  const lab_=tw>=B.b17;helena.visible=lab_;helena.position.copy(HEL_LAB);helena.rotation.set(0,RY(HEL_LAB,TEO_LAB)+.25,0);pranH.visible=lab_;
  const rua=tw>=B.b8&&tw<B.b17;figs.forEach(f=>{f.P.grupo.visible=rua;f.ch.visible=rua;if(rua){const p=figPos(f.i,tw);f.P.grupo.position.copy(p);f.P.grupo.rotation.set(0,RY(p,V(p.x*.6-.4,0,0))+Math.sin(f.i*1.7)*.15,0);}});
  PCam.grupo.visible=camTV.visible=rua;PCam.grupo.position.set(7.7,.005,3.55);PCam.grupo.rotation.set(0,RY(V(7.7,0,3.55),V(-1,0,.5)),0);
  carrosEstado(tw);estadoPorta(tw);estadoLuz(tw,k,b);
  cortQ.forEach(m=>{const a=m.userData.s>0?cortinaAbre(tw):0;m.position.x=1.2+m.userData.s*(.3+.45*a);m.scale.x=1-.6*a;});
  const cs=caixasEstado(tw);caixas.forEach((c,i)=>{const [s,tr_]=cs[i];c.position.set(c.userData.x+(tr_?Math.sin(tw*61+i)*tr_:0),MESA_Y+s,tr_?Math.sin(tw*47+i)*tr_*.6:0);c.rotation.z=tr_?Math.sin(tw*53)*tr_*2:0;c.userData.sombra.material.opacity=s>.005?.28*(1-s*2):0;});
  const [n,ok,bip]=contagem(tw);desenhaMonitor(n,ok,bip);desenhaPrancheta(tw>=B.b19?(ok?n:n-1):0);
  const m=celModo(tw);
  for(let pass=0;pass<2;pass++){
    ET=estadoTeo(tw);EV=estadoVargas(tw);if(lab_)EH=estadoHelena(tw);
    if(pass===1){if(m&&m.mao){ET.armR=[[0,celPoseTeo(m).punho]];ET.modeR='grip';}
      if(lab_){EH.armL=[[0,pranPose().punho]];EH.modeL='grip';}
      if(k==='b24'||k==='b25'){EV.armL=[[0,tabPose(tw).punho]];EV.modeL='grip';}}
    PK.anima(tw);if(vargas.visible)PV.anima(tw);if(lab_)PH.anima(tw);
    if(rua){figs.forEach(f=>{f.E=figEstado(f,tw);if(pass===1){f.E.armR=[[0,figCel(f).punho]];f.E.modeR='grip';}f.P.anima(tw);});
      ECam=POSE0();ECam.olhar=V(-1.4,1.6,0);const hc=mirar(PCam.grupo,ECam.olhar,.4);ECam.faceX=hc.fx;ECam.faceY=hc.fy;PCam.grupo.updateMatrixWorld(true);
      camTV.position.copy(PCam.grupo.localToWorld(V(.2,1.52,.12)));camTV.rotation.set(0,PCam.grupo.rotation.y,0);ECam.armR=[[0,camTV.localToWorld(V(-.02,-.12,.12))]];ECam.armL=[[0,camTV.localToWorld(V(0,-.06,.3))]];ECam.modeR=ECam.modeL='grip';PCam.anima(tw);}}
  // celular do Téo
  celH.visible=!!m;luzCel.intensity=0;
  if(m){if(m.mesa){if(celH.parent!==cena)cena.add(celH);celH.scale.setScalar(1);celH.rotation.set(-Math.PI/2,0,.4);celH.position.copy(CEL_MESA);
      if(m.vib){const ph=(tw*9)%1;const on=Math.floor(tw*1.6)%2===0;if(on){celH.position.x+=Math.sin(tw*120)*.004;celH.position.z+=Math.sin(tw*97)*.003;celH.position.y+=Math.abs(Math.sin(tw*60))*.006;celH.rotation.z=.4+Math.sin(tw*80)*.05;}}}
    else{const pose=celPoseTeo(m);segura(PK,PK.maos.dir,celH,pose,CEL_OFS,CEL_H,1/ESC);}
    desenhaTela(cel.userData.T.g,CEL_W,CEL_HH,m,tw);cel.userData.T.t.needsUpdate=true;
    if(tw<B.b4){cel.updateWorldMatrix(true,false);luzCel.position.copy(cel.localToWorld(V(0,0,-.12)));luzCel.intensity=m.mesa?(m.vib?1.6:.9):2.2;}}
  // prancheta, tablet, celulares da multidão
  if(lab_){segura(PH,PH.maos.esq,pranH,pranPose(),V(0,-.07,.022),PRAN_H,1/ESC_H);}
  tabH.visible=k==='b24'||k==='b25';if(tabH.visible){segura(PV,PV.maos.esq,tabH,tabPose(tw),V(0,-.055,.02),TAB_HALF,1/ESC_V);desenhaTablet(TABT.g,TAB_W,TAB_HH,(k==='b25'&&b>1.55)?'bloq':'conta');TABT.t.needsUpdate=true;}
  if(rua)figs.forEach(f=>segura(f.P,f.P.maos.dir,f.ch,figCel(f),V(0,-.02,.0291),f.f.rep?[.02,.1,.02]:CEL_H,1/f.P.grupo.scale.x));
  if(rua&&k==='b8'&&b>2.65&&b<3.9)maoForma(figs[1].P.maos.esq,'aponta');
  // óculos e quepe do Vargas
  if((k==='b15'&&b>=1.4)||k==='b16')naMao(PV.vargas.oculos,PV.maos.dir,V(0,-.075,.05),0,Math.PI,0);else volta(PV.vargas.oculos,OC0);
  volta(PV.vargas.quepe,QP0);
  // óculos da Helena
  const semOc=(k==='b21'&&b>=1.8)||tw>=B.b22;oculosH.forEach(o=>o.visible=!semOc);oculosMao.visible=semOc&&lab_;if(oculosMao.visible){if(oculosMao.parent!==PH.maos.dir)PH.maos.dir.add(oculosMao);oculosMao.position.set(0,-.07,.05);oculosMao.rotation.set(.3,0,0);oculosMao.scale.setScalar(1);}
  poderCabelo(moletom?(ET.poder||0):0);
  corTeo(k==='b5'?sm(b/5)*.8:(k==='b6'?.8*(1-sm((b-5)/3)):0),(k==='b22'?sm((b-4.2)/.6):(k==='b23'?1-.4*sm((b-6)/3):0)));}
// =====================================================================================
// CÂMERAS POR BATIDA
// =====================================================================================
const add=(a,b_)=>a.clone().add(b_);
function camDe(t){const [k,b]=batida(t);let cp,ca,fov=40,esc=0,flash=0;const fT=()=>faceT(),fV=()=>faceV(),fH=()=>faceH();
  switch(k){
  case 'b1':cp=V(1.3,Y1+1.75,-.45);ca=V(-1.6,Y1+.8,-2.8);fov=50;esc=1-sm(b/.5);break;
  case 'b2':if(b<1.6){cp=V(-1.72,Y1+.9,-1.5);ca=CEL_MESA;fov=32;}else{cp=V(-1.45,Y1+1.1,-1.45);ca=V(-1.95,Y1+.82,-2.55);fov=42;}break;
  case 'b3':{const u=sm((b-3.0)/4.6);cp=V(L(.25,.05,u),Y1+1.35,L(-1.5,-1.75,u));ca=V(-1.55,Y1+1.0,-2.9);fov=40;break;}
  case 'b4':if(b<1.4){cp=V(-.6,Y1+2.0,-2.85);ca=relogio.getWorldPosition(V());fov=34;}else{const f=fT();cp=V(.3,Y1+1.72,-.4);ca=add(f,V(0,-.18,0));fov=36;}break;
  case 'b5':{const f=fT();cp=add(f,V(.1,.02,.95));ca=add(f,V(.24,-.02,0));fov=36;break;}
  case 'b6':if(b<1.9){cp=V(.62,Y1+1.75,-.35);ca=V(.1,Y1+1.45,-1.5);fov=38;}else{const f=fT();cp=add(f,V(.15,0,.78));ca=f;fov=32;}break;
  case 'b7':cp=V(-.45,Y1+1.62,-.4);ca=V(.1,Y1+1.3,-1.6);fov=38;break;
  case 'b8':if(b<1.0){cp=V(.72,Y1+1.85,-2.3);ca=V(1.25,Y1+1.45,0);fov=46;}else if(b<2.9){cp=V(1.2,Y1+1.62,.35);ca=V(.6,.7,4.3);fov=50;}
    else if(b<4.4){cp=V(2.1,1.5,6.2);ca=V(1.2,Y1+1.45,0);fov=30;}else{cp=V(1.75,Y1+1.6,-1.6);ca=V(2.15,Y1+1.4,-.34);fov=40;}break;
  case 'b9':cp=V(1.75,Y1+1.6,-1.6);ca=V(2.15,Y1+1.4,-.34);fov=40;esc=b<.5?sm(b/.5):1-sm((b-.5)/.5);break;
  case 'b10':case 'b11':case 'b12':cp=V(0,1.6,8);ca=V(0,1.6,0);break;
  case 'b13':cp=V(-.5,Y1+1.65,-1.25);ca=V(.85,Y1+1.35,-.5);fov=42;break;
  case 'b14':if(b<2.3){cp=V(4.2,3.4,12.2);ca=V(-.9,.7,4.6);fov=44;}else if(b<3.3){cp=V(-.15,.38,2.9);ca=V(-.78,.35,4.2);fov=42;}
    else if(b<5.8){const f=fV(),d=JANELA.clone().sub(f);d.y=0;d.normalize();cp=f.clone().addScaledVector(d,1.5).add(V(0,.05,0));ca=add(f,V(0,-.08,0));fov=36;}
    else{cp=V(-.25,Y1+1.62,-1.45);ca=V(1.0,Y1+1.5,-.7);fov=40;}break;
  case 'b15':if(b<1.6){cp=V(-1.18,1.78,-1.5);ca=add(fV(),V(0,-.12,0));fov=42;}else if(b<4.4||b>=6.0){const f=fV(),d=fT().sub(f);d.y=0;d.normalize();cp=f.clone().addScaledVector(d,1.25).add(V(.12,-.08,0));ca=add(f,V(0,-.1,0));fov=30;}
    else{const f=fT(),d=fV().sub(f).normalize();cp=f.clone().addScaledVector(d,.8).add(V(-.1,0,0));ca=f;fov=34;}break;
  case 'b16':{vargas.updateMatrixWorld(true);cp=vargas.localToWorld(V(-.36,1.4,-.62));ca=fT();fov=36;flash=sm((b-(DB('b16')-.3))/.3);break;}
  case 'b17':flash=b<.25?1:1-sm((b-.25)/.45);if(b<4.2){cp=LABP(2.6,2.0,3.6);ca=LABP(-.2,1.2,-.6);fov=48;}else if(b<9.4){cp=LABP(-.35,1.9,2.4);ca=fH();fov=30;}else{cp=LABP(.15,1.5,1.8);ca=LABP(.85,1.25,-.05);fov=44;}break;
  case 'b18':if(b<4.0){const f=fT();cp=add(f,V(.3,-.05,-.85));ca=f;fov=32;}else{cp=LABP(-.5,2.05,2.6);ca=LABP(.35,1.15,0);fov=40;}break;
  case 'b19':if(b<4.5){cp=LABP(-2.0,1.6,1.55);ca=LABP(-.1,1.35,.7);fov=44;}else if(b<5.6){cp=LABP(0,1.6,2.3);ca=LABP(1.35,1.4,.35);fov=38;}else{cp=LABP(-.9,1.75,-1.2);ca=fV();fov=36;}break;
  case 'b20':cp=LABP(-.8,1.75,3.0);ca=LABP(.45,1.2,0);fov=46;break;
  case 'b21':if(b<1.4){cp=LABP(-.8,1.75,3.0);ca=LABP(.45,1.2,0);fov=46;}else{const f=fH(),d=fT().sub(f).normalize();const dh=fT().sub(f);dh.y=0;dh.normalize();const sd=V(-dh.z,0,dh.x);cp=f.clone().addScaledVector(dh,.6).addScaledVector(sd,-.3).add(V(0,.03,0));cp.addScaledVector(cp.clone().sub(f).normalize(),.45);ca=add(f,V(0,-.06,0));fov=40;}break;
  case 'b22':if(b<4.2){cp=LABP(-1.2,1.7,3.3);ca=LABP(.5,1.45,1.1);fov=40;}else{const f=fT();cp=add(f,V(-.25,-.02,-.8));ca=f;fov=32;}break;
  case 'b23':{const f=fT(),u=sm(b/DB('b23'));cp=add(f,V(L(-.3,-.18,u),-.03,L(-.9,-.66,u)));ca=f;fov=32;break;}
  case 'b24':{const u=sm(b/6);const f=fV(),d=fT().sub(f);d.y=0;d.normalize();cp=f.clone().addScaledVector(d,L(1.5,1.1,u)).add(V(.1,.02,0));ca=add(f,V(0,-.1*u,0));fov=34;break;}
  case 'b25':{const f=fV();cp=add(f,V(.2,0,.75));ca=f;fov=32;esc=sm((b-3.0)/.4);break;}
  default:cp=V(0,1.6,8);ca=V(0,1.6,0);esc=1;}
  if(t>=FIM)esc=1;
  return {cp,ca,fov,esc,flash,k,b};}
// =====================================================================================
window.renderAt=t=>{
  let c=camDe(t);
  camK.position.copy(c.cp);camK.lookAt(c.ca);
  prepara(t);c=camDe(t);
  if(c.cp.distanceTo(camK.position)>.05){camK.position.copy(c.cp);camK.lookAt(c.ca);prepara(t);c=camDe(t);} // corte/primeiro quadro: refaz com a câmera certa (pupilas)
  if(CAM_DBG.length){c.cp=V(CAM_DBG[0],CAM_DBG[1],CAM_DBG[2]);c.ca=V(CAM_DBG[3],CAM_DBG[4],CAM_DBG[5]);c.fov=CAM_DBG[6]||38;}
  if(c.k==='b8'||c.k==='b14'||c.k==='b15'||c.k==='b16')figs.forEach(f=>{if(!f.P.grupo.visible)return;const p=f.P.grupo.position;const pv_=vargas.position;if(Math.hypot(p.x-c.cp.x,p.z-c.cp.z)<1.6||((c.k==='b15'||c.k==='b16')&&Math.hypot(p.x-pv_.x,p.z-pv_.z)<2.2)){f.P.grupo.visible=false;f.ch.visible=false;}}); // figurante colado na lente sai do quadro
  c.cp.add(tr(t,.004));camK.position.copy(c.cp);camK.up.set(0,1,0);camK.lookAt(c.ca);camK.fov=c.fov;camK.updateProjectionMatrix();camK.updateMatrixWorld(true);
  const {k,b}=c;
  {const e=$('TEXTO_dia');e.style.opacity=k==='b1'?(sm((b-.2)/.3)*(1-sm((b-1.9)/.35))).toFixed(3):0;}
  desenhaUI(k,b,t);
  r.render(cena,camK);
  $('EFEITO_escuro').style.opacity=c.esc;$('EFEITO_flash').style.opacity=c.flash;
};
if(window.DBG)window.DBG();
window.pronto=true;
</script></body></html>
