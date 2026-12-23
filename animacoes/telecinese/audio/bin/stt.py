import json,base64,sys,urllib.request,urllib.error
for f in sys.argv[1:]:
    b=base64.b64encode(open(f,'rb').read()).decode()
    body={"contents":[{"parts":[{"inline_data":{"mime_type":"audio/mp3","data":b}},{"text":"Transcreva exatamente o áudio em português, com marcações [m:ss.s] no início de cada trecho falado e descreva entre colchetes qualquer som que não seja fala (respiração, ruído, risada)."}]}]}
    for m in ["gemini-flash-latest","gemini-3.5-flash"]:
        try:
            r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":"trocado-pelo-proxy"})
            d=json.load(urllib.request.urlopen(r,timeout=120));print(f.split('/')[-1],'::',d["candidates"][0]["content"]["parts"][0]["text"].strip().replace('\n',' '));break
        except urllib.error.HTTPError as e: print(f,m,"erro",e.code,e.read().decode()[:200])
