# Lições de animação (leia antes de começar)

Tudo que já deu errado neste projeto e como evitar. Uma linha por item. Ao corrigir nota do cliente ou da revisão, **acrescente a lição aqui**.

## 0. Ranking dos erros que mais voltam (contagem de 24/12, ~110 achados: notas do Asaiah em GOSTO-ASAIAH "Ele sempre pega", tabela da seção 11, REVISAO_PARTE7/8/9 e git log)
Só as notas do PRÓPRIO Asaiah (~30 com tempo marcado):
| # | Tipo | Notas | Exemplos |
|---|---|---|---|
| 1 | **Sobreposição / contato** (atravessa, mão não encosta) | ~11 | 432,2 braço do coronel · 484,6 mão na perna · 670,2/670,4 mão e braço no banco · 676,8 porta · 678,2 grade · 55,1 relógio no armário · 811,86 mãos sem contato · tecido no corpo |
| 2 | **Velocidade / ordem / entrada** (rápido, duro, sem antecipação, surge do nada) | ~8 | 508,4 cadeira · 668,0 e 721,2 resgate duro · 811,86 levanta antes do contato · 817,57 Lara do nada · cabeça indo e voltando · celular entrando de repente |
| 3 | Anatomia da mão/braço (lado, cotovelo, piloto, virar o corpo todo) | ~6 | 521,9 · 629,4 · 702,4 · 641,9 · caderno · copo |
| 4 | Lógica/clareza (memória solta, plano sem história, saída sem porta) | ~4 | 23,6 · 654,7 · 716,8 |
| 5 | Efeito/render falso (sangue bola, relógio piscando, janela pintada) | ~4 | 55,0 · 334,1 |
Somando os achados da revisão: legibilidade/enquadramento (~24) e continuidade de roupa/lugar (~13) também são muito frequentes, mas quase sempre pegos pela revisão; **sobreposição (~20) e velocidade (~11) são os que escapam até o Asaiah**.
Por isso existem os detectores automáticos (base/ferramentas/checa-colisao.mjs e checa-velocidade.mjs) e o skill obrigatório `.claude/skills/animar-cena/SKILL.md`.

## 1. Regras de ouro
- Cadeia de toda ação: CAUSA → alguém PERCEBE (olha) → REAÇÃO no rosto (0,8–1,5 s) → CONSEQUÊNCIA.
- Nada importante dura menos de ~0,6 s; na dúvida, mais longo. Feito para olho humano.
- Nada atravessa nada: mão, perna, braço, cabeça, parede, móvel, câmera.
- Nunca exportar nem publicar sem a palavra exata do cliente.
- Plano no papel (PLANO_PARTEn.md) aprovado antes de animar; som só depois da imagem travada.
- Nenhuma cena (memória/flashback) sem contexto: cartão, fala ou transição que explique.
- Confira você mesmo em quadros renderizados (base/captura.mjs); não aprove pela palavra de outro agente.

## 2. Corpo e mãos
- Contato antes de movimento: objeto só se mexe depois que a mão encosta. Use **uma função de posição compartilhada** para objeto e mão.
- Pegar cadeira: olha → anda → antecipação → agarra → cadeira se move só após o contato → senta.
- Sentado: `P.cadeira` (pés no chão, joelho dobrado); mãos sobre os joelhos, nunca dentro das pernas.
- Segurar caderno/livro: pelas bordas laterais, palmas para dentro (não invertidas).
- Segurar copo: palma virada para o copo (para dentro); confira a mão espelhada.
- Mão em vidro/parede: `P.palma`/`P.palmaL` com a palma no plano da superfície.
- Braços cruzados: um braço por cima do outro com folga; confira de 3 ângulos.
- Mãos livres com casaco (Helena): pose de descanso por fora do casaco, nunca enfiada no quadril.
- Carro/ônibus: interior em escala real (cabeça não bate no teto, perna não atravessa console).
- Celular/objeto na mão: dedos fecham até encostar, sem atravessar (base/pegada.js). Tapa na testa idem: para na pele.
- Mãos com dedos longos e finos, 3 falanges articuladas; respiração move cabeça e ombros.
- Ação com regra (poder) mostra a causa uma vez com calma; montagem depois só lembra.

