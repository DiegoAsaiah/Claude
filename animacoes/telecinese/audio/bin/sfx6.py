import subprocess,numpy as np,os
# PARTE 6: gera as 3 opções de porta-sozinha, vidro-racha, porta-trancada + sons menores sintetizados.
# Sem rede/ElevenLabs: biblioteca do repo + síntese numpy (marcadas PROVISÓRIO no PLANO_SFX_parte6.md).
R=48000; S='/home/user/claude/revisao/sfx/'; BR='/home/user/claude/animacoes/telecinese/audio/sfx-parte6-bruto/'
os.makedirs(BR,exist_ok=True); rng=np.random.default_rng(6)
def load(f):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True); return np.frombuffer(r.stdout,np.float32).copy()
def save(x,nome,ln=-18):
  x=np.asarray(x,np.float32); x/=np.abs(x).max()+1e-9; x*=0.5
  st=np.stack([x,x],1).tobytes(); w=BR+nome+'.wav'
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-',w],input=st)
  for o in (BR+nome+'.mp3',S+nome+'.mp3'):
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af',f'loudnorm=I={ln}:TP=-1:LRA=11,aresample={R}','-b:a','192k',o])
  os.remove(w)
t_=lambda d: np.arange(int(R*d))/R
def bp(x,f,q):          # ressonador 2 polos
  w=2*np.pi*f/R; r=np.exp(-w/(2*q)); a1,a2=-2*r*np.cos(w),r*r; y=np.zeros_like(x); y1=y2=0.0
  for i in range(len(x)): y0=x[i]-a1*y1-a2*y2; y[i]=y0; y2,y1=y1,y0
  return y*(1-r)
def lp(x,a):
  y=np.zeros_like(x); s=0.0
  for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
  return y
def env(n,a,d): e=np.exp(-np.arange(n)/(R*d)); e[:int(R*a)]*=np.linspace(0,1,int(R*a)) if int(R*a) else 1; return e
def put(dst,x,t): s=int(R*t); e=min(len(dst),s+len(x)); dst[s:e]+=x[:e-s]
def fft_shift(x,ratio):  # muda velocidade+tom (mais lento e grave com ratio<1)
  n=int(len(x)/ratio); return np.interp(np.arange(n)*ratio,np.arange(len(x)),x).astype(np.float32)
def stickslip(d,f0,f1,jit,modes,seed=0):
  g=np.random.default_rng(seed); x=np.zeros(int(R*d)); t=0.0
  while t<d-0.01:
    u=t/d; f=f0+(f1-f0)*u; amp=np.sin(np.pi*min(1,u*1.3))**.7
    put(x,np.array([amp*(0.6+0.4*g.random())]),t); t+=1/(f*(1+jit*(g.random()-.5)))
  y=sum(a*bp(x,f,q) for f,q,a in modes); return y
# ================= porta abrindo sozinha (3 s; a porta gira em 2,4 s) =================
po=load(S+'porta-abre_op1.mp3'); i0=np.argmax(np.abs(po)>0.02)
save(fft_shift(po[i0:i0+int(R*2.6)],0.8)[:int(R*3.2)]*np.r_[np.ones(int(R*2.8)),np.linspace(1,0,int(R*0.4))][:len(fft_shift(po[i0:i0+int(R*2.6)],0.8)[:int(R*3.2)])],'porta-sozinha_op1')
c=stickslip(3.0,18,42,0.5,[(280,8,1),(640,10,.8),(1350,14,.5),(2600,18,.25)],1); c+=0.15*bp(rng.standard_normal(len(c)),180,2)*np.linspace(.2,1,len(c))
save(c,'porta-sozinha_op2')
sq=t_(3.0); fr=650+300*sq/3+40*np.sin(2*np.pi*1.7*sq); ph=np.cumsum(2*np.pi*fr/R)
s3=np.sin(ph)*(0.5+0.5*np.abs(np.sin(2*np.pi*3.1*sq)))**2*np.sin(np.pi*np.minimum(1,sq/3))**.6
s3=s3*0.5+0.7*stickslip(3.0,10,22,0.7,[(220,6,1),(520,9,.6)],2); s3+=0.25*lp(rng.standard_normal(len(sq)),0.02)*np.sin(np.pi*sq/3)
save(s3,'porta-sozinha_op3')
# ================= vidro rachando (5 estalos, 0,7 s entre eles) =================
def racha(kind,seed):
  g=np.random.default_rng(seed); x=np.zeros(int(R*0.9))
  if kind in (1,3):
    nclk=40 if kind==1 else 120; dur=0.12 if kind==1 else 0.35
    for k in range(nclk):
      tt=g.random()**(2 if kind==1 else 1)*dur; put(x,np.array([g.choice([-1,1])*(0.3+g.random())*np.exp(-tt/dur*2)]),tt)
    hi=x-lp(x,0.35)
    ring=sum(bp(hi,f*(0.9+0.2*g.random()),60,)*a for f,a in ((3400,1),(5200,.7),(7600,.5)))
    return hi*0.6+ring*(3 if kind==1 else 1.5)
  # kind 2: rangido de tensão antes + "tink" grave
  n=len(x); tt=t_(0.9); groan=stickslip(0.3,60,140,0.6,[(900,20,1),(1800,25,.5)],seed); put(x,groan*0.6,0)
  imp=np.zeros(n); imp[int(R*0.3)]=1; imp[int(R*0.305)]=-.6
  for f,a,q in ((1900,1,80),(3100,.6,90),(4700,.4,100)): x+=a*bp(imp,f,q)*4
  nz=rng.standard_normal(n)*env(n,0,0.015); nz=np.roll(nz,int(R*0.3)); x+=0.5*(nz-lp(nz,0.3))
  return x
