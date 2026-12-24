# Plano da parte 8 · Capítulo 6 "DEPOIS"

**DECISÕES TOMADAS** pelo Asaiah: 1a (reconciliação), 2a, 3a, 4a (ver fim). Animação: `cena09-parte8.html`, fonte em `fonte-cena09/` (molde `fonte-cena07/` = laboratório/corredor da parte 6).

Começa no global **739.97** (fim da parte 7). Duração alvo **~84 s** (com a reconciliação), termina perto do global **824** (13:44).
Página: t=0 da página = global 739.97.
Regras: base/FLUXO-EQUIPE.md, base/LICOES-ANIMACAO.md, base/CHECKLIST-REVISAO.md, guia-cabelo.md, PASSAGEM.md, METRICAS.md.
**Regra deste plano:** tempos são de batida. Voz real mais longa → batida cresce; nunca encolhe abaixo do mínimo (reação 0,8–1,5 s; nada importante < 0,6 s). Cadeia sempre: CAUSA → alguém OLHA → REAÇÃO → CONSEQUÊNCIA.
Ritmo: capítulo calmo, de respiro. Câmera quase parada, empurrões lentos, sem tremor (só no copo subindo, leve).

## Continuidade
- Vem do preto da parte 7: voz longe da Lara "Téo… Téo…" (AUDIO_l03b_lara_eco.mp3) + bip de hospital. A parte 8 abre AINDA no preto com o mesmo bip (continua o som, não reinicia) e os olhos do Téo abrem para a luz branca.
- Téo: camisola de hospital (ou moletom da parte 6 se a Decisão pedir simplicidade: usar camisola azul-clara), curativo pequeno no nariz/sem sangue, olheiras leves, cabelo PRETO (poder fraco). Acesso de soro no braço esquerdo.
- Lara: mesma roupa da parte 7 (sem o casaco de chuva), com a **jaqueta jeans** (roteiro: "a jaqueta jeans dele") por cima, como cobertor. Usar a jaqueta jeans já modelada da Lara/Téo nas partes anteriores.
- Vargas: estilo 'vargas2', farda da parte 6, óculos (tira no b9).
- Caio: estilo 'caio', mesma roupa da parte 7 (molhada → agora seca), joelhos dobrados, cabeça baixa.
- Passou "dois dias": luz da MANHÃ (dourada-branca pela janela), contraste com o azul-chuva da ponte.

## Mundo
- **A · Quarto de hospital:** reaproveitar o laboratório branco das partes 5–6 (fonte-cena06/ e fonte-cena07/): mesma maca (vira leito com cabeceira levantada), mesmo monitor do batimento (linha verde + bip), luzes do teto. Acrescentar: janela grande com persiana e luz da manhã em faixas, cadeira de visita (a cadeira que a Helena puxou na parte 6), mesinha de cabeceira com **copo de plástico com água** (o mesmo copo do corredor da parte 6 — rima visual), suporte de soro, porta à direita com visor.
- **B · Corredor:** o corredor da parte 6 (b8 da parte 6), agora de dia: piso claro, luz da janela do fim do corredor, bebedouro. Banco/parede onde o Caio senta no chão.
- Fora da janela (só sugestão desfocada): manchas de gente/cartazes lá embaixo — os "trinta e oito famílias" (InstancedMesh baratos, LOD baixo, os mesmos figurantes da parte 7).

## Personagens e assets
- Reaproveitar: Téo, Lara, Vargas, Caio (todos existem), Helena (só se a Decisão 3 pedir), laboratório/maca/monitor/corredor (partes 5–6), copo (parte 6, base/pegada.js), figurantes da parte 7, celular do Téo (parte 5, tela "Lara: Era você no vídeo…").
- **Novo (barato):** camisola de hospital (troca de cor/forma da camiseta do Téo), jaqueta jeans dobrada sobre a Lara (cobertor), janela com persiana e faixas de luz, suporte de soro com tubo até o braço.
- Copo subindo: água balança dentro, gotas pequenas; sobe ~25 cm, treme, desce. Cabelo do Téo fica **azul fraco** só enquanto o copo sobe (poder fraco), volta a preto.

