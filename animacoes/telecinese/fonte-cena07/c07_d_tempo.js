
// =====================================================================================
// TEMPOS. Para ajustar: mude MIN (duração mínima da batida), FO (onde a fala começa dentro da batida) ou D (duração da voz).
// Cada batida cresce para caber a fala + POS (reação depois da fala). t = tempo da página (t=0 → global 477.52).
// D: c06 e g34 são reais; as outras são ESTIMATIVAS (~2,3 palavras/s + folga) até a cota do Gemini voltar (EST).
// =====================================================================================
const D={h03:12.3,g34:4.91,h04:6.1,g35:4.7,v02:8.3,t02:1.6,v03:9.2,g36:3.9,c06:7.92,t03:3.0,g37:12.8,g38:4.3,g39:2.5};
const EST=['h03','h04','g35','v02','t02','v03','g36','t03','g37','g38','g39'];
const FO={h03:['b3',.5],g34:['b4',.8],h04:['b6',.6],g35:['b7',.4],v02:['b9',.4],t02:['b10',1.3],v03:['b13',.4],g36:['b16',1.3],c06:['b18',.5],t03:['b19',.4],g37:['b22',.6],g38:['b23',.8],g39:['b24',1.0]};
const MIN={b1:2.5,b2:3.5,b3:13,b4:7.5,b5:2.5,b6:6.5,b7:5.5,b8:4.5,b9:7.5,b10:3,b11:4.5,b12:5.5,b13:9.5,b14:3.5,b15:5.5,b16:5.5,b17:5,b18:10.5,b19:4,b20:3.5,b21:5.5,b22:12.5,b23:5.5,b24:4.5,b25:4.6};
const POS={b3:1.0,b4:1.0,b6:1.0,b7:1.2,b9:.8,b10:.9,b13:.9,b16:.9,b18:1.4,b19:.9,b22:1.0,b23:.9,b24:1.0};
const BAT=Object.keys(MIN).map(k=>{let d=MIN[k];for(const [id,[kb,o]] of Object.entries(FO))if(kb===k)d=Math.max(d,o+D[id]+(POS[k]||.8));return [k,+d.toFixed(2)];});
const B={},BF={};{let s=0;for(const [k,d] of BAT){B[k]=s;s+=d;BF[k]=s;}}
const FIM=BF.b25;
const F={};for(const [id,[kb,o]] of Object.entries(FO))F[id]=B[kb]+o;
function batida(t){for(const [k] of BAT)if(t<BF[k])return [k,t-B[k]];return ['b25',t-B.b25];}
const bt=(k,x=0)=>B[k]+x;
const DB=k=>BF[k]-B[k];
// boca: sem os trechos reais ainda, abre e fecha pelas palavras (pausa curta a cada ~5 palavras)
const fala=(t,id,amp=.32)=>{const a=F[id];if(t<a||t>a+D[id])return 0;const x=t-a;const e=Math.min(1,x/.06,(D[id]-x)/.06)*(((x%2.3)>2.05)?.15:1);
  return e*amp*(.45+.55*Math.abs(Math.sin(t*17.3)*Math.sin(t*7.1+1)));};
if(new URLSearchParams(location.search).get('tempos'))console.log(JSON.stringify({B:Object.fromEntries(Object.entries(B).map(([k,v])=>[k,+v.toFixed(2)])),FIM,F:Object.fromEntries(Object.entries(F).map(([k,v])=>[k,+(v+G0).toFixed(2)]))}));
