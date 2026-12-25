// =====================================================================================
// MUNDO: a mesma ponte do gancho (cena01-gancho.html). Ponte no eixo z, rio no eixo x, margens em z=±80 (a pista segue até z=240 para o comboio vir de longe).
// Trecho que cai: z −6…6, dobradiça em z=6 (lado do Téo). Ônibus e comboio andam no sentido −z.
// =====================================================================================
const cena=new THREE.Scene();cena.background=new THREE.Color('#141a2a');cena.fog=new THREE.Fog('#151b2b',24,150);
const camK=new THREE.PerspectiveCamera(35,W/H,.05,420);cena.add(camK);
cena.add(new THREE.HemisphereLight('#8094cc','#0a0f1a',1.0));
const lua=new THREE.DirectionalLight('#b9c8ff',1.6);lua.position.set(-8,16,6);lua.castShadow=true;lua.shadow.mapSize.set(2048,2048);
Object.assign(lua.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:70});lua.shadow.bias=-.0005;lua.shadow.normalBias=.03;cena.add(lua);cena.add(lua.target);
const azul=new THREE.PointLight('#3f7dff',0,18,1.4);cena.add(azul);
const cubeRT=new THREE.WebGLCubeRenderTarget(256);const cubo=new THREE.CubeCamera(.1,320,cubeRT);cena.add(cubo);
const caboM=toon('#c9d2e4');
// cabos fixos: uma malha só (poucas chamadas de desenho); cabos do trecho: um por um (eles arrebentam)
const cabosFixos=[];function geoCabo(a,b){const d=b.clone().sub(a),Lc=d.length();const g=new THREE.CylinderGeometry(.03,.03,Lc,6);
  const m=new THREE.Matrix4().compose(a.clone().addScaledVector(d,.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),V(1,1,1));g.applyMatrix4(m);return g;}
const pistaM=new THREE.MeshStandardMaterial({color:'#3a4258',metalness:.25,roughness:.25,envMap:cubeRT.texture,envMapIntensity:1.1});
const LARG=8.4,Z0=-6,Z1=6; // nota do cliente (58.6): ponte mais larga que no gancho (6,4) para carro e viaturas caberem na pista, sem subir na calçada
const faixaM=toon('#e8c232');
function deck(z0,z1,pai,dz=0){const g=new THREE.Group();pai.add(g);const Lp=z1-z0,c=(z0+z1)/2-dz;
  caixa(LARG,.4,Lp,pistaM,[0,-.2,c],g);caixa(LARG*.8,.5,Lp,'#2c3348',[0,-.65,c],g,.02);
  for(const x of[-1,1]){caixa(1.1,.18,Lp,'#6b7489',[x*(LARG/2-.55),.09,c],g,.02);caixa(.1,.6,Lp,'#9aa3b8',[x*(LARG/2-.05),.5,c],g,.015);}
  const fx=[];for(let z=z0+.6;z<z1;z+=1.3){const b=new THREE.BoxGeometry(.12,.02,.65);b.translate(-.15,.005,z-dz);fx.push(b);}
  if(fx.length)g.add(new THREE.Mesh(mergeGeometries(fx),faixaM));return g;}
deck(Z1,240,cena);deck(-80,Z0,cena);
// trecho que cai: toco (z 6…−1, preso na dobradiça) + ponta (z −1…−6, quebra primeiro no b8)
const trecho=new THREE.Group();trecho.position.set(0,0,Z1);cena.add(trecho);
deck(-1,Z1,trecho,Z1);
const ponta=new THREE.Group();trecho.add(ponta);deck(Z0,-1,ponta,Z1);
// rachadura (b6): desenhada aos poucos no asfalto, atravessando a pista na dobradiça
const rachaC=document.createElement('canvas');rachaC.width=1024;rachaC.height=128;const rachaG=rachaC.getContext('2d');const rachaT=new THREE.CanvasTexture(rachaC);
const rachaPts=(()=>{const rr=rndS(7);const p=[[0,64]];for(let i=1;i<=40;i++)p.push([i*1024/40,64+(rr()-.5)*34]);return p;})();
function desenhaRacha(u){rachaG.clearRect(0,0,1024,128);if(u<=0){rachaT.needsUpdate=true;return;}rachaG.strokeStyle='#05060a';rachaG.lineCap='round';
  const n=Math.max(1,Math.floor(u*rachaPts.length));const linha=()=>{rachaG.beginPath();rachaPts.slice(0,n).forEach(([x,y],i)=>i?rachaG.lineTo(x,y):rachaG.moveTo(x,y));rachaG.stroke();};
  // borda clara (concreto lascado) + fenda escura larga + lascas soltas: lê em 640x360
  rachaG.strokeStyle='#8a93a8';rachaG.lineWidth=30;linha();rachaG.strokeStyle='#05060a';rachaG.lineWidth=18;linha();
  rachaG.fillStyle='#9aa3b6';for(let i=1;i<n;i++){const [x,y]=rachaPts[i];for(let j=0;j<3;j++){const a=(i*7+j*13)%10/10,dx=(a-.5)*30,dy=((i+j)%2?1:-1)*(24+a*20);rachaG.fillRect(x+dx,y+dy,5+a*7,4+a*5);}}
  rachaG.strokeStyle='#05060a';rachaG.lineWidth=7;for(let i=3;i<n;i+=5){const [x,y]=rachaPts[i];rachaG.beginPath();rachaG.moveTo(x,y);rachaG.lineTo(x+18,y+(i%2?30:-30));rachaG.stroke();}rachaT.needsUpdate=true;}
