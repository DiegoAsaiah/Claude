# Plano da parte 7 · Capítulo 5 "A PONTE"

**DECISÕES TOMADAS** pelo Asaiah: 1a, 2c, 3a, 4b (ver fim). Animação: `cena08-parte7.html`.

Começa no global **624.19** (fim da parte 6). Duração alvo **~113 s**, termina perto do global **737.2** (12:17).
Página: `cena08-parte7.html` (t=0 da página = global 624.19), fonte em `fonte-cena08/`.
Regras: base/FLUXO-EQUIPE.md, guia-cabelo.md, PASSAGEM.md, METRICAS.md.
**Regra deste plano:** tempos são de batida. Voz real mais longa → batida cresce; nunca encolhe abaixo do mínimo (reação 0,8–1,5 s; nada importante < 0,6 s). Cadeia sempre: CAUSA → alguém OLHA → REAÇÃO → CONSEQUÊNCIA.

## Continuidade
- Vem do relógio/contador da parte 6 (DIA 2 → DIA 3). Téo de moletom, casquinha de sangue seco; poder desligado (cabelo preto).
- **Mesmo mundo do gancho (cena01):** mesma ponte estaiada, rio, cidade, chuva (`chove`), névoa, carro preto do governo (faixa da direita, porta do passageiro em +x), viaturas da PE, carro civil vermelho, ônibus CC0 amarelo, campo de força azul (casca fresnel + colmeia + `MUNDO.campo` refletindo na água). Reaproveitar o código de `cena01-gancho.html` (MUNDO, COMBOIO, ônibus, campoM) em vez de refazer.
- **Fim tem que bater com o gancho:** o quadro do ônibus preso no campo (b14) repete o enquadramento do gancho. Diferença do gancho (ele era rápido, Téo "na calçada" e o ônibus "desgovernado"): aqui o comboio está andando e o ônibus vai ao lado. Para casar: o comboio para antes do trecho que cai (como no COMBOIO parado do gancho) e o Téo corre até a beira, ficando onde o gancho o mostra.
- Vargas: está no banco da frente do carro preto (mesmo modelo/farda da parte 6). Lara e Caio: modelos já existentes (partes 2–6).

## Mundo
- **Ponte em movimento (b2–b8):** comboio andando devagar sentido −z na faixa da direita; ônibus na faixa da esquerda, emparelhado com o carro preto (janela do ônibus na altura da janela do Téo, ~2 m de distância).
- **Interior do carro preto:** banco de trás (Téo, janela embaçada com gotas), banco da frente (motorista soldado da parte 6 de costas + Vargas). Só 2 planos internos, cenário simples.
- **Interior do ônibus:** um trecho de 3 bancos + janela; Lara de fone, encostada no vidro. Passageiros atrás desfocados (2–3 figurantes baratos).
- **Quebra (lenta):** trecho do meio (o mesmo do gancho) estala, racha e inclina aos poucos; cabos estalam um por vez (cada estalo ≥ 0,6 s). O comboio freia antes da rachadura; o ônibus, à frente uns metros, fica com a frente sobre o vazio, preso pelas rodas de trás na borda quebrada (balança devagar). Isso explica por que dá tempo do Téo sair e correr: só quando ele chega a 10 m a borda cede e o ônibus despenca (b13) — aí entra o campo, igual ao gancho. (ver Decisão 1)

## Personagens e assets
- Reaproveitar: Téo, Vargas, soldado-motorista (parte 6), Lara, Caio, ônibus, carro preto, viaturas, chuva, campo de força, sangue do nariz (parte 5/6).
- **Novo · Lara no ônibus:** mesma Lara, + fone de ouvido (2 cápsulas + arco), casaco de chuva. Mão espalmada no vidro (b9) sem atravessar.
- **Novo · Caio de moto:** moto simples low-poly (2 rodas, guidão, farol aceso), Caio de capacete aberto que ele tira e larga; derrapagem com spray de água. (ver Decisão 2)
- **Novo · termômetro 39/40/41:** overlay 2D no canto direito (mesmo desenho do termômetro do monitor da parte 6, para o público ligar): 39 → 40 → 41, cada número ≥ 1,5 s, número ≥ 10% da altura, 42 marcado em vermelho no topo (lembra "com 42 o cérebro se machuca").
- **Novo · resgate dos 38:** 6 figurantes baratos (corpo-cápsula + cabeça, 6 cores de roupa, sem rosto detalhado; base/personagem-3d.js em LOD baixo) reciclados. Leitura do número: grupo crescendo na ponte atrás do Caio (instâncias, 38 no fim) + contador pequeno no canto "12/38 … 38/38" (opcional, ver Decisão 3). Cortes curtos mostram 3–4 pessoas saindo de perto; o resto é o grupo ao fundo.
- **Novo · marcas de distância:** "30 m" / "20 m" / "10 m" como overlay leve ligado ao chão (linha tracejada azul do Téo ao ônibus), entram só na corrida (b12).

