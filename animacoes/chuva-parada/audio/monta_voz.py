# Encaixa cada frase da narração no tempo do vídeo. Uso: monta_voz.py narrador.mp3 futuro.mp3 [outros.mp3 ...] cortes.json saida.wav
# cortes.json: [[arquivo, inicio, fim, entra_em, limite], ...] em segundos; arquivo 1 = voz do futuro (com efeito)
import json,subprocess,sys
import numpy as np
*A,c,o=sys.argv[1:];L=json.load(open(c));fl=[];nm=[]
# corta no ponto mais silencioso entre uma frase e a vizinha (os tempos das palavras não são exatos)
SR=16000;X=[np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,'<i2')/32767 for f in A]
def quieto(x,a,b):
    a=max(0,a);b=min(len(x)/SR,b);h=int(.02*SR);best=(9,a)
    for k in range(int(a*SR),max(int(a*SR)+1,int(b*SR)-h),int(.005*SR)):best=min(best,(float(np.sqrt(np.mean(x[k:k+h]**2))),k/SR+.01))
    return best[1]
vz={}
for a,s,e,*_ in L:vz.setdefault(a,[]).append((s,e))
def ajusta(a,s,e):
    P=sorted(vz[a]);i=P.index((s,e));x=X[a]
    ant=P[i-1][1] if i else 0;prox=P[i+1][0] if i+1<len(P) else len(x)/SR
    return quieto(x,max(ant,s-.25),s+.06),quieto(x,e-.06,min(prox,e+.3))
L=[[a,*ajusta(a,s,e),t,lim] for a,s,e,t,lim in L]
for i,(a,s,e,t,lim) in enumerate(L):
    r=max(1,min(1.25,(e-s)/(lim-t)))
    if (e-s)/r>lim-t+.05:print('passa do tempo:',i,round((e-s)/r-(lim-t),2))
    # voz do futuro: mais grave e com som de ligação
    fx=',asetrate=44100*0.9,aresample=44100,atempo=1.1111,highpass=f=280,lowpass=f=3300,volume=1.35,aecho=0.8:0.5:55:0.18' if a==1 else ''
    fl.append(f'[{a}:a]aresample=44100,aformat=channel_layouts=mono,atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={e-s-.06}:d=0.06,atempo={r}{fx},adelay={int(t*1000)}[s{i}]');nm.append(f'[s{i}]')
fl.append(''.join(nm)+f'amix=inputs={len(L)}:normalize=0:duration=longest,loudnorm=I=-16:TP=-2:LRA=9,aresample=44100,apad,atrim=0:106.5[o]')
subprocess.run(['ffmpeg','-y','-loglevel','error']+sum([['-i',x] for x in A],[])+['-filter_complex',';'.join(fl),'-map','[o]','-ac','2',o],check=True)
