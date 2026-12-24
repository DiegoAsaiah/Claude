# Sons — O Botão Proibido (etapa de opções; faixa final ainda NÃO montada)

Tudo normalizado em -17 LUFS (pico -1,5 dBTP), silêncio inicial cortado (menos música e zumbido, que são loops).
Origem: clique1/2 = ElevenLabs (sound effects v3). O resto foi sintetizado em `fonte/sintese.py` (numpy),
porque os créditos do ElevenLabs acabaram no meio da geração (restavam 3 créditos).
Para regerar: `python3 fonte/sintese.py <pasta_wav>` e depois converter com ffmpeg (loudnorm I=-17).

## Opções para o cliente (opcoes/)
| Arquivo | Duração | Descrição | Entra em (s) |
|---|---|---|---|
| clique1.mp3 | 0,44 | ElevenLabs: clack plástico de botão grande, seco | 3,3 · 8,3 · 16,6 · 24,8 |
| clique2.mp3 | 0,50 | ElevenLabs: variação do mesmo clack, um pouco mais encorpado | 3,3 · 8,3 · 16,6 · 24,8 |
| clique3.mp3 | 0,34 | Sintetizado: clique duplo (desce/sobe), mais "brinquedo" | 3,3 · 8,3 · 16,6 · 24,8 |
| musica1.mp3 | 32,0 | Pizzicato bobo + baixo saltitante, C-F-G-C, 120 BPM | 0,0 (loop inteiro) |
| musica2.mp3 | 32,0 | Xilofone curioso "na ponta dos pés" + baixo + tic de relógio | 0,0 (loop inteiro) |
| musica3.mp3 | 32,0 | Chiptune leve: arpejo quadrado, baixo triangular, chimbal | 0,0 (loop inteiro) |
| flash1.mp3 | 1,04 | Whoosh subindo com brilhos + pop no fim | 25,5 |
| flash2.mp3 | 1,02 | Whoosh mais curto e agudo + estalo + brilho | 25,5 |
| flash3.mp3 | 1,15 | Glissando de sininhos + whoosh grave + pop/estalo | 25,5 |

Músicas: 16 compassos exatos a 120 BPM; a cauda das notas foi dobrada para o início, então o loop emenda sem corte.
O mp3 tem ~26 ms de enchimento no fim: na montagem usar `atrim=0:32`.
Sugestão para não brigar com a lógica do mundo: abaixar/cortar a música no "Silêncio" de 25,5–29,0.

## Efeitos do mundo (efeitos/) — 1 opção, não vai ao cliente
| Arquivo | Duração | Descrição | Entra em (s) |
|---|---|---|---|
| zumbido_lampada_loop.mp3 | 8,0 | Zumbido 60/120 Hz da lâmpada, loop (4 ciclos inteiros) | 0,0–1,2 e 29,0–32,0 (baixo no resto; some no flash) |
| quack_pato.mp3 | 0,39 | Squeak/quack de pato de borracha | ~4,2 (bate na cabeça) e ao tocar o chão |
| plof_pato_cabeca.mp3 | 0,34 | Bonk/plof de borracha na cabeça | ~4,15 |
| whoosh_gravidade.mp3 | 1,57 | Whoosh grave que sobe (gravidade invertendo) | 9,0 |
| tum_queda_poeira.mp3 | 0,94 | Tum grave do sentar + chiado de poeira | 14,0 |
| passinho_piso.mp3 | 0,44 | Dois passinhos no piso | 16,0 (passo de volta ao botão) |
| pop_copias.mp3 | 0,73 | 10 pops em cascata rápida (cópias surgindo) | 16,75 |
| ding_placa.mp3 | 1,23 | Ding brilhante + faíscas (placa troca) | 29,0 |
