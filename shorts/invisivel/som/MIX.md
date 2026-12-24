# Mixagem — E se você acordasse invisível? (rascunho de revisão)
Faixa: `som/mix.wav` (37,500 s, 48 kHz, estéreo, 24 bit). Script: `python3 shorts/invisivel/som/fonte/mix.py` (da raiz) gera o pré-mix; depois `volume=8.3dB,alimiter=limit=0.79(-2 dB):attack=3:release=60,atrim=0:37.5`.
Rascunho com imagem: `rascunho/rascunho-com-som.mp4` (540x960, vídeo copiado + AAC 192k). NÃO é o export final.
Medido (ebur128): **-16,4 LUFS** integrado, pico real **-2,2 dBTP**, Master: apad=pad_dur=0.05,volume=8.5dB,alimiter=limit=0.72:attack=3:release=60:level=0,atrim=start_sample=144:end_sample=1800144 (compensa os 144 amostras de atraso do limiter; antes o fim era cortado e a emenda estalava).
Escolhas do dono: despertador1 · musica3 · brilho3. Vozes: Gemini v2 (Tito=Achird, Neide=Sulafat), sem disfarce, sem rubberband.

| Segundo | Som | Ganho |
|---|---|---|
| 0–37,5 | musica3 (atrim 0:37.5, loop inteiro) | -14 dB; desce a -22 em 25,3→25,6 (virada), mudo 32,3→32,5 até 34,0, volta a -15 em 34,3 |
| 0–5 / 5–14,5 | passarinhos (quarto / banheiro) | -20 / -28 dB |
| 0,0–1,72 | "…acordasse invisível?" (Tito/Achird, lowpass 3 kHz) — continua o "E se você…" do fim | 0 |
| 0,0–1,8 | despertador1 (quadro 0), fade 40 ms no plim; -8 dB sob a fala | -6 dB |
| 0,1 · 0,8 · 1,8 | whoosh título · coberta · plim | -8 · -8 · -6 |
| 3,8 | chinelos | -9 |
| 5,0–12,0 | torneira (fecha com fade 80 ms) | -18 |
| 5,3 | escovando (para ~7,7) | -12 |
| 10,7 | "Cadê eu?!" (boca 10,65–11,35) | 0 |
| 10,9 | escova tlec | -4 |
| 13,4 | "Peraí…" (0,51 s, natural, sem esticar) | 0 |
| 14,5–36 | tique-taque | -22; -16 em 18–22,5; -14 em 32,5–34; -24 até 36 |
| 14,5 · 16,2 · 17,0 | ponta dos pés · tlim xícara · gole | -10 · -8 · -8 |
| 18,0 · 19,8 · 21,8 | jornal · óculos (tlim agudo) · tlim devolve | -9 · -18 · -10 |
| 23,0 · 24,5 · 25,5 | jornal puxado · jornal flutua · óculos tirados | -7 · -16 · -18 |
| 26,95 | "Bom dia, Tito." (boca 27,0–28,2) | 0 |
| 29,75 | "Achou que era só você?" (boca 29,75–31,1) | 0 |
| 30,7–32,53 | brilho3 (fade 400 ms no fim, não vaza no silêncio) | -5 |
| 34,0 · 35,7 · 35,75 | corrida chinelos · plof cama · coberta | -6 · -4 · -8 |
| 36,07–37,5 | "E se você…" (1,43 s, termina em 37,5) abafado (lowpass 1,8 kHz 2x, -3 dB), CORTE SECO em 37,5 (fade 3 ms) | 0 |

- Música e efeitos baixam 5 dB sob as falas (8 dB nos primeiros 2 s) (envoltória de 150 ms).
- Loop: última amostra 0,0000 / primeira -0,0002: sem estalo; "E se você…" (fim) → "…acordasse invisível?" (quadro 0).
