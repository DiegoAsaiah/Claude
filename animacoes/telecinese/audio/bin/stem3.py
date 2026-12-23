import subprocess,numpy as np,json,sys,os
R=48000; T0=109.0; T=90.1; N=int(R*T)
S='/home/user/claude/revisao/sfx/'; A='/home/user/claude/animacoes/telecinese/audio/'
# escolhas provisórias (troca: python3 stem3.py liquidificador=op1 geladeira-cai=op2 ...)
ESC={'placa-regra':'op2','liquidificador':'op1','geladeira-treme':'op3','geladeira-cai':'op1','caderno-sobe':'op1','amb-corredor':'op2'}   # escolhas do Asaiah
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
X2='/tmp/claude-0/s/726547810303/scratchpad/raw2/'
Tg=load(X2+'colher-tigela.mp3'); ck=Tg[int(0.1*R):int(0.55*R)]; pi=peakidx(ck); ck=ck[max(0,pi-int(0.01*R)):pi+int(0.06*R)]
ckg=load(X2+'colher-tigela.mp3',rate=int(R*1.6)); ckg=ckg[int(0.16*R):int(0.88*R)]; pi=peakidx(ckg); ckg=ckg[max(0,pi-int(0.01*R)):pi+int(0.1*R)]  # tique mais grave
ps=L('passos-tenis'); passo=lambda k: cut(ps,[0.45,1.02,1.45,1.88,2.36,2.82,3.31,3.85][k],[0.45,1.02,1.45,1.88,2.36,2.82,3.31,3.85][k]+0.32)
psl=L('passos-tenis',rate=int(R/1.15))   # passos da Lara: mais leves/agudos
def passos(t0,t1,step,peak,src=ps,pan=None,jit=0):
  ts=np.arange(t0,t1,step)
  for n,t in enumerate(ts):
    k=n%8; seg=cut(src,[0.45,1.02,1.45,1.88,2.36,2.82,3.31,3.85][k],[0.45,1.02,1.45,1.88,2.36,2.82,3.31,3.85][k]+0.32)
    pp=None if pan is None else pan[0]+(pan[1]-pan[0])*n/max(1,len(ts)-1)
    place(seg,t,peak=peak-(1.5 if n%2 else 0),fi=0.003,fo=0.08,pan=pp)
