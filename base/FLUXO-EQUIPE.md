# Fluxo de trabalho com subagentes (pedido do Asaiah)

## Fluxo de animação com especialistas (OBRIGATÓRIO, desde 24/12)
1. **Plano** (`PLANO_PARTEn.md`) com no máximo 4 escolhas para o Asaiah; revisão aprova o plano.
2. **Animador**: segue o skill `.claude/skills/animar-cena/SKILL.md` (folha de tempos, durações mínimas, easing, bloquear → checar → polir) e só entrega com `checa-colisao` e `checa-velocidade` zerados (ou cada linha explicada). Gancho `window.__cena` na cena.
3. **especialista-maos** → 4. **especialista-corpo** → 5. **especialista-movimento** → 6. **especialista-olhos** (.claude/agents/), um de cada vez, nessa ordem. Cada um roda os 2 detectores + quadros próprios a 15–30 fps e 1280 px, corrige SÓ a sua área, confere de novo e registra no REVISAO_PARTEn.md.
7. **revisor-asaiah** (final): roda os detectores e os próprios quadros. Achado dele volta para o especialista da área (mãos/corpo/movimento/olhos) e depois para ele de novo.
8. **Som** em paralelo (vozes cedo; faixa de efeitos só depois da imagem aprovada com tempos finais).
9. **Link** (Estúdio ao vivo) atualizado.
10. **Notas do Asaiah**: cada nota corrigida entra em "Ele sempre pega" de base/GOSTO-ASAIAH.md E em "Aprendizado" do especialista daquela área, no mesmo commit.

- Cada frente de trabalho tem o seu subagente: **som**, **vídeo (edição)**, **animação** (e efeitos).
- O mais importante é o **subagente de revisão**. Ele não espera o fim: **revisa DURANTE a construção de cada serviço**, em cada etapa, antes de a próxima começar.
- Um agente mexe em cada arquivo por vez (uma versão só de cada arquivo).
- Se a revisão reprovar uma etapa, corrige e volta pra revisão até aprovar. Só segue em frente com etapa aprovada.
- Só o que a revisão aprovou no fim vai pro Asaiah.


## Leitura obrigatória e registro de lições
- Animadores e revisores leem **base/LICOES-ANIMACAO.md** e **base/CHECKLIST-REVISAO.md** antes de começar.
- Ao corrigir nota do cliente ou achado da revisão, acrescente a lição em LICOES-ANIMACAO.md (seção certa + tabela de erros).
- Ver o vídeo sem renderizar: player ao vivo em revisao/ (seção 8 de LICOES-ANIMACAO.md).
- **Regra permanente:** toda técnica, ferramenta, script ou melhoria nova (animação, voz, som, player, fluxo) é documentada nestes arquivos de base/ no mesmo commit que a introduz. Ferramentas reutilizáveis ficam em base/, não dentro de um projeto.

## Ferramentas
- base/ferramentas/checa-colisao.mjs — atravessamento (corpo x cenário, x outro personagem, x próprio corpo) e medidor de contato das mãos; base/ferramentas/checa-velocidade.mjs — juntas rápidas, salto de pose, arranque/parada sem easing, objeto/personagem que surge ou some no plano. Precisam do gancho `window.__cena` (skill animar-cena). Base comum: comum.mjs + sonda.js. Gancho com `cortes` + `soCortes:true` para câmera em movimento (só os cortes declarados contam; 1 quadro de folga após o corte; aparece/some só se o `visible` do objeto trocar).
- base/captura.mjs — render de quadros/vídeo final via Playwright (`renderAt(t)`, `pronto`).
- base/personagem-3d.js — personagens 3D; opções: `P.cadeira` (sentado), `P.palma`/`P.palmaL` (palma em superfície), gaze/pupilas, poder do cabelo, estilo soldado. base/pegada.js — pegar objetos.
- base/voz-gemini.py — geração de vozes (sem instrução de estilo); corte por pausas com DP por frase.
- revisao/montar.sh + revisao/index.html — estúdio ao vivo (player encadeado com vozes e SFX).
- animacoes/telecinese/audio/bin/stem*.py, sfx*.py — modelos de montagem de stems de SFX (ducking -12,5 dB, limiter na janela da voz); copie para base/ ao reutilizar.

