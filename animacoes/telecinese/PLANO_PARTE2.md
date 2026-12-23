# PARTE 2 · Capítulo 1 "A COLHER" (global 52.0 – 109.0 s)

Arquivo: `cena03-parte2.html` (mesmo contrato `window.renderAt(t)` / `window.pronto`; na página t=0 = global 52).
Cenário: a MESMA cozinha da memória da parte 1, com a mesma tigela azul, a mesma colher, o relógio e o micro-ondas em 7:12, a geladeira com ímãs e a janela.
Aqui a cozinha aparece em cor normal de manhã (a parte 1 usava sépia porque era memória).
Personagens: Téo (`estilo:'teo'`, poder desligado: cabelo preto e anel azul apagado) e Caio (`estilo:'caio'`, já existe em `base/personagem-3d.js`).
Olhos (regra aprovada): olhar paralelo com `trilhaOlhar` e `camPos`, piscadas naturais, sem piscar nos beats congelados.

## Lógica do mundo (o que tem na cozinha e por quê)
- **Janela (parede esquerda):** rua de manhã com sol baixo, raios de luz e poeira. Lá fora passam um carro e um ônibus amarelo (é só uma rima com o gancho, não é o mesmo ônibus). Tem também uma árvore balançando.
- **Porta de entrada (parede direita, x≈4.1):** é por ela que o Caio entra. Tem maçaneta, batente e um capacho.
- **Ventilador de chão:** fica na bancada à direita, virado para o Téo. Está DESLIGADO: hélice parada, botão no "0" e luz apagada. É a piada da fala "o ventilador tava desligado".
- **Geladeira:** a mesma, com ímãs. Ganha uma foto presa com ímã: Téo e Caio com ~6 anos (desenho simples em canvas). Ela é o insert de "melhor amigo desde os seis anos".
- **Celular do Téo:** fica na mesa, ao lado da caneca. Ele pega o celular sem tirar o olho da colher. A tela mostra "CAIO" com ícone de telefone e é desenhada em canvas, sem `<img>`.
- **Celular do Caio:** ele entra filmando. O celular tem uma luz vermelha de REC. Nos planos POV a tela do celular vira moldura: `EFEITO_rec` (bolinha vermelha piscando, "REC 00:0x", cantoneiras).
- **Mesa:** tigela de cereal com leite, caneca com vapor, mochila no encosto da cadeira (ele está atrasado) e a chave de casa.
- **Relógio:** 7:12 no começo. Na montagem de "em uma hora", os ponteiros giram até 8:12 e a luz da janela muda de ângulo.

## Tempos de voz (proposta da animação; arquivos já gerados pelo som)
Os inícios são globais e os segmentos saíram de silencedetect. Eles só valem depois que o som confirmar.

| arquivo | início | segmentos (global) |
|---|---|---|
| g05 "Terça-feira, 7 e 12… a colher saiu da tigela." | 52.40 | "Terça-feira" 52.89–53.84 · "7 e 12 da manhã" 54.06–55.61 · "Eu tava atrasado pra faculdade" 56.13–57.98 · "e a colher" 58.40–59.11 · "saiu da tigela" 59.56–60.40 |
| g06 "Eu olhei pra ela e pensei: Sobe. E ela subiu." | 61.00 | "Eu olhei pra ela" 61.28–62.10 · "e pensei:" 62.30–62.76 · **"Sobe."** 63.31–63.77 · **"E ela subiu."** 64.53–65.27 |
| g07 "Primeiro… sonhando… ventilador… desligado." | 66.60 | "sonhando" 66.89–68.49 · "era o ventilador" 69.01–71.09 · **"O ventilador tava desligado."** 72.27–74.28 |
| g08 "Então liguei pro Caio…" | 75.00 | "Então" 75.39–75.96 · "liguei pro Caio" 76.25–77.05 · "melhor amigo desde os seis anos" 77.72–80.43 · "nunca ia me deixar na mão" 81.06–83.68 |
| c01 CAIO "Mano, se isso for pegadinha…" | 85.00 | 85.27–91.09 |
| g09 "Não era pegadinha. Em uma hora…" | 91.80 | 92.10–94.84 · 95.02–97.18 |
| g10 "Regra um: só funciona… Se eu fecho o olho…" | 99.20 | "Regra um:" 99.50–100.07 · "só funciona no que eu tô vendo" 100.57–102.73 · **"Se eu fecho o olho…"** 103.57–104.88 |
| g11 "…acabou." | 105.00 | respiro 105.42–105.63 · **"…acabou."** 107.50–107.95 |

