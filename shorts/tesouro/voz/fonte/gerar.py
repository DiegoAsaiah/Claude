# Um pedido multi-speaker (Gemini TTS), voz Achird, sem instrução de estilo. Saída: ../todas.pcm
import json,base64,sys,urllib.request,urllib.error,os
aqui=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,aqui);from falas import FALAS
M=os.environ.get("MODELO","gemini-2.5-pro-preview-tts")
EMO=["espanto crescente","indignado e confuso","pânico","sussurro de medo","grito de queda","exausto, aliviado","pensando e descobrindo","inseguro, nervoso","vitorioso, curto","euforia","resignado, irônico","misterioso, convidativo"]
notas="\n".join(f"Linha {i+1}: {e}" for i,e in enumerate(EMO))
prompt=("### NOTAS DE DIREÇÃO (não ler em voz alta)\nVoz: Tito, jovem brasileiro, sotaque do Brasil, natural e expressivo, nada robótico. Emoção de cada linha da transcrição:\n"+notas+
 "\n\n### TRANSCRIÇÃO (ler só isto, palavra por palavra, uma pausa entre linhas)\n"+"\n".join(t for _,t in FALAS))
body={"contents":[{"parts":[{"text":prompt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Achird"}}}}}
r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"x"})
try:d=json.load(urllib.request.urlopen(r,timeout=300))
except urllib.error.HTTPError as e:sys.exit(f"{e.code} "+e.read().decode()[:800])
open(f"{aqui}/../todas.pcm","wb").write(base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]))
print("ok",M)
