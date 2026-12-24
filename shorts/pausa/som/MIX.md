# Mixagem — E se você PAUSASSE o tempo?
Faixa: `som/mix.wav` (64,200 s exatos = 3.081.600 amostras, 48 kHz, estéreo, pcm_s24le).
Gerar (da raiz): `python3 shorts/pausa/som/fonte/sintese.py` (efeitos + música em `som/efeitos/`) e `python3 shorts/pausa/som/fonte/mix.py`.
Master: ganho automático até ~-16 LUFS, `alimiter limit=0.72`, atrim start_sample=144 (compensa atraso do limitador).
Medido: **-15,8 LUFS**, pico real **-2,8 dBTP**, últimos 200 ms -66,8 dB, salto na emenda 64,2→0 = 0,0005 (sem estalo). Ouvir `som/emenda-loop.mp3` (3 s fim + 3 s começo).
Vozes: as prontas de `som/voz/` sem efeito, nos tempos travados do PLANO. Música/efeitos -5 dB sob fala.

| Segundo | Som | Ganho |
|---|---|---|
| 0–8,2 | música travessa (pizz+clarinete, 112 BPM) — corta SECO no ⏸ | -15 |
| 0–8,2 | despertador (sineta), corte seco no clique | -9 |
| 8,2 | clique ⏸ + congela (tape-stop, pitch descendo) | -4 / -6 |
| 8,2–44,5 | drone grave 55 Hz que cresce (corta seco no ▶) | -12 |
| 11,8 | chinelos na cozinha | -12 |
| 17,0 · 17,6 · 21,1 | tlim xícara · gole · careta | -12 · -9 · -12 |
| 25,5 | toc duro x3 (gota) | -6 |
| 30,0 | tentativa de respirar sem ar | -9 |
| 31,0–44,5 | coração 70→140 bpm, cresce 14 dB | -4 |
| 44,5 | clique ▶ + rewind; música volta (-28→-15 em 0,7 s) | -4 / -7 |
| 44,6 · 44,7 · 45,9 | café caindo · passarinho pia e voa · tlim | -10 · -10 · -18 |
| 45,0 | ofegar | -8 |
| 58,0–59,6 | cobertor · plof cama · cobertor | -10 · -8 · -14 |
| 61,0 · 62,5 | controle no criado-mudo · mão pega controle | -16 · -10 |
| 62,5–64,0 | música some para a emenda | → -60 |
