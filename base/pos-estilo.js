// pos-estilo.js — pós-processamento "cartoon pintado" para three.js (genérico, reutilizável).
// Técnicas portadas do teste em Blender (EEVEE + Freestyle) para rodar rápido no navegador:
//  - contorno em espaço de tela (Sobel em profundidade + normais), 2–3 px, cor configurável;
//    objetos com userData.semContorno (ex.: neon) ficam sem linha;
//  - brilho seletivo só nos objetos com userData.neon (bloom por máscara, desfoque em 1/4 da resolução);
//  - névoa por profundidade + vinheta;
//  - filtro pintado (Kuwahara de 4 setores, raio pequeno);
//  - chão molhado: Reflector em baixa resolução com amostragem borrada + rugosidade + poça de luz;
//  - DOF real (BokehPass) para close-ups.
// Uso:
//   import {criarPos,chaoMolhado,criarDOF} from '../../base/pos-estilo.js';
//   const pos=criarPos(THREE,renderer,W,H,{linha:'#2a1636',nevoa:'#c890d0'}); pos.render(cena,cam);
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {BokehPass} from 'three/addons/postprocessing/BokehPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const VS=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;

export function criarPos(THREE,renderer,W,H,o={}){
  const op=Object.assign({linha:'#2a1636',espessura:1.3,limDepth:.035,limNorm:.45,brilho:1.4,nevoa:'#c890d0',nevoaForca:.18,nevoaIni:8,nevoaFim:45,vinheta:.45,pintado:2,saturacao:1.0},o);
  const HF={type:THREE.HalfFloatType};
  const dt=new THREE.DepthTexture(W,H);dt.type=THREE.UnsignedIntType;
  const rtCor=new THREE.WebGLRenderTarget(W,H,{...HF,depthTexture:dt});
  const rtNorm=new THREE.WebGLRenderTarget(W,H);
  const q=4,rtG1=new THREE.WebGLRenderTarget(W/q,H/q,HF),rtG2=new THREE.WebGLRenderTarget(W/q,H/q,HF);
  const rtA=new THREE.WebGLRenderTarget(W,H,HF);
  const matNorm=new THREE.MeshNormalMaterial(),matSemLinha=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:0,depthWrite:true}),matPreto=new THREE.MeshBasicMaterial({color:0});
  matSemLinha.blending=THREE.NoBlending;
  const troca=(cena,f)=>{const guard=[];cena.traverse(m=>{if(m.isMesh||m.isLine||m.isPoints){guard.push([m,m.material,m.visible]);f(m);}});return()=>guard.forEach(([m,mt,v])=>{m.material=mt;m.visible=v;});};
  const blur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:VS,
    fragmentShader:`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec4 c=texture2D(t,vUv)*.227;
     c+=(texture2D(t,vUv+d*1.38)+texture2D(t,vUv-d*1.38))*.316;c+=(texture2D(t,vUv+d*3.23)+texture2D(t,vUv-d*3.23))*.07;gl_FragColor=c;}`});
  const comp=new THREE.ShaderMaterial({uniforms:{tCor:{value:rtCor.texture},tDep:{value:dt},tNor:{value:rtNorm.texture},tG:{value:rtG1.texture},
     px:{value:new THREE.Vector2(op.espessura/W,op.espessura/H)},cn:{value:.1},cf:{value:200},linha:{value:new THREE.Color(op.linha)},
     limD:{value:op.limDepth},limN:{value:op.limNorm},brilho:{value:op.brilho},nev:{value:new THREE.Color(op.nevoa)},nevF:{value:op.nevoaForca},
     nevI:{value:op.nevoaIni},nevE:{value:op.nevoaFim},vin:{value:op.vinheta},sat:{value:op.saturacao}},vertexShader:VS,
    fragmentShader:`uniform sampler2D tCor,tDep,tNor,tG;uniform vec2 px;uniform float cn,cf,limD,limN,brilho,nevF,nevI,nevE,vin,sat;uniform vec3 linha,nev;varying vec2 vUv;
     float lz(vec2 u){float z=texture2D(tDep,u).x;return cn*cf/(cf-z*(cf-cn));}
     vec4 nr(vec2 u){vec4 n=texture2D(tNor,u);return vec4(n.xyz*2.-1.,n.a);}
     void main(){vec3 c=texture2D(tCor,vUv).rgb;float z0=lz(vUv);vec4 n0=nr(vUv);
      float e=0.;float m=n0.a;
      for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 o=vec2(cos(a),sin(a))*px;float z=lz(vUv+o);vec4 n=nr(vUv+o);
        float ed=abs(z-z0)/min(z,z0);float en=(1.-dot(n.xyz,n0.xyz))*.5;float mk=min(m,n.a);
        e=max(e,mk*max(smoothstep(limD,limD*2.,ed),smoothstep(limN*.5,limN,en)));}
      float f=smoothstep(nevI,nevE,z0)*nevF;c=mix(c,nev,f);
      c=mix(c,linha,e*.92);
      c+=texture2D(tG,vUv).rgb*brilho;
      float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);
      vec2 d=vUv-.5;c*=1.-vin*smoothstep(.25,.85,length(d*vec2(1.,.75)));
      gl_FragColor=vec4(c,1.);}`});
  const kuw=new THREE.ShaderMaterial({uniforms:{t:{value:rtA.texture},px:{value:new THREE.Vector2(1/W,1/H)}},vertexShader:VS,
    fragmentShader:`uniform sampler2D t;uniform vec2 px;varying vec2 vUv;
     void main(){const int R=${Math.max(1,op.pintado|0)};vec3 mm[4];vec3 ss[4];for(int k=0;k<4;k++){mm[k]=vec3(0.);ss[k]=vec3(0.);}
      for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){vec3 c=texture2D(t,vUv+vec2(i,j)*px).rgb;vec3 c2=c*c;
        if(i<=0&&j<=0){mm[0]+=c;ss[0]+=c2;}if(i>=0&&j<=0){mm[1]+=c;ss[1]+=c2;}if(i<=0&&j>=0){mm[2]+=c;ss[2]+=c2;}if(i>=0&&j>=0){mm[3]+=c;ss[3]+=c2;}}
      float n=float((R+1)*(R+1));float best=1e9;vec3 o=vec3(0.);
      for(int k=0;k<4;k++){vec3 mu=mm[k]/n;vec3 v=abs(ss[k]/n-mu*mu);float s=v.r+v.g+v.b;if(s<best){best=s;o=mu;}}
      gl_FragColor=vec4(o,1.);
      #include <colorspace_fragment>
     }`});
  const copia=new THREE.ShaderMaterial({uniforms:{t:{value:rtA.texture}},vertexShader:VS,fragmentShader:`uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);
#include <colorspace_fragment>
}`});
  [comp,kuw,copia].forEach(m=>{m.toneMapped=false;});
  const fq=new FullScreenQuad();
  const passe=(mat,alvo)=>{fq.material=mat;renderer.setRenderTarget(alvo);fq.render(renderer);};
  return {op,comp,
    render(cena,cam,x={}){
      comp.uniforms.cn.value=cam.near;comp.uniforms.cf.value=cam.far;
      const fundo=cena.background;
      renderer.setRenderTarget(rtCor);renderer.render(cena,cam);
      // normais (alpha=0 onde não há contorno)
      let des=troca(cena,m=>{m.material=(m.userData.semContorno||m.userData.neon)?matSemLinha:matNorm;});
      cena.background=null;renderer.setClearColor(0,0);renderer.setRenderTarget(rtNorm);renderer.clear();renderer.render(cena,cam);des();
      // máscara de brilho: só neon com o próprio material, resto preto
      des=troca(cena,m=>{if(!m.userData.neon)m.material=matPreto;});
      renderer.setClearColor(0,1);renderer.setRenderTarget(rtG1);renderer.clear();renderer.render(cena,cam);des();cena.background=fundo;
      for(const r of[1,2.5,5]){blur.uniforms.t.value=rtG1.texture;blur.uniforms.d.value.set(r*q/W,0);passe(blur,rtG2);
        blur.uniforms.t.value=rtG2.texture;blur.uniforms.d.value.set(0,r*q/H);passe(blur,rtG1);}
      passe(comp,rtA);
      passe(x.pintado===false?copia:kuw,x.alvo??null);
    }};
}

