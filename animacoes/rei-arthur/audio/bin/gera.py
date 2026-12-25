# Gera as vozes por lote (1 pedido por personagem por parte), corta nas pausas e confere por transcrição.
# Uso: python3 bin/gera.py <parte> [quem]   (rodar em animacoes/rei-arthur/audio)
import json,subprocess,sys,os,numpy as np
D=json.load(open('falas.json'));P=sys.argv[1];Q=sys.argv[2] if len(sys.argv)>2 else None
BASE='../../../base/voz-gemini.py'
grupos={}
for fid,quem,txt in D['partes'][P]: grupos.setdefault(quem,[]).append((fid,txt))
def wav(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
for quem,L in grupos.items():
    if Q and quem!=Q: continue
    if all(os.path.exists(f'vozes/{f}.mp3') for f,_ in L): continue
    lote=f'txt/p{P}_{quem}.txt';open(lote,'w').write('\n\n'.join(t for _,t in L))
    raw=f'txt/p{P}_{quem}.mp3'
    if not os.path.exists(raw): subprocess.run(['python3',BASE,lote,raw,D['vozes'][quem]],check=True)
    x=wav(raw);h=441;e=np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x)-h,h)])
    fala=e>max(.01,e.max()*.04)
    # trechos de silêncio (>=0.25 s) entre falas
    gaps=[];i=0;n=len(fala)
    while i<n:
        if not fala[i]:
            j=i
            while j<n and not fala[j]: j+=1
            if i>0 and j<n and j-i>=25: gaps.append((j-i,i,j))
            i=j
        else: i+=1
    k=len(L)-1;cuts=sorted(sorted(gaps,reverse=True)[:k],key=lambda g:g[1])
    if len(cuts)<k: sys.exit(f'{quem}: só {len(cuts)} pausas para {k} cortes')
    ini=next(i for i in range(n) if fala[i]);fim=max(i for i in range(n) if fala[i])+1
    bordas=[ini]+[v for g in cuts for v in (g[1],g[2])]+[fim]
    for m,(fid,_) in enumerate(L):
        a=max(0,bordas[2*m]*h-int(.05*44100));b=min(len(x),bordas[2*m+1]*h+int(.12*44100))
        y=x[a:b].copy();f=min(len(y),400);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','44100','-ac','1','-i','-','-b:a','160k',f'vozes/{fid}.mp3'],input=y.tobytes(),check=True)
        print(fid,round(len(y)/44100,2))
