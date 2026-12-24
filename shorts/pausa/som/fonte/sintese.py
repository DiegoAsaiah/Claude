# Síntese local (numpy) dos sons do Short "E se você PAUSASSE o tempo?".
# Uso (da raiz): python3 shorts/pausa/som/fonte/sintese.py  -> shorts/pausa/som/efeitos/*.wav (48 kHz, mono)
import numpy as np, os
from scipy.signal import lfilter, butter, sosfilt
from scipy.io import wavfile
SR=48000; OUT='shorts/pausa/som/efeitos'; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(7)
def t(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=.1): x=t(d); return np.minimum(1,x/a)*np.exp(-x/r)
def noise(d): return rng.standard_normal(int(d*SR))
def LP(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def HP(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def BP(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def sweep(f): return np.sin(2*np.pi*np.cumsum(f)/SR)
def hz(m): return 440*2**((m-69)/12)
def save(n,y,peak=.89,edge=.004):
    y=np.asarray(y,float); y=y/(np.max(np.abs(y))+1e-9)*peak
    f=int(edge*SR)
    if f: y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    wavfile.write(f'{OUT}/{n}.wav',SR,y.astype(np.float32))
def mix(L,*parts):
    y=np.zeros(int(L*SR))
    for s,x in parts: i=int(s*SR); n=min(len(x),len(y)-i); y[i:i+n]+=x[:n]
    return y
# despertador mecânico (sineta, martelo 22 Hz, pausas de 0,25 s) – 8,2 s, sem fade no fim (corte seco)
x=t(8.2); ham=(np.sin(2*np.pi*22*x)>0)*1.; ring=((x%1.2)<0.95)*1.
bell=sum(np.sin(2*np.pi*f*x)*a for f,a in [(1850,1),(2310,.7),(4100,.3),(5200,.12)])
bell=LP(bell*(.55+.45*ham)+.25*noise(8.2)*ham,7000)*LP(ring,30)
save('despertador',bell*np.minimum(1,x/.01),edge=0)
# clique ⏸ / ▶ (plástico) e clique leve
def clique(f=1800,g=1.):
    d=.09; return g*(BP(noise(d),f,f*3)*env(d,.0003,.006)+.6*np.sin(2*np.pi*f*.6*t(d))*env(d,.0005,.01))
save('clique',mix(.15,(0,clique()),(.035,clique(1300,.5))))
save('clique_leve',mix(.12,(0,clique(2400,.6))))
# congelar: whoosh com pitch descendo + "tape stop" 1,4 s
x=t(1.4); n=noise(1.4); f=600*np.exp(-x*3)+40
tape=sweep(f)+.4*sweep(2*f); w=LP(n,np.array(4000.))*0 + BP(n,300,3000)*np.exp(-x*2.5)
save('congela',(tape*.7+w*.5)*np.minimum(1,x/.01)*np.exp(-x*1.6))
# rewind/whoosh de volta (pitch sobe, vibrato rápido) 1,1 s
x=t(1.1); f=80+1200*(x/1.1)**2; rw=sweep(f*(1+.15*np.sin(2*np.pi*18*x)))
save('rewind',(rw*.6+HP(noise(1.1),800)*(x/1.1)**1.5*.6)*np.sin(np.pi*np.minimum(1,x/1.1)*.98)**.6)
# chinelo
slap=LP(noise(.08),2500)*env(.08,.001,.014)
save('chinelo_passos',mix(2.6,*[(i*.42,slap*(1 if i%2 else .75)) for i in range(6)]))
# xícara, gole, careta ("blé")
x=t(.7); save('xicara_tlim',sum(np.sin(2*np.pi*f*x)*np.exp(-x/.15)/k for k,f in enumerate([3200,4700,6900],1))+.3*noise(.7)*env(.7,.0003,.004))
def gole1(): x=t(.32); return (np.sin(2*np.pi*(220+260*x)*x)*.5+LP(noise(.32),900))*np.sin(np.pi*x/.32)
save('gole',mix(1.2,(0,gole1()),(.42,gole1()*.8),(.9,.6*np.sin(2*np.pi*170*np.exp(-t(.15)*5)*t(.15))*env(.15,.002,.04))))
x=t(.5); save('careta',sweep(500+250*np.sin(2*np.pi*7*x))*np.sin(np.pi*x/.5)*.6+BP(noise(.5),1500,4000)*np.sin(np.pi*x/.5)*.15)
# toc duro (gota que não mexe)
def toc(): d=.18; return np.sin(2*np.pi*1150*t(d))*env(d,.0003,.025)+.5*np.sin(2*np.pi*2900*t(d))*env(d,.0003,.01)+.3*HP(noise(d),2000)*env(d,.0002,.003)
save('toc',mix(1.3,(0,toc()),(.45,toc()*.8),(.85,toc())))
# tentar respirar sem ar: sucção travada (ruído que sobe e engasga) 1,2 s
x=t(1.2); s=BP(noise(1.2),700,2500)*np.sin(np.pi*np.minimum(1,x/1.0))**2*(x<1.0)
save('sem_ar',s+mix(1.2,(1.0,.4*LP(noise(.1),600)*env(.1,.002,.03))))
# batimento cardíaco 13 s, acelera 70→140 bpm (volume via mix)
def tum(g): d=.2; x=t(d); return g*np.sin(2*np.pi*(55*np.exp(-x*6)+38)*x)*env(d,.004,.06)
ts=[]; tt=0.
while tt<12.8: ts.append(tt); tt+=60/(70+70*tt/13)
save('coracao',mix(13.2,*([(a,tum(1)) for a in ts]+[(a+.16,tum(.65)) for a in ts])))
# café caindo na xícara 1,5 s
x=t(1.5); c=BP(noise(1.5),800,4000)*(1+.5*np.sin(2*np.pi*13*x)); c*=np.minimum(1,x/.03)*np.exp(-np.maximum(0,x-.9)/.15)
save('cafe_cai',c+.3*mix(1.5,*[(rng.uniform(.05,1),np.sin(2*np.pi*rng.uniform(500,900)*t(.04))*env(.04,.001,.01)) for _ in range(12)]))
# passarinho pia e voa (asas)
def chirp(): d=rng.uniform(.06,.11); x=t(d); f=rng.uniform(3200,4500)+1500*np.sin(np.pi*x/d); return sweep(f)*np.sin(np.pi*x/d)
asas=mix(1.0,*[(i*.07,LP(noise(.05),1800)*env(.05,.003,.015)*(1-i/15)) for i in range(14)])
save('passarinho_voa',mix(1.6,(0,chirp()),(.13,chirp()),(.3,chirp()*.8),(.35,asas*.8),(1.1,chirp()*.4)))
# ofegar (respirações de ar: ruído formântico) 2,4 s
def ar(d,g,f): x=t(d); return g*BP(noise(d),f,f*2.5)*np.sin(np.pi*x/d)**1.5
save('ofegar',mix(2.6,*[(i*.42,ar(.32 if i%2==0 else .26,1-.08*i,600 if i%2==0 else 900)) for i in range(6)]))
# cobertor / cama
x=t(1.2); n=noise(1.2); save('cobertor',LP(n,1500)*np.sin(np.pi*x/1.2)**2*(.6+.4*np.sin(2*np.pi*3*x)**2))
x=t(.6); save('plof_cama',LP(noise(.6),400)*env(.6,.003,.12)+np.sin(2*np.pi*(110*np.exp(-x*4))*x)*env(.6,.003,.1))
# drone grave tenso do tempo parado: 36,3 s (8,2→44,5), cresce; 55 Hz + quinta desafinada + ar abafado
L=36.3; x=t(L); g=np.linspace(0,1,len(x))**1.6
dr=np.sin(2*np.pi*55*x)+.5*np.sin(2*np.pi*55.4*x)+.35*np.sin(2*np.pi*82.6*x)*g+.25*np.sin(2*np.pi*110.7*x)*g**2
dr=LP(dr,400)+.15*LP(noise(L),250)
save('drone',dr*(.25+.75*g)*np.minimum(1,x/1.5),edge=.02)
# MÚSICA travessa 64,2 s (pizzicato + clarinete/assobio + chimbal), 112 BPM, Dó menor-ish brincalhão
BPM=112; B=60/BPM; L=64.2; N=int(L*SR)
def nota(m,d,k):
    f=hz(m); x=t(d)
    if k=='pizz': return (np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*env(d,.002,.12)
    if k=='baixo': return (np.sin(2*np.pi*f*x)+.25*np.sin(4*np.pi*f*x))*env(d,.004,.18)
    if k=='clar': v=1+.004*np.sin(2*np.pi*5*x); return (np.sin(2*np.pi*f*x*v)+.35*np.sin(6*np.pi*f*x*v)+.15*np.sin(10*np.pi*f*x*v))*np.minimum(1,x/.03)*np.exp(-x/.5)
    if k=='glock': return (np.sin(2*np.pi*f*x)+.3*np.sin(2*np.pi*2.76*f*x)*np.exp(-x/.1))*env(d,.001,.4)
def hat(): return HP(noise(.05),6000)*env(.05,.0005,.015)
y=np.zeros(N+3*SR)
prog=[(48,[0,3,7]),(53,[0,3,7]),(55,[0,4,7]),(48,[0,3,7])]  # Cm Fm G Cm
mel=[67,None,70,72,None,70,67,None, 65,67,None,63,62,None,60,None, 67,None,70,72,75,None,72,None, 74,72,71,None,67,None,None,None]
for bar in range(int(L/B/4)+1):
    r,ch=prog[bar%4]; b=bar*4
    for beat,m,d,k,v in [(b,r-12,.4,'baixo',.8),(b+2,r-5,.4,'baixo',.55),(b+3.5,r-12,.2,'baixo',.4)]+[(b+k_,r+12+c,.3,'pizz',.2) for k_ in (1,3) for c in ch]:
        i=int(beat*B*SR); s=nota(m,d,k)*v; y[i:i+len(s)]+=s
    for j in range(8):
        m=mel[(bar*8+j)%32]
        if m and bar%8>=1:
            i=int((b+j*.5)*B*SR); s=nota(m,.45,'clar' if bar%8<5 else 'glock')*.4; y[i:i+len(s)]+=s
    for k_ in range(8):
        i=int((b+k_*.5)*B*SR); s=hat()*(.12 if k_%2 else .06); y[i:i+len(s)]+=s
save('musica',y[:N],edge=0)
print('ok')
