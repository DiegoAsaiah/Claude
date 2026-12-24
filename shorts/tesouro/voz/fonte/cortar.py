import numpy as np,subprocess,json,os,sys
aqui=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,aqui);from falas import FALAS
x=np.fromfile(f"{aqui}/../todas.pcm",'<i2').astype(float)/32767
x=x[int(.012*24000):]                       # clique inicial
x=x[:len(x)-int(.17*24000)]                 # ruído final
h=240
# limites (s) do take gemini-2.5-flash-preview-tts, conferidos por RMS + transcrição
LIM=[(0.12,2.62),(2.99,3.84),(4.21,5.29),(5.77,6.55),(7.34,8.48),(9.29,9.98),(10.82,12.9),(13.35,15.15),(15.62,16.35),(16.86,18.14),(18.64,19.02),(19.52,20.8)]
seg=[(int(a*100),int(b*100)) for a,b in LIM]
out=[]
for (id,t),(a,b) in zip(FALAS,seg):
    y=x[max(0,a*h-1200):min(len(x),b*h+2400)].copy();f=240;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    arq=f"{aqui}/../{id}.wav"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ar","24000","-ac","1","-i","-","-af","loudnorm=I=-17:TP=-2,aresample=48000",arq],input=(y*32767).astype('<i2').tobytes(),check=True)
    out.append({"id":id,"texto":t,"arquivo":f"shorts/tesouro/voz/{id}.wav","duracao":round(len(y)/24000,2)})
json.dump(out,open(f"{aqui}/../falas.json","w"),ensure_ascii=False,indent=1);print(out)