## Falas (todas reais; durações de audio/vozes-ai-studio.json)
| id | quem | dur | entra em t (G) |
|---|---|---|---|
| g40_teo | Téo narração | 6.87 | 3.0 (627.2) |
| g41_teo | Téo narração | 5.69 | 13.3 (637.5) |
| g42_teo | Téo narração | 1.02 | 28.5 (652.7) |
| g43_teo | Téo narração | 5.72 | 37.0 (661.2) |
| v04_vargas | Vargas em cena, gritando | 2.09 | 43.5 (667.7) |
| g44_teo | Téo narração | 3.37 | 47.0 (671.2) |
| g45_teo | Téo narração | 5.93 | 51.5 (675.7) |
| g46_teo | Téo narração | 7.05 | 62.5 (686.7) |
| g47_teo | Téo narração | 7.81 | 70.5 (694.7) |
| c07_caio | Caio em cena, gritando | 4.44 | 83.5 (707.7) |
| g48_teo | Téo narração | 5.93 | 89.0 (713.2) |
| l03_lara | Lara em cena, gritando | 2.43 | 97.0 (721.2) |
| g49_teo | Téo narração | 2.12 | 101.0 (725.2) |
| g50_teo | Téo narração, baixo | 1.33 | 108.0 (732.2) |
Ordem = ordem do roteiro. Voz total ~61,8 s; o resto é ação/reação (ritmo lento pedido).

## Ritmo da versão lenta (roteiro)
A ponte estala e racha DEVAGAR; o trecho inclina aos poucos; o Téo percebe em 3 etapas, cada uma com reação no rosto ≥ 1 s: (1) estalo → olha para baixo/à frente: "a ponte tá quebrando" (b6); (2) inclinação → olhos arregalam: "tá caindo" (b7); (3) olha o ônibus/Lara: "meu Deus, o ônibus!" (b8). Só depois o ônibus despenca e ele estica a mão (b13). Câmera lenta em b9 (0,4x na ação, chuva também lenta).

