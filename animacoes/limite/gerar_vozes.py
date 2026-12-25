"""Uma voz por personagem: UMA chamada Gemini TTS por personagem, com o texto completo de todas as falas dele.
O Kauã continua com a voz da narração (Fenrir), já alinhada. Cada fala nova entra no lugar da fala antiga
na mesma cena (narracao_tempos.json); se for mais longa que a cena, é acelerada (até 1,3x).
Uso: python3 gerar_vozes.py [--so-montar]   (--so-montar reaproveita vozes/*.wav já gerados)"""
import json, base64, wave, pathlib, urllib.request, subprocess, sys, re
import numpy as np
from scipy.io import wavfile

AQUI = pathlib.Path(__file__).parent
VOZ = AQUI / "vozes"; VOZ.mkdir(exist_ok=True)
SR = 24000

# cena (1-based do storyboard) -> fala
ELENCO = {
  "jussara": dict(voz="Aoede", jeito="mulher de 26 anos, carioca da periferia, cansada e protetora, voz quente; presa no alto de uma torre, sem fôlego",
      falas={9: "Vai, vai...", 13: "Kauã, não vem... Eu dou um jeito.", 36: "Kauã... o que você fez?"}),
  "iara": dict(voz="Kore", jeito="mulher de 58 anos, dona de borracharia, voz rouca e firme, irônica, maternal sem ser doce",
      falas={18: "Toda peça tem troca, menino. Menos gente.", 20: "Essa mão não é de feira... Quem te vendeu mentiu.",
             21: "Vai doer. E vai ficar no caderno.", 38: "Cliente bom é cliente que volta."}),
  "nina": dict(voz="Leda", jeito="garota de 17 anos, hacker de baile funk carioca, debochada, confiante, rápida, gírias",
      falas={28: "Bom dia, Áurea.", 31: "Ei! Esse golpe é MEU.", 34: "Você me deve um drone.", 39: "Aquela mão... é do Lote Zero."}),
  "sistema": dict(voz="Charon", jeito="voz de inteligência artificial corporativa de banco, fria, educada, sem emoção, articulação perfeita",
      falas={11: "Juros de permanência aplicados.", 40: "Unidade Zero ativa. Recolher."}),
}

def tts(nome, d):
    txt = " ... ".join(d["falas"].values())
    instr = (f"Leia em português do Brasil, como dublagem de anime. Personagem: {d['jeito']}. "
             "Leia o texto inteiro até o fim, sem pular nada. "
             "Reticências são pausas dramáticas; MAIÚSCULAS com mais força.\n\n")
    corpo = {"contents": [{"parts": [{"text": instr + txt}]}], "generationConfig": {"responseModalities": ["AUDIO"],
             "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": d["voz"]}}}}}
    req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent",
          data=json.dumps(corpo).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": "dummy"})
    r = json.load(urllib.request.urlopen(req, timeout=600))
    if "content" not in r["candidates"][0]: sys.exit(f"{nome}: sem áudio {r['candidates'][0].get('finishReason')}")
    pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    with wave.open(str(VOZ / f"{nome}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)
    print(nome, round(len(pcm) / 2 / SR, 1), "s")

def cortar(nome, n):
    """divide o áudio do personagem em n falas pelos n-1 maiores silêncios"""
    sr, x = wavfile.read(VOZ / f"{nome}.wav"); x = x.astype(np.float32) / 32768
    log = subprocess.run(["ffmpeg", "-i", str(VOZ / f"{nome}.wav"), "-af", "silencedetect=n=-35dB:d=0.3", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    ss = [float(v) for v in re.findall(r"silence_start: ([\d.]+)", log)]
    se = [float(v) for v in re.findall(r"silence_end: ([\d.]+)", log)]
    sil = sorted([(e - s, s, e) for s, e in zip(ss, se) if s > 0.05 and e < len(x) / sr - 0.05], reverse=True)[:n - 1]
    if len(sil) < n - 1: sys.exit(f"{nome}: achei {len(sil)} pausas, preciso de {n-1}")
    bordas = [0] + sorted(t for _, s, e in sil for t in [(s + e) / 2]) + [len(x) / sr]
    pedacos = []
    for a, b in zip(bordas, bordas[1:]):
        p = x[int(a * sr):int(b * sr)]; m = np.where(np.abs(p) > 0.02)[0]
        pedacos.append(p[max(0, m[0] - 240):m[-1] + 480] if len(m) else p)
    return pedacos

def acelera(p, fator):
    if fator <= 1.0: return p
    ent, sai = VOZ / "_e.wav", VOZ / "_s.wav"
    wavfile.write(ent, SR, (p * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(ent), "-af", f"atempo={fator:.3f}", str(sai)], check=True)
    return wavfile.read(sai)[1].astype(np.float32) / 32768

so = [a for a in sys.argv[1:] if a in ELENCO]   # ex.: python3 gerar_vozes.py nina  -> regera só a Nina
if "--so-montar" not in sys.argv:
    for nome, d in ELENCO.items():
        if not so or nome in so: tts(nome, d)

cenas = json.loads((AQUI / "storyboard.json").read_text())
tempos = json.loads((AQUI / "narracao_tempos.json").read_text())
# tempos ORIGINAIS da fala do Kauã (nunca sobrescritos): é deles que se apaga a fala antiga.
# Bug anterior: a 2a montagem lia os tempos já trocados pelos da voz nova (mais curtos) e deixava sobra do Kauã.
kaua = json.loads((AQUI / "narracao_tempos_kaua.json").read_text())
arq = AQUI / "montagem/public/audio/narracao_alinhada.wav"
orig = AQUI / "montagem/public/audio/narracao_alinhada_kaua.wav"   # cópia intocada só com a voz do Kauã
if not orig.exists(): orig.write_bytes(arq.read_bytes())
sr, faixa = wavfile.read(orig); faixa = faixa.astype(np.float32) / 32768
novos = {}
for nome, d in ELENCO.items():
    for (cena, _), p in zip(d["falas"].items(), cortar(nome, len(d["falas"]))):
        a, b = kaua[str(cena)]; lim = cenas[cena - 1]["fim"] - 0.08
        prox = min([v[0] for k, v in kaua.items() if v[0] >= b - 0.01 and k != str(cena)] + [len(faixa) / sr])
        faixa[int(a * sr):int(min(prox, b + 0.6) * sr)] = 0        # tira a fala antiga (voz do Kauã) + cauda até a próxima fala
        lim = min(lim, prox - 0.12)                                # a voz nova nunca invade a próxima fala
        fator = min(1.3, max(1.0, len(p) / sr / (lim - a)))
        p = acelera(p, fator); p = p[:int((lim - a) * sr)]
        p *= 0.9 / max(1e-6, np.abs(p).max()) * 0.85
        i = int(a * sr); faixa[i:i + len(p)] += p
        novos[str(cena)] = [a, round(a + len(p) / sr, 2)]
        print(f"cena {cena:2d} {nome:8s} {len(p)/sr:4.2f}s (vaga {lim-a:4.2f}s, x{fator:.2f})")
wavfile.write(arq, sr, (np.clip(faixa, -1, 1) * 32767).astype(np.int16))
tempos.update(novos); (AQUI / "narracao_tempos.json").write_text(json.dumps(tempos, indent=1))
print("ok", arq)
