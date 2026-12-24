# Síntese local (numpy) dos sons do Short "Tesouro". Uso: python3 sintese.py <pasta som>
import numpy as np, sys, wave, os
from scipy.signal import lfilter
SR=44100; base=sys.argv[1]; rng=np.random.default_rng(11)
for d in ("opcoes","mundo"): os.makedirs(f"{base}/{d}",exist_ok=True)
def t(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=.1): x=t(d); return np.minimum(1,x/a)*np.exp(-x/r)
def lp(x,a): return lfilter([a],[1,a-1],x)
def hp(x,a): return x-lp(x,a)
def noise(d): return rng.standard_normal(int(d*SR))
def fade(y,a=.005,b=.03):
    y=y.copy(); na,nb=int(a*SR),int(b*SR); y[:na]*=np.linspace(0,1,na); y[-nb:]*=np.linspace(1,0,nb); return y
def mix(L,*parts):
    y=np.zeros(int(L*SR))
    for s,x in parts: i=int(s*SR); n=min(len(x),len(y)-i); y[i:i+n]+=x[:n]
    return y
def save(p,y,loop=False):
    y=np.asarray(y,float); y=y/(np.max(np.abs(y))+1e-9)*.89
    if not loop: y=fade(y)
    with wave.open(f"{base}/{p}.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype(np.int16).tobytes())
def loopify(y,xf=1.0):  # cruza o fim com o começo: loop sem emenda
    n=int(xf*SR); a=y[:n]*np.linspace(0,1,n)+y[-n:]*np.linspace(1,0,n); return np.concatenate([a,y[n:-n]])
def tone(f,d,r=.2,harm=(1,.5,.25)): x=t(d); return sum(h*np.sin(2*np.pi*f*(k+1)*x) for k,h in enumerate(harm))*env(d,.002,r)
def thump(f=60,d=.5): x=t(d); return np.sin(2*np.pi*f*x*np.exp(-x*3))*env(d,.002,d/3)
def crack(d=.15,c=.3): return hp(noise(d),c)*env(d,.0005,d/5)
def rumble(d,c=.01): x=t(d); return lp(noise(d),c)*np.sin(np.pi*x/d)**.5*6
def sparkle(d,n=25,lo=2500,hi=7000):
    y=np.zeros(int(d*SR))
    for _ in range(n):
        s=rng.uniform(0,max(.01,d-.2)); g=tone(rng.uniform(lo,hi),.2,.05,(1,))*.3; i=int(s*SR); y[i:i+len(g)]+=g
    return y
def whoosh(d,c0=.03,c1=.3):
    x=t(d); n=noise(d); y=lfilter([1],[1],n); out=np.zeros_like(n); s=0.
    a=c0+(c1-c0)*np.sin(np.pi*x/d)
    for i in range(0,len(n),256): seg=n[i:i+256]; out[i:i+256]=lp(seg,a[i])
    return out*np.sin(np.pi*x/d)**2*3
def stone_grind(d,f=40):
    x=t(d); g=lp(noise(d),.04)*(1+.6*np.sin(2*np.pi*f*x*(1+.2*np.sin(2*np.pi*3*x))))
    return g*np.minimum(1,np.minimum(x/.05,(d-x)/.08))*4
# ================= OPÇÕES =================
# despertador
def bell_ring(d): x=t(d); return (np.sign(np.sin(2*np.pi*22*x))*.5+.5)*(np.sin(2*np.pi*2400*x)+.6*np.sin(2*np.pi*3700*x))
save("opcoes/despertador_1_campainha",mix(2.6,*[(i*.65,bell_ring(.45)*np.minimum(1,t(.45)/.005)) for i in range(4)]))
save("opcoes/despertador_2_digital",mix(2.6,*[(i*.5+j*.12,tone(2000,.08,.5,(1,.0,.3))*np.minimum(1,t(.08)/.003)) for i in range(5) for j in range(3)]))
mel=[784,988,1175,988,784,988,1175,1568]
save("opcoes/despertador_3_melodia",mix(2.7,*[(i*.3,tone(f,.6,.25,(1,.3,.1,.05))) for i,f in enumerate(mel)]))
# música de aventura original (loop 80 s, 120 bpm, Ré menor, sem citar trilhas)
def music(var):
    bpm=[120,108,132][var]; beat=60/bpm; L=80.0; y=np.zeros(int(L*SR)+SR)
    roots=[[146.8,116.5,130.8,110.0],[146.8,174.6,130.8,116.5],[110.0,98.0,116.5,130.8]][var]
    nbar=int(L/(beat*4))
    scale=np.array([0,2,3,5,7,8,10,12])
    rng2=np.random.default_rng(var+3); motif=rng2.choice(scale,8)
    for b in range(nbar):
        r=roots[b%4]; s0=b*beat*4; sec=(b//8)%4
        for k in range(4):  # baixo + bumbo
            y[int((s0+k*beat)*SR):][:int(beat*SR)]+= .0 if False else 0
            i=int((s0+k*beat)*SR); g=tone(r/2,beat*.9,.25,(1,.4,.2)); y[i:i+len(g)]+=.35*g
            th=thump(55,.35)*(.7 if k%2==0 else .35); y[i:i+len(th)]+=th
            if sec>0:  # tambor tribal em colcheias
                for h in (0,.5):
                    tt=lp(noise(.12),.2)*env(.12,.001,.03)*(.25 if h else .15); j=int((s0+(k+h)*beat)*SR); y[j:j+len(tt)]+=tt
        if sec>=1:  # cordas (pad)
            for iv in (1,1.19,1.5):
                x=t(beat*4); pad=sum(np.sin(2*np.pi*r*iv*(1+dt)*x) for dt in (-.003,0,.003))*np.sin(np.pi*x/(beat*4))*.06
                i=int(s0*SR); y[i:i+len(pad)]+=pad
        if sec>=2:  # melodia de flauta/metal original
            for n in range(8):
                f=roots[0]*2*2**(motif[(n+b)%8]/12); g=tone(f,beat*.5,.2,(1,.25,.1))*.12
                i=int((s0+n*beat*.5)*SR); y[i:i+len(g)]+=g
        if sec==3 and b%2==0:  # chimbal
            for n in range(8):
                c=crack(.05,.5)*.06; i=int((s0+n*beat*.5)*SR); y[i:i+len(c)]+=c
    y=y[:int(L*SR)+SR]; return loopify(y,1.0)
for v,nome in enumerate(["selva_120bpm","misterio_108bpm","corrida_132bpm"]):
    save(f"opcoes/musica_{v+1}_{nome}",music(v),loop=True)
# desabamento
save("opcoes/desabamento_1_estrondo",mix(3.5,(0,thump(40,2.5)*1.5),(0,rumble(3.4)),*[(rng.uniform(.1,2.5),crack(.2,.15)*.4) for _ in range(14)]))
save("opcoes/desabamento_2_rachando",mix(3.5,*[(i*.12,crack(.1,.4)*(.3+i*.03)) for i in range(10)],(1.2,thump(35,2.2)*1.6),(1.2,rumble(2.2,.006)*1.2)))
save("opcoes/desabamento_3_pedras",mix(3.5,(0,rumble(3.4,.02)*.7),*[(rng.uniform(0,3),mix(.3,(0,thump(rng.uniform(70,160),.3)*.5),(0,crack(.08,.3)*.3))) for _ in range(30)]))
# brilho do tesouro
x=t(2.0); arp=[1047,1319,1568,2093,2637]
save("opcoes/brilho_1_harpa",mix(2.2,*[(i*.09,tone(f,1.4,.6,(1,.2))*.4) for i,f in enumerate(arp)],(.3,sparkle(1.6,20))))
save("opcoes/brilho_2_shimmer",mix(2.2,(0,sum(np.sin(2*np.pi*f*x)*.15 for f in (1568,2093,2637,3136))*np.sin(np.pi*x/2)*(1+.3*np.sin(2*np.pi*7*x))),(0,sparkle(2,40))))
save("opcoes/brilho_3_ding",mix(2.2,(0,tone(2093,1.8,.7,(1,0,.3,0,.1))*.6),(0,tone(3136,1.8,.5,(1,))*.3),(.05,sparkle(1.2,15,4000,9000))))
# ================= MUNDO =================
L=20; jung=lp(noise(L),.08)*.15
for _ in range(40):  # pássaros
    s=rng.uniform(0,L-1); d=rng.uniform(.08,.25); xx=t(d); f=rng.uniform(2000,4500)
    ch=np.sin(2*np.pi*np.cumsum(f*(1+.3*np.sin(2*np.pi*rng.uniform(15,40)*xx)))/SR)*np.sin(np.pi*xx/d)*.25
    i=int(s*SR); jung[i:i+len(ch)]+=ch
xx=t(L); jung+=hp(noise(L),.6)*.03*(1+np.sin(2*np.pi*.15*xx))*(.5+.5*np.sign(np.sin(2*np.pi*45*xx)))  # insetos
save("mundo/selva_loop",loopify(jung,1.5),loop=True)
save("mundo/cachoeira_loop",loopify(lp(noise(12),.25)+.6*lp(noise(12),.03)*3,1.0),loop=True)
xx=t(1.2); save("mundo/cipo_rangendo",lp(noise(1.2),.05)*np.sin(2*np.pi*(180+80*np.sin(2*np.pi*1.5*xx))*xx)*np.sin(np.pi*xx/1.2)*4)
save("mundo/tabua_quebrando",mix(.9,(0,crack(.06,.2)),(.05,crack(.25,.08)),(.03,thump(140,.25)*.6),(.2,crack(.1,.3)*.4)))
save("mundo/pedra_solta",mix(1.6,(0,whoosh(.6)*.5),*[(.1+i*.22,mix(.25,(0,thump(110-i*8,.25)*.6),(0,crack(.05,.2)*.3))) for i in range(5)]))
save("mundo/disco_pedra_girando_clique",mix(1.3,(0,stone_grind(1.0)),(1.0,mix(.1,(0,thump(300,.1)*.8),(0,crack(.03,.5)*.6)))))
save("mundo/dardos",mix(1.0,*[(i*.08,mix(.3,(0,hp(noise(.25),.3)*np.sin(np.pi*t(.25)/.25)**3*.5),(.22,thump(600,.08)))) for i in range(3)]))
save("mundo/pendulo_passando",whoosh(1.0,.02,.15))
save("mundo/porta_pedra_abrindo",mix(3.0,(0,stone_grind(2.6,25)*1.2),(0,rumble(2.6,.008)*.5),(2.6,thump(45,.4))))
save("mundo/espelho_pedra_girando",mix(1.2,(0,stone_grind(.9,60)*.7),(.9,mix(.3,(0,tone(1800,.3,.08,(1,.4))*.4),(0,thump(250,.1)*.5)))))
xx=t(1.5); save("mundo/luz_acendendo",mix(1.5,(0,whoosh(.4,.05,.4)*.4),(.3,sum(np.sin(2*np.pi*f*xx[:int(1.2*SR)]) for f in (523,784,1047))*env(1.2,.05,.5)*.3),(.3,sparkle(1,12))))
save("mundo/moedas",mix(1.6,*[(rng.uniform(0,1.1),tone(rng.uniform(3000,6500),.25,.06,(1,.0,.4))*rng.uniform(.2,.5)) for _ in range(35)]))
save("mundo/tremor",mix(3.0,(0,rumble(3.0,.006)*1.5),*[(rng.uniform(.2,2.6),crack(.05,.3)*.15) for _ in range(12)]))
xx=t(4.0); save("mundo/bola_pedra_rolando",rumble(4.0,.008)*2*(1+.5*np.sin(2*np.pi*2.5*xx))*np.minimum(1,xx/1.5))
save("mundo/deslize",lp(noise(.8),.15)*np.sin(np.pi*t(.8)/.8)*2)
save("mundo/grade_fechando",mix(1.0,(0,hp(noise(.3),.2)*np.linspace(0,1,int(.3*SR))*.3),(.3,mix(.6,(0,tone(420,.6,.15,(1,.7,.5,.4,.3))*.6),(0,thump(80,.3))))))
save("mundo/splash",mix(1.5,(0,thump(90,.3)),(0,lp(noise(1.4),.3)*env(1.4,.01,.35)*1.3),*[(rng.uniform(.2,1.2),tone(rng.uniform(800,2000),.06,.02,(1,))*.2) for _ in range(15)]))
def step(): return mix(.1,(0,lp(noise(.08),.15)*env(.08,.001,.02)),(0,thump(90,.1)*.4))
save("mundo/passos_correndo",mix(2.0,*[(i*.27,step()*(.8 if i%2 else 1)) for i in range(7)]))
save("mundo/pulo_agarra",mix(1.0,(0,whoosh(.4,.03,.25)*.5),(.45,mix(.15,(0,thump(120,.15)),(0,lp(noise(.12),.2)*env(.12,.001,.03))))))
