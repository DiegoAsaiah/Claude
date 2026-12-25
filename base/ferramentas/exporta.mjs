// Exportação final do vídeo inteiro a partir das páginas de cena (mesma linha do tempo do player revisao/index.html).
// Uso (na raiz do repo):
//   node base/ferramentas/exporta.mjs quadros <pasta>          -> renderiza todos os quadros JPG (4 processos, retoma de onde parou)
//   node base/ferramentas/exporta.mjs audio <pasta>            -> mixa vozes (FALAS) + trilhas (TRILHAS) e normaliza a -14 LUFS / -1 dBTP
//   node base/ferramentas/exporta.mjs monta <pasta> <saida.mp4> -> junta quadros + áudio (H.264 high CRF 18, AAC 192k, faststart)
//   node base/ferramentas/exporta.mjs worker <parte> <g0> <g1> <pasta>   (interno)
// CEN/ARQ/FIM/FALAS/TRILHAS e o efeito REW (39,2–40,4 s) são lidos/copiados de revisao/index.html.
// Outro projeto (estúdio vertical): PROJ=animacoes/<projeto> [ESTUDIO=<.../index.html>] W=1080 H=1920 REW=0.
//   Com PROJ: estúdio padrão = PROJ/revisao-<projeto>/index.html; áudio = PROJ/audio/vozes/<id>.mp3 (FALAS) + stem_parteN.mp3 e musica_parteN.mp3 no início de cada parte.
import {createRequire} from 'module';import fs from 'fs';import path from 'path';import {spawn,execFileSync} from 'child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const PROJ=process.env.PROJ||'animacoes/telecinese';const ESTUDIO=process.env.ESTUDIO||(process.env.PROJ?`${PROJ}/revisao-${path.basename(PROJ)}/index.html`:'revisao/index.html');
const html=fs.readFileSync(path.join(root,ESTUDIO),'utf8');
const pega=n=>eval(html.match(new RegExp('const '+n+'=(\\[.*?\\]);'))[1]);
const CEN=pega('CEN'),ARQ=pega('ARQ'),FIM=pega('FIM');
const FALAS=eval(html.match(/const FALAS=(\[\[.*?\]\])\.map/)[1]);
const TRI_INI=process.env.PROJ?CEN.map(c=>c[1]):eval(html.match(/const TRILHAS=(\[.*?\])\.map/)[1]);
const REW=process.env.REW!==undefined?process.env.REW!=='0':!process.env.PROJ;
const FPS=30,W=+(process.env.W||1920),H=+(process.env.H||1080),DUR=+(process.env.CORTE||FIM[FIM.length-1]),N=Math.round(DUR*FPS);
const [,,cmd,...a]=process.argv;
// quadro global g mostra o tempo t=g/FPS; rebobinar como no player
const mapa=g=>{let t=g/FPS,rw=false;if(REW&&t>=39.2&&t<40.4){rw=true;t=39-(t-39.2)/1.2*6;}let i=0;while(i<CEN.length-1&&t>=CEN[i+1][1])i++;return {i,lt:t-CEN[i][1],rw};};
const nome=(d,g)=>`${d}/f${String(g).padStart(5,'0')}.jpg`;

