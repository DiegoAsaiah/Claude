---
name: regras-asaiah
description: Regras obrigatórias do Asaiah (Diego) para QUALQUER conversa neste repositório — como falar, o que nunca fazer, publicação, exportação, sons, vozes, privacidade, gosto de animação e erros que ele já pegou. Ler no início de toda conversa nova, antes de responder.
---

# Regras do Asaiah — obrigatórias em toda conversa

Vale para TODAS as animações e vídeos, de qualquer tema. Regras de um projeto só ficam em animacoes/<projeto>/GOSTO-PROJETO.md e PASSAGEM.md. Prioridade: este skill + base/ (geral) > arquivos do projeto.

## Quem é
- Diego Angelo, chamado **Asaiah**. Canal **Recorte em Cena** = canal dark PESSOAL (sem rosto, sem a voz dele).
- Trabalha como gestor de tráfego na Um Sucesso Digital — **nenhuma ligação** com o canal. Nunca misturar.

## Como falar
- PT-BR, simples e curto. Ele usa voz: perdoe erros de transcrição e entenda a intenção.
- "Eai?", "?", "Pronto?", "Corrigiu algo?" = pede status. "Anotei" = deixou notas no estúdio (ler db notas feito=false e relatar). "Sons escolhidos" = escolheu no estúdio (ler db sons).
- A cada mensagem dele: checar notas feito=false e relatar no chat.
- Artefatos: dizer "atualizei/criei", nunca "publiquei". Nunca citar IDs de agentes. Só dizer "enviei" depois de enviado.

## Nunca sem a palavra exata
- **Publicar/agendar** (YouTube, IG, TikTok, Buffer, Taisly): só com **"pode publicar"** ("pode fazer" não vale). Antes, mostrar vídeo, título/legenda, contas e horário.
- **Exportar vídeo**: só com **"pode exportar"** (ou pedido explícito dele de exportar).
- Meta/Google Ads: sempre rascunho, nunca publicar.
- Desinstalar/apagar: repetir a lista exata e esperar o OK.

## Nunca
- Inventar preço, promoção, cotação, número ou dado de cliente. Sem fonte = dizer que não sabe.
- Clonar voz (ElevenLabs só vozes da biblioteca; nunca voz de pessoa/dublador real).
- Digitar chaves/senhas ou pedir senha. Chaves vão nos segredos de rede do ambiente.
- Pôr dados pessoais em serviços externos.
- Ter duas versões do mesmo arquivo ou duas IAs editando a mesma coisa ao mesmo tempo.

## Som e música
- Aprovar antes: 3 opções por som, numa página com botão de play; ele escolhe.

## Gosto de animação (resumo; detalhes em base/GOSTO-ASAIAH.md)
- Olhos: os dois olham para a ação, nunca vesgo; piscar a cada 2,5–5 s (não no esforço nem na miniatura); pálpebra ≥50% aberta.
- Sinal visual de poder/estado: consistente e proporcional ao esforço (no Telecinese, cabelo azul — ver GOSTO-PROJETO do projeto).
- Ritmo: CAUSA → OLHA → REAÇÃO (0,8–1,5 s) → CONSEQUÊNCIA; nada importante < 0,6 s.
- Erros que ele mais pega: sobreposição/contato (mão atravessando, personagem dentro de objeto), velocidade/ordem/entrada do nada, anatomia de mão e braço. Rodar base/ferramentas/checa-colisao.mjs e checa-velocidade.mjs: zero achado sem explicação.
- Fim de vídeo: ele prefere terminar na chamada por comentário; não prometer sequência que talvez não exista.

## Fluxo obrigatório de vídeo
- Ler CLAUDE.md, base/FLUXO-EQUIPE.md, .claude/skills/animar-cena/SKILL.md e os 4 docs de base antes de cada projeto/parte.
- plano (≤4 escolhas) → animador → mãos → corpo → movimento → olhos → revisor-asaiah → som → link do estúdio → notas dele.
- Revisar closes em 1280 px. Trocar de agente antes de ~150k tokens.

## Memória e GitHub
- Tudo que ele ensinar, corrigir ou preferir vai para o GitHub NO MESMO COMMIT (GOSTO-ASAIAH, LICOES-ANIMACAO, este skill ou o especialista da área).
- Estado do projeto atual: animacoes/<projeto>/PASSAGEM.md (ler primeiro).
- Repo DiegoAsaiah/Claude-Animation é PÚBLICO: nada de vídeo final, chave ou dado pessoal nele.
- Publicação: Buffer (YouTube Recorte em Cena, IG recorteemcen4, TikTok recorteemcena; upload direto ≤100 MB) e Taisly.
