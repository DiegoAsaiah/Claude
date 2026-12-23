# PLANO DE SOM · PARTE 2 · Capítulo 1 "A COLHER" (global 52.0 – 109.0 s)

Base: `PLANO_PARTE2.md` (animação) + `audio/tempos-parte2.json` (vozes).
Regras: nenhuma SFX cobre fala (as falas ficam com ducking de -5 dB e limitador na soma L+R, como na parte 1); multidão sem palavras (não tem multidão aqui); tudo vem da biblioteca ElevenLabs SFX ou de sons já aprovados.

## Lógica do mundo (o que soa e por quê)
- **Cozinha de apartamento/casa, terça 7:12.** O que se ouve: geladeira zumbindo, relógio de parede, passarinhos e rua lá fora (é manhã de dia útil, com carro e ônibus passando). Base: `amb-cozinha` (aprovado, já tem geladeira + relógio + pássaros), mais uma camada de rua que entra quando a câmera passa pela janela.
- **Ele está atrasado e comendo cereal:** cereal crocante na boca, colher batendo na tigela. Quando a colher sobe, ele CONGELA: o mastigar para seco em 63.3 e esse "vazio" é a graça.
- **Colher que flutua:** tem que soar mágica, mas pequena. Usa o mesmo brilho/zumbido azul da parte 1 (`campo-zumbido_op1`, 2× agudo e bem baixo) para manter a identidade do poder.
- **Ventilador DESLIGADO:** a piada vive no silêncio. Em 71.2–72.9 o ambiente cai para só a geladeira e o tic-tac do relógio fica em evidência (-30). Grilo foi descartado: não existe grilo às 7 da manhã em dia útil. Nenhum som de hélice.
- **Celular:** ele liga para o Caio. Do fone sai o tom de chamada brasileiro (bip longo) baixinho, e depois o clique de atender. O Caio não fala no telefone (não cabe sem cobrir o Téo). Ele aparece logo depois pela porta, ou seja, já vinha a caminho.
- **Passagem de tempo:** o Caio chega uns 20 min depois (relógio em ~7:35). Não tem som que sugira chegada instantânea: o toque de chamada termina, o clique de atender fecha a ligação e a porta só abre depois do corte.
- **Caio entra com tudo:** porta bate no batente, passos de tênis rápidos e o bip de "começou a gravar" do celular dele. Enquanto ele circula a colher filmando (86–91), os tênis continuam baixinho.
- **Montagem "em uma hora" (7:35 → 8:35):** relógio acelerado (tic-tac rápido), lápis no caderno, colher sobe/desce (brilho curto).
- **Placa REGRA 1:** é marca do vídeo e volta em REGRA 2 e 3. Por isso é o som-chave novo e ganha 3 opções.
- **"Se eu fecho o olho…":** no instante em que o olho fecha (104.9) o brilho corta seco e a colher cai DENTRO da tigela (clanc em 105.15, respingo em 105.35). Depois vem silêncio até 107.5 e "…acabou." fica sozinho.

## Mapa de buracos entre falas (global)
| buraco | duração | o que entra |
|---|---|---|
| 52.0–52.89 | 0.89 | sai do preto do DIA 1, do silêncio: rua pela janela (carro + ônibus) e whip para a mesa. Sem stinger de flash branco |
| 55.61–56.13 | 0.52 | mastigar (já vinha), relógio |
| 57.98–58.41 | 0.43 | colher largada na tigela (clink) |
| 59.11–59.56 | 0.45 | tilintar da colher tremendo (58.6–59.6) |
| 60.40–61.28 | 0.88 | colher sai da tigela, gotas, brilho |
| 62.76–63.31 | 0.55 | mastigar PARA em 63.3 (corte seco) |
| 63.77–64.53 | 0.76 | colher subindo: brilho sobe de tom |
| 65.27–66.88 | 1.61 | colher gira, silêncio tenso, só o brilho |
| 68.49–69.01 | 0.52 | tapinhas (67.5/67.8 caem antes, por baixo da fala, bem baixos) e whip em 68.95 |
| 71.09–72.27 | 1.18 | **silêncio do ventilador**: só geladeira + tic-tac (-30) |
| 74.28–75.39 | 1.11 | ambiente volta; mão tateando a mesa, celular arrastando |
| 75.96–76.26 | 0.30 | — |
| 77.05–77.72 | 0.67 | 2º toque de chamada (77.1) |
| 80.43–81.06 | 0.63 | clique de atender (80.45) |
| 83.69–85.27 | 1.58 | **porta abre com tudo (84.25), passos, bip REC (84.6)** |
| 91.09–92.10 | 1.01 | fim da risada do Caio, entrada da montagem |
| 94.84–95.02 | 0.18 | — |
| 97.18–99.50 | 2.32 | **placa REGRA 1** (whoosh 97.3 + impacto ~97.55) |
| 100.07–100.57 | 0.50 | — |
| 102.73–103.57 | 0.84 | (mão passando em 101.2 e a colher afundando e voltando caem sob a fala, bem baixos) |
| 104.88–107.50 | 2.62 | **olho fecha (104.9): brilho corta, colher cai (clanc 105.15, respingo 105.35), silêncio até 107.5** |
| 107.95–109.0 | 1.05 | ambiente volta devagar, fim |

