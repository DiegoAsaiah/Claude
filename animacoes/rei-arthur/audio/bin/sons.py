import subprocess,numpy as np,json,sys,os,re,urllib.request
# REI ARTHUR — música + efeitos. Uso:
#   python3 sons.py baixar        -> baixa as prévias CC0 do Freesound e guarda só o trecho usado em audio/bruto/<nome>.mp3
#   python3 sons.py 1 2 3 4       -> monta stem_parteN.mp3 (efeitos+ambiente) e musica_parteN.mp3; musica.mp3 = 1+2+3+4 em sequência
# RE-TEMPORIZAR: os tempos vêm das tabelas MIN/FO de fonte-cenaNN/c0N.js (se existir); senão das tabelas PADRAO abaixo (= PLANO.md).
# Todo evento é (batida, segundos depois do início da batida) — mudou a duração de uma batida, basta rodar de novo.
R=48000; P_=os.path.dirname(os.path.abspath(__file__))+'/../../'; A=P_+'audio/'; BR=A+'bruto/'
# ---------- fontes (todas Freesound, licença CC0; id, trecho usado em s) ----------
SRC={
 'mus-lago':(609657,0,82),'mus-ascensao':(789398,150,273),'mus-camelot':(769807,0,95),'mus-sombra':(610532,0,73),
 'mus-trama':(639662,0,105),'mus-batalha':(594223,0,34),
 'esp-raspa':(770037,0,11.2),'esp-sai':(581594,0,3),'brilho':(632344,0,4.3),'magia':(877981,0,4.6),
 'arfar':(264376,0,8.6),'vivas':(264377,0,24.6),'praca':(634880,0,31),'vassoura':(655375,0,18.9),
 'cavalo':(868302,0,.7),'trombeta':(669298,0,14.7),'lago':(528067,0,22.6),'corvos':(26959,0,32.5),
 'vento':(327771,0,24.9),'borbulha':(161717,0,29.7),'aguas':(693542,0,3.6),'passos':(770083,0,43.7),
 'choque1':(364531,0,2.1),'choque2':(326868,0,1.2),'escudo':(588278,0,19.2),'batalha':(175951,0,88),
 'trompa':(886007,0,15.8),'quebra':(518731,0,4.8),'grilos':(662882,0,14.8),'tocha':(848457,0,19.8),
 'madeira':(669457,0,3.4),'gira':(877983,0,3.3),'mergulho':(470164,0,2),'remo':(588308,0,34.2),
}
PADRAO={
 1:({'b1':8.0,'b2':4.4,'b3':3.8,'b4':3.2,'b5':5.6,'b6':6.4,'b7':5.0,'b8':4.6,'b9':3.8,'b10':6.9},
    {'a01':('b1',.3),'a02':('b2',.2),'a03':('b3',.2),'a04':('b4',.1),'a05':('b5',.4),'a06':('b6',.2),'a07':('b7',.6),'a08':('b8',.2),'m01':('b9',1.4),'a09':('b10',.2)}),
 2:({'b1':4.0,'b2':3.8,'b3':3.0,'b4':5.0,'b5':3.0,'b6':3.4,'b7':6.6,'b8':3.4,'b9':5.4,'b10':4.2},
    {'a10':('b1',.2),'a11':('b2',.2),'d01':('b4',.3),'a12':('b6',.2),'a13':('b7',.2),'a14':('b8',.2),'a15':('b9',.2),'a16':('b10',.2)}),
 3:({'b1':4.4,'b2':2.6,'b3':2.6,'b4':1.6,'b5':3.4,'b6':5.0,'b7':4.8,'b8':4.8},
    {'a17':('b1',.2),'g01':('b2',.2),'a18':('b3',.2),'l01':('b5',.2),'a19':('b6',.2),'a20':('b7',.2),'a21':('b8',.2)}),
 4:({'b1':5.9,'b2':3.0,'b3':3.8,'b4':5.4,'b5':4.4,'b6':5.0,'b7':6.0,'b8':5.0},
    {'a22':('b1',.2),'o01':('b2',.2),'a23':('b3',.2),'a24':('b4',.2),'a25':('b5',.2),'a26':('b6',.2),'a27':('b7',.2),'a28':('b8',.2)}),
}
def baixar():
  os.makedirs(BR,exist_ok=True)
  for k,(i,a,b) in SRC.items():
    if os.path.exists(BR+k+'.mp3'): continue
    t=urllib.request.urlopen(f'https://freesound.org/s/{i}/',timeout=30).read().decode('utf8','ignore')
    assert 'creativecommons.org/publicdomain/zero' in t, (k,i,'não é CC0')
    u=re.search(r'https://cdn\.freesound\.org/previews/\d+/\d+_\d+-hq\.mp3',t).group(0); tmp=BR+k+'.tmp.mp3'
    open(tmp,'wb').write(urllib.request.urlopen(u,timeout=60).read())
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i',tmp,'-b:a','160k',BR+k+'.mp3']); os.remove(tmp); print('ok',k,i)
def tabelas(n):
  f=P_+f'fonte-cena0{n}/c0{n}.js'
  if os.path.exists(f):
    s=open(f).read(); mn=re.search(r'const MIN\s*=\s*\{([^}]*)\}',s); fo=re.search(r'const FO\s*=\s*\{(.*?)\};',s)
    if mn and fo:
      MIN={k:float(v) for k,v in re.findall(r'(b\d+)\s*:\s*([\d.]+)',mn.group(1))}
      FO={k:(b,float(o)) for k,b,o in re.findall(r"(\w+)\s*:\s*\[\s*'(b\d+)'\s*,\s*([\d.]+)\s*\]",fo.group(1))}
      return MIN,FO
  return PADRAO[n]
