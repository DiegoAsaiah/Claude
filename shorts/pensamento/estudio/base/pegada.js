// pegada.js · segurar objetos com a mão do personagem-3d SEM atravessar.
// A mão do rig: eixo y local aponta para o punho (os dedos saem para −y), z = frente da palma; os dedos dobram para +z.
// Uso (depois de P.anima(t)):
//   const {q,punho}=poseMao(C,u,n,f,ofs)  → orientação da mão (mundo) e onde o punho tem que ficar (alvo do braço)
//   ajustaMao(mao,q)                       → gira a mão (dobra o punho) para essa orientação
//   fechaDedos(mao,obj,h,obst)             → dobra cada falange até encostar no objeto (caixa de meia-medida h) e para
//   folga(mao,obj,h,obst)                  → menor distância entre dedos/palma e o objeto (negativo = atravessou)
import * as THREE from 'three';
const _v=new THREE.Vector3(),_w=new THREE.Vector3(),_q=new THREE.Quaternion(),_m=new THREE.Matrix4();
// distância com sinal de um ponto (no espaço local da caixa centrada na origem) até a caixa de meia-medida h
function sdCaixa(p,h){const qx=Math.abs(p.x)-h[0],qy=Math.abs(p.y)-h[1],qz=Math.abs(p.z)-h[2];
  const ox=Math.max(qx,0),oy=Math.max(qy,0),oz=Math.max(qz,0);return Math.hypot(ox,oy,oz)+Math.min(Math.max(qx,qy,qz),0);}
// obstáculos: esferas do corpo (cabeça, bochechas...) dadas como malhas com SphereGeometry
function sdObst(pw,obst){let d=1e9;for(const o of obst){const r=o.geometry.parameters.radius;o.updateWorldMatrix(true,false);_v.copy(pw);o.worldToLocal(_v);
  const s=o.getWorldScale(_w);const k=Math.min(s.x,s.y,s.z);d=Math.min(d,(_v.length()-r)*k);}return d;}
// distância (mundo) de um ponto até o objeto
function sdObj(pw,obj,h){obj.updateWorldMatrix(true,false);_v.copy(pw);obj.worldToLocal(_v);const s=obj.getWorldScale(_w);return sdCaixa(_v,h)*Math.min(s.x,s.y,s.z);}
// cápsulas de um dedo (cada falange: do pivô até −L no y local), com raio
function capsulas(d){const out=[];const js=[d,...(d.userData.segs||[])];for(const j of js){const f=j.children.find(c=>c.isMesh&&c.geometry.type==='CapsuleGeometry');if(!f)continue;
  out.push({j,L:f.geometry.parameters.height??f.geometry.parameters.length,r:f.geometry.parameters.radius});}return out;}
function folgaCaps(caps,desde,obj,h,obst,escala){let m=1e9;for(let k=desde;k<caps.length;k++){const c=caps[k];c.j.updateWorldMatrix(true,false);
  for(let i=0;i<=6;i++){const pw=c.j.localToWorld(_v.set(0,-c.L*i/6,0)).clone();const r=c.r*escala;
    m=Math.min(m,sdObj(pw,obj,h)-r);if(obst&&obst.length)m=Math.min(m,sdObst(pw,obst)-r);}
  const ponta=c.j.localToWorld(_v.set(0,-c.L-c.r,0)).clone();m=Math.min(m,sdObj(ponta,obj,h),obst&&obst.length?sdObst(ponta,obst):1e9);}return m;}
const dedosDe=m=>m.children.filter(c=>c.userData&&c.userData.segs&&c.position.y<-.05);
const polegarDe=m=>m.children.find(c=>c.userData&&c.userData.segs&&c.position.y>=-.05);
// orientação da mão para segurar um objeto chato (celular): C = centro do objeto (mundo); u = eixo comprido; n = para onde a FRENTE (tela) olha;
// f = para onde os dedos devem apontar (aprox.); ofs = centro do objeto no espaço da mão (padrão: costas do celular apoiadas na palma)
export function poseMao(C,u,n,f,ofs=new THREE.Vector3(0,-.0275,.038)){
  const Z=n.clone().normalize(),Y=f.clone().negate();Y.addScaledVector(Z,-Y.dot(Z)).normalize();const X=new THREE.Vector3().crossVectors(Y,Z);
  const q=new THREE.Quaternion().setFromRotationMatrix(_m.makeBasis(X,Y,Z));
  const punho=C.clone().sub(ofs.clone().applyQuaternion(q));return {q,punho,X,Y,Z};}
