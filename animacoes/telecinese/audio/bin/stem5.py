import subprocess,numpy as np,json,sys,os
# PARTE 5 (cena06): faixa de efeitos global 318.55 -> 477.52. Batidas e eventos de fonte-cena06 (c06_d_tempo.js, c06_e_anim.js, c06_f_cam.js).
R=48000; T0=318.55; T=158.97; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
ESC={'celular-madeira':'op3','multidao-rua':'op1','motor-carros':'op1','amb-lab':'op3','caixa-sobe':'op2'}   # escolhas do Asaiah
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
# ===== batidas (page t, +318.55) =====
BP=dict(b1=0,b2=2.5,b3=6.5,b4=14.2,b5=18.7,b6=23.7,b7=31.8,b8=37.3,b9=43.3,b10=44.3,b11=52.7,b12=62.5,b13=75.11,b14=77.61,b15=84.61,b16=92.65,b17=96.15,b18=108.54,b19=115.85,b20=122.85,b21=128.85,b22=133.93,b23=139.93,b24=149.47,b25=155.47)
Bk={k:v+T0 for k,v in BP.items()}
b=lambda k,o=0: Bk[k]+o
END=T0+T
# ===== quarto (madrugada b1-b3): noite baixinha =====
place(L('amb-noite_op1'),T0,b('b4',0.5),rms=-44,fi=0.5,fo=1.5,loop=True,cap=-30)
# b4-b9: quarto de dia, rua distante bem baixa (sem silêncio digital)
place(filt(L('rua-manha'),hi=1500),b('b4',-0.5),b('b9',0.8),rms=-46,fi=1.5,fo=0.5,loop=True,cap=-32)
# b2: celular vibra na madeira (vib 1 de b2 0 até a mão pegar em b2 3.4)
place(load(F('celular-madeira')),b('b2',0.0),b('b2',3.5),peak=-17,fi=0.01,fo=0.15)
# b3: notificações empilhando (cards entre u .5 e 2.9); b4: 40 mi (b4 1.2)
nt=L('notificacoes_op1'); place(nt,b('b3',0.45),b('b3',3.0),peak=-21,fi=0.01,fo=0.3)
place(nt,b('b4',1.15),b('b4',2.6),peak=-22,fi=0.01,fo=0.3)
# b5: carimbo "É FAKE?" (u 3.85-4.0)
cf=L('carimbo-fake_op1'); place(cf,at_peak(cf,b('b5',3.95)),peak=-12,fo=0.1)
# b7: chamada para o Caio (toques em u .3/1.2/2.1, caixa postal em 2.9)
ch=L('chamada-caixa-postal_op1'); tq=cut(ch,0.2,1.15)
for o in (0.3,1.2,2.1): place(tq,b('b7',o),peak=-22,fi=0.01,fo=0.15)
place(cut(ch,9.8,12.0),b('b7',2.9),peak=-22,fi=0.02,fo=0.3)
# ===== b8: cortina abre (0.35-0.85) e fecha (3.7-4.05); multidão pela janela =====
co=L('cortina_op1'); place(cut(co,0,1.2),b('b8',0.3),peak=-21,fi=0.01,fo=0.3)
place(cut(co,0,1.0),b('b8',3.65),peak=-22,fi=0.01,fo=0.3)
mu=load(F('multidao-rua')); muf=filt(mu,hi=700)          # abafada (janela fechada)
crowd=np.zeros((N,2),np.float32)
place(muf,b('b8',-1.5),b('b9',0.6),rms=-38,fi=1.2,fo=0.4,loop=True,dst=crowd)
place(mu,b('b8',0.3),b('b8',4.1),rms=-28,fi=0.45,fo=0.35,loop=True,dst=crowd)     # janela aberta
place(muf,b('b13',0.0),b('b15',0.0),rms=-34,fi=0.8,fo=0.3,loop=True,dst=crowd)     # rua, abafada
place(mu,b('b13',1.6),b('b14',6.3),rms=-37,fi=0.4,fo=0.4,loop=True,dst=crowd)      # fresta da cortina
place(mu,b('b15',0.0),b('b17',0.0),rms=-33,fi=0.05,fo=0.35,loop=True,dst=crowd)    # porta aberta
crowd*=dip(b('b14',1.0),b('b15',0.0),-7,1.2,0.01)[:,None]                           # multidão se abre e cala
mix+=crowd
# ===== quadro-negro (b9 .5 -> b13): giz =====
gr=L('giz-risca_op1')
def giz(t0,d,pk=-27):
  x=gr if d>1.8 else cut(gr,0,d); place(x,b(*t0) if isinstance(t0,tuple) else t0,t1=None,peak=pk,fi=0.01,fo=0.12,loop=False)
