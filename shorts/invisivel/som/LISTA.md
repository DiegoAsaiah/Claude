# LISTA DE SONS — "E se você acordasse invisível?" (37,5 s, loop)
Tempos aproximados do PLANO; a imagem trava os tempos, só depois a faixa é montada. Tudo sintetizado (`fonte/sintese.py`, numpy+scipy; ElevenLabs sem créditos). Regerar: `python3 fonte/sintese.py <wav_tmp>` e converter com `loudnorm=I=-17:TP=-2`.

| Seg. | Batida | Som | Arquivo |
|---|---|---|---|
| 0,0–37,5 | todas | música de fundo (loop exato 37,5 s) | opcoes/musica1-3 |
| 0,0–14,5 | 1–6 | passarinhos lá fora (baixo; mais alto no quarto) | efeitos/passarinhos_loop (10 s) |
| 0,0–1,8 | 1 | DESPERTADOR (entra no quadro 0 = completa o loop) | opcoes/despertador1-3 |
| 0,1 | 1 | whoosh do título "…ACORDASSE INVISÍVEL?" | efeitos/whoosh_titulo |
| 0,8 | 1 | coberta levanta sozinha | efeitos/coberta_levanta |
| 1,8 | 1 | plim (desliga o despertador; corta o toque) | efeitos/plim |
| 3,0 | 2 | bocejo (voz do dono, opcional) | — gravar |
| 4,0–5,0 | 2 | chinelos andando | efeitos/chinelo_passos |
| 5,0–10,5 | 3–4 | torneira (continua no silêncio do espanto) | efeitos/torneira_loop (6 s) |
| 5,3–7,7 | 3 | escovação (para em ~8,1) | efeitos/escovando |
| 10,6 | 5 | "Cadê eu?!" (Tito) | voz do dono, disfarce C |
| 10,9 | 5 | escova cai na pia — tlec | efeitos/escova_tlec |
| 12,0 | 6 | torneira fecha (cortar com fade 80 ms) | — |
| 13,5 | 6 | "Peraí…" (Tito) | voz do dono |
| 14,5–37,5 | 7–13 | tique-taque do relógio (cozinha; sobe nos silêncios 18–22 e 32,5–34) | efeitos/tique_taque_loop (4 s) |
| 14,5–16,0 | 7 | passos na ponta dos pés | efeitos/ponta_pes |
| 16,2 | 7 | tlim: pega a xícara | efeitos/xicara_tlim |
| 17,0 | 7 | gole | efeitos/gole |
| 18,0 | 8 | farfalhar curto: Neide abaixa o jornal | efeitos/jornal_farfalhar |
| 19,8 | 8 | óculos na corrente (tilintar leve — usar xicara_tlim -15 dB, agudo) | efeitos/xicara_tlim |
| 21,8 | 8 | tlim: xícara devolvida | efeitos/xicara_tlim |
| 23,0 | 9 | jornal volta / puxado da mão (farfalhar) | efeitos/jornal_farfalhar |
| 24,5 | 9 | jornal flutuando (farfalhar baixo) | efeitos/jornal_farfalhar |
| 25,5 | 10 | música baixa / pausa antes da virada | (mix) |
| 26,5 | 10 | "Bom dia, Tito." (Neide) | voz do dono, disfarce Neide |
| 29,0 | 11 | piscadinha | parte do brilho3 / plim |
| 29,6 | 11 | "Achou que era só você?" (Neide) | voz do dono, disfarce Neide |
| 31,0–32,5 | 11 | BRILHO/SUMIR da Neide | opcoes/brilho1-3 |
| 32,5–34,0 | 12 | silêncio + tique-taque (música mudo) | (mix) |
| 34,0–35,6 | 13 | corrida de chinelos | efeitos/corrida_chinelos |
| 35,7 | 13 | plof na cama + coberta | efeitos/plof_cama + coberta_levanta |
| 36,4–37,5 | 13 | "E se você…" abafado (lowpass ~900 Hz), CORTE SECO em 37,5 | voz do dono |

## Opções (3 de cada som principal) — conferidas
| Arquivo | Como soa | Duração | LUFS | Início |
|---|---|---|---|---|
| despertador1 | digital bip-bip-bip (5 grupos) | 2,53 s | -17,2 | sem clique (fade 4 ms) |
| despertador2 | sineta mecânica antiga (martelo 25 Hz) | 2,53 s | -17,2 | sem clique |
| despertador3 | "trrim" cartoon que oscila 900/1400 Hz | 2,53 s | -17,2 | sem clique |
| musica1 | pizzicato + marimba, C-Am-F-G, 128 BPM | 37,5 s* | -17,4 | ataque no tempo 1 (é o loop) |
| musica2 | ukulele + glockenspiel + chimbal | 37,5 s* | -17,2 | idem |
| musica3 | pizzicato com swing + assobio | 37,5 s* | -16,9 | idem |
| brilho1 | arpejo mágico descendo + faíscas | 1,83 s | -17,2 | sem clique |
| brilho2 | whoosh que encolhe (some "para dentro") + faíscas | 1,83 s | -17,5 | sem clique |
| brilho3 | piscadinha + harpa com vibrato + faíscas agudas | 1,83 s | -17,2 | sem clique |

\* Músicas: 20 compassos de 128 BPM = 37,500 s exatos; a cauda das notas foi dobrada para o início, então emendam sem buraco. O MP3 mostra 37,538 s (enchimento do codificador): na montagem usar `atrim=0:37.5` (ou regerar WAV). Melodia só nos compassos 3–18 (entrada e saída calmas = emenda suave).
Efeitos curtos (passos, tlec, plof, tique-taque) medem -20 a -30 LUFS porque são transientes limitados a -2 dBTP: o ganho deles se acerta na mixagem.