export function ajustaMao(mao,qMundo){mao.parent.updateWorldMatrix(true,false);mao.parent.getWorldQuaternion(_q);mao.quaternion.copy(_q.invert().multiply(qMundo));mao.updateMatrixWorld(true);}
// põe o objeto na mão (filho da mão) com o eixo comprido u e a frente n (mundo) e o centro em ofs (espaço da mão)
export function colocaNaMao(mao,obj,u,n,ofs=new THREE.Vector3(0,-.0275,.038)){if(obj.parent!==mao)mao.add(obj);
  const Z=n.clone().normalize(),Y=u.clone();Y.addScaledVector(Z,-Y.dot(Z)).normalize();const X=new THREE.Vector3().crossVectors(Y,Z);
  const qo=new THREE.Quaternion().setFromRotationMatrix(_m.makeBasis(X,Y,Z));mao.updateWorldMatrix(true,false);mao.getWorldQuaternion(_q);
  obj.quaternion.copy(_q.clone().invert().multiply(qo));obj.position.copy(ofs);obj.updateMatrixWorld(true);}
// fecha os dedos em volta do objeto: cada falange dobra em passos pequenos até encostar (folga ≤ margem) e volta um passo
export function fechaDedos(mao,obj,h,obst=[],{margem=.0008,max=[1.6,1.75,1.4],passo=.02,polegar=true}={}){
  const escala=mao.getWorldScale(new THREE.Vector3()).x;
  for(const d of [...dedosDe(mao),...(polegar?[polegarDe(mao)]:[])]){if(!d)continue;const js=[d,...d.userData.segs],caps=capsulas(d);
    js.forEach(j=>j.rotation.x=0);d.updateMatrixWorld(true);
    js.forEach((j,k)=>{const lim=max[Math.min(k,max.length-1)];let a=0;
      while(a<lim){j.rotation.x=-(a+passo);d.updateMatrixWorld(true);if(folgaCaps(caps,k,obj,h,obst,escala)<margem)break;a+=passo;}
      j.rotation.x=-a;d.updateMatrixWorld(true);});}
}
// menor folga entre a mão (palma + dedos + polegar) e o objeto / obstáculos (mundo, em metros). Negativo = atravessou.
export function folga(mao,obj,h,obst=[]){const escala=mao.getWorldScale(new THREE.Vector3()).x;let m=1e9,mo=1e9;
  for(const d of [...dedosDe(mao),polegarDe(mao)]){if(!d)continue;const caps=capsulas(d);m=Math.min(m,folgaCaps(caps,0,obj,h,[],escala));if(obst.length)mo=Math.min(mo,folgaCaps(caps,0,{updateWorldMatrix(){},worldToLocal:v=>v.set(9,9,9),getWorldScale:v=>v.set(1,1,1)},[1e-3,1e-3,1e-3],obst,escala));}
  // palma (elipsoide): amostra a superfície e mede até o objeto
  const palma=mao.children.find(c=>c.isMesh&&c.geometry.type==='SphereGeometry');
  if(palma){palma.updateWorldMatrix(true,false);for(let i=0;i<60;i++){const th=Math.acos(1-2*(i+.5)/60),ph=i*2.39996;const p=palma.localToWorld(_v.set(Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th))).clone();m=Math.min(m,sdObj(p,obj,h));}}
  // o próprio objeto contra os obstáculos (cantos e meio das faces)
  let oo=1e9;if(obst.length){obj.updateWorldMatrix(true,false);for(const sx of [-1,0,1])for(const sy of [-1,-.5,0,.5,1])for(const sz of [-1,1]){const p=obj.localToWorld(_v.set(sx*h[0],sy*h[1],sz*h[2])).clone();oo=Math.min(oo,sdObst(p,obst));}}
  return {mao:m,maoObst:mo,objObst:oo};}