## Camadas e eventos
Abreviações: R = reaproveitado (aprovado), N = novo da biblioteca, D = derivado de som existente (só processamento).

### Ambiente
| id | tipo | tempo | nível (RMS) | nota |
|---|---|---|---|---|
| amb-cozinha | R | 52.0–109.0 (loop) | -36 | entra com fade de 0.4 s saindo do silêncio do DIA 1; cai para -46 em 71.2–72.9 (piada) e de 104.9 a 107.3 (olho fechado); volta em 0.6 s |
| rua-manha | N | 52.0–54.2 e embaixo da janela | -34 → -44 | carro e ônibus passando lá fora, filtro de "vidro" (passa-baixa 3 kHz) |
| passaros | — | — | — | já estão no amb-cozinha, não precisa novo |

### Ação
| # | id | tipo | tempo global | nível pico (soma) | nota |
|---|---|---|---|---|---|
| A1 | whip-pan | N | 52.25 e 68.95 | -16 | whoosh curto de câmera (abertura e virada para o ventilador) |
| A2 | mastigar-cereal | N | 52.6–63.3 (loop leve) | -28 sob fala | corta seco em 63.3 |
| A3 | relogio-tictac | N | insert 54.0–55.7 (em primeiro plano) e 71.2–72.9 | -22 / -30 | segundo ponteiro; no ventilador vira o "silêncio que faz barulho"; na montagem 91.1–97.3 fica acelerado (D: 2×→3×) |
| A4 | colher-largada | D (colher-tigela, clink) | 58.0 | -20 | no buraco 57.98–58.41 |
| A5 | colher-tremendo | D (colher-tigela, 8 clinks) | 58.6–59.6 | -22 a -19 | mesmo tilintar aprovado na parte 1 |
| A6 | colher-sai + gotas | D (colher-tigela, lift + drip) | 59.6 / 59.9 / 60.1 | -18 / -26 | gota de leite caindo de volta na tigela |
| A7 | brilho-colher | R (campo-zumbido_op1, 2× agudo) | 59.6–104.9 contínuo | -34 até 67, depois -38 (com ducking) | sobe de tom em 63.4–65.3 (subida); sem efeito na palavra "Sobe"; não some enquanto a colher flutua |
| A8 | tapinhas | N | 67.5 / 67.8 | -26 | pele na bochecha, leve (está sob a fala, então baixo) |
| A10 | celular-mesa | N | 74.6–75.2 | -26 | mão tateando e celular arrastando numa bancada lisa e dura (mesma da parte 1) |
| A11 | chamada | N | 76.3 e 77.1 (2 toques) | -30 (filtro de fone 300–3400 Hz) | tom de chamada saindo do fone |
| A12 | atender-clique | D (do mesmo arquivo da chamada) | 80.45 | -28 | clique no buraco |
| A13 | porta-abre | N | 84.25 | -12 | maçaneta + porta batendo no batente com tudo |
| A14 | passos-tenis | N | 84.4–85.8 e 86–91 | -22 / -32 | tênis no piso da cozinha, rápidos na entrada; depois passos lentos enquanto ele circula a colher, por baixo da fala |
| A15 | bip-rec | N | 84.6 | -20 | bip duplo do celular começando a gravar |
| A16 | caderno-lapis | N | montagem ~93.2 | -28 | lápis riscando |
| A17 | brilho-curto | D (campo-zumbido) | montagem ~92.2 | -30 | colher sobe/desce |
| A18 | **placa-regra** | **N ×3** | whoosh 97.3, impacto 97.55 | -10 | som-chave das placas REGRA 1/2/3 |
| A19 | mao-passando | N | 101.2 | -30 | swish leve da mão, sob a fala |
| A20 | colher-afunda | D (brilho-colher + whoosh curto) | 101.2–101.5 | -28 | a mão cobre e a colher afunda 3–5 cm: brilho desce de tom e volta com um "pega" curto para cima. Não é tremida |
| A21 | colher-cai-tigela | N | 105.15 (+ respingo 105.35) | -10 | queda DENTRO da tigela: clanc metálico na cerâmica + respingo de leite, rebote |
| A22 | brilho-corte | D (campo-zumbido) | 104.9 | — | o brilho some num corte seco ao fechar o olho |

