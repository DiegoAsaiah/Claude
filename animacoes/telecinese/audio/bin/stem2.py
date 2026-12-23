import subprocess,numpy as np,json
R=48000; T0=52.0; T=57.0; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
def load(f,rate=R):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(rate),'-f','f32le','-'],capture_output=True)
  return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
def db(x): return 10**(x/20)
def peakidx(x):
  m=np.abs(x).max(1); w=int(R*0.02); e=np.convolve(m,np.ones(w)/w,'same'); return int(np.argmax(e))
mix=np.zeros((N,2),np.float32)
def fadeio(x,i,o):
  ni,no=int(R*i),int(R*o)
  if ni: x[:ni]*=np.linspace(0,1,ni)[:,None]
  if no: x[-no:]*=np.linspace(1,0,no)[:,None]
  return x
def place(x,t0,t1=None,peak=None,rms=None,fi=0.01,fo=0.05,loop=False):
  x=x.copy()
  if loop and t1:
    need=int(R*(t1-t0)); reps=need//len(x)+1; x=np.tile(x,(reps,1))
  if t1: x=x[:int(R*(t1-t0))]
  if peak is not None: x*=db(peak)/(np.abs(x).max()+1e-9)
  if rms is not None: x*=db(rms)/(np.sqrt(np.mean(x**2))+1e-9)
  x=fadeio(x,fi,fo)
  s=int(R*t0)
  if s<0: x=x[-s:]; s=0
  e=min(N,s+len(x)); mix[s:e]+=x[:e-s]
def at_peak(x,tpk): return tpk-peakidx(x)/R
def hp(x,fc):
  from numpy.fft import rfft,irfft,rfftfreq
  X=rfft(x,axis=0); f=rfftfreq(len(x),1/R); X[f<fc]=0; return irfft(X,len(x),axis=0).astype(np.float32)
import sys
PLACA=sys.argv[1] if len(sys.argv)>1 else 'placa-regra_op3'   # troca fácil: python3 stem2.py placa-regra_op1
_place=place
def capx(x,cap):
  m=np.abs(x).max(1); w=int(R*0.006); g=np.minimum(1,db(cap)/(m+1e-9))
  g=np.lib.stride_tricks.sliding_window_view(np.pad(g,(w,w),'edge'),2*w+1).min(1)
  g=np.convolve(np.pad(g,(w,w),'edge'),np.ones(2*w+1)/(2*w+1),'valid')
  return (x*g[:,None]).astype(np.float32)
def place(x,t0,t1=None,cap=None,**k):
  if cap is not None:
    tmp=np.zeros((N,2),np.float32); global mix
    sv=mix; mix=tmp; _place(x,t0-T0,None if t1 is None else t1-T0,**k); mix=sv
    mix+=capx(tmp,cap); return
  _place(x,t0-T0,None if t1 is None else t1-T0,**k)   # tempos globais
def P(t): return int((t-T0)*R)
nm=['amb-cozinha','rua-manha','whip-pan','mastigar-cereal','tapinhas','celular-bolso','engolir','porta-abre','passos-tenis','bip-rec','caderno-lapis','colher-cai-tigela','chamada',PLACA]
L={k:load(S+k+'.mp3') for k in nm}
X='/tmp/claude-0/s/726547810303/scratchpad/raw2/'
# ---- ambiente: cozinha com buracos de silêncio (ventilador e olho fechado)
amb=np.zeros((N,2),np.float32); mix_save=mix; mix=amb
place(L['amb-cozinha'],52.0,109.0,rms=-36,fi=0.4,fo=0.3,loop=True)
mix=mix_save
g=np.ones(N)
def dip(a,b,dbv,fin,fout):
  ga=np.ones(N); i,j=P(a),P(b); nf,no=int(R*fin),int(R*fout)
  ga[i:j]=db(dbv); ga[i-nf:i]=np.linspace(1,db(dbv),nf); ga[j:j+no]=np.linspace(db(dbv),1,no); return ga
g*=dip(71.2,72.9,-10,0.15,0.6); g*=dip(105.05,106.55,-10,0.1,0.6)
mix+=amb*g[:,None]
# rua pela janela (vidro = passa-baixa)
def lp(x,fc):
  from numpy.fft import rfft,irfft,rfftfreq
  Xf=rfft(x,axis=0); f=rfftfreq(len(x),1/R); Xf[f>fc]*=0.15; return irfft(Xf,len(x),axis=0).astype(np.float32)
