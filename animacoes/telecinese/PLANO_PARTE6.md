# Plano da parte 6 · Capítulo 4 "O PREÇO"

**PLANO APROVADO PELA REVISÃO** (ver fim). Decisões do Asaiah: 1a, 2c, 3a, 4A.

Começa no global **477.52** (fim da parte 5). Duração alvo **~145 s**, termina perto do global **622.5** (10:22).
Página: `cena07-parte6.html` (t=0 da página = global 477.52), fonte em `fonte-cena07/`.
Regras: base/FLUXO-EQUIPE.md (ritmo, olhos, lógica do mundo, ajustes 5–8), guia-cabelo.md, PASSAGEM.md.
**Regra deste plano:** os tempos são de batida. Se a voz real ficar mais longa, a batida cresce; nunca encolhe abaixo do mínimo (reação 0,8–1,5 s; nada importante < 0,6 s). Cadeia sempre: CAUSA → alguém OLHA → REAÇÃO → CONSEQUÊNCIA.

## Continuidade vinda da parte 5
- Mesmo DIA 2, à noite. O teste cego deu 10/10; a Lara mandou mensagem; o Vargas fazia contas e bloqueou o tablet ("PROJETO ...").
- Téo de moletom, casquinha de sangue seco no nariz. Celular dele: o mesmo da parte 5.
- O tablet do Vargas é o mesmo do gancho da parte 5 (mesma capa, mesmo tamanho).
- O Caio não atendeu de manhã (g28). Agora, à noite, atende.

## Mundo (lógica da cena)
- **E · Laboratório à noite:** mesmo laboratório branco da parte 5, luzes do teto em 50%, luz azulada dos monitores. Maca, eletrodos na testa do Téo com cabos até o monitor. Monitores: batimento (linha verde andando), temperatura, um desenho do cérebro com barra de energia. Vidro escuro onde o Vargas ficou (agora vazio). Zumbido de ar-condicionado.
- **F · Corredor da base:** corredor comprido, chão encerado com reflexo, luz fria a cada 3 m, um bebedouro no meio (é para onde o Téo vai: motivo de ele estar ali). Porta da sala do Vargas com vidro fosco e linha de luz por baixo. Janela da sala do Vargas dá para o pátio escuro com os carros pretos.
- **G · Alojamento do Téo:** quarto pequeno, cama de ferro, mesinha, janela alta com grade, relógio de parede, porta de metal com visor. Por baixo da porta, luz do corredor.
- **H · Quarto do Caio (só na ligação):** quarto apertado, luz só do celular e de um abajur, papéis na mesa com "ALUGUEL ATRASADO" legível, mochila no chão. (Decisão 3a: mostrar o Caio.) Papéis: 2–3 folhas brancas com carimbo/título vermelho "ALUGUEL ATRASADO" em letra grossa, uma presa na parede atrás dele (sempre visível no plano) e outras na mesa.

## Personagens e vozes
- Téo (Puck), Helena (Sulafat, estilo 'helena'), Vargas (Algenib, estilo 'vargas2'), Caio (Fenrir, estilo 'caio'). Todos já existem.
- Vargas fala v02 no celular (decisão 1a): sem personagem novo na sala; ele desliga no b11.
- **Soldado (decisão 2c, figurante sem fala):** tranca a porta no b21. Variante simples do estilo do Vargas em base/personagem-3d.js (via opts.cores / estilo próprio 'soldado'): ~25 anos, farda de campanha verde-oliva (base 'campanha' de uma opção de Vargas não escolhida), boina ou quepe, cabelo raspado escuro, SEM óculos, sem bigode, rosto neutro. Diferente o bastante do Vargas para não confundir (mais jovem, sem gravata/óculos). Olhos e piscadas como todos. Render de frente + corpo inteiro para a revisão antes de entrar na cena (não precisa de 3 opções: decisão já tomada).

