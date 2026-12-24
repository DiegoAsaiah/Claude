# REVISÃO DO RASCUNHO · Invisível (cena.html, 0–37,5 s)
**Veredito: REPROVADO. Corrigir os itens de prioridade alta e enviar para revisão de novo.**
Quadros próprios (base/captura.mjs, 540x960): rascunho/revisao-folha.png (44 tempos: 0 / 0,3 / 1,2 / 1,7 / 2,5 / 3,5 / 4,6 / 5,0 / 6,5 / 8,0 / 8,4 / 9,3 / 10,2 / 11,0 / 12,4 / 13,6 / 14,5 / 15,5 / 16,9 / 17,3 / 18,0 / 18,8 / 20,4 / 21,8 / 22,6 / 23,8 / 24,9 / 25,5 / 26,6 / 27,8 / 28,5 / 29,0 / 29,3 / 30,5 / 31,8 / 32,5 / 33,4 / 34,0 / 34,5 / 34,9 / 35,6 / 36,4 / 37,0 / 37,4) + conferência 34,8–35,0.

## O que está bom
- Loop: 37,4 bate com 0,0 (cama, coberta, despertador, luz). Título entra só no 0. Aprovado.
- B1: braço de pijama desliga o despertador e é legível. B2: bocejo, espreguiçar e chinelos andando funcionam.
- B4–B6, closes no espelho (9,3–13,6): olhos juntos, olhar espelho → mãos → câmera lê bem. Espuma na boca ajuda. Arregalar 10,2–11,0 bom.
- Jornal "GENTE SUMINDO!" legível (18,0 e 28,5). Cozinha com mundo completo (relógio, geladeira, janela, xícara com vapor).
- Virada 25,5–27,8: Neide tira os óculos e olha para ele. Close do Tito 28,5 boa reação.

## Problemas (por segundo)
1. **34,9 s — ALTA.** Quadro inteiro creme (câmera dentro da parede/porta no 1º quadro do plano do quarto). Aparece 1 quadro "branco" no meio da fuga. Corrigir a posição inicial do plano 34,9 (ABERTO + segue) para ficar dentro do quarto.
2. **5,0–8,4 s — ALTA.** Tito de costas na pia: os olhos (círculos brancos com contorno) aparecem através da nuca e do cabelo, parecendo óculos na nuca. Desligar/atenuar olhos, boca e sobrancelhas quando a face não está para a câmera (depthTest/ordem de render ou esconder pelo ângulo), ou girar a câmera para ver o rosto pelo espelho.
3. **5,0–8,4 s — ALTA.** Espelho: o reflexo mostra só o pijama (certo), mas o Tito real ocupa a borda esquerda cortado e o rosto dele não é visto em nenhum momento antes de 8,4. Plano pede escova "meio aberto" + rosto: deixar o rosto do Tito legível (enquadrar de 3/4 ou mostrar o rosto real ao lado do espelho).
4. **34,0 s — ALTA.** Primeiro quadro do corredor: Tito colado na câmera, cabelo atravessando o rosto e linha vertical cortando a cabeça; rosto ilegível. Começar com ele mais longe (como em 34,5).
5. **29,0–31,8 s — ALTA.** Neide quase não some: em 31,8 ainda se vê cabelo, bobs e rosto rosados. Plano: até sumir, ficam só roupão, bobs e óculos. Levar a opacidade dela a ~0 no rosto/mãos até 31,5 e segurar 0,6 s com só a roupa flutuando antes do corte.
6. **29,0–31,8 s — MÉDIA.** Plano aberto: Neide pequena e no canto; a piscadela (29,15–29,65) não lê no celular. Fazer a piscadela num plano mais fechado nela (ou manter o plano de 25,5 até 29,7).
7. **9,3–13,6 s e 33,4 s — MÉDIA.** Mãos do Tito são só manchas escuras (punho/manga). Na cena das mãos ("olha as mãos") a mão translúcida precisa de contorno e dedos visíveis; subir opacidade da mão ou brilho de borda.
8. **14,5–17,3 s — MÉDIA.** Entrada na cozinha: Tito chega andando normal (não na ponta dos pés) e a 16,9–17,3 está de costas/perfil com o rosto escondido no gole; os olhos aparecem pela parte de trás da cabeça (mesmo problema do item 2).
9. **20,4 s — MÉDIA.** Neide com as duas mãos na têmpora para pôr os óculos: pose dura (já anotada). Usar uma mão pegando os óculos da corrente.
10. **18,8 s — MÉDIA.** Neide olha a xícara mas a xícara está atrás/à direita dela, longe; o olhar parece para a câmera. Conferir que os dois olhos apontam para a xícara.
11. **2,5 s — BAIXA.** 1º quadro do plano aberto: Tito já sentado com olhar para baixo; ok, mas a pupila está colada no canto (quase vesgo). Recentrar o olhar no 1º quadro.
12. **24,9 s — BAIXA.** Jornal na mão do Tito não encosta nos dedos (visível no close 28,5 também: o jornal flutua à frente da mão).
13. **36,4 s — BAIXA.** Tito deitado: só o pijama horizontal, cabeça quase invisível; aceitável, mas a coberta ainda está longe. Ok no ritmo.
14. **Cabelo — BAIXA.** Fios ok no Tito; no plano aberto da cozinha virou massa clara. Escurecer o fundo raspado (cabeloFundo) para ler.