## 3. Olhos, piscar, cabelo
- Os dois olhos olham o mesmo alvo, com o mesmo desvio; nunca convergentes.
- Se o alvo de gaze não move a pupila, defina as pupilas diretamente.
- Cabeça vira com easing (sem ida-e-volta ao olhar o celular).
- Pálpebra nunca abaixo de ~50% fora de piscada. Piscar a cada 2,5–5 s (0,12–0,15 s); sem piscar em esforço/poder.
- Poder do cabelo: no escuro < ~.55 lê como preto; corrida ~.6–.65; esforço máximo 1,0. Teste em 640x360.
- Fios de cabelo: uma malha só (merge) com balanço na GPU.
- No 1º quadro de cada corte, reposicione o olhar; ele continua igual ao fim do plano anterior (sem salto).
- Cabelo do Téo: fios curvos sem calota, fundo escuro raspado por baixo dos fios (sem buracos); siga guia-cabelo.md.
- Cabelo azul só quando o poder age; tirar o olho do alvo desliga o poder (regra 1) e o cabelo apaga.

## 4. Ritmo e câmera
- Close não corta o topo da cabeça: recue 0,3 m ou fov +15%.
- Câmera nunca dentro de cabeça, objeto ou parede; confira o 1º quadro após cada corte.
- Efeito grande (campo de força) ≤ ~1/4 do quadro; abra o plano.
- Objeto pequeno importante grande o bastante para ler; detalhe fino (rachadura) largo, borda clara, tempo em quadro.
- Etiquetas/texto longe de postes e estruturas.
- Reação em duas batidas (sério → sorriso), não uma.
- Tempos são de batida: voz mais longa → batida cresce; nunca encolhe abaixo do mínimo.
- Inserts (caderno, papel, tela) ≥ 0,8 s cada; montagem em tela de celular ≥ 1,2 s por item e sempre dentro da moldura.
- Nada novo entra entre câmera e personagem num afastamento: use raycast para tirar carros/placas/cabos da frente.
- Rig assentado no quadro do corte; folga em cima da cabeça no enquadramento.
- Objeto de contexto (caderno etc.) precisa de tempo para ser apresentado antes de importar (+ segundos se preciso).

## 5. Objetos e cenário
- Z-fighting (relógio piscando/atravessando armário): afaste alguns mm do plano do pôster/parede, `polygonOffset` e/ou `renderOrder`.
- Casas são ocas: janela de verdade (buraco, peitoril, cortinas, interior); nada de vizinho em janela “pintada”.
- Interiores em escala humana; meça com o personagem dentro.
- Objeto não sai pela borda sem motivo (colher vai à frente do rosto, não para fora do quadro).
- Sangue de nariz: filete fino escuro; seco = marca plana. Nunca bola vermelha.
- Gráfico/texto fica dentro do papel/tela onde está.
- Colher flutuando: posicionada a cada quadro pela câmera real: ponto boca–queixo → 25 cm para a câmera → 2,5 cm à direita; fica na frente da metade de baixo do rosto, boca livre; cai dentro da tigela, nunca no chão.
- Gráfico em papel: escala que cabe (1×/4×/16×); só sai do papel se for intencional.
- Campo de força e reflexos: azul (e amarelo), nunca verde; confira em quadro de teste.
- Relâmpago: 2 quadros, só no céu, nunca na tela inteira nem sobre cartela.
- Placas recorrentes (REGRA 1/2/3): mesmo estilo, escala, fonte, tempo de entrada e mesmo som; entram antes da fala.
- Objeto que deve ficar parado (prova de regra) não se mexe nem 1 mm.
- Celular: sem rolagem dupla; tela com conteúdo coerente com a cena.

## 6. Continuidade com cenas anteriores
- Plano do gancho repetido depois bate exatamente com a abertura (carro, faróis, porta, posição); compare com cena01-gancho.
- Personagem que aparece num plano está lá desde antes (Caio na moto desde b2).
- Mudou base/personagem-3d.js: renderize partes antigas antes/depois, 0 pixels diferentes.
- Figurino, cabelo, objetos e hora do dia iguais entre cortes.

## 7. Desempenho do player
- Carregar a parte seguinte só nos últimos 12 s da atual.
- Flags só de prévia `?previa=1&px=K`: limita pixel ratio, sombra a cada 3º quadro; render final (captura.mjs) não muda.
- Mesclar geometrias estáticas com BufferGeometryUtils; cabelo numa malha só.
- Conferir draw calls (`renderer.info.render.calls`) e reduzir.
- Prévia sem MSAA e na resolução da tela; busca na linha do tempo com pointer events, sem pausar a reprodução.

- Página nova montada por pedaços (monta.sh): o ÚLTIMO pedaço precisa terminar com `</script></body></html>`. Sem isso o módulo nunca roda, nenhum erro aparece e a captura só dá timeout em `window.pronto` (parte 8).
- Em `printf` para criar monta.sh, não escape `&&` (vira `\&\&` e o cat não roda: página com 0 bytes).

