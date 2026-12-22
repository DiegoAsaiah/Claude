// Uso (na raiz do repo): ESTILO=det node base/captura.mjs animacoes/<nome>/index.html 1080 1920 8 30 ./quadros [tempos]
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(import.meta.url)('playwright');
const [,, pagina,W,H,dur,fps,out,only]=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('console',m=>console.log('pg:',m.text()));p.on('pageerror',e=>console.log('ERRO:',e.message));
await p.route('http://local/**',r=>{const f=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));r.fulfill({path:f,contentType:f.endsWith('.js')?'text/javascript':'text/html'})});
await p.goto(`http://local/${pagina}?w=${W}&h=${H}&estilo=${process.env.ESTILO||'stick'}&dur=${dur}${process.env.EXTRA||""}`);await p.waitForFunction('window.pronto',null,{timeout:120000});
fs.mkdirSync(out,{recursive:true});const ts=only?only.split(',').map(Number):[...Array(Math.round(dur*fps)).keys()].map(i=>i/fps);
let t0=Date.now();
for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.renderAt(t),ts[i]);await p.locator('canvas').screenshot({path:`${out}/f${String(i).padStart(4,'0')}.png`});}
console.log('quadros',ts.length,'ms/quadro',Math.round((Date.now()-t0)/ts.length));await b.close();
