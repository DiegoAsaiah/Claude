import numpy as np,subprocess,json,os,sys
aqui=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,aqui);from falas import FALAS
x=np.fromfile(f"{aqui}/../todas.pcm",'<i2').astype(float)/32767
x=x[int(.012*24000):]                       # clique inicial
x=x[:len(x)-int(.17*24000)]                 # ruído final
h=240
# limites (s) conferidos por RMS + transcrição; 9,47–9,74 é um resto ("né") descartado
LIM=[(0,1.81),(2.69,3.31),(4.05,5.11),(6.15,6.58),(7.3,8.62),(10.68,11.02),(12.27,14.16),(14.96,16.88),(17.77,18.25),(19.05,19.97),(20.78,21.03),(22.15,22.68)]
seg=[(int(a*100),int(b*100)) for a,b in LIM]
out=[]
for (id,t),(a,b) in zip(FALAS,seg):
    y=x[max(0,a*h-1200):min(len(x),b*h+2400)].copy();f=240;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    arq=f"{aqui}/../{id}.wav"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ar","24000","-ac","1","-i","-","-af","loudnorm=I=-17:TP=-2,aresample=48000",arq],input=(y*32767).astype('<i2').tobytes(),check=True)
    out.append({"id":id,"texto":t,"arquivo":f"shorts/tesouro/voz/{id}.wav","duracao":round(len(y)/24000,2)})
json.dump(out,open(f"{aqui}/../falas.json","w"),ensure_ascii=False,indent=1);print(out)
# depois: t06 +1.8 dB e t07 +2.6 dB (loudnorm em clipe curto ficou abaixo), com alimiter 0.89