// Chão molhado: reflexo em baixa resolução, borrado (disco de 12 amostras) e misturado por rugosidade com ruído.
// pocas: [{x,z,r,cor,forca}] poças de luz (em coordenadas do mundo).
export function chaoMolhado(THREE,{largura=80,fundo=14,cor='#a83a78',res=[270,480],borrao=.022,reflexo=.55,pocas=[]}={}){
  const N=Math.max(1,pocas.length);
  const shader={name:'ChaoMolhado',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},
     base:{value:new THREE.Color(cor)},borrao:{value:borrao},reflexo:{value:reflexo},
     pP:{value:[...Array(N)].map((_,i)=>pocas[i]?new THREE.Vector3(pocas[i].x,pocas[i].z,pocas[i].r):new THREE.Vector3(0,0,0.001))},
     pC:{value:[...Array(N)].map((_,i)=>new THREE.Color(pocas[i]?.cor||'#000').multiplyScalar(pocas[i]?.forca??1))}},
    vertexShader:`uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 base;uniform float borrao,reflexo;uniform vec3 pP[${N}];uniform vec3 pC[${N}];varying vec4 vUv;varying vec3 vW;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
     float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
     void main(){float rug=.6+.8*vn(vW.xz*vec2(.9,1.6));vec2 uv=vUv.xy/vUv.w;vec3 r=vec3(0.);
      for(int i=0;i<12;i++){float a=float(i)*2.39996;float rr=sqrt(float(i)+.5)/3.5;vec2 o=vec2(cos(a)*.6,sin(a)*1.6)*rr*borrao*rug;r+=texture2D(tDiffuse,uv+o).rgb;}
      r/=12.;vec3 c=base;
      for(int i=0;i<${N};i++){float d=length((vW.xz-pP[i].xy)*vec2(1.,1.8))/pP[i].z;c+=pC[i]*exp(-d*d*2.);}
      c=mix(c,c*.55+r,reflexo*(1.15-rug*.35));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`};
  const f=new Reflector(new THREE.PlaneGeometry(largura,fundo),{textureWidth:res[0],textureHeight:res[1],shader,multisample:0});
  f.rotation.x=-Math.PI/2;return f;
}

// DOF real para close-up (BokehPass). Retorna o composer; chamar .render().
export function criarDOF(THREE,renderer,cena,cam,{foco=3,abertura=.02,maxBorrao=.02,W,H}={}){
  const c=new EffectComposer(renderer);if(W)c.setSize(W,H);
  c.addPass(new RenderPass(cena,cam));const b=new BokehPass(cena,cam,{focus:foco,aperture:abertura,maxblur:maxBorrao});c.addPass(b);c.addPass(new OutputPass());
  c.bokeh=b;return c;
}
