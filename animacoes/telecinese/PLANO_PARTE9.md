# Plano da parte 9 · Final "NÃO SOU O ÚNICO" + "E SE FOSSE VOCÊ?" + tela final

**DECISÕES TOMADAS** pelo Asaiah: 1a, 2a, 3b, 4a (todas as recomendadas; ver fim). Animação futura: `cena10-parte9.html`, fonte em `fonte-cena10/` (molde: `fonte-cena03/` / cena03-parte2.html = cozinha, e `fonte-cena09/` = celular do Téo e dedo do play).

Começa no global **826,31** (fim da parte 8: preto logo depois do play no vídeo da Dra. Helena).
Página: t=0 da página = global 826,31. Duração prevista **47,5 s** (27,5 s de história + 20 s de tela final), termina no global **873,81** (14:33,8).
Regras: base/FLUXO-EQUIPE.md, base/LICOES-ANIMACAO.md, base/CHECKLIST-REVISAO.md, base/GOSTO-ASAIAH.md, guia-cabelo.md, PASSAGEM.md, METRICAS.md.
**Regra deste plano:** tempos são de batida. Cadeia sempre: CAUSA → alguém OLHA → REAÇÃO (0,8–1,5 s) → CONSEQUÊNCIA. Nada importante < 0,6 s.
Ritmo: curto e direto. Roteiro: "sem música de encerramento nem resumindo: corta direto".

## Continuidade
- Vem do preto da parte 8 (Téo apertou play no celular, no quarto do hospital). A parte 9 abre **dentro do vídeo**: o preto vira a imagem do vídeo da Helena (vídeo vertical de celular, com barra de progresso fina embaixo).
- "Uma semana depois": o Téo já está **em casa, na cozinha da parte 2** (mesma mesa, mesma tigela azul, mesma colher, relógio, janela de manhã). Rima com o começo do vídeo (a colher). Não é mais o hospital: o play da parte 8 vira "ele está assistindo de novo, em casa" — a narração "uma semana depois" explica a troca; cartão pequeno "UMA SEMANA DEPOIS" no canto, 2 s, para não parecer erro de continuidade.
- Téo: moletom da parte 2 (cinza), curativo do nariz já sem (ou risquinho fino), cabelo **preto**; azul fraco só no b5.
- Celular do Téo: o mesmo da parte 8 (mesmo modelo, mesma capinha), segurado na mão direita, polegar na lateral, tela para ele (base/pegada.js).

## Mundo
- **A · Cozinha da parte 2** (reaproveitar inteira): mesa, tigela azul com a colher, caneca, relógio (marcar 7:12 — rima com o começo; vale como easter egg), janela com sol baixo.
- **B · Vídeo da Helena (dentro do celular e em tela cheia):** quarto pequeno japonês em Osaka: escrivaninha baixa clara, luminária, caderno aberto, estojo, janela com telhados e um poste com fios (lê "Japão" sem texto), cortina leve. Imagem um pouco "de celular": leve granulado, cor mais fria, enquadramento fixo de tripé. Canto: carimbo de data simples "大阪 · 2026" pequeno (opcional).
- **C · Preto + cartões** (texto branco, contorno preto, fonte do canal).
- **D · Tela final:** o mesmo quarto de Osaka, câmera mais aberta e escurecida 40 %, lápis girando na mesa.

## Personagens e assets
- Reaproveitar: Téo (estilo 'teo'), cozinha da parte 2, celular + dedo da parte 8, figurino da parte 2.
- **Novo:** a menina de Osaka (9 anos) — ver Decisão 1. Proposta barata: estilo novo 'menina' derivado do estilo 'lara' (proporção de criança: cabeça maior, corpo 0,7×), cabelo preto curto com franja reta, presilha amarela, camiseta azul-clara. Olhos grandes e vivos; ela RESPIRA e pisca o tempo todo (nunca congelada).
- **Novo (barato):** lápis amarelo hexagonal com borracha rosa (6 lados, ponta afiada), escrivaninha + luminária + janela de Osaka, moldura do vídeo (barra de progresso, granulado), cartões de texto.
- Lápis girando: deitado na mesa, gira no plano da mesa (eixo vertical), 1 volta lenta → acelera → para; sobe só 1–2 mm (sombra de contato sempre visível: nada flutua sem motivo). Sem nenhum efeito azul nela (não sabemos como é o poder dela — mistério).

