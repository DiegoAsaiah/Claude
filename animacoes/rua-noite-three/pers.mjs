import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(import.meta.url)('playwright');const root=path.dirname(new URL(import.meta.url).pathname);
const [,,estilo,ts,out]=process.argv;const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));
await p.route('http://local/**',r=>{const f=path.join(root,new URL(r.request().url()).pathname);r.fulfill({path:f,contentType:f.endsWith('.js')?'text/javascript':'text/html'})});
await p.goto('http://local/blank.html');
const urls=await p.evaluate(async([e,ts])=>{const m=await import('/personagem.js');const P=m.criaPersonagem(e);const r=[];for(const t of ts){P.desenha(t);const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.fillStyle='#556';g.fillRect(0,0,512,1024);g.drawImage(P.canvas,0,0,512,1024);r.push(c.toDataURL())}return r},[estilo,ts.split(',').map(Number)]);
urls.forEach((u,i)=>fs.writeFileSync(`${out}-${i}.png`,Buffer.from(u.split(',')[1],'base64')));await b.close();