## Ritmo
Sem trechos corridos. Ponto arrastado leve: 5,0–8,4 (3,4 s de escovar de costas sem rosto) — com o item 3 corrigido fica bom. 29,0–32,5 longo sem a Neide sumir de verdade (item 5 resolve).

## O que FALTA
- Rosto do Tito no banheiro antes da descoberta; Tito na ponta dos pés na cozinha.
- Neide sumindo de fato (só roupão/bobs/óculos) com brilho.
- Som ainda não montado (despertador, torneira, tlec, tlim, gole, farfalhar, tique-taque, brilho, plof, passos) — conferir na próxima etapa.

---
# Revisão 2 (após correções do PASSAGEM)
**Veredito: APROVADO COM 1 CORREÇÃO ALTA (óculos da Neide no fim). Resto pode seguir para som.**
Quadros próprios (base/captura.mjs, 540x960, ESTILO=det): rascunho/revisao2-folha.png (36 tempos: 0 / 1,2 / 2,5 / 5,0 / 6,5 / 8,0 / 8,4 / 9,3 / 11,0 / 12,4 / 13,6 / 14,5 / 15,5 / 16,9 / 17,3 / 18,0 / 18,8 / 20,4 / 24,9 / 25,5 / 26,6 / 28,5 / 29,0 / 29,3 / 29,6 / 30,5 / 31,3 / 31,8 / 32,5 / 33,4 / 34,0 / 34,5 / 34,9 / 35,6 / 36,4 / 37,4).

## Status dos 14 itens
1. 34,9 quadro creme — **ok** (quarto inteiro, Tito na porta).
2. Olhos pela nuca 5,0–8,4 — **ok** (não aparecem mais).
3. Rosto no banheiro 5,0–8,4 — **ok, com ressalva**: rosto 3/4 legível (olho, bochecha, espuma), mas cortado na borda esquerda e a mão/escova tapa o 2º olho. Aceitável.
4. Corredor 34,0 — **ok** (longe, inteiro no quadro).
5. Neide some 29,8–31,8 — **ok** (fica só roupão + bobs), mas ver problema novo A.
6. Piscadela em plano fechado 29,0–29,8 — **ok** (29,3 lê muito bem).
7. Mãos — **ok** em 9,3/12,4/33,4 (contorno e dedos translúcidos). Em 5,0–8,4 a mão na boca ainda é mancha escura (baixa).
8. Ponta dos pés / rosto na cozinha 14,5–17,3 — **ok** (rosto visível no gole, sem olhos na nuca; ponta dos pés discreta mas passa).
9. Neide pega óculos com uma mão 20,4 — **ok** (uma mão; ainda perto da têmpora, aceitável).
10. Olhar para a xícara 18,8 — **ok**.
11. Olhar 2,5 — **ok**.
12. Jornal nos dedos 24,9 / 28,5 — **ok** (dedos atrás do papel, encostados).
13. Tito deitado 36,4 — **ok** (baixa, mantido).
14. Cabelo no plano aberto — **ok** (fios leem).

## Problemas novos
A. **30,5 → 31,3 s — ALTA.** Óculos da Neide: em 30,5 estão no rosto; em 31,3/31,8 caíram para a altura do peito (na gola do roupão), pequenos, quase não leem, e desalinhados dos bobs (bobs flutuam bem mais alto e à esquerda). O plano pede roupão + bobs + ÓCULOS flutuando no lugar da cabeça. Manter os óculos na altura dos olhos (entre os bobs e a gola) até o corte em ~32,5.
B. **31,3–31,8 s — BAIXA.** Bobs deslocados para a esquerda do roupão (quase na janela); centralizar sobre a gola.
C. **34,0 s — BAIXA.** Linha vertical do batente ainda atravessa a cabeça translúcida (efeito da transparência; aceitável).

## Pendência do corredor (34,0)
Decisão: **aceitável de costas.** É fuga; o rosto acabou de ler forte no close 32,5–33,4 (susto) e volta a ler em 35,6 entrando no quarto. Braços para cima + correr de costas comunicam a ação. Não precisa de quadro de rosto extra (adicionaria tempo num trecho que deve ser rápido).

## Ritmo
Nenhum trecho corrido ou arrastado. Banheiro 5,0–8,4 ficou bom com o rosto. Loop 37,4 = 0,0 confere.