## Falas (reais; durações de audio/vozes-ai-studio.json, conferidas)
| id | quem | dur | entra em t (G) | frases (t da página, por silencedetect −35 dB) |
|---|---|---|---|---|
| g55_teo | Téo narração | 8,62 | 1,00 (827,31) | "Uma semana depois, a Dra. Helena me mandou um vídeo." 1,00–3,34 · "Uma menina de 9 anos, em Osaka, no Japão," 4,08–6,90 · "girando um lápis," 7,44–8,31 · "sem tocar." 9,05–9,62 |
| g56_teo | Téo narração | 2,85 | 12,40 (838,71) | "Eu fui o primeiro." 12,40–13,23 · "Mas não ia ser o único." 14,15–15,25 |
| g57_teo | Téo narração | 7,99 | 19,00 (845,31) | "E se você acordasse amanhã com esse poder," 19,00–20,86 · "contaria pro seu melhor amigo?" 21,65–22,78 · "Me fala aqui nos comentários." 23,36–24,68 · "E o Caio," 25,24–25,65 · "merece perdão?" 26,26–26,99 |
Voz total 19,46 s.

**Conferência dos cortes (g55/g56/g57):** transcrição Gemini (audio/bin/stt.py, 24/12) + pausas + duração. **Os três batem com o roteiro, sem palavra a mais nem faltando:** g55 "Uma semana depois, a Dra. Helena me mandou um vídeo. [3,0] Uma menina de 9 anos, em Osaka, no Japão, [6,0] girando um lápis, [7,1] sem tocar." · g56 "Eu fui o primeiro. [1,3] Mas não ia ser o único." · g57 "E se você acordasse amanhã com esse poder, [1,7] contaria pro seu melhor amigo? [2,8] Me fala aqui nos comentários. [4,2] E o Caio, [5,1] merece perdão?". Nenhum pedaço do g56 vazou para o fim do g55 nem o contrário.
Observação (não é erro): no g57 a voz faz uma pausa de 0,6 s entre "E o Caio," e "merece perdão?" — fica bom (suspense), não cortar.

## Batidas (t = página; G = 826,31 + t)
| # | t (G) | Câmera | O que acontece | Quem OLHA / reação | Consequência | Falas |
|---|---|---|---|---|---|---|
| 1 | 0,0–1,0 (826,3–827,3) | Tela cheia (vídeo) | Do preto, o vídeo da Helena "carrega": círculo de carregamento 0,4 s, a imagem do quarto de Osaka acende. Menina sentada na escrivaninha, de frente para a câmera (3/4), lápis deitado na mesa. | Menina olha o lápis. | Começa o vídeo que o Téo apertou. | — |
| 2 | 1,0–4,0 (827,3–830,3) | Recua: a imagem vira a TELA do celular na mão do Téo → plano médio do Téo na cozinha da parte 2, sobre o ombro | Cartão pequeno "UMA SEMANA DEPOIS" (canto, 1,2–3,2). Téo sentado à mesa, tigela com a colher ao lado, celular na mão direita. Luz do celular no rosto. | Téo olha a tela, sério, curioso (piscadas normais). | Situa tempo e lugar. | g55 (frase 1) |
| 3 | 4,0–7,4 (830,3–833,7) | De volta à tela cheia do vídeo (granulado leve), empurrão lento até a mesa | Menina 9 anos, presilha amarela, mãos no colo (bem longe do lápis, para o público ver que ela não toca). Ela olha o lápis fixo, respira, franze a testa de leve. | Menina: lápis (concentração crescendo). | Apresenta a menina. | g55 (frase 2) |
| 4 | 7,4–9,6 (833,7–835,9) | **Insert do lápis** (≥ 2 s), mão dela fora da mesa no fundo desfocado | O lápis treme, dá meia volta, depois gira devagar uma volta inteira em cima da mesa (sombra colada). | — (insert) | O poder dela (mostrado junto com o "girando um lápis sem tocar"). | g55 (frases 3–4) |
| 5 | 9,6–12,4 (835,9–838,7) | Close do Téo 3/4, rosto iluminado pelo celular | CAUSA: o lápis gira. OLHA: Téo arregala os olhos (0,3 s). REAÇÃO 1,2 s: boca entreabre, ele aproxima o celular do rosto; o topete fica **azul fraco** por 0,8 s (emoção) e a **colher na tigela treme** sozinha (tilim baixo). Ele vê a colher (olhar desce 0,8 s), põe a mão na mesa e a colher para; cabelo volta a preto. | Téo: tela → colher → tela. | Ele entende que tem outro como ele. | — |
| 6 | 12,4–15,4 (838,7–841,7) | Tela cheia do vídeo, câmera parada | A menina para o lápis com o olhar (lápis freia e para apontando para a câmera). Depois de "o primeiro" ela **levanta os olhos e olha direto para a câmera** (para o Téo / para nós), 1 s, e dá um sorriso pequeno e tímido. | Menina: lápis → câmera (sorriso). | Ela também sabe. "Não ia ser o único." | g56 |
| 7 | 15,4–17,6 (841,7–843,9) | Close Téo 3/4 frontal | Téo devolve um sorriso pequeno para a tela (1,2 s), respira (ombros descem). Abaixa o celular devagar na mesa, ao lado da colher. | Téo: tela → para frente (pensando). | Fecha a história com esperança. | — |
| 8 | 17,6–19,0 (843,9–845,3) | Tela escurece (fade 0,5 s para preto) | Cartão **"E SE FOSSE VOCÊ?"** entra em 18,1 (pop curto, sem exagero), fica centralizado. | — | Vira a pergunta para o público. | — |
| 9 | 19,0–24,7 (845,3–851,0) | Preto + cartão (Decisão 2) | "E SE FOSSE VOCÊ?" sobe para o terço de cima. Em 23,36 ("Me fala aqui nos comentários") entra o cartão de comentário (Decisão 3). | — | Chamada para comentar. | g57 (frases 1–3) |
| 10 | 24,7–27,5 (851,0–853,8) | Preto + cartão | Em "E o Caio, merece perdão?" o cartão mostra a pergunta final (Decisão 3). Fica até 27,5. | — | Comentário fácil (SIM/NÃO). | g57 (frases 4–5) |
| 11 | 27,5–47,5 (853,8–873,8) | **Tela final 20 s** (Decisão 4) | Corte direto (sem música de fim): o quarto de Osaka mais aberto, escurecido 40 %, lápis gira na mesa e **para** em ~31 s (aponta para a direita, para o espaço do vídeo). Texto "A HISTÓRIA DELA →" à esquerda. Espaço livre para 2 elementos do YouTube. A menina não fica no quadro (não competir com os elementos); só a mesa, a luminária e a janela. | — | Leva para o próximo vídeo. | — |

