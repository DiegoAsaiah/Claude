# Plano de mundo · cena01 (0–12 s) e cena02 (12–52 s)

Só plano por enquanto. Nada foi construído ainda.

## Base: o que o roteiro diz (roteiro.md, cap. 5)
- É o **DIA 3**, à noite, com chuva.
- A ponte estaiada é comprida e passa sobre um **rio largo**, perto da cidade.
- Um **comboio do Coronel** leva o Téo para a base militar. Ele vai num **carro preto**, e essa ponte é o único caminho.
- **O ônibus NÃO é do comboio.** É um ônibus de linha que vai ao lado do carro do Téo. A Lara está nele, indo visitar a avó.
  - A sugestão "o ônibus faz parte do comboio" contradiz o roteiro. Vou seguir o roteiro.
- O exército atrás do Téo é o próprio comboio, **já na ponte, parado onde freou e apontado para a base** (do lado oposto ao do ônibus que cai). O reforço chega de helicóptero.
- Por que o Téo está a pé: o comboio parou e ele saiu do carro. No insert de 1.15–1.75 s, a porta do carro preto aparece aberta atrás dele. O carro fica do lado seguro, na faixa ao lado do ônibus.

## O que os renders mostram hoje
- O rio (y −17) e duas fileiras de prédios (z −70 e z +95) **já existem no código**, mas não aparecem:
  - A névoa `Fog(16,80)` e o fundo `#0b1222` escondem tudo.
  - O rio é escuro e liso, sem reflexo.
- Resultado: em todo plano aberto (0, 9–12, 30, 40–50 s) a ponte parece flutuar no vazio.
- Faltam:
  - margens e morros
  - carros
  - placas
  - o carro do Téo
  - o próprio comboio na cena01
- Objetos sem movimento:
  - as luzes dos postes não piscam nem respingam
  - o rotor do helicóptero gira, mas o resto dele fica parado
  - os soldados ficam estáticos
  - as sirenes só existem como caixas, sem giro nem facho

