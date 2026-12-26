# Um pedido single-speaker (Gemini TTS), voz Achird. Notas separadas da transcrição. Saída: ../todas.pcm
import json,base64,sys,time,urllib.request,urllib.error,os
aqui=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,aqui);from falas import FALAS
M=os.environ.get("MODELO","gemini-2.5-flash-preview-tts")
notas="\n".join(f"Linha {i+1}: {e}" for i,(_,_,e) in enumerate(FALAS))
prompt=("### NOTAS DE DIREÇÃO (não ler em voz alta)\nVoz: Tito, jovem brasileiro, sotaque do Brasil, natural e expressivo. Emoção de cada linha:\n"+notas+
 "\n\n### TRANSCRIÇÃO (ler só isto, palavra por palavra, pausa de 1 segundo entre linhas)\n"+"\n".join(t for _,t,_ in FALAS))
body={"contents":[{"parts":[{"text":prompt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Achird"}}}}}
for k in range(3):
    r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"x"})
    try:d=json.load(urllib.request.urlopen(r,timeout=300));break
    except urllib.error.HTTPError as e:
        if e.code==429 and k<2:time.sleep(90);continue
        sys.exit(f"{e.code} "+e.read().decode()[:800])
open(f"{aqui}/../todas.pcm","wb").write(base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]))
print("ok",M)
