# Trilha de suspense + efeitos sonoros sintetizados (determinístico, sem samples externos).
# Gera trilha.wav (90 s, 48 kHz estéreo) sincronizada com a timeline das 5 cenas.
# Uso: python3 audio.py  ->  depois o mux é feito por mux.sh / ffmpeg.
import numpy as np, wave

SR = 48000; DUR = 61.0; N = int(SR * DUR)
rng = np.random.default_rng(10)
L = np.zeros(N); R = np.zeros(N)
t_all = np.arange(N) / SR

def env_ar(n, a, r):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e

def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if i >= N or j <= i: return
    s = sig[: j - i] * gain
    L[i:j] += s * np.sqrt((1 - pan) / 2) * 1.414; R[i:j] += s * np.sqrt((1 + pan) / 2) * 1.414

def lowpass(x, a):  # filtro de 1 polo (a pequeno = mais grave)
    y = np.empty_like(x); acc = 0.0
    for k in range(len(x)): acc += a * (x[k] - acc); y[k] = acc
    return y

def lp_fast(x, a, passes=1):
    # passa-baixa via convolução exponencial truncada (rápido)
    n = int(min(4000, 6 / a)); k = a * (1 - a) ** np.arange(n)
    for _ in range(passes): x = np.convolve(x, k)[: len(x)]
    return x

def noise(d): return rng.standard_normal(int(d * SR))
def tone(f, d, ph=0): t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * t + ph)

def scene_env(a, b, fade=0.4):
    e = np.zeros(N); i, j = int(a * SR), int(b * SR); e[i:j] = 1
    nf = int(fade * SR); e[i:i + nf] *= np.linspace(0, 1, nf); e[j - nf:j] *= np.linspace(1, 0, nf); return e

# ---------------- Drone / trilha (acordes menores graves que se intensificam)
def pad(freqs, a, b, gain, trem=0.0):
    t = t_all[int(a * SR):int(b * SR)]; s = np.zeros(len(t))
    for f in freqs:
        for det in (-0.4, 0.4):
            s += np.sin(2 * np.pi * (f + det) * t) + 0.3 * np.sin(2 * np.pi * 2 * (f + det) * t)
    s /= len(freqs) * 2
    if trem: s *= 1 - trem * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * t))
    e = env_ar(len(s), 0.8, 0.8); add(s * e, a, gain)

pad([55, 65.4, 82.4], 0, 6, 0.10)                # Am — a maleta
pad([49, 58.3, 73.4], 6, 11, 0.07)               # Gm — despejo
pad([55, 69.3, 82.4], 11.2, 16, 0.10)            # A maior — dinheiro
pad([49, 58.3, 73.4], 16, 27, 0.09, trem=0.25)   # Gm — o nome
pad([41.2, 49, 61.7, 58.3], 27, 40, 0.11)        # dissonante — ataques
pad([46.2, 55, 69.3], 40, 48, 0.09)              # verso
pad([55, 65.4, 82.4], 48, 61, 0.10)              # Am — volta ao loop
# pulso de baixo (ritmo de tensão)
def pulses(a, b, bpm, f=55, gain=0.25, dec=0.25):
    step = 60 / bpm; x = a
    while x < b:
        d = 0.5; t = np.arange(int(d * SR)) / SR
        s = np.sin(2 * np.pi * f * t * (1 + 0.5 * np.exp(-t * 30))) * np.exp(-t / dec)
        add(s, x, gain); x += step
pulses(16.5, 27, 70, 49, 0.12, 0.3)
pulses(33, 40, 140, 55, 0.2, 0.12)
x = 49.0
while x < 60.5:
    bpm = 60 + (x - 49) * 2.5
    for off, g in ((0, 0.4), (0.18, 0.28)):
        t = np.arange(int(0.3 * SR)) / SR
        add(np.sin(2 * np.pi * 48 * t) * np.exp(-t * 18), x + off, g)
    x += 60 / bpm

# ---------------- Ambientes
rain = lp_fast(noise(24), 0.25) * 0.6 + lp_fast(noise(24), 0.05) * 1.2
add(rain * scene_env(0, 24, 0.6)[:len(rain)], 16, 0.08)
wind = lp_fast(noise(8), 0.03) * 2.5
add(wind * scene_env(0, 8, 0.5)[:len(wind)], 40, 0.12)
street = lp_fast(noise(7), 0.04) * 1.5
add(street * scene_env(0, 7, 0.3)[:len(street)], 33, 0.1)
for a0, d0 in ((0, 6), (6, 10), (48, 13)):
    room = lp_fast(noise(d0), 0.02); add(room * env_ar(len(room), 0.5, 0.5), a0, 0.3)

# ---------------- Efeitos pontuais
def click(f=2000, d=0.05, g=0.3):
    t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t * 80) * g

def impact(d=1.6):
    t = np.arange(int(d * SR)) / SR
    boom = np.sin(2 * np.pi * 45 * t * (1 + np.exp(-t * 8))) * np.exp(-t * 2.5)
    return boom + lp_fast(noise(d), 0.15) * np.exp(-t * 6) * 0.8

