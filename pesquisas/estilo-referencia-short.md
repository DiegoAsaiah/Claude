# Estilo de referência — Short "Instalei uma peça de GUERRA na nuca..." (ANIME #4)

Fonte: análise local (folha de contato 1 fps, detecção de cortes, quadros-chave, loudness). Sem transcrição (whisper não instalado; ElevenLabs não usado). Vídeo e quadros NÃO vão pro repo.
Obs.: a descrição fala do "Téo" e de "ANIME #4": parece ser um episódio do próprio formato "Nesse Mundo". Mesmo assim, as histórias abaixo são todas novas.

## 1. Estilo visual
- **Híbrido 3D + personagem 2D chapado.** Os cenários são 3D low-poly com luz neon, e os personagens são bonecos "palito" estilizados: cabeça redonda grande, olhos de ponto, contorno preto fino, cores lisas e corpo fino e comprido (cabeça ≈ 1/5 da altura). Nos closes o rosto vira um cartoon de traço preto (estilo Cyanide/Bob Esponja simplificado).
- **Paleta:** magenta e rosa-choque no chão molhado, roxo e azul-petróleo no céu, ciano e verde-neon nos implantes e no HUD, âmbar nas janelas. Fundo quase sempre escuro com fontes de luz saturadas.
- **Chuva constante:** riscos brancos verticais em primeiro plano (uma camada 2D por cima de tudo). É a assinatura visual do mundo.
- **HUD diegético:** saldo "R$ 0,00" flutuando sobre cada pessoa, placas com textos-piada ("BRAÇO NOVO EM 48X SEM JUROS"), etiquetas verdes e vermelhas.
- **Câmera:** planos fixos ou com dolly lento, contra-plongée nos prédios, plano aéreo de cidade "empilhada", closes frontais no rosto pra emoção.
- **VFX:** contorno brilhante (glow verde) no personagem com poder, desaturação azul na câmera lenta (gotas paradas, fumaça parada), speed lines radiais em "EM CÂMERA LENTA", sangue no nariz como custo do poder, números gigantes "400" com textura.
- **Clímax "anime de verdade":** de 128 s a 141 s há uma montagem em moldura retangular com flashes de anime 2D detalhado (outro traço), painéis divididos e letreiros enormes ("CAMARADA", "ESPECIAL"). **Isso parece ser material de terceiros: NÃO replicar com cópia.** Dá pra fazer o mesmo efeito com arte nossa.
- **O que faz ser "cyberpunk ANIME #4":** chuva + neon magenta/ciano + implante que brilha + dinheiro como regra do mundo + cidade vertical de classes (cubos empilhados vs Torre).

## 2. Dinâmica de edição
- 112 cortes em 180 s: **plano médio de 1,6 s (mediana 1,4 s)**. Cortes por 30 s: 17 · 20 · 22 · 14 · 14 · 25. O mais longo dura 13 s (a montagem do clímax).
- **Gancho (0–3 s):** close do protagonista com o implante e o corte, aos 0,6 s, pro plano aberto do mundo, com a regra dita na primeira frase ("Nesse mundo, todo mundo tem X"). A regra e a injustiça ficam claras em menos de 10 s (a ambulância passa direto pelo pulso vermelho).
- **Curva:** 0–25 s regra e injustiça · 25–60 s vida do herói (mãe, pobreza, o 400 na chuva) · 60–100 s problema na escola e decisão · ~100–120 s instalação da peça (ironia de preço) · 115–128 s poder em câmera lenta · **128–141 s clímax** · 141–165 s custo e volta pro mundo (metrô, pulso zerado) · 165–180 s virada final, com nova personagem e "OPS".
- **Re-ganchos** a cada 15–25 s: um número/preço novo, uma placa-piada, uma reação em close.
- Cortes em rajada (0,03–0,2 s) nos picos: 58 s, 72 s, 122 s, 143 s, 159 s.

## 3. Narração e roteiro
- **POV:** narrador em 1ª pessoa (o protagonista adolescente), com abertura em 3ª ("Nesse mundo...") e passagem para "eu". Pela descrição: frases curtas, cortes secos, reticências dramáticas, humor ácido sobre dinheiro.
- **Frase-gancho:** "Nesse mundo, [regra absurda]. [Consequência boa]. [Consequência cruel]... nem que seja [pessoa amada]."
- **Fórmula do título:** "Instalei [peça proibida/forte] em [parte do corpo] e [o mundo mudou de um jeito visual]" + 1 emoji.
- **Stakes:** um preço concreto em R$ ou em aluguéis, a mãe se sacrificando e a vergonha na escola.
- **Final:** virada com personagem misteriosa ("OPS") ligando de volta ao começo. Pede pra ver de novo e pede comentário. Segundo o GOSTO, não prometer sequência.
- **Descrição:** primeira linha = regra com emoji 🚑; depois "ANIME #N, uma história animada cyberpunk sobre [nome], [idade]..."; bullets com 😶 ⚡ 👀 🔎 🔔; caça a easter eggs; mascote ("o Roberto 🐶"); hashtags #NesseMundo #anime #cyberpunk #historiaanimada #shorts.

## 4. Texto na tela
- **Uma a duas palavras por vez**, sincronizadas com a fala (karaokê palavra a palavra), em CAIXA ALTA.
- Fonte sans bold condensada (tipo Montserrat/Anton ExtraBold), branca, com contorno ou sombra preta fina, pequena (~4% da altura). Fica **centralizada na altura de ~72%** (terço inferior), sem caixa de fundo.
- Palavras-impacto viram letreiro gigante (Anton/Impact branco com contorno rosa) no centro.