## Planos
O tremor de câmera é moderado (`ruido`, de 0.006 a 0.02). Os punch-ins (zoom rápido de 0.15–0.25 s) entram nas palavras-chave. Nada passa por dentro de objetos e nada cobre o rosto do Téo.

| # | global | plano / câmera | ação | olhar (alvo) |
|---|---|---|---|---|
| 1 | 52.0–54.0 | Abertura: sai do branco do "DIA 1" com um whip da janela (sol, rua, ônibus amarelo passando) e pan rápido para a mesa. | Téo come cereal correndo, com a mochila no ombro. | Téo: tigela/colher na mão. |
| 2 | 54.0–55.7 | Insert do relógio de parede com push-in rápido em 7:12 e ponteiro de segundos andando. Corte no "7 e 12". | — | — |
| 3 | 55.7–58.3 | Médio frontal, câmera na mão, leve zoom-in. | Ele enfia cereal na boca, olha o relógio, volta à tigela e larga a colher na tigela (boca cheia). | Relógio por 0.4 s em 56.4, depois a tigela. |
| 4 | 58.3–61.0 | Close da tigela, baixo, na altura da mesa, com o rosto dele fora de foco atrás. | 58.6 a colher treme na tigela (tilintar). 59.6 ela sai da tigela sozinha e paira 5 cm acima, balançando. | Téo: a colher. |
| 5 | 61.0–63.3 | Plano frontal do Téo de boca cheia, bochechas cheias, com a colher em primeiro plano baixa. Push-in lento. | "Eu olhei pra ela e pensei:": ele encara a colher e as sobrancelhas sobem. | A colher. |
| 6 | 63.3–66.6 | **"Sobe."** Punch-in no rosto em 63.35. Depois tilt para cima seguindo a colher, que sobe RETO da tigela até a frente do rosto (mesmo caminho aprovado na parte 1). Em "E ela subiu", gira devagar. | Téo CONGELA com a boca cheia (sem mastigar e sem piscar de 63.3 a 68.0). | A colher, subindo (paralelo, de leve para baixo e à direita, como na parte 1). |
| 7 | 66.6–68.9 | Lateral 3/4, órbita curta. | "achei que tava sonhando": ele dá dois tapinhas na própria bochecha sem tirar o olho da colher. A colher continua flutuando. | A colher. |
| 8 | 68.9–71.2 | Whip-pan rápido para o ventilador de chão, com zoom. | "era o ventilador": ele olha de canto para o ventilador. | Olhos vão para o ventilador (sacada) às 69.0. |
| 9 | 71.2–74.4 | Insert do botão do ventilador em "0" e da hélice parada, com push-in. Em 72.9 corta para o Téo. Plano de reação: a câmera fica parada (pausa cômica). | "O ventilador tava desligado.": ele volta a olhar a colher devagar. | Ventilador e depois a colher (72.9). |
| 10 | 74.4–77.2 | Médio. A mão dele tateia a mesa e acha o celular sem olhar. Insert da tela "CAIO" chamando. | "Então liguei pro Caio". | A colher o tempo todo (ele não tira o olho). |
| 11 | 77.2–80.6 | Dolly até a geladeira. A foto dos dois aos 6 anos entra em foco. | "melhor amigo desde os seis anos". | — (Téo fora de quadro; a colher fica no fundo, fora de foco). |
| 12 | 80.6–84.2 | Plano do Téo com o celular na orelha e a colher na frente. Push-in lento (frase que prenuncia a traição). | "nunca ia me deixar na mão". Em 83.8 ouve a porta. | A colher; em 83.9 olha para a porta. |
| 13 | 84.2–86.0 | Plano da porta: abre com tudo e o Caio entra já filmando, com o celular na frente do rosto e a luz REC. Câmera recua. | Caio entra (passos, porta). | Caio: a colher, pela tela. Téo: Caio, depois a colher. |
| 14 | 86.0–91.1 | Caio circula a colher filmando. Alterna entre plano aberto (os dois + a colher no centro) e POV do celular do Caio com `EFEITO_rec`. Zoom do celular. | "Mano, se isso for pegadinha, eu juro que posto tua cara chorando." | Caio: a colher e às vezes o Téo. Téo: a colher; no "tua cara chorando" olha para o Caio (88.9). |
| 15 | 91.1–97.3 | Montagem "em uma hora", 5 cortes rápidos de ~1 s com zoom e shake. | Relógio girando de 7:12 a 8:12; colher sobe e desce; Caio anota num caderno; luz da janela muda; Caio põe a mão na frente dos olhos do Téo. | A colher. |
| 16 | 97.3–100.2 | Placa **TEXTO_regra1 "REGRA 1"** sobre a cozinha borrada (whoosh e escala), no mesmo estilo de letreiro das cartelas. | — | — |
| 17 | 100.2–103.5 | Close frontal do Téo, colher no centro do quadro. | "só funciona no que eu tô vendo": Caio passa a mão entre o olho e a colher. A colher dá uma tremida quando a mão cobre (sem cair). | A colher. |
| 18 | 103.5–105.6 | Extreme close dos olhos e da colher. Push-in. | "Se eu fecho o olho…": em 104.9 ele fecha os olhos (piscada lenta de 0.25 s, fica fechado). | A colher, até fechar. |
| 19 | 105.6–107.4 | Corte para a mesa. Em 105.55 a colher CAI direto na tigela (tilintar e respingo de leite em 105.75). Shake curto. | Olhos fechados até 106.6. Abre e vê a colher caída. | Fechado, depois a tigela. |
| 20 | 107.4–109.0 | Os dois em plano aberto. Caio abaixa o celular. | "…acabou." | Téo: a tigela. Caio: o Téo. |

