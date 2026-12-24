# Um pedido multi-speaker (Gemini TTS), voz Achird, sem instrução de estilo. Saída: ../todas.pcm
import json,base64,sys,urllib.request,urllib.error,os
aqui=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,aqui);from falas import FALAS
M=os.environ.get("MODELO","gemini-3.8-flash-tts")
body={"contents":[{"parts":[{"text":t,"speechMetadata":{"speaker":"Tito"}} for _,t in FALAS]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"multiSpeakerVoiceConfig":{"speakerVoiceConfigs":[
 {"speaker":"Tito","voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Achird"}}},
 {"speaker":"Outro","voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Sulafat"}}}]}}}}
r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"x"})
try:d=json.load(urllib.request.urlopen(r,timeout=300))
except urllib.error.HTTPError as e:sys.exit(f"{e.code} "+e.read().decode()[:800])
open(f"{aqui}/../todas.pcm","wb").write(base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]))
print("ok",M)
