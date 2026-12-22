# Efeitos sonoros originais em 3 estilos. Uso: python3 efeitos.py pasta
import numpy as np,wave,sys
sr=44100;rng=np.random.default_rng(9);D=sys.argv[1]
U=lambda d:np.arange(int(d*sr))/sr
def filt(x,lo,hi):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(X/(1+(q/hi)**4)**.5*((q/lo)**2/(1+(q/lo)**4)**.5),len(x))
ruido=lambda d,lo,hi:(lambda x:x/np.abs(x).max())(filt(rng.normal(size=int(d*sr)),lo,hi))
def verb(x,s,m):
    n=int(sr*s);ir=rng.normal(size=n)*np.exp(-np.arange(n)/sr*5/s);ir/=np.sqrt((ir**2).sum());L=len(x)+n
    y=np.zeros(L);y[:len(x)]=x*(1-m);return y+np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(ir,L),L)*m
def freq(f):return np.sin(2*np.pi*np.cumsum(f)/sr)
def fim(x,f=.02):
    n=int(f*sr);x=x.copy();x[:n//4]*=np.linspace(0,1,n//4);x[-n:]*=np.linspace(1,0,n);return x
def chuva(d,e):
    x=ruido(d,500,7000 if e==1 else 4500)*.35+ruido(d,90,400)*.12
    for _ in range(int(d*(60 if e==1 else 25))):
        u=U(.03);g=np.sin(2*np.pi*rng.uniform(1200,4500)*u)*np.exp(-u*170)*rng.uniform(.05,.22);i=rng.integers(0,len(x)-len(g));x[i:i+len(g)]+=g
    return fim(x*.6,.1)
def congela(e):
    if e==1:u=U(1.3);return fim(verb(ruido(1.3,900,9000)*np.exp(-u*5)*.4+sum(np.sin(2*np.pi*f*u)*np.exp(-u*6) for f in(2637,3951,5274))*.12,1.4,.4))
    if e==2:u=U(.7);return fim(verb(freq(900*np.exp(-u*5)+70)*np.exp(-u*2.5)*.6,.4,.15))
    u=U(1.6);return fim(verb(ruido(1.6,150,5000)*(u/1.6)**3*.5*(u<1.45)+freq(120*np.exp(-u*1.8)+28)*np.exp(-u*1.2)*.7,2.4,.35))
def gota(e):
    u=U(.25);k={1:(700,1500,18),2:(350,1900,12),3:(500,900,14)}[e]
    return fim(verb(freq(k[0]+(k[1]-k[0])*(u/.25)**.6)*np.exp(-u*k[2])*.7,{1:.6,2:.2,3:2.2}[e],{1:.2,2:.05,3:.45}[e]))
def celular(e):
    if e==1:
        u=U(.9);return fim(np.sign(np.sin(2*np.pi*155*u))*.16*(np.sin(2*np.pi*24*u)>-.3)*(u<.7)+sum(np.sin(2*np.pi*f*u)for f in(880,1109))*.16*((u*9)%1<.6)*(u<.7))
    if e==2:return fim(np.concatenate([np.sin(2*np.pi*f*U(.11))*np.exp(-U(.11)*9)*.5 for f in(784,988,1319,988,784,988,1319,1568)]))
    u=U(1.1);return fim(verb((np.sin(2*np.pi*440*u)+np.sin(2*np.pi*466*u))*.22*(u<.8),2.2,.4)+0)
def coracao(e):
    def b(v,f):u=U(.28);return v*freq(f+f*1.2*np.exp(-u*35))*np.exp(-u*(16 if e==1 else 11))
    x=np.zeros(int(.8*sr));f={1:52,2:80,3:42}[e]
    for v,t in((.95,0),(.65,.22)):y=b(v,f);i=int(t*sr);x[i:i+len(y)]+=y
    return fim(verb(x,1.6,.25) if e==3 else x)
def carro(e):
    d=2.2;u=U(d);c=.85;env=1/(1+((u-c)/.17)**2);dop=1-.16*np.tanh((u-c)*7)
    m=sum(np.sign(freq(k*dop*(75 if e!=2 else 130)))/k for k in(1,2,3))*.16;x=filt(m,40,1500)*env+ruido(d,250,3500)*env*.55
    x+=ruido(d,900,8000)*np.exp(-np.maximum(0,u-c)*4)*(u>c)*.3
    if e==2:x+=np.sin(2*np.pi*np.cumsum(dop*466)/sr)*env*.25+np.sin(2*np.pi*np.cumsum(dop*587)/sr)*env*.25
    if e==3:x+=freq(90*np.exp(-np.maximum(0,u-c)*3)+26)*(u>c)*np.exp(-np.maximum(0,u-c)*2.2)*.9
    return fim(verb(x,2.2 if e==3 else .8,.25 if e==3 else .12),.2)
def grava(x,n,p=.7):
    x=x/np.abs(x).max()*p;w=wave.open(n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
for e,n in((1,'realista'),(2,'desenho'),(3,'cinema')):
    S={'chuva':chuva(8,e),'congela':congela(e),'gota':gota(e),'celular':celular(e),'coracao':coracao(e),'carro':carro(e)}
    for k,v in S.items():grava(v,f'{D}/efeito-{e}-{k}.wav')
    # demonstração na ordem da história
    o=np.zeros(int(18*sr))
    def put(x,t,v=1):i=int(t*sr);z=min(len(o),i+len(x));o[i:z]+=x[:z-i]*v
    ch=S['chuva'][:int(3*sr)];put(fim(ch,.04),0,.8);put(S['congela'],2.95);put(S['gota'],5.2);put(S['celular'],6.8);put(S['celular'],8.1)
    for i in range(4):put(S['coracao'],9.7+i*.8)
    put(S['carro'],13);put(fim(S['chuva'][:int(3.9*sr)],.8),14,.7);grava(o,f'{D}/efeitos-{e}-{n}.wav')
