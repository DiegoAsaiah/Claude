# Passagem — cena "E se você PAUSASSE o tempo?"

## Feito
- `cena.html` completa (64.2 s, 9:16), segue a linha do tempo travada do PLANO.md.
- Quarto (abertura/loop): Tito deitado, despertador à esquerda, controle no criado-mudo, mão esquerda pegando o controle; quadro 64.2 casa com o quadro 0.
- Título 0–3 s, controle com botão vermelho ⏸/▶, polegar no botão.
- Congelamento: tinta azul/dessaturada, martelo do despertador parado, jato de café parado entre bule e xícara + vapor, gota no ar, pássaro parado de asas abertas (voa no play).
- Pegadinha na Neide, cutucada derruba o controle, roxo 31→44 com bochechas infladas, escurecimento 35→43, procura sentado no chão, acha 43.5, PLAY 44.5 (cor volta, café cai, pássaro voa), ofegante, Neide fala n01/n02, controle no bolso, volta pro quarto e loop.
- Rascunho: `rascunho/rascunho.mp4` (540x960 15 fps) e `rascunho/folha.png`.

## Falta / revisar
- Juntar áudio (som/ não foi mexido) e render final em resolução cheia.
- Conferir no vídeo a sincronia boca/fala e trocas de câmera rápidas (corte 14.2/15.3).
- Pegada do controle no chão (43.45) é aproximada.

## Correções da REVISAO_RASCUNHO (rodada 2) — feito
1. Cabelo: cor castanha (`cabelo #7a4f2e`, `cabeloFundo #2b1a0e`), mesmos fios/cachos/semente 5 do invisivel. Lá o cabelo lia claro por causa da translucidez; aqui opaco, o preto virava massa. Conferido lado a lado (24 s).
2. Título: "E SE VOCÊ" 7vw branco + "PAUSASSE O TEMPO?" 15,5vw amarelo, contorno preto `-webkit-text-stroke` .085em + sombra.
3. Tempo parado: azul multiply .62 + saturate .38 + contraste, do clique 8,2 até 44,5.
4. 8,8–10,6: close no rosto do Tito (olho arregalado, olha despertador → controle → câmera) antes do plano largo. (T3 começa 9,0 e não pode mudar; a reação fica no close durante a fala.)
5. 13,6–14,9 close do jato + vapor + gota (1,3 s); 14,9–16,6 passarinho parado grande na janela (1,7 s, escala 1,5).
6. Gole: 2ª xícara na mesa; pega no tlim 17,0, bebe de frente pra câmera 17,55–18,6 (olhos fechados, gostando), devolve. Careta 20,45–22,4 virado meio pra Neide/meio pra câmera, mãos abanando nas orelhas, plano por cima do ombro da Neide.
7. Gota: plano fechado 25,3–27,6, dedo bate 3x nos tocs do som (25,5/25,95/26,35) e a gota não mexe; 27,6–30 close do rosto entendendo (sobrancelha sobe, olho arregala, aceno leve).
8. 30–30,9: duas tentativas de puxar ar (peito/bochechas inflam e murcham), mão no peito sem atravessar.
9. Escuro mais leve (overlay .8, brilho .5); brilho vermelho pulsando no botão do controle a partir de 35 s.
10. Toalha da mesa estava torta (escala antes da rotação → losango que cobria o Tito). Corrigida; Tito na gota foi pra frente da mesa (z .02). Cabeça não corta mais em 45/48.
11. Olhar Neide↔Tito mantido; olhar repetido após cada corte.
12. Controle depois do play na palma (deitado, não pistola) e vai assim pro bolso.
13. Cortes 14,2/15,3 trocados por 13,6/14,9 (planos ≥ 1,3 s).
14–15. Costas (17,0) sem olho pela nuca; boca em todas as falas (t00…t13, n01, n02) mantida.
16. Loop: quadro 64,1 = quadro 0 (cama/despertador/controle na mão); título só no quadro 0 em diante.
- Novo rascunho: `rascunho/rascunho.mp4`, `rascunho/rascunho-com-som.mp4` (64,2 s), `rascunho/folha2.png`. som/ não mexido.
- Revisar: close do controle no play (44–45) com manga cobrindo parte; careta sem língua (desliguei, ficava solta).

