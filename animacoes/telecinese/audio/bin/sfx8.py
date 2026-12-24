import numpy as np,os,sys
# PARTE 8 (cap. 6, DEPOIS): 3 opções de copo-sobe, celular-mesinha, amb-quarto-manha + sons menores de 1 opção.
# Sem rede/ElevenLabs: biblioteca do repo (revisao/sfx) + síntese numpy (helpers de sfx7.py). Síntese no núcleo = PROVISÓRIO.
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import sfx7 as s7
from sfx7 import R,S,L,n_,t_,band,reso,env,put,speed,align,fade,verb,stick,mixs,boom,crackle
BR='/home/user/claude/animacoes/telecinese/audio/sfx-parte8-bruto/'; os.makedirs(BR,exist_ok=True); s7.BR=BR
rng=np.random.default_rng(8)
def save(x,nome,ln=-18,dest=(BR,S)): s7.save(x,nome,ln,dest)
# momento-chave (s dentro do arquivo): copo começa a subir / 1º pulso do celular / início do ambiente
KEY={'copo-sobe':0.30,'celular-mesinha':0.05,'amb-quarto-manha':0.0}
def pip(f,d=0.13): tt=t_(d); x=np.sin(2*np.pi*f*tt)+0.15*np.sin(2*np.pi*2*f*tt); return x*np.minimum(1,np.minimum(tt/.004,(d-tt)/.01))
def chacoalho(d,seed,f=(1800,3300,5200),rate=(18,30)):   # plástico fino batendo na mesa (micro-impactos ressonantes)
  g=np.random.default_rng(seed); x=np.zeros(n_(d)); t=0.0
  while t<d-.02: put(x,g.standard_normal(n_(.006))*env(n_(.006),0,.0015)*(.4+.6*g.random()),t); t+=1/(rate[0]+(rate[1]-rate[0])*g.random())
  return reso(x,[(fc,1/(i+1)) for i,fc in enumerate(f)],40)
def agua(d,seed,f0=350):                                   # água balançando no copo: bolhas/slosh
  g=np.random.default_rng(seed); x=np.zeros(n_(d)); t=0.0
  while t<d-.05:
    dd=.02+.03*g.random(); tt=t_(dd); f=f0*(1+g.random())*(1+3*tt/dd)
    put(x,np.sin(2*np.pi*np.cumsum(f)/R)*np.sin(np.pi*tt/dd)*(.3+.7*g.random()),t); t+=g.exponential(.07)
  return band(x,200,3000)*(0.7+0.3*np.sin(2*np.pi*3*t_(d)))
def tok(seed,f=(900,2100,3700)):                           # copo de plástico pousando torto (2 toques)
  g=np.random.default_rng(seed); x=np.zeros(n_(.5))
  for tq,a in ((0,1),(.09,.5)): put(x,mixs(reso(g.standard_normal(n_(.02))*env(n_(.02),0,.004),[(fc,1) for fc in f],25)*a,boom(160,.05)*.4*a),tq)
  return x
def gate(n,pulsos):                                        # liga/desliga a vibração nos pulsos da animação
  e=np.zeros(n)
  for a,b in pulsos: e[n_(a):n_(b)]=1
  w=n_(.012); return np.convolve(e,np.ones(w)/w,'same')
