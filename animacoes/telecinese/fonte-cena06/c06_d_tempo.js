
// =====================================================================================
// TEMPOS: durações reais das vozes (audio/tempos-parte5.json) e BATIDAS do plano.
// Cada batida tem o mínimo do plano e cresce para caber a fala + ≥0,8 s de reação. t = tempo da página (t=0 → global 318.55).
// =====================================================================================
const D={g25:6.4,g26:2.247,g27:6.504,g28:2.273,g29:4.389,g30a:6.949,g30b:8.647,g30c:11.363,g31:6.06,g32:8.385,g33:4.624,h01:10.188,h02:1.881,v01:5.042};
// onde cada fala começa dentro da sua batida
const FO={g25:['b3',.3],g26:['b4',.9],g27:['b6',.6],g28:['b7',1.0],g29:['b8',1.0],g30a:['b10',.6],g30b:['b11',.3],g30c:['b12',.3],v01:['b15',2.0],h01:['b17',1.4],g31:['b18',.4],h02:['b21',2.2],g32:['b23',.3],g33:['b24',.5]};
const MIN={b1:2.5,b2:4,b3:6.5,b4:4.5,b5:5,b6:6.5,b7:5.5,b8:6,b9:1,b10:7.5,b11:9,b12:9.5,b13:2.5,b14:7,b15:7,b16:3.5,b17:9.5,b18:7,b19:7,b20:6,b21:4,b22:6,b23:8,b24:6,b25:3.5};
const POS={b3:1.0,b4:1.3,b6:1.0,b7:1.0,b8:.6,b10:.85,b11:.85,b12:.95,b15:1.0,b17:.8,b18:.85,b21:1.0,b23:.85,b24:.85}; // reação depois da fala (b8: a transição b9 continua a reação)
const BAT=Object.keys(MIN).map(k=>{let d=MIN[k];for(const [id,[kb,o]] of Object.entries(FO))if(kb===k)d=Math.max(d,o+D[id]+(POS[k]||.8));return [k,+d.toFixed(2)];});
const B={},BF={};{let s=0;for(const [k,d] of BAT){B[k]=s;s+=d;BF[k]=s;}}
const FIM=BF.b25;
const F={};for(const [id,[kb,o]] of Object.entries(FO))F[id]=B[kb]+o;
function batida(t){for(const [k] of BAT)if(t<BF[k])return [k,t-B[k]];return ['b25',t-B.b25];}
const bt=(k,x=0)=>B[k]+x;
const DB=k=>BF[k]-B[k];
// boca: segue os trechos de fala reais (segs) do arquivo
const SEGS={g25:[[0,.943],[1.171,1.979],[2.343,4.278],[4.425,4.642],[4.772,6.4]],g26:[[0,.688],[.837,2.247]],g27:[[0,2.017],[2.413,2.673],[2.808,3.2],[3.611,4.742],[4.847,6.504]],
  g28:[[0,.885],[1.486,2.273]],g29:[[0,2.302],[2.599,4.389]],v01:[[.276,.571],[1.004,2.104],[2.469,4.715]],h01:[[.267,.914],[1.018,2.782],[2.888,3.018],[3.12,3.205],[3.699,4.472],[4.937,7.284],[7.49,8.221],[8.617,9.83]],h02:[[.198,1.593]]};
const fala=(t,id,amp=.32)=>{const a=F[id];if(t<a||t>a+D[id])return 0;const x=t-a;const sg=SEGS[id]||[[0,D[id]]];let e=0;for(const [s0,s1] of sg)if(x>s0&&x<s1)e=Math.min(1,(x-s0)/.06,(s1-x)/.06);
  return e*amp*(.45+.55*Math.abs(Math.sin(t*17.3)*Math.sin(t*7.1+1)));};
if(new URLSearchParams(location.search).get('tempos'))console.log(JSON.stringify({B,FIM,F:Object.fromEntries(Object.entries(F).map(([k,v])=>[k,+(v+G0).toFixed(2)]))}));