## Pontos de revisão em cada serviço

**Som**
1. Antes de gerar: revisão confere texto das falas (bate com o roteiro?), voz escolhida e nota de direção.
2. Logo depois de gerar cada fala: confere duração, ritmo, volume, cortes e ruído.
3. Música e efeitos: as 3 opções passam pela revisão antes de irem pro Asaiah aprovar.

**Animação e efeitos**
1. Antes de animar: revisão confere o plano de planos (o que aparece em cada fala, câmera, tempo).
2. Durante: imagens de teste de cada plano conforme vão ficando prontos (cenário, personagem, efeito).
3. Rascunho da animação INTEIRA em baixa resolução (640x360, 15 fps): revisão assiste ponto a ponto.
4. Só com tudo aprovado: vídeo final em 1080p.

**Vídeo (edição)**
1. Revisão confere o plano de montagem (cortes, tempos das falas, transições).
2. Depois de montar: confere cortes, sincronia da voz, volume final e efeitos de transição.

## Revisão final (sempre)
Quando tudo estiver junto (animação + voz + música + efeitos + edição), a revisão faz uma **última revisão completa** do vídeo montado, do começo ao fim. Só depois dela aprovar é que vai pro Asaiah.

## Entender a cena, não só seguir o pedido (regra do Asaiah)
Todo subagente (som, animação, edição, revisão) assiste e entende a cena antes de trabalhar:
o que acontece, o que o público sente, o que falta, o que combina e o que não combina.
- Som: não é só a voz. Listar e sincronizar efeitos que a cena pede (ex.: ponte rachando e caindo,
  ônibus freando/buzinando, gritos, chuva, vento, campo de força, sirenes, helicópteros, ambiente).
  Efeito sonoro e música passam pela aprovação do Asaiah (3 opções, com botão de tocar).
- Animação: além do pedido, notar o que deixaria a cena mais clara e viva.
- Edição: ritmo, cortes e sincronia de som com a imagem.
- Revisão: cobra o que FALTA (som, reação, clareza), não só os erros do que foi feito.

## Lógica do mundo (regra do Asaiah)
Tudo que entra em cena precisa de lógica real, mesmo sem pedido detalhado:
- Onde fica? O que tem em volta? Ex.: ponte → rio ou mar embaixo, cidade com luzes ao fundo,
  margens, postes, outros carros, reflexo da chuva na água.
- Tudo que aparece tem seu som e seu movimento: soldado → passos, equipamento, rádio;
  laser → zumbido; viatura → sirene e motor; helicóptero → rotor; chuva → som e gotas na água.
- Antes de animar: listar o que o mundo da cena precisa ter, sugerir e só então construir.
- A revisão reprova cena "no meio do nada" ou objeto sem som/movimento coerente.

