# Passagem — cena "E se você ouvisse o PENSAMENTO?"

## Feito (rodada 1)
- `cena.html` (61,8 s, 9:16, `renderAt(t)` + `window.pronto`), linha do tempo do PLANO.md sem mudar tempos. Quadro 61,8 = quadro 0 (diferença média 0,13/255, conferido).
- Cenário único: sala da Neide (sofá verde, árvore, janela com neve, luzinhas, telefone de fio vermelho no braço do sofá).
- Neide sentada o tempo todo (`senta .62`), levanta só para vestir o Tito (53,2–58,1). Tito em pé (moletom laranja), vira p/ câmera nas falas p/ o público.
- Gato laranja toon novo (código no próprio cena.html: listras, focinho creme, pálpebra que fecha, rabo animado). Pula no sofá 21,4–21,9; desprezo 22–25; fecha os olhos 45,1; "ri" chacoalhando 53,6–57,6.
- Balões de pensamento 2D (canvas `#ov`): nuvem branca com bolinhas e contorno preto, pulinho ao entrar, desenho dentro (pano de chão, sachê, relógio girando, corações, suéter com X); o de 19,1 treme. Boca fechada no pensamento; `fala()` nas falas.
- Ondinhas na orelha do Tito (4,3–7,4 e batidinhas 8,2–9,8), gota de suor na Neide (19,1–21,4), "trim" do telefone (27,3–27,95).
- Título "E SE VOCÊ / OUVISSE O PENSAMENTO?" (4,3–7,3, estilo do Pausa, 12,4vw). Chamada SIM/NÃO "VOCÊ IA QUERER OUVIR OS PENSAMENTOS?" 53,5–59,3.
- Suéter verde com pato amarelo vesgo: sai do presente (0–1,3), contra o corpo (11,3), no colo (27–51,6), levanta (51,8), vira tubo que desce pela cabeça do Tito (gola presa 54,5–55,8), aos 56,75 o moletom do Tito vira suéter listrado com pato no peito.
- Loop: Tito entrega OUTRO presente igual (58–59,6), sai do quadro, câmera volta ao enquadramento do quadro 0; Neide começa a rasgar (`abrePresente(u)` com u = t − 61,8 → mesmo movimento do início). Balão "E se você..." do Tito entra pela borda direita.
- 36 planos com corte, todos andando (nenhum parado); fone segue a mão (`fechaDedos`), dedos da Neide fecham no suéter.
- Folha: `rascunho/folha.png` (a cada 2 s).

## Falta / revisar
- Mãos: Neide segurando o tubo ao vestir aparece pouco (ela fica atrás do Tito); mão no peito do Tito (41,5) pode cruzar a frente — conferir em close.
- 35,8–38,2: Tito "olha devagar p/ Neide" — ainda meio virado p/ câmera.
- Pés da Neide (chinelos rosa) ficam no chão à frente do sofá, canelas escondidas no sofá.
- Não renderizado em resolução cheia, sem áudio. som/ não mexido.

## Rodada 2 (revisão + correção)
- Ver REVISAO.md (12 itens; 10 corrigidos, 2 de atenção). Folha antes/depois: rascunho/revisao.png.
- base/personagem-3d.js: novo `P.cadeira = { y, z, k }` (sentado em sofá, pé no chão). Não muda nada para quem não usa.
- Sofá mais baixo (ST .34), Neide em NZ -.98 / NSY -.15. FONE_BASE fixo em y .62.
- Balões evitam rostos (testa posições) e aparecem mesmo com a cabeça fora do quadro.
- Tempos não mudaram. montar.sh não rodado.

## Legendas + mãos no suéter (animação)
- Legendas estilo Shorts em `cena.html` (#leg, função `legenda`): só falas em voz alta (n00,t00–t07,n01–n03,n06,n07), texto do falas.py, início do PLANO e fim = duração real do wav; blocos de até 4 palavras, karaokê por nº de letras (palavra atual #ffd84a), pulinho na entrada, 68% da altura. Pensamentos não legendados (já têm balão). Sem conflito com título (topo) nem SIM/NÃO (sem fala 53,5–59,3). 61,8 = 0 mantido.
- Nota do Estúdio 1,1 s (mãos invertidas): mãos da Neide reorientadas no suéter (palma no tecido, dedos para cima fechando por cima da borda, polegar para dentro); punho atrás do suéter (`SU_OMBRO`). Vale para todo trecho em que ela segura.
