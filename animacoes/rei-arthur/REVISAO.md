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

## Parte 3

Arquivo: fonte-cena03/c03.js (monta.sh → cena03-parte3.html), 29,2 s (tempo da página 0–29,2). Cenários (jardim, salão, Távola em 2 metades, tochas) ficam no c03.js; mundo.js não foi mexido.
Batidas: b1 0 (jardim, de mãos dadas) · b2 4,4 (close Guinevere, g01) · b3 7,0 (Arthur sai do vão escuro; close duro 8,6) · b4 9,6 (olham → susto, soltam as mãos) · b5 11,2 (l01; Lancelot foge 13,15–14,6) · b6 14,6 (rainha entre guardas; Arthur vira o rosto 17,9–18,6) · b7 19,6 (Lancelot entra pela porta; Távola racha 22,0, metades se afastam 22,5–24,0) · b8 24,4 (filas; choques 25,4 · 26,2 · 27,6, lâminas cruzadas até o fim).

### Detectores
- 1ª passada: colisão 15 · velocidade 7. Depois: **colisão 0 · velocidade 0** (cena inteira, 24 cortes declarados).

### Especialista mãos
- Mãos dadas: uma função (`maosDadas`) para as duas mãos (dele palma para cima, dela por cima); medidor com máx. 5 cm (a palma de cima apoia na de baixo).
- `giraMao` com peso nunca 0 (com 0 a mão voltava à orientação do rig num quadro, 11,1).
- Tochas dos guardas e espadas da luta com contato por função (`alvoTocha`, `alvoEsp`).

### Especialista corpo
- Lancelot soltava a mão passando pelo próprio tronco (10,6–13,2): solta para a frente da coxa e fica ali até sair do quadro; o gesto de braço aberto no salão foi tirado (21,4).
- Arthur no trono: grupo mais alto e para a frente (coxas no assento). Fileiras da luta afastadas da Távola. Moitas fora do caminho da fuga.
- Lancelot começa no vão da porta (não atrás do plano "noite lá fora").

### Especialista movimento
- Fuga em uma reta só (antes parava num nó do caminho); passos com arranque/parada suaves (`passoAmp` × sm).
- Golpes: antecipação para o lado de fora (para trás o antebraço raspava o queixo), volta termina antes do golpe seguinte; 3º choque passou de b8 2,9 para 3,2 (**re-rodar sons.py: `escudo` em b8 2,9 → 3,2**).
- No susto: primeiro a cabeça (0,5 s), depois soltam as mãos, só então viram o corpo para o Arthur.

### Especialista olhos
- Trocas de alvo por `mixV`; b2 olha esquerda/direita com chaves suaves; ninguém pisca em esforço; closes conferidos a 1280 px (b2, b3, b4, b6).

### Em aberto
- Tiara da Guinevere parece flutuar acima do cabelo (posição em mundo.js, comum: não mexido).
- b4 de frente: o rosto dela fica quase de perfil ao olhar para o Arthur; o rosto aparece de frente no contraplano do b5.
- Revisor-asaiah ainda não passou; som da P3 precisa ser re-rodado com os tempos finais.