## Estúdio ao vivo
Página: "Estúdio ao vivo · Telecinese" (artifact a52b7502-81bc-4b9d-8919-4d58232f508a).
- A cena 3D roda ao vivo; cada mudança é enviada para a página assim que é feita.
- Coleção `diario`: cada passo da equipe ({quem: som|animacao|video|revisao|claude, texto, quando ISO}).
- Coleção `sons`: efeitos para aprovar ({momento, t, opcoes:[{nome, arquivo:"sfx/x.mp3"}], escolha}).
- Coleção `notas`: anotações do Asaiah com o segundo exato. Ler a cada passo e resolver.
- Arquivos da página: revisao/ (rodar revisao/montar.sh antes de atualizar).
- Atualizar SEMPRE o mesmo link do Estúdio (https://claude.ai/artifact/MPxh6F2zQMuaTZ81RxCWyX), sem pedir:
  a cada passo da equipe (diário) e a cada mudança de cena ou som (arquivos). O Asaiah fica sempre lá dentro.

## Olhos vivos (pedido do Asaiah)
- Os olhos de todos os personagens olham sempre para o que está acontecendo (objeto, perigo, outro personagem, câmera quando fala com o público).
- Os dois olhos olham juntos para a mesma direção: nunca vesgo nem um para cada lado.
- Piscar natural a cada 2,5–5 s (0,12–0,15 s), às vezes piscada dupla; sem piscar em momentos de esforço/poder e no quadro da miniatura.
- A revisão confere o olhar em todos os quadros.

## Ritmo e lógica das cenas (regra do Asaiah, vale para todos e para a revisão)
- Feito para olho humano, não para robô: cada take precisa de tempo para a pessoa entender o contexto.
- Toda ação segue a cadeia: CAUSA → alguém PERCEBE (olha) → REAÇÃO no rosto → CONSEQUÊNCIA.
  Ex.: caderno cai → Téo olha, Lara olha → caderno para → Lara estranha → mostra o Téo com o dedo → caderno volta → ela olha para ele, para a mão → ele esconde → "Foi você?".
- Reação de rosto: 0,8–1,5 s visível (sério → sorriso são duas batidas, não uma).
- Nada importante em menos de ~0,6 s. Se a dúvida for "rápido demais?", deixe mais longo.
- A revisão reprova take apressado mesmo que esteja tecnicamente certo.

## Fluxo por parte (desde a parte 4, aprovado pelo Asaiah)
1. **Plano de cena primeiro.** O Claude principal escreve `PLANO_PARTEn.md`: cada batida com o que acontece, quem olha, quanto dura, onde entra cada fala.
   A revisão aprova o PLANO antes de qualquer animação. Ritmo se corrige no papel, não no render.
2. **Imagem trava os tempos, depois o som.** O som só monta a faixa depois que a revisão aprova a animação com os tempos finais. Antes disso, só planeja e gera opções.
3. **Agentes novos a cada parte.** Ao fechar uma parte, as decisões ficam escritas (este arquivo, guia-cabelo.md, PLANO_PARTEn.md, animacoes/telecinese/PASSAGEM.md).
   A parte seguinte começa com agentes novos lendo só isso.
4. **Menos avisos ao Asaiah.** O Claude só avisa quando algo entrou no link ou quando precisa de decisão dele.

## Ajustes do fluxo (desde a parte 5, aprovados pelo Asaiah após a parte 4)
5. **A revisão renderiza por conta própria.** Além das folhas da animação, a revisão gera seus próprios quadros (base/captura.mjs) em todos os pontos-chave: cortes, primeiro quadro de cada take, rostos em close, objetos com texto/gráfico. Não aprova só pela palavra de outro agente.
6. **Regras de bom senso (a revisão confere):**
   - Nada sai do objeto onde está: gráfico/texto dentro do papel, imagem dentro da tela, nada atravessa parede, mão ou cabeça.
   - Pálpebra nunca abaixo de ~50% fora de piscada: a pupila tem que aparecer em qualquer tamanho de quadro.
   - Objeto pequeno importante (celular, caixa) ocupa espaço suficiente no quadro para ser lido.
7. **Vozes cedo.** O som gera todas as vozes logo que o plano é aprovado (cota diária do Gemini é de ~10 pedidos por modelo por voz). Sem instrução de estilo no Gemini: ela faz o modelo inventar falas; a emoção vem da pontuação.
8. **Troca de agente no meio da parte.** Se o agente de animação criou personagem novo (design), ele entrega o personagem e um agente novo anima a cena. Nenhum agente passa de ~150 mil tokens: antes disso escreve o que sabe em PASSAGEM.md e é trocado.

## Revisor "terceiro olho" (pedido do Asaiah)
- Toda revisão usa o subagente revisor-asaiah (.claude/agents/revisor-asaiah.md), que pensa como o Asaiah a partir de base/GOSTO-ASAIAH.md.
- Toda nota do Asaiah corrigida entra em "Ele sempre pega" de base/GOSTO-ASAIAH.md no mesmo commit da correção.
- Se a revisão tinha deixado passar, adicionar uma linha dizendo por quê.
