"""Gera TODA a narração de LIMITE EP.01 numa única chamada ao Gemini TTS (uma voz, uma cota)."""
import json, re, base64, wave, pathlib, urllib.request, sys
AQUI = pathlib.Path(__file__).parent
cenas = json.loads((AQUI/"storyboard.json").read_text())

linhas = []
for c in cenas:
    n = c["narracao"]
    if n.strip().startswith(("—","SFX","Silêncio","Grito")):
        linhas.append("..."); continue
    falas = re.findall(r'(?:[A-ZÃÁÍÚÊ]+(?: \([^)]*\))?: )?"([^"]+)"', n) or [n]
    for f in falas:
        f = f.replace("[//]", "...").replace("[/]", ",").replace(",,", ",")
        f = re.sub(r"\s+,", ",", f); f = re.sub(r"([.,!?]),", r"\1", f)
        linhas.append(f.replace("... ...", "...").strip())
texto = "\n".join(linhas)

instrucao = ("Leia em português do Brasil, como narrador de anime cyberpunk: voz jovem masculina, grave, cansada e revoltada, "
             "ritmo de trailer, frases curtas. Reticências são pausas dramáticas longas; vírgulas, pausas curtas. "
             "Palavras em MAIÚSCULAS com mais força. Duração total perto de 2 minutos e meio.\n\n")
(AQUI/"narracao_texto.txt").write_text(texto + "\n")
if "--seco" in sys.argv: print(texto); sys.exit()

modelo = next((a.split("=")[1] for a in sys.argv if a.startswith("--modelo=")), "gemini-2.5-flash-preview-tts")
corpo = {"contents":[{"parts":[{"text": instrucao + texto}]}],
         "generationConfig":{"responseModalities":["AUDIO"],
           "speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Fenrir"}}}}}
req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent",
      data=json.dumps(corpo).encode(), headers={"Content-Type":"application/json","x-goog-api-key":"dummy"})
resp = json.load(urllib.request.urlopen(req, timeout=600))
pcm = base64.b64decode(resp["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
saida = AQUI/"montagem/public/audio/narracao.wav"
with wave.open(str(saida),"wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
print("ok", saida, round(len(pcm)/48000,1), "s")
