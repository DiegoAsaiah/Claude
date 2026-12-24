# Mixagem — O Botão Proibido (rascunho de revisão)

Faixa: `som/faixa.wav` (32,000 s, 48 kHz, estéreo, 24 bit). Script: `python3 shorts/botao/som/fonte/mix.py` (da raiz).
Rascunho com imagem: `estudio/rascunho-som.mp4` (540x960, vídeo copiado + AAC 192k). NÃO é o export final.
Medido: **-17,3 LUFS** integrado, pico real **-2,0 dBTP**, LRA 7,9 LU.
Vozes: **gravação do dono com disfarce C** (crus em `voz/cru/`): highpass 80, rubberband pitch 1,26 formant preservado, EQ +3 dB em 3 kHz, loudnorm -18; silêncio aparado nas pontas. Final: loudnorm I=-17 + limitador -2 dB.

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
| 22,70 | coro "Aperta!": 6 camadas da voz C, atraso 8–25 ms, tom ±1 semitom (rubberband), pan ±0,85, -13 dB cada + camada seca no centro a -2 dB (o "t" claro) | ver ao lado |
| 25,45 | flash3 | -3 dB |
| 27,45 | "Ufa!" 0,51 s (alívio 27,4), com +4 dB em 6 kHz para o "f" | 0 dB |
| 29,4 | ding da placa (troca 29,4) | -6 dB |

- Efeitos baixam 5 dB sob as falas. Vozes: cortados os 10 ms iniciais + fade de 10 ms nas pontas.
- Loop: música e zumbido são loops inteiros; micro-fade de 4 ms em 0 e 32 s, sem estalo na emenda.

## Transcrição (Gemini gemini-3.5-flash-lite) — voz do dono, disfarce C
| Fala | Trecho da faixa | Arquivo puro |
|---|---|---|
| Mais um. | "mais um" | "mais um" |
| Uau! | "Uau" | "Uau" |
| ...Oi? | "Oi." | "Oi." |
| Aperta! (coro) | "Aperta." / "aperte" | "Aperta" |
| Ufa. | "Opa!" | "Opa" / "ufa" (o cru já sai "uva") |

Pendente: "Ufa" é ambíguo no próprio take; regravar com o "f" mais soprado se quiser.

## Sincronia labial (cena.html)
Tabela `LIP` no cena.html: envoltória RMS (janela 30 ms, 30 valores/s, normalizada pelo máximo, liberação suave) de cada voz/*.mp3,
gerada com numpy. `mOpen = max(expressão, envoltória × 0,6)` no Tito nas falas 7,55 / 9,75 / 17,45 / 27,45; cópias abrem juntas no "Aperta!" (22,7).
Para regerar após trocar uma voz: recalcular a envoltória e substituir a linha `const LIP` (cortar os 10 ms iniciais, como no mix.py).
Ajuste de expressão: boca de medo (aberta 0,2) agora só começa em 18,1, depois do "Oi"; "Uau" sem boca aberta fixa (a envoltória comanda).
