import subprocess,numpy as np,json,sys,os
# PARTE 8 (cena09, DEPOIS): faixa de efeitos global 739.97 -> 826.31. Batidas de tempos-parte8.json; eventos de fonte-cena09 (c09_e_anim.js, c09_f_cam.js).
# Opções (copo-sobe, celular-mesinha, amb-quarto-manha) e sons menores: bin/sfx8.py. Bip = bip-hospital op2 da parte 7 (escolhido), continua.
R=48000; T0=739.97; T=json.load(open("/home/user/claude/animacoes/telecinese/audio/tempos-parte8.json"))["fim_parte"]-T0; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
ESC={'copo-sobe':'op1','celular-mesinha':'op1','amb-quarto-manha':'op1'}   # ESCOLHAS DO ASAIAH (op1 = provisório até ele escolher)
for a in sys.argv[1:]:
  k,v=a.split('='); ESC[k]=v
def F(k): return S+k+'_'+ESC[k]+'.mp3'
def load(f,rate=R):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(rate),'-f','f32le','-'],capture_output=True)
  return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
def db(x): return 10**(x/20)
def peakidx(x):
  m=np.abs(x).max(1); w=int(R*0.02); e=np.convolve(m,np.ones(w)/w,'same'); return int(np.argmax(e))
mix=np.zeros((N,2),np.float32)
def fadeio(x,i,o):
  ni,no=min(int(R*i),len(x)),min(int(R*o),len(x))
  if ni: x[:ni]*=np.linspace(0,1,ni)[:,None]
  if no: x[-no:]*=np.linspace(1,0,no)[:,None]
  return x
def P(t): return int((t-T0)*R)
def capx(x,cap):
  m=np.abs(x).max(1); w=int(R*0.006); g=np.minimum(1,db(cap)/(m+1e-9))
  g=np.lib.stride_tricks.sliding_window_view(np.pad(g,(w,w),'edge'),2*w+1).min(1)
  g=np.convolve(np.pad(g,(w,w),'edge'),np.ones(2*w+1)/(2*w+1),'valid')
  return (x*g[:,None]).astype(np.float32)
def place(x,t0,t1=None,peak=None,rms=None,fi=0.01,fo=0.05,loop=False,cap=None,pan=None,dst=None):
  x=x.copy()
  if loop and t1:
    need=int(R*(t1-t0)); reps=need//len(x)+1; x=np.tile(x,(reps,1))
  if t1: x=x[:int(R*(t1-t0))]
  if peak is not None: x*=db(peak)/(np.abs(x).max()+1e-9)
  if rms is not None: x*=db(rms)/(np.sqrt(np.mean(x**2))+1e-9)
  x=fadeio(x,fi,fo)
  if pan is not None:                       # pan: número ou (de,para)
    a,b=(pan,pan) if np.isscalar(pan) else pan
    p=np.linspace(a,b,len(x)); x[:,0]*=np.sqrt((1-p)/2)*1.414; x[:,1]*=np.sqrt((1+p)/2)*1.414
  if cap is not None: x=capx(x,cap)
  s=P(t0)
  if s<0: x=x[-s:]; s=0
  d=mix if dst is None else dst
  e=min(N,s+len(x)); d[s:e]+=x[:e-s]
def at_peak(x,tpk): return tpk-peakidx(x)/R
def filt(x,lo=None,hi=None,keep=0.0):
  from numpy.fft import rfft,irfft,rfftfreq
  X=rfft(x,axis=0); f=rfftfreq(len(x),1/R)
  if lo: X[f<lo]*=keep
  if hi: X[f>hi]*=keep if keep else 0.15
  return irfft(X,len(x),axis=0).astype(np.float32)
def cut(x,a,b): return x[int(a*R):int(b*R)].copy()
def dip(a,b,dbv,fin,fout):
  ga=np.ones(N); i,j=max(0,P(a)),min(N,P(b)); nf,no=int(R*fin),int(R*fout)
  ga[i:j]=db(dbv); ga[max(0,i-nf):i]=np.linspace(1,db(dbv),i-max(0,i-nf)); k=min(N,j+no); ga[j:k]=np.linspace(db(dbv),1,k-j); return ga
