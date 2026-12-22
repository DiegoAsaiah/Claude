// Atuação de "A noite em que a chuva parou" (1:43). Tempos em segundos do vídeo.
const piscadas=[2.1,5.3,8.6,13.6,19.9,25.1,31.4,34.8,39.2,44.9,56.2,61.7,66.4,72.0,82.9,86.0,91.4,95.6,98.3,101.4];
const keysArm=(lista)=>lista;
// braço esquerdo se debatendo na tentativa de correr (47–53 s)
const debateL=[],debateR=[];for(let x=47.1;x<53;x+=.7){const k=Math.round((x-47.1)/.7);debateL.push([x,k%2?'alto':'frente']);debateR.push([x+.35,k%2?'frente':'alto'])}

export function atuacao(t,tk){
 const blink=piscadas.some(b=>t>b&&t<b+.13)?.05:1;
 // caminhada (0–9.9 s), vista de frente
 const amp=tk(t,[[0,1],[9.2,1],[9.9,0]]);const ph=t*Math.PI*2*.95;
 const passo=v=>Math.max(0,v)*48*amp;
 let pes=[[0,-passo(Math.sin(ph))],[0,-passo(-Math.sin(ph))]];
 let bodyY=-Math.abs(Math.sin(ph))*10*amp,bodyX=Math.sin(ph)*9*amp;
 // tentando correr com os pés presos (47–53)
 const luta=t>46.9&&t<53.3?Math.sin(Math.min(1,(t-46.9)/.4)*Math.PI/2)*(t>52.8?(53.3-t)/.5:1):0;
 if(luta>0){bodyX+=Math.sin(t*8.5)*34*luta;bodyY+=Math.abs(Math.sin(t*8.5))*-14*luta;const tr=Math.sin(t*17)*5*luta;pes=[[0,-8*luta+tr],[0,-8*luta-tr]]}
 // pés soltando (76.4) e pulo (77.5–78.6) com aterrissagem
 if(t>76.3&&t<77.2){const u=(t-76.3)/.9;pes=[[0,-Math.max(0,Math.sin(u*Math.PI*2))*30],[0,-Math.max(0,-Math.sin(u*Math.PI*2))*30]]}
 if(t>77.5&&t<78.6){const u=(t-77.5)/1.1,a=Math.sin(u*Math.PI);pes=[[-30*a,-150*a],[10*a,-110*a]];bodyY=-20*a}
 if(t>=78.6&&t<79.6){const u=(t-78.6)/1;bodyY=Math.sin(Math.min(1,u*2.2)*Math.PI)*70*(1-u)}
 // respiração ofegante depois do susto
 const ofego=t>80.6&&t<88?tk(t,[[80.6,1],[86,1],[88,0]]):0;
 const faceY=tk(t,[[0,.26],[10.3,.26],[10.9,-.15],[12,0],[16.8,0],[17.6,-.2],[20.2,-.12],[21,0],[22.7,0],[23.2,.26],[27.8,.26],[28.4,0],[40.8,0],[41.5,.05],[43,.05],[44,0],[54,0],[54.6,.26],[67.8,.26],[68.1,.05],[69.4,.05],[69.7,.26],[75.9,.26],[76.4,-.05],[77,0],[88.6,0],[89.2,.3],[93,.3],[93.8,.26],[99.9,.26],[100.6,-.25],[103,-.25]]);
 const faceX=tk(t,[[0,0],[12,0],[12.8,.32],[13.9,.32],[14.6,-.3],[15.6,-.3],[16.2,0],[17.6,-.18],[20.2,-.18],[21,0],[40.8,0],[41.6,.32],[43.2,.32],[44,0],[47,0],[48,.2],[49,-.2],[50,.15],[51,0],[85.2,0],[86.1,.62],[88,.62],[88.6,0],[100.6,0],[101.5,.12]]);
 return{
  slouch:tk(t,[[0,1],[10.3,1],[11,0]]),
  shrug:tk(t,[[0,.15],[10.3,.15],[10.7,.8],[11.6,.3],[46.8,.3],[47.2,.6],[53,.6],[53.6,.3],[63.8,.3],[64.3,.55],[75.5,.55],[76.2,.1],[80.6,.5],[82,.2]]),
  shiver:0,bodyX,bodyY,pes,
  breathe:Math.sin(t*(ofego?7:2.3))*(.012+ofego*.03),
  roll:tk(t,[[0,.04],[10.3,.04],[11,0],[17.6,-.08],[20.2,-.06],[21,0],[47,0],[48,.1],[49,-.1],[50,.08],[51,-.06],[53.3,0],[64.2,0],[64.6,.07],[75.5,.07],[76,0],[77.5,0],[78,-.3],[78.6,-.1],[79.4,0],[86.1,.1],[88,.1],[88.6,0],[94.5,0],[95.2,.08],[99.8,.08],[100.6,0]])+Math.sin(t*1.3)*.015,
  nod:t>94.6&&t<95.1?Math.sin((t-94.6)/.5*Math.PI):0,
  faceX,faceY,
  pupX:faceX*1.6+tk(t,[[0,0],[36,0],[36.6,.5],[40.5,.5],[41,0]]),
  pupY:Math.max(-.8,Math.min(.6,faceY*2.2)),
  eyeOpen:tk(t,[[0,.62],[10.3,.62],[10.6,1],[22.6,1],[23.1,1],[36,.9],[36.6,1],[46.8,1],[47.2,.45],[53,.45],[53.5,.9],[64.2,.85],[64.6,.7],[75.4,.7],[75.8,1],[80.3,1],[80.5,.2],[80.9,1],[85,.85],[89.3,1],[93,.9],[94.5,.8],[100.4,.8],[101,.95]])*blink,
  browSad:tk(t,[[0,0],[56,0],[60,.6],[64.2,.6],[64.6,1],[75.4,1],[76,.3],[82,.6],[86,.6],[89,.1],[94,0]]),
  browDet:tk(t,[[0,1],[10.3,1],[10.7,0],[46.8,0],[47.2,1],[53,1],[53.5,0],[76.2,0],[76.6,1],[78.8,1],[79.4,0]]),
  browUp:tk(t,[[0,0],[10.4,0],[10.8,1],[13,.7],[16,.3],[22.6,.3],[23.1,1],[26.5,1],[28.4,.6],[36,.6],[36.5,1],[40.5,1],[46.5,.5],[54,.5],[55.5,1],[60,.6],[64,.2],[80.3,.2],[80.5,1],[84,.6],[85,.5],[86.3,1],[88.6,.6],[89.3,1],[92.5,.6],[94,.2]]),
  mCurve:tk(t,[[0,-.65],[10.3,-.65],[10.8,0],[23,0],[23.5,-.1],[54,-.1],[56,-.35],[64.2,-.35],[64.6,-.6],[75.4,-.6],[76,0],[82,-.2],[89.3,0],[92.3,.15],[93.5,0],[94.4,0],[95,.75],[99.8,.75],[100.6,.4],[101.5,.55]]),
  mOpen:tk(t,[[0,0],[10.4,0],[10.7,.55],[11.6,.1],[12.2,0],[23,0],[23.3,.3],[23.9,0],[36.2,0],[36.6,.6],[37.6,.25],[38.4,0],[46.8,0],[47.3,.18],[53,.18],[53.4,0],[80.3,0],[80.5,.7],[81.2,.4]])+ofego*(.25+Math.sin(t*7)*.15)+(t>89.3&&t<90.2?Math.sin((t-89.3)/.9*Math.PI)*.35:0),
  hood:0,
  armR:keysArm([[0,'cel'],[17.2,'cel'],[22.6,'cel'],[27.9,'cel'],[28.5,'orelha'],[46.7,'orelha'],...debateR,[53.4,'rest'],[54.1,'cel'],[75.9,'cel'],[76.5,'rest'],[77.3,'rest'],[77.7,'frente'],[78.7,'frente'],[79.6,'rest'],[93.2,'rest'],[93.9,'cel'],[100,'cel'],[100.7,'rest']]),
  armL:keysArm([[0,'cel2'],[10.4,'cel2'],[11.2,'rest'],[17,'rest'],[17.9,'toca'],[19.8,'toca'],[20.6,'rest'],[46.7,'rest'],...debateL,[53.4,'rest'],[64,'rest'],[64.5,'cel2'],[75.9,'cel2'],[76.5,'rest'],[77.3,'rest'],[77.7,'alto'],[78.7,'alto'],[79.6,'rest']]),
  modeL:(t<10.9||(t>64.3&&t<76.2))?'grip':(t>17.6&&t<20.3)?'palma':'relax',
  modeR:'grip',prefR:.6,prefL:.6,
  cel:t<100.5?1:Math.max(0,1-(t-100.5)/.3),celRot:t>28.3&&t<46.8?-.25:0,
  celTela:(t>22.6&&t<28)?((Math.floor(t*3)%2)?'#36c27a':'#1d7a4a'):'#45709a',
  celLuz:Math.max(0,Math.min(1,(faceY-.08)/.15))*(t<100.5?1:0)+((t>22.6&&t<28)?.6:0),
  suor:tk(t,[[0,0],[46.5,0],[47.5,1],[80,1],[82,.6],[88,0]]),
  vapor:-1,gotaLado:-1,
  gota:t>19.05&&t<19.6?.3+.7*(t-19.05)/.55:-1
 }}