## Falas (todas reais; durações de audio/vozes-ai-studio.json)
| id | quem | dur | entra em t (G) |
|---|---|---|---|
| g51_teo | Téo narração | 5.64 | 4.5 (744.47) |
| l04_lara | Lara em cena, sonolenta | 1.28 | 13.0 (752.97) |
| t04_teo | Téo em cena, rindo | 0.73 | 15.5 (755.47) |
| l05_lara | Lara em cena | 4.57 | 18.0 (757.97) |
| g52_teo | Téo narração | 6.82 | 31.0 (770.97) |
| v05_vargas | Vargas em cena, na porta | 6.19 | 42.0 (781.97) |
| c08_caio | Caio em cena, baixo | 4.41 | 57.0 (796.97) |
| g53_teo | Téo narração | 4.96 | 63.0 (802.97) |
| g54_teo | Téo narração | 5.56 | 73.0 (812.97) |
Ordem = ordem do roteiro. Voz total ~40,2 s; o resto é olhar/reação (capítulo emocional, deixar respirar).
- t04 tem só 0,73 s: o riso tem que estar NO ROSTO antes e depois (ombros sobem 0,5 s antes, sorriso fica 1 s depois).

## Batidas (t = página; G = global = 739.97 + t)
| # | t (G) | Câmera | O que acontece | Quem olha / reação | Consequência | Falas |
|---|---|---|---|---|---|---|
| 1 | 0.0–4.0 (740.0–744.0) | POV do Téo | Preto + bip (continua da parte 7). Pálpebras abrem em 2 tentativas (0,6 s cada, vinheta preta em cima/baixo); luz branca estourada do teto vai entrando em foco. | — (POV) | Ele acordou. | — |
| 2 | 4.0–10.5 (744.0–750.5) | POV → close Téo no leito, empurra lento | Teto em foco; POV desce para o lado. Corte: Téo deitado, monitor bipando. Ele vira a cabeça devagar para a direita. | Téo olha o teto, depois procura ao lado (0,8 s); para na cadeira. | Motivo do próximo plano. | g51 |
| 3 | 10.5–14.5 (750.5–754.5) | Plano médio Lara na cadeira (POV-ish, sobre o ombro do Téo) | Lara dormindo na cadeira, cabeça torta, jaqueta jeans por cima. Abre os olhos devagar, vê o Téo acordado. | Lara olha o Téo: olhos sonolentos → reconhece (1,2 s), meio sorriso. | Liga os dois. | l04 |
| 4 | 14.5–17.5 (754.5–757.5) | Close Téo | Téo ri baixinho (ombros, dor nas costelas: careta curta 0,4 s no meio do riso). | Téo olha a Lara; sorriso fica 1 s depois da fala. | Piada interna (vento da parte 2/5). | t04 |
| 5 | 17.5–23.5 (757.5–763.5) | Plano duplo lateral (os dois no quadro, janela atrás) | Lara se endireita, tira a jaqueta de cima, fala meio brava meio rindo. | Lara olha o Téo direto; Téo desvia os olhos (0,6 s) e volta, sem graça. | Prepara o gesto. | l05 |
| 6 | 23.5–30.5 (763.5–770.5) | Insert mãos → close Téo → mesinha | Lara põe a mão sobre a dele (pegada, sem atravessar). Téo olha a mão (0,8 s) → fica VERMELHO (bochechas, 1,2 s). Cabelo azul fraco; o copo na mesinha sobe sozinho ~25 cm, tremendo, água balançando. Lara vê o copo (0,8 s), olha o Téo, sobrancelha sobe e sorri (1,2 s). Téo arregala, o copo desce torto e fica em pé (cabelo volta a preto). | Téo: mão → Lara; Lara: copo → Téo. | O poder voltou (mostrado antes de dito). | — |
| 7 | 30.5–38.5 (770.5–778.5) | Close no copo (gotas) → Téo olhando a própria mão | Téo abre e fecha a mão; um tremor no copo de novo, bem menor (poder fraco). Ver Decisão 2 (segundo sinal). | Téo olha a mão, sério (1 s), depois leve alívio. | Explica o poder. | g52 |
| 8 | 38.5–41.5 (778.5–781.5) | Plano aberto do quarto, porta à direita | Batida na porta (2 toques). Lara solta a mão rápido. Vargas aparece no batente. | Os dois olham a porta (0,8 s); Téo tenso (1 s): ombros sobem, lembra a cela. | Medo de ser levado de novo. | — |
| 9 | 41.5–49.0 (781.5–789.0) | Plano médio Vargas na porta, leve contra-plongée → contra-plano Téo | Vargas TIRA OS ÓCULOS (41.5–42.3, antes da fala), dobra e guarda. Fala sem entrar. | Vargas olha o Téo nos olhos (primeira vez sem óculos). Téo: tensão → surpresa (1,2 s) no "ninguém mais vai te trancar". | Liberdade. | v05 |
| 10 | 49.0–52.0 (789.0–792.0) | Close Téo → Vargas | Téo faz que sim, pequeno. Vargas faz um aceno de cabeça e sai. Lara aperta a mão dele de novo. | Téo olha a porta vazia 0,8 s; respira (ombros descem). | Fecha o conflito com o Estado. | — |
| 11 | 52.0–57.0 (792.0–797.0) | Corredor, plano aberto, câmera baixa (mesmo eixo do b8 da parte 6) | Téo sai do quarto de camisola, empurrando o suporte de soro (rodinhas). Para. No chão, encostado na parede, Caio sentado, joelhos dobrados, cabeça baixa. | Téo vê o Caio (para no meio do passo, 1 s). Caio ouve as rodinhas, levanta a cabeça devagar (0,8 s) e olha o Téo. | Encontro. | — |
| 12 | 57.0–62.5 (797.0–802.5) | Plano médio Caio de cima (POV do Téo) → close Caio | Caio fala sem levantar; olha o Téo e baixa os olhos no "não tô pedindo". | Caio olha Téo → chão. Téo, imóvel, olhos no Caio. | Pedido sem pedir. | c08 |
| 13 | 62.5–72.5 (802.5–812.5) | Close Téo → plano dos dois (perfil 3/4, os dois rostos legíveis) | g53 sobre o close (raiva antiga → cansaço → lembrança da ponte). SÓ DEPOIS de "…quem voltou pra ponte": Téo estende a mão aberta (68.3); Caio olha a mão ~1 s, olha o Téo, segura (69.6); Téo puxa e o Caio levanta (69.8–71.0, peso, Téo dá meio passo para trás); os dois de pé, mãos ainda juntas, sorriso pequeno entre eles (71.0–72.5). Sem abraço. | Téo olha o Caio; Caio: mão → Téo → sorriso tímido. | Perdão que veio depois. | g53 |
| 14 | 72.5–80.0 (812.5–820.0) | Plano aberto do corredor, câmera recua devagar; luz da janela do fim | Os dois de pé, soltam as mãos; Caio dá um tapinha no ombro do Téo. Lara aparece na porta do quarto e vê os dois (sorri). | Lara olha os dois. | Moral do vídeo. | g54 |
| 15 | 80.0–84.0 (820.0–824.0) | Close na mesinha do quarto → insert do celular | Celular do Téo vibra ao lado do copo; tela: "Dra. Helena enviou um vídeo" (≥ 1,2 s); o dedo do Téo toca no play; corta para preto. | — | Puxa Osaka. | — |

