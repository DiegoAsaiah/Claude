import json,base64,urllib.request,sys,time
for a in sys.argv[1:]:
    b=base64.b64encode(open(a,'rb').read()).decode()
    body={"contents":[{"parts":[{"inlineData":{"mimeType":"audio/wav","data":b}},{"text":"Transcreva exatamente o áudio em português. Só o texto."}]}]}
    r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"x"})
    d=json.load(urllib.request.urlopen(r,timeout=120));print(a,"|",d["candidates"][0]["content"]["parts"][0]["text"].strip())