def riser(d):
    t = np.arange(int(d * SR)) / SR; f = 200 + 1800 * (t / d) ** 2
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 + lp_fast(noise(d), 0.3) * 0.5) * (t / d) ** 2

def step(g=0.4, bright=0.25):
    d = 0.12; t = np.arange(int(d * SR)) / SR
    return (lp_fast(noise(d), bright) * 2 + np.sin(2 * np.pi * 90 * t)) * np.exp(-t * 45) * g

def glass(d=1.5):
    s = np.zeros(int(d * SR))
    for k in range(70):
        f = rng.uniform(2500, 9000); at = rng.uniform(0, d * 0.6); dd = rng.uniform(0.05, 0.4)
        tt = np.arange(int(dd * SR)) / SR; i = int(at * SR)
        p = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 20) * rng.uniform(0.1, 0.4)
        s[i:i + len(p)] += p[: len(s) - i]
    return s + lp_fast(noise(d), 0.6) * np.exp(-np.arange(int(d * SR)) / SR * 5) * 0.5

def car(d=2.0):
    t = np.arange(int(d * SR)) / SR; f = 70 + 160 * (t / d)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 + lp_fast(noise(d), 0.1)
    return s * np.sin(np.pi * t / d) ** 2

def bell(AT):
    out = 0
    for f, at in ((880, 0), (698, 0.45)):
        t = np.arange(int(1.4 * SR)) / SR
        s = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2.76 * f * t)) * np.exp(-t * 3)
        add(s, AT + at, 0.25)

def creak(d=4.5):
    t = np.arange(int(d * SR)) / SR; f = 140 + 60 * np.sin(t * 2.3) + 40 * np.sin(t * 7.1)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.5 + 0.5 * np.sin(t * 13)) ** 3
    return lp_fast(s, 0.2) * np.sin(np.pi * t / d)

# Cena 1
add(riser(4.4), 0.2, 0.2); add(impact(), 4.6, 0.45)
for c in (6, 16, 27, 33, 40, 48): add(impact(), c, 0.35)
# Cena 2: clique do botão, moeda/pix, alegria
add(click(900, 0.12, 0.6), 10.88); add(impact(1.0), 10.9, 0.3)
for k, f in enumerate((1320, 1760, 2640)): add(tone(f, 0.35) * np.exp(-np.arange(int(0.35 * SR)) / SR * 8), 12.3 + k * 0.09, 0.18)
# Cena 3: maleta acende sozinha (bipe), nome no visor, hit em "o meu"
for k in range(10): add(click(2200, 0.05, 0.14), 18.1 + k * 0.17)
add(click(1500, 0.25, 0.4), 20.5); add(riser(2.4), 20.6, 0.22); add(impact(2.0), 23.0, 0.6)
# Cena 4a: rachadura e explosão da vidraça
for k in range(5): add(click(5200 - k * 600, 0.03, 0.3), 28.4 + k * 0.17)
add(glass(2.2), 29.3, 0.85); add(impact(2.0), 29.3, 0.7)
# Cena 4b: motor, aceleração, passagem do carro
add(click(400, 0.08, 0.3), 34.0)
eng = car(3.0); add(eng, 34.6, 0.55)
add(lp_fast(noise(1.2), 0.3) * np.sin(np.pi * np.arange(int(1.2 * SR)) / SR / 1.2) ** 2, 35.9, 0.6)
add(impact(1.6), 36.3, 0.5)
for x in (33.0, 33.55, 34.1, 34.65, 35.2): add(step(0.3, 0.25), x)
# Cena 5: papel virando
add(lp_fast(noise(0.35), 0.4) * np.exp(-np.arange(int(0.35 * SR)) / SR * 6), 40.6, 0.25)
add(click(700, 0.1, 0.3), 46.4)
# Cena 6: passos, maleta no chão, campainha, ida, porta, vizinho
for x in (48.0, 48.5): add(step(0.32, 0.18), x)
add(impact(0.5), 48.95, 0.2)
bell(49.6)
x = 51.2
while x < 53.8: add(step(0.28, 0.18), x); x += 0.55
add(creak(1.6), 53.6, 0.2)
for x in (54.4, 54.95, 55.5): add(step(0.3, 0.18), x)
add(click(1100, 0.06, 0.3), 57.0); add(riser(3.2), 57.6, 0.3)
add(click(1800, 0.04, 0.15), 60.4)

# ---------------- Master: normaliza, limita, fades
mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) + 1e-9
mix = np.tanh(mix * 1.6) / np.tanh(1.6) * 0.9
fi = int(0.02 * SR); mix[:fi] *= np.linspace(0, 1, fi)[:, None]; mix[-fi:] *= np.linspace(1, 0, fi)[:, None]
pcm = (mix * 32767).astype('<i2')
with wave.open('trilha.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('trilha.wav ok')
