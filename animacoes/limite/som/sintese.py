"""Som do EP.01 LIMITE: trilha + efeitos sintetizados (numpy/scipy) e mix final.
Uso: python3 sintese.py   (precisa de numpy, scipy, pyloudnorm)"""
import json, os, numpy as np, pyloudnorm as pyln
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
from scipy.ndimage import maximum_filter1d, uniform_filter1d
SR=48000; DUR=165.0; N=int(SR*DUR); AQUI=os.path.dirname(os.path.abspath(__file__))
RAIZ=os.path.dirname(AQUI); rng=np.random.default_rng(91)
def z(): return np.zeros((N,2))
def T(d): return np.arange(int(d*SR))/SR
def filt(x,f,tipo='low',o=2):
    return sosfilt(butter(o,f,tipo,fs=SR,output='sos'),x,axis=0)
def env(n,a=0.005,r=0.1):
    e=np.ones(n); A=min(n,int(a*SR)); R=min(n-A,int(r*SR))
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[n-R:]=np.linspace(1,0,R)
    return e
def put(bus,t,s,g=1.0,pan=0.0):
    if s.ndim==1: s=np.stack([s*(1-pan)**.5,s*(1+pan)**.5],1)/np.sqrt(2)
    i=int(t*SR); j=min(N,i+len(s))
    if j>i: bus[i:j]+=s[:j-i]*g
def faixa(t0,t1,fi=1.0,fo=1.0):
    m=np.zeros(N); i,j=int(t0*SR),int(min(t1,DUR)*SR); m[i:j]=env(j-i,fi,fo); return m[:,None]
noise=lambda n: rng.standard_normal(n)
# ---------- EFEITOS ----------
def chuva(n):
    b=filt(noise(n),[400,9000],'band'); b+=0.6*filt(noise(n),300)
    gotas=(rng.random(n)<0.0006)*rng.random(n)*6; b+=filt(gotas,[1500,6000],'band')
    return b*0.08
def vento(n):
    w=filt(noise(n),[150,900],'band',1); lfo=0.6+0.4*np.sin(2*np.pi*0.13*np.arange(n)/SR+1)*np.sin(2*np.pi*0.05*np.arange(n)/SR)
    return w*lfo*0.18
def rangido(d=1.6):
    t=T(d); f=180+60*np.sin(2*np.pi*0.7*t)+rng.standard_normal(len(t)).cumsum()*0.02
    ph=np.cumsum(f)/SR*2*np.pi; s=np.sign(np.sin(ph))*0.3+np.sin(3*ph)*0.2
    am=(np.sin(2*np.pi*23*t)>0.3)*1.0; s=filt(s*am,[250,3000],'band')*env(len(t),0.05,0.4)
    return s*0.5
def clique(): t=T(0.06); return (filt(noise(len(t)),2000,'high')*np.exp(-t*120)+np.sin(2*np.pi*900*t)*np.exp(-t*80))*0.6
def bipe(f,d=0.12,k=1,gap=0.08):
    s=np.zeros(int((d+gap)*k*SR)); t=T(d)
    for i in range(k): s[int(i*(d+gap)*SR):][:len(t)]+=np.sin(2*np.pi*f*t)*env(len(t),0.003,0.02)
    return s*0.35
def helice(d):
    t=T(d); n=len(t); b=filt(noise(n),[200,2500],'band'); am=0.5+0.5*np.sign(np.sin(2*np.pi*95*t))
    s=b*am*0.3+0.08*np.sin(2*np.pi*190*t+np.sin(2*np.pi*3*t)); return s*env(n,0.5,0.5)
def trovao():
    t=T(5); n=len(t); s=filt(noise(n),300)*np.exp(-t*0.8)*(1+0.8*np.abs(np.sin(2*np.pi*1.3*t)))
    s+=filt(noise(n),[800,5000],'band')*np.exp(-t*12)*0.7; return s*1.2*env(n,0.01,1)
def passo():
    t=T(0.25); return (filt(noise(len(t)),[300,4000],'band')*np.exp(-t*25)+filt(noise(len(t)),150)*np.exp(-t*40))*0.5
def faisca(d=0.4):
    t=T(d); n=len(t); c=(rng.random(n)<0.01)*rng.standard_normal(n)*4
    return (filt(c,2500,'high')+0.15*np.sin(2*np.pi*120*t)*filt(noise(n),1000))*env(n,0.002,0.1)*0.4
