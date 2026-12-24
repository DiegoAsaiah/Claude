
// =====================================================================================
// TEMPOS. MIN = duração mínima da batida; FO = [batida, onde a fala começa nela]; D = duração real (audio/vozes-ai-studio.json).
// A batida cresce para caber a fala + POS. t = tempo da página (t=0 → global 739.97).
// =====================================================================================
const D={g51:5.64,l04:1.28,t04:.73,l05:4.57,g52:6.82,v05:6.19,c08:4.41,g53:4.96,g54:5.56};
const FO={g51:['b2',.5],l04:['b3',2.6],t04:['b4',1.0],l05:['b5',.5],g52:['b7',.5],v05:['b9',.6],c08:['b12',.6],g53:['b13',.5],g54:['b14',.5]};
const MIN={b1:4,b2:6.5,b3:4,b4:3,b5:6,b6:7,b7:8,b8:3,b9:7.5,b10:3,b11:5,b12:5.5,b13:11.2,b14:7.5,b15:4.2};
const POS={b2:.6,b3:.5,b4:1.2,b5:.9,b7:.8,b9:.8,b12:.6,b13:4.5,b14:1.0};
const BAT=Object.keys(MIN).map(k=>{let d=MIN[k];for(const [id,[kb,o]] of Object.entries(FO))if(kb===k)d=Math.max(d,o+D[id]+(POS[k]||.8));return [k,+d.toFixed(2)];});
const B={},BF={};{let s=0;for(const [k,d] of BAT){B[k]=s;s+=d;BF[k]=s;}}
const FIM=BF.b15;
const F={};for(const [id,[kb,o]] of Object.entries(FO))F[id]=B[kb]+o;
function batida(t){for(const [k] of BAT)if(t<BF[k])return [k,t-B[k]];return ['b15',t-B.b15];}
const bt=(k,x=0)=>B[k]+x;
const DB=k=>BF[k]-B[k];
const fala=(t,id,amp=.32)=>{const a=F[id];if(t<a||t>a+D[id])return 0;const x=t-a;const e=Math.min(1,x/.06,(D[id]-x)/.06)*(((x%2.3)>2.05)?.15:1);
  return e*amp*(.45+.55*Math.abs(Math.sin(t*17.3)*Math.sin(t*7.1+1)));};
if(new URLSearchParams(location.search).get('tempos'))console.log(JSON.stringify({B:Object.fromEntries(Object.entries(B).map(([k,v])=>[k,+(v+G0).toFixed(2)])),FIM,F:Object.fromEntries(Object.entries(F).map(([k,v])=>[k,+(v+G0).toFixed(2)]))}));
