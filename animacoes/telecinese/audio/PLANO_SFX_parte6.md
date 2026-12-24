# PLANO DE SOM · PARTE 6 · Capítulo 4 "O PREÇO" (global 477.52 → 633.02)

Base: `PLANO_PARTE6.md`, `audio/tempos-parte6.json`, eventos de `fonte-cena07`. Faixa: `bin/stem6.py` → `AUDIO_sfx_parte6.mp3` (escolhas no dict `ESC` no topo; rebuild: `python3 bin/stem6.py vidro-racha=op2`).
Sem créditos ElevenLabs e sem rede: **todo som novo é sintetizado (numpy, `bin/sfx6.py`) = PROVISÓRIO**, exceto porta-sozinha op1 (porta-abre_op1 da biblioteca, desacelerada). Arquivos `revisao/sfx/<id>_opN.mp3`, brutos `audio/sfx-parte6-bruto/`.

## Sons com 3 opções (Asaiah escolhe)
| id | momento | t global |
|---|---|---|
| porta-sozinha | Porta do Vargas abre sozinha (b11, gira 540.1–542.5) | 540.07 |
| vidro-racha | Vidro da janela racha, 5 estalos a cada 0,7 s (b15) | 563.42 |
| porta-trancada | Soldado tranca por fora (b21) | 599.47 |

## Sons com 1 opção
bip-monitor (loop 480–521), barra-sobe (489.5), alerta-42 (500.5–504.8), engolir (506.0), passos de meia (521.3), zumbido (b11, b14–b16, b22), toque 2x (576.5/577.9), chamada-encerrada (596.9), passos do soldado (598.0/601.4), macaneta-treme (604.1–615.9), relógio (617.9–), tique+pulso do gancho (629.0, 630.0, 631.0, 632.0), corte em 632.9.
Voz estimada: ducking usa o bloco inicio→fim do JSON; refazer quando as vozes reais chegarem.