## Elementos globais (valem para os planos da ponte nas duas cenas)
| # | Elemento | Como fazer | Custo |
|---|---|---|---|
| G1 | **Rio com chuva** | Plano grande em y −17 com MeshStandard escuro (#0c1626), rough .08 e metal .6 (reflete o envMap/cubeRT). Gotas: normalMap procedural de anéis animado por UV offset. Reflexo das luzes: uns 40 sprites verticais esticados (amarelos/brancos) sob prédios e postes, oscilando com sin(t). | baixo (1 plano + 40 sprites) |
| G2 | **Skyline com luz** | Usar as fileiras que já existem. Trazer z −70 para uns −45/−55 e z +95 para uns +60. Material das janelas com `fog:false` e opacidade .7, para brilharem através da névoa. Torre alta com luz vermelha piscando no topo. Uma camada mais distante como silhueta plana (1 textura canvas). | baixo (já são caixas e planos simples) |
| G3 | **Margens e morros** | 2 faixas de terra nas pontas da ponte (z ±80), com muro de cais iluminado por postes. 3–4 morros em silhueta (planos com recorte, cor #0f1628) atrás da cidade. Luzes amarelas nas encostas (casas): pontos com `fog:false`. | baixo |
| G4 | **Névoa em camadas** | Trocar a Fog para (22,140), para que a cidade apareça. Adicionar 3–4 planos de névoa baixa sobre o rio (sprites grandes, opacidade .15, deslizando devagar em x). | baixo |
| G5 | **Postes com poça de luz** | Já há 5 postes no lado +x. Espelhar 5 no lado −x. Em cada poste: decal circular aditivo no asfalto (círculo de luz) e um facho cônico fraco com a chuva visível dentro. Os PointLights continuam só nos 4 mais próximos da câmera, para limitar o custo. | médio (luzes; limitar a 4–6 ativas) |
| G6 | **Asfalto molhado** | Faixa de reflexo dos faróis e postes no deck (sprites alongados, aditivos, sem sombra). Respingos de chuva no deck: partículas curtas perto da câmera. | baixo |
| G7 | **Placas** | Pórtico verde sobre a pista na entrada da ponte: "BASE AÉREA 12 km →" e "CENTRO ←", em textura canvas. Placa de velocidade "60" num poste. Fica fora do eixo do rosto do Téo. | baixo |
| G8 | **Céu** | Nuvens baixas iluminadas de laranja por baixo pela cidade (gradiente no fundo, perto do horizonte). Relâmpago raro e fraco: 2 quadros, só no céu, nunca na tela inteira nem na cartela. Combina com o som de trovão. | baixo |

## Plano a plano

### cena01 · gancho
**0–2.4 s (ônibus vindo e ponte quebrando)**
- Fundo: rio (G1), skyline em z −50 visível entre os cabos, morros (G3).
- Gancho limpo: o **ônibus continua sendo a coisa mais clara e nítida** do quadro.
- Só **1 carro civil**, parado atrás do ônibus, com a luz de freio acesa.
- O carro preto e o comboio parado ficam escuros e desfocados ao fundo, com o pisca-alerta fraco (1.5 Hz).
- Nada de derrapagem nem jipe no gancho. O resto do trânsito só aparece depois de 6 s.

**1.15–1.75 s (insert do Téo em pé)**
- Atrás dele: o carro preto parado com a porta aberta e o comboio parado mais atrás, escuro e desfocado.

**2.4–6 s (ônibus no ar e close do Téo)**
- Atrás do Téo: o carro preto com a porta aberta e o pisca-alerta piscando.
- Atrás da cabeça fica uma **zona escura**, sem janelas acesas nem postes.

**6–12 s (afastamento e congelamento)**
- O rio fica visível sob o ônibus. O reflexo azul do campo de força aparece na água: um sprite azul no rio, embaixo do ônibus.
- Ondas em anel e espirro d'água dos pedaços no rio (sprite de jato branco), só a partir de 6 s.
- Faixa de skyline à esquerda.
- Regra: nada novo entre a câmera e o Téo durante o afastamento. Usar o mesmo raycast dos cabos para carros e placas.

### cena02 · parte 1
**12–12.75 (varredura até a janela):** mesmo fundo da cena01 aos 11.9 s, para o corte bater.

**12.75–16.1 (close da janela, Lara):**
- Pela janela, ao fundo: luzes da cidade desfocadas (bokeh). Hoje são pontos brancos soltos; trocar por bokeh quente e frio.
- Gotas escorrendo (já existem).
- Reflexo azul do campo de força pulsando no vidro.

**16.1–21.2 (close do Téo, esforço):**
- Atrás dele: caminhões e soldados (já existem).
- Adicionar o **carro preto do comboio** com a porta aberta e o pisca-alerta piscando.
- Poça no chão refletindo a aura azul.
- Movimento que falta:
  - Soldados: respiração e balanço leve (já há rig simples). Um deles fala no rádio, com o braço na orelha.
  - Chuva batendo no capô do caminhão: respingos.

**21.2–28.9 (cozinha, flashback, de manhã):**
- Mundo: a janela hoje é um plano branco chapado. Pôr uma vista lá fora:
  - prédio vizinho, céu claro e uma árvore, em textura canvas
  - sol entrando (os raios já existem)
- Objetos com vida:
  - geladeira com ímãs
  - micro-ondas marcando **7:12**; o relógio de parede também marca 7:12
  - vapor da caneca
  - poeira no raio de sol (partículas lentas)
  - o ponteiro do relógio andando (o relógio já existe)
- Nada perto do rosto. A colher continua com a rota aprovada.

**28.9–33.7 (plano aberto e revelação do exército):**
- O comboio **já está na ponte, atrás do Téo, parado onde freou e apontado para a base**:
  - carro preto (porta aberta)
  - jipes oliva
  - os 5 caminhões já existentes
  - no máximo **2 viaturas da PE** (polícia do exército): oliva com faixa branca "PE" e giroflex vermelho e azul GIRANDO de verdade
- O oliva domina, para ler como "exército".
- Faróis cortando a chuva.
- 2 helicópteros com holofote (já existem). Os holofotes varrem o deck e o rio.
- O rio e a cidade ao fundo dão escala.

**33.7–38.9 (push-in no rosto):**
- Sirenes: as caixas atuais passam a ter um facho girando (cone aditivo), com o reflexo batendo no asfalto molhado.
- Lasers: já apontam ao peito; adicionar a mira tremendo de leve.

**38.9–46 (órbita épica):**
- Este é o plano em que o mundo mais conta:
  - rio embaixo com reflexo do campo de força
  - as duas margens com cidade
  - morros
  - névoa baixa no rio
  - barcos? Não: só uma boia com luz vermelha piscando, que dá escala
- Helicópteros circulando.

**46–51 (contra-plongée heroico):**
- Céu com nuvens iluminadas pela cidade (G8).
- Relâmpago aos ~48 s: **fraco, 2 quadros, só no céu**. Nada de tela branca e nenhum na cartela "DIA 1".
- A casca do ônibus continua inteira na tela (ajuste aprovado).

**51–52 (cartela DIA 1):** sem mudanças. Fundo desfocado (blur), agora com as luzes da cidade em bokeh.

## Regras de segurança visual
- Nada pode cobrir o rosto do Téo nem a casca do campo de força.
  - Estender o raycast dos cabos (cena01, linha ~172) para carros, placas e postes, em todos os planos com o Téo.
- Manter os movimentos de câmera aprovados, o visual toon e o amarelo do ônibus.
  - Reflexo da casca e do ônibus no rio: **azul e amarelo, nunca verde** (conferir em quadro de teste).
- Closes do Téo (2.4–6, 16–21 e 33.7–38.9 s): **zona escura atrás do rosto**, sem janelas acesas, postes ou bokeh forte atrás da cabeça. Abrir a névoa não pode quebrar isso.
- Efeitos novos ficam com prefixo `EFEITO_`. Textos e placas são textura no 3D; não há `<img>`.

## Lista para o som (cada coisa com som próprio)
- chuva na água e no asfalto
- trovão aos ~48 s
- sirenes da PE com efeito Doppler
- motor diesel dos caminhões em marcha lenta
- freio de 1 carro civil (0–2 s)
- **buzina e freio do ônibus**
- **ponte rangendo e rachando devagar** (o diretor quer o estalo lido com calma)
- **"estalo" azul e zumbido do campo de força**
- **passageiros gritando**
- vento
- **fita rebobinando aos 39.2–40.4 s**
- espirro e queda de concreto na água
- passos e equipamento dos soldados
- rádio
- zumbido dos lasers
- rotor dos helicópteros
- pisca-alerta do carro preto (tique)

## Custo de render
- Hoje: ~2.0–2.8 s por quadro a 1080p (swiftshader).
- Estimativa com o plano: **+20–30%**, ou seja ~2.6–3.5 s por quadro.
  - cena02: ~1200 quadros em 4 processos, ~18–20 min.
  - cena01: ~5 min.
- Como manter: no máximo 6 PointLights ativos por quadro, ligados por distância à câmera.
  - Reflexos, fachos, poças, janelas e bokeh = sprites ou planos aditivos (sem luz real).
  - Sem sombras novas.
  - Cidade e morros sem sombra, com material Basic e Lambert.
  - Cubemap (cubeRT) atualizado só a cada 4 quadros.
- Ordem (aprovada pela revisão):
  1. G1–G4 (mundo)
  2. quadros de teste aos 0, 2, 9, 30, 42 e 48 s para a revisão
  3. veículos do comboio
  4. movimentos
  5. cozinha

## Revisão (abcb8359ff4292ad2): aprovado com mudanças, todas aplicadas acima
Direção do comboio, Téo a pé com porta aberta, gancho limpo (1 carro civil), PE no lugar de PM, relâmpago fraco, zona escura atrás do rosto, 7:12 nos dois relógios, reflexo azul e amarelo, sons que faltavam.
