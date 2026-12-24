# Síntese local (numpy) dos sons do Short "E se você ouvisse o PENSAMENTO?".
# Uso (da raiz): python3 shorts/pensamento/som/fonte/sintese.py -> shorts/pensamento/som/efeitos/*.wav (48 kHz mono)
import numpy as np, os
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR=48000; OUT='shorts/pensamento/som/efeitos'; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(11)
def t(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=.1): x=t(d); return np.minimum(1,x/a)*np.exp(-x/r)
def noise(d): return rng.standard_normal(int(d*SR))
def LP(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def HP(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def BP(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def sweep(f): return np.sin(2*np.pi*np.cumsum(f)/SR)
def hz(m): return 440*2**((m-69)/12)
def save(n,y,peak=.89,edge=.004):
    y=np.asarray(y,float); y=y/(np.max(np.abs(y))+1e-9)*peak; f=int(edge*SR)
    if f: y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    wavfile.write(f'{OUT}/{n}.wav',SR,y.astype(np.float32))
def mix(L,*parts):
    y=np.zeros(int(L*SR))
    for s,x in parts: i=int(s*SR); n=min(len(x),len(y)-i); y[i:i+n]+=x[:n]
    return y
# papel de presente rasgando: rajadas de ruído crepitante 1,3 s (ataque já no 1º quadro)
def rasgo(L):
    x=t(L); n=HP(noise(L),1500)*(rng.random(len(x))<.25)
    cr=BP(n,2000,9000)+.4*BP(noise(L),600,3000)
    am=np.abs(np.sin(2*np.pi*(9+5*np.sin(2*np.pi*1.3*x))*x))**.5
    return cr*am*np.exp(-np.maximum(0,x-L*.7)/.12)
save('papel',rasgo(1.3),edge=.001)
# plim mágico (balão de pensamento): sininhos subindo + brilho
x=t(.9); p=sum(np.sin(2*np.pi*hz(m)*x)*np.exp(-np.maximum(0,x-k*.05)/.25)*(x>=k*.05) for k,m in enumerate([84,88,91,96]))
save('plim',p+.15*HP(noise(.9),7000)*env(.9,.01,.15))
# miado (formantes "miau") + baque no sofá
x=t(.75); f=520+260*np.sin(np.pi*x/.75)**.7-120*(x/.75)
v=sum(np.sin(k*np.cumsum(2*np.pi*f)/SR)/k for k in range(1,7))
miau=BP(v,500,3500)*np.sin(np.pi*x/.75)**.8
baque=LP(noise(.4),300)*env(.4,.002,.06)+np.sin(2*np.pi*90*np.exp(-t(.4)*6)*t(.4))*env(.4,.002,.08)
save('miado',miau); save('baque',baque)
# telefone de fio (trim trim): 2 toques
x=t(.4); trim=(np.sin(2*np.pi*1000*x)+np.sin(2*np.pi*1500*x))*(np.sin(2*np.pi*20*x)>0)*np.minimum(1,x/.005)
save('telefone',mix(1.0,(0,trim),(.55,trim)))
save('telefone_gancho',LP(noise(.15),2500)*env(.15,.001,.02)+.5*np.sin(2*np.pi*600*t(.15))*env(.15,.001,.03))
# vuush (suéter vestido): ruído com filtro que varre
def vuush(L=.5):
    x=t(L); n=noise(L); w=np.sin(np.pi*x/L)
    return (BP(n,300,900)*(1-w)+BP(n,1200,5000)*w)*w**1.5
save('vuush',vuush())
# impacto da reviravolta: boom grave + prato invertido curto
x=t(1.6); boom=np.sin(2*np.pi*(45+80*np.exp(-x*8))*x)*env(1.6,.002,.45)+.5*LP(noise(1.6),200)*env(1.6,.001,.2)
rev=HP(noise(.7),3000)*np.linspace(0,1,int(.7*SR))**3
save('impacto',boom); save('subida',rev)
# gato "ri": bufadas pelo nariz
save('bufada',mix(.9,*[(i*.18,BP(noise(.12),800,3000)*np.sin(np.pi*t(.12)/.12)**2*(1-i*.2)) for i in range(4)]))
# MÚSICA leve alegre/curiosa (pizz + celesta + baixo, 120 BPM, Fá maior), 61,8 s
BPM=120; B=60/BPM; L=61.8; N=int(L*SR)
def nota(m,d,k):
    f=hz(m); x=t(d)
    if k=='pizz': return (np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*env(d,.002,.1)
    if k=='baixo': return (np.sin(2*np.pi*f*x)+.2*np.sin(4*np.pi*f*x))*env(d,.004,.2)
    if k=='cel': return (np.sin(2*np.pi*f*x)+.25*np.sin(2*np.pi*3.01*f*x)*np.exp(-x/.08))*env(d,.001,.35)
y=np.zeros(N+3*SR)
prog=[(53,[0,4,7]),(50,[0,3,7]),(46,[0,4,7]),(48,[0,4,7,10])]  # F Dm Bb C7
mel=[72,None,74,76,None,72,69,None, 74,None,72,69,65,None,None,None, 70,None,72,74,77,None,74,None, 76,74,72,None,67,None,None,None]
for bar in range(int(L/B/4)+1):
    r,ch=prog[bar%4]; b=bar*4
    for beat,m,d,k,v in [(b,r-12,.4,'baixo',.8),(b+1.5,r-5,.25,'baixo',.4),(b+2,r-12,.4,'baixo',.6)]+[(b+q+.5,r+12+c,.25,'pizz',.18) for q in range(4) for c in ch]:
        i=int(beat*B*SR); s=nota(m,d,k)*v; y[i:i+len(s)]+=s
    if bar%8>=2:
        for j in range(8):
            m=mel[(bar*8+j)%32]
            if m: i=int((b+j*.5)*B*SR); s=nota(m,.6,'cel')*.35; y[i:i+len(s)]+=s
save('musica',y[:N],edge=0)
print('ok')