## Batidas (t = página; G = global = 624.19 + t)
| # | t (G) | Câmera | O que acontece | Quem olha / reação | Consequência | Falas |
|---|---|---|---|---|---|---|
| 1 | 0.0–2.5 (624.2–626.7) | Fixa | Cartão "DIA 3" sobre chuva na ponte (mesmo estilo dos cartões anteriores). | — | Situa. | — |
| 2 | 2.5–10.0 (626.7–634.2) | Aérea lateral, acompanha o comboio | Comboio (carro preto + viaturas) na ponte na chuva; ônibus amarelo entra emparelhado à esquerda. Corta para dentro do carro: Téo no banco de trás, testa quase no vidro. | Téo olha a chuva no vidro, pálpebras ~60%; no "olhei pro lado" vira a cabeça para a esquerda. | Motivo de estar ali. | g40 |
| 3 | 10.0–13.0 (634.2–637.2) | POV do Téo pela janela → close Téo | Janela do ônibus passa devagar ao lado; uma garota de fone. | Téo reconhece: sobrancelhas sobem, boca entreabre (1,2 s). | — | — |
| 4 | 13.0–19.5 (637.2–643.7) | Dentro do ônibus, plano médio Lara; contra-plano pela janela | Lara de fone olhando a chuva; vê o carro preto e o Téo lá dentro. Tira um fone. | Lara olha o Téo; reação: olhos arregalados (1,2 s), depois mão sobe um pouco (quase acena). | Liga os dois. | g41 |
| 5 | 19.5–22.0 (643.7–646.2) | Close Téo, plano duplo pelos vidros | Téo encosta a mão no vidro (dentro do carro). Pequeno sorriso que some. | Olhos nos olhos da Lara (os dois juntos). | Calma antes. | — |
| 6 | 22.0–28.0 (646.2–652.2) | Close no asfalto → Téo | ESTALO grave. Uma rachadura anda devagar no asfalto à frente; um cabo estala (≥ 0,6 s cada, 2 cabos). Motorista freia. | Téo ouve, olha para baixo/à frente (0,8 s); etapa 1: testa franze, "a ponte tá quebrando" (1,2 s). Lara também olha para a frente. | Perigo começa. | — |
| 7 | 28.0–31.5 (652.2–655.7) | Aéreo largo | O trecho do meio cede e inclina aos poucos. Comboio para antes da rachadura. | Etapa 2: Téo arregala os olhos, segura o banco (1 s). | — | g42 |
| 8 | 31.5–37.0 (655.7–661.2) | Lateral baixa | O ônibus (uns metros à frente) escorrega na inclinação; a frente passa da borda e fica no vazio, rodas de trás presas na borda quebrada, balançando. Faíscas, ferro torto. | Etapa 3: Téo procura a Lara com os olhos (0,8 s) → pavor "o ônibus!" (1,2 s). | O ônibus vai cair. | — |
| 9 | 37.0–43.0 (661.2–667.2) | Câmera lenta 0,4x; janelas do ônibus; close mão da Lara | Ônibus inclinado; rostos nas janelas (3 figurantes); mão da Lara espalmada no vidro. Linha tracejada azul "30 m" do carro até o ônibus. | Lara olha para trás, para o carro do Téo. | Mostra a distância/regra 3. | g43 |
| 10 | 43.0–46.5 (667.2–670.7) | Dentro do carro, Vargas vira para trás | Téo puxa a maçaneta. Vargas vira e grita. | Téo olha o Vargas 1 s, sem responder; Vargas olha o Téo, aponta. | Conflito. | v04 |
| 11 | 46.5–51.0 (670.7–675.2) | Close Téo → porta abrindo | Téo desvia o olhar do Vargas para o ônibus; decisão no rosto (1 s); abre a porta (a mesma porta +x aberta do gancho) e sai na chuva. | Vargas estica a mão e não alcança; fica olhando. | Ele escolhe. | g44 |
| 12 | 51.0–58.5 (675.2–682.7) | Travelling ao lado do Téo correndo; contra-plano frontal | Téo corre pela ponte molhada entre as viaturas; linha azul encurta "30 m → 20 m → 10 m". Cabelo vai azulando. Para a 10 m da borda, onde o gancho o mostra. | Olhos no ônibus o tempo todo, respiração forte. | Chega ao alcance. | g45 |
| 13 | 58.5–62.0 (682.7–686.2) | Plano do gancho (mesmo ângulo) | A borda cede; o ônibus despenca. Téo vê (0,8 s) e estica o braço: campo azul colmeia acende e o ônibus trava no ar. Cabelo azul forte. SEM piscar daqui até b20. | Téo: dentes cerrados. | O ônibus para. | — |
| 14 | 62.0–70.0 (686.2–694.2) | Plano aberto = quadro do gancho, empurra devagar | A imagem do começo, completa: ônibus no campo sobre o rio, reflexo azul na água. | Passageiros olham pelo vidro o Téo. | Fecha o gancho. | g46 |
| 15 | 70.0–79.0 (694.2–703.2) | Close Téo + overlay termômetro | Termômetro 39 (70.5) → 40 (73.5) → 41 (76.5). Sangue escorre do nariz; olho vermelho e molhado, sem fechar. Braço treme. | Dor crescendo, mas olhos fixos. Pálpebras ≥ 60% (forçadas abertas). | Limite chegando. | g47 |
| 16 | 79.0–83.0 (703.2–707.2) | Plano aberto da ponte; moto entra pela pista | Farol na chuva; moto chega derrapando (spray), para perto da traseira do ônibus/beira. | Téo NÃO olha (regra 1); ouve, os olhos tremem 0,3 s e voltam. Lara, na janela de trás, olha a moto e reconhece (1 s). | Chega ajuda. | — |
| 17 | 83.0–88.5 (707.2–712.7) | Plano médio Caio; corte no Téo | Caio larga a moto, corre até a porta de trás, força a porta. Grita para o Téo. | Caio olha o Téo; Téo dá uma olhada de canto (0,8 s, sem piscar e sem virar a cabeça): surpresa → dor (1 s). | Os dois juntos de novo. | c07 |
| 18 | 88.5–96.5 (712.7–720.7) | Cortes curtos na porta de trás + aéreo | Caio puxa um por um (3–4 de perto, os outros no fundo); grupo atrás dele na ponte cresce; contador "38/38" se a Decisão 3 pedir. Termômetro fica em 41 piscando. | Caio olha cada pessoa; passageiros olham o Téo ao sair. | Resgate. | g48 |
| 19 | 96.5–100.5 (720.7–724.7) | Lara saindo por último, close | Lara pula para a ponte, vira para o Téo e grita. | Lara olha o Téo; Téo ouve e os olhos vão para ela (1 s): alívio. | Pode soltar. | l03 |
| 20 | 100.5–104.0 (724.7–728.2) | Plano aberto → close mão | Téo abaixa o braço; campo apaga em ~0,5 s; o ônibus vazio cai no rio (respingo grande). Cabelo volta a preto. | Téo agora pisca, devagar. | Ele soltou. | g49 |
| 21 | 104.0–107.0 (728.2–731.2) | Câmera baixa, Téo cai de joelhos | Téo cai de joelhos na poça. Ao fundo, Lara corre até ele (Caio atrás, parado). | Téo olha a Lara vindo, olhar perdendo foco. | — | — |
| 22 | 107.0–110.0 (731.2–734.2) | POV do Téo | Lara chegando desfocada; vinheta fecha como pálpebras; preto. | — | Apaga. | g50 |
| 23 | 110.0–113.0 (734.2–737.2) | Preto → gancho (Decisão 4) | Puxa o capítulo 6 (hospital). | — | — | — |

