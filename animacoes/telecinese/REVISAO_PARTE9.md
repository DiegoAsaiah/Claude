# Revisão da parte 9 (cena10-parte9.html) · revisor-asaiah

Página t = global − 826,31 · 47,5 s · tela final de 853,81 a 873,81.
Quadros renderizados por mim (base/captura.mjs): 1 fps na parte toda (640x360), 4 fps no lápis (7,4–12,4) e na parada + sorriso (12,4–15,4), closes do Téo a 1280x720, tela final com `?guias=1`, fim da parte 8 (84,5–86,2) e cozinha da parte 2 (1–10 s).

**Veredito: REPROVADO** · 3 graves, 5 médios, 3 leves.

## Achados
1. **t 1–17,6 (G 827,3–843,9) · grave** — O figurino e a pele do Téo não batem com a parte 2. Na parte 2 ele usa moletom verde-escuro com o logo azul e tem a pele morena. Aqui está de roupa azul-clara, com o rosto branco e mão de luva branca (POV em 1–3, plano em 3, closes em 10–17). O plano pedia o "figurino da parte 2". Correção: usar o mesmo estilo 'teo' e o mesmo figurino de cena03-parte2 (moletom verde + logo, tom de pele, mão com pele).
2. **t 9,6–17,6 (G 835,9–843,9), closes do Téo a 1280 · grave** — Os dois olhos têm um disco cinza-claro enorme em volta, como um monóculo duplo. É o padrão "disco claro em volta do olho" que o Asaiah já pegou na parte 8. Correção: tirar a sombra própria da cabeça (receiveShadow/castShadow=false) ou o anel do material do olho, e conferir de novo a 1280 px.
3. **t 1–3 e 3–4 (G 827,3–830,3) · grave** — O lugar não lê como a cozinha da parte 2. O Téo aparece de pé no balcão e não sentado à mesa, sem o relógio de parede, sem o cacto e sem a janela no quadro. Só o micro-ondas com 7:12 e a tigela batem. Correção: plano 3/4 igual ao da parte 2 (t≈6–10 da cena03), com ele sentado, a tigela na frente, o relógio e o cacto ao fundo.
4. **t 4–7,4 e 12,4–15,4 (G 830,3–841,7) · média** — A menina não segue a Decisão 1a. Tem cabelo comprido até o ombro (o pedido era curto com franja reta), camiseta branca (o pedido era azul-clara) e a presilha amarela quase não aparece. As mãos não aparecem, e o plano pedia as mãos visíveis no colo, longe do lápis, para não parecer truque. Correção: cabelo curto com franja, camiseta azul-clara, presilha maior, enquadrar até a mesa com as mãos no colo.
5. **t 12,4–15,4 (G 838,7–841,7) · média** — O sorriso para a câmera é o gancho de "A HISTÓRIA DELA", mas fica pequeno demais. Ela ocupa ~1/6 da largura e a boca vira um traço curto. No plano aberto o lápis tem ~10 px e não dá para ver que ele "para apontando para a câmera". Correção: empurrão lento até um close do rosto no "não ia ser o único" (sorriso ≥ 1 s, olhos vivos). A parada do lápis vai no insert de 2×.
6. **t 7,4–9,6 (G 833,7–835,9) · média** — No insert do lápis aparecem só dois traços pretos no alto (pernas da cadeira ou braços?), sem leitura. O plano pedia a mão dela desfocada ao fundo, fora da mesa. Correção: mostrar no fundo as mãos dela no colo, desfocadas, ou cortar os traços.
7. **t 23,4–25,3 (G 849,7–851,6) · média** — "COMENTA: SIM ou NÃO" entra sozinho, sem a pergunta. Nesse instante a última pergunta falada é "contaria pro seu melhor amigo?", então o SIM/NÃO parece responder à pergunta errada. A Decisão 3b quer uma só pergunta, a do Caio. Correção: o "COMENTA" só entra junto com "O CAIO MERECE PERDÃO?" em 25,24, ou entra em 23,4 já com a pergunta do Caio.
8. **t 0–4 (G 826,3–830,3) · média** — O celular não é o mesmo da parte 8. Lá ele é escuro, com a tela azul-marinho e "Dra. Helena enviou um vídeo". Aqui tem capa azul royal e tela clara. Correção: usar o modelo, a capinha e a tela da cena09.
9. **t 27,5–47,5 (G 853,8–873,8) · leve** — Os espaços do YouTube estão livres (conferido com `?guias=1`): o texto e a seta ficam fora dos retângulos e o lápis fica entre os dois. Mas o fundo não lê como o quarto de Osaka (não tem luminária nem janela com telhados), não está escurecido 40 % e tem um bloco rosa cortado no canto de baixo à direita. Correção: mostrar a luminária e a janela, escurecer o fundo e tirar ou enquadrar o bloco rosa.
10. **t 10,3–11 (G 836,6–837,3) · leve** — O plano pedia o cabelo "azul fraco", mas fica azul cheio. O celular também entra pela borda de baixo de repente. Correção: azul a ~40 % e celular já no quadro desde o início do close.
11. **t 3–4 (G 829,3–830,3) · leve** — O cartão "UMA SEMANA DEPOIS" fica por cima do POV e o corte vem logo depois. Na prática dá para ler, mas fica no limite. Correção: manter até 3,2 como no plano (ok), só confirmar que ele não sai antes do corte.

