// =====================================================================================
// TEMPOS. MIN = duração mínima da batida; FO = [batida, onde a fala começa nela]; D = duração real (audio/vozes-ai-studio.json).
// t = tempo da página (t=0 → global 826.31). Frases (silencedetect): g55 0–2.34 · 3.08–5.90 · 6.44–7.31 · 8.05–8.62; g56 0–.83 · 1.75–2.85;
// g57 0–1.86 · 2.65–3.78 · 4.36–5.68 · 6.24–6.65 · 7.26–7.99.
// =====================================================================================
const D={g55:8.62,g56:2.85,g57:7.99};
const FO={g55:['b2',0],g56:['b6',0],g57:['b9',0]};
const MIN={b1:1.0,b2:3.0,b3:3.4,b4:2.2,b5:2.8,b6:3.0,b7:2.2,b8:1.4,b9:5.7,b10:2.8,b11:20};
const BAT=Object.entries(MIN);
const B={},BF={};{let s=0;for(const [k,d] of BAT){B[k]=+s.toFixed(3);s+=d;BF[k]=+s.toFixed(3);}}
const FIM=BF.b11;            // 47.5
const FINAL0=B.b11;          // tela final (YouTube end screen) começa aqui: 27.5 → global 853.81
const F={};for(const [id,[kb,o]] of Object.entries(FO))F[id]=B[kb]+o;
function batida(t){for(const [k] of BAT)if(t<BF[k])return [k,t-B[k]];return ['b11',t-B.b11];}
const bt=(k,x=0)=>B[k]+x;
const DB=k=>BF[k]-B[k];
if(new URLSearchParams(location.search).get('tempos'))console.log(JSON.stringify({B:Object.fromEntries(Object.entries(B).map(([k,v])=>[k,+(v+G0).toFixed(2)])),FIM,F:Object.fromEntries(Object.entries(F).map(([k,v])=>[k,+(v+G0).toFixed(2)]))}));
