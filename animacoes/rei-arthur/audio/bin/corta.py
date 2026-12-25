# Corta cada lote (txt/pN_quem.mp3) nas falas usando as palavras da transcrição alinhadas ao texto do roteiro.
# O corte cai no ponto mais silencioso entre a última palavra de uma fala e a primeira da próxima.
import json,subprocess,os,sys,re,numpy as np,difflib
from faster_whisper import WhisperModel
D=json.load(open('falas.json'));m=WhisperModel('small',device='cpu',compute_type='int8')
norm=lambda s:re.sub(r'[^a-záàâãéêíóôõúç0-9]','',s.lower())
SR=44100
for P,L in D['partes'].items():
  if len(sys.argv)>1 and P not in sys.argv[1:]: continue
  grupos={}
  for fid,q,t in L: grupos.setdefault(q,[]).append((fid,t))
  for q,G in grupos.items():
    raw=f'txt/p{P}_{q}.mp3'
    if not os.path.exists(raw): print('falta',raw);continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',raw,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    a16=x[::1][:].copy();a16=np.interp(np.arange(0,len(x),SR/16000),np.arange(len(x)),x).astype(np.float32)
    seg,_=m.transcribe(a16,language='pt',word_timestamps=True,initial_prompt=' '.join(t for _,t in G))
    W=[(norm(w.word),w.start,w.end) for s in seg for w in s.words];W=[w for w in W if w[0]]
    ref=[];own=[]
    for i,(_,t) in enumerate(G):
      for w in t.split():
        if norm(w): ref.append(norm(w));own.append(i)
    sm=difflib.SequenceMatcher(None,ref,[w[0] for w in W],autojunk=False)
    mp={}
    for a,b,n in sm.get_matching_blocks():
      for k in range(n): mp[a+k]=b+k
    # primeira e última palavra achadas de cada fala
    ini=[];fim=[]
    for i in range(len(G)):
      ks=[mp[k] for k in range(len(ref)) if own[k]==i and k in mp]
      if not ks: sys.exit(f'{q} p{P}: fala {G[i][0]} não achada')
      ini.append(W[min(ks)][1]);fim.append(W[max(ks)][2])
    e=lambda t0,t1:np.argmin([np.sqrt(np.mean(x[int(t*SR):int(t*SR)+441]**2)) for t in np.arange(t0,t1,.01)])*.01+t0
    cuts=[e(fim[i]-.05,max(fim[i]-.04,ini[i+1]+.02)) for i in range(len(G)-1)]
    bords=[0]+cuts+[len(x)/SR]
    for i,(fid,_) in enumerate(G):
      a=int(bords[i]*SR);b=int(bords[i+1]*SR);y=x[a:b].copy()
      # apara silêncio das pontas (deixa 60 ms antes e 150 ms depois)
      env=np.array([np.sqrt(np.mean(y[j:j+441]**2)) for j in range(0,max(1,len(y)-441),441)]);on=np.where(env>.012)[0]
      if len(on): y=y[max(0,on[0]*441-int(.06*SR)):min(len(y),on[-1]*441+441+int(.15*SR))]
      f=min(len(y),300);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
      subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','160k',f'vozes/{fid}.mp3'],input=y.tobytes(),check=True)
      print(fid,round(len(y)/SR,2))
