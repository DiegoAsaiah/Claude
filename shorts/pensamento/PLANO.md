# Short "E se você ouvisse o PENSAMENTO das pessoas?" — plano
Personagens: Tito (op2, normal) e Dona Neide (op1) + gato laranja da Neide (só pensa, sem fala em voz alta).
Vozes Gemini (1 pedido, multi-speaker): Tito=Achird, Neide=Sulafat. O gato usa a voz Sulafat: o som muda o tom (mais grave/arrastado).
Mecânica: Tito ouve pensamentos. Pensamento = mesma voz + eco/filtro (som) + BALÃO de pensamento na tela com o texto curto e um "plim" suave quando aparece. Fala em voz alta = sem eco.
Cenário: sala/cozinha da Neide, manhã de Natal, árvore pequena, sofá, balcão, telefone de fio na parede, gato no sofá.
Loop: último quadro = mesmo enquadramento do quadro 0 (Neide no sofá abrindo o presente, Tito em pé ao lado). Corte seco.

## Batidas e linha do tempo TRAVADA (s) — total 61,8 s
| Tempo | Fala (som/voz) | Quadro / câmera |
|---|---|---|
| 0,00→2,35 | n00 "Ai, que lindo! Adorei!" | Médio: Neide arranca o papel e puxa um SUÉTER verde com pato vesgo de lã. Sorriso enorme. Movimento desde o quadro 0. |
| 2,45→4,14 | n00p (pens.) "Que coisa mais horrorosa." | Balão sobe da cabeça dela; sorriso parado, olho tremendo. Corta p/ Tito arregalando o olho. |
| 4,30→7,21 | t00 "E se você ouvisse o pensamento das pessoas?" | Título "E SE VOCÊ" pequeno + "OUVISSE O PENSAMENTO?" grande amarelo. Close Tito, ondinhas na orelha. |
| 7,90→11,10 | t01 "Hoje eu acordei assim: escuto tudo o que os outros pensam." | Tito fala p/ câmera, bate na orelha. Explicação curta. |
| 11,80→13,53 | n01 "Vou usar todo domingo!" | Neide segura o suéter contra o corpo. |
| 13,90→15,43 | n01p "Vai virar pano de chão." | Balão: desenho do suéter limpando chão. |
| 16,00→16,89 | t02 "Dona Neide!" | Tito vira rápido p/ ela. |
| 17,30→18,85 | n02 "Que foi, meu filho?" | Neide sorriso inocente. |
| 19,10→20,45 | n02p "Ai, meu Deus, será que ele ouviu?" | Balão tremendo, gota de suor nela. Reação Tito 0,8 s. |
| 21,50 | — | Gato pula no sofá entre eles (miau + baque). |
| 22,00→24,86 | g01 (gato) "Humano inútil. Cadê o meu sachê?" | Close gato, olhar de desprezo, balão com sachê. |
| 25,20→26,53 | t03 "Até o gato pensa!" | Tito aponta o gato, boca aberta. |
| 27,30 | — | Telefone de fio toca (trim). Neide atende, de bobs e roupão. |
| 28,00→30,50 | n03 "Oi, Cida! Que saudade!" | Médio Neide no telefone, voz doce. |
| 30,80→32,46 | n03p "Lá vem uma hora de fofoca." | Balão com relógio girando; ela revira o olho. |
| 33,00→35,55 | t04 "Todo mundo fala uma coisa e pensa outra!" | Tito p/ câmera, mãos na cabeça. |
| 36,30→37,84 | t05 "Mas, e o que pensam de mim?" | Tito olha devagar p/ Neide, esperançoso (escala: agora é sobre ELE). |
| 38,40→41,01 | n04p "O Tito é o menino mais querido do mundo." | Balão com coraçõezinhos. Tito derrete. |
| 41,50→42,81 | t06 "Ah, Dona Neide..." | Tito mão no peito, olho brilhando. |
| 43,20→44,86 | n05p "Pena que ele dá cada presente feio." | Balão com o suéter de pato + X. Tito murcha. |
| 45,10→45,88 | g02 (gato) "Concordo." | Corte rápido: gato fecha os olhos, satisfeito. |
| 46,80→ | — | Neide pousa o telefone, vira e encara o Tito (mudança de tom, música para). |
| 47,40→49,82 | n06 "Tito... eu também ouço pensamento." | Close Neide, sorriso de quem sabe. REVIRAVOLTA. |
| 50,30→51,25 | t07 "Desde quando?!" | Close Tito em pânico. |
| 51,80→52,75 | n07 "Desde o presente." | Neide levanta o suéter. |
| 53,50→57,50 | — | Ela veste o suéter de pato no Tito à força (braços, gola presa na cabeça); gato "ri" (bufada). Texto: "VOCÊ IA QUERER OUVIR OS PENSAMENTOS? COMENTA SIM ou NÃO" (53,5→59,3, some antes do loop). |
| 58,00→60,40 | — | Tito de suéter, ela entrega OUTRO presente embrulhado p/ ela mesma reabrir; câmera volta ao enquadramento do quadro 0. |
| 60,50→61,33 | t08p (pens. do Tito) "E se você..." | Balão do Tito. Neide começa a rasgar o papel. |
| 61,80 | corte seco → quadro 0 | n00 "Ai, que lindo! Adorei!" e t00 completam a frase. |

Pausas sem fala mais longas: 0,7 s exceto ações com som (21,5 / 27,3 / 46,8 / 53,5–60,5 com movimento e texto).

## Regras
Boca mexe em toda fala em voz alta; no PENSAMENTO a boca fica FECHADA (é o que mostra que é pensamento). Balão fica ≥ 0,8 s. Reação no rosto 0,8–1,5 s. Cabelo pelo guia-cabelo. Olhar reposicionado em cada corte.

## Vozes
`som/fonte/falas.py` (texto), `som/fonte/gerar.py` (1 pedido gemini-3.8-flash-tts). Bruto em `som/voz/todas.pcm`; cortados 10 ms do início e 0,17 s do fim (ruído), separados por silencedetect, 48 kHz, loudnorm -17. Conferir de ouvido (transcrição não feita): durações batem com o texto.
