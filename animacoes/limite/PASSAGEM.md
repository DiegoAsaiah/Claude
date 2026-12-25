# LIMITE: passagem (personagens finais e cenários)

## Personagens finais (`base/limite-pecas.js`, criados com `criaPersonagem3D(atu, { estilo, camPos })`)
| estilo | base | o que mudou |
|---|---|---|
| `kaua` | kaua2 | Mão cromada na mão ESQUERDA do corpo, com riscos fortes e tela na palma legível. Pulseira no pulso DIREITO do corpo. Corta-vento com gola alta, zíper inteiro, faixa no peito e bolsos diagonais (sem cordão nem bolso canguru). Sobrancelhas visíveis. `olhoMin .66`. |
| `jussara` | jussara1 | Capacete mais alto, então as sobrancelhas aparecem. Uniforme impermeável com gola alta, carcela com 5 botões de pressão e barra mais longa. Pulseira com texto. |
| `iara` | iara2 | Braço hidráulico no braço DIREITO do corpo. Regata com alças, sem gola de moletom e sem "bolinha" no ombro esquerdo (pele à mostra). Sobrancelhas escuras abaixo da tira da lupa. |
| `nina` | nina2 | Sobrancelhas escuras. Bomber com gola e punhos de ribana escuros e etiqueta no peito. |

**LADOS:** o personagem olha para +z. No sistema, `s>0` (`maos.dir`, `armR`, `modeR`) fica em x>0, que é o lado ESQUERDO do corpo. De frente, ele aparece à DIREITA de quem olha. Por isso:
- Mão cromada do Kauã = `armR`/`modeR`/`P.maos.dir`. Para a palma ficar em quadro, use `modeR:'palma'`.
- Pulseira do Kauã = `armL`/`P.maos.esq`.
- Braço hidráulico da Iara = `armL`/`P.maos.esq` (lado s<0).
- Pulseira e holograma da Jussara = `armR`/`P.maos.dir`.

**API nova** (no objeto devolvido por `criaPersonagem3D`):
- Kauã:
  - `P.pulseira('R$ 9,00', '#39ff14')` troca o visor da pulseira e a cor do LED.
  - `P.palma('R$ 9,00', '#6ab8ff')` troca a tela da palma.
  - `P.holo('R$ 31.870 → JUSSARA M.', '#39ff14', 'subtítulo opcional')` mostra o holograma em sprite (sempre de frente para a câmera) na frente da palma. `P.holo(null)` esconde.
- Jussara:
  - `P.pulseira('LIMITE EXCEDIDO', '#ff2a3a')`.
  - `P.holo('EQUIPAMENTO SUSPENSO', '#ff2a3a', 'R$ 31.870,00')` mostra o holograma acima do pulso.
- Kauã, Iara e Nina continuam com o drone, o vapor e os pistões animando sozinhos em `P.anima(t)`.

**Mudanças em `base/personagem-3d.js`:**
- O braço agora expõe `ombro`.
- O kit do `extra` recebe `cordoes`.
- O `extra` pode devolver `{ anima, api }`.
- `C.olhoMin` define a abertura mínima do olho.

Os estilos antigos continuam iguais (testado em `teste-elenco.html` e na página de design). Para ver os finais: `design/index.html?p=kaua&f=1`.

## Cenários (`animacoes/limite/cenarios.js`)
`import { MONTADORES, montaTorre, ... , criaDroneCobranca, criaUrubuDrone } from '/animacoes/limite/cenarios.js'`

Cada montador funciona assim: `const S = montaX(THREE, opts)`, depois `cena.add(S.grupo)`, `cena.background = new THREE.Color(S.fundo)` e `cena.fog = new THREE.Fog(...S.nevoa)`. Chame `S.anima(t)` a cada quadro. `S.cam` é uma sugestão de câmera (`pos` e `alvo`) com fov 40, em 1080x1920. Todos os cenários já trazem as próprias luzes e chuva.

