# Mix do short Pensamento. Rodar da raiz: python3 shorts/pensamento/som/fonte/mix.py  (depois de sintese.py)
import numpy as np, subprocess, re, os
from scipy.io import wavfile
D='shorts/pensamento/som/'; SR=48000; T=61.8; N=int(round(T*SR)); TMP='/tmp/claude-0/s/594668530630/scratchpad/pens_pre.wav'
os.makedirs(os.path.dirname(TMP),exist_ok=True)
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
E_=lambda n,af=None: load('efeitos/'+n+'.wav',af)
tt=np.arange(N)/SR
# pensamento: "dentro da cabeça" (banda 220–4800 Hz, médio +3 dB) + eco curto/reverb leve
PENS='highpass=f=220,lowpass=f=4800,equalizer=f=1200:t=q:w=1:g=3,apad=pad_dur=0.6,aecho=0.8:0.55:45|90|160:0.35|0.22|0.12'
# gato: mais grave (rubberband 0.8, formante desce junto = voz gorda/engraçada) + rouco (saturação + tremor 28 Hz)
GATO='rubberband=pitch=0.80:pitchq=quality,'+PENS
def rouco(x):
    tr=1+0.18*np.sin(2*np.pi*28*np.arange(len(x))/SR)[:,None]
    y=np.tanh(x*3.5)/np.tanh(3.5); return (0.6*x+0.4*y)*tr
V={'n00':0.00,'n00p':2.45,'t00':4.30,'t01':7.90,'n01':11.80,'n01p':13.90,'t02':16.00,'n02':17.30,'n02p':19.10,
   'g01':22.00,'t03':25.20,'n03':28.00,'n03p':30.80,'t04':33.00,'t05':36.30,'n04p':38.40,'t06':41.50,'n05p':43.20,
   'g02':45.10,'n06':47.40,'t07':50.30,'n07':51.80,'t08p':60.50}
for k,s in V.items():
    if k.startswith('g'): x=rouco(load('voz/'+k+'.wav',GATO))
    elif k.endswith('p'): x=load('voz/'+k+'.wav',PENS)
    else: x=load('voz/'+k+'.wav')
    put(vox,x,s,0,fi=0.002 if s else 0,fo=0.01)
    if k.endswith('p') or k.startswith('g'): put(fx,E_('plim'),max(0,s-0.18),-14)   # balão aparece
# música: alegre/curiosa; para na reviravolta (46,8), volta no suéter (53,5), some no fim para a emenda
m=E_('musica')[:N]
mg=np.interp(tt,[0,46.6,46.8,53.3,54.3,60.0,61.75,61.8],[-17,-17,-70,-70,-17,-17,-30,-30])
mus=m*db(mg)[:,None]
# efeitos
put(fx,E_('papel'),0.0,-8,fi=0,fo=0.05)                  # rasga no quadro 0
put(fx,E_('papel'),60.55,-10,dur=1.25,fo=0.003)            # começa a rasgar de novo → emenda no 0
put(fx,E_('miado'),21.35,-9); put(fx,E_('baque'),21.5,-8)
put(fx,E_('telefone'),27.3,-14,dur=0.65,fo=0.01); put(fx,E_('telefone_gancho'),27.85,-12)
put(fx,E_('telefone_gancho'),46.8,-12)                     # pousa o telefone
put(fx,E_('subida'),46.75,-16); put(fx,E_('impacto'),47.38,-5)
for s in (53.6,54.5,55.4,56.4): put(fx,E_('vuush'),s,-9)  # suéter vestido à força
put(fx,E_('bufada'),56.2,-13)                             # gato "ri"
# ducking -5 dB sob fala
env=np.abs(vox).max(1); k=int(0.15*SR); env=np.convolve(env>0.003,np.ones(k)/k,'same')
duck=db(-5*np.clip(env*3,0,1))[:,None]
out=(mus+fx)*duck+vox
out[-int(0.003*SR):]*=np.linspace(1,0,int(0.003*SR))[:,None]
wavfile.write(TMP,SR,out.astype(np.float32))
r=subprocess.run(['ffmpeg','-nostats','-i',TMP,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]); g=-16.0-I+0.3
af=f'apad=pad_dur=0.05,volume={g:.2f}dB,alimiter=limit=0.72:attack=3:release=60:level=0,atrim=start_sample=144:end_sample={144+N}'
subprocess.run(['ffmpeg','-y','-v','error','-i',TMP,'-af',af,'-ar',str(SR),'-c:a','pcm_s24le',D+'mix.wav'],check=True)
print('pre',I,'ganho',round(g,2))
