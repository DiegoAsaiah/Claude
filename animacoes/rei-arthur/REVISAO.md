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

## Parte 2 (cena02-parte2.html, 41,8 s)

Batidas: b1 0 · b2 4,0 · b3 7,8 · b4 10,8 · b5 15,8 · b6 18,8 · b7 22,2 · b8 28,8 · b9 32,2 · b10 37,6 → fim 41,8.
Detectores: checa-colisao 41 achados → 0; checa-velocidade → 0.
Correções principais: pedras/juncos da margem removidos do lago só neste arquivo (caminho do Merlin); Dama recuada para z −2,25 (o chão do lago vai até z −2) e começa submersa (não surge do nada); palmas da Dama e Excalibur do Arthur trazidas para o alcance (folga 18 cm → 0); soltura da espada sem quatRelax (tranco 77 m/s²); cadeiras com assento baixo e encosto atrás + cavaleiros 6 cm para fora (coxas atravessavam); ordem do salão: Arthur posicionado antes dos que olham para ele (alvo do ombro com 1 quadro de atraso); câmeras: reação do Arthur menos apertada, close da Guinevere pelo lado livre (a cabeça do Arthur tapava).
Especialistas (mãos → corpo → movimento → olhos) aplicados por mim; folha de contato nova e closes a 1280 px conferidos.
Em aberto: tiara (mundo.js) de lado parece um palito; chão do lago (mundo.js) avança até z −2.

## Parte 4 — traição, Camlann, Excalibur, Avalon (cena04-parte4.html, 39,1 s)

Batidas: b1 0 (Mordred pega a coroa) · b2 6,5 (close sorriso) · b3 9,5 (Camlann aberto) · b4 13,3 (golpe/ferida) · b5 18,7 (Excalibur entregue) · b6 23,1 (arremesso, mão da Dama) · b7 28,1 (barco) · b8 34,1 (velho no lago + cartão COMENTA, sem tela final).

**Detectores.** 1ª rodada: colisão 5, velocidade 8. Final: **colisão 0, velocidade 0**.

**Mãos.** Pega da coroa pelas laterais (palma para o centro); almofada estreita e mais alta (mãos entravam no estofo); pegas do velho e do cavaleiro separadas (+5,5 / −7,5 cm) e c0 do velho subido (vão de 15 cm → 0); peso do giraMao nunca 0 (com 0 a mão voltava à orientação do rig num quadro — tranco no cotovelo).
**Corpo.** Mordred afastado do trono (pernas no assento), agacha .3; Mordred cai sentado só depois de soltar a espada com calma (antes voltava ao descanso num quadro).
**Movimento.** b1 de 5,9 → 6,5 s para soltar a coroa (lado → ombro → descanso em 1,45 s); arremesso: preparo mais longo, alvos dentro do alcance (IK travado dava tranco), follow-through até descanso em 1,6 s; brilho da Excalibur sempre visível (sem "aparece de repente"), parado na mão da Dama até a pega.
**Olhos.** Arthur olha o flanco antes de pôr a mão; velho olha a água e depois a câmera no cartão.
**Close-ups 1280 px / folha.** Conferidos b2, b4, b6 (inserto da mão), b7, b8. Resíduo: b3 abertura de Camlann é plano geral vazio por 1–2 s (estabelece o lugar; exércitos entram em b4) — o Asaiah pode pedir mais figuras.
**mundo.js:** nenhuma mudança necessária (salão, Camlann, coroa, mão da Dama, barco ficam em fonte-cena04/c04_mundo.js).

## Revisão geral — mãos (todas as partes)

Antes: tiara (mundo.js) refeita — aro assentado na cabeça (y .125, raio .2, mais alto atrás), ponta pequena na frente e pedra; conferida em P2 (b8) e P3 (b1, b2, b6); a Guinevere não aparece na P4. P4 b3: plano mais aberto (Arthur e Mordred inteiros) + exércitos ao longe (4 fileiras por lado, instanciados, lanças e estandartes que ondulam) — o campo vazio de 1–2 s sumiu. Som: `escudo` da P3 em b8+3,2; sons.py re-rodado com os tempos reais das 4 partes, pico sob fala −12,5 dB nas 4.

Método novo: medidor palma→eixo do cabo (distância do centro da palma à linha do cabo, a cada 0,25 s em todas as partes; normal ≈ 3–4 cm) + lupa (câmera a 1 m da mão, de frente e de lado, 720×1280).
- **P1 b1 (0–8 s, global 12–20): Arthur velho NÃO segurava a Excalibur** — palma a 14 cm do cabo, a mão sumia dentro da manga. Causa: alvo do cabo baixo demais (y .09 do chão, sentado), o IK parava no limite em silêncio (o contato com max .09 deixava passar). Cabo subido e trazido para perto (local .25, .86, .32): palma a 3,9 cm, dedos fechados no cabo; de quebra a espada aparece mais no gancho.
- Resto conferido e explicado: P1 cavaleiro e Arthur jovem com mão longe do cabo só no alcance/soltura (intencional); P2 mão esquerda da Dama fica sob a LÂMINA (espada deitada nas duas mãos, contato `dama-lamina-E` medido); P4 velho/cavaleiro longe só depois de soltar na entrega.
Detectores finais: P1 0/0 · P2 0/0 · P3 0/0 · P4 0/0 (colisão/velocidade).

## Revisão geral — corpo, movimento, olhos, revisor (regra de economia de tokens: só quadros apontados)
- **Corpo:** checa-colisao 0 nas 4 partes depois das mudanças (cabo do velho mais alto não encosta no joelho; exércitos ao longe em z ≤ −3,6, fora da luta). Nada a corrigir.
- **Movimento:** checa-velocidade 0 nas 4 partes; bandeiras/fileiras de Camlann só ondulam (sem salto). Nada a corrigir.
- **Olhos:** varredura numérica a cada 0,5 s nas 4 partes: nenhuma matriz NaN (pupila sumida = 0). Closes não re-renderizados (nenhum detector apontou).
- **Revisor (curto):** quadros novos conferidos: P1 b1 (mão no cabo, espada visível), P4 b3/b4 (Arthur e Mordred inteiros + exércitos). Em aberto: b4 de frente da P3 (rosto da Guinevere quase de perfil, já anotado); exércitos ao longe são formas simples (lêem bem no plano aberto; no b4 aparecem maiores ao fundo); revisão a 1 fps completa e voz × boca não feitas nesta passada.
- Detectores finais: P1 0/0 · P2 0/0 · P3 0/0 · P4 0/0.
