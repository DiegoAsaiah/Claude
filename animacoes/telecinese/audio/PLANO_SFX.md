# Plano de efeitos sonoros · Parte 1 (0–52 s) · Telecinese

Feito pelo agente de som depois de assistir quadro a quadro (a cada 0,5 s) `previa-gancho-0-12s.mp4` (0–12 s) e `VIDEO_parte1_12-52s.mp4` (12–52 s). Nenhum arquivo de efeito foi gerado ainda.

## Regras de mixagem

- **Voz é rei.** A voz do Téo está em -16 LUFS (pico -3,4 dB). Os níveis abaixo são **relativos à voz**.
  - Camada de ambiente: **-20 a -26 dB** abaixo da voz enquanto ele fala.
  - Efeitos pontuais **durante a fala**: no máximo **-12 dB** e só em grave/agudo (fora de 300 Hz–3 kHz, onde está a fala).
  - Efeitos pontuais **nas brechas sem fala**: podem subir para **-3 a -6 dB**.
- Abaixar o ambiente automaticamente (*ducking*) 4–6 dB sempre que a voz entra, com subida de 150 ms e retorno de 400 ms.
- Nenhum grito, sirene ou buzina com pico **em cima** de uma palavra. Cada pico vai numa brecha da fala, da lista abaixo.

### Brechas da narração (onde os efeitos fortes podem entrar)
Calculadas de `tempos-g.json` (as falas começam em 3,6 / 21,2 / 28,9 / 40,5 s):

| Brecha (s) | Duração | Momento |
|---|---|---|
| 0,0 – 3,9 | 3,9 s | abertura sem fala (queda + campo de força) |
| 10,62 – 10,78 | 0,16 s | curtíssima, só respiração |
| 15,80 – 16,02 | 0,22 s | "…com a cabeça" vem depois |
| 19,8 – 21,5 | 1,7 s | transição para a cozinha |
| 23,01 – 23,16 | 0,15 s | micro (g02) |
| 27,7 – 29,2 | 1,5 s | volta da cozinha para a ponte |
| 30,66 – 30,84 | 0,18 s | micro: pico de sirene 1 |
| 31,58 – 31,76 | 0,18 s | micro: pico de sirene 2 |
| 33,58 – 33,76 | 0,18 s | micro |
| 35,06 – 35,35 | 0,29 s | micro |
| 38,5 – 40,8 | 2,3 s | **rebobinar** (imagem REW em 39,2–40,4) |
| 41,39 – 41,60 | 0,21 s | micro |
| 45,07 – 45,44 | 0,37 s | micro |
| 48,5 – 49,3 | 0,8 s | pausa antes de "…e quem me traiu" (trovão) |
| 50,3 – 52,0 | 1,7 s | **DIA 1** (título começa em ~51,0) |

**Para a edição:** os arquivos de voz têm estalos ou respirações de 30–50 ms em 20,52 / 28,28 / 38,86 / 49,12 / 50,74 s (global). Conferir e, se for estalo, remover.

Falas: g01 3,9–19,8 · g02 21,5–27,7 · g03 29,2–38,5 · g04 40,8–50,3.

---

## Camadas contínuas (ambiente)