# ================= COZINHA 109.0–159.3 =================
amb=np.zeros((N,2),np.float32)
place(L('amb-cozinha'),109.0,159.35,rms=-36,fi=0.0,fo=0.45,loop=True,dst=amb)
place(filt(L('rua-manha'),hi=3000),109.0,159.35,rms=-46,fi=0.0,fo=0.45,loop=True,dst=amb)
amb*=dip(134.0,158.8,-3,0.6,0.3)[:,None]          # explicação: cama -3 dB
amb*=dip(117.72,118.5,-9,0.02,0.6)[:,None]        # depois do baque, a cozinha "segura o fôlego"
mix+=amb
# armário de baixo (porta pequena = porta-abre mais agudo)
pa=L('porta-abre',rate=int(R/1.35)); pa=filt(pa,hi=4000)
place(pa,at_peak(pa,109.75),peak=-22,fo=0.15)
place(cut(pa,0,0.12),110.6,peak=-22,fo=0.04)                  # fecha
lq=load(F('liquidificador')); lqi=peakidx(lq)
place(cut(lq,lqi/R-0.02,lqi/R+0.12),110.2,peak=-26,fo=0.06)    # pega o liquidificador
# B1 liquidificador sacudindo 111.75–114.5 (sem motor)
place(lq,111.6,114.55,peak=-17,fi=0.15,fo=0.08)
z1=L('campo-zumbido_op1'); z2=L('campo-zumbido_op1',rate=R//2); zg=L('campo-zumbido_op1',rate=int(R*1.25)); zgg=L('campo-zumbido_op1',rate=int(R*2))
place(zg,111.75,114.5,rms=-33,fi=0.25,fo=0.006,loop=True)      # brilho mais grave que a colher (peso)
lz=L('luz-geladeira_op1',rate=int(R/1.25))
place(cut(lz,0.05,0.3),at_peak(cut(lz,0.05,0.3),114.05),peak=-16,fo=0.05)   # tampa estoura
SPL=S+'vitamina-espirra_op1.mp3'
if os.path.exists(SPL):
  sp=load(SPL); place(sp,at_peak(sp,114.12),t1=None,peak=-17,fo=0.1)
place(ck,114.5,peak=-24,fi=0.002,fo=0.03)                      # tampa cai
place(cut(lq,lqi/R-0.02,lqi/R+0.2),114.7,peak=-17,fo=0.08)     # clac na base
place(filt(cut(load(F('caderno-sobe')),0.3,0.7),hi=2500),114.85,peak=-32,fi=0.03,fo=0.1)  # limpa rosto (pano)
# B3 geladeira 116.3–118.0
gt=load(F('geladeira-treme'))
place(gt,116.25,117.72,peak=-14,fi=0.12,fo=0.012)
ef=np.zeros((N,2),np.float32); place(zgg,116.3,117.7,rms=-28,fi=0.3,fo=0.004,loop=True,dst=ef)
i,j=P(116.3),P(117.7); tm=np.arange(j-i)/R; ramp=np.linspace(db(-4),db(4),j-i)
ef[i:j]*=(ramp*(1-0.45*(0.5+0.5*np.sin(2*np.pi*9*tm))))[:,None]; mix+=ef      # poder engasgando, corte seco
place(cut(lz,0.0,0.4),117.12,peak=-24,fo=0.1)                   # luz da geladeira (clique na fresta)
place(ckg,117.6,peak=-25,fi=0.002,fo=0.05)                      # ímã no chão
gc=load(F('geladeira-cai')); place(gc,at_peak(gc,117.72),peak=-6.5,fi=0.0,fo=0.3)
tc=L('teo-cai-sentado_op1'); place(tc,at_peak(tc,117.95),peak=-15,fo=0.15)
place(passo(3),118.1,peak=-22,fi=0.003,fo=0.08)                 # Caio dá um passo para trás
of=L('ofegante_op1'); place(cut(of,0.3,1.15),118.05,peak=-21,fi=0.03,fo=0.25)   # Téo ofegante (antes do suspiro do g13)
passos(119.0,119.8,0.4,-29)                                     # Caio anda
place(L('barriga-ronca_op1'),120.55,peak=-17,fo=0.15)            # barriga ronca
passos(122.5,122.9,0.35,-28)
place(pa,at_peak(pa,122.85),peak=-24,fo=0.15)                   # armário de cima
place(cut(pa,0,0.12),123.4,peak=-23,fo=0.04)
cs2=L('caderno-sobe_op2')
place(filt(cut(cs2,1.3,1.75),hi=5000),123.0,peak=-26,fi=0.01,fo=0.1)       # saco de pão (papel)
place(filt(cut(cs2,1.4,1.75),hi=5000),123.72,peak=-24,fi=0.005,fo=0.1)     # saco na ilha
mc=L('mastigar-cereal')
cr=[(0.2,0.45),(0.48,0.75),(0.97,1.25),(0.77,1.0),(2.85,3.1),(3.37,3.65)]
for n,(t,(a,b)) in enumerate(zip([123.8,124.3,124.8,125.3,125.8,126.3],cr)):
  place(filt(cut(mc,a,b),hi=7000),t-0.04,peak=-21 if n<5 else -24,fi=0.003,fo=0.08,cap=-21)   # 6 mordidas separadas
passos(126.9,127.6,0.35,-29)
tp=L('tapinhas'); place(cut(tp,0.4,0.8),at_peak(cut(tp,0.4,0.8),127.75),peak=-25,fo=0.05)   # mão na testa
wp=L('whip-pan')
place(filt(wp,hi=1500),at_peak(wp,128.3),peak=-32,fo=0.05)       # tira a mão rápido
for t in (128.5,128.75): place(filt(wp,hi=1200),at_peak(wp,t),peak=-36,fo=0.05)   # sacode a mão
# B7 REGRA 2 = mesmo som da REGRA 1
_pl=L('placa-regra_'+ESC['placa-regra']); place(_pl,at_peak(_pl,132.207),peak=-11.5,fi=0.02,fo=0.1)
place(filt(wp,hi=2000),at_peak(wp,133.85),peak=-28,fo=0.05)      # placa sai
# ================= ESQUEMA DE GIZ 134–158.8 =================
gz=filt(L('caderno-lapis'),lo=900)
place(gz,134.3,135.6,peak=-30,fi=0.02,fo=0.15,loop=True)         # giz desenha o boneco
wr=L('whoosh-reverso'); place(filt(wr,hi=2500),136.1,peak=-31,fi=0.1,fo=0.05)   # tanque enche
place(cut(gz,0,0.4),138.07,peak=-29,fi=0.01,fo=0.08)              # seta dos olhos
place(filt(wr[::-1].copy(),lo=300),142.3,peak=-25,fi=0.0,fo=0.2)  # "puf" de giz
for t in (143.5,144.2,144.9): place(ck,t,peak=-27,fi=0.002,fo=0.03)   # ícones
bp=L('bip-rec',rate=int(R*1.4))
for t in (145.6,146.1): place(bp,at_peak(bp,t),peak=-30,fo=0.05)      # tanque vazio piscando
place(filt(cut(cs2,1.35,1.75),hi=6000),146.7,peak=-27,fi=0.005,fo=0.1)  # notinha "CONTA"
place(gz,150.5,153.1,peak=-31,fi=0.05,fo=0.2,loop=True)           # seta de giz
place(wp,at_peak(wp,159.1),peak=-16,fo=0.05)                      # whip para a faculdade
# ================= CORREDOR 159.1–193.1 =================
co=np.zeros((N,2),np.float32)
place(load(F('amb-corredor')),159.05,199.1,rms=-34,fi=0.35,fo=0.05,loop=True,cap=-24,dst=co)
gco=dip(165.6,168.74,-6,0.6,0.5)*dip(170.3,173.4,-5,0.08,0.6)*dip(183.35,184.9,-30,0.3,0.5)*dip(192.96,197.56,-3,0.1,0.3)*dip(163.4,164.4,-4,0.15,0.4)
mu=filt(co,hi=700); w=np.zeros(N); i,j=P(163.4),P(164.4); w[i:j]=np.sin(np.linspace(0,np.pi,j-i))   # entrada da Lara: abafa 1 s
co=co*(1-w)[:,None]+mu*w[:,None]
mix+=co*gco[:,None]
passos(160.5,163.4,0.5,-27)                                        # Téo chegando, cansado
passos(163.4,168.1,0.47,-29,src=psl,pan=(0.6,-0.3))                # Lara passando
fv=filt(filt(L('fone-vazando_op1'),lo=900),hi=4500)
place(fv,163.4,168.2,rms=-46,fi=0.6,fo=0.5,loop=True,pan=(0.6,-0.3))
place(fv,170.3,183.6,rms=-50,fi=0.6,fo=0.08,loop=True)
cor=L('coracao'); place(cor,165.6,168.6,rms=-31,fi=0.2,fo=0.4,loop=True)
place(cut(tc,0.7,1.1),168.2,peak=-22,fo=0.08)                      # esbarrão
place(filt(wp,hi=1200),at_peak(wp,168.95),peak=-36,fo=0.05)        # Téo vira para olhar
c1=L('caderno-sobe_op1')
fl=filt(cut(c1,0.1,1.8),hi=6000); place(fl,168.6,170.3,peak=-27,fi=0.05,fo=0.006)   # caderno caindo devagar, folhas abrindo; corta seco
ci=L('campo-impacto_op3',rate=int(R/1.5)); place(ci,at_peak(ci,170.3),peak=-21,fi=0.01,fo=0.08)   # PARA no ar (mesmo impacto do poder, pequeno)
place(z2,170.3,172.95,rms=-36,fi=0.02,fo=0.05,loop=True)          # paira com o brilho da colher
i,j=P(170.3),P(170.55)
place(ck,170.5,peak=-31,fi=0.002,fo=0.03)                          # quiquezinho
hz=np.zeros((N,2),np.float32); place(zgg,170.3,173.65,rms=-31,fi=0.12,fo=0.3,loop=True,dst=hz)
gh=np.interp(np.arange(N)/R+T0,[170.3,172.05,172.4,173.3,173.65],[db(-10),db(-10),db(0),db(3),db(3)])
hz*=gh[:,None]; mix+=hz   # poder fraco no congelamento (170.3), cresce no dedo (172.05), some em 173.65
place(filt(wr,lo=400),172.95,173.35,peak=-24,fi=0.25,fo=0.006)     # caderno voa de volta
cs=load(F('caderno-sobe')); place(cut(cs,1.7,2.0),173.33,peak=-21,fi=0.003,fo=0.08)   # ela pega: tapinha de papel
place(filt(cut(cs2,1.35,1.75),hi=5000),173.7,peak=-30,fi=0.01,fo=0.1)   # caderno no peito
place(filt(wp,hi=1300),at_peak(wp,174.9),peak=-29,fo=0.05)         # Téo esconde a mão nas costas
place(filt(cut(cs2,1.3,1.6),hi=2500),174.95,peak=-33,fi=0.01,fo=0.08)   # tecido do moletom
place(ck,183.6,peak=-30,fi=0.002,fo=0.03)                          # fone no ouvido (clique)
passos(183.7,185.3,0.5,-33,src=psl,pan=(-0.2,-0.7))                # Lara indo embora
ac=filt(cut(load(S+'amb-corredor_op1.mp3'),5.8,6.4),hi=2500); place(ac,at_peak(ac,184.05),peak=-30,fo=0.2)   # armário lá longe
# olhar para trás da Lara (192.96–196.06): passos dela seguem baixos, vazamento do fone já no ouvido, acento suave no sorriso
for k,t in enumerate([196.74,197.23]): place(cut(psl,[1.02,1.45][k],[1.02,1.45][k]+0.32),at_peak(cut(psl,[1.02,1.45][k],[1.02,1.45][k]+0.32),t),peak=-33,fi=0.003,fo=0.08)   # passos dela, nos pés
place(fv,192.96,197.56,rms=-54,fi=0.08,fo=0.08,loop=True)
place(filt(wr,lo=500,hi=6000),at_peak(wr,194.6),peak=-37,fi=0.3,fo=0.15)   # sorriso: brilho de ar bem discreto
# ---- ducking pela voz
voz=np.zeros(N); TP=json.load(open(A+'tempos-parte3.json'))
for f,v in TP.items():
  if not f.endswith('.mp3'): continue
  w_=load(A+f).mean(1); s=P(v['inicio']); e=min(N,s+len(w_)); voz[s:e]+=w_[:e-s]
w=int(R*0.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same'))
on=(20*np.log10(env+1e-9)>-40).astype(float)
d=np.zeros(N); ca,cr_=np.exp(-1/(0.03*R)),np.exp(-1/(0.25*R)); y=0.0
for i in range(0,N,48):
  cc=ca if on[i]>y else cr_; y=on[i]+(y-on[i])*(cc**48); d[i:i+48]=y
mix*=db(-5*d)[:,None]
# ---- foleys de buraco (depois do ducking)
for a,b in [(184.42,184.87)]: mix*=dip(a,b,-6,0.05,0.1)[:,None]
place(L('engolir'),184.46,peak=-20,fo=0.05)                         # gole seco
place(cut(tp,0.4,0.8),at_peak(cut(tp,0.4,0.8),189.73),peak=-20,fo=0.05)   # tapa na testa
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
out=A+'AUDIO_sfx_parte3'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_s24le',out+'.wav'],input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.wav','-b:a','192k',out+'.mp3'])
m=np.abs(mix[:,0]+mix[:,1]); worst=(-99,0)
for f,v in TP.items():
  if f.endswith('.mp3'):
    for a,b in v['fala_global']:
      seg=m[P(a):P(b)]; q=20*np.log10(seg.max()+1e-9)
      if q>worst[0]: worst=(q,a+np.argmax(seg)/R)
print('escolhas',ESC,'| pior pico L+R sob fala %.1f dB em %.2f | pico total %.1f dB em %.2f'%(worst[0],worst[1],20*np.log10(np.abs(mix).max()),T0+np.argmax(np.abs(mix).max(1))/R))
