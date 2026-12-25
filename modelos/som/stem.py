import subprocess,numpy as np,json
R=48000; T=52.0; N=int(R*T)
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
L={k:load(S+k+'.mp3') for k in ['amb-chuva-antiga','amb-vento','amb-rio','amb-cidade','amb-cozinha','caminhoes','helicoptero','pisca-alerta','onibus-interior','carro-derrapagem','colher-chao','coracao','trovao','memoria-whoosh','sirenes-doppler','passos-equipamento','laser-zumbido','whoosh-reverso','ponte_op3','campo-impacto_op3','campo-zumbido_op1','exercito_op1','rebobinar_op3','dia1_op1']}
X='/tmp/claude-0/s/726547810303/scratchpad/raw2/'
for k in ['ponte-gemido','onibus-freio-ar','mao-vidro','colher-treme']: L[k]=load(X+k+'.mp3')
# --- ambiences (ponte) ---
for a,b in [(0.0,21.2),(28.9,51.0)]:
  fi=0.01 if a==0 else 0.25
  place(L['amb-chuva-antiga'],a,b,rms=-38,fi=fi,fo=0.35,loop=True)
  place(L['amb-vento'],a,b,rms=-35,fi=fi,fo=0.35,loop=True)
  place(L['amb-rio'],a,b,rms=-37,fi=fi,fo=0.35,loop=True)
  place(L['amb-cidade'],a,b,rms=-41,fi=fi,fo=0.35,loop=True)
place(L['campo-zumbido_op1'],2.6,21.0,rms=-29,fi=0.3,fo=0.3,loop=True)
place(L['campo-zumbido_op1'],29.0,40.7,rms=-29,fi=0.3,fo=0.1,loop=True)
place(L['campo-zumbido_op1'][int(1.7*R):],40.6,48.9,rms=-36,fi=0.1,fo=0.15,loop=True)
place(L['campo-zumbido_op1'],49.3,51.0,rms=-29,fi=0.2,fo=0.1,loop=True)   # E20: some por um instante
place(L['pisca-alerta'],3.9,20.5,rms=-42,fi=0.2,fo=0.3,loop=True)
place(L['caminhoes'],16.0,20.5,rms=-33,fi=0.5,fo=0.4,loop=True)
place(L['caminhoes'],29.0,41.5,rms=-33,fi=0.3,fo=0.6,loop=True)
place(L['onibus-interior'],7.5,12.5,rms=-40,fi=0.5,fo=0.3,loop=True)       # E8 rangido de longe
place(L['onibus-interior'],12.5,16.0,rms=-32,fi=0.3,fo=0.4,loop=True)      # A3
place(L['amb-cozinha'],21.5,28.2,rms=-36,fi=0.3,fo=0.3,loop=True)          # A6
# --- eventos ---
place(L['caminhoes'],0.0,1.3,peak=-10,fi=0.01,fo=0.4)                       # E1 motor (provisório: diesel)
place(L['ponte_op3'],0.6,peak=-4)
x=L['ponte-gemido']; place(x,at_peak(x,1.0),peak=-8,fo=0.3)          # E7 estrutura gemendo antes do impacto
place(L['onibus-freio-ar'],0.1,peak=-13,fo=0.3)                        # E1 freio a ar = é ônibus
x=L['ponte-gemido']; place(x,at_peak(x,8.3),peak=-22,fo=0.4)          # E8 rangido distante
x=L['mao-vidro']; place(x,at_peak(x,12.8),peak=-20,fo=0.1)            # E9 mão no vidro                                          # E2-E4
x=L['carro-derrapagem']; place(x,at_peak(x,1.6),peak=-9)                   # E3 derrapagem
place(L['campo-impacto_op3'],2.0,peak=-3)                                  # E5
x=L['memoria-whoosh']; place(x,at_peak(x,21.2),peak=-9,fo=0.3)            # E11
T=load(X+'colher-tigela.mp3')
ck=T[int(0.1*R):int(0.55*R)]; pi=peakidx(ck); ck=ck[max(0,pi-int(0.01*R)):pi+int(0.06*R)]   # um tilintar curto
for k,tt in enumerate([23.20,23.26,23.31,23.36,23.41,23.45,23.49,23.53]):  # tremor: 8 tilintares crescendo
  place(ck,tt,peak=-24+4*k/7,fi=0.002,fo=0.03)