Total **~84 s**, 15 batidas, global 739.97 → ~824.

## Cabelo, olhos, rosto
- Cabelo: PRETO o tempo todo; **azul fraco** só b6 (copo sobe) e um lampejo em b7; volta em 0,5–0,8 s.
- Piscar a cada 2,5–5 s em todos (Lara pisca mais lento no b3, sonolenta). SEM piscar no b6 enquanto o copo sobe. Pálpebras ≥ 50% sempre (b1 é POV, exceção pela vinheta).
- Vermelho no rosto do Téo: b6 (sobe em 0,6 s, fica até b7). Lara corada leve no b6 quando sorri.
- Olhos sempre na ação: teto b1–2, Lara b3–5, mão b6, copo b6–7, porta b8–10, Caio b11–13. Os dois juntos, nunca vesgo; reposicionar no 1º quadro de cada corte.
- Vargas pisca pouco, mas pisca; sem óculos do b9 em diante (óculos dobrados no bolso, não somem).

## Bom senso (a revisão confere)
- Mão da Lara sobre a do Téo sem atravessar (base/pegada.js); jaqueta jeans não atravessa a cadeira nem o corpo.
- Copo: água dentro acompanha a inclinação; o copo pousa na mesinha (sem flutuar acima nem afundar).
- Tubo do soro preso no braço, não atravessa lençol nem corpo; suporte rola com ele no corredor.
- Vargas não entra no quarto (fala do batente); porta abre pela dobradiça.
- Caio no chão: pés e bunda no piso, costas na parede, sem atravessar.
- Luz da manhã coerente: janela do quarto e do corredor do mesmo lado do prédio.
- Monitor bipa no ritmo do batimento; bip acelera um pouco no b6 (nervoso) e no b8 (porta) — piada visual para o público ler.

