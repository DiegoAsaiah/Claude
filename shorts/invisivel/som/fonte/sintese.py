# Síntese local (numpy) dos sons do Short Invisível. Uso: python3 sintese.py <pasta_saida_wav>
import numpy as np, sys, wave, os
from scipy.signal import lfilter
SR=44100; out=sys.argv[1]; os.makedirs(out,exist_ok=True); rng=np.random.default_rng(11)
def t(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=.1): x=t(d); return np.minimum(1,x/a)*np.exp(-x/r)
def LP(x,a):
    if np.ndim(a)==0: return lfilter([a],[1,a-1],x)
    y=np.empty_like(x); v=0.
    for i in range(len(x)): v+=a[i]*(x[i]-v); y[i]=v
    return y
def noise(d): return rng.standard_normal(int(d*SR))
def save(n,y):
    y=np.asarray(y,float); y=y/(np.max(np.abs(y))+1e-9)*.89
    f=int(.004*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)  # sem clique nas pontas
    with wave.open(f"{out}/{n}.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype(np.int16).tobytes())
def mix(L,*parts):
    y=np.zeros(int(L*SR))
    for s,x in parts: i=int(s*SR); n=min(len(x),len(y)-i); y[i:i+n]+=x[:n]
    return y
def hz(m): return 440*2**((m-69)/12)
# ---------- DESPERTADOR (2,5 s) ----------
def bip(f,d): x=t(d); return (np.sign(np.sin(2*np.pi*f*x))*.5+np.sin(2*np.pi*f*x))*env(d,.002,5)*(x<d-.005)
save("despertador1",mix(2.5,*[(i*.5+k*.12,bip(2000,.08)) for i in range(5) for k in range(3)]))  # digital bip-bip-bip
x=t(2.5); ham=(np.sin(2*np.pi*25*x)>0)*1.  # sineta mecânica: martelo 25 Hz em 2 sinos
bell=sum(np.sin(2*np.pi*f*x)*a for f,a in [(1850,1),(2310,.7),(4100,.3)])
save("despertador2",LP(bell*(.6+.4*ham)+.3*noise(2.5)*ham,.6)*np.minimum(1,x/.01))
x=t(2.5); fq=900+500*(np.sin(2*np.pi*3*x)>0); ph=2*np.pi*np.cumsum(fq)/SR  # cartoon "trrim" que sobe
save("despertador3",(np.sin(ph)+.3*np.sin(3*ph))*(.5+.5*(np.sin(2*np.pi*12*x)>0))*np.minimum(1,x/.01))
# ---------- BRILHO/SUMIR (1,8 s) ----------
def sparkle(d,n=25,lo=2500,hi=6000):
    y=np.zeros(int(d*SR))
    for _ in range(n):
        s=rng.uniform(0,d-.15); g=np.sin(2*np.pi*rng.uniform(lo,hi)*t(.15))*env(.15,.001,.04)*.3; i=int(s*SR); y[i:i+len(g)]+=g
    return y
x=t(1.8); gl=sum(np.sin(2*np.pi*hz(m)*x)*np.exp(-np.maximum(0,x-i*.12)/.6)*(x>i*.12) for i,m in enumerate([96,91,88,84,79,76]))*.3  # arpejo que desce
save("brilho1",gl*np.linspace(1,.2,len(x))+sparkle(1.8,30))
n=noise(1.8); sh=n-LP(n,.05+.4*(1-x/1.8)); fq=2500*np.exp(-x*1.5)+300; tone=np.sin(2*np.pi*np.cumsum(fq)/SR)*.4  # whoosh que encolhe
save("brilho2",(sh*.5+tone)*np.sin(np.pi*np.minimum(1,x/1.8))**.7+mix(1.8,(0,sparkle(1.2,15))))
vib=np.sin(2*np.pi*hz(84)*x+3*np.sin(2*np.pi*6*x)); vib2=np.sin(2*np.pi*hz(91)*x)*.5  # "harpa mágica" + piscadinha
pisca=np.sin(2*np.pi*3000*t(.08))*env(.08,.001,.02)
save("brilho3",mix(1.8,(0,pisca),(.15,(vib+vib2)[:len(t(1.65))]*np.exp(-t(1.65)/.5)*np.minimum(1,t(1.65)/.05)*.5),(.15,sparkle(1.5,20,4000,8000))))
# ---------- EFEITOS DO MUNDO ----------
def chirp(): d=rng.uniform(.06,.12); x=t(d); f=rng.uniform(3000,4500)+1500*np.sin(np.pi*x/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/d)
save("passarinhos_loop",mix(10,*[(rng.uniform(0,9.8),chirp()*rng.uniform(.3,1)) for _ in range(45)]))
slap=LP(noise(.07),.3)*env(.07,.001,.012)
save("chinelo_passos",mix(1.6,*[(i*.38,slap*(1 if i%2 else .8)) for i in range(4)]))
save("ponta_pes",mix(1.6,*[(i*.42,LP(slap,.15)*.5) for i in range(4)]))
save("corrida_chinelos",mix(1.5,*[(i*.16,slap*(.7+.3*(i%2))) for i in range(9)]))
x=t(6); save("torneira_loop",LP(noise(6),.35)*(1+.15*np.sin(2*np.pi*7*x))+.2*LP(noise(6),.05))
x=t(2.4); sc=(noise(2.4)-LP(noise(2.4),.3))*(.5+.5*np.sin(2*np.pi*4*x))**2; save("escovando",sc)
x=t(.35); save("escova_tlec",mix(.6,(0,np.sin(2*np.pi*2300*x)*env(.35,.0005,.04)+.4*noise(.35)*env(.35,.0003,.005)),(.12,.4*np.sin(2*np.pi*2700*x)*env(.35,.0005,.03))))
tic=np.sin(2*np.pi*3000*t(.03))*env(.03,.0005,.004); toc=np.sin(2*np.pi*2200*t(.03))*env(.03,.0005,.004)
save("tique_taque_loop",mix(4,*[(i*.5,(tic if i%2==0 else toc)*.6) for i in range(8)]))
x=t(.8); save("xicara_tlim",sum(np.sin(2*np.pi*f*x)*np.exp(-x/.15)/k for k,f in enumerate([3200,4700,6900],1))+.3*noise(.8)*env(.8,.0003,.004))
x=t(.5); g=np.sin(2*np.pi*(250+200*x)*x)*np.sin(np.pi*x/.5)*.6+LP(noise(.5),.1)*np.sin(np.pi*x/.5)
save("gole",mix(.9,(0,g),(.45,.7*np.sin(2*np.pi*(180*np.exp(-t(.15)*5))*t(.15))*env(.15,.002,.04))))
x=t(1.0); save("jornal_farfalhar",(noise(1)-LP(noise(1),.1))*np.abs(np.sin(2*np.pi*3*x))**3*np.sin(np.pi*x))
x=t(.6); save("plof_cama",LP(noise(.6),.05)*env(.6,.003,.12)+np.sin(2*np.pi*(110*np.exp(-x*4))*x)*env(.6,.003,.1))
x=t(.6); n=noise(.6); save("whoosh_titulo",(n-LP(n,.05+.5*x/.6))*np.sin(np.pi*x/.6)**2)
x=t(.4); save("plim",sum(np.sin(2*np.pi*f*x)*np.exp(-x/.12) for f in (2093,3136)))
x=t(.6); n=noise(.6); save("coberta_levanta",LP(n,.2)*np.sin(np.pi*x/.6)**2)
# ---------- MÚSICAS: 37,5 s exatos, BPM 128 = 20 compassos 4/4, cauda dobrada ao início = loop ----------
BPM=128; B=60/BPM; L=37.5; N=int(L*SR)
def nota(f,d,k):
    x=t(d)
    if k=="pizz": return (np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*env(d,.002,.12)
    if k=="marimba": return (np.sin(2*np.pi*f*x)+.2*np.sin(8*np.pi*f*x)*np.exp(-x/.02))*env(d,.001,.25)
    if k=="glock": return (np.sin(2*np.pi*f*x)+.3*np.sin(2*np.pi*2.76*f*x)*np.exp(-x/.1))*env(d,.001,.4)
    if k=="baixo": return (np.sin(2*np.pi*f*x)+.2*np.sin(4*np.pi*f*x))*env(d,.005,.2)
    if k=="uke": return sum(np.sin(2*np.pi*f*h*x)/h**1.5 for h in (1,2,3,4))*env(d,.002,.18)
    if k=="assobio": return np.sin(2*np.pi*f*x+.02*f/6*np.sin(2*np.pi*5.5*x)/f*60)*np.minimum(1,x/.04)*np.exp(-x/.6)
    if k=="chimbal": return (noise(d)-LP(noise(d),.5))*env(d,.0005,.02)
def faixa(seq):
    y=np.zeros(N+3*SR)
    for beat,m,dur,k,v in seq: i=int(round(beat*B*SR)); s=nota(hz(m) if m else 0,dur,k)*v; y[i:i+len(s)]+=s
    tail=y[N:]; y=y[:N].copy(); y[:len(tail)]+=tail; return y
prog=[(60,[0,4,7]),(69,[0,3,7]),(65,[0,4,7]),(67,[0,4,7])]  # C Am F G
mel=[76,74,72,74,76,76,76,None, 74,74,74,None,76,79,79,None]
def base(kind_ch,kind_mel,swing=0):
    s=[]
    for bar in range(20):
        r,ch=prog[bar%4]; b=bar*4; rr=r-24 if r<64 else r-36
        s+=[(b,rr,.4,"baixo",.8),(b+2,rr+7,.4,"baixo",.6)]
        for k in (1,3): s+=[(b+k+swing,r+c,.4,kind_ch,.22) for c in ch]
        if 2<=bar<18:
            for j in range(4):
                m=mel[(bar*4+j)%16]
                if m: s.append((b+j,m,.5,kind_mel,.45))
    return s
save("musica1",faixa(base("pizz","marimba")))                       # pizzicato + marimba
save("musica2",faixa(base("uke","glock")+[(b*.5,0,.05,"chimbal",.12) for b in range(160)]))  # ukulele + glockenspiel + chimbal
save("musica3",faixa(base("pizz","assobio",.08)+[(b*4+k,0,.05,"chimbal",.1) for b in range(20) for k in (1,3)]))  # assobio de manhã
