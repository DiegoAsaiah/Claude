import subprocess,numpy as np,sys
R=44100
src='/tmp/claude-0/s/726547810303/scratchpad/raw2/'; dst='/home/user/claude/revisao/sfx/'
def load(f):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True)
  return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
def save(x,f,peak_db=-3.0):
  x=x*(10**(peak_db/20)/(np.abs(x).max()+1e-9))
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','192k',f],input=x.astype(np.float32).tobytes())
def loopxf(x,ms=80):
  n=int(R*ms/1000); a=np.linspace(0,1,n)[:,None]
  y=x[:-n].copy(); y[:n]=y[:n]*a+x[-n:]*(1-a); return y
def fade(x,i=0.005,o=0.05):
  ni,no=int(R*i),int(R*o); x[:ni]*=np.linspace(0,1,ni)[:,None]; x[-no:]*=np.linspace(1,0,no)[:,None]; return x
def trim_lead(x,th=-40):
  m=np.abs(x).max(1); t=10**(th/20)*np.abs(x).max(); i=max(0,np.argmax(m>t)-int(R*0.01)); return x[i:]
loops=['amb-chuva','amb-vento','amb-rio','amb-cidade','amb-cozinha','caminhoes','helicoptero','pisca-alerta','onibus-interior']
for n in loops: save(loopxf(load(src+n+'.mp3')),dst+n+'.mp3')
# one-shots
for n in ['carro-derrapagem','colher-chao','coracao','trovao','memoria-whoosh','sirenes-doppler','passos-equipamento']:
  save(fade(trim_lead(load(src+n+'.mp3'))),dst+n+'.mp3')
x=load(src+'laser-zumbido.mp3'); x=x[:int(R*3.2)]; save(fade(trim_lead(x),o=0.3),dst+'laser-zumbido.mp3')
x=load(src+'whoosh-reverso.mp3'); save(fade(x,i=0.01,o=0.01),dst+'whoosh-reverso.mp3')
