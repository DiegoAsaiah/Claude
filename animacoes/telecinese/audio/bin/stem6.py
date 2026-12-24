import subprocess,numpy as np,json,sys,os
# PARTE 6 (cena07): faixa de efeitos global 477.52 -> fim_parte do JSON. Batidas de tempos-parte6.json; eventos de fonte-cena07 (c07_e_anim.js, c07_f_cam.js).
R=48000; T0=477.52; T=json.load(open("/home/user/claude/animacoes/telecinese/audio/tempos-parte6.json"))["fim_parte"]-T0; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
ESC={'porta-sozinha':'op1','vidro-racha':'op1','porta-trancada':'op1'}   # ESCOLHAS DO ASAIAH (op1 = provisório até ele escolher). Rodar: python3 stem6.py vidro-racha=op2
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
# ===== batidas (global) =====
TJ=json.load(open(A+'tempos-parte6.json')); Bk=TJ['batidas_global']
b=lambda k,o=0: Bk[k]+o
END=T0+T
zb=L('campo-zumbido_op1',rate=int(R*1.25))
def zumb(t0,t1,rms,fi=0.25,fo=0.3): place(zb,t0,t1,rms=rms,fi=fi,fo=fo,loop=True)
# ===== laboratório à noite (b2 -> b8): amb-lab op3 mais baixo + bip do batimento (♥96 = 0,625 s) =====
place(L('amb-lab_op3'),b('b1',1.0),b('b8',0.4),rms=-40,fi=1.5,fo=0.6,loop=True,cap=-28)
bm=L('bip-monitor_op1'); t=b('b2',0.1)
while t<b('b8',0.2): place(bm,t,peak=-34,fo=0.02); t+=0.625
# b3: barra do cérebro sobe (b 6.0-8.4); 39,5 aparece (b 10.0)
place(L('barra-sobe_op1'),b('b3',6.0),peak=-30,fo=0.1)
place(bm,b('b3',10.0),peak=-27,fo=0.02)
# b4: o 42 pisca (de b 3.2, 0,4 s aceso / 0,4 s apagado)
al=L('alerta-42_op1'); t=b('b4',3.2)
while t<b('b5',-0.1): place(al,t,peak=-33,fo=0.03); t+=0.8
# b5: Téo engole seco
place(L('engolir'),b('b5',1.2),peak=-22,fo=0.05)
# ===== corredor (b8 -> b17) =====
cor=np.zeros((N,2),np.float32)
place(filt(L('amb-lab_op1'),hi=900),b('b8',-0.3),b('b17',0.2),rms=-46,fi=0.4,fo=0.4,loop=True,cap=-32,dst=cor)
cor*=dip(b('b14',0.0),b('b15',0.0),-6,0.6,0.3)[:,None]       # b14: só o zumbido
mix+=cor
place(filt(L('passos-tenis'),hi=1200),b('b8',0.0),b('b8',3.2),peak=-30,fi=0.05,fo=0.4,pan=(-0.4,0.1))   # passos de meia
# b11: porta abre sozinha (gira b 1.0-3.4), zumbido leve por baixo
zumb(b('b11',0.3),b('b11',3.6),-36)
place(load(F('porta-sozinha')),b('b11',0.95),b('b11',4.3),peak=-17,fi=0.02,fo=0.5)
# b14: zumbido do poder começa baixo (silêncio); b15: azul forte, vidro racha (5 estalos em b 0.3+0.7i)
zumb(b('b14',0.5),b('b15',0.0),-42,1.0,0.01)
zumb(b('b15',0.0),b('b16',1.2),-31,0.1,1.0)
vr=load(F('vidro-racha')); place(vr,b('b15',0.3)-peakidx(vr[:int(R*0.5)])/R,b('b15',0.3)+3.8,peak=-15,fi=0.005,fo=0.4,pan=0.25)
# ===== alojamento (b17 -> fim) =====
alo=np.zeros((N,2),np.float32)
place(filt(L('amb-noite_op1'),hi=2000),b('b17',-0.2),b('b25',0.4),rms=-46,fi=0.4,fo=0.4,loop=True,cap=-32,dst=alo)
mix+=alo
# b17: toca 2 vezes (insert do celular b 1.6-4.6)
ch=L('chamada-caixa-postal_op1'); tq=cut(ch,0.2,1.15)
for o in (1.8,3.2): place(tq,b('b17',o),peak=-25,fi=0.01,fo=0.15)
# b20: "Chamada encerrada" (b 2.4)
place(L('chamada-encerrada_op1'),b('b20',2.4),peak=-26,fo=0.05)
# b21: sombra dos pés (0.3-3.7), soldado tranca (clique em b 1.45, Téo reage em 1.6), sai
pe=filt(L('passos-equipamento'),hi=900)
place(cut(pe,0,1.2),b('b21',0.0),peak=-30,fi=0.1,fo=0.3,pan=0.4)
pt=load(F('porta-trancada')); place(pt,b('b21',1.45)-peakidx(pt)/R,peak=-15,fo=0.1,pan=0.3)
place(cut(pe,1.5,3.5),b('b21',3.4),peak=-31,fi=0.05,fo=0.6,pan=(0.4,0.8))
# b22: maçaneta treme + moldura estala (pelo poder: b 0.6 -> 12.0, sobe em 2.2 s), zumbido
g37=TJ['AUDIO_g37_teo.mp3']['inicio']; fimP=g37+11.4
mt=L('macaneta-treme_op1'); mtr=np.zeros((N,2),np.float32)
place(mt,b('b22',0.6),fimP+0.4,rms=-32,fi=2.2,fo=0.6,loop=True,dst=mtr,pan=0.3,cap=-22); mix+=mtr
zumb(b('b22',0.6),fimP+0.6,-33,2.2,0.7)
# b23-b24: tique do relógio baixo; b25: tique alto + pulso grave a cada número (b 0.6 + n)
rl=L('relogio-tictac'); place(rl,b('b23',0.0),b('b25',0.5),rms=-40,fi=0.5,fo=0.1,loop=True)
tk=cut(rl,0,0.25); pg=L('pulso-grave_op1')
for n in range(5):
  tt=b('b25',0.6+n)
  if tt>END-0.05: break
  place(tk,at_peak(tk,tt),peak=-14,fo=0.05); place(pg,tt,peak=-16,fo=0.2)
mix[P(END-0.12):]=0                      # corta para preto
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
out=A+'AUDIO_sfx_parte6'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b in [(v['inicio'],v['fim'])]:
      seg=m[P(a):P(b)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