## Falas (o som gera logo após o plano aprovado; SEM instrução de estilo no Gemini; NÃO gerar ainda)
| id | quem | texto |
|---|---|---|
| h03_helena | Helena | "Seu cérebro normalmente gasta uns 20% da energia do corpo. Quando você levanta o carro, ele pede quase o triplo. Sua temperatura chegou a 39 e meio." |
| g34_teo | Téo (narração) | "39 e meio é febre alta. Com 42, o cérebro começa a se machucar." |
| h04_helena | Helena | "Você tem um limite, Téo. E ele é bem mais perto do que parece." |
| g35_teo | Téo (narração) | "Um superpoder com bateria. E a bateria era eu." |
| v02_vargas | Vargas (atrás da porta, abafado na mixagem) | "…se ele aguenta um carro, com treino aguenta um tanque. E o amigo dele? Já recebeu?" |
| t02_teo | Téo (em cena, sussurro) | "O amigo dele." |
| v03_vargas | Vargas | "Ele vendeu o vídeo pra um canal grande. Depois vendeu pra gente o seu endereço. Duzentos mil. Não foi difícil." |
| g36_teo | Téo (narração, baixo) | "Meu melhor amigo desde os seis anos. Duzentos mil." |
| c06_caio | Caio (voz baixa, pela pontuação) | "Mano… eu ia te contar. Minha mãe tá devendo o aluguel faz três meses. Eu achei que ninguém ia se machucar." |
| t03_teo | Téo (em cena, firme, voz embargada) | "Tu prometeu. Olhando no meu olho." |
| g37_teo | Téo (narração) | "Eu podia arrancar aquela porta. Ia sangrar, ia ter febre, mas eu podia. Só que aí eu provava exatamente o que o Coronel queria: que eu era perigoso." |
| g38_teo | Téo (narração) | "Então eu esperei. Achei que tinha tempo pra pensar." |
| g39_teo | Téo (narração, mais baixo) | "Eu tinha menos de 24 horas." |
Tempos estimados com Puck ~2,3 palavras/s; quem anima ajusta pela duração real. t03 ecoa g23 ("Ele prometeu. Olhando no meu olho."): mesma frase, de propósito.