## 8. Estúdio ao vivo (OBRIGATÓRIO em todo projeto — é assim que o Asaiah revisa)
Modelo pronto: revisao/index.html + revisao/montar.sh (copiar e trocar as tabelas). Nunca criar outro tipo de revisão.
- Vale para QUALQUER vídeo, mesmo fora deste repo e mesmo quando o pedido diz "render": mostrar primeiro no estúdio (artifact ao vivo com som). Exportar MP4 só com "pode exportar" (nota 25/12, Contrato de 10 Segundos).
- Olho de boneco: embutido na cabeça, nunca colado por fora (ele pegou o olho saltando da cabeça).

**Como funciona**
- Cada cena é uma página HTML com `window.renderAt(t)` e `window.pronto` (t = tempo da página): toca no navegador em tempo real, sem exportar vídeo.
- index.html encadeia as partes em iframes (1280×720 escalados por `ajusta()`) numa linha do tempo global. Tabelas no topo do script: `VIDEOS`, `CEN` (nome, início global), `ARQ` (arquivo), `NOME`, `FIM` (fim de cada parte; o último = fim do vídeo), `existe`, `FALAS` (voz, início global), `TRILHAS` (stem de SFX, início).
- **Relógio mestre** (`tick/ancora/agoraT`): o tempo vem do AudioContext; vozes e stems são agendados em sincronia (`sincSom` corrige deriva > 0,15 s).
- **Controles:** Tocar/pausar, ◀ quadro / quadro ▶ (1/30 s), −1 s / +1 s, velocidades 0,25× 0,5× 1× (áudio só em 1×), volume e mudo, botões das partes com tempo, barra arrastável (mouse, toque, caneta) com dica do tempo, teclado (espaço; ← → 5 s; Shift+← → ou , . um quadro). Efeito REW quando o roteiro pede.
- **Tela cheia:** Fullscreen API + trava paisagem; no iPhone (sem Fullscreen API) gira 90° via CSS usando visualViewport (--W/--H); em tela cheia o vídeo ocupa tudo, controles por cima com degradê, partes e botões de quadro escondidos, toque no vídeo esconde/mostra, somem sozinhos 3,5 s tocando. Testar em iPhone emulado (Playwright devices['iPhone 13']) com e sem requestFullscreen.
- **Otimização (obrigatória):** só a parte atual e as vizinhas ficam carregadas (`gerencia/carrega/descarrega` → `about:blank` nas outras; cada cena tem seu WebGL); carrega a próxima quando faltam 12 s; áudio baixa só o que está perto do ponto atual, até 3 por vez, e solta trilhas longas distantes (`precarrega`); texto/DOM só muda quando o valor muda.
- **Anotações:** botão "Anotar aqui" grava no db `notas` {video,t,texto,feito:false,criado}. Lista por tempo; clicar no tempo pula; marcar feito. O Claude lê `notas` feito=false a CADA mensagem dele e relata no chat; ao corrigir, merge feito:true com ifVersion.
- **Sons:** db `sons` {momento,t,opcoes[3],escolha}: cartão com play de cada opção, botão para pular ao momento, escolha 1-based. Arquivos em revisao/sfx/<id>_opN.mp3 (−18 LUFS, pico −1). Depois da escolha: ESC no stemN.py e remontar a trilha.
- **Diário:** db `diario` {p0001…}: uma frase por evento (≤120 caracteres, sem detalhe técnico), poucas notificações. Agentes escrevem em revisao/diario-pendente.txt; só o Claude principal grava.
- **Publicação do estúdio:** artifact privado do claude.ai com banco (capability db, leitura view / escrita owner). Antes de atualizar: `bash revisao/montar.sh` (copia cenas, áudio, base, three.js para revisao/, que é gitignored) → publish_files em modo patch, caminhos relativos a revisao/, com base_version. Dizer "atualizei", nunca "publiquei". Mandar o mesmo link sempre.

**Como criar num projeto novo (passo a passo)**
1. Copiar revisao/index.html e montar.sh; trocar caminhos `animacoes/<projeto>/` e as tabelas; `existe` = true só nas partes prontas.
2. Parte nova: iframe novo; atualizar VIDEOS, CEN, ARQ, NOME, FIM, existe, os laços com nº de partes (`k<N`, `i>N-1`, lista de HEAD), TRILHAS, FALAS; incluir a cena e dependências no montar.sh.
3. Smoke test com Playwright: clicar no botão da parte, esperar `pronto`, tocar 3 s, conferir som e sem erro no console; testar tela cheia no iPhone emulado.
4. Criar o artifact com db (notas, sons, diario) na primeira vez; depois sempre patch no mesmo slug.
5. Toda melhoria do estúdio volta para este modelo (revisao/ no main) e para esta seção.

