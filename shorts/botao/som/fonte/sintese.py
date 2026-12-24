# Síntese local (numpy) dos sons do Botão Proibido. Uso: python3 sintese.py <pasta_saida_wav>
import numpy as np, sys, wave, os
SR=44100; out=sys.argv[1]; os.makedirs(out,exist_ok=True); rng=np.random.default_rng(7)
def t(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=.1): x=t(d); return np.minimum(1,x/a)*np.exp(-x/r)
def save(n,y):
    y=np.asarray(y,float); y=y/(np.max(np.abs(y))+1e-9)*.89
    with wave.open(f"{out}/{n}.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype(np.int16).tobytes())
def lp(x,a):  # filtro passa-baixa de 1 polo
    y=np.empty_like(x); s=0.; A=np.broadcast_to(a,x.shape)
    for i,v in enumerate(x): s+=A[i]*(v-s); y[i]=s
    return y
def lpf(x,a):
    from scipy.signal import lfilter
    return lfilter([a],[1,a-1],x)
LP=lp
def noise(d): return rng.standard_normal(int(d*SR))
def mix(L,*parts):
    y=np.zeros(int(L*SR))
    for s,x in parts: i=int(s*SR); n=min(len(x),len(y)-i); y[i:i+n]+=x[:n]
    return y
# ---- clique 3 (sintetizado): 2 transientes plásticos (desce/sobe)
def clack(f,d=.06): x=t(d); return (np.sin(2*np.pi*f*x)+.5*noise(d)*np.exp(-x/.004))*env(d,.0005,.012)
save("clique3",mix(.3,(0,clack(1900)),(0,.6*clack(420,.08)),(.09,.5*clack(2600,.04))))
# ---- flash 1..3
def whoosh(d,f0,f1,bright):
    x=t(d); n=noise(d); y=n-LP(n,.05+bright*x/d*.4); e=np.sin(np.pi*np.minimum(1,x/d))**2
    sh=sum(np.sin(2*np.pi*(f0+(f1-f0)*(x/d)**2)*k*x)/k for k in (1,2,3))*.3
    return (y*.6+sh)*e
def pop(f=900,d=.12): x=t(d); return np.sin(2*np.pi*f*x*np.exp(-x*8))*env(d,.0005,.03)+.5*noise(d)*env(d,.0003,.006)
def sparkle(d,n=25):
    y=np.zeros(int(d*SR))
    for _ in range(n):
        s=rng.uniform(0,d-.15); f=rng.uniform(2500,6000); x=t(.15); g=np.sin(2*np.pi*f*x)*env(.15,.001,.04)*.3; i=int(s*SR); y[i:i+len(g)]+=g
    return y
save("flash1",mix(1.0,(0,whoosh(.75,400,2200,.6)),(.0,sparkle(.8)),(.72,pop(1100))))
save("flash2",mix(1.0,(0,whoosh(.55,800,3500,.9)),(.5,pop(1600,.1)),(.52,sparkle(.45,15))))
x=t(.8); gl=sum(np.sin(2*np.pi*f*x)*np.exp(-x/.5)*(x>i*.07) for i,f in enumerate([1047,1319,1568,2093,2637,3136]))*.25
save("flash3",mix(1.1,(0,gl),(0,whoosh(.7,300,1500,.4)*.7),(.68,pop(700,.15)),(.7,.6*noise(.05)*env(.05,.0003,.01))))
# ---- efeitos do mundo
x=t(8); hum=np.sin(2*np.pi*60*x)+.5*np.sin(2*np.pi*120*x)+.25*np.sign(np.sin(2*np.pi*120*x))*.3+.05*LP(noise(8),.02)
save("zumbido_lampada_loop",hum*(1+.03*np.sin(2*np.pi*.5*x)))  # 8 s = 4 ciclos inteiros: emenda
x=t(.35); fq=900+300*np.sin(np.pi*x/.35); ph=2*np.cumsum(np.pi*fq)/SR
sq=np.sign(np.sin(ph))*.4+np.sin(ph)+.5*np.sin(2*ph); save("quack_pato",LP(sq,.3)*np.sin(np.pi*x/.35)**.5)
x=t(.3); save("plof_pato_cabeca",np.sin(2*np.pi*(300*np.exp(-x*6))*x)*env(.3,.001,.07)+.3*LP(noise(.3),.1)*env(.3,.001,.02))
x=t(1.6); n=noise(1.6); sw=n-LP(n,.02+.2*np.sin(np.pi*x/1.6)); fq=150+500*(x/1.6); sh=np.sin(2*np.cumsum(np.pi*fq)/SR)*.4
save("whoosh_gravidade",(sw*.7+sh)*np.sin(np.pi*x/1.6)**2)
x=t(.9); thud=np.sin(2*np.pi*(90*np.exp(-x*3))*x)*env(.9,.002,.12); dust=LP(noise(.9),.08)*np.minimum(1,x/.05)*np.exp(-x/.3)*.35
save("tum_queda_poeira",thud+dust)
p=pop(650,.1); save("pop_copias",mix(.7,*[(i*.045,p*(1-.05*i)) for i in range(10)]))  # 10 cópias juntas
x=t(1.2); ding=sum(np.sin(2*np.pi*f*x)*np.exp(-x/.4)/(k+1) for k,f in enumerate([1760,2640,4400]))
save("ding_placa",mix(1.2,(0,ding),(.05,sparkle(.6,10)*.6)))
st=LP(noise(.08),.25)*env(.08,.001,.015)+.4*np.sin(2*np.pi*140*t(.08))*env(.08,.001,.02)
save("passinho_piso",mix(.4,(0,st),(.2,st*.7)))
# ---- músicas: 32 s exatos, BPM 120 = 16 compassos 4/4, emenda no loop
BPM=120; B=60/BPM; L=32
def nota(f,d,kind):
    x=t(d)
    if kind=="pizz": return (np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*env(d,.002,.12)
    if kind=="marimba": return (np.sin(2*np.pi*f*x)+.2*np.sin(2*np.pi*4*f*x)*np.exp(-x/.02))*env(d,.001,.25)
    if kind=="xilo": return (np.sin(2*np.pi*f*x)+.4*np.sin(2*np.pi*3.9*f*x)*np.exp(-x/.03))*env(d,.001,.15)
    if kind=="baixo": return (np.sin(2*np.pi*f*x)+.2*np.sin(4*np.pi*f*x))*env(d,.005,.2)
    if kind=="sq": return np.sign(np.sin(2*np.pi*f*x))*.35*env(d,.002,.15)
    if kind=="tri": return 2/np.pi*np.arcsin(np.sin(2*np.pi*f*x))*env(d,.003,.3)
def hz(m): return 440*2**((m-69)/12)
def faixa(seq):
    y=np.zeros(L*SR+SR*2)
    for beat,m,dur,kind,vol in seq: i=int(beat*B*SR); s=nota(hz(m),dur,kind)*vol; y[i:i+len(s)]+=s
    tail=y[L*SR:]; y=y[:L*SR].copy(); y[:len(tail)]+=tail  # cauda volta ao início = loop sem corte
    return y
prog=[(60,[0,4,7]),(65,[0,4,7]),(67,[0,4,7]),(60,[0,4,7])]  # C F G C
def m1():  # pizzicato bobo + baixo saltitante
    s=[];mel=[72,74,76,79,77,76,74,72,  71,72,74,71,67,69,71,74]
    for bar in range(16):
        r,ch=prog[bar%4]; b=bar*4
        s+=[(b,r-24,.4,"baixo",.8),(b+1,r-17,.4,"baixo",.6),(b+2,r-24,.4,"baixo",.8),(b+3,r-17,.4,"baixo",.6)]
        for k in (0.5,1.5,2.5,3.5): s+=[(b+k,r+c,.3,"pizz",.25) for c in ch]
        if bar%8<6:
            for j in range(4): s.append((b+j*(1 if bar%2 else .5)+(0 if bar%2 else 0),mel[(bar*4+j)%16],.3,"pizz",.5))
    return s
def m2():  # xilofone curioso + baixo "na ponta dos pés"
    s=[];sc=[72,74,76,77,79,81,83,84]
    for bar in range(16):
        r,ch=prog[(bar//2)%4]; b=bar*4
        s+=[(b,r-24,.5,"baixo",.9),(b+1.5,r-19,.3,"baixo",.5),(b+2,r-17,.5,"baixo",.8),(b+3.5,r-22,.3,"baixo",.5)]
        pat=[0,2,4,2] if bar%2==0 else [5,4,2,1]
        for j,p in enumerate(pat): s.append((b+j,sc[p],.4,"xilo",.45))
        if bar%4==3: s+=[(b+3.25,sc[7],.2,"xilo",.4),(b+3.5,sc[6],.2,"xilo",.4),(b+3.75,sc[4],.2,"xilo",.4)]
        s+=[(b+k,96,.03,"xilo",.05) for k in (0,1,2,3)]  # tic de relógio
    return s
def m3():  # chiptune leve
    s=[];mel=[76,79,84,79,76,74,72,74,  77,76,74,72,71,72,74,67]
    for bar in range(16):
        r,ch=prog[bar%4]; b=bar*4
        for k in range(8): s.append((b+k*.5,r-12+ch[k%3]+(12 if k%4==3 else 0),.2,"sq",.25))   # arpejo
        s+=[(b,r-24,.9,"tri",.9),(b+2,r-24,.9,"tri",.9)]
        if bar>=2: s+=[(b+j,mel[(bar*4+j)%16],.45,"sq",.3) for j in range(4) if not (bar%4==3 and j==3)]
        s+=[(b+k+.5,40,.05,"sq",.0) for k in range(4)]
    y=faixa(s); hh=np.zeros_like(y)
    for k in range(64): i=int((k+.5)*B*SR); n=noise(.03)*env(.03,.0005,.008)*.15; hh[i:i+len(n)]+=n
    return y+hh
save("musica1",faixa(m1())); save("musica2",faixa(m2())); save("musica3",m3())
