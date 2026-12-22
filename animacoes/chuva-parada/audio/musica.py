# Trilha original 'Mistério' (sintetizada), 1:46, seguindo a história. Uso: python3 musica.py pasta_de_saida
import numpy as np,wave,sys
sr=44100;DUR=106.5;N=int(sr*DUR);t=np.arange(N)/sr;rng=np.random.default_rng(4)
f=lambda m:440*2**((m-69)/12)
def lp(x,fc):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(X/(1+(q/fc)**4)**.5,len(x))
def verb(x,s=2.6,m=.35):
    n=int(sr*s);ir=rng.normal(size=n)*np.exp(-np.arange(n)/sr*3.2/s*1.6);ir/=np.sqrt((ir**2).sum());L=len(x)+n
    return x*(1-m)+lp(np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(ir,L),L)[:len(x)],5000)*m
def put(o,x,at):
    i=int(at*sr);e=min(len(o),i+len(x))
    if i<len(o):o[i:e]+=x[:e-i]
def pad(ms,d,fc=900):
    n=int(d*sr);u=np.arange(n)/sr;x=sum(np.sin(2*np.pi*f(m)*k*(1+dt)*u+dt*900)/k for m in ms for k in(1,2,3,4)for dt in(-.002,.0023))
    e=np.minimum(1,u/1.2)*np.minimum(1,(d-u)/1.2);return lp(x,fc)*e/len(ms)/4
def piano(m,d=3,v=1):
    u=np.arange(int(d*sr))/sr;return v*sum(np.sin(2*np.pi*f(m)*k*(1+.0004*k*k)*u)*np.exp(-u*(1.1+k*.9))/k**1.3 for k in range(1,8))*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.05)
def kick(v=1):
    u=np.arange(int(.5*sr))/sr;return v*np.sin(2*np.pi*(45*u+5*(1-np.exp(-u*28))))*np.exp(-u*8)
def tic(v=1):
    u=np.arange(int(.06*sr))/sr;return v*(np.sin(2*np.pi*2300*u)+.5*np.sin(2*np.pi*3700*u))*np.exp(-u*90)
def sai(o,n):
    st=np.stack([verb(o),verb(o)],1);u=np.minimum(1,t/.4)*np.minimum(1,(DUR-t)/1.5);st*=u[:,None];st*=.7/np.abs(st).max()
    w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
D=sys.argv[1]
# pulso para quando o tempo congela (10.3), volta no cronômetro (30) e cresce até o pulo (78.4); silêncio; final calmo
o=np.zeros(N);st=60/96/2
forca=lambda x:.75 if x<10.2 else 0 if x<29.9 else .55+.45*(x-30)/48.4 if x<78.3 else 0 if x<93.4 else .4 if x<102 else 0
for i in range(int(DUR/st)):
    x=i*st;v=forca(x)
    b=[40,40,36,38][int(x//5)%4];n=int(st*.95*sr);u=np.arange(n)/sr
    if v:
        put(o,lp(np.sign(np.sin(2*np.pi*f(b)*u))*.22*v,(380+300*np.sin(i*.12)**2)*(.7+.6*v))*np.exp(-u*5),x)
        if i%4==0 and x<78:put(o,kick(.42*v),x)
        if x>54 and i%4==2:put(o,kick(.22*v),x)
    if ((10.9<x<29)or(x>36 and v>.6)or x>85)and i%3==0:put(o,piano([76,79,83,78,74][i//3%5],1.6,.055),x)
ac=[[52,59,64],[52,59,67],[48,55,64],[50,57,66]]
for i in range(16):
    if i*5<78:put(o,pad(ac[i%4],min(6,79-i*5),1100)*.45,i*5)
put(o,kick(1.),80.35);put(o,kick(.7),80.6)
for i,c in enumerate([[48,55,64],[50,57,66],[52,59,67],[52,59,64],[48,55,64]]):put(o,pad(c,5.6 if i<4 else 5,1000)*.5,82+i*4.6)
sai(o,D+'/musica-3-misterio-completa.wav')
