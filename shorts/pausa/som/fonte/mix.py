# Mix do short Pausa. Rodar da raiz: python3 shorts/pausa/som/fonte/mix.py  (depois de sintese.py)
import numpy as np, subprocess, re
from scipy.io import wavfile
D='shorts/pausa/som/'; SR=48000; T=64.2; N=int(round(T*SR)); TMP='/tmp/claude-0/s/594668530630/scratchpad/pausa_pre.wav'
def load(p, af=None):
    cmd=['ffmpeg','-v','error','-i',D+p]+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(cmd,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
def db(g): return 10**(g/20)
def fade(x,i,o):
    a=int(i*SR); b=int(o*SR)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    return x
mus=np.zeros((N,2)); fx=np.zeros((N,2)); vox=np.zeros((N,2))
def put(buf,x,t,g=0,dur=None,fi=0.004,fo=0.004):
    x=x.copy()
    if dur: x=x[:int(dur*SR)]
    x=fade(x,fi,fo)*db(g); s=int(round(t*SR)); e=min(N,s+len(x)); buf[s:e]+=x[:e-s]
E=lambda n,af=None: load('efeitos/'+n+'.wav',af)
tt=np.arange(N)/SR
# música: toca 0–8,2 (corta seco no ⏸), volta no ▶ 44,5 e some no fim (62,5→64,0) para a emenda
m=E('musica')[:N]
mg=np.interp(tt,[0,8.2,8.2001,44.5,44.5001,45.2,57.5,62.5,64.0,64.2],[-15,-15,-90,-90,-28,-15,-15,-19,-60,-60])
mus=m*db(mg)[:,None]
# drone do tempo parado 8,2→44,5 (cresce; corta seco no ▶)
put(mus,E('drone'),8.2,-12,fi=0.4,fo=0.006)
# efeitos
put(fx,E('despertador'),0.0,-9,dur=8.2,fi=0,fo=0.004)          # corta SECO no clique
put(fx,E('clique'),8.2,-4); put(fx,E('congela'),8.22,-6)
put(fx,E('chinelo_passos'),11.8,-12)
put(fx,E('xicara_tlim'),17.0,-12); put(fx,E('gole'),17.6,-9); put(fx,E('careta'),21.1,-12)
put(fx,E('toc'),25.5,-6)
put(fx,E('sem_ar'),30.0,-9)
hb=E('coracao'); hb*=np.linspace(db(-14),1,len(hb))[:,None]; put(fx,hb,31.0,-4,dur=13.5,fo=0.006)
put(fx,E('clique'),44.5,-4); put(fx,E('rewind'),44.45,-7)
put(fx,E('cafe_cai'),44.6,-10); put(fx,E('xicara_tlim','highpass=f=2500'),45.9,-18)
put(fx,E('passarinho_voa'),44.7,-10)
put(fx,E('ofegar'),45.0,-8,fo=0.2)
put(fx,E('cobertor'),58.0,-10); put(fx,E('plof_cama'),58.3,-8); put(fx,E('cobertor'),59.6,-14)
put(fx,E('clique_leve'),61.0,-16)   # controle pousado no criado-mudo
put(fx,E('clique_leve'),62.5,-10)   # mão pega o controle
# vozes (prontas, sem efeito)
V={'t00':.40,'t01':3.20,'t02':6.00,'t03':9.00,'t04':13.00,'t05':19.00,'t06':23.00,'t07':26.50,'t08':31.50,
   't09':36.00,'t10':40.50,'n01':47.00,'t11':49.80,'n02':53.00,'t12':55.00,'t13':63.20}
for k,s in V.items(): put(vox,load('voz/'+k+'.wav'),s,0,fi=0.002,fo=0.003)
# ducking -5 dB sob fala
env=np.abs(vox).max(1); k=int(0.15*SR); env=np.convolve(env>0.003,np.ones(k)/k,'same')
duck=db(-5*np.clip(env*3,0,1))[:,None]
out=(mus+fx)*duck+vox
out[-int(0.003*SR):]*=np.linspace(1,0,int(0.003*SR))[:,None]   # corte seco 64,2 sem estalo
wavfile.write(TMP,SR,out.astype(np.float32))
# master: ganho para ~-16 LUFS, limitador -2 dB, compensa atraso de 144 amostras
r=subprocess.run(['ffmpeg','-nostats','-i',TMP,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]); g=-16.0-I+0.3
af=f'apad=pad_dur=0.05,volume={g:.2f}dB,alimiter=limit=0.72:attack=3:release=60:level=0,atrim=start_sample=144:end_sample={144+N}'
subprocess.run(['ffmpeg','-y','-v','error','-i',TMP,'-af',af,'-ar',str(SR),'-c:a','pcm_s24le',D+'mix.wav'],check=True)
print('pre',I,'ganho',round(g,2))