| # | Início–fim (s) | Na tela | Som | Por quê | Nível |
|---|---|---|---|---|---|
| A1 | 0,0–21,0 e 28,5–51,0 | chuva em todos os planos da ponte | **chuva forte** em camadas: chuva geral + gotas no asfalto e no metal da ponte + gotas na lataria do ônibus nos planos dele | A chuva aparece em todo plano noturno, e ponte sem chuva soa falsa (pedido do Asaiah) | -22 dB (sobe a -8 dB de 0–3,9 s) |
| A2 | mesmos trechos | ponte estaiada alta e aberta | **vento** em rajadas, com assobio fino nos cabos | Ponte alta com cabos sempre assobia; dá a sensação de altura e perigo | -24 dB |
| A3 | 12,5–16,0 | Lara dentro do ônibus, mão no vidro | **interior do ônibus**: chuva abafada batendo no vidro, metal rangendo, murmúrio e choro baixo de passageiros | É o ponto de vista de dentro da bolha; muda a textura e cria empatia | -22 dB |
| A4 | 2,6–21,0 e 29,0–51,0 | campo de força azul em volta do ônibus | **zumbido grave do campo** (pulsando ~1 Hz) e um leve chiado de chuva evaporando na bolha | Liga a força ao Téo; "segurar" precisa de som contínuo | -20 dB; mais perto nos planos fechados no ônibus |
| A5 | 16,0–20,5 e 29,0–41,5 | caminhões militares, soldados e luzes de polícia atrás do Téo | **motores em marcha lenta**, rádio comunicador ao longe, sirenes ao longe (em loop, sem pico) | Os veículos estão ligados na cena; sem eles o exército parece cenário de papelão | -24 dB |
| A6 | 21,5–28,0 | cozinha de manhã | **ambiente de cozinha**: geladeira zumbindo, relógio tique-taque na parede (o relógio aparece), passarinho lá fora, sem chuva | Contraste total com a ponte: calmo e diurno, a memória "respira" | -24 dB |
| A7 ⚠ | 0,0–21,0 e 28,5–51,0 | **depende da atualização do mundo**: rio ou baía embaixo, cidade ao longe | **água batendo** nos pilares, **chuva caindo na água** (som mais "chiado"), **zumbido da cidade** ao longe e uma buzina ou outra bem distante | A ponte precisa estar sobre alguma coisa e perto de algum lugar (observação do Asaiah) | -26 dB |

---

## Eventos (efeitos pontuais)

