# Revisão da parte 8 (cena09-parte8.html) — rodada 1

**Veredito: REPROVADO** — 1 bloqueia, 4 médio, 2 leve.
Tempos: t da página (G = 739,97 + t). Quadros próprios: 1 fps na parte toda + 4 fps no copo (23,5–31), porta (38,5–42), aperto de mão (68–77) e gancho (80–86,3); comparação com o fim da parte 7.

1. **t 23,5–30,5 (G 763,5–770,5) · bloqueia** — No plano aberto o copo tem ~10 px a 640x360 (menor que o celular ao lado). O poder voltando, que é o momento-chave da parte, não lê; o animador já desconfiava. Correção: cortar para um insert do copo (como o close de t 31–33) por ≥ 1,5 s enquanto ele sobe e treme, ou empurrar a câmera até a mesinha ocupar ~1/3 do quadro. Não aumentar o copo (escala quebra a continuidade com a parte 6).
2. **t 52–80 (G 792–820) · médio** — Caio de moletom laranja vivo; no fim da parte 7 ele usa jaqueta vermelho-escura com calça escura. O plano diz "mesma roupa da parte 7". Correção: usar as mesmas cores/roupa da parte 7 (seca).
3. **t 72,5–76 (G 812,5–816) · médio** — Aperto de mão: o Caio fica de topo de cabeça/cabelo para a câmera e o Téo de perfil; os "sorrisos pequenos" da decisão 1a não se veem. Correção: câmera 3/4 com os dois rostos legíveis no aperto e um close curto (≥ 1 s) dos sorrisos depois de levantar.
4. **t 78–80 (G 818–820) · médio** — A Lara na porta fica escondida atrás do Téo (só uma faixa amarela); o público não vê ela sorrindo. Correção: Lara um passo para o lado (fora da silhueta do Téo) ou contraplano curto dela sorrindo.
5. **t 62,5–72,5 (G 802,5–812,5) · médio** — Close do Téo de 10 s quase parado, rosto meio virado; na fala emocional (g53) falta expressão mudando (raiva → cansaço → lembrança). Correção: rosto em 3/4 para a câmera e 2–3 mudanças de expressão/olhar no ritmo da narração.
6. **t 38,5–41,5 (G 778,5–781,5) · leve** — No plano aberto o Vargas no batente tem ~20 px; a batida com os nós dos dedos não lê. Correção: enquadrar mais perto da porta ou insert da mão batendo (≥ 0,8 s).
7. **t 81–86 (G 821–826) · leve** — O "dedo" do Téo no play é um bastão branco reto, sem forma de dedo/mão. Correção: ponta arredondada, unha e mão/punho entrando pela borda.

## Conferido sem problema
- Abertura no preto, pálpebras em 2 tentativas, luz do teto entrando em foco.
- Cabelo preto o tempo todo; azul só quando o copo sobe e volta.
- Monitor atrás da mesinha, bip/batimento sobe no b6 (72 → 104) e desce.
- Vargas tira os óculos antes da fala e não entra no quarto.
- Aperto de mão depois do g53: mão abre, Caio olha, segura e levanta com peso, mãos juntas sem folga nem atravessamento; tapinha no ombro.
- Gancho: celular na mesinha ao lado do copo, tela "Dra. Helena enviou um vídeo" > 1,2 s, play, termina no preto (G 826,31). Helena não aparece (3a).

---
# Rodada 2 (commit 98bbad6)

**Veredito: REPROVADO** — 1 bloqueia, 1 médio, 1 leve. Os 7 itens da rodada 1 estão resolvidos; o que reprova é novo (não conferido na rodada 1 — falha minha: olhei os closes do Téo a 320 px e li o anel como estilo do olho).

Rodada 1, conferida em quadros próprios: 1 insert do copo (t 25–30) lê bem · 2 Caio com jaqueta vermelho-escura igual à parte 7 · 3 aperto em 3/4, os dois sorrisos legíveis (t 74–76) · 4 contraplano da Lara (t 79,5) · 5 close do g53 muda de expressão · 6 insert da mão do Vargas batendo (t 39–41) · 7 mão com dedo de verdade no play. Tudo ok.

8. **Todos os closes frontais do Téo: t 16–18, 26–29, 33–37, 63–72 (G 756–758, 766–769, 773–777, 803–812) · bloqueia** — Tem um anel/disco claro em volta do olho direito dele (o curativo?). Em t ≈ 26–28 ele vira um disco branco grande em cima do olho. Parece bug (monóculo) e fica justamente nos closes de emoção. Correção: o curativo vira um retângulo pequeno cor de pele/branco sobre a ponte do nariz (≈ 1/5 da largura do olho), sem cobrir o olho; tirar o anel. Conferir em todo close.
9. **t 79,5 (G 819,5) · médio** — No contraplano novo da Lara o cabelo cobre metade do rosto e ela está cortada pela borda; o sorriso não aparece. Correção: câmera mais aberta e mais para a frente dela, rosto 3/4 com boca visível, ≥ 1 s.
10. **t 52–80 (G 792–820) · leve** — Corredor sem continuidade com o da parte 6 (b8): lá paredes cinza, rodapé escuro, porta de madeira com vidro fosco e o bebedouro; aqui é todo branco, sem bebedouro. O plano pedia "o corredor da parte 6, agora de dia". Correção: reaproveitar rodapé, porta de madeira e o bebedouro, só clareando a luz. O copo de plástico bate com o da parte 6 (ok).

