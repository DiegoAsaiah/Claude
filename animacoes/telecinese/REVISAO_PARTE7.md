# Revisão da parte 7 (cena08-parte7.html) — rodada 1

Quadros próprios 640x360 (~1/s + 0,05/0,5/1,2 s depois de cada corte + b13–b19 extra). Gancho comparado (cena01-gancho t=2–8).
Veredito: **reprovado nesta rodada** (2 bloqueia, resto médio/leve). Tempos = página (G = 624.19 + t).

1. **t 62.0–64.6 (b13→b14 início) · bloqueia** — o quadro do Téo de braço esticado não bate com o gancho: no gancho o carro preto está logo atrás dele (faróis acesos, porta +x aberta); aqui atrás dele só há pista e um poste/cabo passa na frente do corpo/rosto. Correção: no b14 inicial usar a mesma câmera do gancho (cp/ca/fov de cena01 nesse plano) e garantir o carro preto parado logo atrás do TEO_STOP com a porta aberta; tirar o poste da frente (mover câmera ~0,5 m para +x).
2. **t 44.3–46.5 (b10) · bloqueia** — a perna direita do Téo sai esticada para a frente por entre os bancos dianteiros (lê como atravessando o console); Vargas é só uma nuca escura à esquerda, o grito/apontar não se lê sem som; pupilas do Téo divergem levemente (44.3). Correção: perna sentada (joelho dobrado, pé no assoalho); câmera mais para a direita/para trás para ver o perfil do Vargas virando e a mão apontando (resolve o problema conhecido da cabeça tampando); mirar os dois olhos no rosto do Vargas.
3. **t 19.5–22.0 (b5) · médio** — o "plano duplo pelos vidros" mostra o Téo de costas/por cima, cabeça cortada pela moldura, cabelo da Lara tampando 1/4 da esquerda; não se vê olhos nos olhos nem a mão no vidro. Correção: contra-plano com o rosto do Téo de frente atrás do vidro (mão espalmada visível) e Lara em primeiro plano de 3/4 só na borda.
4. **t 37.7–43.0 (b9) · médio** — a mão da Lara está de palma para cima perto do ombro, não espalmada no vidro; câmera muito inclinada deixa a mão flutuando e o rosto colado na borda direita. Correção: mão com a palma no plano do vidro (encostando, sem atravessar), câmera com menos roll, rosto mais ao centro.
5. **t 50.5–58.5 (b12) · médio** — cabelo continua praticamente preto na corrida toda (poder .35 lê como preto no escuro). Regra: azulando na corrida. Correção: poderTeo em b12 chegar a ~.55 no fim, começando logo após sair do carro.
6. **t 70–79 (b15) · leve** — "mais azul com esforço": cabelo fica em .9 fixo do b13 ao b19, igual no 39° e no 41°. Correção: subir para 1,0 no b15 (com o termômetro) e manter.
7. **t 22.0–28.0 (b6) · médio** — rachadura no asfalto é uma linha escura fina, quase invisível em 640x360; os 2 estalos de cabo não aparecem em quadro. Correção: rachadura mais larga com borda clara/lascas e andando ≥ 1 s em quadro; um plano curto (≥ 0,6 s) de cabo estalando.
8. **t 56–59.9 (b12 fim) · leve** — "10 m" cai em cima de um poste e o ônibus fica pequeno atrás da estrutura. Correção: deslocar a etiqueta para cima da linha, longe do poste.
9. **t 70–79 (b15) · leve** — close muito justo (topo da cabeça cortado, termômetro colado no rosto). Correção: fov +15% ou câmera 0,3 m para trás.
10. **t 88.5–96.5 (b18) · leve** (conhecido) — o campo de força ocupa ~1/3 esquerdo em 89–94; contador 7/38→38/38 e termômetro 41° legíveis (ok). Correção: abrir o plano/girar para o campo ficar só na borda.
11. **t 0.0–0.5 · leve** — cartão "DIA 3" ausente nos primeiros 0,5 s (entra em fade). OK se intencional.

Conferido sem problema: Téo não pisca de b13 a b19 (semPiscar cobre tCai−0,2 → tSolta) e volta a piscar em b20; termômetro 39/40/41 legível e com 42 em vermelho; marcas 30/20/10 m legíveis; Caio/moto lidos em b16–b17; campo azul (nunca verde) e reflexo; o ônibus preso no campo (t 67–69) casa com o enquadramento final do gancho; a história lê sem som exceto b10 e b5.

