# Mixagem — O Botão Proibido (rascunho de revisão)

Faixa: `som/faixa.wav` (32,000 s, 48 kHz, estéreo, 24 bit). Script: `python3 shorts/botao/som/fonte/mix.py` (da raiz).
Rascunho com imagem: `estudio/rascunho-som.mp4` (540x960, vídeo copiado + AAC 192k). NÃO é o export final.
Medido: **-17,4 LUFS** integrado, pico real **-2,0 dBTP**, LRA 8,4 LU. Final: loudnorm I=-17 + limitador -2 dB.

| Segundo | Som | Ganho (antes da normalização) |
|---|---|---|
| 0–32 | musica1 (atrim 0:32) | -14 dB; -21 dB sob cada fala; some 25,3→25,6, silêncio até 27,4, volta -21 → -14 até 29,6 |
| 0–32 | zumbido da lâmpada (loop) | -20 dB em 0–1,2 e 29,6–32; -30 dB no resto; mudo 25,6–27,4 |
| 3,27 · 8,27 · 16,57 · 24,77 | clique3 (aperto em 3,3/8,3/16,6/24,8) | -4 dB |
| 4,28 / 4,32 / 4,88 | plof na cabeça / quack / quack no chão | -5 / -8 / -13 dB |
| 7,55 | "Mais um." | 0 dB |
| 9,0 | whoosh da gravidade | -6 dB |
| 9,75 | "Uau!" (boca 9,8) | 0 dB |
| 13,98 | tum + poeira (senta 14,0) | -4 dB |
| 14,4 | quack (pato quica no chão) | -14 dB |
| 16,0 | passinho | -9 dB |
| 16,72 | pop das cópias (16,75) | -6 dB |
| 17,45 | "...Oi?" (atrasado 0,1 s para sair da cauda do pop) | 0 dB |
| 22,70 | coro "Aperta!" (bocas das cópias com sincronia, leve defasagem 0–45 ms): 7 camadas, atraso 0–60 ms, pitch ±5 %, pan ±0,85 | -7,5 dB cada |
| 25,45 | flash3 | -3 dB |
| 27,45 | "Ufa!" take novo, 1,09 s (alívio 27,4) | 0 dB |
| 29,4 | ding da placa (troca 29,4) | -6 dB |

- Efeitos baixam 5 dB sob as falas. Vozes: cortados os 10 ms iniciais + fade de 10 ms nas pontas.
- Loop: música e zumbido são loops inteiros; micro-fade de 4 ms em 0 e 32 s, sem estalo na emenda.

## Transcrição (Gemini gemini-3.5-flash-lite)
| Fala | Trecho da faixa | Arquivo puro |
|---|---|---|
| Mais um. | "Mesmo?" | "mesmo" |
| Uau! | "Uau." | — |
| ...Oi? | "Poe." | "Oi." |
| Aperta! (coro) | "aperda" | "aperta" |
| Ufa. | "Puff." | "Puff" |

Problemas: os takes `mais1` e `ufa` já soam como "mesmo"/"puff" no arquivo original (regravar ou usar narração do cliente).
"Oi" fica embolado na cauda do pop das cópias na faixa.

## Sincronia labial (cena.html)
Tabela `LIP` no cena.html: envoltória RMS (janela 30 ms, 30 valores/s, normalizada pelo máximo, liberação suave) de cada voz/*.mp3,
gerada com numpy. `mOpen = max(expressão, envoltória × 0,6)` no Tito nas falas 7,55 / 9,75 / 17,45 / 27,45; cópias abrem juntas no "Aperta!" (22,7).
Para regerar após trocar uma voz: recalcular a envoltória e substituir a linha `const LIP` (cortar os 10 ms iniciais, como no mix.py).
Ajuste de expressão: boca de medo (aberta 0,2) agora só começa em 18,1, depois do "Oi"; "Uau" sem boca aberta fixa (a envoltória comanda).
