# Passagem · Short Tesouro (animação) — 24/12
- cena.html = short inteiro 0–80 s (renderAt/pronto, 1080x1920). Loop: 80 = quadro 0 (cama, mesmo enquadramento F0).
- Personagem ORIGINAL "Capitão Rasgo" (design/ op. 2): camisa amarela com gola e botões (sem bolso canguru/cordões), remendos, cinto com 4 bolsinhas e fivela, chapéu de areia com copa larga (cobre os cachos), cicatriz, punho de couro. Cenários próprios; nada copiado de jogo.
- Tito de pijama listrado deitado (cena Q, 0–2,9 e 74–80); moeda brilhando no criado-mudo só no fim.
- Planos: lista PLANOS (t0, cenário, câmera). Cenários: Q quarto, A penhasco/cipó/plataforma, B ponte, C porta dos discos, D placas+pêndulos, E espelhos, F baú, G fuga (bola, grade, rio).
- Falas: tabela FALAS (início, duração medida em voz/todas.pcm; offsets no pcm comentados acima). Ajustar só ali: boca e legendas seguem.
- Chamada SIM/NÃO 66,0–73,4. Título 0–2,85. Flash branco no corte 2,75–3,25.
- Rascunho: rascunho/rascunho.mp4 (540x960, 10 fps) + folha-1..4.jpg (a cada 0,5 s). Vídeo final NÃO exportado.

## Pontos fracos (próximo agente / revisão)
- Escalada 7–11,5: câmera de cima/de costas, chapéu esconde o rosto; reação da pedra pouco legível. Refazer câmera lateral baixa.
- Ombro/close da porta 25–27 e espelhos 44–51 ainda muito de costas; feixe de luz passa na frente do rosto em 48.
- Pés na escalada não tocam a parede; ponte: mãos na corda ok, saltos simples.
- Luz dourada do baú forte (pele alaranjada 56–63), já reduzida uma vez.
- Corte para cama em 74 sem Tito "acordar assustado" bem marcado; conferir loop 79,9→0.
- Som não feito (vozes em voz/todas.pcm).

## Fix 1 (pedido do coordenador) — 24/12
- FALAS com durações de voz/falas.json (t06 começa 29,95; t11 72,45 para terminar antes do corte 74).
- Escalada: corpo 3/4 (PI+.5), mais perto da parede (pés quase encostam), câmeras laterais baixas do lado do rosto.
- Porta 25–27,7 e após 31,75: corpo virado para a câmera da direita; planos 25,15 e 26,7 refeitos. Espelhos: virado para a câmera (M1 PI-.75, M2 PI+.6), novo plano 50,55 em M2; feixe fica abaixo/atrás do rosto.
- Luz do baú .35 (pele normal). Acordar 74: Tito senta de susto (braços abertos, boca aberta), deita de novo 78,4–79,2, olhos fecham 79,2 → quadro 0. Câmera do fim segue a cabeça e volta a F0.
- Ainda fraco: escalada continua com braço na frente do rosto em parte; dardos (27,0–27,7) ainda de costas; pés não tocam exatamente as agarras.