## Conferido sem problema
- Fim da parte 8 (play → preto) → carregando no vídeo vertical: a ligação funciona.
- Tigela azul, colher e micro-ondas 7:12 iguais aos da parte 2. A colher treme dentro da tigela e não voa.
- Lápis: gira em cima da mesa sem atravessar, e na tela final para apontando para a direita (para o vídeo).
- Cartões legíveis, centralizados, com no máximo 4 palavras por linha. Cartão de comentário sai antes de 27,5.
- Nada importante sob os espaços dos elementos do YouTube.

## Rodada 2 (commit 23045cb) · revisor-asaiah
Quadros novos renderizados por mim: 1280x720 nos 11 itens (1,2 · 2 · 3,5 · 5,5 · 8,5 · 10,3 · 11 · 13,5 · 14,5 · 16,5), tela final com `?guias=1` (29 e 33) e cartões (23,5–25,5).

**Veredito: REPROVADO** · 0 graves, 3 médios, 1 leve. 10 dos 11 achados da rodada 1 estão resolvidos.

### Resolvidos
1 Téo com moletom verde e pele da parte 2 · 2 olhos sem o disco/monóculo a 1280 · 3 cozinha da P2, com ele sentado, relógio e cacto · 4 menina com cabelo curto, franja, presilha amarela, camiseta azul-clara e mãos à vista longe do lápis · 5 close do sorriso (14,5) · 6 insert limpo · 7 "COMENTA" só junto com "O CAIO MERECE PERDÃO?" · 8 celular escuro, como na P8 · 10 azul fraco · 11 cartão até depois de 3,2.

### Achados novos / restantes
12. **t 1–2,4 (G 827,3–828,7) · média** — O POV de abertura está estranho, como o animador já tinha apontado. A manga verde ocupa ~1/3 do quadro, na diagonal. A tigela aparece cortada no alto, acima do celular, e parece flutuar. A mão é uma luva branca de contorno preto, mas no plano seguinte (3,5) a mão do Téo tem cor de pele: quebra a continuidade. Correção: baixar o braço para a borda de baixo (manga ≤ 1/5 do quadro), deixar a tigela inteira apoiada na mesa (ao lado, sem corte) ou fora do quadro, e usar a mão com pele.
13. **t 27,5–47,5 (G 853,8–873,8) · média** — A cúpula da luminária fica dentro do círculo do botão de inscrever-se, cobrindo ~1/3 dele, como o animador já tinha apontado. Correção: tirar a luminária do círculo (mais para a esquerda e para cima, ou para o centro, entre os espaços).
14. **t 27,5–47,5 · média** — A cortina rosa da direita entra no canto de cima à esquerda do espaço do vídeo. Correção: abrir a cortina para fora do retângulo, ou mudar o enquadramento.
15. **t 4–15,4 (G 830,3–841,7) · leve** — A menina tem o mesmo rosto e o mesmo cabelo do Téo, só com a presilha. Parece um clone, e o Asaiah quer personagens variados. Correção: olhos um pouco maiores, cabelo com outro corte (franja reta, laterais na altura do queixo) e um traço próprio (cílios ou boca diferente).

Tempos sem mudança (cartões em 18,1 / 25,24; tela final em 27,5).
