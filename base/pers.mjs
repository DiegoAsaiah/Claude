// Uso (na raiz do repo): node base/pers.mjs det animacoes/<nome>/atuacao.js 0.5,2,4 ./saida/pose
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(import.meta.url)('playwright');const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const [,,estilo,atu,ts,out]=process.argv;const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));
await p.route('http://local/**',r=>{const f=path.join(root,new URL(r.request().url()).pathname);r.fulfill({path:f,contentType:f.endsWith('.js')?'text/javascript':'text/html'})});
await p.goto('http://local/base/blank.html');
const urls=await p.evaluate(async([e,a,ts])=>{const m=await import('/base/personagem-2d.js');const A=await import('/'+a);const P=m.criaPersonagem(e,A.atuacao);const r=[];for(const t of ts){P.desenha(t);const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.fillStyle='#556';g.fillRect(0,0,512,1024);g.drawImage(P.canvas,0,0,512,1024);r.push(c.toDataURL())}return r},[estilo,atu,ts.split(',').map(Number)]);
urls.forEach((u,i)=>fs.writeFileSync(`${out}-${i}.png`,Buffer.from(u.split(',')[1],'base64')));await b.close();
