"""Corta a narração única nas falas e reposiciona cada uma no início da sua cena (sem nova chamada de API)."""
import json, re, subprocess, wave, array, pathlib
AQUI = pathlib.Path(__file__).parent
WAV = AQUI/"montagem/public/audio/narracao.wav"
cenas = json.loads((AQUI/"storyboard.json").read_text())
linhas = (AQUI/"narracao_texto.txt").read_text().splitlines()

# mapa fala -> cena (mesma lógica de gerar_narracao.py: uma linha por fala, "..." = cena muda)
falas = []  # (cena_idx, texto)
for i, c in enumerate(cenas):
    n = c["narracao"]
    if n.strip().startswith(("—","SFX","Silêncio","Grito")): continue
    qtd = len(re.findall(r'"[^"]+"', n)) or 1
    falas += [(i, None)] * qtd
faladas = [l for l in linhas if l != "..."]
assert len(faladas) == len(falas), (len(faladas), len(falas))

out = subprocess.run(["ffmpeg","-hide_banner","-i",str(WAV),"-af","silencedetect=noise=-25dB:d=0.25","-f","null","-"],
                     capture_output=True, text=True).stderr
ini = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
fim = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
with wave.open(str(WAV)) as w: sr = w.getframerate(); pcm = array.array("h", w.readframes(w.getnframes()))
total = len(pcm)/sr
fala_ini = fim[0] if ini and ini[0] > fim[0] else 0.0  # primeiro som
cands = [((s+e)/2, e-s) for s, e in zip(ini, fim[1:] if fim[0] < ini[0] else fim) if e > s]

# DP: escolher len(falas)-1 cortes cuja duração por fala acompanhe o nº de caracteres
peso = [len(re.sub(r'[^\w]','',t)) for t in faladas]
sil_total = sum(c[1] for c in cands)
K = (total - fala_ini - sil_total) / sum(peso)
import bisect
cum = [0.0]
for c in cands: cum.append(cum[-1]+c[1])
def sil_entre(a, b):  # silêncio interno entre pontos a<b (índices em pts)
    return max(0.0, cum[min(b-1,len(cands))] - cum[min(a,len(cands))]) if b-1 > a else 0.0
pts = [fala_ini] + [c[0] for c in cands] + [total]; gap = [0] + [c[1] for c in cands] + [0]
N, M = len(faladas), len(pts)
INF = float("inf"); dp = [[INF]*M for _ in range(N+1)]; pai = [[-1]*M for _ in range(N+1)]
dp[0][0] = 0
for n in range(1, N+1):
    for j in range(1, M):
        if n == N and j != M-1: continue
        for k in range(j):
            if dp[n-1][k] == INF: continue
            d = pts[j]-pts[k] - sil_entre(k, j) - gap[k]/2 - gap[j]/2; esp = K*peso[n-1]
            custo = ((d-esp)/max(esp,0.6))**2 - (2.5*gap[j] if j != M-1 else 0)
            if dp[n-1][k]+custo < dp[n][j]: dp[n][j] = dp[n-1][k]+custo; pai[n][j] = k
cortes, j = [], M-1
for n in range(N, 0, -1): cortes.append(j); j = pai[n][j]
cortes = [0] + cortes[::-1]

# monta trilha de 165s com cada fala no início da sua cena (+0,15s)
fim_ep = cenas[-1]["fim"]; saida = array.array("h", [0]*int(fim_ep*sr)); cursor = 0.0
relat = []; tempos = {}
for n, (cena_i, _) in enumerate(falas):
    a, b = pts[cortes[n]], pts[cortes[n+1]]
    seg = pcm[int(a*sr):int(b*sr)]
    lim = 1000; jan = int(0.02*sr)  # apara silêncio das bordas (~-30dB), mantém 80ms de respiro
    blocos = [max(map(abs, seg[i:i+jan]) or [0]) for i in range(0, len(seg), jan)]
    vivos = [i for i, v in enumerate(blocos) if v > lim] or [0]
    seg = seg[max(0,(vivos[0]-4)*jan):min(len(seg),(vivos[-1]+5)*jan)]
    alvo = max(cenas[cena_i]["inicio"] + 0.15, cursor)   # nunca sobrepor a fala anterior
    p = int(alvo*sr); seg = seg[:len(saida)-p]
    saida[p:p+len(seg)] = seg; cursor = alvo + len(seg)/sr
    t = tempos.setdefault(str(cenas[cena_i]['cena']), [alvo, cursor]); t[1] = cursor
    relat.append(f"cena {cenas[cena_i]['cena']:02d}  {alvo:6.2f}s→{cursor:6.2f}s (cena acaba {cenas[cena_i]['fim']}s)  {faladas[n][:45]}")
with wave.open(str(AQUI/"montagem/public/audio/narracao_alinhada.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(saida.tobytes())
(AQUI/"narracao_tempos.json").write_text(json.dumps({k:[round(a,2),round(b,2)] for k,(a,b) in tempos.items()}, indent=1))
print("\n".join(relat))
