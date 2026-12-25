# Revisão — Rei Arthur

## Parte 1

### Detectores
- Antes: colisão 1 (cabo-E 32,33–32,80) · velocidade 3 (28,97 mãoE 3,36 m/s; 29,2 cotovelos 42 m/s²; 41,73 cotoveloE 47 m/s²).
- Contatos trocados de caixa (Object3D) por função `t=>ponto`: apareceram folgas reais escondidas (vassoura, cabo da espada).
- Depois: colisão 0 · velocidade 0 (cena inteira, 0–51,7 s).

### Especialista mãos
- giraMao com orientação inicial estável (`quatRelax`): a mão virava num quadro (28,97).
- Arthur mais perto da pedra (z −0,30): o IK batia no limite e o cotovelo parava seco (29,2).
- Pega levantada na frente do peito (curva Bezier), saída da pedra mais baixa: antebraço não raspa o queixo.
- Ao baixar, a mão esquerda solta em 1,4 s (fora de alcance → cotovelo pulava); tirado o arco extra que dava arranque em 42,4.
- Vassoura mais perto e mãos com contato por função: as mãos flutuavam e a caixa escondia.

### Especialista corpo
- Cabeça acompanha a espada subindo (queixo para cima), saída para o antebraço; agachar 0,25 → 0,34 para puxar.
- Cavaleiro na pedra em z −0,36 (alcance).

### Especialista movimento
- Merlin para mais cedo (b9+1,1), novas posições: não fala de costas e não bate no cav1.
- Zero velocidade/arranque acima do limite.

### Especialista olhos
- BUG: pupilas NaN de 20 s em diante (chamada `mixV` sem a duração → olhos brancos). `mixV` agora tem `d=.5` padrão.
- Arthur olha a lâmina (30 cm acima do cabo), não o cabo colado ao rosto.

### Revisor
- Rodada 1: olhos brancos (→ olhos), Excalibur pouco visível no gancho (→ câmera/objeto: espada na frente do joelho), legenda voltava à 1ª página (mundo.js), close b7 com rosto atrás da legenda (câmera mais baixa, fov 50).
- Rodada 2: folha 1 fps conferida; pupilas, contatos e quadros ok. Passou.
- Em aberto: no 42 s o Merlin entra de costas por um instante (entrada; aceito). Voz × boca não conferida com o áudio final (outro agente faz o som).