| Id | Função | Posições (`S.pos`) | Extras |
|---|---|---|---|
| T | `montaTorre(THREE,{raios:[3.2,41.5]})` | `jussara` (0,0,0), `vidro` z=-.45, `ancora`, `drone`, `andar312` | `S.corda(pontoMundo)` liga a corda da âncora ao guincho (chamar a cada quadro com `P.grupo.localToWorld(V(-.12,.78,.12))`). `S.drone` é o drone de cobrança. Também tem `S.silhuetas` e `S.raio`. Relâmpago nos tempos de `opts.raios`. As nuvens abaixo e o reflexo do vidro correm com t. |
| P | `montaBaseTorre` | `pouso` (0,0,0) | Calçada dourada molhada com poças e o letreiro TORRE ÁUREA. `S.corda` é um cilindro vertical (dá para esconder). |
| C | `montaBeco` | `kaua` (0,0,0), `urubu`, `letreiroIara` (.95,2.3,-9), `torre` (ao longe), `saida` (0,0,-16) | `S.urubu.anima` vira a cabeça sozinho. Para controlar, chame depois `S.urubu.cabeca.rotation.y = ...`. `S.letreiros[i].pisca`. A Torre aparece no fim do beco. |
| V | `montaViaduto` | `kaua` (0,.15,2), `outdoor` (0,5.6,-7) | `S.carros` passam sempre e `S.holo` é o outdoor que tremula. |
| B | `montaBorracharia` | `iara` (-.7,0,-1), `kaua` (.55,0,.7), `mesaTopo` (.9,.93,-1.6), `entrada` (3.9,0,2) (cortina), `caderno`, `calendario`, `radio` | `S.mesa` é o elevador (tampo a y .93). A 2ª lâmpada pisca. `S.tiras` é a cortina. |
| F | `montaBaile(THREE,{bpm:128})` | `kaua` (0,0,-1.2), `nina` (2.9,3.88,-4.6) (topo do paredão), `paredaoNina`, `grafite` | `S.batida(t)` dá o pulso 0..1. `S.drones[i]` circulam: com `d.livre = true` você controla a posição (para congelar ou derrubar). Os drones têm `projetar(texto, alvoLocal)` e `olho`. Também tem `S.povo` e `S.lasers`. |
| E | `montaEscritorio` | `silhueta` (0,0,-1.4), `tela`, `ponto` | `S.anima(t, toque0a1)`: a silhueta respira e, com `toque`, levanta o braço até a tela. `S.zoom(s, x, y)` dá zoom no mapa (para o "zoom no beco"). O ponto UNIDADE ZERO pisca. |

Drone de cobrança avulso: `criaDroneCobranca(THREE)` devolve `{ grupo, anima(t), projetar(txt|null, alvoLocal, cor), olho, luz }`. Ele tem o logo "BANCO ÁUREA" e o olho vermelho.

## Teste
- `animacoes/limite/testes/index.html?c=T|P|C|V|B|F|E` mostra cada cenário com os personagens dele.
- Imagens em `testes/cenario-{T,P,C,V,B,F,E}.png`, 1080x1920, quadro t=1.2.
- Render: `EXTRA="&c=C" node base/captura.mjs animacoes/limite/testes/index.html 1080 1920 1 1 <pasta> 1.2`

## Pendências e ideias
- O holograma da palma em plano aberto fica pequeno. Em close está ok; ajuste a escala do sprite se precisar (`limite-pecas.js`, `holograma(...)`).
- Na T, o reflexo do vidro é textura (não é espelho real). As silhuetas atrás do vidro ficam bem discretas.
- No beco, o urubu fica no alto à direita (1.85, 3.72, -2.2). Algumas câmeras não pegam o urubu, então suba ou vire a câmera nos planos dele.
- As ondas amarelas do som (87–95 s), as faíscas, os números verdes e o estouro eletromagnético são efeitos da cena: ainda não existem.