## Regras de continuidade
- A colher segue o mesmo caminho aprovado: sai de dentro da tigela, sobe reto na frente do moletom e para perto da bochecha direita, uns 24 cm à frente do rosto. Fica sempre visível e no quadro.
- Mesma tigela azul (0, .97, −.18). O relógio e o micro-ondas marcam 7:12 até a montagem.
- O Téo não usa o poder visível: cabelo preto e anel azul apagado. Só aparece um brilho azul fraco nos olhos quando a colher se mexe.
- Na queda, a colher cai para baixo dentro da tigela. Nunca no chão.
- Flashes abaixo de 85% de branco. IDs com prefixo `TEXTO_`/`EFEITO_`, sem `<img>`.

## Sons que a cena pede (para o som)
Tilintar na tigela (58.6–59.6), colher saindo (59.6), zumbido baixo enquanto flutua, "Sobe" sem efeito. Mastigar para em 63.3. Tapinhas na bochecha (67.5, 67.8). Whip whoosh (68.95). Ventilador (71.2–74.4): silêncio de ambiente para a piada, com um grilo opcional.
Celular: toque de chamada (76.3). Porta abrindo com tudo (84.25), passos do Caio, bip de REC (84.6). Montagem: tic-tac acelerado. Placa: whoosh (97.3). Mão passando (101.2). Colher caindo na tigela (105.55, respingo em 105.75). Rua lá fora (carro e ônibus em 52.3).