## Tela final (YouTube) — medidas
- Começa em **t 27,5 (global 853,81 = 14:13,8)**, dura **20 s** até o fim do vídeo (873,81 = 14:33,8).
- 2 elementos: **vídeo** (à direita, retângulo 16:9, ~ x 58–92 %, y 30–64 % da tela, com "A HISTÓRIA DELA →" apontando para ele) e **inscrever-se** (círculo, ~ x 20–32 %, y 62–82 %). As áreas ficam limpas (sem texto nem objeto importante por baixo); o lápis fica no centro-baixo, fora das duas áreas.
- Cartão de comentário **sai** antes da tela final (em 27,5) para não brigar com os elementos.
- Fundo com movimento só no começo (lápis gira e para até ~31 s); depois só a luz da luminária respira (leve) — tela final calma, sem prender o olho longe dos botões.

## SFX (cada um com 3 opções para o Asaiah escolher no Estúdio)
| id | t (página) | som |
|---|---|---|
| video-carrega | 0,0–0,6 | clique de play + "toque" de vídeo começando (ambiente do vídeo entra) |
| amb-osaka | 0,6–17,6 (só quando o vídeo aparece; abafado quando está no celular) | quarto silencioso: cigarras longe / trem passando longe / vento na cortina |
| amb-cozinha | 1,0–17,6 (planos do Téo) | mesmo ambiente da cozinha da parte 2, baixo (geladeira, rua de manhã) |
| lapis-treme | 7,4–8,0 | lápis de madeira tremendo na mesa (tec-tec curto) |
| lapis-gira | 8,0–9,6 e 12,4–13,2 | lápis rolando/girando em madeira, para com um toque |
| colher-treme | 10,4–11,4 | colher tilintando na tigela de cerâmica (rima com a parte 2) |
| zumbido-leve | 10,4–11,2 | o zumbido grave do poder do Téo, bem baixo e curto |
| celular-mesa | 17,2 | celular apoiado na mesa de madeira |
| cartao-entra | 18,1 | "whoosh" curto e grave (ou só silêncio — o Asaiah escolhe) |
| cartao-comenta | 23,4 e 25,3 | pop leve de texto |
| lapis-para | ~31 | lápis parando com um toque seco na madeira |
Sem música de encerramento (roteiro). Opcional: só um tom grave baixo sob o preto (17,6–27,5) — ver op3 do cartao-entra.

