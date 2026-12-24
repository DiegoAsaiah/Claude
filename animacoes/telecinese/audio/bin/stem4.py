import subprocess,numpy as np,json,sys,os
# PARTE 4 (cena05): faixa de efeitos global 199.1 -> 318.55. Batidas de fonte-cena05/c05_d_tempo.js.
R=48000; T0=199.1; T=119.45; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
ESC={'amb-terreno':'op1','lata-voa':'op2','carro-sobe':'op3','carro-alarme':'op3','carro-cai':'op2'}   # escolhas do Asaiah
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
# ===== batidas (fonte-cena05/c05_d_tempo.js, t=0 -> 199.1) =====
Bk=dict(b1=199.10,b2a=203.60,b2b=206.60,b3=211.20,b4=215.70,b5=220.20,b6=226.70,b7=230.30,b8=232.80,b9=241.17,b10=246.93,b11=255.66,b12=259.66,b13=265.66,b14=270.68,b15=275.88,b16=279.38,b17=286.64,b18=293.72,b19=297.72,b20=302.85,b21=308.85,b22=312.45,b23=317.05)
b=lambda k,o=0: Bk[k]+o
T_CAI=b('b14',1.5); T_CAL=T_CAI+.45
# ===== camas =====
amb=np.zeros((N,2),np.float32)
place(load(F('amb-terreno')),199.1,b('b17',6.2),rms=-34,fi=1.2,fo=2.0,loop=True,cap=-22,dst=amb)
place(L('amb-noite_op1'),b('b17',4.2),318.55,rms=-37,fi=2.0,fo=1.2,loop=True,cap=-24,dst=amb)
amb*=dip(b('b17'),b('b17',4.0),-8,0.05,0.6)[:,None]     # replay congelado: mundo abafa
amb*=dip(b('b3',0.3),b('b3',2.3),-4,0.3,0.6)[:,None]
mix+=amb
place(L('dia1_op1'),b('b1',0.15),peak=-16,fo=0.3)          # cartão MESMO DIA
# ===== b2a/b2b: Caio volta correndo, ofegante; Téo engole seco =====
pt=L('passos-terra_op1'); place(pt,b('b2a',0.1),b('b2a',3.0),peak=-24,fi=0.05,fo=0.3,pan=(-0.4,0.2))
of=L('ofegante_op1'); place(cut(of,0.2,1.6),b('b2a',1.5),peak=-23,fi=0.05,fo=0.4)
place(L('engolir'),b('b2b',2.6),peak=-21,fo=0.05)
# ===== poder: zumbido em crescendo =====
zb=L('campo-zumbido_op1',rate=int(R*1.25)); zf=L('campo-zumbido_op1',rate=int(R*2))
def zumb(t0,t1,rms,fi,fo,src=zb):
  place(src,t0,t1,rms=rms,fi=fi,fo=fo,loop=True)
zumb(b('b3',0.65),b('b3',2.6),-38,0.3,0.4)
zumb(b('b4',0.25),b('b4',2.9),-34,0.3,0.35)
zumb(b('b5',0.05),b('b5',3.2),-30,1.0,0.25)
zumb(b('b12',0.0),b('b14',0.9),-27,0.5,0.01,src=zf)
fl_=np.zeros((N,2),np.float32); place(zf,b('b14',0.9),b('b14',1.5),rms=-27,fi=0.0,fo=0.0,loop=True,dst=fl_)   # pisca e apaga
s=[.15,.95,0,.7,.1,0]
for n,v in enumerate(s):
  i,j=P(b('b14',0.9+0.1*n)),P(b('b14',1.0+0.1*n)); fl_[i:j]*=v
mix+=fl_
# ===== latas =====
lv=load(F('lata-voa')); place(lv,at_peak(lv,b('b3',1.5)),peak=-14,fo=0.2)
place(L('lata-raspa_op1'),b('b4',1.0),b('b4',2.6),peak=-20,fi=0.02,fo=0.3)
place(L('pe-arrasta_op1'),b('b5',3.1),peak=-21,fo=0.25)        # Téo cambaleia
# ===== caderno / regra 3 / barras / lanterna =====
cl=L('caderno-lapis')
place(cl,b('b6',1.1),b('b6',3.3),peak=-26,fi=0.05,fo=0.2,loop=True)
pl=L('placa-regra_op2'); place(pl,at_peak(pl,b('b7',0.12)),peak=-11.5,fi=0.02,fo=0.1)
A8=233.20+3.15
place(cl,A8,b('b9'),peak=-29,fi=0.05,fo=0.2,loop=True)
lc=L('lanterna-clique_op1'); place(lc,at_peak(lc,b('b9',0.3)),peak=-20,fo=0.05)
# ===== REC =====
bp=L('bip-rec'); place(bp,at_peak(bp,b('b11',2.4)),peak=-24,fo=0.05)
# ===== carro =====
cs=load(F('carro-sobe')); place(cs,b('b12',0.4),T_CAI,peak=-15,fi=0.3,fo=0.05)
place(L('folhas-capo_op1'),b('b12',0.6),peak=-22,fo=0.3)
al=load(F('carro-alarme')); place(al,b('b12',2.8),b('b15',0.9),rms=-25,fi=0.01,fo=0.02,loop=True,cap=-14)
place(al[:int(R*0.18)],b('b15',1.0),peak=-24,fi=0.0,fo=0.12)    # bip engasgado: morre
place(L('pisca-alerta'),b('b12',2.8),b('b15',1.2),peak=-28,fi=0.01,fo=0.1,loop=True)
place(L('passarinhos-voam_op1'),b('b12',3.0),peak=-20,fo=0.4,pan=0.4)
place(L('cachorro-late_op1'),b('b12',4.2),peak=-26,fo=0.4,pan=-0.6)
place(L('poder-desliga_op1'),b('b14',0.9),peak=-18,fo=0.1)
cc=load(F('carro-cai')); place(cc,at_peak(cc,T_CAI+0.35),peak=-5,fi=0.0,fo=0.3)
place(L('calota-rola_op1'),T_CAL,b('b16'),peak=-20,fi=0.0,fo=0.4)
# ===== Neide =====
place(L('cortina-argolas_op1'),b('b16',0.6),peak=-20,fo=0.15)
# ===== replay de giz =====
gr=L('giz-risca_op1')
for t0 in (0.3,1.9,3.2): place(cut(gr,0,0.55),b('b17',t0),peak=-24,fi=0.01,fo=0.12)
pa_=L('poste-acende_op1'); place(pa_,b('b17',5.9),peak=-20,fo=0.3)
# ===== noite =====
place(L('saco-gelo_op1'),b('b19',1.2),peak=-22,fo=0.2)
place(L('aperto-mao_op1'),at_peak(L('aperto-mao_op1'),b('b20',3.2)),peak=-20,fo=0.1)
place(L('poste-estalo_op1'),at_peak(L('poste-estalo_op1'),b('b21',1.82)),peak=-22,fo=0.1)
place(L('celular-bolso'),b('b22',0.0),peak=-17,fo=0.1)          # gancho A: vibra
# ---- ducking pela voz
voz=np.zeros(N); TP=json.load(open(A+'tempos-parte4.json'))
for f,v in TP.items():
  if not f.endswith('.mp3'): continue
  w_=load(A+f).mean(1); s=P(v['inicio']); e=min(N,s+len(w_)); voz[s:e]+=w_[:e-s]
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
out=A+'AUDIO_sfx_parte4'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b in v['fala_global']:
      seg=m[P(a):P(b)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