// O "eu do futuro" no reflexo da poça: capuz, barba, sorriso calmo.
export function atuacaoVelho(t,tk){
 const blink=(t>91.2&&t<91.34)?.05:1;
 return{slouch:0,shrug:.1,shiver:0,bodyX:0,breathe:Math.sin(t*2)*.01,roll:.05,nod:0,faceX:.05,faceY:-.05,pupX:0,
  eyeOpen:.62*blink,browSad:0,browDet:0,browUp:.2,pupY:-.2,mCurve:tk(t,[[89,.1],[90.6,.85]]),mOpen:0,hood:1,
  armL:[[0,'bolso']],armR:[[0,'bolso']],modeL:'hidden',modeR:'hidden',vapor:-1,gota:-1}
}

// Motorista congelado olhando o celular (ele não se mexe: o tempo dele parou).
export function atuacaoMotorista(t,tk){
 return{slouch:.6,shrug:.2,shiver:0,bodyX:0,breathe:0,roll:-.04,nod:0,faceX:.1,faceY:.28,pupX:.1,pupY:.6,eyeOpen:.7,browSad:0,browDet:.2,browUp:0,mCurve:.1,mOpen:0,hood:0,
  armL:[[0,'cel2']],armR:[[0,'cel']],modeL:'grip',modeR:'grip',prefR:.6,cel:1,celLuz:1.3,celTela:'#6fa8dc',vapor:-1,gota:-1}
}