if(cmd==='worker'){
 const [parte,g0,g1,out]=[+a[0],+a[1],+a[2],a[3]];
 const {chromium}=createRequire(import.meta.url)('playwright');
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERRO:',e.message));
 await p.route('http://local/**',r=>{const f=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));const ext=f.split('.').pop();r.fulfill({path:f,contentType:({js:'text/javascript',mjs:'text/javascript',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',css:'text/css'})[ext]||'text/html'})});
 const dur=FIM[parte]-CEN[parte][1];
 await p.goto(`http://local/${PROJ}/${ARQ[parte]}.html?w=${W}&h=${H}&dur=${dur}`);await p.waitForFunction('window.pronto',null,{timeout:300000});
 await p.evaluate(()=>{const d=document.createElement('div');d.id='__rew';d.textContent='◀◀ REW';d.style.cssText='position:fixed;right:18px;top:15px;font:600 33px system-ui,sans-serif;color:#fff;text-shadow:0 0 9px #000;display:none;z-index:99999';document.body.appendChild(d);});
 let rwAt=false;
 for(let g=g0;g<g1;g++){const f=nome(out,g);if(fs.existsSync(f)&&fs.statSync(f).size>0)continue;const m=mapa(g);if(m.i!==parte)throw new Error('quadro fora da parte '+g);
  if(m.rw!==rwAt){rwAt=m.rw;await p.evaluate(r=>{document.documentElement.style.filter=r?'saturate(.6) contrast(1.3) hue-rotate(-10deg)':'';document.getElementById('__rew').style.display=r?'block':'none';},rwAt);}
  await p.evaluate(t=>window.renderAt(t),m.lt);await p.screenshot({path:f+'.tmp',type:'jpeg',quality:95});fs.renameSync(f+'.tmp',f);}
 await b.close();process.exit(0);
}
if(cmd==='quadros'){
 const out=path.resolve(a[0]);fs.mkdirSync(out,{recursive:true});const BLOCO=450,jobs=[];
 let g=0;while(g<N){const i=mapa(g).i;let e=g;while(e<N&&mapa(e).i===i&&e-g<BLOCO)e++;jobs.push([i,g,e]);g=e;}
 console.log('quadros',N,'blocos',jobs.length);let feitos=0,falhas=0;
 const roda=j=>new Promise(ok=>{const c=spawn('node',[new URL(import.meta.url).pathname,'worker',...j.map(String),out],{cwd:root,stdio:['ignore','inherit','inherit']});c.on('exit',code=>{if(code)falhas++;feitos++;console.log(new Date().toISOString(),'bloco',j.join(' '),'saída',code,`${feitos}/${jobs.length}`);ok();});});
 const fila=jobs.slice();await Promise.all([...Array(+(process.env.PROC||4))].map(async()=>{while(fila.length)await roda(fila.shift());}));
 const falta=[...Array(N).keys()].filter(g=>!fs.existsSync(nome(out,g)));console.log('faltando',falta.length,'falhas',falhas);process.exit(falta.length?1:0);
}
if(cmd==='audio'){
 const out=path.resolve(a[0]);const au=n=>path.join(root,'animacoes/telecinese/audio/AUDIO_'+n);
 const pa=n=>path.join(root,PROJ,'audio',n);
 const cl=process.env.PROJ?[...FALAS.map(([n,t])=>[pa('vozes/'+n+'.mp3'),t]),...TRI_INI.flatMap((t,k)=>['stem','musica'].map(n=>[pa(`${n}_parte${k+1}.mp3`),t]))]:[...FALAS.map(([n,t])=>[au(n+'.mp3'),t]),...TRI_INI.map((t,k)=>[fs.existsSync(au(`sfx_parte${k+1}.wav`))?au(`sfx_parte${k+1}.wav`):au(`sfx_parte${k+1}.mp3`),t])];
 const args=['-y','-v','error'];cl.forEach(([f])=>args.push('-i',f));
 const fc=cl.map(([,t],k)=>`[${k}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(t*1000)}:all=1[a${k}]`).join(';')+';'+cl.map((_,k)=>`[a${k}]`).join('')+`amix=inputs=${cl.length}:normalize=0:dropout_transition=0,apad,atrim=0:${DUR},afade=t=out:st=${DUR-0.3}:d=0.3[m]`;
 execFileSync('ffmpeg',[...args,'-filter_complex',fc,'-map','[m]','-c:a','pcm_s24le',out+'/mix.wav'],{stdio:'inherit',maxBuffer:1e9});
 const js=JSON.parse((execFileSync('sh',['-c',`ffmpeg -hide_banner -i "${out}/mix.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p'`])).toString());
 execFileSync('ffmpeg',['-y','-v','error','-i',out+'/mix.wav','-af',`loudnorm=I=-14:TP=-2:LRA=11:measured_I=${js.input_i}:measured_TP=${js.input_tp}:measured_LRA=${js.input_lra}:measured_thresh=${js.input_thresh}:offset=${js.target_offset},aresample=48000`,'-c:a','pcm_s24le',out+'/mix_ln.wav'],{stdio:'inherit'});
 // o AAC sobe o pico ~3 dB: limitador a -4 dBFS (2x, com sobreamostragem) e +1,2 dB para voltar a ~-14 LUFS
 execFileSync('ffmpeg',['-y','-v','error','-i',out+'/mix_ln.wav','-af','volume=1.2dB,alimiter=limit=0.63:attack=1:release=50:level=false,aresample=192000,alimiter=limit=0.63:level=false,aresample=48000','-c:a','pcm_s24le',out+'/mix_norm.wav'],{stdio:'inherit'});
 console.log('mix pronto',cl.length,'clipes');
}
if(cmd==='monta'){
 const out=path.resolve(a[0]),saida=path.resolve(a[1]);fs.mkdirSync(path.dirname(saida),{recursive:true});
 execFileSync('ffmpeg',['-y','-v','error','-stats','-framerate',String(FPS),'-start_number','0','-i',out+'/f%05d.jpg','-i',out+'/mix_norm.wav','-map','0:v','-map','1:a','-c:v','libx264','-profile:v','high','-preset','slow','-crf','18','-pix_fmt','yuv420p','-r',String(FPS),'-c:a','aac','-b:a','192k','-t',String(DUR),'-movflags','+faststart',saida],{stdio:'inherit'});
}
