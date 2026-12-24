# Mixagem — E se você ouvisse o PENSAMENTO?
Faixa: `som/mix.wav` (61,800 s exatos = 2.966.400 amostras, 48 kHz, estéreo, pcm_s24le).
Gerar (da raiz): `python3 shorts/pensamento/som/fonte/sintese.py` (efeitos + música em `som/efeitos/`) e `python3 shorts/pensamento/som/fonte/mix.py`.
Master: ganho até ~-16 LUFS, `alimiter limit=0.72`, atrim start_sample=144 (atraso do limitador).
Medido: **-15,9 LUFS**, pico **-2,4 dBFS** (sem clip), salto na emenda 61,8→0 = 0,000006 (sem estalo). Ouvir `som/emenda-loop.mp3` (3 s fim + 3 s começo).

## Vozes
Conferidas por transcrição (gemini-3.5-flash-lite): as 23 batem com o texto, inclusive n02p, g01 e n03 (curtas, mas inteiras). Nenhuma refeita.
- Fala em voz alta: seca.
- Pensamento (*p, g*): banda 220–4800 Hz + médio +3 dB ("dentro da cabeça") + eco 45/90/160 ms leve. "Plim" mágico 0,18 s antes de cada balão (-14).
- Gato (g01, g02): rubberband pitch 0,80 (mais grave/gordo) + rouco (saturação tanh + tremor 28 Hz) + efeito de pensamento.

| Segundo | Som | Ganho |
|---|---|---|
| 0–61,8 | música alegre/curiosa (pizz + celesta + baixo, 120 BPM, Fá) — sob fala -5 dB | -17 |
| 0,0 | papel de presente rasgando | -8 |
| 21,35 · 21,5 | miado · baque no sofá | -9 · -8 |
| 27,3 · 27,85 | telefone trim-trim · atende (gancho) | -14 · -12 |
| 46,8 | pousa telefone; música para; subida | -12 / -16 |
| 47,38 | impacto grave da reviravolta | -5 |
| 53,3–54,3 | música volta | -70→-17 |
| 53,6 · 54,5 · 55,4 · 56,4 | vuush (suéter vestido) | -9 |
| 56,2 | gato "ri" (bufadas) | -13 |
| 60,55–61,8 | papel começa a rasgar de novo → emenda no rasgo do 0 s; música cai p/ -30 | -10 |