## Correções da animação (rodada 2) — todas feitas, quadros próprios 640x360 refeitos em cada ponto + 1º quadro depois de cada corte
1. **feito** — b12→b14: o carro preto segue o Téo na corrida (sai de z 28 em b12+1,4 s) e para logo atrás dele (z 11,35) com a porta +x aberta e faróis acesos; b13 (depois da pega) e b14 com a câmera do gancho; o leque de cabos da direita perto do Téo virou malhas soltas que somem quando passam na frente do corpo ou colam na câmera (regra do gancho). O poste fica à esquerda do Téo, igual ao gancho.
2. **feito** — b10: Téo sentado de verdade (P.cadeira: pés no assoalho, joelho dobrado); 2 planos: 0–2,1 s do banco de trás, Vargas vira por cima do ombro, rosto 3/4 gritando e mão apontando para o Téo; 2,1–3,5 s Téo encarando o Vargas (olhos juntos no rosto dele) com o farol da moto do Caio no vidro de trás.
3. **feito** — b4 (fim) e b5: contra-plano pelos dois vidros com Lara só na borda esquerda (3/4 de costas) e o rosto do Téo de frente no meio; ele vira o tronco para a janela e ergue a mão espalmada para ela.
4. **feito** — b9: mão esquerda da Lara com a palma no plano do vidro (P.palmaL), ônibus com metade da inclinação nos planos de dentro, rosto mais ao centro.
5. **feito** — cabelo azulando desde a saída do carro até .55 no fim da corrida (curva do azul começa em .4).
6. **feito** — b15: cabelo sobe de .9 para 1,0 junto com o termômetro (pontas mais brilhantes) e fica até soltar.
7. **feito** — b6: rachadura larga com borda clara e lascas, anda 1,45 s em quadro (b6 0,15–1,6); plano novo de 0,9 s (b6 1,7–2,6) com os 2 cabos da dobradiça estalando (b6+1,85 e +2,3).
8. **feito** — b12/b13: etiqueta "10 m" acima da linha, perto do ônibus; b13 abre de um ângulo novo (ônibus grande, sem poste na frente).
9. **feito** — b15: câmera 0,3 m mais para trás e fov 38→33 (era 34→28).
10. **feito** — b18: 1º plano da porta de trás visto de cima, da ponte: o campo fica só na borda.
11. **intencional** — "DIA 3" entra em fade do preto (0,2–0,5 s), como os cartões das partes anteriores.
Extra (decisão 2c): o Caio não aparecia na moto antes do b13 (só a moto); agora está nela desde o b2 (capacete vermelho, lido no aéreo do b2) e o farol no vidro de trás do b10 foi aumentado.
Tempos das batidas e das falas não mudaram (tempos-parte7.json igual).

## Rodada 2 (commit e011a2f) — **aprovado com 2 leves**
Quadros novos em todos os pontos corrigidos e no 1º quadro depois de cada corte.
- 1 OK: b13/b14 (62.0–64.5) com carro preto de faróis acesos atrás do Téo, sem poste na frente; bate com o gancho.
- 2 OK: b10 perna sentada; Vargas de frente virando e apontando (45.0).
- 3 OK: b5 Téo de frente atrás do vidro com a mão espalmada. 4 OK: b9 palma da Lara no vidro, sem atravessar.
- 6 OK: rachadura clara com lascas (24) + plano do cabo (25). 8/9/10/11 OK. b18 terceiro plano (95.7–98.4): ok, contador 34→38/38 e 41° legíveis, campo só no canto.
- R2.1 **leve** · t 54–58 (b12): cabelo ainda quase preto no plano aberto da corrida (Téo pequeno); só fica azul claro no b13. Sugestão: poder ~.6 no fim do b12 ou plano mais perto.
- R2.2 **leve** · t 45.6 (b10): pupilas do Vargas levemente convergentes. Sugestão: mirar os dois olhos no rosto do Téo.
- Regressão base/personagem-3d.js (P.cadeira, P.palma): partes 4 (t 20, 50), 5 (15, 40), 6 (20, 60) renderizadas antes/depois de e011a2f: 0 pixels diferentes.
- R2.1 **corrigido**: poder do Téo sobe até ~.65 no fim do b12 (antes .55 só no b13); cabelo já azul no plano aberto da corrida (54.5–57.8).
- R2.2 **corrigido**: no b10 os dois olhos do Vargas com o mesmo desvio para a esquerda da tela (onde está o Téo), sem convergir (45.6).