## Sons
| t (G) | som | opções |
|---|---|---|
| 0.0 (740.0) | bip de monitor (continua o da parte 7) + ar-condicionado | reaproveitar amb-lab op3 + bip da parte 6 |
| 2.0 (742.0) | respiração funda/lençol ao acordar | 1 |
| 4.0 (744.0) | passarinhos/cidade de manhã pela janela, baixo | 3 |
| 10.5 (750.5) | Lara se mexendo na cadeira, tecido da jaqueta | 1 |
| 23.5 (763.5) | bip acelerando + plástico do copo tremendo, água balançando | **3** |
| 28.5 (768.5) | copo pousando torto na mesinha | 1 |
| 38.5 (778.5) | batida na porta (2 toques) + porta abrindo | 1 |
| 41.5 (781.5) | óculos dobrando | 1 |
| 49.0 (789.0) | passos do Vargas indo embora | reaproveitar passos-equipamento |
| 52.0 (792.0) | rodinhas do suporte de soro + porta do quarto | 1 |
| 52.0 (792.0) | ambiente de corredor de dia (eco, vozes longe) | reaproveitar corredor op2 (dia, mais claro) |
| 76.0 (816.0) | gancho: celular vibrando (Decisão 4) | reaproveitar celular-madeira op3 |
- Música: piano leve e quente a partir do b3; some no b8 (porta, tensão), volta suave no b10; mínima no corredor (b11–13), cresce no b14 (moral), corta seco no gancho.

## Decisões para o Asaiah
1. **Como termina o momento do Téo e do Caio no corredor?**
   a) Téo não diz nada; estende a mão aberta, o Caio olha a mão 1 s e aceita, Téo puxa ele para levantar. Os dois ficam de pé, sem abraço.
   b) Só um aceno de cabeça do Téo (pequeno, 1 s); o Caio entende, baixa os olhos e sorri triste. Téo volta para o quarto (recomendado: honesto com "eu não perdoei", deixa a pergunta "o Caio merece perdão?" aberta para os comentários).
   c) Nada: Téo passa reto, para no fim do corredor, olha para trás 1 s e segue.
2. **Como mostrar que o poder voltou (fraco)?**
   a) Só o copo: sobe tremendo no b6 e treme de novo, menor, no b7 (recomendado: simples, o público lê na hora).
   b) Copo + as faixas de luz da persiana tremem/as lâminas giram um pouco quando ele fica vermelho.
   c) Copo + o bip do monitor dispara junto (piada sonora), sem outro objeto.
3. **A Dra. Helena aparece?**
   a) Não; só citada na narração do g52 (recomendado: capítulo já tem 4 pessoas, e ela volta no gancho de Osaka).
   b) Sim, rápida: no b7 ela está na porta conferindo o monitor e faz um "músculo" com o braço enquanto a narração fala "igual músculo machucado".
   c) Sim, mas só no fim (b14): é ela quem chama o Téo no corredor com o celular na mão, ligando ao gancho.
4. **Gancho para a seção final (Osaka)?**
   a) De volta ao quarto, o celular do Téo vibra na mesinha (ao lado do copo); tela grande: "Dra. Helena enviou um vídeo"; ele aperta play, corta para preto (recomendado: liga com a fala "a Dra. Helena me mandou um vídeo").
   b) Cartão "UMA SEMANA DEPOIS" sobre preto, e o som de um lápis girando numa mesa.
   c) Close no copo da mesinha girando sozinho devagar, sem o Téo no quadro, corta para preto (deixa no ar quem fez).

## Decisões do Asaiah (tomadas)
1. (a, ajustada) **Reconciliação:** Téo estende a mão aberta, o Caio olha ~1 s, segura e o Téo puxa ele para levantar. Calor, sorriso pequeno entre os dois, sem abraço. O aperto vem DEPOIS de "Mas eu lembro quem voltou pra ponte" (a narração vira perdão que veio depois).
2. (a) Só o copo (b6, e treme de novo menor no b7).
3. (a) Helena não aparece; só citada no g52.
4. (a) Celular vibra na mesinha, "Dra. Helena enviou um vídeo", play, preto.

## Ajustes da animação (cena09-parte8.html)
- Duração real **86,34 s**: global 739,97 → **826,31**. Falas (global): g51 744,47 · l04 753,31 · t04 756,09 · l05 758,59 · g52 771,59 · v05 782,81 · c08 798,40 · g53 803,91 · g54 815,11 (audio/tempos-parte8.json).
- Aperto de mão: g53 termina em 808,87; a mão abre em ~809,2, o Caio olha a mão ~1 s, segura em ~811,4, levanta até ~813,2, sorrisos até 814,6.
- Sem suporte de soro (risco de atravessar tubo/corpo sem ganho na história). A jaqueta jeans fica no colo da Lara o tempo todo (não muda de lugar sem mão).
- Vargas bate no batente com os nós dos dedos (porta já aberta para fora) e tira os óculos antes da fala.
- O monitor foi para trás da mesinha para não esconder o copo no plano aberto do b6.
