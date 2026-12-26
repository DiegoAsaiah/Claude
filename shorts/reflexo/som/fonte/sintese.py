# Síntese local (numpy) dos sons do short Reflexo. Rodar da raiz:
# python3 shorts/reflexo/som/fonte/sintese.py -> som/efeitos/*.wav e som/opcoes/musica_{1,2,3}.wav (48 kHz mono)
import numpy as np, os
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR=48000; D='shorts/reflexo/som/'; os.makedirs(D+'efeitos',exist_ok=True); os.makedirs(D+'opcoes',exist_ok=True); rng=np.random.default_rng(7)
def t(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=.1): x=t(d); return np.minimum(1,x/a)*np.exp(-x/r)
def noise(d): return rng.standard_normal(int(d*SR))
def LP(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def HP(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def BP(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def hz(m): return 440*2**((m-69)/12)
def save(n,y,peak=.89,edge=.004,pasta='efeitos'):
    y=np.asarray(y,float); y=y/(np.max(np.abs(y))+1e-9)*peak; f=int(edge*SR)
    if f: y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    wavfile.write(f'{D}{pasta}/{n}.wav',SR,y.astype(np.float32))
# escova raspando: ruído agudo modulado por vai-e-vem ~5 Hz, 2,5 s (ataque no 1º quadro, para emendar o loop)
x=t(2.5); am=np.abs(np.sin(2*np.pi*2.6*x))**.6
save('escova',BP(noise(2.5),2500,9000)*am*(0.8+.2*np.sin(2*np.pi*31*x)),edge=.002)
x=t(.9); save('plim',sum(np.sin(2*np.pi*hz(m)*x)*np.exp(-np.maximum(0,x-k*.06)/.25)*(x>=k*.06) for k,m in enumerate([88,95])))
x=t(.45); w=np.sin(np.pi*x/.45); save('whoosh',BP(noise(.45),500,4000)*w**2)
# toque cômico: "boing" (seno com vibrato descendo)
x=t(.5); f=300+250*np.exp(-x*6)+40*np.sin(2*np.pi*14*x); save('comico',np.sin(np.cumsum(2*np.pi*f)/SR)*env(.5,.002,.18))
x=t(2.2); save('grave',(np.sin(2*np.pi*hz(36)*x)+.4*np.sin(2*np.pi*hz(48)*x)+.2*np.sin(2*np.pi*hz(43)*x))*np.minimum(1,x/.05)*np.exp(-x/.9))
def bum(d=.25): x=t(d); return np.sin(2*np.pi*(55+30*np.exp(-x*20))*x)*env(d,.003,.07)
y=np.zeros(int(3.2*SR))
for k in range(4):
    for o in (0,.22): i=int((k*.8+o)*SR); b=bum()*(1 if o==0 else .6); y[i:i+len(b)]+=b
save('coracao',LP(y,200))
# rangido: atrito com tom irregular 1,1 s
x=t(1.1); f=180+70*np.sin(2*np.pi*1.3*x)+30*rng.standard_normal(len(x)).cumsum()/300
ran=np.sign(np.sin(np.cumsum(2*np.pi*f)/SR))*(.5+.5*np.abs(np.sin(2*np.pi*7*x)))
save('rangido',BP(ran,300,2500)*np.sin(np.pi*x/1.1)**.5)
# sino invertido: sino com ataque ao contrário (cresce e corta)
x=t(1.4); s=sum(a*np.sin(2*np.pi*hz(81)*r*x) for a,r in [(1,1),(.5,2.76),(.3,5.4)])*np.exp(-x/.5)
save('sino_invertido',s[::-1],edge=.002)
# gota
x=t(.25); save('gota',np.sin(np.cumsum(2*np.pi*(900+1200*x/.25))/SR)*env(.25,.001,.04))
# ambiente banheiro de manhã: ar suave + passarinhos distantes + gotas, 30 s loopável (crossfade)
L=31; x=t(L); a=LP(noise(L),600)*.05
for k in range(14):
    s0=rng.uniform(0,L-1); n=rng.integers(2,5); f0=rng.uniform(2800,4200)
    for j in range(n):
        d=.09; xx=t(d); c=np.sin(np.cumsum(2*np.pi*(f0+900*np.sin(np.pi*xx/d)))/SR)*np.sin(np.pi*xx/d)**2*.12
        i=int((s0+j*.13)*SR); a[i:i+len(c)]+=c[:len(a)-i]
g=np.load if False else None
gt=np.sin(np.cumsum(2*np.pi*(900+1200*t(.25)/.25))/SR)*env(.25,.001,.04)*.25
for s0 in np.arange(1.7,L-1,3.9): i=int(s0*SR); a[i:i+len(gt)]+=gt
a=HP(a,80); C=int(SR); a=a[:30*SR+C]; a[:C]=a[:C]*np.linspace(0,1,C)+a[30*SR:]*np.linspace(1,0,C); save('ambiente',a[:30*SR],edge=0)
# MÚSICAS 30 s loopáveis (cauda somada no começo)
def nota(m,d,k):
    f=hz(m); x=t(d)
    if k=='pizz': return (np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*env(d,.002,.1)
    if k=='baixo': return (np.sin(2*np.pi*f*x)+.2*np.sin(4*np.pi*f*x))*env(d,.004,.2)
    if k=='cel': return (np.sin(2*np.pi*f*x)+.25*np.sin(2*np.pi*3.01*f*x)*np.exp(-x/.08))*env(d,.001,.35)
    if k=='fag': return sum(np.sin(2*np.pi*f*h*x)/h**1.3 for h in range(1,6))*np.minimum(1,x/.02)*np.exp(-x/.25)
def musica(BPM,eventos):
    N=30*SR; y=np.zeros(N+3*SR); B=60/BPM
    for beat,m,d,k,v in eventos(B):
        i=int(beat*B*SR)
        if i<N: s=nota(m,d,k)*v; y[i:i+len(s)]+=s
    y[:3*SR]+=y[N:]; return y[:N]
# 1: pizzicato "na ponta dos pés" (mistério cômico, Lá menor, 96 BPM = 12 compassos em 30 s)
def m1(B):
    ev=[]; prog=[(45,[0,3,7]),(41,[0,4,7]),(43,[0,4,7]),(40,[0,4,7,10])]; mel=[69,None,72,None,71,69,68,None]
    for bar in range(12):
        r,ch=prog[bar%4]; b=bar*4
        ev+=[(b,r-12,.3,'baixo',.8),(b+2,r-5,.3,'baixo',.5)]+[(b+q+.5,r+12+ch[q%len(ch)],.2,'pizz',.25) for q in range(4)]
        if bar>=2: ev+=[(b+j*.5,mel[j]+12*(bar%4==3),.5,'cel',.3) for j in range(8) if mel[j]]
    return ev
# 2: fagote bobo + caixinha (Ré menor, 120 BPM = 15 compassos)
def m2(B):
    ev=[]; bl=[38,41,45,44,43,41,40,37]
    for bar in range(15):
        b=bar*4; ev+=[(b+j*.5,bl[j],.35,'fag',.5) for j in range(8)]
        if bar%2: ev+=[(b+3,86,.6,'cel',.25),(b+3.5,81,.6,'cel',.2)]
    return ev
# 3: celesta sonhadora com tritono (mistério suave, 72 BPM = 9 compassos)
def m3(B):
    ev=[]; arp=[64,67,70,74,73,70,67,63]
    for bar in range(9):
        b=bar*4; ev+=[(b,40,1.5,'baixo',.6),(b+2,46,1.5,'baixo',.5)]+[(b+j*.5,arp[j]+(5 if bar%3==2 else 0),.8,'cel',.3) for j in range(8)]
    return ev
for n,(bpm,f) in enumerate([(96,m1),(120,m2),(72,m3)],1): save(f'musica_{n}',musica(bpm,f),edge=0,pasta='opcoes')
print('ok')
