# Narração com as vozes do Gemini (Google AI Studio). Voz padrão do canal: Puck.
# Uso: python3 base/voz-gemini.py texto.txt saida.mp3 [voz] [nota_de_direcao]
# A chave fica nos "Segredos de rede" do ambiente (host generativelanguage.googleapis.com, cabeçalho x-goog-api-key).
# Cota grátis: ~2 pedidos por minuto e um limite por dia; em caso de 429 espere e tente de novo.
import json,base64,subprocess,sys,time,urllib.request,urllib.error
import numpy as np
txt=open(sys.argv[1]).read().strip();out=sys.argv[2]
voz=sys.argv[3] if len(sys.argv)>3 else "Puck"
nota=sys.argv[4] if len(sys.argv)>4 else ""
import os
MODELO=os.environ.get("MODELO","gemini-3.8-flash-tts")   # a cota grátis é por modelo: se um acabar, use outro
# a nota de direção vai em seções separadas para o modelo tratar como tom, não como fala
prompt=(f"### NOTAS DE DIREÇÃO\n{nota}\nSotaque: português do Brasil.\n\n#### TRANSCRIÇÃO\n{txt}") if nota else txt
body={"contents":[{"parts":[{"text":prompt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":voz}}}}}
for tent in range(4):
    r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"trocado-pelo-proxy"})
    try:d=json.load(urllib.request.urlopen(r,timeout=180));break
    except urllib.error.HTTPError as e:
        if e.code!=429 or tent==3:sys.exit(f"erro {e.code}: {e.read().decode()[:300]}")
        time.sleep(40)
x=np.frombuffer(base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]),'<i2').astype(float)/32767
# o Gemini coloca ~0,2 s de ruído no volume máximo no fim: corta só esse trecho
h=240;rr=np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x),h)]);n=len(rr)
k=next((j for j in range(max(1,n-30),n) if rr[j]>.12 and rr[j:].mean()>.3),None)
if k is not None:x=x[:k*h]
f=min(len(x),480);x[-f:]*=np.linspace(1,0,f)
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ar","24000","-ac","1","-i","-","-af","loudnorm=I=-16:TP=-3","-ar","44100","-b:a","160k",out],input=(x*32767).astype('<i2').tobytes(),check=True)
print(out,round(len(x)/24000,2),"s")
