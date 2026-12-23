# PARTE 3 · Capítulo 1 (fim): "A GELADEIRA" e "A LARA" (global 109.0 – ~160 s)

Arquivo: `cena04-parte3.html`, com o mesmo contrato `window.renderAt(t)` / `window.pronto`. Na página, t=0 é o global 109.
Começa logo depois do "…acabou." (fim da parte 2: os dois em plano aberto, Caio abaixando o celular, colher na tigela).

Dois cenários:
- **A)** A MESMA cozinha da parte 2 (109 → ~148).
- **B)** O corredor da faculdade (~148 → fim).

Personagens:
- Téo (`estilo:'teo'`).
- Caio (`estilo:'caio'`).
- Lara (`estilo:'lara'`). Ela já existe em `base/personagem-3d.js` e já foi aprovada: é a mesma Lara da janela do ônibus na parte 1, com cabelo castanho longo até o ombro, franja abrindo para os lados e moletom amarelo. **Não é personagem nova.**
- O único item novo nela é o **fone no pescoço**, um objeto da cena (veja abaixo).
- Os alunos de fundo são figurantes (veja "Lógica do mundo B").

Olhos vivos (regra aprovada):
- Olhar paralelo com `trilhaOlhar` e `camPos`.
- Os olhos seguem o que acontece.
- Piscadas naturais, sem piscar nos momentos de esforço (enquanto ele segura algo com o poder).

## Poder visível: cabelo e fundo (guia-cabelo.md) proporcionais ao esforço
A colher da parte 2 era leve e o cabelo ficou preto. Para manter a continuidade e mostrar a Regra 2 sem dizer nada, o `P.poder` sobe com o PESO:

| objeto | P.poder | o que se vê |
|---|---|---|
| colher (parte 2) | 0 | cabelo preto (já aprovado) |
| liquidificador | ~0.5 | pontas dos fios e fundo raspado puxando para o azul, anel da pupila meio aceso |
| geladeira | 1.0 | fios + fundo raspado azuis, anel aceso, suor, veia na têmpora, tremor do corpo |
| caderno da Lara | 0.35, por só 0.4 s | um lampejo azul nas pontas: é por isso que ela pergunta "Foi você?" |

Ao soltar, o azul volta ao preto em ~0.6 s. Não há brilho azul fora do personagem (sem aura), só nos fios, no fundo e no anel.

## Lógica do mundo A (cozinha, continuidade da parte 2)
- **Tudo onde estava:**
  - A colher fica DENTRO da tigela azul (0, .97, −.18) do começo ao fim.
  - O ventilador fica desligado no chão, com o plugue solto.
  - A foto continua na geladeira.
  - O relógio está abaixo do armário (1.15, 1.82), com o micro-ondas igual.
- **Passagem de tempo:** no plano 1 (contínuo com o fim da parte 2) o relógio ainda marca **8:35**. Só depois do corte para o liquidificador (plano 2) ele passa a ~8:50, e ~9:20 na geladeira. O sol da janela vai ficando mais alto (raio mais curto).
- **Liquidificador (não aparece do nada; a parte 2 aprovada não muda):** conferi as câmeras da parte 2 e todo o balcão do fundo aparece em algum plano: à esquerda do micro-ondas nos planos da janela (52–54), e o trecho perto do ventilador nos planos 8–9. Então não existe balcão escondido. O liquidificador fica guardado no **armário de baixo**, e **o Téo tira de lá em cena** no plano 1. Depois do corte (passagem de tempo 8:35 → 8:50) ele está na **ilha**, ao lado da tigela, com:
  - copo transparente com banana e leite pela metade
  - tampa preta
  - base branca
  - fio solto (desligado da tomada: quem mexe é o poder, não o motor)
- **Geladeira:** a mesma (2.45, 1.05, −2.05), com ímãs e a foto. Ao subir 2 cm:
  - os ímãs tremem e UM ímã cai no chão
  - garrafas tilintam dentro dela (só som)
  - a porta abre uma fresta e a luz interna acende e apaga
  - uma faixa de sombra escura aparece embaixo, no chão (vê-se a fresta de 2 cm)
