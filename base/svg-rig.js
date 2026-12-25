// svg-rig.js — rig 2D recortado que gera SVG (porta JS de testes/svgrig.py). Genérico.
// Cada Parte tem pivô (no espaço do pai), rotação em graus e um corpo SVG no próprio espaço (pivô em 0,0).
// Membros com limb() são tubos de ponta redonda com contorno: duas partes encadeadas dobram limpo na junta.
//   const tronco=new Parte('tronco',[0,-170]); const b=tronco.add(new Parte('upArm',[0,-95],limb(0,0,0,58,11,'#1c3d8c')));
//   const img=await svgImagem(rigSvg(raiz,500,1400,1),1080,1920); ctx.drawImage(img,0,0);
export class Parte{
  constructor(nome,pivo=[0,0],corpo='',rot=0,z=0,escala=[1,1]){Object.assign(this,{nome,pivo,corpo,rot,z,escala});this.filhos=[];}
  add(p){this.filhos.push(p);return p;}
  find(n){if(this.nome===n)return this;for(const c of this.filhos){const r=c.find(n);if(r)return r;}return null;}
  pose(ang){for(const k in ang){const p=this.find(k);if(p)p.rot=ang[k];}return this;}
  svg(){const fs=[...this.filhos].sort((a,b)=>a.z-b.z);const tr=fs.filter(c=>c.z<0).map(c=>c.svg()).join(''),fr=fs.filter(c=>c.z>=0).map(c=>c.svg()).join('');
    return `<g transform="translate(${this.pivo[0].toFixed(2)},${this.pivo[1].toFixed(2)}) rotate(${this.rot.toFixed(2)}) scale(${this.escala[0]},${this.escala[1]})">${tr}${this.corpo}${fr}</g>`;}
}
export function pontoMundo(raiz,nome,pt=[0,0]){
  const anda=(p,c)=>{if(p.nome===nome)return[...c,p];for(const f of p.filhos){const r=anda(f,[...c,p]);if(r)return r;}return null;};
  const ch=anda(raiz,[]);if(!ch)throw Error(nome);let[x,y]=pt;
  for(const p of ch.reverse()){x*=p.escala[0];y*=p.escala[1];const a=p.rot*Math.PI/180;[x,y]=[x*Math.cos(a)-y*Math.sin(a)+p.pivo[0],x*Math.sin(a)+y*Math.cos(a)+p.pivo[1]];}
  return[x,y];
}
export const limb=(x1,y1,x2,y2,w,cor,linha='#1a1020',lw=3)=>{const d=`M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}`;
  return `<path d="${d}" stroke="${linha}" stroke-width="${(w+2*lw).toFixed(1)}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${cor}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" fill="none"/>`;};
export const rigSvg=(raiz,x,y,esc=1,espelha=false,opac=1)=>`<g opacity="${opac}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${espelha?-esc:esc},${esc})">${raiz.svg()}</g>`;
// Ângulos (graus) de caminhada de perfil olhando para +x; fase em radianos.
export function anguloPasso(fase,{passada=24,joelho=38,braco=20,cotovelo=14}={}){
  const o={};for(const[l,ph]of[['L',fase],['R',fase+Math.PI]]){const sp=Math.sin(ph);o['thigh'+l]=-passada*sp;o['shin'+l]=6+joelho*Math.max(0,Math.sin(ph+1.2));
    o['upArm'+l]=braco*sp;o['loArm'+l]=-(cotovelo+8*Math.max(0,-sp));}
  o.bob=-3*Math.abs(Math.cos(fase));o.lean=2+Math.sin(fase);return o;
}
// Desenha um SVG (corpo sem a tag <svg>) e devolve uma Image pronta para drawImage.
export function svgImagem(corpo,W,H,defs=''){
  const doc=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${corpo}</svg>`;
  return new Promise((ok,erro)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=erro;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(doc);});
}