| # | Início–fim (s) | Na tela | Som | Por quê | Nível |
|---|---|---|---|---|---|
| E1 | 0,0–1,0 | ônibus andando na ponte, chuva | **motor de ônibus a diesel** passando e pneus jogando água no asfalto molhado | Mostra que o ônibus está vivo e em movimento antes do desastre | -6 dB (sem fala) |
| E2 | 0,6–1,2 | (antes da queda) | **estalo metálico** + cabo de aço se rompendo ("twang") e chicoteando | Um cabo arrebentando é o aviso: o público entende "a ponte está quebrando" antes de ver | -4 dB |
| E3 | 1,0–2,0 | Téo de perto, olhando | **concreto rachando** (estalos graves que vão se espalhando) e o **ônibus freando**: pneu derrapando no molhado + buzina longa e desesperada | Dá tempo de entender o que vai acontecer (pedido do Asaiah de que a queda seja compreensível) | -4 dB |
| E4 | 2,0–2,6 | ônibus despencando, pedaços da ponte | **ponte desabando**: estrondo de concreto, vergalhão rasgando, blocos caindo; + **gritos dos passageiros** (multidão genérica, sem palavras) | É o clímax da queda; os gritos dizem "tem gente dentro" | -3 dB |
| E5 | 2,3–2,5 (cauda até 3,0) | campo de força azul aparece (2,3) e trava o ônibus (~2,5) | **impacto do campo**: "vuum" grave + estalo elétrico azul + pancada surda do metal do ônibus parando contra a bolha; os gritos são **cortados de uma vez** | Silêncio repentino depois do impacto = "travou"; é o momento da miniatura | -2 dB (pico do vídeo) |
| E6 | 3,0–3,9 | bolha hexagonal brilhando; Téo de braço esticado | cauda do impacto (eco na ponte) + pedaços de concreto **caindo na água lá embaixo** ⚠ (respingos distantes) | O eco mostra a altura; os respingos dizem onde estamos | -10 dB, some antes da voz em 3,9 |
| E7 | 3,5–20,5 (picos em 10,6 e 15,8) | Téo segurando: suor, tremor, nariz sangrando a partir de ~17,0–17,5 | **esforço do Téo**: respiração presa, gemido baixo pelo nariz, dentes rangendo, só nas brechas; um **pulso grave** nos momentos de tremor | Mostra o custo (Regra 2 do roteiro). Não pode competir com a narração | -18 dB; nunca em cima de palavra |
| E8 | 7,5–12,0 | plano aberto: Téo e ônibus pendurado | **rangido do ônibus** dentro da bolha (metal torcendo) + **ruído de detritos** pingando da beira quebrada | Mantém a tensão viva no plano parado | -18 dB |
| E9 | 12,5–16,0 | Lara: mão no vidro | **mão encostando no vidro** (toque leve em ~12,8) + passageiros chorando baixo e alguém **gritando abafado** (sem palavras) bem de fundo | Primeira vez que vemos ela; a fala diz "a garota que eu gosto" em 14–16 s | -16 dB, abaixo da fala |
| E10 | 16,0–20,5 | close no Téo, caminhões e soldados atrás | **passos de soldados** no asfalto molhado (botas, ritmo marchado) + **equipamento** batendo (fivelas, rádios) + armas sendo engatilhadas (som metálico, **sem laser**: os lasers só aparecem depois de 28,9 s) | Pedido do Asaiah: tudo que aparece tem som. O exército fica ameaçador | -18 dB |
| E11 | 19,8–21,45 (anel azul 20,85–21,45) | close extremo → borrão → anel azul sai do olho do Téo e abre a cozinha (flash 21,05–21,2) | a chuva some num **whoosh/brilho subindo** que acompanha o anel e termina num **sino suave de "memória"** em ~21,2 (no flash) | Liga o poder do Téo à lembrança; o sino resolve antes da fala em 21,48 | -6 dB até 21,2, cauda do sino a -18 dB por baixo da fala |
| E11b | 21,35–23,0 | cartão "3 DIAS ANTES" | **tique bem suave** (opcional) em 21,35, antes da fala em 21,48 | Marca o salto no tempo sem pisar na voz | -20 dB; cortar se brigar com "Três" |
| E12 | 21,5–23,35 | Téo na bancada, cereal; **colher escorrega da borda da mesa (22,85–22,98) e cai no CHÃO, fora do quadro (impacto 23,2)** | mastigar cereal leve; **colher batendo no piso em 23,2** (metal no azulejo) + quiquinho metálico até 23,35; leve raspar na borda em 22,85 | É o objeto-chave; o tlim fica logo depois da micro-brecha 23,01–23,16, só em agudo | -14 dB, filtrado acima de 3 kHz para não brigar com "a coisa mais pesada" |
| E12b | 23,3–23,7 | colher **treme** no chão | chocalhar fino de metal no piso | Anuncia o poder antes da flutuação | -20 dB |
| E13 | 23,55–28,9 | **colher flutuando** (a partir de 23,55) e girando (giro forte 28,3–28,9) | **brilho/zumbido fino da colher** (versão "pequena" do som do campo de força, aguda e delicada) + leve tilintar quando gira | Liga a colher ao ônibus: mesmo poder, escala oposta (é a piada do "era uma colher") | -16 dB; a ironia vem da fala, não do efeito |
| E14 | 28,6–29,2 (pico ~28,9) | o mesmo anel azul leva de volta à ponte | **whoosh reverso** que acompanha o anel e despeja de volta a chuva e as sirenes em 28,9 | Espelha a entrada (E11); termina antes da fala em 29,18 | -6 dB até 29,1, depois o ambiente volta ao nível normal |
| E15 | 31,5–34,0 | caminhões e viaturas em fila na ponte | **sirenes de polícia** (2–3, desafinadas entre si) se aproximando + **motor de caminhão** reduzindo marcha + **freio a ar** | O texto fala em "exército inteiro atrás de mim" (31,8–33,6): o som confirma | -16 dB; picos de sirene em 30,7 e 31,6 (brechas) |
| E16 | 32,5–36,0 | **helicóptero** com holofote (visível no alto, 32,5–33,5) | **hélice de helicóptero** chegando, passando por cima (de um lado para o outro) e ficando parado no ar | O helicóptero aparece; o roteiro pede helicópteros | -18 dB, grave cortado para não brigar com a voz |
| E17 | 29,0–38,5 (laser a partir de 29,0) | Téo se esforçando, soldados se posicionando, lasers visíveis | **soldados**: passos correndo, ordens ao longe **sem palavras compreensíveis**, armas engatilhando, zumbido laser carregando | Pressão crescendo até "me vendeu" | -20 dB; **nada** de pico em 35,4–38,5 ("…alguém em quem eu confiava me vendeu") |
| E18 | 39,2–40,4 (subida curta a partir de 38,6) | **rebobinar** (no roteiro: "efeito de fita voltando") | **fita rebobinando**: som de fita/VHS acelerando ao contrário, os sons da cena tocando de trás para frente bem rápido (gritos, estrondo) e uma parada com "clack" | Marca o corte do clímax para a explicação | -3 dB (brecha de 2,3 s) |
| E19 | 40,8–48,5 | plano aberto: ônibus na bolha, ponte quebrada, órbita lenta da câmera (42–48) | volta só o ambiente (A1, A2, A4), mais baixo; **sem efeitos pontuais** | A frase "primeiro ser humano da história…" precisa de espaço | ambiente -24 dB |
| E19b | 42,0–50,5 | helicóptero visível (47–50,5) | **hélice de helicóptero ao longe** em loop, cortada abaixo de 150 Hz | Ele está na tela, então tem que ter som, mas baixo e distante | -24 dB |
| E19c ⚠ | 48,5–49,3 | céu de tempestade (atualização do mundo) | **trovão** distante, com o pico dentro da brecha | Reforça a pausa antes de "…e quem me traiu" | -10 dB |
| E20 | 48,5–49,3 | pausa antes de "…e quem me traiu" | **pulso grave** único (como batida de coração) **logo depois do pico do trovão (E19c), embaixo da cauda dele, nunca junto** + o zumbido do campo some por um instante | Destaca a frase mais importante do gancho | -8 dB |
| E21 | subida 50,3–51,0, batida ~51,0 | **"DIA 1"** aparece (~51,0, completo em 51,5) | **batida de título**: reverso subindo de 50,3 a 51,0 e pancada grave seca em 51,0; **tudo corta para silêncio** depois | Corte seco = reinício da história no capítulo 1 | -2 dB |

