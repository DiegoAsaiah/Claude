import subprocess,numpy as np,json,sys,os
# PARTE 7 (cena08, A PONTE): faixa de efeitos global 624.19 -> 739.97. Batidas de tempos-parte7.json; eventos de fonte-cena08 (c08_d_tempo.js, c08_e_anim.js, c08_f_cam.js).
# Opções (ponte-racha, onibus-escorrega, moto-derrapa, bip-hospital) e sons menores: bin/sfx7.py.
R=48000; T0=624.19; T=json.load(open("/home/user/claude/animacoes/telecinese/audio/tempos-parte7.json"))["fim_parte"]-T0; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
ESC={'ponte-racha':'op1','onibus-escorrega':'op1','moto-derrapa':'op1','bip-hospital':'op1'}   # ESCOLHAS DO ASAIAH (op1 = provisório até ele escolher)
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
BRT=A+'sfx-parte7-bruto/'; Lb=lambda k,rate=R: load(BRT+k+'.mp3',rate)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from sfx7 import KEY
def OP(k,tkey,**kw): place(load(F(k)),tkey-KEY[k],**kw)        # opção escolhida, momento-chave em tkey (global)
TJ=json.load(open(A+'tempos-parte7.json')); Bk=TJ['batidas_global']
b=lambda k,o=0: Bk[k]+o
END=T0+T; FL=lambda f: TJ['AUDIO_'+f+'.mp3']['inicio']
# eventos da animação (fonte-cena08, em global)
tStop=b('b6',3.0); tPonta=b('b8',0.6); tCai=b('b13',0.9); tPega=tCai+0.45; tSolta=FL('g49_teo')+0.9
tSai=b('b11',2.8); tRun0=b('b12',0.2); tRun1=b('b13',-0.4); tMoto=b('b16',0.3); tMotoP=b('b16',3.0)
tDesce=b('b17',0.2); tChega=b('b17',2.4); tR0=tChega+0.6; tLaraSai=FL('l03_lara')-1.6; tJoelho=b('b21',0.2)
# ===== AMBIÊNCIA (chuva, vento, rio) num barramento próprio: abafa na câmera lenta (b9) e some no desmaio =====
amb=np.zeros((N,2),np.float32)
place(L('amb-chuva'),b('b1',0),b('b22',2.5),rms=-30,fi=1.2,fo=2.5,loop=True,dst=amb)
place(L('amb-vento'),b('b1',0),b('b22',2.5),rms=-38,fi=1.5,fo=2.5,loop=True,dst=amb)
place(L('amb-rio'),b('b1',0),b('b22',2.5),rms=-42,fi=1.5,fo=2.5,loop=True,dst=amb)
place(L('amb-chuva'),tSai-0.8,b('b22',2.5),rms=-33,fi=0.3,fo=2.5,loop=True,dst=amb,pan=0.2)   # b11: porta abre, chuva forte de fora
amb_lp=filt(amb,hi=500)
lento=1-dip(b('b9',0.0),b('b10',-0.2),-60,0.4,0.6)            # 1 dentro da câmera lenta
mix+=amb*(1-lento)[:,None]+amb_lp*lento[:,None]*db(-3)
# ===== COMBOIO andando (b2 -> para em tStop) + ônibus passando ao lado (b3) =====
cv=L('motor-carros_op1'); place(filt(cv,hi=1500),b('b1',0.5),tStop+0.6,rms=-36,fi=1.5,fo=2.5,loop=True)
place(filt(L('caminhoes'),hi=900),b('b1',0.5),tStop+0.4,rms=-42,fi=1.5,fo=2.5,loop=True)
place(filt(cv,hi=500),tStop,b('b13',0),rms=-48,fi=1.0,fo=2.0,loop=True)                        # motores parados em marcha lenta
place(filt(L('onibus-interior'),hi=1200),b('b3',-0.8),b('b5',1.5),rms=-36,fi=1.0,fo=1.5,loop=True,pan=(-0.6,-0.2))  # diesel ao lado
place(filt(L('onibus-interior'),hi=1600),b('b4',0),b('b5',0),rms=-40,fi=0.4,fo=0.4,loop=True)   # interior do ônibus (planos da Lara)
# Caio de moto atrás desde o início (decisão 2c): bem baixo
place(filt(Lb('moto-chega'),hi=900),b('b2',0.5),b('b2',4.5),rms=-50,fi=1.0,fo=1.5,pan=0.3)
# ===== b6 ESTALO + rachadura (opção), 2 cabos estalam (b6+1.3, +2.2), freio do carro =====
OP('ponte-racha',b('b6',0.2),peak=-6,fo=0.4)
cb=Lb('cabo-estala')
for o,pn in ((1.3,-0.3),(2.2,0.35)): place(cb,at_peak(cb,b('b6',o)),peak=-11,fo=0.3,pan=pn)
place(filt(L('carro-derrapagem'),hi=2500),b('b6',0.6),b('b6',3.0),peak=-22,fi=0.1,fo=0.8)      # freio no molhado
# ===== b7 concreto cede/inclina; cabos restantes arrebentam em série (b7+.15+i*.035 ≈ rajada) =====
place(Lb('concreto-cede'),b('b7',0.0),peak=-10,fi=0.2,fo=0.6)
for i in range(5): place(cb,at_peak(cb,b('b7',0.2+i*0.18)),peak=-17-i,fo=0.2,pan=(-0.5+0.25*i))
# ===== b7..b9 ônibus escorrega (opção), ponta quebra em tPonta, respingo da ponta no rio =====
OP('onibus-escorrega',b('b7',0.3),peak=-8,fo=0.6)
rp=Lb('respingo'); place(rp,at_peak(rp,tPonta+1.9),peak=-14,fo=0.6)
mu=filt(L('multidao-rua_op2'),lo=300,hi=1500)                                                    # gritos abafados no ônibus
place(mu,b('b8',0.0),b('b9',0.3),rms=-40,fi=0.3,fo=0.6,loop=True,pan=-0.3)
# ===== b9 câmera lenta: só coração (+ resto abafado) =====
place(L('coracao'),b('b9',0.0),b('b10',0.0),rms=-30,fi=0.3,fo=0.4,loop=True)
# ===== b10-b11: maçaneta, Vargas, porta abre (+x) =====
pa=L('porta-abre'); place(pa,b('b11',1.6),peak=-18,fo=0.2,pan=0.4)
# ===== b12 corrida: passos na água =====
ps=filt(L('passos-tenis'),lo=150); place(ps,tRun0,tRun1,peak=-24,fi=0.05,fo=0.3,loop=True)
place(filt(L('amb-chuva'),lo=2500),tRun0,tRun1,rms=-44,fi=0.1,fo=0.3,loop=True)                   # respingos dos pés
place(L('ofegante_op1'),tRun0+1.0,tRun1,rms=-40,fi=0.3,fo=0.3,loop=True)
# ===== b13 borda cede, ônibus despenca, campo pega (tPega) =====
place(Lb('concreto-cede'),tCai-0.4,tCai+1.2,peak=-12,fi=0.05,fo=0.4)
ci=L('campo-impacto_op3'); place(ci,at_peak(ci,tPega),peak=-5,fo=0.2)
# zumbido do campo segue o esforço: entra forte, assenta, sobe com o termômetro (39/40/41), treme no 41, abaixa na fala da Lara
zb=L('campo-zumbido_op1',rate=int(R*1.25)); zz=np.zeros((N,2),np.float32)
place(zb,tPega,tSolta+0.1,rms=-30,fi=0.05,fo=0.1,loop=True,dst=zz)
tt=(np.arange(N)/R)+T0; tp=b('b15',0)
eff=np.interp(tt,[tPega,tPega+1.0,tPega+3,tp,tp+3.5,tp+6.5,tp+7.5,b('b19',0),tSolta,tSolta+0.5],[1.6,1.6,0,0,1.2,2.4,3.6,3.6,3.0,3.0])
eff+=np.where((tt>tp+6.5)&(tt<tSolta),0.9*np.sin(2*np.pi*5.5*tt),0)                              # treme no 41
zz*=db(eff)[:,None]; mix+=zz
place(L('poder-desliga_op1'),tSolta,peak=-14,fo=0.3)
# termômetro: bip em cada número (39 aparece, 40, 41) e pisca baixinho no 41
bm=load(S+'bip-monitor_op1.mp3',rate=int(R*0.8))
for o in (0.2,3.5,6.5): place(bm,b('b15',o),peak=-20,fo=0.02)
t=b('b15',7.3)
while t<b('b20',0.3): place(bm,t,peak=-34,fo=0.02); t+=0.8
# ===== b16 moto chega + derrapa (opção) =====
place(Lb('moto-chega'),b('b16',-0.2),tMoto+1.0,peak=-20,fi=1.2,fo=0.3,pan=(0.5,0.1))
OP('moto-derrapa',b('b16',1.6),peak=-10,fo=0.4)
# ===== b17-b19 Caio força a porta, resgate: pessoas, passos =====
pf=Lb('porta-forcada'); place(pf,tChega-0.2,peak=-16,fo=0.2,pan=-0.2)
place(mu,tR0-0.3,tLaraSai+1.2,rms=-38,fi=0.8,fo=1.0,loop=True)
pe=filt(L('passos-equipamento'),lo=150); place(pe,tR0,tLaraSai+1.0,rms=-40,fi=0.6,fo=0.6,loop=True,pan=-0.2)
place(filt(L('passos-tenis'),lo=150),tLaraSai,tLaraSai+0.9,peak=-24,fo=0.2)                         # Lara pula na ponte
# ===== b20 campo apaga, ônibus cai no rio =====
place(rp,at_peak(rp,tSolta+1.75),peak=-6,fo=0.8)
# ===== b21 joelhos na poça; som some (desmaio) =====
place(filt(L('passos-terra_op1'),lo=200),tJoelho,tJoelho+0.6,peak=-20,fo=0.2)
place(cut(rp,0.2,1.0),tJoelho+0.05,peak=-26,fi=0.01,fo=0.4)
place(L('coracao'),b('b21',1.0),b('b23',0.0),rms=-34,fi=0.5,fo=1.0,loop=True)
desm=dip(b('b21',1.0),END,-40,0.01,0.01)*0+np.interp(tt,[b('b21',1.0),b('b23',0.0)],[1,0])      # tudo some até o preto
mix*=desm[:,None]
# ===== b23 preto: bip de hospital (opção) sob o eco da Lara =====
OP('bip-hospital',b('b23',0.3),peak=-20,fo=0.3)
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
for f,v in TP.items():                    # parte 7: limita em toda a janela da fala (pausas internas incluídas)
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
out=A+'AUDIO_sfx_parte7'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b_ in [(v['inicio'],v['fim'])]:
      seg=m[P(a):P(b_)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