## Riscos (checar antes de entregar)
- Menina: mãos sempre longe do lápis e visíveis (senão parece truque). Ela pisca/respira; olhar para a câmera de frente, rosto bem iluminado.
- Lápis: nada atravessa a mesa; sombra de contato fixa; não piscar entre planos (um só objeto, mesma posição no corte tela cheia ↔ celular).
- Celular: mão direita, polegar do lado certo, tela virada para o Téo; quando vira tela cheia, a imagem é a mesma do mesmo instante (sem pular).
- Colher (b5): treme na tigela, não sai voando; mão do Téo encosta na mesa sem atravessar.
- Cartões: legíveis no celular (≥ 6 % da altura), no máximo 4–5 palavras por linha.

## Decisões para o Asaiah
1. **Como é a menina de Osaka?**
   a) Personagem 3D nova e simples: 9 anos, cabelo preto curto com franja, presilha amarela, camiseta azul-clara; ela olha para a câmera e sorri no fim (recomendado: o rosto dela é o gancho para "A HISTÓRIA DELA").
   b) Só as mãos e o lápis (vídeo de cima da mesa, rosto não aparece) — mais mistério, mais barato.
   c) Ela de costas, vista por trás, só o lápis girando na frente dela.
2. **O que aparece enquanto o Téo fala "E se você acordasse amanhã…" (g57)?**
   a) Só preto com o texto "E SE FOSSE VOCÊ?" (recomendado: é o que o roteiro pede e deixa a pergunta forte).
   b) O Téo na cozinha vira para a câmera e fala olhando para o público (cabelo acende azul no "esse poder").
   c) Preto com o texto e, no fundo bem escuro, a colher da parte 2 subindo devagar.
3. **Qual pergunta vai no cartão de comentário?**
   a) "COMENTA: SIM ou NÃO" sob "CONTARIA PRO SEU MELHOR AMIGO?"
   b) "O CAIO MERECE PERDÃO? COMENTA: SIM ou NÃO" (recomendado: é a última frase que a pessoa ouve, divide opiniões e gera mais comentários; uma pergunta só, escolha simples).
   c) As duas, uma depois da outra (primeiro a do amigo em 23,4, depois a do Caio em 25,3).
4. **Fundo da tela final (20 s)?**
   a) O quarto de Osaka escurecido, o lápis gira e para apontando para o vídeo, texto "A HISTÓRIA DELA →" (recomendado: é o roteiro e liga com o próximo vídeo).
   b) Tela dividida: a colher do Téo de um lado e o lápis da menina do outro, os dois girando juntos e parando.
   c) Preto com uma luz azul fraca e o texto "A HISTÓRIA DELA →".

Atenção: "A HISTÓRIA DELA →" promete um próximo vídeo com a menina. Se esse vídeo ainda não existir na publicação, o elemento pode apontar para "melhor para o espectador" e o texto vira só "PRÓXIMO →".

## Decisões do Asaiah (tomadas)
1. (a) Menina 3D nova e simples (9 anos, cabelo preto curto, presilha amarela, camiseta azul-clara); olha para a câmera e sorri no fim.
2. (a) Durante o g57: só preto com "E SE FOSSE VOCÊ?".
3. (b) Cartão de comentário: "O CAIO MERECE PERDÃO?" + "COMENTA: SIM ou NÃO".
4. (a) Tela final: quarto de Osaka escurecido, lápis gira e para apontando para o vídeo, "A HISTÓRIA DELA →".
Pergunta do Asaiah "quem é Osaka?": Osaka não é uma pessoa, é uma cidade do Japão. A menina (sem nome no roteiro) mora lá.

## Ajustes da animação (cena10-parte9.html, fonte-cena10/)
- Duração **47,5 s**: global 826,31 → **873,81**. Falas (global): g55 827,31 · g56 838,71 · g57 845,31 (audio/tempos-parte9.json). Tela final começa em 853,81.
- O vídeo da Helena aparece em moldura vertical de celular (9:16 no centro, laterais escuras, granulado, barra de progresso). A tela do celular do Téo mostra o MESMO instante do vídeo (render-to-texture da câmera do tripé).
- b2: no lugar do "sobre o ombro", um POV do Téo olhando a tela (a cabeça dele some; mão e celular ficam). Depois 3/4 de frente.
- b4: o insert do lápis é um zoom digital no próprio vídeo (mesmo ponto de vista, "2×" no canto).
- b5: sem mão na ilha (risco de atravessar sem ganho): o Téo respira fundo e a colher para sozinha. O braço esquerdo fica solto.
- b7: ele abaixa o celular até a altura da cintura (não apoia na mesa).
- Tela final: câmera baixa na escrivaninha, lápis gira e para apontando para a direita (para o vídeo indicado). `?guias=1` mostra onde ficam os 2 elementos do YouTube.
- Chamadas de desenho (prévia): ~120–270 por quadro; 42 na tela final.