## Batidas (t = página; G = global)
| # | t (G) | Câmera | O que acontece | Quem olha / reação no rosto | Consequência | Falas |
|---|---|---|---|---|---|---|
| 1 | 0.0–2.5 (477.5–480.0) | Fixa, preto | Cartão "DIA 2 · 22h00" sobre o laboratório escurecido. | — | Situa: mesma noite. | — |
| 2 | 2.5–6.0 (480.0–483.5) | Plano aberto, empurra devagar | Laboratório à noite. Téo sentado na maca com eletrodos; Helena de pé no monitor. Bip do batimento. | Téo olha os cabos na testa, depois a Helena. Rosto cansado, pálpebras ~60%. | Prepara a conversa. | — |
| 3 | 6.0–19.0 (483.5–496.5) | Plano médio Helena + monitor; insert no monitor | Helena aponta o monitor: desenho do cérebro com barra "20%"; a barra sobe até "~60%" (o triplo) e fica laranja; aparece "39,5 °C". Tudo DENTRO da tela. | Helena olha o monitor, depois o Téo. Téo acompanha a barra subir; sobrancelhas sobem (1 s). | Público entende o custo. | h03 |
| 4 | 19.0–26.5 (496.5–504.0) | Insert do monitor, quase tela cheia | Termômetro na tela: marcas 37 / 39,5 / 42. O ponteiro sobe 37 → 39,5 e para; o 42 pisca vermelho. Números grandes, legíveis. | (Téo fora do quadro.) | Mostra o limite. | g34 |
| 5 | 26.5–29.0 (504.0–506.5) | Close Téo | Téo toca a casquinha do nariz com o dedo e olha o dedo. | Reação: preocupação, engole seco (1,2 s). | Liga o poder ao sangue. | — |
| 6 | 29.0–35.5 (506.5–513.0) | Contra-plano sobre o ombro do Téo | Helena tira os óculos, puxa uma cadeira e senta na frente dele, na altura dos olhos. | Helena olha nos olhos do Téo, séria e gentil. Téo sustenta o olhar. | Peso do aviso. | h04 |
| 7 | 35.5–41.0 (513.0–518.5) | Close Téo, luz do monitor | Téo olha as próprias mãos no colo. Cabelo PRETO (poder desligado). | Meio sorriso amargo (1,2 s), depois some. | Fecha o bloco "preço do corpo". | g35 |
| 8 | 41.0–45.5 (518.5–523.0) | Corredor, plano aberto, câmera baixa | Téo, de meia e moletom, anda até o bebedouro com um copo de plástico. Passa pela porta do Vargas (luz por baixo). Ouve a voz e para. | Téo vira a cabeça para a porta (olhos juntos na porta). | Motivo de ele estar ali + curiosidade. | — |
| 9 | 45.5–53.0 (523.0–530.5) | Plano médio lateral; vidro fosco com silhueta do Vargas | Téo encosta o ouvido perto da porta (sem tocar o vidro). Silhueta do Vargas andando com o celular no ouvido (decisão 1a); a silhueta fica dentro do vidro fosco. | Téo escuta, olhos parados na porta; no "tanque" arregala um pouco. | Revela o plano militar. | v02 |
| 10 | 53.0–56.0 (530.5–533.5) | Close Téo | Téo afasta o rosto da porta. | Confusão → suspeita (1,5 s, duas batidas). | Ele precisa saber. | t02 |
| 11 | 56.0–60.5 (533.5–538.0) | Plano por trás do Téo, porta à frente | Téo olha a maçaneta; cabelo azul-médio. A porta abre sozinha devagar (ele não toca: mãos ao lado do corpo, dedos tensos). O copo continua na mão, sem atravessar. | Téo olha a porta abrindo; Vargas vira (desliga a ligação), NÃO se assusta. | Confronto. | — |
| 12 | 60.5–66.0 (538.0–543.5) | Plano médio Vargas → insert do tablet (grande no quadro) | Vargas segura o tablet virado para o Téo, de propósito. Tela: contrato + "TRANSFERÊNCIA · Nome: CAIO · R$ 200.000,00". Texto dentro da tela, grande. | Téo olha o tablet (olhos descem); cabelo volta a preto (desconcentrou). Vargas olha o Téo, calmo. | Revelação visual antes da fala. | — |
| 13 | 66.0–75.5 (543.5–553.0) | Plano/contra-plano, Vargas sem óculos | Vargas fala devagar, sem emoção. No "Duzentos mil" coloca o tablet na mesa. | Vargas olha nos olhos do Téo. Téo olha o tablet, depois o Vargas. | A traição é confirmada. | v03 |
| 14 | 75.5–79.0 (553.0–556.5) | Close lento no Téo, silêncio (só zumbido) | Nada se mexe. O copo amassa um pouco na mão dele. | Choque → dor (1,5 s); queixo treme. Sem piscar. | Prepara a explosão. | — |
| 15 | 79.0–84.5 (556.5–562.0) | Plano por trás do Vargas, janela ao fundo; volta no Téo | O vidro da janela atrás do Vargas começa a rachar sozinho, uma linha de cada vez (cada estalo ≥ 0,6 s). Cabelo do Téo vai a azul forte (sem querer). | Vargas ouve o estalo, olha a rachadura (1 s), depois o Téo; canto da boca sobe de leve (ele gostou: "perigoso"). Téo olha o Vargas; no fim do b15 os olhos dele vão para o vidro (percebe o que está fazendo, 0,8 s). | O poder escapa da raiva. | — |
| 16 | 84.5–90.0 (562.0–567.5) | Close Téo; rachadura para | Por ter visto o vidro, Téo fecha a mão, respira; a rachadura para; cabelo volta a escurecer. Olhos molhados (sem lágrima caindo). | Dor contida (1,2 s). | Ele se controla. | g36 |
| 17 | 90.0–95.0 (567.5–572.5) | Alojamento, plano médio; insert do celular grande | Téo sentado na cama liga pro Caio. Tela: "Chamando… Caio". Toca 2 vezes. | Téo olha a tela, maxilar tenso. | — | — |
| 18 | 95.0–105.5 (572.5–583.0) | Quarto do Caio (decisão 3a), plano médio; insert dos papéis | Caio atende sentado no chão, celular na orelha, papel "ALUGUEL ATRASADO" na parede atrás. No "devendo o aluguel": insert de 1,5 s na mesa, papéis "ALUGUEL ATRASADO" grandes (letras ≥ 8% da altura do quadro). | Caio olha para o chão, nunca para frente; vergonha. Corte curto (≥ 1 s) no Téo: olha para a parede, pálpebras ≥ 50%. | Motivo do Caio. | c06 |
| 19 | 105.5–109.5 (583.0–587.0) | Close Téo | Téo fala baixo e firme. | Olhos molhados, sem raiva gritada. | Callback da promessa. | t03 |
| 20 | 109.5–113.0 (587.0–590.5) | Close Caio → insert celular do Téo | Caio abre a boca, não sai nada, abaixa a cabeça (1,2 s). Téo desliga: tela "Chamada encerrada". | Caio reage; Téo olha a tela apagar. | Fim da amizade (por ora). | — |
| 21 | 113.0–118.5 (590.5–596.0) | Plano da porta do alojamento; close no visor | Sombra de pés sob a porta. Pelo visor aparece o rosto do SOLDADO (decisão 2c), ombros e boina dentro da moldura do visor. Clique metálico: ele tranca por fora (mão na chave fica do lado de fora, fora de quadro), olha o Téo 1 s sem expressão e sai; o visor fica vazio e a sombra dos pés some. | Téo ouve o clique, vira para a porta (0,8 s), vê o soldado no visor; reação: incredulidade (1 s). Levanta e olha a maçaneta. | Ele está preso. | — |
| 22 | 118.5–131.0 (596.0–608.5) | Plano médio Téo + porta; close na maçaneta | Téo ergue a mão para a porta; cabelo vai azulando; a maçaneta treme, a moldura estala; um fio fino de sangue começa no nariz. No "perigoso", ele abaixa a mão; maçaneta para; cabelo volta a preto. Limpa o nariz com o punho do moletom. | Raiva → dúvida → decisão (cada uma ≥ 1 s). Olha a porta, depois a própria mão. | Ele escolhe não provar o Vargas certo. | g37 |
| 23 | 131.0–136.5 (608.5–614.0) | Plano aberto, câmera alta | Téo senta no chão, costas na cama. Olha a janela alta com grade, depois o relógio de parede (ponteiros em 22h47, sem números digitais para não brigar com o contador do gancho). | Cansado, pensativo; pisca devagar. | Falsa calma. | g38 |
| 24 | 136.5–141.0 (614.0–618.5) | Empurra devagar até o rosto | Silêncio quase total; só o tique do relógio. | Téo olhando o nada, pálpebras ~55%. | Prepara o gancho. | g39 |
| 25 | 141.0–145.0 (618.5–622.5) | Close no relógio de parede (decisão 4A) | O ponteiro dos segundos anda. Em 141.6 entra sobre o mostrador um contador branco grande "23:59:59" (dígitos ≥ 15% da altura do quadro, contorno escuro, centrado, dentro do mostrador) e cai a cada tique: 23:59:58, :57, :56. Corta para preto no tique de 145.0. | — | Puxa o Capítulo 5 (a ponte). | — |

