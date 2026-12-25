# LIMITE: Parte 1 (0–60 s), estado
- Arquivo: `animacoes/limite/parte1.html` (renderAt(t) com t global; `?t0=` soma um deslocamento). Rascunho: `rascunho/parte1.mp4` (540x960, 10 fps).
- Quadro 0: close na pulseira da Jussara "LIMITE EXCEDIDO" piscando em vermelho (casa com o loop). Título LIMITE com glitch amarelo de 6,6 a 9 s (overlay HTML, fundo preto).
- Efeitos feitos no próprio arquivo: faíscas da mão, luz do guincho (vermelha, trava em 4,2 s), rodo, chamada de vídeo 2D com a boca da Jussara mexendo (44–48), letreiro "CONSERTO DE CROMO · IARA →" no viaduto (56–60), tinta dourada na subida para a Torre, luz de recorte e luz frontal no Kauã.
- Nenhum arquivo comum foi editado.
## Pontos fracos (melhorar na revisão)
- 21–22 s: a mão cromada passa perto do rosto quando volta a descansar.
- 44–52 s: o beco fica amarelado (luzes do cenário + névoa).
- 56,0–56,4 s: a pulseira ainda está subindo quando entra o close.
- 58,3–60 s: o Kauã fica pequeno na hora de virar para o letreiro; o letreiro aparece só na borda.
- O holograma "EQUIPAMENTO SUSPENSO" é pequeno; dá para ler o valor, mas o título fica fino.
- Rodo (25–29): o reflexo dela no vidro não aparece de verdade (o vidro é textura).

## Quadro 0 (referência do loop, NÃO mudar)
- Cenário T (`montaTorre`), Jussara em (0,0,0), rotação só no balanço (z = 0 em t=0), fov 40, 1080x1920.
- Câmera: pos (0.5000, 1.0820, 0.4600), olhando para o pulso direito da Jussara (0.2000, 1.0000, 0.3400) (`look(pw+(.3,.08,.12), pw)`; o treme em t=0 soma só +0.0024 em y).
- Pose: `armR` alvo mundo (.2, 1.0, .34), modeR padrão, faceY .32, faceX .12, browSad .5, mCurve -.3; pulseira "LIMITE EXCEDIDO" #ff2a3a (pisca com #ff8a8a a 3 Hz: `floor(t*3)%2`). Fundo: vidro quadriculado da Torre.

## Correções da revisão (rascunho) → feito/como
1. 21,0–21,4 mão no rosto → feito: a mão desce pelo lado (alvo local .4,.78,.22) em 20,3–20,95, antes do corte; em 21 sai para 'rest'.
2. Rodo flutuando → feito: ela fica de 3/4 (rot y 1,9), o rodo vai na mão direita (grip) o tempo todo; câmera nova 25–29 mostra o rosto.
3. Holograma ilegível → feito: sprite próprio (sem depthTest) acima do rosto, longe da mão, título branco ~70 px e valor amarelo ~90 px em 1080p.
4. "+R$ 50/min" atrás do corpo → feito: texto projetado 0,45 m à frente do peito, na direção da câmera, com depthTest off.
5. Drone cortado → feito: entra de 35,4 pela esquerda, mais baixo; já está no quadro em 36,15.
6. Virar a cabeça antes do drone → feito: 35,2–35,7 rosto e olhos para a esquerda (de onde o drone vem).
7. Guincho → feito: tranco com roll ~8° em 4,2, LED maior e luz mais forte.
8. Tempestade 40–44 → feito: céu escurece no topo (gradiente), relâmpago duplo em 41,5 + raio do cenário.
9. 48–51,5 → feito: o motivo era alvo de mão em coordenada de mundo com o Kauã deslocado. Agora alvos locais (`Lw`): fecha o punho em 48–48,6 olhando a mão, corre de 49,8 com braços balançando ao lado do corpo (punhos fechados).
10. 52–56 → feito: Kauã de costas/3/4 olhando o outdoor (cabeça sobe a partir de 52,4).
11. 56,0 close da pulseira → feito: pulso já parado desde 56,0 (sobe em 55,4–56 no plano aberto) e câmera girada: "R$ 9,00" na horizontal.
12. 58,3–60 letreiro → feito: close do rosto virando (58,3–58,9), depois plano sobre o ombro com o letreiro inteiro e legível no terço superior por ~1,1 s; ele começa a andar em 59,5.
13. Urubu → feito: em primeiro plano num fio (preso à câmera), vira a cabeça em 10,6–11,6.
14. Torre → feito: faixa de nuvem cortando as torres e brilho dourado só na Torre principal.
15. 44–48 rosto cortado → feito: plano mais aberto, rosto inteiro com o olhar indo para a tela.
- Determinismo: pulseira da Jussara e palma do Kauã são definidas em todo quadro; urubu/fio repostos todo quadro; nada acumula.
- Sobrou: o vidro atrás do rodo continua textura (sem reflexo real); beco 44–52 segue amarelado.

## Correções da REVISAO_DETALHADA → feito/como
- ALTA 37–39 "+R$ 50/min" sob a legenda → feito: etiqueta projetada na altura local 1,08 m (antes 0,78): fica em ~50–62% do quadro, acima da faixa da legenda.
- ALTA 44–48 holograma cortado → feito: painel da chamada menor (0,27) e mais perto da mão (+.13,.27), câmera com mira deslocada (+.24): painel inteiro dentro do quadro (x ≤ ~80%); boca do rosto 2D segue `fala(44,15–47,45)`.
- MÉDIA 19–22 close cortando o rosto → feito: câmera recuada de 0,72 para 1,15 m; olhos e rosto inteiros.
- MÉDIA 40–43 Jussara minúscula → feito: pullback menor (dist. 5→9 m em vez de 19): ~20% da altura no fim.
- MÉDIA 13–18 corpo parado → feito: balanço leve determinístico (roll, bodyX, respiração por sin(t)).
- BAIXA 44–51 pele oliva → parcial: luz frontal mais forte e quente (#ffe6dc, 2,8) no beco a partir de 44 s; o tom amarelado do cenário continua.
- BAIXA 0–2 letreiro 1,5x → NÃO feito: mudaria o quadro 0 (referência do loop, travado).
- Quadro 0 intacto (nenhuma mudança em t < 6,6). Tudo determinístico em t.