- **Pães:** o saco de pão francês (papel pardo) fica guardado no **armário de cima**. No 1º corte da montagem (plano 8), **o Téo levanta, abre o armário e tira o saco em cena**. Depois ele fica na ilha, esvaziando. Migalhas na mesa. A caneca de café continua lá.
- **Caio:** continua filmando com o celular prateado (luz REC acesa).

## Lógica do mundo B (corredor da faculdade, manhã)
- **Corredor longo de prédio de faculdade:**
  - piso de granitina claro, com reflexo suave
  - paredes de meia altura em azul claro, com a parte de cima branca
  - portas de sala numeradas ("SALA 204", "205")
  - mural de cortiça com cartazes coloridos (canvas, sem texto legível pequeno, só "MONITORIA", "FESTA", "ACHADOS")
  - bebedouro
  - extintor vermelho na parede
  - lixeiras de reciclagem
- **Janelas FECHADAS**, com trinco visível. Nada no corredor mexe com vento: os cartazes do mural e o cabelo dela ficam parados. É isso que vende o "Dentro do prédio".
- **Luz:** as janelas grandes de um lado deixam entrar o sol da manhã, deixando faixas de luz no chão, com poeira no ar. Lá fora: árvores e o prédio vizinho.
- **Figurantes (decidido pelo coordenador; o Asaiah pode mudar):** 4–6 alunos.
  - Mesma base do `personagem-3d.js`, com pele, cabelo e roupa variados.
  - Simples, cores levemente dessaturadas.
  - Quase sempre no plano médio, passando pelo corredor; dois conversando encostados na parede.
  - Nenhum rouba o foco do Téo e da Lara, e nenhum passa na frente dos rostos deles.
  - **Olhos vivos:** olham para o celular, um para o outro e, durante o caderno subindo (156.6–158.3) TODOS ficam de costas ou olhando o celular, e ninguém vê. Só DEPOIS, quando o caderno já está na mão dela, dois olham de relance por causa do esbarrão e da cara confusa dela, e voltam a andar. O segredo só vaza mais tarde, no vídeo.
  - O figurante do esbarrão (plano 19) é um deles.
  - Aparecem já nas imagens de teste, para o Asaiah ver na página.
- **Lara:**
  - **Fone de ouvido:** arco + duas conchas no pescoço (branco com detalhe rosa igual à sola do tênis dela), cabo nenhum.
  - Carrega um caderno de capa verde-água com espiral, junto ao peito, e uma ecobag no ombro. **Ela não segura celular.**
  - O cabelo longo NÃO atravessa ombro, corpo nem rosto (guia).
- **Téo:** mochila nas costas. Já é outro momento do dia: ele saiu de casa, então a mochila agora tem lógica e não contradiz a parte 1.
- **Caderno:** cai da mão dela quando ela vira o rosto ao ser chamada por alguém fora de quadro ("Lara!"). Ou, mais simples: um figurante esbarra no ombro dela. **Proponho o esbarrão**, que dá causa visível e não precisa de fala nova.

## Tempos de voz (ESTIMATIVA da animação; o som ainda vai gerar ou confirmar)
Estimei a ~2,8 palavras/s, que é o ritmo do Puck na parte 2, com espaço para as ações. Quando o som mandar os tempos reais (`tempos-parte3.json`), os planos se ajustam a eles.

