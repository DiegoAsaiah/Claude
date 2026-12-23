
// =====================================================================================
// TEMPOS: falas (duração real do som quando chegar; até lá, estimativa) e BATIDAS do plano.
// Cada batida tem um mínimo (o do plano) e cresce para caber a sua fala. t = tempo da página (t=0 → global 199.1).
// =====================================================================================
const D={g19:4.73,g20a:2.04,g20b:3.19,g20c:4.36,g21a:7.37,g21b:4.86,c03:6.53,c04:1.72,n01:3.06,g22:6.48,t01:2.53,c05:2.46,g23:2.30,g24:2.98}; // durações reais (audio/tempos-parte4.json)
const BAT=[['b1',4.5],['b2a',3.0],['b2b',4.6],['b3',4.5],['b4',4.5],['b5',Math.max(6.5,1.2+D.g20c+.5)],['b6',3.6],['b7',2.5],
  ['b8',Math.max(7.0,.4+D.g21a+.6)],['b9',Math.max(5.0,.5+D.g21b+.4)],['b10',Math.max(7.5,.6+D.c03+1.6)],['b11',4.0],['b12',6.0],
  ['b13',Math.max(4.5,3.0+D.c04+.3)],['b14',5.2],['b15',3.5],['b16',Math.max(6.0,2.0+D.n01+2.2)],['b17',Math.max(7.0,.2+D.g22+.4)],['b18',4.0],
  ['b19',Math.max(5.0,2.2+D.t01+.4)],['b20',Math.max(6.0,1.0+D.c05+2.0)],['b21',Math.max(3.5,.3+D.g23+1.0)],['b22',Math.max(4.6,.5+D.g24+1.0)],['b23',1.5]];
const B={},BF={};{let s=0;for(const [k,d] of BAT){B[k]=s;s+=d;BF[k]=s;}}
const FIM=BF.b23;
// início de cada fala (tempo da página)
const F={g19:B.b2a+.6,g20a:B.b3+2.3,g20b:B.b4+1.2,g20c:B.b5+1.2,g21a:B.b8+.4,g21b:B.b9+.5,c03:B.b10+.6,c04:B.b13+3.0,n01:B.b16+2.0,g22:B.b17+.2,t01:B.b19+2.2,c05:B.b20+1.0,g23:B.b21+.3,g24:B.b22+.5};
const A8=F.g21a+3.15-B.b8; // na batida 8: fim do médio do Téo / começo do insert das barras
function batida(t){for(const [k] of BAT)if(t<BF[k])return [k,t-B[k]];return ['b23',t-B.b23];}
const fala=(t,id,amp=.32)=>{const a=F[id],b=a+D[id];if(t>a&&t<b){const e=Math.min(1,(t-a)/.06,(b-t)/.06);return e*amp*(.45+.55*Math.abs(Math.sin(t*17.3)*Math.sin(t*7.1+1)));}return 0;};
// noite: 0 = sol de fim de tarde · escurece devagar a partir da lanterna · 1 = noite (poste aceso)
function noiteDe(t){if(t<B.b8)return 0;if(t<B.b9+.5)return .2*sm((t-B.b8)/(B.b9+.5-B.b8));if(t<B.b17)return L(.2,.28,sm((t-B.b9-.5)/(B.b17-B.b9-.5)));const b=t-B.b17;if(b<3.0)return .28;if(b<4.8)return .5;if(b<6.2)return L(.5,1,sm((b-4.8)/1.2));return 1;}
function posteDe(t){const b=t-B.b17;if(t<B.b17||b<5.9)return 0;if(b<6.0)return .6;if(b<6.12)return .05;if(b<6.25)return 1;if(b<6.33)return .2;
  if(t>=B.b21+1.8&&t<B.b21+1.92)return .1;return 1;} // acende piscando; na batida 21 pisca uma vez (estalo)
// =====================================================================================
// LUGARES
// =====================================================================================
const RY=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const CAIO_TESTE=V(1.15,0,.45);              // ao lado do Téo, filmando os testes
const TEO_CARRO=V(9.15,0,-2.6); // a ~3 m do carro (regra 3 na prática)
const CAIO_FILM=V(10.35,0,-2.15);                         // perto do Téo, filmando o ROSTO dele (o vídeo que vaza no capítulo 3)
const TEO_MF=V(5.72,0,-.12),CAIO_MF=V(5.72,0,.8);          // sentados na beira da calçada (junto ao meio-fio), de frente para a rua
const MURO_E=-6.02,LANT_P=V(MURO_E,1.3,-2.5);
const CAIO_L0=V(-5.0,0,-2.5),CAIO_L1=V(-3.6,0,-2.5),TEO_L=V(-4.4,0,-1.2);
const lataCaio=()=>{const m=PC.maos.dir;m.updateWorldMatrix(true,false);return m.localToWorld(V(0,-.06,.03));};
// sobe o carro: [carroceria nas molas, carro inteiro, pneu murcho grudado (0..1)]
const T_SOBE=()=>B.b12,T_CAI=()=>B.b14+1.5;
function carroEstado(t){
  const b=t-B.b12;let mola=0,sobe=0,gruda=1,bate=0;
  if(t>=B.b12&&t<T_CAI()){mola=.12*sm((b-.4)/2.0);sobe=.5*sm((b-2.5)/2.0)*(1-.15*sm((b-2.5)/.4)*(1-sm((b-2.9)/.5)));gruda=1-sm((b-2.4)/.5);
    const tremor=(t-B.b12>2.4)?.006:0;sobe+=Math.sin(t*41)*tremor;}
  else if(t>=T_CAI()){const c=t-T_CAI();if(c<.35){const u=c/.35;sobe=.5*(1-u*u);mola=.12*(1-u);}else{const k=c-.35;bate=Math.exp(-k*6)*Math.sin(k*28)*.06;mola=bate;sobe=0;}gruda=1;}
  return {mola,sobe,gruda,caiu:t>=T_CAI()+.35};}
// calota que se solta na queda: rola na rua (−x) e depois gira deitando até parar (uóm-uóm)
const T_CAL=()=>T_CAI()+.45;
function calotaEstado(t){const c=t-T_CAL();if(c<0)return null;const P0=V(11.33,.3,-1.25);
  const ROL=1.4,DIST=2.1;if(c<ROL){const u=c/ROL,d=DIST*(1-(1-u)*(1-u));return {p:V(P0.x-d,.21,P0.z+d*.18),giro:-d/.21,incl:.12*u,prec:0};}
  const Pf=V(P0.x-DIST,0,P0.z+DIST*.18),w=c-ROL,FIM_W=3.6;const u=cl(w/FIM_W);const incl=L(.12,Math.PI/2-.02,sm(u));
  return {p:Pf,giro:0,incl,prec:(w*7+w*w*3.5),fim:u>=1};}