## Rodada 3 — mão/controle, braço, bule (fix-mao)
- Dedos maiores: `criaPersonagem3D(..., { dedos: 1.45 })` só no Tito desta cena (opção nova em base/personagem-3d.js, padrão 1 = outros shorts iguais).
- Controle na mão direita (sentado 3–11,5, chão→mão 43,5, play 44,5, cozinha até o bolso 56,1): `M_MAO` girado 180° — costas na palma, botões/⏸ para cima, ponta para a frente (dedos), dedos fecham por baixo/lados (fechaDedos).
- Deitado (0,9–1,25 pega; 60,0–60,9 devolve): `M_MAOE` novo — punho fechado no controle, ponta saindo por cima, ⏸ virado pro rosto/câmera; desliza mesa↔mão sem pulo. Polegar esquerdo é restaurado a cada quadro (loop 64,2 = 0 conferido, diferença zero).
- Braço direito do Tito com o controle (45,2–55,3) afastado do tronco (não entra mais no pijama).
- Neide: bule acompanha a mão (alça na palma) e os dedos fecham na barra da alça (`buleBarra`, invisível) antes/durante/depois do play; solta em 46,2–46,9 indo pra mesa.
- Folha: `rascunho/fix-mao.png`. som/ não mexido. Revisar: polegar exatamente sobre o ⏸ no close 7,3–8,6 (às vezes fica atrás do controle).

## Rodada 4 — notas do Estúdio (fix-notas)
1. 7,05: sentado (3–11,5) a mão direita gira (`GRIP.giro -1`, `M_MAOS`), controle de face pra cima, dedos fechando na lateral, polegar no ⏸ (7,2–8,6). Depois de 43,5 continua `M_MAO`.
2. 21,95: careta — cotovelo esquerdo vai pra trás (`poloL`) + ponto intermediário 20,62; não entra mais no bule.
3. Neide congelada: pupila calculada de um ponto fixo (`NEIDE_CAMF`) entre 8,2 e 44,5 — não mexe nos cortes.
4. 25,5–27,2: ponta do indicador encosta na gota (`TOQ_FIX`, ajustado numericamente; gota parada).
5–6. Chão: controle caído ao lado da perna direita (`CHAO_CTRL` novo), braços procurando por fora das pernas (cotovelos pra fora), mão com o controle 44–49 por fora do joelho.
7. 59,1–60: mão esquerda sai pela borda perto do rosto; mão direita escondida sob a coberta enquanto deitado.
8. Chamada "VOCÊ APERTARIA O BOTÃO? / COMENTA: SIM ou NÃO ▼" (`#com`, balão vermelho), 57,5–62,3 com pulinho e fade; seta em CSS.
- `personagem-3d.js` agora devolve `bracos` (só leitura). Quadro 64,2 = 0 conferido (diferença zero). Folha: `rascunho/fix-notas.png`. Estúdio remontado. som/ não mexido.

## Rodada 4b — cobertor (fix-cobertor)
- A coberta agora segue um mapa de altura do corpo REAL do Tito (`mapaCorpo`/`alturaCorpo`: vértices em mundo, sem cabeça, braço esquerdo e controle), calculado depois da pose final de cada quadro (57,5+ e 0–3). Nada do corpo atravessa o tecido.
- Borda da coberta no peito (`c = .79`), braço esquerdo sempre por cima da borda; descanso 61,7–62,5 em `BRACO_FORA` (fora, não mais 'rest' sob o tecido). Rolo escondido nesses trechos.
- Quadro 64,2 = 0 conferido (diferença zero). Folha: `rascunho/fix-cobertor.png`.