| arquivo (proposto) | início | fala | ação no espaço |
|---|---|---|---|
| g12 | 109.4 | "A colher era fácil." 109.4–110.6 · "O liquidificador, nem tanto." 111.0–112.8 · "Quando eu tentei a geladeira…" 114.6–116.2 | 112.8–114.6 piada do liquidificador; 116.2–118.6 geladeira |
| g13 | 118.8 | "…eu fiquei com uma fome absurda." 118.8–120.6 · "Comi seis pães seguidos." 120.9–122.4 | montagem dos pães 120.6–123.6 |
| c02 CAIO | 123.8 | "Tua testa tá fervendo, mano." 123.8–125.3 · "Dá pra fritar ovo." 125.5–126.6 | |
| (placa) | 126.8–128.4 | **REGRA 2** | |
| g14 | 128.4 | "Regra dois: a força não vem do nada." 128.4–130.9 · "Ela sai de mim." 131.2–132.3 · "É igual levantar com o braço, só que sem o braço." 132.7–135.9 · "Quanto mais pesado, mais o meu corpo paga a conta." 136.3–139.6 | |
| g15 | 140.0 | "Faz sentido: a física diz que energia não aparece do nada." 140.0–143.6 · "Eu não era mágico." 144.0–145.1 · "Eu era só… um atalho." 145.5–147.4 | |
| g16 | 148.2 | "Naquele dia eu ainda fui pra aula." 148.2–150.2 · "E lá tava a Lara." 150.5–151.6 · "A garota que eu nunca tive coragem de dar nem um 'oi'." 152.0–155.3 | caderno 155.5–158.3 |
| l01 LARA | 158.6 | "…Foi você?" 158.6–159.4 | |
| g17 | 159.9 | "Foi o vento." 159.9–160.6 (Téo em cena, voz de diálogo, não de narração) | |
| l02 LARA | 161.0 | "Tá. O vento." 161.0–161.9 · "Dentro do prédio." 162.2–163.1 | |
| g18 | 163.7 | "Primeira conversa da minha vida com ela. E eu menti." 163.7–166.6 · "Mas não ia ser a última vez que ela ia me pegar." 167.0–169.6 | |

**Duração (decidido pelo coordenador; a revisão recomendou a mesma opção, ~2:50, sem apertar pausas):** a parte termina onde as vozes terminarem (~170 s). Os planos seguem os tempos REAIS do som quando chegarem.

## Correções da revisão do plano (10, aplicadas)
1. Liquidificador e pão não aparecem do nada: não há balcão que a parte 2 não mostre, então eles ficam nos armários e o Téo tira em cena (plano 1 e plano 8). A parte 2 não muda.
2. Relógio em 8:35 no plano 1; 8:50 só depois do corte.
3. Os dois são respingados e os dois se limpam no plano 4.
4. A Lara não segura celular (caderno no peito, ecobag no ombro).
5. "Foi você?": ela vira e pega o Téo encarando o caderno com a mão meio levantada.
6. Janelas fechadas com trinco; cartazes e cabelo parados.
7. Sons: zumbido do poder proporcional, clique da luz da geladeira, ofegar, passo do Caio.
8. Duração ~2:50 (decisão do coordenador).
9. Figurantes: decididos pelo coordenador (4–6, simples). O Asaiah vê nas imagens de teste.
10. Nenhum figurante vê o caderno subir; dois olham só depois, quando já está na mão dela.

## Planos
Mesmas regras da parte 2:
- tremor de câmera moderado (`ruido` de 0.006 a 0.02)
- punch-ins de 0.15–0.25 s nas palavras-chave
- nada passa por dentro de objetos
- nada cobre o rosto do Téo nem o da Lara

