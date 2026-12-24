#!/usr/bin/env python3
"""Mixagem da faixa do Short 'O Botão Proibido' (32,0 s, 48 kHz, estéreo).
Uso: python3 shorts/botao/som/fonte/mix.py   (rodar da raiz do repositório)
Gera shorts/botao/som/faixa.wav. Tempos conferidos em shorts/botao/cena.html."""
import subprocess, numpy as np, os
SR, DUR = 48000, 32.0
N = int(SR * DUR)
B = 'shorts/botao/'
def load(path, atrim=None, pitch=1.0):
    af = []
    if atrim: af.append(f'atrim=0:{atrim}')
    if pitch != 1.0: af += [f'asetrate={int(SR*pitch)}', f'aresample={SR}']
    cmd = ['ffmpeg', '-v', 'error', '-i', B + path] + (['-af', ','.join(af)] if af else []) + \
          ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
db = lambda d: 10 ** (d / 20)
def fade_in(x, ms=10):  # o TTS lite deixa clique nos primeiros 10 ms
    n = int(SR * ms / 1000); x = x[n:].copy(); f = int(SR * .01); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-f:] *= np.linspace(1, 0, f)[:, None]; return x
def env(points):  # envoltória linear em dB, pontos (t, dB)
    t = np.arange(N) / SR; ts, ds = zip(*points); return db(np.interp(t, ts, ds))[:, None]

fx = np.zeros((N, 2)); voz = np.zeros((N, 2))
def put(buf, x, t, g=0.0, pan=0.0):
    i = int(t * SR); x = x[:N - i] * db(g)
    x = x * np.array([min(1, 1 - pan), min(1, 1 + pan)])
    buf[i:i + len(x)] += x

# ---- vozes (início da fala, dB) ----
FALAS = [('mais1', 7.55, 0), ('uau', 9.75, 0), ('oi', 17.45, 0), ('ufa', 27.45, 0)]
for nome, t, g in FALAS: put(voz, fade_in(load(f'voz/{nome}.mp3')), t, g)
# coro "Aperta!" das 10 cópias: camadas com atraso 0–60 ms, pitch ±3%, pan espalhado
coro = [(0.000, 1.00, 0.0), (0.018, 1.03, -.6), (0.031, .97, .6), (0.045, 1.05, -.35), (0.060, .95, .35), (0.025, 1.015, -.85), (0.052, .985, .85)]
for d, p, pan in coro: put(voz, fade_in(load('voz/aperta.mp3', pitch=p)), 22.7 + d, -7.5, pan)

# ---- efeitos ----
EFE = [('som/opcoes/clique3.mp3', t, -4) for t in (3.27, 8.27, 16.57, 24.77)] + [
    ('som/efeitos/plof_pato_cabeca.mp3', 4.28, -5), ('som/efeitos/quack_pato.mp3', 4.32, -8), ('som/efeitos/quack_pato.mp3', 4.88, -13),
    ('som/efeitos/whoosh_gravidade.mp3', 9.0, -6), ('som/efeitos/tum_queda_poeira.mp3', 13.98, -4), ('som/efeitos/quack_pato.mp3', 14.4, -14),
    ('som/efeitos/passinho_piso.mp3', 16.0, -9), ('som/efeitos/pop_copias.mp3', 16.72, -6),
    ('som/opcoes/flash3.mp3', 25.45, -3), ('som/efeitos/ding_placa.mp3', 29.4, -6)]
for f, t, g in EFE: put(fx, load(f), t, g)
# zumbido da lâmpada (loop 8 s), baixinho; some no flash
z = np.tile(load('som/efeitos/zumbido_lampada_loop.mp3', atrim=8), (4, 1))[:N]
z *= env([(0, -20), (1.2, -20), (2.0, -30), (25.4, -30), (25.6, -80), (27.4, -80), (28.5, -30), (29.0, -30), (29.6, -20), (32, -20)])
# música: atrim 32, baixa; ducking sob falas; silêncio após o flash e volta suave
m = load('som/opcoes/musica1.mp3', atrim=32)[:N]
mp = [(0, -14)]
for nome, t, _ in FALAS + [('aperta', 22.7, 0)]:
    dur = {'mais1': .68, 'uau': 1.12, 'oi': .52, 'ufa': 1.08, 'aperta': 1.18}[nome]
    mp += [(t - .12, -14), (t - .02, -21), (t + dur, -21), (t + dur + .25, -14)]
mp = [p for p in mp if not (25.3 < p[0] < 28.6)] + [(25.3, -14), (25.6, -60), (27.4, -60)]
mp += [(28.4, -21), (28.6, -21), (29.6, -14), (32, -14)]
m *= env(sorted(mp))
fx_duck = env(sorted([(0, 0), (32, 0)] + sum([[(t - .05, 0), (t + .02, -5), (t + d, -5), (t + d + .15, 0)] for t, d in
          [(7.55, .68), (9.75, 1.12), (17.45, .52), (22.7, 1.18), (27.45, 1.08)]], [])))
mix = m + z + fx * fx_duck + voz
# loop: o fim emenda no começo sem estalo (micro-fade de 4 ms nas pontas)
f = int(SR * .004); mix[:f] *= np.linspace(0, 1, f)[:, None]; mix[-f:] *= np.linspace(1, 0, f)[:, None]
tmp = '/tmp/_faixa_bruta.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', tmp], input=mix.astype(np.float32).tobytes(), check=True)
# loudness -17 LUFS + limitador (pico -1,5 dBTP), mantendo exatamente 32,0 s
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'loudnorm=I=-17:TP=-1.5:LRA=11,alimiter=limit={db(-2):.4f}:level=false,aresample={SR},atrim=0:32,apad=whole_len={N}',
                '-ar', str(SR), '-c:a', 'pcm_s24le', B + 'som/faixa.wav'], check=True)
print('ok', B + 'som/faixa.wav')