L=lambda k,rate=R: load(S+k+'.mp3',rate)
BRT=A+'sfx-parte8-bruto/'; Lb=lambda k,rate=R: load(BRT+k+'.mp3',rate)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from sfx8 import KEY,pip
def OP(k,tkey,**kw): place(load(F(k)),tkey-KEY[k],**kw)        # opção escolhida, momento-chave em tkey (global)
TJ=json.load(open(A+'tempos-parte8.json')); Bk=TJ['batidas_global']
b=lambda k,o=0: Bk[k]+o
END=T0+T; FL=lambda f: TJ['AUDIO_'+f+'.mp3']['inicio']
# eventos da animação (fonte-cena09, em global)
tCopo=b('b6',2.3); tCopo2=b('b7',3.0); tBate=b('b8',0.4); tOculos=b('b9',0.0); tCel=b('b15',0.0)+0.333; tToque=b('b15',2.2); tPreto=b('b15',3.9)
tSegura=811.4; QUA0,QUA1=b('b11',0),b('b15',0)          # corredor entre b11 e b15
sala=np.ones(N); tt=(np.arange(N)/R)+T0
sala=np.interp(tt,[QUA0-0.15,QUA0,tCel-0.67,tCel-0.33],[1,0,0,1])                 # 1 = no quarto
# ===== AMBIÊNCIA DO QUARTO: ar-condicionado desde o preto; manhã (opção) entra quando a luz abre (744.0) =====
amb=np.zeros((N,2),np.float32)
place(filt(L('amb-lab_op3'),hi=2500),T0,END,rms=-44,fi=0.5,fo=0.3,loop=True,dst=amb)
place(load(F('amb-quarto-manha')),744.0-KEY['amb-quarto-manha'],END,rms=-40,fi=2.0,fo=0.3,loop=True,dst=amb)
mix+=amb*sala[:,None]
# corredor de dia (b11–b14): reaproveita amb-corredor op2
place(L('amb-corredor_op2'),QUA0,b('b15',0),rms=-38,fi=0.15,fo=0.15,loop=True)
# ===== BIP DO MONITOR (bip-hospital op2 da parte 7, continua): mesmo ritmo do monitor da cena (bpm de c09_f_cam.js) =====
def bpm(t):
  pt=t-T0; k=max([kk for kk in Bk if Bk[kk]<=t] or ['b1'],key=lambda kk:Bk[kk]); bb=t-Bk[k]
  sm=lambda x: (lambda c: c*c*(3-2*c))(min(1,max(0,x)))
  if k=='b6': return 72+(104-72)*sm((bb-1.2)/1.0)*(1-sm((bb-6)/1))
  if k=='b8' or (k=='b9' and bb<4): return 92
  return 72
bb_=np.zeros((N,2),np.float32); bip=np.repeat(np.asarray(pip(1000),np.float32)[:,None],2,1); fz=0.0; t=T0; prev=0.0
while t<tPreto:
  fz+=bpm(t)/60*0.005; t+=0.005
  if (fz-0.48)//1>(prev-0.48)//1: place(bip,t,peak=-22,fo=0.01,pan=-0.35,dst=bb_)          # pico do batimento (fase .48 da linha verde)
  prev=fz