| # | global | plano / câmera | ação | olhar (alvo) |
|---|---|---|---|---|
| 1 | 109.0–110.8 | Continua o plano aberto da parte 2 (mesma câmera do quadro final, para o corte bater). Relógio em 8:35. Push-in lento. | "A colher era fácil.": Téo abaixa, abre a porta do armário de baixo e tira o liquidificador. Caio vira o celular para ele. | Téo: o armário → o liquidificador. Caio: o Téo. |
| 2 | 110.8–112.8 | (Passagem de tempo: relógio 8:50, liquidificador já na ilha.) Médio do Téo de 3/4, com o liquidificador em primeiro plano, desfocado → foco nele. | "O liquidificador, nem tanto.": Téo estende a mão (modo `empurra`), franze a testa, poder ~0.5. O liquidificador treme, sobe 10 cm torto e balança. | O liquidificador. |
| 3 | 112.8–114.6 | Insert do liquidificador: ele balança, a TAMPA salta e um jato de vitamina de banana sobe e respinga. Corte rápido para o rosto do Téo e do Caio, OS DOIS respingados, com a câmera parada (pausa cômica). O liquidificador cai de volta na base (clac). | — | Téo: o liquidificador, depois pisca devagar (respingo). Caio: a câmera do celular. |
| 4 | 114.6–116.2 | Plano aberto de trás do Téo (ombro), com a geladeira no centro do quadro. Push-in lento. | "Quando eu tentei a geladeira…": ele limpa o rosto com a manga e encara a geladeira. O Caio, ao fundo, limpa o rosto com a gola do moletom (os dois ficam limpos daqui em diante). Abre os dois braços. | A geladeira. |
| 5 | 116.2–118.0 | Close baixo da base da geladeira (insert) + close do rosto, alternando 2× (0.5 s cada), com shake crescente. | Poder 1.0: fios e fundo azuis, anel aceso, veia, suor. A geladeira treme, os ímãs vibram e UM cai. Ela sobe 2 cm (fresta escura no chão) e a porta abre uma fresta com a luz interna. | A geladeira (sem piscar). |
| 6 | 118.0–118.8 | Plano aberto. | Ele solta: a geladeira cai (tump, a cozinha toda balança: copos, caneca, colher na tigela tilinta). O azul se apaga e Téo cai SENTADO no chão, ofegante e suado. Caio dá um passo para trás. | Téo: a geladeira, depois o nada (tonto). |
| 7 | 118.8–120.6 | Plano baixo, no nível do chão, do Téo sentado, encostado no armário de baixo. | "…eu fiquei com uma fome absurda.": a barriga ronca (corpo encolhe), a mão na barriga, gotas de suor, ofegante. | Para cima, para o Caio. |
| 8 | 120.6–123.6 | Montagem "seis pães": 1º corte = o Téo levanta, abre o armário de cima e tira o saco de pão; depois 6 jump-cuts de ~0.4 s, câmera fixa frontal na ilha, com um contador `TEXTO_paes` (1…6) no canto, na fonte das placas. | Téo sentado na ilha comendo pão francês. O saco esvazia, as migalhas aumentam e as bochechas ficam cheias. No 6º ele faz um "joinha" com a boca cheia. | Os pães. |
| 9 | 123.6–126.8 | Médio dos dois. Caio encosta a palma na testa do Téo e TIRA rápido, sacudindo a mão. | "Tua testa tá fervendo, mano. Dá pra fritar ovo.": um vapor leve sobe da testa (sprite, curto, sem exagero) e há um brilho de calor (distorção leve) atrás. | Caio: a testa do Téo, depois a própria mão. Téo: para cima, para a mão. |
| 10 | 126.8–128.4 | Placa **TEXTO_regra2 "REGRA 2"** sobre a cozinha borrada, IGUAL à REGRA 1 (mesmo whoosh, escala, fonte, contorno e tempo de entrada). | — | — |
| 11 | 128.4–132.3 | Explicação visual, parte 1: plano frontal do Téo de pé, câmera parada, fundo escurece 40% (`EFEITO_escuro`). | "Regra dois: a força não vem do nada. Ela sai de mim.": um **esquema desenhado por cima** (`EFEITO_energia`, canvas em traço branco de giz) mostra o contorno do corpo do Téo com um "tanque" na barriga cheio de azul. Em "sai de mim", uma linha de energia azul sai da barriga, sobe pelo peito, chega aos olhos e sai do olhar como uma seta. | A câmera (fala com o público). |
| 12 | 132.3–136.0 | Parte 2: split simples. À esquerda, ele levanta uma caixa com o braço (o tanque baixa um pouco). À direita, ele levanta a mesma caixa só olhando (o tanque baixa o MESMO tanto). | "É igual levantar com o braço, só que sem o braço.": no "sem o braço", o braço do lado direito some num "puf" de giz (piada visual). | Esquerda: a caixa. Direita: a caixa. |
| 13 | 136.0–140.0 | Parte 3: três ícones em fila (colher → liquidificador → geladeira) com o tanque baixando: um pouco, metade, quase vazio (pisca vermelho). Pão e termômetro aparecem como "conta". | "Quanto mais pesado, mais o meu corpo paga a conta.": no "conta", o tanque vazio vira uma notinha "CONTA: 6 PÃES". | — |
| 14 | 140.0–145.1 | Volta à cozinha (fundo normal), médio do Téo comendo o último pedaço de pão, pensativo. | "Faz sentido: a física diz que energia não aparece do nada.": uma setinha de giz sai do pão → barriga → olho → geladeira (a energia não aparece, ela troca de lugar). "Eu não era mágico.": ele dá de ombros. | O pão, depois a câmera em "mágico". |
| 15 | 145.1–148.2 | Close do Téo, push-in lento. | "Eu era só… um atalho.": um meio sorriso. No "atalho", um whoosh e um whip-pan para a direita que vira a transição para o corredor. | A câmera. |
| 16 | 148.2–150.4 | Corredor: plano aberto, de frente, com o Téo chegando de mochila. Os figurantes passam no plano médio e faixas de sol cortam o chão. | "Naquele dia eu ainda fui pra aula.": ele boceja ou anda devagar, ainda cansado. | Para a frente, para o fim do corredor. |
| 17 | 150.4–152.0 | A Lara entra pela direita em câmera levemente lenta (velocidade 0.8 por 1 s): fone no pescoço, caderno no peito, cabelo balançando leve, luz da janela atrás dela. | "E lá tava a Lara.": Téo TRAVA no meio do passo, com o pé ainda no ar por um instante. | Téo: a Lara. Lara: o caderno / à frente (não o vê). |
| 18 | 152.0–155.5 | Close do Téo de 3/4 (a Lara passando desfocada no primeiro plano, sem cobrir o rosto dele). Push-in. | "…nunca tive coragem de dar nem um 'oi'": ele levanta a mão para acenar e desiste, coçando a nuca. Bochechas ficam rosadas. | A Lara (seguindo enquanto ela passa). |
| 19 | 155.5–156.6 | Médio da Lara. Um figurante de mochila esbarra no ombro dela; o caderno escorrega e cai, abrindo no ar. | — | Lara: o caderno caindo. |
| 20 | 156.6–158.3 | Insert do caderno no chão: ele PARA a 10 cm do chão, para e sobe devagar, girando de leve, até a mão dela (que ainda está aberta). Corte rápido para o olho do Téo: lampejo azul nas pontas do cabelo (0.4 s). | Lara segura o caderno, confusa. | Téo: o caderno (sem piscar). Lara: o caderno → a mão. |
| 21 | 158.3–159.7 | Médio da Lara, que vira devagar e PEGA o Téo no flagra: ele está encarando o caderno, com a mão meio levantada e congelada no ar (plano dele por cima do ombro dela). Dois figurantes olham de relance e seguem andando. | "…Foi você?": sobrancelha levantada. Téo abaixa a mão depressa. | Lara: o Téo. |
| 22 | 159.7–160.8 | Close do Téo. | "Foi o vento.": vermelho até as orelhas (bochecha e orelha tingem), sorriso amarelo e olhos fugindo para o lado. | Desvia para o lado e volta para ela. |
| 23 | 160.8–163.5 | Plano dos dois (over-the-shoulder do Téo, o rosto dela livre). | "Tá. O vento. Dentro do prédio.": ela olha para as janelas FECHADAS (corte rápido de 0.4 s nas janelas, nenhuma folha mexendo), volta para ele, dá um meio sorriso irônico e vai embora, colocando o fone. | Lara: as janelas → o Téo. Téo: a Lara. |
| 24 | 163.5–~170 | Plano aberto, com o Téo sozinho no corredor e os figurantes passando. Câmera recua devagar. | "Primeira conversa da minha vida com ela. E eu menti.": ele bate a testa de leve com a mão. "Mas não ia ser a última vez que ela ia me pegar.": no fim, a Lara olha para trás por cima do ombro, lá no fundo, por um instante (gancho). Termina com corte seco no fim da fala. | Téo: o chão, depois a Lara indo. Lara: olha para trás 0.5 s. |