c=T[int(0.65*R):int(0.95*R)]; place(c,at_peak(c,23.55),peak=-15,fo=0.1)    # tilintar ao sair da tigela
g=T[int(0.95*R):int(1.4*R)]
for tt,pp in [(24.05,-22),(24.23,-24),(24.41,-26)]: place(g,at_peak(g,tt),peak=pp,fi=0.005,fo=0.1)  # gotas caindo na tigela
z=load(S+'campo-zumbido_op1.mp3',rate=R//2)                                # E13 brilho da colher = zumbido 2x agudo
place(z,23.55,28.9,rms=-40,fi=0.2,fo=0.15,loop=True)
x=L['whoosh-reverso']; place(x,at_peak(x,28.9),peak=-6,fo=0.02)            # E14
place(L['passos-equipamento'],16.0,20.5,peak=-16,fi=0.3,fo=0.4,loop=True)  # E10
place(L['passos-equipamento'],29.0,38.5,peak=-16,fi=0.3,fo=0.5,loop=True)  # E17
place(L['laser-zumbido'],29.0,38.5,peak=-20,fi=0.2,fo=0.5,loop=True)
x=L['sirenes-doppler']; place(x,at_peak(x,33.2),peak=-18,fo=0.5)          # E15
place(L['exercito_op1'],31.5,peak=-13)                                     # E15/E16 escolhido
place(L['helicoptero'],32.5,36.0,rms=-34,fi=0.8,fo=0.8,loop=True)         # E16
place(hp(L['helicoptero'],150),42.0,50.5,rms=-40,fi=1.0,fo=0.8,loop=True) # E19b
place(L['rebobinar_op3'],39.2,peak=-4)                                     # E18
x=L['trovao']; place(x,at_peak(x,48.75),peak=-11,fo=0.4)                  # E19c
x=L['coracao']; place(x,at_peak(x,49.05),peak=-11,fo=0.2)                 # E20
# duck E17 "sem picos" 35.4-38.5
g=np.ones(N); a,b=int(35.4*R),int(38.5*R); g[a:b]=db(-4); 
# --- ducking pela voz ---
voz=np.zeros(N)
for f,t in [('AUDIO_g01_teo.mp3',3.6),('AUDIO_g02_teo.mp3',21.2),('AUDIO_g03_teo.mp3',28.9),('AUDIO_g04_teo.mp3',40.5)]:
  v=load(A+f).mean(1); s=int(t*R); e=min(N,s+len(v)); voz[s:e]+=v[:e-s]
w=int(R*0.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same'))
on=(20*np.log10(env+1e-9)>-40).astype(float)
# attack 30ms, release 250ms
d=np.zeros(N); ca,cr=np.exp(-1/(0.03*R)),np.exp(-1/(0.25*R)); y=0.0
for i in range(0,N,48):
  c=ca if on[i]>y else cr
  y=on[i]+(y-on[i])*(c**48); d[i:i+48]=y
gain=db(-5*d)
mix*= (gain*g)[:,None]
# limitador: com voz ativa, nenhum pico de SFX acima de -12 dB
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
lim=np.interp(np.arange(N),np.arange(len(blk))*bl,blk)
mix*=lim[:,None]
c=int(51.0*R); f=int(0.1*R); mix[c:c+f]*=np.linspace(1,0,f)[:,None]; mix[c+f:]=0
dd=L['dia1_op1'].copy(); c0=int(0.72*R); n=int(0.15*R)
tail=dd[c0-n:c0].copy()*np.exp(-np.linspace(0,2.5,n))[:,None]
dd[c0:c0+n]+=tail
place(dd,50.3,peak=-4,fi=0.0,fo=0.12)
pk=np.abs(mix).max()
if pk>db(-1): mix*=db(-1)/pk
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',A+'AUDIO_sfx_parte1.wav'],input=mix.astype(np.float32).tobytes())
# report
segs=[(3.89,19.79),(21.48,27.72),(29.18,38.47),(40.80,50.28)]
m=np.abs(mix).max(1)
for a,b in segs:
  print('fala',a,b,'pico sfx %.1f dB'%(20*np.log10(m[int(a*R):int(b*R)].max())))
for t in []:
  seg=mix[int(t*R):int((t+2)*R)]; print('%4.0f-%2.0f rms %.1f pk %.1f'%(t,t+2,10*np.log10(np.mean(seg**2)+1e-12),20*np.log10(np.abs(seg).max()+1e-9)))
