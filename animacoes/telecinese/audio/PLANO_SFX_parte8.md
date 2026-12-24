# PLANO DE SOM · PARTE 8 · Capítulo 6 "DEPOIS" (global 739.97 → 826.31, 86.34 s)

Base: `PLANO_PARTE8.md` (tabela de sons + decisões tomadas), `audio/tempos-parte8.json`, eventos de `fonte-cena09` (c09_e_anim.js: copo, batente, aperto; c09_f_cam.js: bpm do monitor, celular vibrando, toque no play).
Faixa: `bin/stem8.py` → `AUDIO_sfx_parte8.mp3/.wav` (escolhas no dict `ESC`; troca pela linha de comando: `python3 bin/stem8.py copo-sobe=op2 celular-mesinha=op3`).
Opções e sons menores: `bin/sfx8.py` → `revisao/sfx/<id>_opN.mp3` (cópias em `audio/sfx-parte8-bruto/`).
Sem ElevenLabs e sem sites de som: reaproveitado o que já existe; **onde a síntese numpy é o núcleo = PROVISÓRIO.**

## Sons com 3 opções (Asaiah escolhe) — por enquanto op1 está na faixa
| id | momento | t global (chave) | op1 | op2 | op3 |
|---|---|---|---|---|---|
| copo-sobe | b6: copo de plástico sobe ~25 cm tremendo, água balança, desce e pousa torto (769.59); treme de novo menor no b7 (774.09) | 766.39 (começa a subir) | Copo de plástico tremendo + água — PROVISÓRIO (sintético) | Objeto leve tremendo + água (caixa-sobe op1 aguda; água sintética) | Vibração fina + zumbido do poder (lata-raspa op1 + zumbido/água sintéticos) |
| celular-mesinha | b15: celular vibra 2 vezes na mesinha (822.44 e 823.11), nos pulsos da tela | 822.44 (1º pulso) | Vibrando na madeira (celular-madeira op3) | Vibrando mais grave (celular-madeira op1) | Zumbido curto + chacoalho — PROVISÓRIO (sintético) |
| amb-quarto-manha | b2→b10 e b15: manhã no quarto (loop 20 s) | 744.0 (luz da janela abre) | Ar-condicionado + passarinhos lá fora (amb-lab op3 + passarinhos-voam op1) | Cidade acordando pela janela (amb-lab op3 + amb-cidade + rua-manha) | Quarto quieto + passarinhos cantando — PROVISÓRIO (passarinhos sintéticos) |

## Sons com 1 opção (na faixa)
| t global | som | origem |
|---|---|---|
| 739.97 → 792.8, 822.1 → 826.0 | bip do monitor, continua o bip-hospital op2 da parte 7; segue o bpm do monitor da cena (72 → 104 no b6, 92 no b8–b9); some no corredor | pip 1 kHz (igual op2 da parte 7) — PROVISÓRIO |
| 739.97 → fim (só no quarto) | ar-condicionado | amb-lab op3 filtrado |
| 741.97 | respiração funda ao acordar | respira-acorda — PROVISÓRIO |
| 751.1, 758.4, 764.4 | jaqueta/tecido: Lara acorda, se endireita, mão sobre a mão | tecido-jaqueta — PROVISÓRIO |
| 779.61, 779.91 | Vargas bate 2x no batente | bate-batente — PROVISÓRIO |
| 782.36 | óculos dobrando | oculos-dobra — PROVISÓRIO |
| 789.8 → 792.6 | passos do Vargas indo embora | passos-equipamento |
| 792.5 | porta do quarto | porta-abre |
| 792.8 → 822.1 | corredor de dia | amb-corredor op2 |
| 811.35 / 811.9 / 813.0 | aperto de mão Téo–Caio, Caio levanta, pé firma | aperto-mao op1, tecido-jaqueta, passos-tenis |
| 824.31 | toque no play | toque-tela — PROVISÓRIO |
| 826.01 | corta seco no preto | — |

## Mixagem
Ducking pelas vozes reais (AUDIO_<id>.mp3, tempos-parte8.json) −5 dB + limitador L+R em −12,5 dB em toda a janela de cada fala.
Resultado (op1 em tudo): **pior pico L+R sob fala −13,2 dB (771.62); pico total −10,8 dB em 767.77 (copo).** Todas op2: −13,4 / −8,8 dB; todas op3: −13,2 / −9,4 dB.
Música não está nesta faixa (piano do b3, some no b8, volta no b10, cresce no b14, corta seco no gancho — ver PLANO_PARTE8.md).