Total: **~145 s**, 25 batidas, global 477.52 → ~622.5 (7:57.5 → 10:22.5).

## Cabelo e olhos (por batida)
- **Cabelo:** preto em b1–10, b12–14, b16–21, b23–25. Azul-médio em b11 (abrir a porta, esforço leve). Azul forte em b15 (raiva, sem querer). Azulando até médio-forte em b22 e voltando a preto quando ele desiste. Transições de cor em ~0,5–0,8 s, nunca de um quadro para o outro.
- **Olhos:** sempre na ação (monitor b3, mãos b7, porta b8–11, tablet b12–13, Vargas b13–15, celular b17/b20, porta b21–22, relógio b23). Os dois juntos, nunca vesgo. Reposicionar o olhar no 1º quadro de cada corte.
- **Pálpebras:** ≥ 50% fora de piscada, inclusive no cansaço (b2, b23, b24) e no choro contido (b16, b19).
- **Piscar:** a cada 2,5–5 s (0,12–0,15 s). SEM piscar em b11, b14–15 e b22 (esforço/poder). Helena e Vargas também piscam; Vargas pisca pouco (frio), mas pisca.
- Nariz: casquinha seca desde b1; fio novo de sangue só em b22 (fica até o fim).

## Bom senso (regra 6, a revisão confere com quadros próprios)
- Barra do cérebro, termômetro, contrato, "Chamando…", "Chamada encerrada": tudo DENTRO da moldura da tela.
- Tablet e celular grandes o bastante para ler (insert ≥ 40% da altura do quadro); "R$ 200.000,00" e "CAIO" legíveis em 640x360.
- Eletrodos presos na testa, cabos não atravessam corpo nem maca. Copo na mão (base/pegada.js), não atravessa os dedos; amassa sem sumir.
- Porta abre pela dobradiça, não atravessa o Téo. Rachadura fica dentro do vidro da janela, não passa para a parede.
- Papéis "ALUGUEL ATRASADO" legíveis em 640x360 (parede no plano médio + insert de 1,5 s).
- Contador "23:59:59" legível em 640x360, cada número ≥ 0,9 s na tela, dentro do mostrador do relógio.
- Soldado: rosto inteiro dentro do visor, não atravessa a porta; a porta continua fechada.
- Ninguém atravessa parede, porta, mão ou cabeça.