**Exportação final** (só com "pode exportar"): `node base/ferramentas/exporta.mjs quadros|audio|monta` lê CEN/ARQ/FIM/FALAS/TRILHAS do index.html, renderiza JPG em blocos de 450 quadros com 4 processos (retoma se cair; ~4 h para 14,5 min em 4 núcleos), recria o REW, mixa a −14 LUFS com limitador a −4 dBFS (o AAC sobe o pico ~3 dB). `CORTE=` corta o fim (fade 0,3 s). MP4 > 100 MB fica fora do git. Para ele assistir: cópia CRF 26 (<500 MB). Para o Buffer: cópia 2-pass ~740k (<100 MB).

## 9. Vozes
- Gemini: sem instrução de estilo (faz inventar palavras via API); emoção vem da pontuação.
- AI Studio: lote por personagem para poupar cota (~10 pedidos/modelo/voz/dia). Gerar cedo, logo após o plano.
- Modelo lite tem clique nos primeiros 10–12 ms: corte o início.
- Cortar nas pausas com DP por frase; verificar por transcrição quando possível.
- Gerar todas as vozes logo após o plano aprovado; anotar tempo de cada frase (palavra a palavra) para encaixar batidas.
- Agente passa de ~150 mil tokens? Escreve PASSAGEM.md e é trocado (agentes chegaram a 160–250 mil).

## 10. Sons
- Página com 3 opções por som; cliente escolhe. Síntese provisória até a escolha.
- Alinhar arquivos de opção pelo momento-chave (impacto), não pelo início.
- Ducking sob a fala: pico ≈ -12,5 dB; limiter sobre toda a janela da voz, incluindo pausas internas.
- Ducking do ambiente 4–6 dB (sob fala -5 dB), subida 150 ms, retorno 400 ms; limiter na soma L+R.
- Opções de SFX em revisao/sfx/<id>_opN.mp3, -18 LUFS, pico -1.
- Nada que soe como chuva em cena seca: sons repetidos (mordidas, passos) são eventos separados com picos limitados, não cama contínua.
- Pulso grave/impacto depois do pico de outro som (trovão), embaixo da cauda, nunca junto.
- Som-chave recorrente (placa REGRA) é o mesmo em todas as aparições; troca em todos os stems quando o cliente escolhe.
- Vozes de fundo/multidão sem palavras.
- Stem só é montado depois que a revisão aprova a animação com tempos finais.
- Quando o cliente manda escolher sozinho: só fontes CC0 (Freesound, filtro "Creative Commons 0"; a página de busca e as prévias -hq.mp3 abrem sem chave), conferir "publicdomain/zero" na página de cada som e registrar id + licença na seção `sons` do PLANO.
- Stem fácil de re-temporizar: todo evento como (batida, segundos depois do início) e tabelas MIN/FO lidas do c0N.js; partes ainda não animadas usam as batidas do PLANO e é só rodar de novo (modelo: animacoes/rei-arthur/audio/bin/sons.py).
- Música e efeitos em arquivos separados, mas o limitador de −12,5 dB é calculado sobre a SOMA dos dois e aplicado igual nos dois (senão a soma passa de −12,5). Música −8 dB sob fala, ambiente −5 dB.
- Guardar em audio/bruto/ só o trecho usado de cada fonte (trilhas longas pesam).

