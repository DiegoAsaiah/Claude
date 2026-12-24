// =====================================================================================
// TEMPOS. MIN = duração mínima da batida, FO = onde a fala começa dentro da batida, D = duração real da voz (audio/vozes-ai-studio.json).
// Cada batida cresce para caber a fala + POS (reação depois da fala). t = tempo da página (t=0 → global 624.19).
// =====================================================================================
const D={g40:6.87,g41:5.69,g42:1.02,g43:5.72,v04:2.09,g44:3.37,g45:5.93,g46:7.05,g47:7.81,c07:4.44,g48:5.93,l03:2.43,g49:2.12,g50:1.33,l03b:3.03};
const FO={g40:['b2',.5],g41:['b4',.3],g42:['b7',.5],g43:['b9',.3],v04:['b10',.5],g44:['b11',.6],g45:['b12',.5],g46:['b14',.5],g47:['b15',.5],c07:['b17',.6],g48:['b18',.5],l03:['b19',.6],g49:['b20',.5],g50:['b22',1.0],l03b:['b23',.3]};
const MIN={b1:2.5,b2:7.5,b3:3,b4:6.5,b5:2.5,b6:6,b7:3.5,b8:5.5,b9:6,b10:3.5,b11:4.5,b12:7.5,b13:3.5,b14:8,b15:9,b16:4,b17:5.5,b18:8,b19:4,b20:3.5,b21:3,b22:3,b23:3.8};
const POS={b2:.5,b9:.6,b11:.6,b12:.5,b14:.6,b15:.7,b23:.4};
const BAT=Object.keys(MIN).map(k=>{let d=MIN[k];for(const [id,[kb,o]] of Object.entries(FO))if(kb===k)d=Math.max(d,o+D[id]+(POS[k]??.8));return [k,+d.toFixed(2)];});
const B={},BF={};{let s=0;for(const [k,d] of BAT){B[k]=s;s+=d;BF[k]=s;}}
const FIM=BF.b23;
const F={};for(const [id,[kb,o]] of Object.entries(FO))F[id]=B[kb]+o;
function batida(t){for(const [k] of BAT)if(t<BF[k])return [k,t-B[k]];return ['b23',t-B.b23];}
const bt=(k,x=0)=>B[k]+x;
const DB=k=>BF[k]-B[k];
const fala=(t,id,amp=.32)=>{const a=F[id];if(t<a||t>a+D[id])return 0;const x=t-a;const e=Math.min(1,x/.06,(D[id]-x)/.06)*(((x%2.3)>2.05)?.15:1);
  return e*amp*(.45+.55*Math.abs(Math.sin(t*17.3)*Math.sin(t*7.1+1)));};
if(new URLSearchParams(location.search).get('tempos'))console.log(JSON.stringify({B:Object.fromEntries(Object.entries(B).map(([k,v])=>[k,+v.toFixed(2)])),FIM,F:Object.fromEntries(Object.entries(F).map(([k,v])=>[k,+(v+G0).toFixed(2)]))}));
// ---------- linha do tempo do mundo ----------
const V0=8;                         // velocidade do comboio (m/s)
const ZS=28;                        // onde o carro preto para (≈ 28 m do ônibus preso)
const tStop=()=>B.b6+3.0;           // freia no estalo (b6) e para em 3 s
function carZ(t){const tS=tStop();if(t>=tS)return ZS;const u=(tS-t)/3;if(u<=1)return ZS+V0*3*(u*u*u-u*u*u*u/2);return ZS+V0*1.5+V0*(tS-3-t);}
const carVel=t=>Math.max(0,(carZ(t-.05)-carZ(t+.05))/.1);
const TILT=-.35;                    // inclinação do trecho (igual ao gancho)
const tiltT=t=>t<B.b7?0:TILT*sm((t-B.b7)/2.6);
const tPonta=()=>B.b8+.6;           // ponta do trecho quebra (frente do ônibus fica no vazio)
const tCai=()=>B.b13+.9;            // toco quebra: o ônibus despenca
const tPega=()=>tCai()+.45;         // o campo segura (posição do gancho)
const tSolta=()=>F.g49+.9;          // "eu soltei"
// posição do ônibus ao longo do trecho (s = metros desde a dobradiça)
function busS(t){if(t<B.b7)return null;return 4+2.5*sm((t-B.b7)/(B.b8+1.8-B.b7));}
const BUS_HELD={x:-.97,y:-3.35,z:.46,tx:-.4025};   // = estadoBus(2.4) do gancho
// nota 92.6/97.0: para o resgate o Téo traz o ônibus até a beira (b16, enquanto a moto chega): soleira da porta traseira 5 cm acima da pista, a 25 cm da borda (z=6)
const BUS_RESC={x:-.97,y:-1.54,z:2.8,tx:-.3};
const traz=t=>sm((t-B.b16-.3)/3.2);
const segura=t=>{const u=traz(t);return {x:L(BUS_HELD.x,BUS_RESC.x,u),y:L(BUS_HELD.y,BUS_RESC.y,u),z:L(BUS_HELD.z,BUS_RESC.z,u),tx:L(BUS_HELD.tx,BUS_RESC.tx,u),u};};
function estadoBus(t){let x=-1.5,y=0,z,tx=0,yaw=0,rl=0;
  if(t<B.b6){z=carZ(t);}
  else if(t<B.b7){const Dd=DB('b6'),tau=t-B.b6,z0=carZ(B.b6),a=2*(2-z0+V0*Dd)/(Dd*Dd);z=z0-V0*tau+a*tau*tau/2;yaw=.04*Math.sin(tau*3)*sm(tau/2);}
  else if(t<tCai()){const s=busS(t),th=tiltT(t);let sw=0;
    if(t>tPonta())sw=-.07*sm((t-tPonta())/.5)+.03*Math.sin((t-tPonta())*2.2)*Math.exp(-(t-tPonta())*.3)+.012*Math.sin(t*1.3);
    x=L(-1.5,-1.1,sm((t-B.b7)/3));y=s*Math.sin(th);z=Z1-s*Math.cos(th);tx=th+sw;rl=.02*Math.sin(t*.9);
    y+=Math.max(0,-sw)*1.2;}
  else{const e=t-tCai(),th=tiltT(t),s=busS(t);const x0=-1.1,y0=s*Math.sin(th),z0=Z1-s*Math.cos(th);
    if(t<tPega()){const u=e/.45;x=L(x0,BUS_HELD.x,u);y=L(y0,BUS_HELD.y-.25,u*u);z=L(z0,BUS_HELD.z,u);tx=L(th-.07,BUS_HELD.tx,u);}
    else if(t<tSolta()){const g=t-tPega(),H_=segura(t),q=1-.85*H_.u;x=H_.x;z=H_.z;y=H_.y+(Math.sin(g*9)*.22*Math.exp(-g*2.2)+Math.sin(t*1.7)*.05)*q;tx=H_.tx+q*Math.sin(g*7)*.07*Math.exp(-g*2)+q*Math.sin(t*1.3)*.02;rl=L(.07,.015,H_.u)+q*Math.sin(t*1.1)*.03;}
    else{const f=t-tSolta(),H_=segura(tSolta());x=H_.x;z=H_.z-f*1.2;y=H_.y-4.9*f*f;tx=H_.tx-.25*f;rl=.07+.1*f;if(y<-17.5)y=-60;}}
  return {x,y,z,tx,yaw,rl};}