if __name__=='__main__':
  # ===== COPO-SOBE (b6+2.3: começa a subir G 766.39 = arquivo 0.30; treme até 769.0; desce; pousa torto ~769.59 = arquivo 3.50) =====
  k=KEY['copo-sobe']; D=4.4; UP=2.6; P=k+3.2
  sob=np.r_[np.linspace(0,1,n_(1.0)),np.ones(n_(UP-1.0)),np.linspace(1,.3,n_(.6))]   # tremor segue a subida
  def base(x,amp=1.0): put(x,tok(1)*amp,P); return x
  # op1 "Copo de plástico tremendo + água" — PROVISÓRIO (sintético): chacoalho de plástico + água balançando + pouso
  o1=np.zeros(n_(D)); put(o1,chacoalho(len(sob)/R,1)*sob*.5,k); put(o1,agua(len(sob)/R,2)*sob*.6,k); save(fade(base(o1)),'copo-sobe_op1')
  # op2 "Objeto leve tremendo (biblioteca, caixa-sobe aguda)" + água sintética
  cx=band(speed(L('caixa-sobe_op1'),1.7),900,None)[:len(sob)]; cx=np.r_[cx,np.zeros(len(sob)-len(cx))]
  o2=np.zeros(n_(D)); put(o2,cx*sob*.8,k); put(o2,agua(len(sob)/R,3,280)*sob*.4,k); save(fade(base(o2)),'copo-sobe_op2')
  # op3 "Vibração fina + gota d'água (biblioteca lata-raspa + zumbido baixo)": mais 'poder', menos objeto
  lr=band(np.tile(speed(L('lata-raspa_op1'),1.4),3),1500)[:len(sob)]; lr=np.r_[lr,np.zeros(len(sob)-len(lr))]
  hum=np.sin(2*np.pi*95*t_(len(sob)/R))*(1+.5*np.sin(2*np.pi*6*t_(len(sob)/R)))
  o3=np.zeros(n_(D)); put(o3,lr*sob*.5,k); put(o3,hum*sob*.18,k); put(o3,agua(len(sob)/R,4,500)*sob*.3,k); save(fade(base(o3,1.2)),'copo-sobe_op3')
  # ===== CELULAR-MESINHA (b15: pulsos 822.44–822.78 e 823.11–823.44; 1º pulso = arquivo 0.05) =====
  k=KEY['celular-mesinha']; D=1.8; PU=[(k,k+.34),(k+.67,k+1.0)]
  def lib(nome,ini):
    x=L(nome)[n_(ini):n_(ini)+n_(D)]; x=np.r_[x,np.zeros(n_(D)-len(x))]; return x*gate(n_(D),PU)
  # op1 "Vibrando na madeira (celular-madeira op3)" e op2 "Vibrando mais grave (celular-madeira op1)": biblioteca, nos pulsos da tela
  save(fade(lib('celular-madeira_op3',0.3),0.001,0.1),'celular-mesinha_op1')
  save(fade(lib('celular-madeira_op1',0.3),0.001,0.1),'celular-mesinha_op2')
  # op3 "Zumbido curto + chacoalho na mesinha" — PROVISÓRIO (sintético)
  tt=t_(D); bz=np.sign(np.sin(2*np.pi*175*tt))*.5+np.sin(2*np.pi*175*tt); bz=band(bz,90,2500)*gate(n_(D),PU)
  ch=chacoalho(D,5,(600,1400,2600),(150,175))*gate(n_(D),PU); save(fade(bz*.6+ch*.5,0.001,0.1),'celular-mesinha_op3')
  # ===== AMB-QUARTO-MANHA (loop de 20 s; entra em G 744.0 quando a luz da janela abre) =====
  D=20.0; ac=band(L('amb-lab_op3')[:n_(D)],None,2500)
  def piu(f0,seed):    # passarinho sintético: 2–4 notas curtas descendo
    g=np.random.default_rng(seed); x=np.zeros(n_(.6)); t=0.0
    for i in range(2+g.integers(3)):
      d=.05+.05*g.random(); q=t_(d); f=f0*(1.2-.3*q/d)*(1+.1*np.sin(2*np.pi*30*q)); put(x,np.sin(2*np.pi*np.cumsum(f)/R)*np.sin(np.pi*q/d),t); t+=d+.04
    return x
  def passaros(seed,n,lo=2500,hi=5500):
    g=np.random.default_rng(seed); x=np.zeros(n_(D))
    for i in range(n): put(x,piu(lo+(hi-lo)*g.random(),seed*100+i)*(.3+.7*g.random()),g.random()*(D-1))
    return x
  def rasga(x): return x*np.r_[np.linspace(0,1,n_(1.5)),np.ones(n_(D)-n_(3)),np.linspace(1,0,n_(1.5))]   # loop com fades
  # op1 "Ar-condicionado + passarinhos lá fora" (amb-lab op3 + passarinhos-voam op1 abafado pela janela)
  pv=band(L('passarinhos-voam_op1'),1500,6000); o1=ac*.5
  for t0 in (2.0,9.5,15.0): put(o1,pv*.25,t0)
  save(rasga(o1),'amb-quarto-manha_op1',ln=-30)
  # op2 "Cidade acordando pela janela" (amb-lab op3 + amb-cidade/rua-manha abafados, vidro)
  cd=band(L('amb-cidade'),None,1800); cd=np.tile(cd,3)[:n_(D)]; o2=ac*.45+cd*.35
  put(o2,band(L('rua-manha'),None,2500)*.3,6.0); save(rasga(o2),'amb-quarto-manha_op2',ln=-30)
  # op3 "Quarto quieto + passarinhos cantando" — PROVISÓRIO (passarinhos sintéticos)
  o3=ac*.35+band(passaros(3,22),2000,7000)*.25; save(rasga(o3),'amb-quarto-manha_op3',ln=-30)
  # ===== sons de 1 opção (só bruto; PROVISÓRIOS) =====
  B1=(BR,)
  # respiração funda ao acordar (inspira 1,1 s, solta 1,3 s)
  ins=band(rng.standard_normal(n_(1.1)),300,2500)*np.sin(np.pi*t_(1.1)/1.1)**1.5; exp_=band(rng.standard_normal(n_(1.3)),150,1500)*np.sin(np.pi*t_(1.3)/1.3)**2
  save(fade(mixs(ins*.6,np.r_[np.zeros(n_(1.2)),exp_])),'respira-acorda',dest=B1)
  # tecido/jaqueta jeans mexendo (1,2 s)
  tc=band(rng.standard_normal(n_(1.2)),800,6000)*(.4+.6*np.abs(np.sin(2*np.pi*2.2*t_(1.2))))*np.sin(np.pi*t_(1.2)/1.2)
  save(fade(tc),'tecido-jaqueta',dest=B1)
  # nó dos dedos no batente (2 toques, 0 e 0.30)
  bt=np.zeros(n_(.8))
  for tq in (0,.3): put(bt,mixs(reso(rng.standard_normal(n_(.03))*env(n_(.03),0,.006),[(180,1),(420,.6),(900,.3)],12)*2,boom(110,.06)*.6),tq+.02)
  save(fade(bt),'bate-batente',dest=B1)
  # óculos dobrando (2 cliques de haste)
  oc=np.zeros(n_(.5))
  for tq in (.02,.22): put(oc,reso(rng.standard_normal(n_(.01))*env(n_(.01),0,.002),[(3200,1),(5400,.6)],50),tq)
  save(fade(oc,0.001,0.1),'oculos-dobra',dest=B1)
  # toque no vidro do celular (play)
  tp=reso(rng.standard_normal(n_(.03))*env(n_(.03),0,.004),[(1200,1),(2600,.5)],20); save(fade(np.r_[np.zeros(n_(.02)),tp,np.zeros(n_(.2))],0.001,0.1),'toque-tela',dest=B1)
  print('ok')