## Sons novos (biblioteca, 1 opção cada; placa com 3)
rua-manha, whip-pan, mastigar-cereal, relogio-tictac, tapinhas, celular-mesa, chamada, porta-abre, passos-tenis, bip-rec, caderno-lapis, mao-passando, colher-cai-tigela, placa-regra ×3 = **16 gerações**.
Ficam em `revisao/sfx/` e na lista `revisao/sfx/lista3.json`.

## Mix (igual à parte 1)
48 kHz, ducking de -5 dB sob fala, limitador na soma L+R limitado a -12.5 sob fala, pico final de -3 dBTP, cerca de -24 LUFS integrados. Stem: `AUDIO_sfx_parte2.wav/.mp3`, começando em t=0 = global 52.0.

## Revisão
O revisor aprovou com 7 correções: A21 em 105.15/105.35, A20 afunda e volta, passagem de tempo, sem grilo, brilho contínuo, passos em 86–91 e bancada dura, abertura saindo do silêncio. Todas já estão aplicadas acima.

## Atualização dos tempos de ação (animação, depois da revisão). Valem estes.
| id | tempo novo | mudança |
|---|---|---|
| A1 whip-pan | 52.85 e 68.9 | — |
| rua-manha | ônibus em 52.2–54.6; carros passando de vez em quando sob o ambiente (-44) | — |
| A8 tapinhas | 67.3 / 67.6 | — |
| A23 engolir | 74.3 (logo após "desligado", no buraco) | novo: ele engole o cereal (gole seco, -28) |
| A10 → celular-bolso | 75.5 (tira do bolso) / 76.35 (na orelha) | troca: o celular sai do BOLSO (tecido do moletom + toque de plástico), não da bancada |
| A11 chamada | 76.4 e 77.1 | a chamada começa depois que ele põe o celular na orelha |
| A13 porta-abre | 84.2 (batida) / rebote 84.5–84.9 | — |
| A14 passos-tenis | 84.3–85.75, 86.5–88.2, 94.7–95.9 | — |
| A15 bip-rec | 84.6; o LED piscando não tem som | — |
| A16 caderno-lapis | 93.5 | — |
| A17 brilho-curto | 93.5–94.9 (cereais flutuando) | — |
| montagem | cortes 91.1/92.3/93.5/94.7/95.9 com um whoosh leve em cada (whip-pan bem baixo, -30); tic-tac acelerado 91.1–92.3 e 95.9–97.1 | — |
| A18 placa-regra | 97.3 (whoosh) e ~97.55 (impacto); a placa fica até 100.2 | — |
| A19 → estalo-dedos | 101.35 | troca: o Caio estala os dedos do lado da cabeça (-24 no pico, sob a fala); a mão passando sai |
| A20 colher-afunda | 101.42–101.62 cai 4,5 cm, balança até 102.1 | brilho desce e volta, com um clique leve de "pega" em 101.62 |
| A21 colher-cai-tigela | 105.25 (batida), 105.45 (quique), leite 105.25–105.7 | — |

Sons novos que entram por causa disso: celular-bolso (no lugar de celular-mesa), estalo-dedos (no lugar de mao-passando) e engolir. O bip-rec precisa ser gerado de novo, porque a primeira geração veio muda. Total de gerações novas: 17.

### Ajuste 2 da animação (mais recente; vale sobre a tabela acima)
- A19: o estalo saiu. Volta a mão passando, com um swish leve derivado do whip-pan (-32, sob a fala) em 101.35. Não precisa de geração nova.
- A20: a colher afunda em 101.38–101.68 e volta em 101.8–102.4. O "pega" fica em 101.75, e um brilho trêmulo vai até 102.2.
- A21: o olho fecha em 104.9–105.1, a queda livre começa em 105.05 e a colher **bate na tigela em 105.38**. O respingo e as gotas começam em 105.38. O brilho corta em 105.05. O olho abre em 106.55, e o ambiente volta a partir daí.
- A14: os passos do Caio vão de 84.3 a 86.0, e ele para. Ficam também os passos na montagem, em 94.7–95.9.
- Gerações novas: 16. São o placa-regra ×3, colher-cai-tigela, porta-abre, passos-tenis, bip-rec (refeito), chamada, mastigar-cereal, relogio-tictac, rua-manha, whip-pan, tapinhas, celular-bolso, engolir e caderno-lapis.