def pneus():
    s=np.zeros(int(1.6*SR))
    for k,t0 in enumerate([0,0.25,0.55,0.9]):
        t=T(0.6); th=(np.sin(2*np.pi*(70+10*k)*t)+0.6*filt(noise(len(t)),400))*np.exp(-t*7)
        s[int(t0*SR):int(t0*SR)+len(t)]+=th
    return s*0.6
def forro(d):
    t=T(d); n=len(t); bpm=120; beat=60/bpm; s=np.zeros(n)
    notas=[220,277,330,277,247,294,370,294]  # sanfona (acordes simples, original)
    for i in range(int(d/beat*2)):
        t0=i*beat/2; tt=T(beat/2*0.9); f=notas[i%8]
        s[int(t0*SR):][:len(tt)]+=(np.sign(np.sin(2*np.pi*f*tt))*0.3+np.sin(2*np.pi*f*1.5*tt)*0.3)*env(len(tt),0.01,0.05)
        if i%2==0:
            zz=T(0.2); s[int(t0*SR):][:len(zz)]+=np.sin(2*np.pi*70*zz)*np.exp(-zz*18)*1.5
        tri=T(0.04); s[int((t0+beat/4)*SR):][:len(tri)]+=np.sin(2*np.pi*5000*tri)*np.exp(-tri*60)*0.3
    s=filt(s,[350,3000],'band',2); s=np.tanh(s*2)*0.5  # radinho
    return s*env(n,0.3,0.5)*0.25
def vapor():
    t=T(1.4); n=len(t); return (filt(noise(n),[2000,9000],'band')*np.exp(-t*2)*0.7+np.sin(2*np.pi*(90-40*t)*t)*np.exp(-t*4))*env(n,0.01,0.3)*0.5