---
# Especialistas (mãos → corpo → movimento → olhos) · correção dos detectores (25/12)
Tempos: t da página (G = 739,97 + t). Os tempos aprovados das batidas não mudaram (MIN/FO/POS/AP/LA iguais).

## Especialista mãos
- **t 39,5 (G 779,5) Vargas bate na porta**: os nós iam 8 cm dentro do batente. Alvo `BATE_X/BATE_Z` na face de fora do batente (z 3,06 + folga), aproximação pela frente. Quadros a 1280 px: os nós encostam no batente sem entrar.
- **t 42,4–42,8 (G 782,4–782,8) óculos**: o braço ia do descanso ao rosto em 0,3 s (salto de 0,24 m) e o antebraço passava pela haste dos óculos. O alcance agora começa em b8 2,25 (≥ 0,5 s), a mão pega pela frente (`cabV (-.07,-.03,.38)`) e a volta dura 0,65 s. Os óculos continuam saindo em b9 0,45.

## Especialista corpo
- **t 75,1–75,8 (G 815,1–815,8) Lara atravessa a folha da porta**: ela começava atrás da folha. O caminho agora começa no quarto, do lado aberto da folha, `LARA_CAM=[[1.95,-1.95],[.95,-2.0],[.7,-1.55]]`, e passa reto pelo meio do vão.
- **t 76,1–77,0 (G 816,1–817,0) canelas nas caixas**: o rodapé do corredor passava pelo vão da porta. Agora ele é cortado em z −2,54…−1,46. O braço que batia no batente sumiu com o caminho novo.

## Especialista movimento
- **t 71,9 e 73,27 (G 811,87 / 813,24) braço do Caio**: `P.armL=[[0,...]]` foi trocado por chaves interpoladas (joelho → chão em 0,4 s, chão → descanso em 0,45 s). O mesmo padrão no braço esquerdo do Téo (t 71,67 e 73,30) também foi interpolado.
- **t 75,07 (G 815,04) Lara surge do nada**: agora ela está visível desde o corte do b14, parada no quarto, e sai andando em b 0,4.
- **t 76,27 / 77,27 (G 816,24 / 817,24) saltos da Lara**: a direção do caminho quebrava na porta, e os braços pulavam para a pose final em b 2,6. Agora é uma curva Bezier só, com `sm` de LA.sai até LA.para e passo com rampa, e os braços interpolam em 0,6–0,7 s.
- **Fora da lista do pedido**: o tapinha do Caio no b14 ficou mais lento (1,25→2,1, volta até 3,3). O Vargas não some mais em t 51,83: ele fica de costas no corredor de fora até o corte. O `//` que engolia o `if(k!=='b14')return` em `posLaraCor` foi corrigido.

## Especialista olhos
- **t 67,1 e 67,9 (G 807,1 / 807,9) tranco na cabeça do Téo**: o olhar trocava de alvo num quadro. `olharB13` agora mistura os 3 alvos com `sm` de 0,4 s.

## Tabelas dos detectores (depois)
```
checa-colisao · 0–86.34 s a 15 fps · tol 2 cm — 0 achado(s)
checa-velocidade · 0–86.34 s a 30 fps — 4 achado(s)
   39.50 | vargas | cotoveloD      | parada brusca | 48.44 m/s²   → batida na porta: toque rápido de propósito, com recuo antes (antecipação)
   39.67 | vargas | cotoveloD,maoD | parada brusca | 46.74 m/s²   → idem, 2ª batida (limite ~45)
   42.33 | vargas | cotoveloD      | parada brusca | 50.05 m/s²   → cotovelo assentando ao passar do ombro; mão suave nos quadros a 10 fps
   83.23 | teo    | cotoveloE      | parada brusca | 35.67 m/s²   → coberto pelo insert 2D opaco do celular (b15 1,0–3,9)
```
Antes: colisão 12, velocidade 17. O `Group#3` em 5,37/6,47 (antes) era o corredor inteiro (x=100) entrando no campo da câmera POV: falso positivo (o teste não vê oclusão).
Quadros a 1280 px: batida 39,3–40,3 a 15 fps; óculos 41,9–43,3, Lara 74,7–78,1 a 10 fps; Téo 66,8–68,2 e Caio 71,4–73,8 a 5 fps.
