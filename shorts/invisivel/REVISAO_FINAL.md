# Revisão final — rascunho-com-som.mp4 (540x960, 15 fps)

**Veredito: APROVADO COM 1 CORREÇÃO NA ANIMAÇÃO** (som e loop aprovados).

## Medições
- Vídeo 37,533 s; áudio era 37,500 s (último quadro mudo). Corrigido: remux com o mesmo mix.wav + apad → áudio 37,534 s.
- -16,1 LUFS integrado, pico -1,8 dBTP: ok para Shorts. Fala clara sobre a música (ducking de 5 dB).
- Único silêncio (<-45 dB): 32,5→34,0 — é o silêncio planejado da virada (Neide some). Ok.
- Loop 37,5→0: corte seco do "E se você…" abafado + despertador e título no quadro 0; sem estalo. Ok.

## Falas (transcrição gemini-3.5-flash-lite, 1 pedido) × quadros renderizados
| Fala | Áudio | Boca na cena | Situação |
|---|---|---|---|
| "Cadê eu?!" | ~10,5–11,3 | aberta 10,65–11,35 | ok |
| "Peraí…" | 13,3–14,05 | **fechada** (só sorriso a partir de 13,55) | **REPROVA**: rosto em close e a boca não mexe |
| "Bom dia, Tito." | 27,4 | Neide fala 27,0–28,2 | ok |
| "Achou que era só você?" | 29,8 | Neide fala 29,75–31,1 | ok |
| "E se você…" | 36,65 | debaixo da coberta (abafado) | ok |
(A transcrição lite errou palavras — "Bateu", "Espera aí" — mas tempos e número de falas batem com o roteiro.)

## Sons do mundo
Despertador, coberta, chinelos, torneira, escova, xícara, gole, jornal, óculos, tique-taque, brilho, corrida, plof: todos no MIX.md nos segundos da ação. Nada faltando.

## Correção pendente (animação, cena.html linha ~427)
Adicionar `fala(t, 13.35, 14.05, ~1.2)` ao `P.mOpen` do Tito ("Peraí…"), mantendo o sorriso de 13,55 por cima. Depois re-renderizar o rascunho e remontar com som.