## Sons (o Asaiah escolhe os principais entre 3 opções; os outros com 1 opção)
| t (G) | som | opções |
|---|---|---|
| 2.5 (480.0) | ambiente do laboratório à noite (ar-condicionado + bip de monitor em loop) | 1 (reaproveitar amb-lab op3 mais baixo + bip novo) |
| 6.0 (483.5) | bip/subida da barra no monitor | 1 |
| 19.0 (496.5) | alerta do 42 piscando | 1 |
| 41.0 (518.5) | passos de meia no corredor + bebedouro | 1 |
| 45.5 (523.0) | voz do Vargas abafada atrás da porta | (mixagem, não é efeito) |
| 56.0 (533.5) | porta abrindo sozinha devagar (rangido) | **3** |
| 79.0 (556.5) | vidro rachando aos poucos | **3** |
| 79.0 (556.5) | zumbido do poder | reaproveitar campo-zumbido op1 |
| 90.0 (567.5) | toque de chamada | reaproveitar da parte 5 |
| 109.5 (587.0) | bip de chamada encerrada | 1 |
| 113.5 (591.0) | porta trancada por fora (trinco metálico) | **3** |
| 117.5 (595.0) | maçaneta tremendo + moldura estalando | 1 |
| 131.0 (608.5) | tique do relógio de parede | 1 |
| 141.6 (619.1) | gancho: tique alto do relógio + pulso grave a cada número do contador | 1 |
- Engolir seco (b5): reaproveitar. Música: cai no b14 (silêncio) e não volta até o gancho.

## Gancho do fim (decisão 4A)
- Close no relógio de parede; ponteiro dos segundos anda; contador branco "23:59:59 → 23:59:58…" sobre o mostrador. Corta para preto no tique. Puxa o Capítulo 5 (DIA 3).

## Pontos para a revisão conferir com quadros próprios
- Todos os textos de tela (b3, b4, b12, b17, b20) e a mesa do Caio (b18) legíveis e dentro dos objetos.
- Pálpebras ≥ 50% em b2, b16, b19, b23, b24. Sem piscar em b11, b14, b15, b22.
- Cabelo seguindo a tabela acima (preto → azul → preto) em b11, b15, b22.
- Primeiro quadro de cada corte (~20 cortes): olhar já na direção certa.
- Vargas olhando o Téo de verdade em b13 e b15.
- Soldado no visor (b21): legível, olhar no Téo. Contador do b25 legível.

## Decisões do Asaiah (tomadas)
1. (a) Vargas no celular atrás da porta, sem personagem novo.
2. (c) Um soldado tranca a porta (figurante simples, sem fala).
3. (a) Caio aparece no quarto, papéis "ALUGUEL ATRASADO".
4. (A) Relógio com contagem a partir de 23:59:59.
5. Pendente para depois da imagem: sons com 3 opções (porta abrindo sozinha, vidro rachando, porta trancada por fora).

## Aprovado pela revisão
Plano fiel ao capítulo 4 do roteiro (todas as falas, na ordem). Ritmo, olhos, pálpebras, cabelo e bom senso conferidos. Mudanças da revisão:
- Aplicadas as decisões 1a/2c/3a/4A; opções não escolhidas removidas (ajudante, sombra só, opções B/C do gancho).
- b15–16: Téo agora OLHA o vidro rachando no fim do b15 (cadeia causa → olha → reação → consequência); antes ele parava a rachadura sem ter percebido.
- b15: Vargas ouve e olha a rachadura por 1 s antes de olhar o Téo; cada estalo ≥ 0,6 s.
- b18: insert de 1,5 s nos papéis "ALUGUEL ATRASADO" + papel na parede sempre visível (legibilidade).
- b21: soldado no visor, com reação do Téo (1 s); batida +1 s (b22 começa em 118.5, termina igual).
- b23: relógio de ponteiro sem dígitos, para o 22h47 não confundir com o contador.
- b25: contador grande (≥ 15% da altura), dentro do mostrador, cada número ≥ 0,9 s.
- Soldado: variante do estilo do Vargas, com render de frente + corpo inteiro para a revisão antes de animar.

## Inícios das batidas (animação aprovada; t da página → global = 477,52 + t)
b1 0 · b2 2,5 · b3 6 · b4 19,8 · b5 27,3 · b6 29,8 · b7 37,5 · b8 43,8 · b9 48,3 · b10 57,8 · b11 61,6 · b12 66,1 · b13 71,6 · b14 82,1 · b15 85,6 · b16 91,1 · b17 97,2 · b18 102,2 · b19 112,7 · b20 117 · b21 120,5 · b22 126 · b23 140,4 · b24 146,4 · b25 150,9 · fim 155,5 (global 633,02). Vozes: audio/tempos-parte6.json (só c06 e g34 reais; demais estimadas).

**Nota:** com as vozes reais a parte 6 ficou com 146,67 s; o fim real é o global **624.19** (é onde a parte 7 começa).
