// Uso (na raiz do repo): ESTILO=det node base/captura.mjs animacoes/<nome>/index.html 1080 1920 8 30 ./quadros [tempos]
// Opções: JPG=1 grava em jpeg (mais rápido, com TELA=1); TELA=1 fotografa a página inteira (com textos/HTML por cima); INI=n FIM=m renderiza só esses quadros (para dividir em vários processos).
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(import.meta.url)('playwright');
const [,, pagina,W,H,dur,fps,out,only]=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('console',m=>console.log('pg:',m.text()));p.on('pageerror',e=>console.log('ERRO:',e.message));
await p.route('http://local/**',r=>{const f=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));const ext=f.split('.').pop();r.fulfill({path:f,contentType:({js:'text/javascript',mjs:'text/javascript',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',css:'text/css'})[ext]||'text/html'})});
await p.goto(`http://local/${pagina}?w=${W}&h=${H}&estilo=${process.env.ESTILO||'stick'}&dur=${dur}${process.env.EXTRA||""}`);await p.waitForFunction('window.pronto',null,{timeout:120000});
fs.mkdirSync(out,{recursive:true});const N=Math.round(dur*fps),ini=+(process.env.INI||0),fim=Math.min(+(process.env.FIM||N),N);
const ts=only?only.split(',').map(Number):[...Array(fim-ini).keys()].map(i=>(i+ini)/fps);const idx=i=>only?i:i+ini;
let t0=Date.now();
for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.renderAt(t),ts[i]);const arq=`${out}/f${String(idx(i)).padStart(4,'0')}.png`;if(process.env.TELA)await p.screenshot(process.env.JPG?{path:arq.replace('.png','.jpg'),type:'jpeg',quality:96}:{path:arq});else await p.locator('canvas').first().screenshot({path:arq});}
console.log('quadros',ts.length,'ms/quadro',Math.round((Date.now()-t0)/ts.length));await b.close();
