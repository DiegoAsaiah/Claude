# PLANO DE SOM · PARTE 3 · resto do Capítulo 1 (global 109.0 – ~193.1 s)

Base: `roteiro.md` linhas 64–77, `audio/tempos-parte3.json` (vozes) e `PLANO_PARTE3.md` (animação, ainda com tempos estimados).
Regras: igual às partes 1 e 2. Nenhum SFX cobre fala (ducking de -5 dB e limitador na soma L+R a -12.5 sob fala). Vozes de fundo sem palavras. **Nada que soe como chuva**: o dia está seco nas duas locações.
Todo som novo vai para a página com 1 opção e precisa da aprovação do Asaiah.

## Lógica do mundo
- **Cozinha, mesmo dia, manhã (109–159).** Continua a cama aprovada da parte 2: amb-cozinha, rua bem baixa pela janela, relógio. Os testes acontecem ali mesmo, então a cama não muda até o corte para a faculdade.
- **Liquidificador:** é um objeto pesado, com motor e copo de vidro. Quando ele levanta, a base chacoalha, o copo vibra na base e as lâminas soltas tilintam. Não é para ligar o motor: ninguém apertou o botão. O que soa é o aparelho sendo arrancado da bancada, e o brilho azul fica mais grave porque é mais pesado que a colher.
- **Geladeira:** é o objeto mais pesado até aqui. O som conta a história do esforço:
  1. a carcaça treme
  2. garrafas e potes batem lá dentro
  3. os ímãs vibram
  4. ela sobe 2 cm e o compressor ronca
  5. ela cai de volta com um baque surdo no piso
  O zumbido de poder vai ao limite e "engasga", soando grave e tremido. O zumbido de esforço sai da mesma família do brilho azul (campo-zumbido) para manter a identidade do poder.
- **Téo cai sentado:** corpo no piso frio, com o tênis arrastando. Logo depois vem a respiração dele (está na voz, não é SFX).
- **Seis pães:** são 6 mordidas de pão francês, crocantes, com mastigar curto. A 6ª é a mais cansada. Precisam ser mordidas separadas e não uma cama contínua, para não virar chuva (é a lição da parte 2).
- **"Dá pra fritar ovo":** pensei num chiado de frigideira como piada, mas **descartei**. Chiado é ruído largo e constante, ou seja, soa como chuva. Fica sem som.
- **REGRA 2:** usa o MESMO som da placa REGRA 1, que é a marca do vídeo. Por enquanto é a op3, e o stem troca junto quando o Asaiah escolher.
- **Explicação (g14–g15, 134–159):** fica só a cama da cozinha, mais baixa (-3 dB), para a fala didática respirar. Pode ter um brilho curto se a animação mostrar algo flutuando.
- **Corte para a faculdade (159.1–160.2):** é um whoosh de transição (whip-pan aprovado), e a cama troca da cozinha para o corredor.
- **Corredor da faculdade, de dia:**
  1. vozes de alunos ao fundo, sem palavras inteligíveis
  2. passos de vários tipos
  3. um armário metálico batendo longe
  4. a reverberação de piso e paredes duras
  Não tem chuva, janela molhada nem guarda-chuva.
- **Lara passa:** tem os passos dela, mais leves que os do Caio (derivados do passos-tenis aprovado), e uma música bem fininha vazando do fone no pescoço. Quando o Téo trava, o corredor abaixa (-6 dB) e entra o coração aprovado da parte 1, bem baixo.
- **Caderno:** primeiro o caderno bate no chão (capa dura e folhas). Depois ele sobe com o brilho azul curto e um farfalhar de folhas, e para na mão dela com um toque leve de papel.
- **Pausa cômica depois de "Dentro do prédio" (181.4–182.6):** o corredor cai quase a zero, como se o mundo parasse para julgar. Sobra só um armário batendo lá longe e o gole seco do Téo (engolir, aprovado na parte 2). O corredor volta com o g18.

## Mapa de buracos entre falas (global)
| buraco | duração | o que entra |
|---|---|---|
| 109.0–109.72 | 0.72 | a cama da cozinha continua da parte 2 |
| 110.90–111.23 | 0.33 | — |
| 112.80–113.06 | 0.26 | liquidificador começa a sacudir (por baixo) |
| 114.02–114.83 | 0.81 | **liquidificador sobe, chacoalha e volta** |
| 117.46–118.80 | 1.34 | **geladeira treme, sobe 2 cm e cai; Téo cai sentado** |
| 124.75–125.95 | 1.20 | 6ª mordida, mastigar cansado |
| 131.49–134.29 | 2.80 | **placa REGRA 2** (mesmo som da REGRA 1) |
| 147.46–148.80 | 1.34 | — |
| 158.74–160.47 | 1.73 | **corte para o corredor** (whoosh; cozinha sai, corredor entra) |
| 168.74–171.48 | 2.74 | **caderno cai (~169.4) e sobe até a mão dela (~169.8–171.0)** |
| 172.27–173.27 | 1.00 | — |
| 174.44–175.47 | 1.03 | — |
| 180.88–182.88 | 2.00 | **pausa cômica**: corredor some, armário longe, gole seco |
| 192.19–193.1 | 0.9 | corredor volta, fim do capítulo |

## Camadas e eventos
R = aprovado (reuso), N = novo da biblioteca ElevenLabs (1 opção, vai para aprovação), D = derivado de som aprovado (só processamento, sem custo)