## Regras de continuidade
- **Cozinha:**
  - Colher sempre DENTRO da tigela, ventilador desligado no chão, foto na geladeira.
  - Relógio abaixo do armário (1.15, 1.82): ~8:50 no liquidificador e ~9:20 na geladeira.
  - O ímã que cai continua no chão depois.
- **Mesmos personagens e figurino da parte 2:**
  - Téo sem mochila em casa e com mochila no corredor (saiu de casa).
  - O respingo de vitamina some quando os dois se limpam no plano 4 (~114.8): o Téo com a manga e o Caio com a gola. Daí em diante, nenhuma mancha.
- **REGRA 2:** idêntica à REGRA 1 em estilo e tempo.
- **Esquema de giz (planos 11–13):** traço branco a ~70% e azul do poder. Nada de branco cheio na tela inteira (abaixo de 85%).
- **Olhos:**
  - Sempre paralelos.
  - Sem piscar enquanto ele segura algo (planos 2, 5, 20).
  - Piscadas naturais no resto.
- IDs com prefixo `TEXTO_` / `EFEITO_`, sem `<img>`.
- Câmera nunca dentro de objeto.
- Nada cobre o rosto do Téo ou da Lara, inclusive os figurantes.

## Sons que a cena pede (para o som)
- **Cozinha:**
  - Ambiente de manhã continua (rua, passarinhos, zumbido da geladeira, tic-tac).
  - Liquidificador: chacoalhar do copo, "pop" da tampa, splash da vitamina, "clac" ao cair na base.
  - Geladeira:
    - rangido grave e tremor crescente
    - ímãs vibrando e um ímã batendo no chão
    - garrafas tilintando dentro
    - o compressor engasga
    - "TUMP" grave ao cair, com louça tremendo (colher tilinta na tigela)
  - Téo caindo sentado (baque surdo), ofegante.
  - Ronco de barriga.
  - Pães: crocância de pão francês e papel do saco, um "plim" curto por pão no contador.
  - Mão na testa: "tss" curto de chapa quente (piada).
- **Zumbido do poder proporcional ao peso:** leve no liquidificador, forte e "forçado" (grave, tremendo) na geladeira, curtinho no caderno.
- Clique da luz interna da geladeira acendendo e apagando.
- Téo ofegante (118–121).
- Passo do Caio para trás quando a geladeira cai (118.2).
- Porta do armário de baixo (109.5) e do armário de cima (120.7).
- **Placa REGRA 2:** o mesmo whoosh da REGRA 1.
- **Esquema de giz:** riscado de giz, "puf" do braço sumindo, pisca do tanque vazio (bip baixo), papel da notinha.
- **Transição:** whoosh no "atalho".
- **Corredor:**
  - Ambiente de corredor: conversas abafadas sem palavras claras, passos de tênis no piso, porta de sala abrindo e fechando ao fundo, mochila.
  - Sem sinal de escola (faculdade no Brasil não tem).
  - Na entrada da Lara, o ambiente abafa (som "subaquático" leve) por 1 s e volta.
  - Esbarrão, caderno batendo no ar e páginas.
  - Caderno subindo: um zumbido bem baixo e curto, o mesmo timbre da colher.
  - Lara pondo o fone: clique leve.