const racha=new THREE.Mesh(new THREE.PlaneGeometry(LARG-.2,1.0),new THREE.MeshBasicMaterial({map:rachaT,transparent:true,depthWrite:false}));racha.rotation.x=-Math.PI/2;racha.position.set(0,.012,Z1+.05);cena.add(racha);
// torres em "A" com cabos em leque (as do gancho + mais três para o lado de onde o comboio vem)
const torres=[Z1+16,Z0-16,Z1+52,Z0-52,Z1+88,Z1+124,Z1+160];const cabosTrecho=[],cabosPerto=[]; // cabosPerto: leque da direita perto do Téo (somem se passam na frente dele, como no gancho)
for(const zt of torres){const topo=V(0,17,zt);
  for(const s of[-1,1]){const p=caixa(.7,18.5,.9,'#d7dbe4',[s*(LARG/2+1.6),-.5,zt],cena,.04);p.rotation.z=s*.11;}
  caixa(1.4,2.4,1.1,'#d7dbe4',[0,16.6,zt],cena,.04);caixa(LARG+3.6,.6,1,'#d7dbe4',[0,-1.4,zt],cena,.04);caixa(2.4,16,2.6,'#3e4660',[0,-9,zt]);
  for(let i=1;i<=9;i++)for(const dir of[-1,1])for(const s of[-1,1]){const z=zt+dir*i*1.7;const a=V(s*.5,16.5-i*.45,zt),b=V(s*(LARG/2-.05),.6,z);
    if((z>Z0&&z<Z1)||(zt===Z1+16&&dir<0&&s<0&&i>=8)){const m=new THREE.Mesh(geoCabo(V(0,0,0),V(0,1,0)),caboM);cena.add(m);cabosTrecho.push([m,a,b,s,z]);/* os 2 últimos do leque da esquerda (presos na dobradiça) estalam no b6 */}else if(zt===Z1+16&&s>0&&dir<0){const m=new THREE.Mesh(geoCabo(a,b),caboM);cena.add(m);cabosPerto.push([m,a,b]);}else cabosFixos.push(geoCabo(a,b));}}
cena.add(new THREE.Mesh(mergeGeometries(cabosFixos),caboM));
function poeCabo(m,a,b){const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());}
// postes de luz (com luz só os perto da ação)
for(const z of[Z1+3,Z1+11,Z1+22,Z0-4,Z0-12,Z1+34,Z1+46]){caixa(.1,3.4,.1,'#2b3042',[LARG/2-.2,1.7,z]);const l=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),new THREE.MeshBasicMaterial({color:'#ffd88a'}));l.position.set(LARG/2-.65,3.35,z);cena.add(l);
  if(z<Z1+30){const pl=new THREE.PointLight('#ffc870',3,9,1.6);pl.position.copy(l.position);cena.add(pl);}}
{const gs=[];for(let z=Z1+58;z<240;z+=12){const b=new THREE.BoxGeometry(.1,3.4,.1);b.translate(LARG/2-.2,1.7,z);gs.push(b);}cena.add(new THREE.Mesh(mergeGeometries(gs),toon('#2b3042')));
 const pts=[];for(let z=Z1+58;z<240;z+=12)pts.push(LARG/2-.65,3.35,z);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));cena.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffd88a',size:6,sizeAttenuation:false})));}