### Ambiente
| id | tipo | tempo | nível (RMS) | nota |
|---|---|---|---|---|
| amb-cozinha | R | 109.0–159.6 | -36 (-39 em 134–159) | mesma cama da parte 2 |
| rua-manha | R | 109.0–159.6 | -46 | carros distintos e longe, pela janela |
| relogio-tictac | R | 109.0–159.6 | -34 | embaixo |
| amb-corredor | **N** | 159.8–193.1 (loop) | -34 | vozes de alunos sem palavras, passos variados, armário longe, sala com reverberação. Abaixa -6 dB em 163.5–168.7 (Téo trava) e cai para -60 em 181.0–182.6 (pausa cômica) |

### Ação
| # | id | tipo | tempo global (estimado; ajusto à animação) | nível pico | nota |
|---|---|---|---|---|---|
| B1 | liquidificador | **N** | 112.9–114.8 | -18 (-26 sob fala) | base chacoalhando, copo de vidro vibrando, lâmina tilintando, sem motor |
| B2 | brilho-pesado | D (campo-zumbido_op1 1×, mais grave) | 112.9–114.8 | -34 | brilho mais grave que o da colher |
| B3 | geladeira-treme | **N** | 115.5–118.4 | -14 no auge (117.5–118.0) | carcaça tremendo, garrafas e potes batendo dentro, ímãs, e um baque surdo no fim |
| B4 | esforco-zumbido | D (campo-zumbido_op1 0.5×, tremido a 9 Hz, subindo) | 115.5–118.0 | -28 → -20 | o poder "engasga" e corta seco quando a geladeira cai |
| B5 | teo-cai-sentado | **N** | ~118.2 | -16 | corpo no piso frio, tênis arrastando |
| B6 | mordida-pao | **N** (1 mordida + mastigar) ×6 com variação | 121.0 / 121.6 / 122.2 / 122.9 / 123.6 / 125.0 | -22 sob fala, -18 a última | mordidas separadas, crocantes. A 6ª fica no buraco |
| B7 | placa-regra | R (op3 provisória; segue a escolha do Asaiah) | 132.2 | -11.5 | mesmo som da REGRA 1 |
| B8 | whip-pan | R | 159.4 | -16 | corte para a faculdade |
| B9 | passos-lara | D (passos-tenis, mais agudo e leve) | 161.0–165.0 | -28 sob fala | ela passa da esquerda para a direita (pan) |
| B10 | fone-vazando | **N** | 161.0–165.0 | -36 | música fininha e metálica saindo do fone no pescoço, sem voz cantada. Faz pan junto com ela |
| B11 | coracao | R (parte 1) | 165.6–168.7 | -30 | Téo trava ("nunca tive coragem") |
| B12 | caderno-cai | **N** | ~169.4 | -14 | capa dura e folhas no piso |
| B13 | caderno-sobe | **N** (folhas farfalhando) + D (brilho da colher 2×) | 169.8–171.0 | -24 / -34 | ele sobe até a mão dela, com um toque leve de papel ao parar |
| B14 | armario-longe | D (do amb-corredor: um impacto metálico recortado) | ~181.8 | -30 | o único som na pausa |
| B15 | engolir | R (parte 2) | ~182.2 | -20 | gole seco do Téo |

## Sons novos (biblioteca, 1 opção cada; todos para aprovação do Asaiah na página)
liquidificador (3 s), geladeira-treme (4 s), teo-cai-sentado (1.5 s), mordida-pao (2 s), amb-corredor (10 s, loop), fone-vazando (4 s, loop), caderno-cai (1.5 s), caderno-sobe (2 s): **8 gerações, ~28 s, ~280 créditos**. Ficam em `revisao/sfx/` e na `lista4.json`.
Derivados sem custo: brilho-pesado, esforco-zumbido, passos-lara, armario-longe.
Reuso: placa-regra (escolha da REGRA 1), whip-pan, coracao, engolir, amb-cozinha, rua-manha, relogio-tictac.

## Vozes (Gemini TTS)
- Téo = Puck, Caio = Fenrir.
- Lara saiu nas 2 vozes para o Asaiah escolher. A Kore é o padrão do tempo e a Aoede cabe nos mesmos inícios.
  - l01: Kore 1.44 s / Aoede 2.80 s
  - l02: Kore 6.09 s / Aoede 4.68 s
- Tempos em `tempos-parte3.json`. A parte vai até ~193.1 s, e não até 160 s, porque as falas são mais longas que a estimativa.

## Mix
Igual às partes 1 e 2:
- 48 kHz, ducking de -5 dB e limitador L+R a -12.5 sob fala
- foleys de buraco entram depois do ducking, com a cama abrindo -6 dB por baixo
- pico final de -3 dBTP
- loops com picos limitados (lição da mastigação da parte 2)
O stem vai ser `AUDIO_sfx_parte3.wav/.mp3`, começando em t=0 = global 109.0.

## Atualização: stem montado (AUDIO_sfx_parte3, t=0 = 109.0, 84.1 s)
- Tempos finais seguem a animação aprovada (eventos com tempo global no script `stem3.py`, no scratchpad do som).
- Entraram as adições da revisão: zumbido de poder que cresce com o peso (colher 2×, liquidificador 1.25×, geladeira 0.5× tremido e cortado seco no baque), clique da luz da geladeira, Téo ofegante, passo do Caio para trás.
- Caderno: não bate no chão. Escorrega, para seco no ar (168.76) e sobe até a mão (~170.6).
- Novos de 1 opção: vitamina-espirra, luz-geladeira, teo-cai-sentado, ofegante, barriga-ronca, fone-vazando. Mordidas do pão saíram da mastigação aprovada, em 6 mordidas separadas.
- Provisórias até o Asaiah escolher: liquidificador op3, geladeira-treme op3, geladeira-cai op3, caderno-sobe op3, amb-corredor op1, placa op3.
- Vapor da testa ficou sem som (chiado soaria como chuva).