---

## Itens da atualização do mundo ⚠ (entram quando a animação incluir)

- **Carro civil derrapando** e buzinando em 0–2 s (-8 dB, antes da voz).
- **Sirenes da PM com efeito Doppler** (passando) junto do A5/E15.
- **Pisca-alerta do carro preto** (tique-taque fraco, -26 dB) nos planos em que ele aparece.
- **Concreto caindo no rio** (respingos pesados) em 2,6–3,9 s, junto do E6.
- Água, chuva na água e zumbido da cidade (A7). Trovão (E19c).

## O que NÃO deve ter som (de propósito)

- **3,9–19,8 (fala 1):** nenhum grito, buzina ou estrondo. A queda já acabou; só ambiente, campo de força e esforço nas brechas.
- **Cozinha 21,5–27,7:** sem chuva, sem sirene e sem zumbido do campo. A memória tem que soar limpa.
- **35,4–38,5 ("…me vendeu"):** sem sirenes ou ordens com pico. A frase da traição fica quase sozinha.
- **40,8–48,5 (fala 4):** sem efeitos pontuais.
- **Lara:** nenhum grito dela com palavras e nenhuma voz identificável. Os gritos são só de multidão genérica.
- **Logo depois do DIA 1:** silêncio total; o capítulo 1 começa do zero.
- **Sem música** neste plano (a trilha é outro pedido e também passa por 3 opções).

---

## Momentos-chave que precisam de 3 opções para o Asaiah aprovar

1. **E2–E4 · Ponte se rompendo e caindo** (0,6–2,6 s): cabo arrebentando, concreto rachando e o desabamento, com gritos.
2. **E5 · Impacto do campo de força** (2,5–3,0 s): o "estalo azul" que trava o ônibus. É o som-assinatura do poder (estilo "cósmico").
3. **A4 + E13 · Zumbido do campo e da colher** (contínuo): a mesma família de som em duas escalas.
4. **E15–E17 · Exército chegando** (31,5–38,5 s): sirenes, helicóptero, caminhões, passos e armas laser.
5. **E18 · Rebobinar** (38,5–40,8 s): fita voltando.
6. **E21 · Batida do "DIA 1"** (50,3–52,0 s).

Ambiente (chuva, vento, cozinha) e detalhes pequenos (colher no chão, passos) usam uma opção só, a não ser que o Asaiah peça mais.

---

## Observações para os outros agentes (o que falta na imagem)

- Queda rápida no gancho: está certo assim (o diretor aceita o gancho rápido; a queda lenta é no capítulo 5).
- Rebobinar: a imagem REW é colocada na edição em 39,2–40,4 s; o E18 segue esse tempo.
- **Animação ⚠:** sem rio, cidade ou outros carros visíveis ainda. Os itens com ⚠ (A7, E6) esperam a atualização do mundo.
- **Edição:** g01 está um pouco lento (16,95 s), então as brechas curtas (10,6 e 15,8 s) quase não têm espaço para efeitos. Se o g01 for acelerado, os tempos daqui mudam.
