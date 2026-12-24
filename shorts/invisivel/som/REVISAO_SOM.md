# REVISÃO DE SOM — "E se você acordasse invisível?" (antes do dono escolher)
Medido com ffmpeg (ebur128, astats nas bordas, silencedetect, centroide espectral, f0 por autocorrelação). Não ouvido de ouvido: os timbres são julgados pelas medidas.

## Opções
| Item | Duração | LUFS / pico | Bordas | Veredito |
|---|---|---|---|---|
| despertador1 (bip digital) | 2,53 s | -17,2 / -13,5 | início -13,6 dB (fade 4 ms), fim mudo | OK |
| despertador2 (sineta) | 2,53 s | -17,2 / -9,0 | fim ainda soando (-10 dB) | OK: é cortado pelo plim em 1,8 s (fade 30–50 ms no corte) |
| despertador3 (trrim cartoon) | 2,53 s | -17,2 / -13,6 | fim -20 dB | OK (mesmo cuidado do corte) |
| musica1 (pizzicato+marimba) | 37,5 s* | -17,4 / -2,3 | fim: 69 ms de silêncio (37,43–37,5) → ataque do tempo 1 | OK p/ loop: o vão é menor que meia colcheia (234 ms) e soa como respiração antes do tempo 1, não como corte |
| musica2 (ukulele+glock) | 37,5 s* | -17,2 / -2,0 | idem musica1 | OK |
| musica3 (pizzicato swing+assobio) | 37,5 s* | -16,9 / -2,3 | fim -35 dB contínuo (sem vão) → tempo 1 | OK, a emenda mais lisa das três |
| brilho1 (arpejo descendo) | 1,83 s | -17,2 | início -16 dB, fim -35 dB | OK |
| brilho2 (whoosh encolhe) | 1,83 s | -17,5 | início -41 dB, fim -26 dB | OK |
| brilho3 (piscadinha+harpa) | 1,83 s | -17,2 | início -6 dB em 5 ms (ataque forte de propósito) | OK; atenção: ataque é o "pisca" |

\* MP3 tem 37,538 s: na montagem usar `atrim=0:37.5`. Conferido: o silêncio das músicas 1/2 termina exatamente em 37,500.
- **São diferentes entre si?** Sim. Centroide: despertadores 2,6 / 3,3 / 1,9 kHz; músicas 0,57 / 1,8 / 1,2 kHz (grave-quente / brilhante / meio); brilhos 3,4 / 3,3 / 4,4 kHz (1 e 2 têm brilho parecido mas formas opostas: arpejo × whoosh).
- **Combina com a cena?** Sim: andamento 128 BPM, maior, leve — manhã de comédia. Nada tenso.
- **Cuidado de tempo:** brilho tem 1,83 s, mas a janela é 31,0–32,5 (1,5 s) e em 32,5 entra o silêncio. Começar o brilho em 30,7 ou fazer fade-out até 32,5 — senão vaza no silêncio.

## Disfarces da Neide
| Op | f0 med. | Veredito |
|---|---|---|
| A (+2 st, formante preservado) | ~178 Hz | Perto demais do Tito: mesmo tipo de processamento, só ~2 st abaixo. Pode soar como "Tito cansado". Reprovar ou usar só se o dono atuar muito diferente. |
| B (+3 st, formante deslocado, nasal) | ~188 Hz | Mais distante pelo timbre (formante/nasal), mas o tom fica a ~1 st do Tito (+4 st). Risco de "voz de esquilo" leve. Aceitável. |
| C (+2,4 st, tremor 6 Hz) | ~182 Hz | Tremor dá idade; tom perto do Tito. Aceitável. |
| **D (novo, feito na revisão)** | — | +1,65 st com formante deslocado, 12% mais lenta, tremor leve 5,5 Hz, menos grave em 220 Hz, fade 10/20 ms. Ideia: separar pelo RITMO e pelo timbre, ficando mais grave que o Tito (≈2,3 st abaixo) em vez de mais aguda. 1,20 s, -17,2 LUFS, pico -3,4. |
Comando D: `highpass=f=140,rubberband=pitch=1.10:formant=shifted,rubberband=tempo=0.88,tremolo=f=5.5:d=0.08,equalizer=f=220:t=q:w=1:g=-4,equalizer=f=3000:t=q:w=1.5:g=2.5,loudnorm=I=-17:TP=-2`
Robótico: nenhum mostra artefato medível (sem pico/borda estranha; A/B/C sem vibrato no encoder). O estimador de f0 é grosseiro (±10 Hz) — o dono precisa OUVIR B, C e D lado a lado com `botao/voz/aperta.mp3`. Recomendo B ou D.
Todas são demo sobre "aperta" (palavra do Tito): o teste real é com "Bom dia, Tito." gravado devagar.

## LISTA.md — o que FALTA
1. **Ambiente por cômodo:** banheiro deveria ter eco curto de azulejo (torneira, "Cadê eu?!", tlec) e cozinha um "room tone" leve; hoje só passarinhos/tique-taque.
2. **Neide tira os óculos (25,5)** e **óculos na corrente (19,8)** — só o 19,8 está listado; falta o 25,5 (mesmo tlim agudo).
3. **Reação do Tito na virada (27–28 e 31–32)**: arfada/"hã?" curto (voz do dono, opcional) — nada listado.
4. **Café fumegando / xícara pousada na mesa** (14,5) e **pão** — opcional, não falta de fato.
5. **Fim do brilho × silêncio de 32,5** (ver acima) — anotar na LISTA.
6. **Corte do despertador no plim**: anotar fade 30–50 ms (despertador2/3 ainda soam em 1,8 s).
7. Bocejo e todas as falas: dependem da gravação do dono (já marcado).
Fora isso, cobre todos os sons do mundo do PLANO (passarinhos, despertador, chinelo, torneira, xícara, jornal, tique-taque).

## Veredito geral
Opções aprovadas para ir ao dono (9 arquivos OK). Neide: levar B, C e o novo D; A não. Ajustar LISTA com os itens 1, 2, 5, 6.