## 11. Erros que o cliente pegou
| Erro | Causa | Como evitar |
|---|---|---|
| Colher sai da tela | trajetória sem alvo | animar até a frente do rosto, conferir no quadro |
| Cena de memória sem explicação | sem contexto narrativo | cartão/fala/transição |
| Relógio bugando, atravessando armário, piscando | z-fighting no plano do pôster | afastar do plano, polygonOffset, renderOrder |
| Vizinho em janela bugada | casa maciça, janela pintada | casa oca, janela real, peitoril, cortinas |
| Mãos invertidas no caderno | rotação errada | bordas laterais, palmas para dentro |
| Cabeça indo e voltando ao olhar celular | sem easing; gaze não movia pupila | easing na cabeça, pupilas direto |
| Bola vermelha sob o nariz | sangue como esfera | filete fino escuro; seco = marca plana |
| Braços cruzados do Vargas se atravessando | poses sem folga | camadas com folga, vários ângulos |
| Mãos do Téo dentro das pernas | pose de pé reaproveitada | mãos sobre os joelhos |
| Mão virada no copo | mão espelhada | palma para dentro, conferir os dois lados |
| Mãos da Helena enfiadas no casaco | pose atravessa roupa | descanso por fora do casaco |
| Pegar cadeira ruim | objeto andava sem contato | olha→anda→antecipa→agarra→move→senta; posição compartilhada |
| Player pesado/travando | tudo carregado, sombras, draw calls | carregar nos últimos 12 s, ?previa=1, px limitado, sombra 1/3, merges |
| Gancho não batia (revisão) | plano refeito sem comparar | comparar com cena01-gancho |
| Perna no console / cabeça no teto (revisão) | carro pequeno, pose de pé | P.cadeira, interior em escala |
| Pupilas convergindo (revisão) | cada olho com alvo próprio | mesmo desvio nos dois olhos |
| Câmera dentro de cabeça/objeto (revisão) | não conferido após corte | 1º quadro após cada corte |
| Rachadura invisível (revisão) | linha fina escura | larga, borda clara, lascas |
| Cabelo sem azul no escuro (revisão) | poder baixo | ≥ .6 na corrida |
| Etiqueta em cima de poste (revisão) | posição fixa | área livre |
| Close justo demais (revisão) | fov apertado | recuar 0,3 m / fov +15% |
| Campo de força em 1/3 do quadro (revisão) | plano fechado | abrir o plano, efeito na borda |

## Parte 7 — rodada 2 (notas do cliente)
- **Veículo x boneco**: veículos andam para −z, o boneco olha para +z em ry=0. Quem pilota/dirige precisa de `ry = veiculo.ry + π`, e as mãos vão em `veiculo.localToWorld(guidão)` (chame `updateMatrixWorld` antes).
- **Virar sentado**: nunca gire o corpo inteiro (o quadril atravessa o banco). Use `P.giro` (gira só o tronco, em `base/personagem-3d.js`) e mais `faceX` para a cabeça. Vale também em pé, para gritar por cima do ombro.
- **Plano que conta causa e efeito**: se a fala é "o comboio contra o ônibus", o plano mostra os dois. Um plano só do ônibus é um plano errado.
- **Mão perto de encosto/apoio de cabeça**: mire no vão entre os bancos ou ao lado do apoio, com a palma aberta. Nunca mire atrás dele.
- **Carro de fora menor que o cenário de dentro**: o boneco sentado de dentro vaza pelo teto no plano externo. Abaixe-o (`agacha`) nos planos externos.
- **Chão real**: todo boneco usa `chao(x)` (pista y=0, calçada y=.18) e fica entre as grades. Confira a câmera também: ela não pode ficar fora da grade.
- **Carro na calçada**: alargue o mundo (ponte 6,4 → 8,4 m) em vez de espremer o carro. Depois confira o gancho (cena01-gancho).
- **Cotovelo para dentro**: ao empurrar ou estender os braços, defina `P.poloR = V(1,-.7,-.2)` e `P.poloL = V(-1,-.7,-.2)`.
- **Figurantes instanciados variados**: guarde traços por instância (altura, largura, idade, roupa, calça, pele, 4 cabelos, cor, curvatura). Ponha os mais diferentes nos índices que aparecem de perto. Use 10 chamadas de desenho para todos.
- **Ninguém nasce de trás de objeto**: quem sai de um ônibus sai por uma porta real (vão escuro + folha que gira), começando *dentro* dele.
- **Ajuda de mão em mão**: as mãos dos dois saem da **mesma função** (`pasMao`/`macaneta`), para que não haja folga nem atravessamento. O ciclo é: alcança → segura → puxa dando um passo para trás → solta → volta. Cada ajuda dura 1,2 s. A multidão rápida sai sem ajuda num plano aberto.
- **Forçar uma porta**: 2 trancos falhos (porta −0,07 rad, corpo para trás) e no 3º ela abre com desaceleração e um leve balanço.
- **Campo/esfera que envolve o veículo**: se alguém precisa alcançar a porta, encolha o campo naquele eixo durante a ação.
- **Mudança na base**: prove com diferença zero (`compare -metric AE`) em 2 quadros de cada parte, renderizando com o arquivo antigo (`git show <commit>~1:arquivo`). O `git stash` não serve se a mudança já estiver commitada.
- **Braço atravessando o banco (rodada 3)**: não basta a mão estar livre. O braço inteiro (ombro → cotovelo → mão) precisa de um caminho livre. Ponha chaves intermediárias: subir na frente do peito e passar POR CIMA do encosto. Confira todos os quadros do gesto a 15 fps, não só a pose final.
- **Atravessou a porta**: a folha abre TODA (≈1,5 rad) antes de o boneco se mexer. Se a folha aberta bloqueia o caminho seguinte (correr para a frente), ele a empurra de volta antes. Verifique com uma câmera de cima (`&cam=x,y,z,alvoX,alvoY,alvoZ,fov`: posição + ponto olhado, não ângulos).
- **Rosto de lado em POV**: um POV colado no rosto de quem olha deixa o outro rosto enorme e cortado. Recue a câmera ~1 m na linha entre os dois e faça o personagem girar o corpo para o outro (`RY(p, alvo)`) no fim do movimento.
- Som (parte 8): bip de monitor gerado no stem a partir da MESMA função bpm da cena (c09_f_cam.js), então o bip cai no pico da linha verde e acelera junto; vibração do celular passa por um "gate" com os pulsos exatos da animação (sfx8.py).

