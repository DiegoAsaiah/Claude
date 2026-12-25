// Visual cel/toon com contorno de tinta para cenas three.js.
// Uso: import {toonMat,contornar} from '../../base/toon-contorno.js';
//   const m=toonMat(THREE,'#9f82a5');            // material toon de 3 faixas
//   contornar(THREE,cena,{cor:'#1a1222',angulo:30}); // linhas escuras nas arestas de toda malha
// Malhas com userData.semContorno=true são ignoradas.
let grad=null;
export function toonMat(THREE,cor,{faixas=[.55,.8,1],emissivo=null,ei=1}={}){
  if(!grad){const d=new Uint8Array(faixas.map(f=>Math.round(f*255)));grad=new THREE.DataTexture(d,faixas.length,1,THREE.RedFormat);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;}
  const m=new THREE.MeshToonMaterial({color:cor,gradientMap:grad});if(emissivo){m.emissive=new THREE.Color(emissivo);m.emissiveIntensity=ei;}return m;}
export function contornar(THREE,raiz,{cor='#1a1222',angulo=30,opacidade=1}={}){
  const mat=new THREE.LineBasicMaterial({color:cor,transparent:opacidade<1,opacity:opacidade});const alvos=[];
  raiz.traverse(o=>{if(o.isMesh&&!o.userData.semContorno)alvos.push(o);});
  for(const o of alvos){const l=new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,angulo),mat);l.userData.semContorno=true;o.add(l);}
  return mat;}
