import subprocess,numpy as np,json,sys,os
# PARTE 9 (cena10, FINAL): faixa de efeitos global 826.31 -> 873.81 (47,5 s; tela final 853.81 -> 873.81, sem música).
# Tempos: tempos-parte9.json + batidas de PLANO_PARTE9.md (G = 826.31 + t da página). Opções e sons menores: bin/sfx9.py.
R=48000; A='/home/user/claude/animacoes/telecinese/audio/'; TJ=json.load(open(A+'tempos-parte9.json'))
T0=TJ['_parte']['inicio']; T=TJ['_parte']['dur']; N=int(R*T); TF=TJ['_parte']['tela_final_inicio']
S='/home/user/claude/revisao/sfx/'
ESC={'lapis-gira':'op1','cartao-entra':'op1','amb-osaka':'op1'}   # ESCOLHAS DO ASAIAH (op1 = provisório até ele escolher)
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
BRT=A+'sfx-parte9-bruto/'; Lb=lambda k,rate=R: load(BRT+k+'.mp3',rate)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from sfx9 import KEY,GIRA
def OP(k,tkey,**kw): place(load(F(k)),tkey-KEY[k],**kw)
g=lambda t: T0+t                          # t da página -> global
END=T0+T; tt=(np.arange(N)/R)+T0
# ===== AMBIENTES (até o preto em 17,6–18,1) =====
cheia=np.interp(tt,[g(.5),g(.6),g(1.0),g(1.1),g(3.9),g(4.0),g(9.6),g(9.7),g(12.3),g(12.4),g(15.4),g(15.5)],[0,1,1,.25,.25,1,1,.25,.25,1,1,.25])   # 1 = vídeo em tela cheia
cozi=np.interp(tt,[g(.9),g(1.1),g(3.9),g(4.0),g(9.6),g(9.7),g(12.3),g(12.4),g(15.4),g(15.5)],[0,1,1,0,0,1,1,0,0,1])
preto=np.interp(tt,[g(17.6),g(18.1)],[1,0])
osk=np.zeros((N,2),np.float32); place(load(F('amb-osaka')),g(.6),g(18.1),rms=-40,fi=.3,fo=.1,loop=True,dst=osk)
osk_ab=filt(osk,hi=1500)*0.6                                            # no celular: abafado
mix+=(osk*cheia[:,None]+osk_ab*(1-cheia)[:,None])*preto[:,None]
ck=np.zeros((N,2),np.float32); place(L('amb-cozinha'),g(1.0),g(18.1),rms=-42,fi=.2,fo=.1,loop=True,dst=ck)
mix+=ck*(cozi*preto)[:,None]
# ===== b1 vídeo carrega =====
place(Lb('video-carrega'),g(0.0),peak=-24,fo=.05)
# ===== b4 lápis treme (7,4) e gira (8,0 -> para 9,6) =====
place(Lb('lapis-treme'),g(7.4),peak=-24,fo=.05)
OP('lapis-gira',g(8.0),peak=-16,fo=.3)
# ===== b5 colher treme + zumbido leve (10,4) =====
place(Lb('colher-treme'),g(10.4),peak=-22,fo=.2,pan=-.2)
place(Lb('zumbido-leve'),g(10.4),peak=-28,fi=.1,fo=.3)
# ===== b6 lápis freia e para (12,4 -> 13,2) =====
lg=load(F('lapis-gira')); place(cut(lg,GIRA-.6,len(lg)/R),g(13.2)-.6,peak=-18,fi=.1,fo=.3)
# ===== b7 celular na mesa (17,2) =====
place(Lb('celular-mesa'),g(17.2),peak=-24,fo=.1,pan=.15)
# ===== b8 cartão "E SE FOSSE VOCÊ?" (18,1) — sob o preto só isso (op3 = tom grave até a tela final) =====
cx=load(F('cartao-entra')); place(cx,g(18.1)-KEY['cartao-entra'],TF,peak=-18 if ESC['cartao-entra']=='op3' else -12,fo=.8)
# ===== b9/b10 pops dos cartões de comentário (23,4 e 25,3) =====
place(Lb('cartao-pop'),g(23.4),peak=-28,fo=.03); place(Lb('cartao-pop'),g(25.3),peak=-28,fo=.03)
# ===== b11 TELA FINAL (27,5–47,5): só o quarto de Osaka bem baixo + lápis girando e parando em ~31 (sem música) =====
place(load(F('amb-osaka')),TF,END,rms=-48,fi=.8,fo=2.5,loop=True)
OP('lapis-gira',g(31.0)-GIRA,peak=-24,fo=.3)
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
for f,v in TP.items():                    # limita em toda a janela da fala (pausas internas incluídas)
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
out=A+'AUDIO_sfx_parte9'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b_ in [(v['inicio'],v['fim'])]:
      seg=m[P(a):P(b_)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