## Parte 8 — rodada 1 (revisor)
- Regra do tamanho: objeto ou gesto que conta a história precisa de ≥ ~1/10 da altura do quadro; se não tiver, insert (copo ≥ 1,5 s, batida na porta ≥ 0,8 s). Medir no quadro 640x360 antes de entregar.
- Antes de animar, abrir o último quadro da parte anterior e copiar roupa/cores de cada personagem (recolorir com `matsDe(grupo,'hex')` sobre as cores do estilo em personagem-3d.js; tons toon claream, escolher mais escuro que o alvo).
- Close de fala: câmera do lado para onde o personagem olha (rosto 3/4), girar o corpo (`ry`) uns 0,45 rad para a câmera; expressão em 3 fases (`raiva→cans→lemb` com sm) mexendo mCurve, browDet, browSad, eyeOpen, nod e o olhar.
- Dois personagens juntos: gire os dois ~0,45 rad para a câmera e posicione o terceiro fora da silhueta deles.
- Trocar câmera de várias linhas com script: apague o resto do `case` antigo (sobrou um `else` solto e a página não carregou).
- Mão em insert 2D (canvas): punho grande saindo da borda + indicador com unha + nós dobrados; nada de retângulo.

## Parte 8 — rodada 2 (revisor)
- Closes de rosto: tirar sombra da cabeça dos personagens (`cab.traverse(o=>{if(o.isMesh){o.receiveShadow=false;o.castShadow=false;}})`). A sombra do olho/sobrancelha (luz direcional com sombra) vira um disco claro em volta de UM olho. Revisar closes a 1280 px, não em miniatura.
- Para descobrir o que é um artefato: copie a página, exponha `window.__pick(x,y)` com Raycaster(camK) e liste geometria/material/cor do que está no pixel. Se nada bate, é sombra/luz.
- Acessório no rosto (curativo): pequeno (≈ 1/5 do olho), na ponte do nariz, na superfície da cabeça com lookAt para fora.
- Cenário que volta: copiar o bloco do mundo da parte original (cores, rodapé, porta, objetos) e mudar só a luz.
- Contraplano: câmera na direção para onde o personagem olha (vetor de frente pelo `ry`), um pouco de lado, fov ~40.
- Em `sed`, `&` na substituição vira o texto achado: use python para inserir código com `&&`.

## Parte 8 — notas do Asaiah (811,86 e 817,57)
- Contato entre personagens: o IK estica o braço até o limite e PARA, sem avisar. Sempre medir a distância real das mãos (expor `window.__mao()` com getWorldPosition das mãos) em vários quadros; aperto bom = distância ≈ 2 × meia mão (0,04–0,05). Se não alcança: aproximar o corpo (passo), dobrar (`agacha`+`slouch`) ou mudar o ponto, nunca aceitar o vão.
- Aperto de mão: modo de mão novo `'aperto'` em base/personagem-3d.js (palma para a esquerda do dono, polegar por cima, `P.apertoCurl` 0..1+ fecha os dedos). Cada mão fica meia mão para a DIREITA do dono a partir do ponto comum (`maoAperto` na cena 09) → palmas encostadas sem atravessar.
- Ordem de ação a dois numa tabela de tempos (`AP={ofer,olha,vai,toca,puxa,sobe}`): um evento só começa depois do anterior terminar; a subida usa `sobe > puxa > toca`.
- Personagem que entra: começar visível ANTES (andando, saindo da porta), câmera do lado que deixa a porta livre da silhueta, e o olhar de alguém do quadro levando até ela.
- Comentário `//` numa linha de `case` com várias instruções engole o resto da linha (página não carrega). Em linha única de câmera use `/* */`.
- `agacha` para quem está de pé (Téo) também: quem chama baixa o grupo `.22*ESC*agacha` e chama `anima` de novo (ver prepara da cena 09).