// ===== MUNDO do gancho: rio com chuva, cidade nas duas margens, morros, névoa baixa, céu (menos reflexos: prévia mais leve) =====
const MUNDO=(()=>{const v3=(x,y,z)=>V(x,y,z);let sd=11;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const NA=-17,MG=-12;const fundo=new THREE.Group();cena.add(fundo);
 const nc=document.createElement('canvas');nc.width=nc.height=256;{const g=nc.getContext('2d');g.fillStyle='rgb(128,128,255)';g.fillRect(0,0,256,256);
   for(let i=0;i<110;i++){const x=rr()*256,y=rr()*256,r_=2+rr()*9;g.lineWidth=1.6;g.strokeStyle='rgba(175,150,255,.55)';g.beginPath();g.arc(x,y,r_,0,7);g.stroke();g.strokeStyle='rgba(85,110,255,.55)';g.beginPath();g.arc(x+1.2,y+1.2,r_,0,7);g.stroke();}}
 const nT=new THREE.CanvasTexture(nc);nT.wrapS=nT.wrapT=THREE.RepeatWrapping;nT.repeat.set(110,110);
 const agua=new THREE.Mesh(new THREE.PlaneGeometry(700,700),new THREE.MeshStandardMaterial({color:'#172741',roughness:.12,metalness:.75,envMap:cubeRT.texture,envMapIntensity:1.4,normalMap:nT,normalScale:new THREE.Vector2(.55,.55)}));
 agua.rotation.x=-Math.PI/2;agua.position.y=NA;fundo.add(agua);
 const ceuU={uRaio:{value:0}};
 const ceu=new THREE.Mesh(new THREE.SphereGeometry(330,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:ceuU,
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uRaio;varying vec3 vP;void main(){float h=normalize(vP).y;vec3 top=vec3(.035,.055,.11);vec3 hor=vec3(.085,.09,.14);vec3 c=mix(hor,top,smoothstep(0.,.4,h));c+=vec3(.09,.045,.02)*exp(-h*h*160.);c=mix(c,vec3(.05,.06,.1),smoothstep(0.,-.15,h));c+=uRaio*vec3(.3,.34,.5)*smoothstep(.05,.35,h);gl_FragColor=vec4(c,1.);}'}));
 ceu.renderOrder=-10;cena.add(ceu);
 const chaoM=new THREE.MeshLambertMaterial({color:'#121a2a'});
 for(const s of[-1,1]){const ch=new THREE.Mesh(new THREE.BoxGeometry(700,5,260),chaoM);ch.position.set(0,MG-2.5,s*(80+130));fundo.add(ch);
   const at=new THREE.Mesh(new THREE.BoxGeometry(12,13,140),chaoM);at.position.set(0,-6.9,s*(80+70));fundo.add(at);
   const cais=new THREE.Mesh(new THREE.BoxGeometry(700,5.2,1.2),new THREE.MeshLambertMaterial({color:'#2a3247'}));cais.position.set(0,MG-2.4,s*80.4);fundo.add(cais);}
 const janT=[0,1,2].map(v=>{const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');g.fillStyle='#0d1322';g.fillRect(0,0,64,128);
   for(let y=6;y<128;y+=21)for(let x=5;x<64;x+=20){const p=rr();g.fillStyle=p<[.24,.3,.08][v]?(rr()<.7?'#ffcc78':'#a8c0ff'):'#10172a';g.fillRect(x,y,12,13);}
   const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;});
 const porMat=[];const pontosLuz=[];const topos=[];
 function predio(x,z,w,d,h){const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(1,Math.round(w/4.5)),uv.getY(i)*Math.max(1,Math.round(h/6)));
   g.translate(x,MG+h/2,z);const dist=Math.hypot(x,z);const band=dist<120?0:dist<170?1:2;const atras=z>0&&Math.abs(x)<45;const k=(atras?2:Math.floor(rr()*2))+band*3;(porMat[k]=porMat[k]||[]).push(g);
   if(h>26)topos.push(v3(x,MG+h+.6,z));}
 for(const s of[-1,1]){for(let i=0;i<120;i++){const x=-190+rr()*380;if(Math.abs(x)<9)continue;const z=s*(88+Math.pow(rr(),1.4)*95);
   const h=5+Math.pow(rr(),1.8)*40*(Math.abs(x)<60?1:.75);predio(x,z,3+rr()*5,3+rr()*5,h);}}
 for(const sx of[-1,1])for(let i=0;i<40;i++){const z=-75+rr()*150,x=sx*(150+rr()*35);predio(x,z,4+rr()*6,4+rr()*6,4+rr()*14);}
 porMat.forEach((gs,k)=>{if(!gs)return;const band=Math.floor(k/3);const m=new THREE.MeshBasicMaterial({map:janT[k%3],color:new THREE.Color().setScalar([.62,.5,.4][band]),fog:false});
   fundo.add(new THREE.Mesh(mergeGeometries(gs),m));});
 const morroM=new THREE.MeshBasicMaterial({color:'#0e1424',fog:false});const morros=[];
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2+rr()*.2,R=215+rr()*25,h=18+rr()*30,rad=38+rr()*30;
   const g=new THREE.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2);const m=new THREE.Object3D();m.position.set(Math.cos(a)*R,NA-2,Math.sin(a)*R);m.scale.set(rad*1.3,h,rad*.6);m.lookAt(0,m.position.y,0);m.updateMatrix();g.applyMatrix4(m.matrix);morros.push(g);
   for(let k=0;k<26;k++){const u=rr(),aa=(rr()-.5)*1.6;const rr2=rad*(1-u)*.9;pontosLuz.push(m.position.x+Math.cos(a+Math.PI/2)*Math.sin(aa)*rr2-Math.cos(a)*Math.cos(aa)*rr2*.6,NA-2+h*u*.95,m.position.z+Math.sin(a+Math.PI/2)*Math.sin(aa)*rr2-Math.sin(a)*Math.cos(aa)*rr2*.6);}}
 fundo.add(new THREE.Mesh(mergeGeometries(morros),morroM));
 for(const s of[-1,1])for(let x=-190;x<=190;x+=4.5)pontosLuz.push(x,MG+1.2,s*79.2);
 {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pontosLuz,3));
  fundo.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffc477',size:2.2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85})));}
 const avisos=topos.slice(0,8).map(p=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:brilhoT,color:'#ff3b30',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));s.scale.setScalar(2.4);s.position.copy(p);fundo.add(s);return s;});
 const refT=(()=>{const c=document.createElement('canvas');c.width=32;c.height=256;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.9)';
   for(let y=0;y<256;y++){g.globalAlpha=.9*(1-y/256);const w=6+9*(1-y/256)+5*Math.sin(y*.21)*Math.sin(y*.057+1);g.fillRect(16-w/2+2.5*Math.sin(y*.13),y,w,1);}return new THREE.CanvasTexture(c);})();
 const reflexos=[];const refl=(w,h,cor,op,x,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:refT,color:cor,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
   m.geometry.translate(0,-h/2,0);m.position.set(x,NA+.05,z);m.userData.f=rr()*6;if(o)m.userData.o=o;fundo.add(m);reflexos.push(m);return m;};
 for(let i=0;i<34;i++){const s=i%2?1:-1,x=-170+rr()*340;if(Math.abs(x)<10)continue;refl(1.6+rr()*1.8,40+rr()*30,rr()<.75?'#ffb85c':'#8fb0ff',.55+rr()*.3,x,s*78.5);}
 for(let i=0;i<20;i++){const sx=i%2?1:-1,z=-70+rr()*140;refl(2+rr()*2,50+rr()*40,rr()<.75?'#ffb85c':'#8fb0ff',.35+rr()*.25,sx*146,z);}
 const azulAgua=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({map:brilhoT,color:'#3d8cff',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));azulAgua.rotation.x=-Math.PI/2;azulAgua.position.y=NA+.08;azulAgua.scale.set(14,20,1);fundo.add(azulAgua);
 const azulFaixa=refl(4.5,40,'#4f9bff',0,0,0);azulFaixa.userData.f=0;
 for(const z of[Z1+3,Z1+11,Z1+22,Z0-4,Z0-12,Z1+34])for(const s of[-1,1])refl(1.1,26,'#ffc870',.75,s*(LARG/2+1.2),z,.75);
 const nevT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(128,32,0,128,32,128);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,256,64);return new THREE.CanvasTexture(c);})();
 const nevoas=[];for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:nevT,color:'#53648a',transparent:true,opacity:.06,depthWrite:false,fog:false}));
   s.scale.set(120,14,1);s.position.set(-150+i*38,NA+4+rr()*3,(i%2?1:-1)*(30+rr()*40));s.userData.x0=s.position.x;fundo.add(s);nevoas.push(s);}
 // respingo grande (ponta do trecho no b8, ônibus no b20)
 const resp=[...Array(2)].map(()=>{const g=new THREE.Group();fundo.add(g);const m=new THREE.Mesh(new THREE.CylinderGeometry(1,1.6,1,24,1,true),new THREE.MeshBasicMaterial({color:'#9fb6e0',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));m.geometry.translate(0,.5,0);g.add(m);
   const an=new THREE.Mesh(new THREE.RingGeometry(.8,1,40),new THREE.MeshBasicMaterial({color:'#cfe0ff',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));an.rotation.x=-Math.PI/2;an.position.y=.1;g.add(an);return {g,m,an};});
 return {NA,fundo,
  campo(x,z,k){azulAgua.position.x=x;azulAgua.position.z=z;azulAgua.material.opacity=.85*k;azulFaixa.position.x=x;azulFaixa.position.z=z;azulFaixa.material.opacity=.75*k;},
  respingo(i,x,z,e,esc){const R=resp[i];R.g.position.set(x,NA,z);const v=e>0&&e<3;R.g.visible=v;if(!v)return;R.m.scale.set(esc*(1+e*1.2),esc*4*Math.sin(Math.min(1,e/1.4)*Math.PI),esc*(1+e*1.2));R.m.material.opacity=.55*(1-e/3);R.an.scale.setScalar(esc*(1.5+e*6));R.an.material.opacity=.6*(1-e/3);},
  update(t,cam){ceu.position.copy(cam.position);nT.offset.set(t*.021,t*.034);
   avisos.forEach((s,i)=>s.material.opacity=Math.pow(Math.max(0,Math.sin(t*2.6+i*1.7)),8));
   reflexos.forEach(m=>{m.rotation.set(-Math.PI/2,0,0);const dx=cam.position.x-m.position.x,dz=cam.position.z-m.position.z;m.rotation.z=Math.atan2(-dx,dz)+Math.PI;m.scale.x=1+.25*Math.sin(t*3+m.userData.f);if(m.userData.o)m.material.opacity=m.userData.o*(.55+.45*Math.sin(t*4.3+m.userData.f*3)*Math.sin(t*1.7+m.userData.f));});
   nevoas.forEach((s,i)=>{s.position.x=s.userData.x0+((t*1.2+i*13)%60)-30;});},
  raio(v){ceuU.uRaio.value=v;}};
})();
// ===== COMBOIO (andando, depois parado): carro preto do Téo, 2 viaturas da PE. Escala 1,35 (perto das pessoas). =====
const ESC_CAR=1.35;
const COMBOIO=(()=>{const luz=(cor,w,h,pai,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:cor,transparent:true}));m.position.set(...p);pai.add(m);return m;};
 const vidroM=new THREE.MeshStandardMaterial({color:'#243552',metalness:.85,roughness:.06,envMap:cubeRT.texture,envMapIntensity:1.6});
 const rodaM=toon('#15171c');const rodas=(g,larg,eixos)=>{for(const z of eixos)for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.22,16),rodaM);w.rotation.z=Math.PI/2;w.position.set(s*larg/2,.3,z);g.add(w);}};
 const freios=[],giros=[];
 function carro(cor,larg,comp,oco){const g=new THREE.Group();g.scale.setScalar(ESC_CAR);cena.add(g);
   if(!oco){caixa(larg,.5,comp,cor,[0,.52,0],g,.03);caixa(larg*.9,.42,comp*.5,vidroM,[0,.98,comp*.05],g,.03);}
   else{ // carro do Téo OCO (cabine z −0,9…0,9 vazia, vão da porta de trás da direita z −0,25…0,7): ele sai pela porta aberta, não de dentro da lataria (checa-colisao t 50,4–52,0)
     const hx=larg/2,gx=larg*.45,gz=comp*.05,gl=comp*.25;
     caixa(larg,.5,comp/2-.9,cor,[0,.52,-(comp/2+.9)/2],g,.03);caixa(larg,.5,comp/2-.9,cor,[0,.52,(comp/2+.9)/2],g,.03);   // capô e porta-malas
     caixa(larg,.06,1.8,'#14161c',[0,.17,0],g,.01);                                                                      // assoalho
     caixa(.06,.5,1.8,cor,[-hx+.03,.52,0],g,.02);caixa(.06,.5,.65,cor,[hx-.03,.52,-.575],g,.02);caixa(.06,.5,.2,cor,[hx-.03,.52,.8],g,.02); // laterais (vão da porta)
     caixa(.04,.54,2*gl,vidroM,[-gx+.02,1.04,gz],g,.02);caixa(.04,.54,-.25-(gz-gl),vidroM,[gx-.02,1.04,(gz-gl-.25)/2],g,.02);caixa(.04,.54,gz+gl-.7,vidroM,[gx-.02,1.04,(gz+gl+.7)/2],g,.02);
     caixa(2*gx,.54,.04,vidroM,[0,1.04,gz-gl+.02],g,.02);caixa(2*gx,.54,.04,vidroM,[0,1.04,gz+gl-.02],g,.02);}             // para-brisa e vidro de trás
   caixa(larg*.86,.06,comp*.46,cor,[0,oco?1.32:1.2,comp*.05],g,.02); // carro do Téo: teto 12 cm mais alto (a cabeça dele sentado cabe; antes atravessava o teto em 50,4–51,1)
   rodas(g,larg,[-comp*.32,comp*.32]);
   [-1,1].forEach(s=>{luz('#fff6dc',.28,.14,g,[s*larg*.33,.6,-comp/2-.01]).rotation.y=Math.PI;brilho('#fff2cf',.8,g,[s*larg*.33,.6,-comp/2-.1]);});
   const tr=[-1,1].map(s=>({m:luz('#ff3b2a',.3,.12,g,[s*larg*.36,.66,comp/2+.01]),b:brilho('#ff2a1a',.7,g,[s*larg*.36,.66,comp/2+.08])}));freios.push(...tr);
   return {g,tr};}
 const preto=carro('#3a4252',1.6,3.6,true);preto.g.scale.y=ESC_CAR*.9;
 // porta de trás da direita (+x): o Téo sai por ela (no gancho ela já estava aberta)
 const porta=new THREE.Group();porta.position.set(.8,0,-.25);preto.g.add(porta);caixa(.06,.48,.95,'#3a4252',[0,.55,.47],porta,.02);caixa(.04,.5,.8,vidroM,[0,1.04,.45],porta,.015);
 {const pint=new THREE.MeshStandardMaterial({color:'#12151d',metalness:.7,roughness:.22,envMap:cubeRT.texture,envMapIntensity:1.1});
  const vidI=new THREE.MeshStandardMaterial({color:'#101318',emissive:'#5a3812',emissiveIntensity:.32,metalness:.6,roughness:.08,envMap:cubeRT.texture,envMapIntensity:1.4});
  preto.g.traverse(o=>{if(!o.isMesh||!o.material)return;if(o.material===vidroM)o.material=vidI;else if(o.material.isMeshToonMaterial&&o.material.color.getHexString()===new THREE.Color('#3a4252').getHexString())o.material=pint;});}
 const peT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#6f7d4a';g.fillRect(0,0,256,64);g.fillStyle='#f1efe4';g.fillRect(0,18,256,28);g.fillStyle='#1c2414';g.font='bold 30px Inter, sans-serif';g.textAlign='center';g.fillText('PE',128,42);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
 function viaturaPE(){const v=carro('#6f7d4a',1.7,3.6);
   for(const s of[-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.5),toon('#ffffff',{map:peT}));d.position.set(s*.851,.55,0);d.rotation.y=s*Math.PI/2;v.g.add(d);}
   caixa(.9,.1,.22,'#1b1d22',[0,1.28,.2],v.g,.015);
   giros.push({v:brilho('#ff2a2a',.6,v.g,[-.24,1.36,.2]),a:brilho('#2a6bff',.6,v.g,[.24,1.36,.2]),f:giros.length*2.1});return v;}
 const pes=[viaturaPE(),viaturaPE()];
 return {preto,porta,pes,update(t,frear){freios.forEach(f=>{f.b.material.opacity=frear?.95:.35;f.b.scale.setScalar(frear?.9:.6);});
   giros.forEach(g=>{const a=t*7+g.f;g.v.material.opacity=.6*Math.max(0,Math.sin(a))**2;g.a.material.opacity=.6*Math.max(0,Math.sin(a+Math.PI))**2;});}};
})();
// entulho (b6–b8 e b13)
const entulho=[...Array(24)].map((_,i)=>{const rr=rndS(40+i);const s=.15+rr()*.4;const b=caixa(s,s*.7,s,'#5a6378',[0,-100,0],cena,.02);
  b.userData={x:(rr()-.5)*LARG,vx:(rr()-.5)*2,vy:rr()*2,dt:rr()*.5,rx:rr()*6,ry:rr()*6,grupo:i%2};return b;});