def load(f):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True)
  return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
_C={}
def L(k):
  if k not in _C: _C[k]=load(BR+k+'.mp3')
  return _C[k]
db=lambda x:10**(x/20)
def peakidx(x):
  m=np.abs(x).max(1); w=int(R*.02); return int(np.argmax(np.convolve(m,np.ones(w)/w,'same')))
def filt(x,lo=None,hi=None):
  from numpy.fft import rfft,irfft,rfftfreq
  X=rfft(x,axis=0); f=rfftfreq(len(x),1/R)
  if lo: X[f<lo]*=0
  if hi: X[f>hi]*=0.08
  return irfft(X,len(x),axis=0).astype(np.float32)
def eco(x,dl=(.043,.071,.113,.167),g=.32):   # salão de pedra: ecos curtos somados
  y=x.copy()
  for i,d in enumerate(dl):
    s=int(R*d); y[s:]+=x[:-s]*g*(.8**i)*(1 if i%2 else -1)
  return y
def monta(n):
  MIN,FO=tabelas(n); B={}; s=0
  for k,d in MIN.items(): B[k]=s; s+=d
  T=s; N=int(R*T)+R; tt=np.arange(N)/R
  bt=lambda k,x=0:B[k]+x
  fx=np.zeros((N,2),np.float32); mu=np.zeros((N,2),np.float32)
  def place(k,t0,t1=None,peak=None,rms=None,fi=.01,fo=.05,loop=False,ss=0,pan=0,dst=None,hi=None,lo=None,rev=False,key=False,vel=1.0):
    x=L(k)[int(ss*R):].copy()
    if vel!=1.0: x=np.stack([np.interp(np.arange(0,len(x)-1,vel),np.arange(len(x)),x[:,c]) for c in (0,1)],1).astype(np.float32)
    if key: t0-=peakidx(x)/R                       # key=True: t0 é o momento do impacto, não o início
    if loop and t1: x=np.tile(x,(int(R*(t1-t0))//len(x)+2,1))
    if t1: x=x[:max(1,int(R*(t1-t0)))]
    if hi or lo: x=filt(x,lo,hi)
    if rev: x=eco(x)
    if peak is not None: x*=db(peak)/(np.abs(x).max()+1e-9)
    if rms is not None: x*=db(rms)/(np.sqrt(np.mean(x**2))+1e-9)
    ni,no=min(int(R*fi),len(x)),min(int(R*fo),len(x))
    if ni: x[:ni]*=np.linspace(0,1,ni)[:,None]
    if no: x[-no:]*=np.linspace(1,0,no)[:,None]
    if pan: x[:,0]*=np.sqrt(1-pan); x[:,1]*=np.sqrt(1+pan)
    i=int(t0*R)
    if i<0: x=x[-i:]; i=0
    d=fx if dst is None else dst; e=min(N,i+len(x)); d[i:e]+=x[:e-i]
  def M(k,t0,t1,ss,rms,fi=1.5,fo=1.5): place(k,t0,t1,rms=rms,fi=fi,fo=fo,ss=ss,dst=mu)
  # ======================= PARTE 1 · espada na pedra =======================
  if n==1:
    place('lago',0,bt('b2',.3),rms=-34,fo=.4,loop=True); place('vento',0,bt('b2',.3),rms=-44,fi=.5,fo=.4,hi=2500)
    place('corvos',1.5,bt('b2',.3),rms=-48,ss=3,fo=.4,pan=.4)
    place('vassoura',bt('b2'),bt('b2',2.6),rms=-34,ss=2,fi=.05,fo=.25)          # varre até parar e olhar a porta
    place('cavalo',bt('b2',1.2),peak=-24,pan=-.5)
    place('trombeta',bt('b2',2.5),bt('b2',4.4),peak=-28,hi=2500,fi=.05,fo=.6,pan=.4)   # longe, lá fora
    place('praca',bt('b3'),T,rms=-40,fi=.4,fo=1.2,loop=True)
    place('brilho',bt('b4',.4),peak=-28,fo=.8)
    place('passos',bt('b5',.0),bt('b5',1.2),peak=-28,ss=1,fo=.3)
    place('esp-raspa',bt('b5',1.4),bt('b5',2.6),peak=-28,ss=2,fi=.1,fo=.3)   # força, mas a espada não sai
    place('passos',bt('b6',.2),bt('b6',3.4),peak=-30,ss=6,fo=.3)            # Arthur anda até a pedra
    place('esp-raspa',bt('b7'),bt('b7',2.0),peak=-19,ss=.5,fi=.15,fo=.1,vel=.8)   # a espada desliza devagar
    place('esp-sai',bt('b7',2.0),peak=-18,key=True,fo=.4); place('brilho',bt('b7',.3),peak=-24,fo=1.0)
    place('arfar',bt('b7',2.3),bt('b7',4.6),peak=-20,fi=.02,fo=.6)
    place('vivas',bt('b8',.3),bt('b8',4.4),peak=-22,fi=.3,fo=1.6)
    place('passos',bt('b8',1.0),bt('b8',2.4),peak=-30,ss=20,fo=.4)          # armaduras se curvando
    M('mus-lago',0,bt('b3',1.0),5,-26,fi=2.0,fo=2.0)
    M('mus-ascensao',bt('b3'),T,203-150-bt('b7'),-26,fi=2.5,fo=2.5)          # pico da subida cai no b7
  # ======================= PARTE 2 · Excalibur e Camelot =======================
  if n==2:
    place('batalha',0,bt('b2',.2),rms=-38,fi=.2,fo=.5,ss=10)
    place('escudo',bt('b1',.9),peak=-16,key=True,fo=.2); place('quebra',bt('b1',1.0),peak=-21,fo=.3)
    place('choque2',bt('b1',2.0),peak=-25,fo=.1)                           # pedaço da lâmina cai
    place('lago',bt('b2'),bt('b7'),rms=-35,fi=.6,fo=.5,loop=True); place('vento',bt('b2'),bt('b7'),rms=-46,hi=2500,fi=.6,fo=.5,loop=True)
    place('borbulha',bt('b3'),bt('b4',.5),peak=-22,fi=.2,fo=.8); place('aguas',bt('b3',.8),peak=-22,fo=.4)
    place('brilho',bt('b3',1.2),peak=-26,fo=1.0)
    place('borbulha',bt('b5',1.4),bt('b6',.3),peak=-27,ss=8,fi=.2,fo=.6)   # a Dama afunda
    place('esp-sai',bt('b6',.4),peak=-24,key=True,fo=.4); place('magia',bt('b6',.5),peak=-20,fo=.6)
    place('vento',bt('b7'),bt('b7',2.6),rms=-42,fi=.3,fo=.4,ss=5); place('trombeta',bt('b7',.3),bt('b7',2.6),peak=-28,hi=3000,fo=.5)
    place('praca',bt('b7',2.6),T,rms=-43,fi=.3,fo=1.0,loop=True,hi=3500,rev=True)   # salão com eco
    place('passos',bt('b8'),bt('b8',2.0),peak=-31,ss=12,fo=.3,rev=True)
    place('passos',bt('b9',.3),bt('b9',1.4),peak=-29,ss=20,fo=.3,rev=True)   # Lancelot se curva
    M('mus-batalha',0,bt('b2',1.0),0,-26,fi=.2,fo=1.5)
    M('mus-lago',bt('b2'),bt('b6',.5),30,-27,fi=1.5,fo=1.0)
    M('mus-ascensao',bt('b6'),bt('b7',3.0),203-150-.4,-25,fi=.4,fo=1.5)     # ergue Excalibur
    M('mus-camelot',bt('b7',2.0),bt('b10',1.0),20,-27,fi=1.5,fo=1.8)        # calor de Camelot
    M('mus-sombra',bt('b10'),T,10,-28,fi=1.0,fo=1.0)                         # o olhar (regancho)
  # ======================= PARTE 3 · traição =======================
  if n==3:
    place('grilos',0,bt('b6'),rms=-42,fi=.5,fo=.5,loop=True); place('tocha',0,bt('b6'),rms=-46,fi=.5,fo=.5,loop=True,pan=.3)
    place('passos',bt('b3'),bt('b3',2.2),peak=-30,ss=6,fo=.3)
    place('passos',bt('b5',2.2),bt('b5',3.4),peak=-29,ss=30,fo=.3,pan=.5)    # Lancelot corre para fora
    place('tocha',bt('b6'),T,rms=-42,fi=.3,fo=.5,loop=True); place('praca',bt('b6'),bt('b8'),rms=-48,hi=3000,rev=True,loop=True,fi=.3,fo=.5)
    place('passos',bt('b7'),bt('b7',1.8),peak=-28,ss=30,fo=.3,rev=True)
    place('madeira',bt('b7',2.4),peak=-16,key=True,fo=.5)                    # mesa redonda racha
    place('batalha',bt('b8'),T,rms=-38,fi=.3,fo=.8,ss=40)
    place('choque1',bt('b8',1.0),peak=-16,key=True,fo=.1); place('choque2',bt('b8',1.8),peak=-19,key=True,pan=-.3)
    place('escudo',bt('b8',2.9),peak=-18,key=True,ss=6,fo=.3,pan=.3)
    M('mus-sombra',0,bt('b6',1.0),0,-28,fi=1.5,fo=1.5)
    M('mus-trama',bt('b6'),T,0,-27,fi=1.5,fo=1.5)
  # ======================= PARTE 4 · Mordred, Camlann, lago, pergunta =======================
  if n==4:
    place('vento',0,bt('b3'),rms=-48,hi=1200,rev=True,loop=True,fi=.5,fo=.4)   # salão vazio
    place('passos',bt('b1',.3),bt('b1',1.8),peak=-31,ss=12,fo=.3,rev=True)
    place('vento',bt('b3'),bt('b5'),rms=-38,loop=True,fi=.3,fo=.5,ss=4)
    place('trompa',bt('b3',.3),bt('b3',3.6),peak=-22,fo=.8)
    place('batalha',bt('b3',.5),bt('b5'),rms=-37,fi=.6,fo=.6,ss=55)
    place('escudo',bt('b4',2.0),peak=-14,key=True,fo=.2); place('choque1',bt('b4',2.6),peak=-18,key=True)
    place('lago',bt('b5'),T,rms=-35,fi=.6,fo=2.0,loop=True); place('vento',bt('b5'),T,rms=-46,hi=2500,loop=True,fi=.6,fo=2.0)
    place('corvos',bt('b5',.8),bt('b6'),rms=-50,ss=12,pan=-.4,fo=.5)
    place('gira',bt('b6',.8),peak=-22,fo=.2)                                 # espada gira em arco
    place('mergulho',bt('b6',2.6),peak=-18,key=True,fo=.4)
    place('aguas',bt('b6',4.0),peak=-27,ss=1.5,fo=.4)                        # a mão afunda com ela
    place('remo',bt('b7'),bt('b8',1.0),rms=-40,fi=.8,fo=1.0)
    M('mus-trama',0,bt('b3',1.0),40,-27,fi=1.0,fo=1.2)
    M('mus-batalha',bt('b3'),bt('b5',.8),8,-25,fi=.6,fo=1.5)
    M('mus-lago',bt('b5'),T,12,-28,fi=1.5,fo=3.5)                            # o tema do gancho volta e some
  # ---------- voz: ducking + limitador ----------
  voz=np.zeros(N); jan=[]
  for f,(b,o) in FO.items():
    t0=B[b]+o; w=load(A+'vozes/'+f+'.mp3').mean(1); i=int(t0*R); e=min(N,i+len(w)); voz[i:e]+=w[:e-i]; jan.append((t0,t0+len(w)/R))
  w=int(R*.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same')); on=(20*np.log10(env+1e-9)>-40).astype(float)
  d=np.zeros(N); ca,cr=np.exp(-1/(.15*R)),np.exp(-1/(.4*R)); y=0.
  for i in range(0,N,48):
    c=ca if on[i]>y else cr; y=on[i]+(y-on[i])*(c**48); d[i:i+48]=y
  fx*=db(-5*d)[:,None]; mu*=db(-8*d)[:,None]          # ambiente/efeitos -5 dB, música -8 dB sob a fala
  bl=int(R*.01); nb=N//bl+1; von=np.zeros(nb,bool)
  for a,b in jan: von[int(a*R)//bl:int(b*R)//bl+1]=True    # janela inteira da fala (pausas incluídas)
  lim=np.ones(nb); soma=fx+mu
  for j in range(nb):
    if von[j]:
      p=np.abs(soma[j*bl:(j+1)*bl].sum(1)).max()
      if p>db(-12.5): lim[j]=db(-12.5)/p
  r=6; lim=np.array([lim[max(0,j-r):j+r+1].min() for j in range(nb)]); lim=np.convolve(lim,np.ones(3)/3,'same')
  g=np.interp(np.arange(N),np.arange(nb)*bl,np.minimum(lim,1))[:,None]; fx*=g; mu*=g
  for x in (fx,mu):
    pk=np.abs(x).max()
    if pk>db(-3): x*=db(-3)/pk
  fx=fx[:int(R*T)]; mu=mu[:int(R*T)]
  def sai(x,nome):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','192k',A+nome+'.mp3'],input=x.astype(np.float32).tobytes())
  sai(fx,f'stem_parte{n}'); sai(mu,f'musica_parte{n}')
  # medida: pico de (efeitos+música) dentro das falas
  s=(fx+mu).sum(1); pk=max(np.abs(s[int(a*R):int(b*R)]).max() for a,b in jan)
  print(f'parte {n}: {T:.1f} s · pico sob fala {20*np.log10(pk+1e-9):.1f} dB · pico geral {20*np.log10(np.abs(fx+mu).max()):.1f} dB')
  return mu
if __name__=='__main__':
  if sys.argv[1:]==['baixar']: baixar(); sys.exit()
  ps=[int(a) for a in sys.argv[1:]] or [1,2,3,4]
  for n in ps: monta(n)
  if all(os.path.exists(A+f'musica_parte{n}.mp3') for n in (1,2,3,4)):
    lst=A+'.lista.txt'; open(lst,'w').write(''.join(f"file 'musica_parte{n}.mp3'\n" for n in (1,2,3,4)))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-b:a','192k',A+'musica.mp3']); os.remove(lst)