## Parte 9 — rodada 1 (revisor)
- Personagem que volta: copiar o visual da ÚLTIMA cena em que ele apareceu (cores, roupa, acessórios como as bochechas da P2) e comparar lado a lado um quadro dela com um quadro novo, no mesmo tamanho. Mesmo estilo não basta: a luz muda a cor (luz de celular forte deixou o rosto branco e o moletom azul-claro).
- Lugar que volta: reaproveitar o construtor dele (bloco do mundo da cena original) E o enquadramento-chave (relógio, cacto, janela no quadro); a pose também (sentado à mesa).
- Luz pontual perto do rosto (luz do celular): no máximo ~.2; acima disso estoura a pele e tinge a roupa.
- Olho sem monóculo no estilo 'teo': o bojo branco do olho (MeshBasic '#dedad0') pega outra faixa de luz que o rosto. Melhor: esconder esse bojo (`o.visible=false`) e deixar só a íris com o anel; vale para todo personagem toon com esse olho. Conferir a 1280 px.
- Cabelo novo `cabeloTipo:'franja'` em base/personagem-3d.js: curto com franja reta (menina de Osaka).
- Objeto perto do foco num insert vira "traço preto" sem leitura (canto do caderno): tirar do campo do insert.
- Cartão de pergunta e resposta (SIM/NÃO) entram juntos, na fala da pergunta certa.
- Comentário `//` colado no meio de uma linha que o python/sed insere engole o resto: usar `/* */` também em inserções por script.

## Parte 9 — rodada 2 (revisor)
- POV segurando celular com o rig toon: a pegada põe o antebraço NA FRENTE da tela vista do olho. Solução: câmera no eixo da tela (normal do celular, ~.45 m), alvo um pouco acima (celular na borda de baixo) e esconder só no POV a manga direita (cilindros/esfera do moletom perto da mão, `mangaVisivel`); o punho fica fora do quadro, então não aparece o corte.
- Mão no POV pega sol de frente e vira "luva branca": com a cabeça escondida, dá para esquentar o tom do material de pele só nesse plano.
- Parâmetros de câmera/objeto na URL (`&pd=&py=&lx=&lz=`) para testar várias versões num render sem editar o fonte; depois fixar o valor bom como padrão.
- Objeto da tela final: mover no mundo E conferir os planos em que ele aparece de novo (a luminária no centro da mesa ficou na frente da menina no vídeo). Conferir `?guias=1` no início e no fim do empurrão.
- Figurante a partir do estilo de outro personagem: dá para mudar o visual só na cena (casca de cabelo `SphereGeometry` aberta na frente + toro nas pontas, `pup.scale`, cílios no pivô do olho, esconder a sobrancelha), sem tocar em base/personagem-3d.js (nenhum diff nas outras partes).

## Detectores automáticos (24/12)
- `node base/ferramentas/checa-colisao.mjs <cena>` e `checa-velocidade.mjs <cena>`: precisam do gancho `window.__cena` (skill animar-cena, exemplo em fonte-cena09/c09_f_cam.js). Sem ele há gancho automático pelos nomes padrão (sem contatos).
- Pegaram de primeira: Lara atravessando a folha da porta (cena09 t 75,1–75,8), Lara surgindo no meio do plano (t 75,07) e pulo de pose (t 77,27) no trecho que o Asaiah anotou em 817,57; braço do Caio trocando de pose em 1 quadro (t 71,9 e 73,27, `P.armL=[[0,...]]`); nós do Vargas 8 cm dentro do batente (t 39,5). Na versão ANTIGA da cena08 acharam o braço do Vargas no banco (t 45,1, nota 670,2/46,2) e o Téo atravessando a porta (t 52,3–52,7, nota 676,8), que somem na versão corrigida.
- O detector não troca o olho: roupa, cabelo, mão invertida e rosto ainda se conferem em quadros.
- Correção da parte 8 (25/12): troca de pose, de caminho ou de alvo do olhar dentro de `if`/`?:` sem chaves é a causa nº 1 dos saltos do checa-velocidade. Sempre interpole (chaves bt, Bezier com sm, pesos sm). Rodapé contínuo no vão de porta vira atravessamento de canela.
- Correção da parte 7 (25/12): (1) câmera que anda exige `cortes`+`soCortes:true` no gancho, senão o checa-velocidade acusa centenas de cortes falsos; (2) objeto que o personagem tem que atravessar (carro, porta) precisa ser oco de verdade; (3) mistura de vários alvos de mão: lerp em sequência, não média; (4) quando a mão troca de "dono" (porta → resgate, resgate → descanso), a mistura parte de onde a mão está.