Total **~113 s**, 23 batidas, global 624.19 → ~737.2.

## Cabelo, olhos, nariz
- Cabelo: preto b1–11; azulando b12; azul forte b13–19; volta a preto b20 (0,5–0,8 s).
- SEM piscar b13–b19 (regra 1). Fora disso piscar a cada 2,5–5 s, inclusive Vargas, Lara, Caio. Pálpebras ≥ 50% sempre.
- Nariz: casquinha seca até b14; sangue novo escorrendo em b15 (fica até o fim).
- Olhos sempre na ação: vidro b2, Lara b3–5, asfalto b6, ônibus b8–9, Vargas b10, ônibus b11–20, Lara b19–21.

## Bom senso (a revisão confere)
- Ônibus nunca atravessa a ponte/borda; rodas presas na borda em b8–12, depois cai limpo.
- Campo de força em volta do ônibus inteiro, azul, nunca verde; reflexo na água (MUNDO.campo).
- Mão da Lara no vidro, fones na orelha, mão do Téo no vidro: sem atravessar.
- Moto não atravessa o ônibus nem o grupo; Caio puxa as pessoas pela mão (base/pegada.js).
- Termômetro e marcas de metros legíveis em 640x360, cada número ≥ 1,5 s.
- Porta do carro abre pela dobradiça (+x), igual ao gancho.
- **Performance (anotação "revisão ao vivo pesada"):** 38 figurantes em InstancedMesh, 6 só no LOD baixo; chuva com o mesmo N do gancho; sombras só no ônibus/Téo; esconder interior do ônibus fora dos planos internos.