def datarush(d):
    t=T(d); n=len(t); f=300+2500*t/d; s=np.sign(np.sin(np.cumsum(f)/SR*2*np.pi))*0.15
    s+=filt(noise(n),[2000,8000],'band')*(rng.random(n//480+1).repeat(480)[:n]>0.5)*0.3
    return s*np.linspace(0.2,1,n)*env(n,0.05,0.1)
def estouro():
    t=T(2.0); n=len(t); s=np.sin(2*np.pi*(55-25*t)*t)*np.exp(-t*2.5)*1.2+filt(noise(n),[500,8000],'band')*np.exp(-t*6)*0.6
    return np.tanh(s*1.5)*0.8
def glitch(d=1.2):
    t=T(d); n=len(t); seg=(rng.integers(0,4,n//1200+1)).repeat(1200)[:n]
    s=np.where(seg==0,np.sign(np.sin(2*np.pi*880*t)),np.where(seg==1,noise(n)*0.7,np.where(seg==2,np.sin(2*np.pi*110*t),0)))
    return s*env(n,0.002,0.2)*0.35
def caindo():
    t=T(2.0); n=len(t); f=900*np.exp(-t*1.2); s=np.sin(np.cumsum(f)/SR*2*np.pi)*0.2+helice(2.0)*np.linspace(1,0.2,n)
    return s+faisca(2.0)*0.8
def multidao(n):
    b=filt(noise(n),[250,2500],'band')*0.25; t=np.arange(n)/SR
    return b*(0.7+0.3*np.sin(2*np.pi*0.2*t))
def neon(n): t=np.arange(n)/SR; return (np.sin(2*np.pi*60*t)*0.5+np.sin(2*np.pi*180*t)*0.2)*0.03
def transito(n): t=np.arange(n)/SR; return filt(noise(n),500)*0.12*(0.6+0.4*np.sin(2*np.pi*0.15*t)**2)
# ---------- TRILHA ----------
def nota(f,d,tipo='saw'):
    t=T(d); ph=2*np.pi*f*t
    if tipo=='saw': s=sum(np.sin(k*ph)/k for k in range(1,8))*0.6
    else: s=np.sin(ph)
    return s
def kick(): t=T(0.35); return np.sin(2*np.pi*np.cumsum(50+120*np.exp(-t*30))/SR)*np.exp(-t*9)
def snare(): t=T(0.2); return (filt(noise(len(t)),1500,'high')*0.6+np.sin(2*np.pi*190*t)*0.5)*np.exp(-t*18)
def hat(): t=T(0.05); return filt(noise(len(t)),7000,'high')*np.exp(-t*90)*0.3
def surdo(): t=T(0.6); return np.sin(2*np.pi*np.cumsum(45+40*np.exp(-t*15))/SR)*np.exp(-t*4.5)*1.3
def trilha():
    m=z(); acordes=[[55,65.4,82.4],[43.7,55,65.4],[49,61.7,73.4],[41.2,49,61.7]]  # Lá m, Fá, Sol, Mi (progressão própria)
    bpm=96; b=60/bpm; bar=4*b
    pad=np.zeros(N)
    for i in range(int(DUR/bar)+1):
        ac=acordes[i%4]; d=bar+0.5; s=sum(nota(f*4,d) for f in ac); s=filt(s,1400)*env(len(s),0.6,0.6)*0.12
        i0=int(i*bar*SR); pad[i0:i0+len(s)]+=s[:N-i0]
    padm=pad[:,None]*np.array([[1,0.85]])
    m+=padm*(faixa(0,33,2,1.5)+faixa(36,91,1.5,2)*0.9+faixa(131.5,165,2,0.02)*0.8)
    # arpejo + bateria synthwave (drop em 40 s)
    arp=np.zeros(N); drum=np.zeros(N); bass=np.zeros(N)
    t=40.0; k=0
    while t<87:
        ac=acordes[int((t-40)/bar)%4]; f=ac[k%3]*8; s=nota(f,b/4*0.9)*env(int(b/4*0.9*SR),0.003,0.08)*0.05
        put_i=int(t*SR); arp[put_i:put_i+len(s)]+=s[:N-put_i]
        if k%4==0:
            kk=kick(); drum[put_i:put_i+len(kk)]+=kk[:N-put_i]*0.5
            bs=filt(nota(ac[0]*2,b*0.9),400)*env(int(b*0.9*SR),0.005,0.1)*0.25; bass[put_i:put_i+len(bs)]+=bs[:N-put_i]
        if k%8==4: sn=snare(); drum[put_i:put_i+len(sn)]+=sn*0.35
        if k%2==1: hh=hat(); drum[put_i:put_i+len(hh)]+=hh
        t+=b/4; k+=1
    # no B (60-87) bateria baixa por causa do forró; 87-91 ondas: só arpejo
    m+=(arp[:,None]*np.array([[0.7,1]])+ (drum+bass)[:,None])*(faixa(40,60,0.01,1.5)+faixa(60,87,1.5,1)*0.35)
    # ondas 87-91: sobe tensão
    tt=T(4); sw=nota(110,4)*np.linspace(0,1,len(tt))*0.08; put(m,87,filt(sw,[300,3000],'band'))
    # BAILE 91-131: funk (tamborzão de surdo), grave 808
    bpm2=130; b2=60/bpm2; pat=[1,0,0,1,0,0,1,0,0,0,1,0,1,0,0,0]; t=91.0; k=0; fk=np.zeros(N)
    while t<131:
        i0=int(t*SR); st=k%16
        if pat[st]: s=surdo(); fk[i0:i0+len(s)]+=s[:N-i0]*0.55
        if st in (4,12): s=snare(); fk[i0:i0+len(s)]+=s[:N-i0]*0.4
        if st%2==0: s=hat(); fk[i0:i0+len(s)]+=s[:N-i0]*0.8
        if st==0:
            f0=[55,43.7,49,41.2][(k//16)%4]; d=b2*4*0.95; s=np.tanh(nota(f0,d,'sin')*2)*env(int(d*SR),0.01,0.2)*0.35; fk[i0:i0+len(s)]+=s[:N-i0]
        t+=b2/4*1.0; k+=1
    m+=fk[:,None]*faixa(91,131,0.05,0.05)*0.6
    m+=padm*faixa(91,131,1,0.1)*0.4
    # final 157-165: sobe (pad + kick crescendo), corta seco em 162,8 p/ card
    t=157.0; k=0
    while t<162.8:
        i0=int(t*SR); s=kick()*(0.2+0.5*(t-157)/5.8); m[i0:i0+len(s)]+=s[:N-i0,None]; t+=b/ (1 if t<160 else 2)
    sw=filt(noise(int(5.8*SR)),[500,6000],'band')*np.linspace(0,0.25,int(5.8*SR)); put(m,157,sw)
    return m
# ---------- EFEITOS NO TEMPO ----------
def efeitos():
    e=z(); lista=[]
    def ev(t,nome,s,g=1.0,pan=0.0): put(e,t,s,g,pan); lista.append((round(t,2),nome))
    ch=chuva(N)[:,None]*np.array([[1,0.9]]); ch2=chuva(N)[:,None]*np.array([[0.9,1]]); ch=(ch+ch2)/1.4
    rua=faixa(9,21,0.5,0.8)+faixa(44,60,0.3,0.3)+faixa(87,91,0.3,0.3)+faixa(135,143,0.3,0.3)+faixa(157,162.8,0.3,0.05)
    e+=ch*rua; e+=ch*0.35*(faixa(60,87,0.3,0.3)+faixa(143,147,0.3,0.3)+faixa(91,131,0.5,0.5)*0.5+faixa(147,152,0.3,0.3))
    lista.append(('9-21, 44-60, 87-91, 135-143, 157-162,8','chuva (rua); fraca dentro da borracharia/baile'))
    vt=vento(N)[:,None]*np.array([[1,0.8]])
    e+=vt*(faixa(0,6.6,0.005,0.2)+faixa(21,44,1.5,1)+faixa(131,135,0.5,0.5)+faixa(162.8,165,0.2,0.005))
    lista.append(('0-6,6, 21-44, 131-135, 162,8-165','vento da Torre'))
    e+=transito(N)[:,None]*(faixa(52,60,0.5,0.5)+faixa(135,143,0.5,0.5)); lista.append(('52-60, 135-143','trânsito do viaduto'))
    nz=neon(N)[:,None]; e+=nz*(faixa(9,21,0.5,0.5)+faixa(44,52)+faixa(60,87)+faixa(143,147)); lista.append(('beco/borracharia','zumbido de neon/lâmpada'))
    e+=multidao(N)[:,None]*np.array([[1,0.9]])*faixa(91,131,0.3,0.4); lista.append(('91-131','multidão do baile'))
    put(e,60,forro(24.5)); put(e,143,forro(4.2)); lista+= [(60,'forró no rádio (até 84,5)'),(143,'forró no rádio (até 147)')]
    r=rangido(); ev(3.0,'corda rangendo',r,0.9); ev(162.8,'corda rangendo (mesmo som, loop)',r,0.9)
    ev(1.0,'bipe vermelho pulseira',bipe(520,0.15,3),0.8)
    ev(3.4,'clique do guincho (trava)',clique(),1.0); ev(3.5,'bipe vermelho guincho',bipe(440,0.25,1))
    ev(6.6,'glitch do título',glitch(1.3),1.0)
    ev(17.3,'faísca da mão',faisca(0.6)); ev(19.0,'faísca da mão',faisca(0.4))
    for i in range(6): ev(29.2+i*0.6,'clique do botão do guincho',clique()*0.6)
    ev(33.0,'bipe de alerta (holograma R$ 31.870)',bipe(330,0.4,1))
    ev(33.4,'hélices do drone (crescendo)',helice(6.0)*np.linspace(0.3,1,int(6*SR)),1.0,-0.4)
    ev(36.3,'bipe de cobrança',bipe(700,0.08,2))
    ev(40.0,'trovão',trovao(),1.0)
    for i in range(7): ev(48.2+i*0.5,'passo em poça',passo(),0.8,(-1)**i*0.2)
    ev(57.0,'bipe pulseira R$ 9,00',bipe(400,0.2,2),0.7)
    ev(60.1,'pneus caindo',pneus())
    ev(65.0,'pistão + vapor do braço hidráulico',vapor())
    ev(78.0,'bipe pulseira R$ 0,00',bipe(380,0.15,2),0.7)
    ev(80.3,'pistão',vapor(),0.8)
    for i in range(5): ev(80.6+i*0.65,'faíscas/estalos elétricos',faisca(0.5),1.1)
    ev(84.15,'mão acorda (data-rush)',datarush(1.5),0.8)
    for i in range(4): ev(95.5+i*1.0,'hélices de drone de ronda',helice(2.0),0.35,0.5-0.3*i)
    ev(103.15,'grave dispara / drone congela',estouro(),0.7)
    ev(107.2,'mão vibra captando',datarush(2.5),0.5)
    ev(113.0,'estouro eletromagnético',estouro(),1.0); ev(113.0,'faíscas',faisca(0.8))
    ev(119.0,'sobrecarga / data-rush',datarush(4.0),0.9)
    ev(123.5,'bipe verde quitação',bipe(990,0.12,2))
    ev(127.0,'drone caindo faiscando',caindo())
    ev(131.2,'clique do guincho (destrava)',clique()); ev(131.3,'bipe verde',bipe(880,0.15,2))
    ev(135.5,'bipe chamada pulseira',bipe(660,0.1,3),0.6)
    ev(139.3,'bipe R$ 0,00 vermelho',bipe(400,0.2,1),0.6)
    ev(149.0,'glitch LZ-00',glitch(0.6),0.6)
    ev(152.3,'bipe do mapa (escritório)',bipe(1200,0.06,1),0.6); ev(154.0,'bipe do mapa',bipe(1200,0.06,1),0.6); ev(155.0,'toque na tela / bipe',bipe(1500,0.05,2),0.6)
    ev(157.5,'mão se ergue (servo + faísca)',datarush(1.2)*0.5)
    return e,lista
# ---------- MIX ----------
def limitar(x,teto):
    up=np.abs(resample_poly(x,4,1,axis=0)).max(1); pk=np.maximum(np.abs(x).max(1),up.reshape(-1,4).max(1)[:len(x)])*1.03; g=np.minimum(1,teto/np.maximum(pk,1e-9))
    g=-maximum_filter1d(-g,int(0.005*SR)); g=uniform_filter1d(g,int(0.005*SR)); g=np.minimum(g,teto/np.maximum(pk,1e-9))
    return x*g[:,None]  # ganho alinhado, sem atraso (loop sem estalo)
def lufs(x): return pyln.Meter(SR).integrated_loudness(x)
def main():
    m=trilha(); e,lista=efeitos()
    sr,v=wavfile.read(os.path.join(RAIZ,'montagem/public/audio/narracao_alinhada.wav'))
    v=v.astype(float)/32768; v=resample_poly(v,2,1)[:N]; v=np.pad(v,(0,N-len(v)))
    v*=10**((-17-lufs(v))/20); V=np.stack([v,v],1)
    tempos=json.load(open(os.path.join(RAIZ,'narracao_tempos.json')))
    duck=np.ones(N)
    for a,b in tempos.values(): duck[int(max(0,a-0.1)*SR):int((b+0.15)*SR)]=10**(-5/20)
    duck=uniform_filter1d(duck,int(0.12*SR))[:,None]
    m*=10**((-23-lufs(m))/20); e*=10**((-21-lufs(e))/20)
    bed=m+e
    # silêncio/respiro 33-36 e 131-135 já tratados nas faixas; escritório 152-157: só bipes
    bed*=1-faixa(152,157,0.4,0.3)*0.97  # escritório: silêncio limpo
    for t0,f in [(152.3,1200),(154.0,1200),(155.0,1500)]: put(bed,t0,bipe(f,0.06,1 if f<1500 else 2),0.05)
    fade=np.ones(N); k=int(0.01*SR); fade[:k]=np.linspace(0,1,k); fade[-k:]=np.linspace(1,0,k)
    semvoz=limitar(bed*fade[:,None],10**(-2/20))
    mix=bed*duck+V; mix*=10**((-16-lufs(mix))/20); mix=limitar(mix*fade[:,None],10**(-2.1/20))
    for nome,x in [('mix_sem_voz.wav',semvoz),('mix_final.wav',mix)]:
        wavfile.write(os.path.join(AQUI,nome),SR,(np.clip(x,-1,1)*32767).astype(np.int16))
        print(nome,'LUFS %.1f pico %.2f dB'%(lufs(x),20*np.log10(np.abs(x).max())))
    with open(os.path.join(AQUI,'eventos.txt'),'w') as f:  # lista usada no LEIA.md
        for t,nm in sorted(lista,key=lambda x:str(x[0]).zfill(8) if isinstance(x[0],str) else '%08.2f'%x[0]): f.write(f'{t}\t{nm}\n')
main()
