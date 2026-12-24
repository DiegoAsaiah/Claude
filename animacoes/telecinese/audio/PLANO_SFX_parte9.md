# SFX da parte 9 (final) — global 826,31 → 873,81 (47,5 s; tela final 853,81 → 873,81)

Faixa: `audio/AUDIO_sfx_parte9.mp3/.wav` gerada por `audio/bin/stem9.py` (opções e sons menores: `audio/bin/sfx9.py`).
Sem ElevenLabs/sites: biblioteca `revisao/sfx/` + síntese numpy. **PROVISÓRIO** = núcleo sintético.
Trocar escolha: `python3 audio/bin/stem9.py lapis-gira=op2 cartao-entra=op3 amb-osaka=op1` (ou editar `ESC`). Hoje todas em op1 (provisório até o Asaiah escolher).

## Escolhas do Asaiah (3 opções cada; `revisao/sfx/<id>_opN.mp3`, cópia em `audio/sfx-parte9-bruto/`)
| id | momento-chave (global) | op1 | op2 | op3 |
|---|---|---|---|---|
| lapis-gira | 834,31 (volta inteira; para com toque em 835,91). Reusado: freada 838,71–839,51 e tela final (para em 857,31) | Lápis rolando na madeira (biblioteca caderno-lapis) | Objeto rolando mais leve (biblioteca calota-rola, aguda) | Tec-tec das 6 faces acelerando e freando — PROVISÓRIO |
| cartao-entra | 844,41 ("E SE FOSSE VOCÊ?" no preto) | Batida grave curta (biblioteca pulso-grave) | Whoosh grave + impacto abafado (biblioteca memoria-whoosh + campo-impacto) | Tom grave baixinho sob todo o preto até 853,81 + toque — PROVISÓRIO |
| amb-osaka | 826,91 (vídeo; abafado no celular) e 853,81 (fundo da tela final, bem baixo) | Vento leve na cortina (biblioteca amb-vento + cortina) | Cidade longe + trem passando longe (biblioteca amb-cidade/amb-lab; trem sintético) | Cigarras de verão lá fora — PROVISÓRIO |

## Demais cues (1 opção)
| t página | global | som | origem |
|---|---|---|---|
| 0,0 | 826,31 | video-carrega (clique + toque de início) | sintético, PROVISÓRIO |
| 1,0–18,1 | 827,31 | amb-cozinha nos planos do Téo (mesmo da parte 2) | biblioteca |
| 7,4 | 833,71 | lapis-treme (tec-tec) | sintético, PROVISÓRIO |
| 10,4 | 836,71 | colher-treme na tigela (rima com a parte 2) | biblioteca colher-cai-tigela recortada |
| 10,4 | 836,71 | zumbido-leve do poder | biblioteca campo-zumbido op1, grave |
| 12,4–13,2 | 838,71 | lápis freia e para (cauda da opção lapis-gira) | opção |
| 17,2 | 843,51 | celular-mesa | sintético, PROVISÓRIO |
| 17,6–18,1 | 843,91 | ambientes saem com o fade para preto | — |
| 23,4 · 25,3 | 849,71 · 851,61 | cartao-pop | sintético, PROVISÓRIO |
| 27,5–47,5 | 853,81 | tela final: só amb-osaka (RMS −48) + lápis gira e para em ~31 (857,31). **Sem música** (roteiro) | opções |

## Mix
Ducking −5 dB pela voz (g55/g56/g57) + limitador L+R em −12,5 dB em toda a janela de cada fala; pico total ≤ −12 dB.
Medido (op1): pior pico L+R sob fala −12,5 dB (835,34); pico total −12,0 dB (844,41, cartão no preto); tela final pico −19,5 dB, RMS −44 dB.
Com cartao-entra op3 o tom grave entra a −18 dB de pico (fica por baixo da fala).