## Rei Arthur (25/12) — lições gerais
- Câmera ANTES do `anima` (as pupilas usam a posição da câmera); se a câmera depende do personagem, posicionar, animar, recalcular e animar de novo.
- Chamar `P.anima(0)` ao criar o ator (sem isso a boca, esfera de raio 1, aparece gigante).
- Captura "igual à anterior": antes de suspeitar de cache, procurar erro de JS no trecho (um `//` engolindo uma declaração quebra só aquela batida).
- Troca de alvo do olhar sempre por mistura (`mixV(a,b,t,t0,.5)`); polo de cotovelo nunca null→vetor num quadro (fixar no reset).
- Pegada de cabo com `quatCabo(eixo,palma)`: a palma não pode ficar paralela ao eixo nem vir de (corpo−cabo) quando o cabo passa sobre a cabeça (vira num quadro); usar direção fixa do corpo e arco de lado.
- Vozes Gemini: com 429 no modelo padrão, usar MODELO=gemini-2.5-flash-preview-tts; passar ao whisper um array float32, não o arquivo; cortar falas por alinhamento palavra a palavra com o roteiro.

## Lições do Rei Arthur (parte 1)
- Contato com `alvo` Object3D mede a caixa: cabo inclinado engole a mão e esconde a folga. Use alvo função `t=>ponto`.
- Mão que vira num quadro: `giraMao(mao,q,w,quatRelax(grupo,±1))` (orientação inicial estável).
- IK no limite do alcance trava em silêncio: cotovelo para seco ou pula. Aproxime o personagem ou solte a mão.
- Pega levantada a ≥25–30 cm do rosto. Achado em "Tube#0d0d10" = tubo invisível da boca: antebraço raspando o queixo.
- Pupila sumida (olho branco) = posição NaN. Conferir `E.olhar` com números; função de mistura sem a duração dá NaN.
- Pegada de cabo: medir a distância do centro da palma à linha do cabo (normal 3–4 cm); acima de ~5 cm a mão não segura (IK no limite, sentado alcança pouco para baixo). Lupa: câmera a ~1 m da mão, de frente e de lado.

- **Anti-cache (erro real, Rei Arthur):** o navegador guardava as cenas antigas e o Asaiah não via nenhuma correção. O estúdio carrega cada cena com `&v=Date.now()` e o montar.sh troca os imports `./comum/*.js` por `?v=<timestamp>` a cada montagem. Todo estúdio novo deve fazer isso.

- **Visual "cartoon pintado" no three.js (sem Blender):** `base/pos-estilo.js` faz contorno de 2–3 px em espaço de tela (Sobel em profundidade + normais; `userData.semContorno` tira a linha, ex. neon), brilho só nos objetos `userData.neon`, névoa por profundidade, vinheta e filtro Kuwahara; `chaoMolhado()` dá chão molhado com reflexo borrado (Reflector em baixa resolução + rugosidade + poças de luz); `criarDOF()` usa BokehPass no fundo de close (com ~7 px de blur de canvas por cima para tirar o granulado). Luz de área = RectAreaLight + MeshStandardMaterial (chamar `RectAreaLightUniformsLib.init()`). Personagens 2D recortados: `base/svg-rig.js` (porta JS do svgrig: Parte, limb, anguloPasso, pontoMundo, svgImagem → desenha no canvas por quadro; renderAt pode ser async). Custo medido: ~1,1 s/quadro em 1080x1920 no SwiftShader (Blender EEVEE levava minutos).

## O Contrato de 10 Segundos / A Maleta (25–26/12) — lições
- Porta menor que o boneco = cabeça atravessa a parede. Bonecos têm cabeça de 1 m (topo ~2,9 m): porta ≥3 m de altura e ≥1,5 m de largura, personagem centrado no vão.
- Queda nunca dura: encolher (braços no rosto) → mergulho com braços abertos → bater, quicar, rolar → ficar largado → levantar no cotovelo. Objeto que ele segurava sai em arco.
- Sobreposição: conferir de cima se objetos da mesa (maleta aberta, aviso, celular) não se cruzam; tampa aberta ocupa espaço.
- Luz pontual forte estoura papel branco: baixar até o texto ler. SpotLight do farol gerava NaN no bloom (bloco branco/preto): passe que zera NaN logo após o RenderPass e farol só emissivo.
- Escala: câmeras ~2x a distância humana para esses bonecos.
- Read tool guarda imagem pelo caminho: cada folha de contato com nome novo.
- Buffer: YouTube aceita só 1 post por dia — ver a agenda (list_posts) antes de prometer data. "5 horas" é ambíguo: confirmar manhã/tarde (Asaiah quis 17h).