mix+=bb_*sala[:,None]
# ===== b1–b3: respiração ao acordar, Lara se mexe (jaqueta) =====
place(Lb('respira-acorda'),b('b1',2.0),peak=-24,fi=0.05,fo=0.3)
place(Lb('tecido-jaqueta'),b('b3',0.4),peak=-28,fo=0.3,pan=0.4)
place(Lb('tecido-jaqueta'),b('b5',0.3),peak=-26,fo=0.3,pan=0.3)                                      # Lara se endireita
place(cut(Lb('tecido-jaqueta'),0,0.6),b('b6',0.3),peak=-32,fo=0.2)                                   # mão sobre a mão
# ===== b6 COPO SOBE (opção), treme menor no b7 =====
OP('copo-sobe',tCopo,peak=-12,fo=0.3,pan=-0.25)
cs=load(F('copo-sobe')); place(cut(cs,KEY['copo-sobe'],KEY['copo-sobe']+1.6),tCopo2-0.8,peak=-24,fi=0.3,fo=0.5,pan=-0.25)
# ===== b8 Vargas bate no batente, b9 óculos, b10 passos indo embora =====
bt=Lb('bate-batente'); place(bt,tBate-0.02,peak=-14,fo=0.1,pan=0.5)
place(Lb('oculos-dobra'),tOculos+0.15,peak=-30,fo=0.1,pan=0.4)
place(filt(L('passos-equipamento'),lo=150,hi=3000),b('b10',0.0),b('b10',2.8),peak=-26,fi=0.1,fo=1.8,loop=True,pan=(0.5,0.9))
# ===== b11 porta do quarto (sai no corredor), b13 aperto de mão (811.4) e puxão =====
place(filt(L('porta-abre'),hi=4000),QUA0-0.3,peak=-24,fo=0.2,pan=0.3)
place(L('aperto-mao_op1'),tSegura-0.05,peak=-22,fo=0.1)
place(Lb('tecido-jaqueta'),tSegura+0.5,peak=-28,fo=0.4)                                              # Caio levanta (roupa)
place(filt(L('passos-tenis'),lo=150),tSegura+1.6,tSegura+2.2,peak=-30,fo=0.2)                         # pé firma no chão
# ===== b15 gancho: celular vibra na mesinha (opção), toque no play, preto =====
OP('celular-mesinha',tCel,peak=-12,fo=0.1,pan=-0.2)
place(Lb('toque-tela'),tToque,peak=-26,fo=0.05)
mix[P(tPreto):]=0                        # corta seco no preto
# ---- ducking pela voz
voz=np.zeros(N); TP=TJ
for f,v in TP.items():
  if not f.endswith('.mp3'): continue
  w_=load(A+f).mean(1) if os.path.exists(A+f) and not v.get('estimada') else np.full(int(R*v['dur']),0.1,np.float32)   # voz estimada: bloco cheio
  s=P(v['inicio']); e=min(N,s+len(w_)); voz[s:e]+=w_[:e-s]
w=int(R*0.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same'))
on=(20*np.log10(env+1e-9)>-40).astype(float)
d=np.zeros(N); ca,cr_=np.exp(-1/(0.03*R)),np.exp(-1/(0.25*R)); y=0.0
for i in range(0,N,48):
  cc=ca if on[i]>y else cr_; y=on[i]+(y-on[i])*(cc**48); d[i:i+48]=y
mix*=db(-5*d)[:,None]
# ---- limitador L+R sob fala
bl=int(R*0.01); lim=np.ones(N)
vb=np.array([np.abs(voz[i:i+bl]).max() for i in range(0,N,bl)])
von=(20*np.log10(vb+1e-9)>-32).astype(float); von=np.convolve(von,np.ones(13),'same')>0
for f,v in TP.items():                    # parte 8: limita em toda a janela da fala (pausas internas incluídas)
  if f.endswith('.mp3'): von[max(0,P(v['inicio'])//bl):P(v['fim'])//bl+1]=True
for i in range(0,N-bl,bl):
  if von[i//bl]:
    p=np.abs(mix[i:i+bl,0]+mix[i:i+bl,1]).max()
    if p>db(-12.5): lim[i:i+bl]=db(-12.5)/p
blk=lim[::bl].copy(); r=6
blk=np.array([blk[max(0,j-r):j+r+1].min() for j in range(len(blk))])
blk=np.convolve(blk,np.ones(3)/3,'same'); blk=np.minimum(blk,1)
mix*=np.interp(np.arange(N),np.arange(len(blk))*bl,blk)[:,None]
pk=np.abs(mix).max()
if pk>db(-3): mix*=db(-3)/pk
out=A+'AUDIO_sfx_parte8'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b_ in [(v['inicio'],v['fim'])]:
      seg=m[P(a):P(b_)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
