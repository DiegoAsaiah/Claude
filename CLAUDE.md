# Instruções para o Claude neste repositório

**ÍNDICE OBRIGATÓRIO:** comece SEMPRE por `base/LEIA-PRIMEIRO.md` (toda conversa nova, toda animação nova, todo ajuste) e leia todos os arquivos que ele lista. Toda regra geral fica em `base/`.

**PRIMEIRO DE TUDO, EM TODA CONVERSA NOVA E EM QUALQUER ANIMAÇÃO (de qualquer tema):** ler com prioridade .claude/skills/regras-asaiah/SKILL.md e base/GOSTO-ASAIAH.md — são GERAIS e valem para todas as animações futuras. Só depois, se houver, os arquivos do projeto (animacoes/<projeto>/PASSAGEM.md e GOSTO-PROJETO.md). Conhecimento geral vai em base/ e no skill; o que é só de um vídeo vai na pasta dele. É obrigação, não sugestão.

**REVISÃO É DO ASAIAH (decisão dele, 26/12/2026 — substitui especialistas e revisor).** Não usar mais especialistas de revisão (mãos, corpo, movimento, olhos) nem o revisor-asaiah. Quem revisa vídeo, som, voz e animação é o próprio Asaiah, anotando no estúdio; a IA lê as notas (feito=false) e corrige. Subagentes só para CRIAÇÃO (animação, som, efeitos, estúdio), quando melhorarem qualidade/velocidade sem atrapalhar um ao outro (arquivos separados). Os detectores automáticos (checa-colisao, checa-velocidade) continuam, pois são ferramenta de criação. Fluxo: criar → detectores zerados → estúdio → Asaiah anota → corrigir notas → republicar estúdio. Onde algum arquivo antigo falar de especialistas/revisor, esta regra vale por cima.

**ECONOMIA DE TOKENS (autorizado pelo Asaiah, 26/12/2026 — vale acima das regras de leitura abaixo para subagentes).**
1. Leitura integral, palavra por palavra, é só para o agente PRINCIPAL da conversa. Subagentes (animador, especialista, revisor, som) leem a seção "Resumo para agentes" da skill regras-asaiah + só os arquivos da sua tarefa (PASSAGEM/PLANO do projeto e o arquivo do próprio especialista), não a base inteira.
2. Imagens: ver só os trechos que os detectores ou o revisor apontarem; folha de contato pequena; close 1280 px só no quadro com problema, nunca em todos.
3. Especialistas e revisor: REMOVIDOS (ver "REVISÃO É DO ASAIAH").
4. Uma parte por vez (sem animar várias partes em paralelo), para não estourar o limite de uso.

**LEITURA INTEGRAL.** Ler cada um desses arquivos INTEIRO, página por página, palavra por palavra (não resumir, não pular), antes de responder ou começar qualquer trabalho — o objetivo é ter exatamente o mesmo resultado da conversa que os criou. Inclui base/LICOES-ANIMACAO.md §8 (estúdio ao vivo: como funciona e como criar — todo projeto usa esse mesmo estúdio).

**ATUALIZAR OU CRIAR (decisão do Asaiah, 26/12/2026).** Melhoria, preferência, erro ou técnica nova sobre um assunto que já tem arquivo ATUALIZA esse arquivo (skill regras-asaiah, base/GOSTO-ASAIAH.md, base/LICOES-ANIMACAO.md, base/FLUXO-EQUIPE.md etc.). Assunto que ainda não tem arquivo: criar UM arquivo novo em base/ e registrá-lo na tabela de base/LEIA-PRIMEIRO.md. Organização simples e mínima. Conhecimento geral vai também para o ramo main.

**OBRIGATÓRIO ANTES DE CADA PROJETO OU PARTE.** Toda IA de vídeo ou animação (animador, especialista, revisor, som, edição) lê inteiros, ANTES de começar cada projeto ou cada parte:
1. base/FLUXO-EQUIPE.md — o fluxo da equipe (seção "Fluxo de animação com especialistas") e segue esse fluxo à risca;
2. .claude/skills/animar-cena/SKILL.md — o skill de animação (folha de tempos, durações mínimas, easing, detectores);
3. os 4 documentos de base listados abaixo.
Animador usa o skill animar-cena e entrega à revisão com a saída de `base/ferramentas/checa-colisao.mjs` e `checa-velocidade.mjs` anexada, **zero achado sem explicação**. Depois passam, um de cada vez, os especialistas mãos → corpo → movimento → olhos (.claude/agents/especialista-*.md) e por último o revisor-asaiah, que roda os mesmos detectores.

**OBRIGATÓRIO.** Este repositório é a pasta de vídeos. Toda IA que for criar, animar, dar voz, sonorizar ou revisar vídeo aqui precisa ler estes 4 arquivos inteiros ANTES de começar, e segui-los como regra:
- base/FLUXO-EQUIPE.md — fluxo da equipe, regras e ferramentas.
- base/LICOES-ANIMACAO.md — lições e erros já cometidos (inclui “Ver o vídeo sem renderizar”: player ao vivo em revisao/).
- base/CHECKLIST-REVISAO.md — checklist do agente de revisão.
- base/GOSTO-ASAIAH.md — gosto, preferências e decisões do Asaiah.

Revisões usam o subagente revisor-asaiah (.claude/agents/revisor-asaiah.md).
Toda nota do Asaiah corrigida entra em base/GOSTO-ASAIAH.md ("Ele sempre pega") no mesmo commit; se a revisão não tinha visto, uma linha dizendo por quê.

Toda técnica, ferramenta ou melhoria nova vai documentada nesses arquivos no mesmo commit.