## Sons
| t (G) | som | opções |
|---|---|---|
| 0.0 (624.2) | chuva + motor do comboio + pneus na água | reaproveitar da cena01 |
| 10.0 (634.2) | ônibus passando ao lado (motor diesel) | 1 |
| 22.0 (646.2) | estalo grave da ponte + rachadura andando no asfalto | **3** |
| 24.0 (648.2) | cabos de aço estalando (2×) | reaproveitar cena01 |
| 28.0 (652.2) | concreto cedendo/inclinando, rangido longo | 1 |
| 31.5 (655.7) | ônibus escorregando + ferro raspando + gritos abafados | **3** |
| 37.0 (661.2) | câmera lenta: som abafado + batida de coração | 1 |
| 46.5 (670.7) | porta abrindo + chuva forte de fora | 1 |
| 51.0 (675.2) | passos correndo na água | 1 |
| 58.5 (682.7) | queda + campo de força ligando | reaproveitar campo-zumbido op1 do gancho |
| 70.0 (694.2) | zumbido do campo em loop subindo + bip do termômetro a cada número | 1 |
| 79.0 (703.2) | moto chegando + derrapagem | **3** |
| 88.5 (712.7) | porta do ônibus forçada, pessoas, passos | 1 |
| 100.5 (724.7) | campo apagando + ônibus caindo no rio (respingo) | 1 |
| 104.0 (728.2) | joelhos na poça; som vai sumindo até silêncio | 1 |
- Música: tensão a partir de b6, cai em b9 (só coração), volta forte em b13–b19, some em b20.

## Decisões para o Asaiah
1. **Como a ponte quebra (e o ônibus espera o Téo chegar)?**
   a) A frente do ônibus fica pendurada no vazio, rodas de trás presas na borda, balançando; só despenca quando o Téo chega a 10 m (recomendado: explica o tempo da corrida).
   b) O ônibus cai logo e o Téo segura de 30 m com muito esforço, depois vai chegando perto para ficar mais fácil.
   c) O ônibus escorrega devagar pela pista inclinada, cada vez mais perto da beira, e cai no momento em que o Téo chega.
2. **Como o Caio chega?**
   a) Moto derrapando na chuva pela pista atrás do comboio (como no roteiro), tira o capacete e corre.
   b) Moto vindo pela contramão, desviando das viaturas paradas, com a Lara vendo pela janela.
   c) Ele já estava seguindo o comboio de moto desde o início (aparece pequeno no b2, retrovisor), e só agora acelera.
3. **Como mostrar os 38 passageiros?**
   a) Grupo crescendo na ponte atrás do Caio + contador no canto "1/38 … 38/38".
   b) Só o grupo crescendo, sem número na tela.
   c) Poucos cortes de perto + a narração resolve; grupo pequeno.
4. **Gancho no fim da parte (para o hospital)?**
   a) Preto total, ouve-se só um bip de monitor cardíaco que começa a acelerar.
   b) Preto, e a voz da Lara longe chamando "Téo… Téo…", com um bip de hospital.
   c) Preto, cartão "DIA 4" e o primeiro piscar de olho com luz branca de hospital.

## Decisões do Asaiah (tomadas)
1. (a) Frente do ônibus pendurada no vazio, rodas de trás na borda, balançando; despenca quando o Téo chega a 10 m.
2. (c) O Caio já seguia o comboio de moto: aparece pequeno no b2 (atrás do comboio) e no vidro de trás no b10 (farol); no b16 acelera e chega.
3. (a) Grupo crescendo na ponte + contador "1/38 … 38/38".
4. (b) Preto + voz da Lara longe "Téo… Téo…" + bip de hospital. Não existe arquivo gravado: montado do começo de l03_lara ("Téo!") com filtro de distância e eco, duas vezes (audio/AUDIO_l03b_lara_eco.mp3).

## Ajustes da animação (lógica do mundo)
- O Téo vai no banco de trás à DIREITA (sai pela porta +x, como no gancho); o ônibus passa pela esquerda, do outro lado do carro. No b5 ele se inclina para a janela (não alcança o vidro).
- Carro preto e viaturas em escala 1,35 (no gancho eram pequenos perto das pessoas).
- O carro para a ~28 m do ônibus (a corrida existe); no gancho o carro aparecia ao lado do Téo — o enquadramento do b14 repete o do gancho sem mostrar o carro.
- Trecho que cai: o mesmo do gancho (dobradiça do lado do Téo). Inclina no b7; a ponta de lá quebra no b8 (o ônibus fica com a frente no vazio); o resto quebra no b13 e o ônibus cai até a posição exata do gancho, onde o campo segura.