// ---------- ônibus (o mesmo modelo e cores do gancho) ----------
const bus=new THREE.Group();cena.add(bus);
const tex=await new THREE.TextureLoader().loadAsync('../../base/modelos/onibus/bus_texture3.png');
let texB;{const c=document.createElement('canvas');c.width=tex.image.width;c.height=tex.image.height;const x=c.getContext('2d');x.filter='hue-rotate(190deg) saturate(2.4) brightness(1.45)';x.drawImage(tex.image,0,0);
  const id=x.getImageData(0,0,c.width,c.height),d=id.data;
  for(let i=0;i<d.length;i+=4){const R=d[i],G_=d[i+1],B_=d[i+2];if(R>170&&G_>140&&B_<150&&R-B_>80){d[i]=255;d[i+1]=Math.round(134+G_*.17);d[i+2]=Math.round(B_*.12);}}
  x.putImageData(id,0,0);texB=new THREE.CanvasTexture(c);texB.colorSpace=THREE.SRGBColorSpace;texB.flipY=tex.flipY;}
const busU={uInt:{value:.62},uVazio:{value:0}};
const busM=new THREE.MeshStandardMaterial({map:texB,roughness:.35,metalness:.1,envMap:cubeRT.texture,envMapIntensity:1.3,side:THREE.DoubleSide,shadowSide:THREE.FrontSide});
// janelas: luz de dentro com silhuetas de passageiros (uVazio = quantos já saíram, 0..1: as silhuetas somem)
busM.onBeforeCompile=s=>{Object.assign(s.uniforms,busU);
  s.vertexShader='varying vec3 vLoc;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLoc=position;');
  s.fragmentShader='uniform float uInt,uVazio;varying vec3 vLoc;\nfloat h1(float n){return fract(sin(n*91.7+3.1)*43758.5453);}\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  float lumW=dot(diffuseColor.rgb,vec3(.333));
  float isWin=step(lumW,.07)*step(.92,vLoc.y)*step(vLoc.y,2.29);
  if(isWin>.5){
    float lado=step(.75,abs(vLoc.x))*step(abs(vLoc.z),2.45);
    float zz=vLoc.x>0.?vLoc.z:-vLoc.z+.23;
    float cel=floor(zz/.52)+(vLoc.x>0.?0.:31.);float fz=(fract(zz/.52)-.5)*.52+(h1(cel*5.3)-.5)*.1;
    float pres=step(.22,h1(cel))*lado*step(uVazio,h1(cel*2.7)*.98);
    float hy=1.6+(h1(cel*3.1)-.5)*.16,hr=.085+h1(cel*7.7)*.03;
    float cab=1.-smoothstep(hr-.008,hr+.008,length(vec2(fz,(vLoc.y-hy)*1.08)));
    float omb=1.-smoothstep(.95,1.05,length(vec2(fz/.2,(vLoc.y-(hy-hr-.17))/.17)));
    float sil=pres*max(cab,omb);
    vec3 inter=vec3(1.,.86,.62)*(.35+.65*smoothstep(1.15,2.25,vLoc.y));
    if(gl_FrontFacing){diffuseColor.rgb*=.3;totalEmissiveRadiance+=mix(inter*uInt*1.15,vec3(.012,.012,.02),sil);}
    else diffuseColor.rgb=vec3(.02,.03,.06);
  }`);};
busM.customProgramCacheKey=()=>'busJanelas8';
const obj=await new OBJLoader().loadAsync('../../base/modelos/onibus/bus.obj');
{const ms=[];obj.traverse(o=>{if(o.isMesh)ms.push(o);});ms.forEach(o=>{o.material=busM;o.castShadow=o.receiveShadow=true;o.add(new THREE.Mesh(o.geometry,contorno(.025)));});}
obj.scale.setScalar(1.08);obj.position.y=.54;bus.add(obj);
// nota 92.6: porta traseira de emergência de verdade (traseira em z=+3,29 local). Dobradiça do lado −x; abre para fora (rotation.y < 0).
// Atrás dela, um vão escuro com luz quente de dentro: os passageiros saem dele (o casco do modelo continua atrás, escondido pelo vão).
const PORTA_T={x0:-.42,x1:.43,y0:.55,y1:2.25,z:3.30};
const vaoT=new THREE.Mesh(new THREE.PlaneGeometry(PORTA_T.x1-PORTA_T.x0,PORTA_T.y1-PORTA_T.y0),new THREE.MeshBasicMaterial({color:'#3a2a18'}));
vaoT.position.set((PORTA_T.x0+PORTA_T.x1)/2,(PORTA_T.y0+PORTA_T.y1)/2,PORTA_T.z+.005);bus.add(vaoT);
const portaT=new THREE.Group();portaT.position.set(PORTA_T.x0,PORTA_T.y0,PORTA_T.z+.012);bus.add(portaT);
{const w=PORTA_T.x1-PORTA_T.x0,h=PORTA_T.y1-PORTA_T.y0;
 caixa(w,h,.05,'#d89a22',[w/2,h/2,.025],portaT,.012);                                        // folha amarela
 caixa(w*.78,h*.36,.02,'#1c2433',[w/2,h*.7,.055],portaT,.006);                               // vidro
 caixa(w*.9,.09,.02,'#c8302a',[w/2,h*.42,.055],portaT,.004);                                 // faixa vermelha "EMERGÊNCIA"
 caixa(.2,.05,.07,'#b8bcc6',[w*.86,h*.4,.08],portaT,.004);}                                  // maçaneta (alavanca)
const MACA_T=V(.86*(PORTA_T.x1-PORTA_T.x0),.4*(PORTA_T.y1-PORTA_T.y0),.1);                     // na porta (local de portaT)
const farois=[-1,1].map(s=>{const f=new THREE.SpotLight('#fff1c8',30,22,.5,.5,1.5);f.position.set(s*.7,.9,-3.1);bus.add(f);const tg=new THREE.Object3D();tg.position.set(s*.7,0,-12);bus.add(tg);f.target=tg;return f;});
// campo de força azul (o mesmo shader do gancho: casca com fresnel + colmeia + ondas)
const campoU={uT:{value:0},uOn:{value:0},uHit:{value:V(1,0,0)},uE:{value:-1}};
const campoM=new THREE.ShaderMaterial({uniforms:campoU,transparent:true,depthWrite:false,side:THREE.DoubleSide,
 vertexShader:`varying vec3 vN,vV,vP;void main(){vP=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uT,uOn,uE;uniform vec3 uHit;varying vec3 vN,vV,vP;
 float hexE(vec2 u){vec2 r=vec2(1.,1.732),h=r*.5;vec2 a=mod(u,r)-h,b=mod(u-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);float d=max(dot(g,normalize(r)),g.x);return smoothstep(.42,.5,d);}
 void main(){float f=1.-abs(dot(normalize(vN),vV));float fr=pow(f,2.2);
  vec2 uv=vec2(atan(vP.z,vP.x)*5.,vP.y*9.);float hx=hexE(uv+vec2(0.,uT*.15));
  float flick=.75+.25*sin(uT*23.+vP.y*9.+vP.x*5.);
  float dh=acos(clamp(dot(vP,uHit),-1.,1.));float on=smoothstep(0.,1.,uOn*3.2-dh);
  float wave=uE>0.?exp(-pow(dh-uE*4.,2.)*14.)*exp(-uE*1.2)*2.:0.;
  float wave2=exp(-pow(fract(uT*.6-dh*.25)-.5,2.)*60.)*.35;
  float a=clamp(on*(fr*.9+hx*(.05+fr*.6)*flick+wave*.6+wave2*hx+.015),0.,.85);
  gl_FragColor=vec4(mix(vec3(.2,.4,1.),vec3(.7,.9,1.),clamp(fr*fr+wave*.5,0.,1.)),a);}`});
const campo=new THREE.Mesh(new THREE.SphereGeometry(1,64,40),campoM);campo.scale.set(2.4,2.9,5.2);campo.position.y=1.45;bus.add(campo);
const faisN=200,faisG=new THREE.BufferGeometry(),faisP=new Float32Array(faisN*3);faisG.setAttribute('position',new THREE.BufferAttribute(faisP,3));
const faisS=[...Array(faisN)].map((_,i)=>{const rr=rndS(500+i);return [rr()*6.28,Math.acos(2*rr()-1),.4+rr()*1.4,rr()*6.28];});
const fais=new THREE.Points(faisG,new THREE.PointsMaterial({color:'#9fd4ff',size:.07,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));bus.add(fais);
const onda=new THREE.Mesh(new THREE.RingGeometry(.9,1.05,48),new THREE.MeshBasicMaterial({color:'#6fb6ff',blending:THREE.AdditiveBlending,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));cena.add(onda);
// ---------- chuva (a do gancho: segue a câmera) ----------
const NCH=PREVIA?1800:3000,posCh=new Float32Array(NCH*6),seedCh=[...Array(NCH)].map((_,i)=>{const rr=rndS(900+i);return [rr()*30-15,rr()*20,rr()*30-15,rr()];});
const chuva=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#9fb3e0',transparent:true,opacity:.4}));
chuva.geometry.setAttribute('position',new THREE.BufferAttribute(posCh,3));chuva.frustumCulled=false;cena.add(chuva);
function chove(t,c,lento=1){for(let i=0;i<NCH;i++){const[x,y,z,f]=seedCh[i];const yy=((y-t*(16+f*6)*lento)%20+20)%20-8+c.y;const X=c.x+x,Z=c.z+z;posCh.set([X,yy,Z,X+.05,yy+.45*lento+.05,Z],i*6);}chuva.geometry.attributes.position.needsUpdate=true;}
const EXT=cena.children.filter(o=>o!==camK&&o!==chuva&&!o.isHemisphereLight); // tudo da ponte: some quando a câmera está dentro do carro
// =====================================================================================
// ADJ (x=300): interior do carro preto (Téo atrás à direita, Vargas na frente à direita, motorista soldado na frente à esquerda)
// colado no lado do ônibus (Lara à janela). Frente para −z, igual à ponte. O lado do ônibus (adjBus) inclina no b9.
// =====================================================================================
const ADJ0=V(300,0,0);const adj=new THREE.Group();adj.position.copy(ADJ0);cena.add(adj);
const adjCar=new THREE.Group();adj.add(adjCar);const adjBus=new THREE.Group();adj.add(adjBus);
const vidroChuva=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const rr=rndS(77);g.clearRect(0,0,256,256);
  for(let i=0;i<160;i++){const x=rr()*256,y=rr()*256,r_=1+rr()*3.5;g.fillStyle='rgba(200,215,240,.35)';g.beginPath();g.ellipse(x,y,r_,r_*1.3,0,0,7);g.fill();if(rr()<.2){g.fillRect(x-.6,y,1.2,10+rr()*30);}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;})();
const vidroM_=new THREE.MeshStandardMaterial({color:'#9fb2d0',map:vidroChuva,transparent:true,opacity:.22,roughness:.05,metalness:.2,depthWrite:false,side:THREE.DoubleSide});
// carro: piso y=0; teto y=1.42; janela esquerda x=−.78, direita x=+.78
{const intC='#2a2d34',bancoC='#3a3530';
 caixa(1.6,.06,3.0,'#1a1c20',[0,-.03,-.4],adjCar,0);caixa(1.6,.05,2.6,'#22252c',[0,1.44,-.4],adjCar,0);
 for(const s of[-1,1]){caixa(.08,.86,3.0,intC,[s*.8,.43,-.4],adjCar,.01);
   for(const z of[-1.7,-.55,.55])caixa(.08,.55,.12,intC,[s*.8,1.15,z],adjCar,.01);
   for(const [z0,z1] of[[-1.65,-.6],[-.5,.5]]){const g=new THREE.Mesh(new THREE.PlaneGeometry(z1-z0,.5),vidroM_);g.position.set(s*.79,1.13,(z0+z1)/2);g.rotation.y=Math.PI/2;adjCar.add(g);}}
 caixa(1.5,.75,.18,bancoC,[0,.62,.48],adjCar,.01);caixa(1.5,.16,.62,bancoC,[0,.34,.2],adjCar,.01); // banco de trás
 for(const x of[-.38,.38]){caixa(.52,.7,.14,bancoC,[x,.72,-.75],adjCar,.01);caixa(.26,.2,.12,bancoC,[x,1.18,-.75],adjCar,.01);caixa(.52,.14,.5,bancoC,[x,.36,-1.05],adjCar,.01);}
 const tras=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.42),vidroM_);tras.position.set(0,1.15,.62);adjCar.add(tras);
 const frente=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.5),vidroM_);frente.position.set(0,1.12,-1.85);frente.rotation.x=-.35;adjCar.add(frente);
 caixa(1.5,.3,.4,'#16181c',[0,.75,-1.85],adjCar,.01); // painel
 const lzI=new THREE.PointLight('#ffe2b0',.6,3,2);lzI.position.set(0,1.3,-.2);adjCar.add(lzI);adjCar.scale.setScalar(1.35);}
// maçaneta de dentro da porta da direita (o Téo puxa no b10)
const MACA=V(.75,.82,-.05).multiplyScalar(1.35);
// lado do ônibus: parede direita do ônibus em x=−1.95 (fora amarela), piso do ônibus y=.75, janela da Lara y 1.5…2.3, z −1.0….7
{const am='#f0a020',de='#e6dcc8';
 const parede=(y0,y1,z0,z1)=>{caixa(.06,y1-y0,z1-z0,am,[-1.95,(y0+y1)/2,(z0+z1)/2],adjBus,.01);caixa(.02,y1-y0,z1-z0,de,[-1.99,(y0+y1)/2,(z0+z1)/2],adjBus,0);};
 parede(.35,1.5,-5,5);parede(2.3,2.95,-5,5);for(const z of[-3.6,-1.1,.8,3.2])parede(1.5,2.3,z-.1,z+.1);
 for(const [z0,z1] of[[-4.9,-3.7],[-3.5,-1.2],[-1.0,.7],[.9,3.1],[3.3,4.9]]){const g=new THREE.Mesh(new THREE.PlaneGeometry(z1-z0,.8),vidroM_);g.position.set(-1.94,1.9,(z0+z1)/2);g.rotation.y=Math.PI/2;adjBus.add(g);}
 caixa(2.6,.05,10,'#5a5248',[-3.25,.75,0],adjBus,0);caixa(2.6,.05,10,'#e8e2d4',[-3.25,2.95,0],adjBus,0);
 const ceuI=new THREE.Mesh(new THREE.PlaneGeometry(.18,9.6),new THREE.MeshBasicMaterial({color:'#fff0d0'}));ceuI.rotation.x=Math.PI/2;ceuI.position.set(-2.6,2.92,0);adjBus.add(ceuI);
 for(let z=-4.2;z<=4.2;z+=.9)for(const x of[-2.3,-3.0]){caixa(.6,.55,.1,'#2f5a8a',[x-.1,1.4,z+.32],adjBus,.01);caixa(.6,.1,.45,'#2f5a8a',[x-.1,1.2,z+.08],adjBus,.01);}
 const lzB=new THREE.PointLight('#ffe0b0',2.2,5,1.6);lzB.position.set(-2.6,2.7,-.3);adjBus.add(lzB);
 caixa(.06,2.6,10,'#d8cfbc',[-4.55,1.65,0],adjBus,0);}
// fora do carro: asfalto andando, guarda-corpo à direita, postes passando
const asfC=document.createElement('canvas');asfC.width=64;asfC.height=256;{const g=asfC.getContext('2d');g.fillStyle='#262b38';g.fillRect(0,0,64,256);g.fillStyle='#e8c232';g.fillRect(28,0,8,110);}
const asfT=new THREE.CanvasTexture(asfC);asfT.wrapS=asfT.wrapT=THREE.RepeatWrapping;asfT.repeat.set(1,12);asfT.colorSpace=THREE.SRGBColorSpace;
const asf=new THREE.Mesh(new THREE.PlaneGeometry(1.6,40),new THREE.MeshBasicMaterial({map:asfT,color:'#9aa3b8'}));asf.rotation.x=-Math.PI/2;asf.position.set(-1.15,-.02,0);adj.add(asf);
const asf2=new THREE.Mesh(new THREE.PlaneGeometry(4,40),new THREE.MeshBasicMaterial({color:'#262b38'}));asf2.rotation.x=-Math.PI/2;asf2.position.set(2.4,-.03,0);adj.add(asf2);
const passa=new THREE.Group();adj.add(passa);
{const gs=[],gl=[];for(let i=0;i<10;i++){const z=-20+i*4;const b=new THREE.BoxGeometry(.08,.9,.08);b.translate(2.6,.45,z);gs.push(b);const t_=new THREE.BoxGeometry(.06,4,.06);t_.translate(3.4,2,z*2);gl.push(t_);}
 const corr=new THREE.BoxGeometry(.06,.08,40);corr.translate(2.6,.9,0);gs.push(corr);passa.add(new THREE.Mesh(mergeGeometries(gs),toon('#9aa3b8')));passa.add(new THREE.Mesh(mergeGeometries(gl),toon('#2b3042')));
 for(let i=0;i<10;i++)brilho('#ffd08a',1.4,passa,[3.1,4,-40+i*8]);}
const farolMoto=brilho('#fff4d6',.9,adj,[0,0,0]);// farol da moto do Caio visto pelo vidro de trás (b2/b10)
