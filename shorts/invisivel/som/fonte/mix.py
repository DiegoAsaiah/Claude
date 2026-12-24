# Mix do short Invisivel. Rodar da raiz: python3 shorts/invisivel/som/fonte/mix.py
import numpy as np, subprocess, os
from scipy.io import wavfile
D='shorts/invisivel/som/'; SR=48000; T=37.5; N=int(T*SR)
def load(p, af=None):
    cmd=['ffmpeg','-v','error','-i',D+p]+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(cmd,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
def db(g): return 10**(g/20)
def fade(x,i=0.004,o=0.004):
    a=int(i*SR); b=int(o*SR)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    return x
mus=np.zeros((N,2)); fx=np.zeros((N,2)); vox=np.zeros((N,2))
def put(buf,x,t,g=0,dur=None,fi=0.004,fo=0.004):
    x=x.copy()
    if dur: x=x[:int(dur*SR)]
    x=fade(x,fi,fo)*db(g); s=int(t*SR); e=min(N,s+len(x)); buf[s:e]+=x[:e-s]
def loop(buf,x,a,b,g,fi=0.3,fo=0.3):
    L=int((b-a)*SR); r=np.tile(x,(L//len(x)+1,1))[:L]; put(buf,r,a,g,fi=fi,fo=fo)
# musica3 (loop inteiro 37,5) com automacao
m=load('opcoes/musica3.mp3','atrim=0:37.5')[:N]; m=np.pad(m,((0,N-len(m)),(0,0)))
tt=np.arange(N)/SR
mg=np.interp(tt,[0,25.3,25.6,26.4,32.3,32.5,34.0,34.3,37.5],[-14,-14,-22,-22,-22,-60,-60,-15,-15])
mus=m*db(mg)[:,None]
# mundo
loop(fx,load('efeitos/passarinhos_loop.mp3'),0,5.0,-20,0.004,0.4); loop(fx,load('efeitos/passarinhos_loop.mp3'),5.0,14.5,-28,0.3,0.5)
loop(fx,load('efeitos/torneira_loop.mp3'),5.0,12.0,-18,0.15,0.08)
tq=load('efeitos/tique_taque_loop.mp3')
loop(fx,tq,14.5,18.0,-22,0.2,0.1); loop(fx,tq,18.0,22.5,-16,0.1,0.1); loop(fx,tq,22.5,32.5,-22,0.1,0.1); loop(fx,tq,32.5,34.0,-14,0.05,0.05); loop(fx,tq,34.0,36.0,-24,0.05,0.4)
E=lambda n: load('efeitos/'+n+'.mp3')
put(fx,load('opcoes/despertador1.mp3'),0.0,-6,dur=1.8,fi=0,fo=0.04)  # baixa ~8 dB sob a fala (ducking abaixo)  # entra no quadro 0, fade 40 ms no plim
put(fx,E('whoosh_titulo'),0.1,-8); put(fx,E('coberta_levanta'),0.8,-8); put(fx,E('plim'),1.8,-6)
put(fx,E('chinelo_passos'),3.8,-9); put(fx,E('escovando'),5.3,-12,fo=0.15); put(fx,E('escova_tlec'),10.9,-4)
put(fx,E('ponta_pes'),14.5,-10); put(fx,E('xicara_tlim'),16.2,-8); put(fx,E('gole'),17.0,-8)
put(fx,E('jornal_farfalhar'),18.0,-9); put(fx,load('efeitos/xicara_tlim.mp3','highpass=f=2500'),19.8,-18)
put(fx,E('xicara_tlim'),21.8,-10); put(fx,E('jornal_farfalhar'),23.0,-7); put(fx,E('jornal_farfalhar'),24.5,-16)
put(fx,load('efeitos/xicara_tlim.mp3','highpass=f=2500'),25.5,-18)
put(fx,load('opcoes/brilho3.mp3'),30.7,-5,fo=0.4)  # termina 32,53 com fade
put(fx,E('corrida_chinelos'),34.0,-6); put(fx,E('plof_cama'),35.7,-4); put(fx,E('coberta_levanta'),35.75,-8)
# vozes (Gemini v2: Tito=Achird, Neide=Sulafat; sem rubberband)
ac=load('voz/acordasse.wav','lowpass=f=3000')
put(vox,ac,0.0,0,fi=0)   # continua o 'E se voce...' do fim (loop)
put(vox,load('voz/cade.wav'),10.7,0)
put(vox,load('voz/perai.wav'),13.4,0,fo=0.03)
put(vox,load('voz/bomdia.wav'),26.95,0)
put(vox,load('voz/achou.wav'),29.75,0)
ev=load('voz/esevoce.wav','lowpass=f=1800,lowpass=f=1800,volume=-3dB')
put(vox,ev,(N-len(ev))/SR,0,fo=0.003)   # termina em 37,5 (sem mudanca de tempo)
# ducking: -5 dB sob fala (envoltoria com ataque/soltura)
env=np.abs(vox).max(1); k=int(0.15*SR); env=np.convolve(env>0.003,np.ones(k)/k,'same')
dd=np.full(N,-5.0); dd[:int(2.0*SR)]=-8.0   # -8 dB no inicio (despertador sob 'acordasse invisivel')
duck=db(dd*np.clip(env*3,0,1))[:,None]
out=(mus+fx)*duck+vox
out[:int(0.004*SR)]*=np.linspace(0,1,int(0.004*SR))[:,None]*0+1  # inicio ja comeca no despertador
wavfile.write('/tmp/claude-0/s/594668530630/scratchpad/pre.wav',SR,out.astype(np.float32))