rua=lp(L['rua-manha'],3000)
place(rua,52.0,54.6,rms=-34,fi=0.4,fo=0.5)
place(rua,54.6,109.0,rms=-46,fi=0.8,fo=0.3,loop=True)
# ---- whips
wp=L['whip-pan']
for t,p in [(52.85,-16),(68.9,-16),(91.1,-30),(92.3,-30),(93.5,-30),(94.7,-30),(95.9,-30)]: place(wp,at_peak(wp,t),peak=p,fo=0.05)
place(lp(wp,1500),at_peak(wp,101.35),peak=-32,fo=0.05)           # mão passando (A19)
# ---- mastigar até congelar em 63.3 (corte seco)
place(L['mastigar-cereal'],52.6,63.3,rms=-30,fi=0.15,fo=0.012,loop=True,cap=-24)
# ---- relógio
tt=L['relogio-tictac'] if 'relogio-tictac' in L else load(S+'relogio-tictac.mp3')
place(tt,54.0,55.7,peak=-22,fi=0.1,fo=0.2,loop=True)
place(tt,71.2,72.9,peak=-30,fi=0.1,fo=0.3,loop=True)
t3=load(S+'relogio-tictac.mp3',rate=R//3)                              # 3x acelerado
place(t3,91.1,92.3,peak=-30,fi=0.05,fo=0.1,loop=True); place(t3,95.9,97.1,peak=-30,fi=0.05,fo=0.1,loop=True)
# ---- colher (mesmo tilintar aprovado da parte 1)
Tg=load(X+'colher-tigela.mp3')
ck=Tg[int(0.1*R):int(0.55*R)]; pi=peakidx(ck); ck=ck[max(0,pi-int(0.01*R)):pi+int(0.06*R)]
place(ck,58.0,peak=-20,fi=0.002,fo=0.03)                                 # A4 largada
for k,t in enumerate(np.linspace(58.6,59.55,8)): place(ck,t,peak=-22+3*k/7,fi=0.002,fo=0.03)   # A5
c=Tg[int(0.65*R):int(0.95*R)]; place(c,at_peak(c,59.6),peak=-18,fo=0.1)  # A6 sai
gt=Tg[int(0.95*R):int(1.4*R)]
for t,p in [(59.9,-26),(60.1,-28)]: place(gt,at_peak(gt,t),peak=p,fi=0.005,fo=0.1)
# ---- brilho da colher (campo-zumbido 2x agudo), contínuo 59.6–105.05, corte seco
z=load(S+'campo-zumbido_op1.mp3',rate=R//2); zr=load(S+'campo-zumbido_op1.mp3',rate=int(R/2.5)); z1=load(S+'campo-zumbido_op1.mp3')
br=np.zeros((N,2),np.float32); mix_save=mix; mix=br
place(z,59.6,67.0,rms=-34,fi=0.2,fo=0.4,loop=True)
place(z,66.6,105.05,rms=-38,fi=0.4,fo=0.004,loop=True)
mix=mix_save
gb=dip(63.4,65.3,-8,0.4,0.3)*dip(101.38,101.68,-9,0.05,0.1)
# tremor 101.75–102.2
i,j=P(101.75),P(102.2); tm=np.arange(j-i)/R; gb[i:j]*=1-0.5*(0.5+0.5*np.sin(2*np.pi*14*tm))
mix+=br*gb[:,None]
place(zr,63.4,65.3,rms=-36,fi=0.4,fo=0.3,loop=True)                      # sobe de tom
place(z1,101.38,101.68,rms=-38,fi=0.05,fo=0.1,loop=True)                  # afunda: desce de tom
place(ck,101.75,peak=-30,fi=0.002,fo=0.03)                               # "pega"
place(z,93.5,94.9,rms=-32,fi=0.15,fo=0.2,loop=True)                       # A17 cereais flutuando
# ---- ação
place(L['celular-bolso'],75.5,peak=-24,fo=0.08)
x=L['porta-abre']; place(x,at_peak(x,84.2),peak=-12,fo=0.15)
ps=L['passos-tenis'].copy()
place(ps,83.9,86.1,peak=-22,fi=0.02,fo=0.15)
place(ps[int(0.3*R):],94.7,95.9,peak=-30,fi=0.05,fo=0.15)
x=L['bip-rec']; place(x,at_peak(x,84.6),peak=-20,fo=0.05)
place(L['caderno-lapis'],93.5,peak=-28,fi=0.02,fo=0.15)
x=L[PLACA]; place(x,at_peak(x,97.3+0.207),peak=-11.5,fi=0.02,fo=0.1)   # baque da placa no mesmo ponto para qualquer op
place(L['colher-cai-tigela'],105.38,peak=-10,fi=0.0,fo=0.2)
# ---- ducking pela voz + limitador (igual parte 1)
voz=np.zeros(N); TP=json.load(open(A+'tempos-parte2.json'))
for f,v in TP.items():
  if not f.endswith('.mp3'): continue
  w=load(A+f).mean(1); s=P(v['inicio']); e=min(N,s+len(w)); voz[s:e]+=w[:e-s]
w=int(R*0.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same'))
on=(20*np.log10(env+1e-9)>-40).astype(float)
d=np.zeros(N); ca,cr=np.exp(-1/(0.03*R)),np.exp(-1/(0.25*R)); y=0.0
for i in range(0,N,48):
  cc=ca if on[i]>y else cr; y=on[i]+(y-on[i])*(cc**48); d[i:i+48]=y
mix*=db(-5*d)[:,None]
for a,b in [(74.4,74.9),(77.05,77.7),(80.38,80.6)]: mix*=dip(a,b,-6,0.05,0.1)[:,None]   # cama abre espaço
place(L['engolir'],74.3,peak=-20,fo=0.05)
x=L['tapinhas']; place(x,66.79,peak=-21,fo=0.05); place(x,67.09,peak=-21,fo=0.05)
ch=L['chamada'].copy(); ci=int(3.35*R); ch[ci:]*=db(4)
place(ch,77.05,peak=-20,fi=0.0,fo=0.05)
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
out=A+'AUDIO_sfx_parte2'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=-99
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b in v['fala_global']: worst=max(worst,20*np.log10(m[P(a):P(b)].max()+1e-9))
print('pior pico L+R sob fala %.1f dB | pico total %.1f dB'%(worst,20*np.log10(np.abs(mix).max())))
