# Passagem · Short Invisível
- Plano aprovado pela revisão e pelo dono (loop B+C aprovado). Duração 37,5 s.
- teste-loop.html = quarto + Tito pijama + batidas 13 e 1 (base para a cena inteira).
- Fraquezas a corrigir (pedido do dono): Tito parece sólido → mais transparente + brilho na borda (rosto/pupilas legíveis);
  batida 13 com 3,5 s e antecipação no pulo; manga parece tubo; coberta quadrada; pijama com botões/gola de pijama (sem bolso canguru); chinelo de verdade;
  evitar "pulo" quando a coberta cobre a cabeça (~2,15 s do teste).
- Tito = opção 2 do Short Botão.
Página de escolha de sons: https://claude.ai/artifact/RcQWExZYQ6bwAANA5GhLTb (slug c74cd840-a425-4f7c-b91e-8f22a287b022)

## Estado (animação, cena inteira) — 24/12
- cena.html = short inteiro 0–37,5 s (renderAt/pronto, 1080x1920). Loop: quadro 37,49 = quadro 0 (FECHADO), só despertador+título entram no 0.
- Feito: corpo translúcido com brilho de borda (shader "fantasma"), pijama de botões (gola/lapelas, vista, 4 botões, bolsinho; sem bolso canguru/cordões), chinelos de verdade (sola+tira), manga com dobras e mão translúcida,
  coberta com borda arredondada/dobras/barra ondulada, volume do corpo maior (nada atravessa), B13 3,5 s com corredor + antecipação (agacha) antes do pulo.
- Banheiro: espelho (Reflector) reflete só pijama/escova/chinelos; contraplano "de dentro do espelho" (parede some) para as reações. Cozinha: Neide, mesa xadrez, xícara com vapor, jornal "GENTE SUMINDO!", relógio, geladeira com ímãs, janela com planta. Portas iguais em todos os cômodos.
- Rascunho: rascunho/rascunho-completo.mp4 (540x960, 15 fps) + folhas (quarto, banheiro, cozinha, geral).
- Pontos fracos ainda: Neide tira/põe óculos com mão na têmpora (pose meio dura); mãos do Tito quase somem (só punho escuro); olhos aparecem através da nuca quando ele está de costas (efeito da transparência); jornal na mão do Tito não encosta 100% nos dedos.

## Correções da REVISAO_RASCUNHO (subagente de animação) — duração 37,5 s e loop mantidos
- 34,9 creme: câmera do plano do quarto seguia a posição do Tito do quadro anterior (corredor); agora usa a posição calculada (xT).
- Olhos pela nuca: rosto (tCab, malhas opacas) com renderOrder 2, depois da máscara de profundidade da cabeça.
- Banheiro 5,0–8,4: Tito girado 3/4 (PI-.85) e câmera ao lado da pia (f 62→58): rosto real visível; espelho segue só com pijama.
- Corredor 34,0: começa mais longe (z -1,1 → -3,6).
- Neide some de fato: olhos, pupilas, boca e cílios do rosto também entram no sumiço (29,8–31,3); fica roupão + bobs.
- Piscadela: novo plano fechado na Neide 29,0–29,8; aberto a partir de 29,8.
- Mãos: material próprio mais opaco (maoT) + contorno .75. Ponta dos pés na entrada da cozinha (passo lento, calcanhar alto).
- Tito na cozinha virado mais para a câmera (-.85). Neide: uma mão só pega os óculos (20,05–20,8 e 25,6–26,55); vira o rosto para a xícara em 18,45.
- Olhar recentrado em 2,5; jornal encostado nos dedos; cabeloFundo com fantasma mais escuro.
- Pendente: som; plano do corredor ainda de costas (fuga), conferir na revisão.

## Fix 3 (Revisão 2) — 24/12
- A: a partir de 29,8 (corte para o aberto) os óculos ficam no lugar do rosto (altura dos olhos), escala 1,35, até o corte 32,5; não caem mais para a gola.
- B: a partir de 29,8 a cabeça da Neide volta ao centro (faceX 0, roll 0) → bobs centralizados sobre a gola, alinhados com os óculos.
- C: banheiro 5,0–8,4 câmera mira mais à esquerda (BX-.45): rosto inteiro, dedos claros aparecem; punho ainda um pouco escuro.
- Rascunho refeito (540x960, 15 fps, 563 quadros) + rascunho/fix3-folha.png (5,5 7,0 8,0 30,5 31,0 31,5 32,0 32,4).

## Fix 4 — 24/12 (tempos e loop mantidos)
- Cozinha (plano 'K'): transparência por cômodo no renderAt. Pele a .2→.02 com borda forte azul-clara (#7fdcff, ra 1,0), cabelo a .3→.1 (borda .8), cabelo de fundo .55→.12, mãos .42→.22; rosto/pupilas e pijama opacos. Outros cômodos voltam aos valores antigos.
- Banheiro 5,0–8,4: mancha escura no punho era o contorno (BackSide) do antebraço/manga visto de ponta; escondido só perto da mão direita nesse trecho; contorno da mão .2.
- Ressalva: pele translúcida sobre parede amarela ainda puxa para amarelo (é a parede atravessando); a borda azul é o que agora separa o Tito do fundo.
- Folha rascunho/fix4-folha.png (6,0 16,0 20,0 26,0 33,0); rascunho-completo.mp4 refeito (540x960, 15 fps, 563 quadros). 1080p NÃO gerado (aguarda dono).