## Correção com detectores (25/12) — página t = global − 624,19
Gancho `window.__cena` em fonte-cena08/c08_f_cam.js: personagens, 82 cortes declarados + `soCortes:true`, ignorar (fundo distante, moto, cabos que somem de propósito, entulho, spray, passageiros), contatos (resgate de cada passageiro, aperto Caio↔Lara, pares livres, palma no rosto).

| detector | antes (gancho automático) | só com o gancho | depois |
|---|---|---|---|
| checa-colisao | 66 | 33 | 11 (todos explicados) |
| checa-velocidade | 222 cortes falsos · 141 | 41 cortes · 48 | 82 cortes declarados · 36 (todos explicados) |

**Mãos**
- t 96,5 / 97,3 (gl. 720,7 / 721,5): resgate derivava para o próximo passageiro (folga 42/34 cm) → mistura em sequência, mão congelada na soltura.
- t 91,27 (715,46): salto de pose no 1º resgate por cima da porta → base da mistura = pose da porta.
- t 97,8–98,6 (722,0–722,8): Lara trocava o braço num quadro e o braço esquerdo entrava na folha da porta → mão no Caio por peso; braço esquerdo à frente do corpo.
- t 41,3 (665,5): palma da Lara virava num quadro → palma só ao tocar o vidro; alcance por cima do banco (0,65 s + 0,6 s); mãos no colo mais perto do corpo (não entram no banco da frente).
- t 85,0 (709,2): Caio soltava o guidão passando a mão pelo tronco → chave ao lado da moto.
**Corpo**
- t 50,4–52,0 (674,6–676,2): Téo dentro da carroceria maciça → carro do Téo oco (assoalho, laterais com vão da porta, estufa, teto +12 cm), porta abre 1,25 rad e fecha em 0,75 s, Téo sai por fora do giro da folha.
- t 44,8–46,3 (669,0–670,5): Vargas girando: cabeça no teto e canela no motorista → escorrega 3 cm e vai 16 cm para dentro.
- t 96,3–96,8: passageira entrava no tronco do Caio → ele recua para o lado.
- t 81,2 (705,4): joelhos do Caio nas rodas das viaturas → viaturas ±1,55 m, moto pelo meio.
**Movimento**
- t 84,9 (709,1): capacete pulava para o chão / atravessava a canela → arco de 0,55 s para fora.
- t 60,5, 73,3, 103,9 (gl. 684,7, 697,5, 728,1): braços do Téo no empurrão/soltura em 0,35 s → 0,55–0,9 s.
- t 44,9: chaves do apontar do Vargas espaçadas (0,35/0,85/1,25/1,65).
**Olhos**: t 2,5 olhar do Téo para a Lara misturado em 0,5 s.

**Restos explicados (colisão)**: 10,4–11,7 pernas da Lara sentada no banco (oculto); 16,7–22,6 pernas do Téo no encosto da frente, fora do quadro (conferido em 16,8/18,5/20,5/22,4); 45,3–46,3 braço do Vargas sobe por trás do encosto/apoio de cabeça e roça o forro (gesto aprovado nas notas 46,0/46,2; visto por trás do apoio); 84,93 capacete no 1º quadro saindo da cabeça (é o mesmo capacete); 95,7–97,6 Lara esperando dentro do ônibus e saindo pelo vão escuro (casca do ônibus é oca de verdade, o detector a vê maciça); 96,33–96,40 mão do Caio roça a frente do tronco (2 quadros, 6 cm, passando à frente); 98,27 aperto Lara 4 cm no último quadro (limite de alcance).
**Restos explicados (velocidade)**: 35,17 trecho da ponte inclinando (troca de visibilidade proposital); 42,0–42,2 palma espalma no vidro; 44,8–45,0 Vargas aponta (gesto aprovado, 40–48 m/s²); 60,3–60,7 e 73,3 empurrão do poder (impulso); 61,23 flash do anel de choque; 81,8–82,0 moto a ~60 km/h; 85,1–85,3 Caio pulando da moto; 87,8 e 91,9–98,9 mãos do Caio/Lara presas na mão de quem pula do ônibus (velocidade herdada do contato); 104,1–104,6 Téo solta o ônibus; 104,70 ônibus em queda livre; 106,13 poste some no corte da grua; 108,37 Lara leva a mão ao rosto.
