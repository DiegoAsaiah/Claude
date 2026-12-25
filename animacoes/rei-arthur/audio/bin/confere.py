# Transcreve cada fala (faster-whisper) e grava tempos.json: duração e palavras com tempo.
import json,subprocess,glob,os,numpy as np,difflib,re
from faster_whisper import WhisperModel
D=json.load(open('falas.json'));m=WhisperModel('small',device='cpu',compute_type='int8')
T=json.load(open('tempos.json')) if os.path.exists('tempos.json') else {}
norm=lambda s:re.sub(r'[^a-záàâãéêíóôõúç ]','',s.lower()).split()
for P,L in D['partes'].items():
  for fid,quem,txt in L:
    f=f'vozes/{fid}.mp3'
    if not os.path.exists(f) or (fid in T and T[fid].get('ok')): continue
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    seg,_=m.transcribe(a,language='pt',word_timestamps=True,initial_prompt=txt)
    W=[(w.word.strip(),round(float(w.start),2),round(float(w.end),2)) for s in seg for w in s.words]
    ouv=' '.join(w[0] for w in W);r=difflib.SequenceMatcher(None,norm(txt),norm(ouv)).ratio()
    T[fid]={'parte':P,'quem':quem,'dur':round(len(a)/16000,2),'texto':txt,'ouvido':ouv,'sim':round(r,2),'ok':r>.85,'palavras':W}
    print(fid,T[fid]['dur'],T[fid]['sim'],'' if r>.85 else '<<< '+ouv)
json.dump(T,open('tempos.json','w'),ensure_ascii=False,indent=0)