GZ=[('b10',0.4,1.8),('b10',3.0,1.3),('b10',4.2,0.5),('b10',4.5,0.4),('b10',5.2,0.6),('b11',0.6,1.2),('b11',1.7,0.5),('b11',4.9,1.0),('b11',6.3,1.0),('b11',7.5,1.0),('b11',8.5,1.0),('b12',0.8,1.2),('b12',2.0,0.5),('b12',2.7,0.5),('b12',3.0,0.6),('b12',5.0,0.5)]
for k,o,d in GZ: giz(b(k,o),d)
# ===== motor dos carros pretos: entra grave no quadro, cresce, para em b14 1.6 =====
mo=load(F('motor-carros')); mo=mo[int(R*2.0):]
mot=np.zeros((N,2),np.float32)
place(mo,b('b12',7.4),b('b14',2.3),peak=-14,fi=3.5,fo=0.7,dst=mot)
mot*=dip(b('b12',7.4),b('b12',11.0),-9,0.01,1.4)[:,None]          # sob o giz, só um ronco
mix+=filt(mot,hi=4000)
# b14: porta do SUV (2.0-2.45) e botas (Vargas desce 2.35-3.3, caminha até a porta)
pe=L('passos-equipamento')
place(cut(L('porta-abre'),0,1.2),b('b14',1.95),peak=-20,fi=0.01,fo=0.2,pan=-0.2)
place(pe,b('b14',2.35),b('b14',4.4),peak=-19,fi=0.02,fo=0.4,pan=(-0.3,0.0))
# b15: porta da casa abre; b16: Téo engole seco depois da fala do Vargas
po=load(S+'porta-abre_op1.mp3'); place(cut(po,0,2.2),b('b15',-0.15),peak=-18,fi=0.01,fo=0.4)
place(L('engolir'),b('b16',0.35),peak=-21,fo=0.05)
# ===== laboratório (b17 -> fim): cama amb-lab =====
lab=np.zeros((N,2),np.float32)
place(load(F('amb-lab')),b('b17',-0.2),END,rms=-36,fi=0.6,fo=0.8,loop=True,cap=-24,dst=lab)
lab*=dip(b('b21',1.2),b('b22',0.0),-8,0.4,0.9)[:,None]          # silêncio do 10/10
mix+=lab
cx=load(F('caixa-sobe')); cxs=cut(cx,0,1.4); cxl=cut(cx,0,2.2)
bp=L('bip-certo_op1')
zb=L('campo-zumbido_op1',rate=int(R*1.25))
def zumb(t0,t1,rms,fi=0.25,fo=0.3): place(zb,t0,t1,rms=rms,fi=fi,fo=fo,loop=True)
# b19: caixa 1 (vazia, leve) 0.8-2.2; caixa 2 (objeto) 3.0-4.55, bip em 4.6
zumb(b('b19',0.55),b('b19',2.3),-36)
place(cxs,b('b19',0.8),peak=-24,fi=0.02,fo=0.3)
zumb(b('b19',2.45),b('b19',4.9),-31)
place(cut(cx,0,1.7),b('b19',3.0),peak=-21,fi=0.02,fo=0.3)
place(bp,b('b19',4.6),peak=-20,fo=0.03)
# b20: 8 tentativas a cada .75 s, bip no meio
zumb(b('b20',0.0),b('b21',0.0),-34,0.1,0.1)
for i in range(8):
  place(cut(cx,0,0.62),b('b20',0.75*i+0.15),peak=-25,fi=0.01,fo=0.15)
  place(bp,b('b20',0.75*i+0.45),peak=-21,fo=0.03)
# b21: caixa 3 sobe devagar (0.2-4.6), bip do 10/10 em 1.3
zumb(b('b21',0.0),b('b21',1.9),-32,0.05,0.6)
place(cxl,b('b21',0.2),peak=-23,fi=0.05,fo=0.6)
place(bp,b('b21',1.3),peak=-18,fo=0.05)
# b22: celular vibra no bolso
place(L('celular-bolso'),b('b22',0.0),peak=-17,fo=0.1)
# b25: Vargas bloqueia o tablet (1.55), corta para preto
tb=L('tablet-bloqueia_op1'); place(tb,at_peak(tb,b('b25',1.55)),peak=-14,fo=0.03)
mix*=dip(b('b25',2.3),END+1,-40,0.6,0.0)[:,None]
# ---- ducking pela voz
voz=np.zeros(N); TP=json.load(open(A+'tempos-parte5.json'))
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
out=A+'AUDIO_sfx_parte5'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b in v['fala_global']:
      seg=m[P(a):P(b)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