for op in (1,2,3):
  v=np.zeros(int(R*4.0))
  for i in range(5): put(v,racha(op,10*op+i)*(0.75+0.06*i),0.7*i)
  save(v,f'vidro-racha_op{op}')
# ================= porta trancada por fora (o clique cai em 0,30 s do arquivo) =================
def metal(t,f=(2300,3700,5600),q=40,a=1.0,d=0.004):
  n=int(R*0.25); e=rng.standard_normal(n)*env(n,0,d); return a*sum(bp(e,ff,q)*(1/(j+1)) for j,ff in enumerate(f))*6
def thunk(f=110,d=0.06): tt=t_(0.25); return np.sin(2*np.pi*f*tt*(1-0.3*tt))*np.exp(-tt/d)
def lock(op):
  x=np.zeros(int(R*1.2))
  if op==1:   # chave gira: 3 catracas + trinco pesado
    for i,tt in enumerate((0.0,0.08,0.17)): put(x,metal(0,a=.35),tt)
    put(x,metal(0,(1500,2600,4100),30,1.0,0.008)+0.8*thunk(95),0.30)
  if op==2:   # ferrolho desliza (raspa) + bate
    tt=t_(0.25); scr=rng.standard_normal(len(tt))*np.sin(np.pi*tt/0.25); put(x,0.5*sum(bp(scr,f,25) for f in (2100,3300,4800)),0.05)
    put(x,metal(0,(1200,2200,3500),25,1.0,0.01)+1.0*thunk(80,0.09),0.30)
  if op==3:   # clique duplo seco + maçaneta chacoalha
    put(x,metal(0,(3000,4500,6800),50,.8,0.003),0.22); put(x,metal(0,(2600,4000,6100),50,1.0,0.003)+0.4*thunk(140,0.03),0.30)
    for k in range(5): put(x,metal(0,(1800,2900),20,.18,0.006),0.55+0.06*k+0.01*rng.random())
  return x
for op in (1,2,3): save(lock(op),f'porta-trancada_op{op}')
# ================= sons menores (1 opção, sintetizados) =================
tb=t_(0.09); save(np.sin(2*np.pi*1000*tb)*np.minimum(1,np.minimum(tb,0.09-tb)/0.005),'bip-monitor_op1',-24)
tr=t_(2.4); f=np.where((tr%0.3)<0.08,600+500*tr/2.4,0); save(np.sin(np.cumsum(2*np.pi*f/R))*(f>0),'barra-sobe_op1',-24)
ta=t_(0.2); save(np.sign(np.sin(2*np.pi*880*ta))*0.4*np.minimum(1,(0.2-ta)/0.02),'alerta-42_op1',-26)
tf=t_(0.9); f=np.select([tf<0.3,tf<0.6],[480,620],400); save(np.sin(np.cumsum(2*np.pi*f/R))*np.minimum(1,(tf%0.3)/0.01)*np.minimum(1,(0.3-tf%0.3)/0.02),'chamada-encerrada_op1',-24)
d=12.0; tm=t_(d); mt=lp(rng.standard_normal(len(tm)),0.5); mt=sum(bp(mt,ff,30)*a for ff,a in ((1500,1),(2400,.6),(3800,.4)))*(0.5+0.5*np.sin(2*np.pi*7*tm)**2)
for k in range(9): put(mt,metal(0,(400,900,1700),12,2.5,0.02)+thunk(70,0.05)*0.5,0.8+k*1.25+0.3*rng.random())
save(mt,'macaneta-treme_op1',-20)
tp=t_(0.8); save(np.sin(2*np.pi*48*tp)*np.exp(-tp/0.25)*np.minimum(1,tp/0.01),'pulso-grave_op1',-20)
print('ok')