## 5. Som
- Loudness integrada **−14 LUFS** (padrão das plataformas). Áudio estéreo a 48 kHz.
- A música não pôde ser medida a fundo: a impressão é de synthwave/dark eletrônico por baixo da voz, com chuva contínua como ambiência, SFX de glitch, de impacto e de "whoosh" nos cortes rápidos e silêncio/abafamento na câmera lenta.
- Voz jovem masculina (adolescente/jovem adulto), tom seco e irônico. A mixar com a voz à frente e a música a −18/−20 dB sob a fala.
- Escolher as vozes só da biblioteca ElevenLabs e mostrar 3 opções por som ao Asaiah.

## 6. Viabilidade no nosso pipeline
| Elemento | Dá? | Como |
|---|---|---|
| Cenário 3D neon + chuva | Sim | Three.js: MeshToon/Lambert, emissivos, fog, plano de chuva instanciado (LineSegments) por cima; bloom via EffectComposer se o renderAt aguentar |
| Personagem palito chapado | Sim | personagem-2d.js como sprite/plano em cena 3D (billboard), ou personagem-3d.js com MeshBasic + contorno (backface inflado preto) |
| HUD R$ sobre a cabeça | Sim | CanvasTexture em sprite |
| Câmera lenta azul / glow | Sim | desacelerar o tempo da cena no renderAt + pass de cor; glow = contorno emissivo duplicado |
| Speed lines, letreiros, legendas palavra a palavra | Sim | canvas 2D em overlay; tempos vindos da voz (timestamps) |
| Close de rosto expressivo | Sim, com cuidado | rosto 2D em canvas: regras de olhar e piscar do GOSTO |
| Montagem de anime "de verdade" (128–141 s) | **Não** | não temos anime 2D desenhado à mão, e copiar é proibido. Substituir por montagem nossa: painéis divididos, poses-chave do nosso boneco com traço grosso, flashes de cor e letreiros |
| 112 cortes / 3 min | Caro | muitos planos = muitos cenários e ângulos. Reaproveitar 5–6 sets com ângulos variados |

## 7. Três histórias originais
Sem personagens, nomes, mundo nem trama da referência.

### A) "Instalei um relógio de areia no peito e o tempo passou a me cobrar juros ⏳" — RECOMENDADA
- **Gancho:** "Nesse mundo, cada pessoa nasce com 80 anos no peito. E quando falta dinheiro... você paga com horas."
- **Personagens:** Bia, 15 anos, faz entregas de patinete; o avô Seu Dito, relojoeiro que está "ficando sem tempo"; Kaio, o agiota do tempo, de sorriso dourado.
- **Batidas:** 1) regra: o mercado aceita minutos de vida; um idoso desmaia no caixa. 2) A vida de Bia: o avô vende anos pra pagar a farmácia dela. 3) O contador do avô fica vermelho: 3 meses. 4) Ela acha uma ampulheta proibida que guarda o tempo dos outros. 5) Instala: os neon da cidade desaceleram e ela vê o tempo escorrendo das pessoas como areia brilhante. 6) Ela "devolve" anos roubados pelo agiota num clímax de câmera lenta. 7) O custo: o cabelo dela fica branco na ponta. 8) Fim: o avô acorda com 10 anos a mais... e o contador dela começa a correr. "OPS", e o pedido: "comenta: você venderia 1 ano?"
- **Por que essa:** a regra visual é simples de mostrar no nosso 3D (contador e areia brilhante como sinal de poder consistente), o custo é bem visível e o vínculo neta-avô é forte. Não depende de luta complexa.

### B) "Instalei um ouvido de cofre e passei a ouvir a senha de todo mundo 🔊"
- **Gancho:** "Nesse mundo, pensar alto custa caro: cada pensamento vira áudio que alguém pode comprar."
- **Personagens:** Nico, 17 anos, surdo de um ouvido; a irmã caçula Lua; a influenciadora-corretora Dona Vera.
- **Batidas:** regra → a família endividada por "pensamentos vazados" → implante barato de ferro-velho → ele ouve a cidade inteira em camadas → descobre quem vende os pensamentos da irmã → invade a central de áudio num clímax de som parado → custo: perde o ouvido bom → fim: escuta UM pensamento que não devia ser dele.

### C) "Instalei uma sombra emprestada e minha luz virou moeda 🌑"
- **Gancho:** "Nesse mundo, a luz do sol é alugada. Quem não paga... anda na sombra pra sempre."
- **Personagens:** Duda, 16 anos, mora no andar sem janela; o melhor amigo Tito; a guarda da luz Capitã Ross.
- **Batidas:** regra → o bairro escuro → a mãe com uma doença "de falta de sol" → um contrabandista instala uma sombra viva nela → ela engole lâmpadas e devolve luz → clímax: apaga a cidade inteira por 10 s → custo: some do espelho → fim: a sombra começa a andar sozinha.

## 8. Riscos
1. A montagem de "anime de verdade" do clímax não pode ser imitada com material de terceiros, e nosso traço não chega lá: é preciso criar um clímax próprio (painéis e letreiros) sem perder impacto.
2. O ritmo de 1,6 s por plano em 3 min (~110 planos) multiplica cenários, ângulos e checagens de colisão: reaproveitar sets.
3. Legenda palavra a palavra e cortes no beat exigem timestamps exatos da voz (instalar whisper ou usar os alinhamentos da TTS).
