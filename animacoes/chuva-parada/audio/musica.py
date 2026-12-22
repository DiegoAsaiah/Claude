# 3 trilhas originais (sintetizadas), amostras de 30 s
import numpy as np,wave,sys
sr=44100;N=sr*30;t=np.arange(N)/sr;rng=np.random.default_rng(4)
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
    st=np.stack([verb(o),verb(o)],1);u=np.minimum(1,t/.4)*np.minimum(1,(30-t)/2);st*=u[:,None];st*=.7/np.abs(st).max()
    w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
D=sys.argv[1]
# 1 suspense: drone, relogio e coracao acelerando
o=np.zeros(N);
for i,c in enumerate([[38,45,50],[38,44,50],[36,43,51],[38,45,53]]):put(o,pad(c,8.6,500)*.9,i*7.4)
for i in range(60):put(o,tic(.05 if i%2 else .08),i*.5)
x=2
while x<29:put(o,kick(.5),x);put(o,kick(.32),x+.24);x+=max(.62,1.25-x*.022)
sai(o,D+'/musica-1-suspense.wav')
# 2 emocional: piano lento em la menor
o=np.zeros(N)
for i,(b,ar)in enumerate([(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]*2):
    a=i*3.7;put(o,pad([b,b+7,ar[0]],4.6,700)*.45,a);put(o,piano(b,3.6,.3),a)
    for k,j in enumerate([0,1,2,3,2,1]):put(o,piano(ar[j]+12*(k==3),3,.2),a+k*.61)
sai(o,D+'/musica-2-emocional.wav')
# 3 misteriosa: sintetizador pulsante, estilo eletronico escuro
o=np.zeros(N);st=60/96/2
for i in range(int(30/st)):
    b=[40,40,36,38][int(i*st//5)%4];n=int(st*.95*sr);u=np.arange(n)/sr;put(o,lp(np.sign(np.sin(2*np.pi*f(b)*u))*.22,380+300*np.sin(i*.12)**2)*np.exp(-u*5),i*st)
    if i%4==0:put(o,kick(.42),i*st)
    if i>16 and i%3==0:put(o,piano([76,79,83,78,74][i//3%5],1.6,.07),i*st)
for i,c in enumerate([[52,59,64],[52,59,67],[48,55,64],[50,57,66]]*2):put(o,pad(c,6,1100)*.45,i*5)
sai(o,D+'/musica-3-misterio.wav')
