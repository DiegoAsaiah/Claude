# Uma única requisição multi-speaker (Gemini TTS). Saída: ../voz/todas.pcm (s16le 24k mono)
import json,base64,sys,urllib.request,urllib.error,os
sys.path.insert(0,os.path.dirname(__file__));from falas import FALAS
aqui=os.path.dirname(os.path.abspath(__file__))
txt="\n".join(f"{q}: {t}" for _,q,t in FALAS)
body={"contents":[{"parts":[{"text":t,"speechMetadata":{"speaker":q}} for _,q,t in FALAS]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"multiSpeakerVoiceConfig":{"speakerVoiceConfigs":[
 {"speaker":"Tito","voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Achird"}}},
 {"speaker":"Neide","voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Sulafat"}}}]}}}}
r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"x"})
try:d=json.load(urllib.request.urlopen(r,timeout=300))
except urllib.error.HTTPError as e:sys.exit(e.read().decode()[:800])
open(f"{aqui}/../voz/todas.pcm","wb").write(base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]))
print("ok")
