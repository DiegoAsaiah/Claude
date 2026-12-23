import sys;sys.path.insert(0,'/tmp/claude-0/s/726547810303/scratchpad/bin')
import subprocess,numpy as np,os
R=44100
src='/tmp/claude-0/s/726547810303/scratchpad/raw3/'; dst='/home/user/claude/revisao/sfx/'
def load(f):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True)
  return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
def save(x,f,peak_db=-3.0):
  x=x*(10**(peak_db/20)/(np.abs(x).max()+1e-9))
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','192k',f],input=x.astype(np.float32).tobytes(),check=True)
def loopxf(x,ms=80):
  n=int(R*ms/1000); a=np.linspace(0,1,n)[:,None]
  y=x[:-n].copy(); y[:n]=y[:n]*a+x[-n:]*(1-a); return y
def fade(x,i=0.005,o=0.05):
  ni,no=int(R*i),int(R*o); x[:ni]*=np.linspace(0,1,ni)[:,None]; x[-no:]*=np.linspace(1,0,no)[:,None]; return x
def trim_lead(x,th=-40):
  m=np.abs(x).max(1); t=10**(th/20)*np.abs(x).max(); i=max(0,np.argmax(m>t)-int(R*0.01)); return x[i:]
loops={'mastigar-cereal','relogio-tictac'}
for n in sys.argv[1:]:
  if not os.path.exists(src+n+'.mp3'): print('falta',n);continue
  x=load(src+n+'.mp3')
  if np.abs(x).max()<1e-3: print('MUDO',n);continue
  y=loopxf(x) if n in loops else fade(trim_lead(x))
  save(y,dst+n+'.mp3'); print('ok',n,round(len(y)/R,2))
