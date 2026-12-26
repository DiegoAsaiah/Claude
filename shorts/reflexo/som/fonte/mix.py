# Mix do short Reflexo (30 s, loop). Rodar da raiz: python3 shorts/reflexo/som/fonte/mix.py (depois de sintese.py e da voz)
# ===== TABELA DE TEMPOS (s) — ajustar aqui quando a animação travar =====
MUSICA='opcoes/musica_1.wav'   # escolhida: pizzicato "na ponta dos pés" (mistério cômico, a mais leve sob a fala)
VOZ={'f1_ue':1.45,'f3_atrasado':6.25,'f6_imitando':16.5,'f8_reflexo_bomdia':22.3,'f8_bomdia':23.3,'f10_ese':28.25}  # = FALAS da cena.html
FX=[  # (arquivo, tempo, ganho dB, duração máx ou None)
 ('escova',0.0,-9,2.4),('plim',3.2,-12,None),('whoosh',5.2,-10,None),('comico',9.0,-8,None),
 ('grave',11.8,-6,None),('coracao',14.6,-6,None),('rangido',18.6,-10,None),('sino_invertido',19.9,-10,None),
 ('gota',7.0,-16,None),('gota',16.9,-16,None),('escova',27.6,-9,2.4)]
MUSICA_GANHO=[(0,-18),(11.6,-18),(12.0,-24),(17.5,-24),(18.0,-18),(24.0,-18),(25.0,-24),(30.0,-24)]  # desce na chamada
AMBIENTE=-24
# =========================================================================
import numpy as np, subprocess, re, os, tempfile
from scipy.io import wavfile
D='shorts/reflexo/'; SR=48000; T=30.0; N=int(T*SR); TMP=os.path.join(tempfile.gettempdir(),'reflexo_pre.wav')
def load(p,af=None):
    cmd=['ffmpeg','-v','error','-i',D+p]+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(cmd,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
db=lambda g:10**(g/20)
def put(buf,x,s,g=0,dur=None,f=0.004):
    x=x.copy()
    if dur: x=x[:int(dur*SR)]
    k=int(f*SR); x[-k:]*=np.linspace(1,0,k)[:,None]
    if s>0: x[:k]*=np.linspace(0,1,k)[:,None]
    i=int(round(s*SR)); e=min(N,i+len(x)); buf[i:e]+=x[:e-i]*db(g)
vox=np.zeros((N,2)); fx=np.zeros((N,2))
for k,s in VOZ.items(): put(vox,load('voz/'+k+'.wav'),s)
for n,s,g,d in FX: put(fx,load('som/efeitos/'+n+'.wav'),s,g,d,f=0.002)
tt=np.arange(N)/SR; a,b=zip(*MUSICA_GANHO)
mus=load('som/'+MUSICA)[:N]*db(np.interp(tt,a,b))[:,None]+load('som/efeitos/ambiente.wav')[:N]*db(AMBIENTE)
env=np.abs(vox).max(1); k=int(.15*SR); env=np.convolve(env>0.003,np.ones(k)/k,'same')
out=(mus+fx)*db(-5*np.clip(env*3,0,1))[:,None]+vox
wavfile.write(TMP,SR,out.astype(np.float32))
r=subprocess.run(['ffmpeg','-nostats','-i',TMP,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]); g=-16.0-I+0.3
# limitador com atraso de 144 amostras: entra o começo de novo no fim (loop) e corta o atraso, sem estalo na emenda
pre=np.concatenate([out,out[:2400]]); wavfile.write(TMP,SR,pre.astype(np.float32))
af=f'volume={g:.2f}dB,alimiter=limit=0.79:attack=3:release=60:level=0,atrim=start_sample=144:end_sample={144+N}'
subprocess.run(['ffmpeg','-y','-v','error','-i',TMP,'-af',af,'-ar',str(SR),'-c:a','pcm_s24le',D+'som/mix.wav'],check=True)
r=subprocess.run(['ffmpeg','-nostats','-i',D+'som/mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print('mix',re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1],'LUFS pico',re.findall(r'Peak:\s+(-?[\d.]+)',r)[-1],'dBFS')
