# Aprendizados do projeto Telecinese (para novos projetos de animação)

## Quem é o cliente
- Asaiah (Diego Angelo da Silva), agência Um Sucesso Digital, canal "Recorte em Cena". Falar em PT-BR, curto e simples. Ele usa muito voz: transcrição pode trocar nomes.
- "app?" / "Ent?" = pedido de status.

## Regras que ele exige
- Nunca exportar vídeo sem ele dizer "pode exportar". Nunca publicar sem "pode publicar" ("pode fazer" não vale). Taisly: confirmar vídeo, legenda, contas e horário antes.
- Música e efeito sonoro: ele aprova antes (3 opções dos sons principais, página com botão de tocar). Sons com 1 opção só ou já escolhidos não aparecem para ele.
- ElevenLabs: só vozes da biblioteca, nunca clonar voz. Nunca digitar chaves/senhas (vão nos Network secrets do ambiente).
- Não inventar dado, preço, cliente. Apagar/desinstalar: repetir a lista e esperar o ok.
- Uma versão só de cada arquivo; um agente mexendo em cada arquivo por vez.
- Só dizer que algo foi enviado depois de enviar. Para artifacts dizer "atualizei/criei", nunca "publiquei".
- Tudo vai para o GitHub (commit + push a cada etapa).

## Visual e personagens (base/personagem-3d.js, three.js)
- 3D toon, contorno preto, cabeça grande. Mãos com 3 dobras, polegar para a frente, nada atravessando (base/pegada.js para segurar objetos).
- Olhos: os dois olham juntos para a ação, nunca vesgo. Piscar a cada 2,5–5 s, nunca durante esforço ou no quadro da miniatura. Pálpebra ≥ 50% fora de piscada.
- Depois de cada corte de câmera, reposicionar o olhar com a câmera nova (bug de olho branco no 1º quadro).
- Personagem novo: 3 opções de design para ele escolher, com render de frente + corpo inteiro.

## Ritmo (a regra mais importante)
- Feito para olho humano: CAUSA → alguém OLHA → REAÇÃO no rosto (0,8–1,5 s) → CONSEQUÊNCIA.
- Nada importante na tela por menos de ~0,6 s. Na dúvida, mais longo.
- Nada sai do objeto onde está (gráfico dentro do papel, imagem dentro da tela). Objeto pequeno importante grande o bastante para ler.

## Fluxo da equipe que funcionou (comparado: parte 3 vs parte 4)
1. Plano de cena primeiro (PLANO.md: cada batida, quem olha, duração, falas). A revisão aprova o plano antes de animar. Isso zerou os problemas de ritmo achados depois.
2. Vozes geradas logo que o plano é aprovado. Imagem trava os tempos; o som só monta a faixa depois da animação aprovada (de ~6 refações para 1).
3. Agentes novos por parte, com passagem escrita (PASSAGEM.md). Trocar agente antes de ~150 mil tokens.
4. A revisão renderiza os próprios quadros (cortes, closes, textos), não aprova pela palavra de outro agente.
5. Menos avisos: só avisar quando algo entrou no link ou quando ele precisa decidir.

## Técnico
- Cenas: página HTML com window.renderAt(t) e window.pronto. Captura: `TELA=1 JPG=1 node base/captura.mjs <pagina> W H dur fps outdir [tempos]`.
- Estúdio ao vivo: um artifact com player, diário curto (frases ≤120 caracteres, sem detalhe técnico), sons para escolher no topo, notas do Asaiah com o segundo exato.
- Vozes Gemini TTS (base/voz-gemini.py): SEM instrução de estilo (o modelo inventa falas); emoção vem da pontuação. Cota ~10 pedidos/dia por modelo. O modelo "lite" deixa um clique nos primeiros 10 ms: cortar. Transcrever cada take para conferir. -16 a -18 LUFS.
- Efeitos: ElevenLabs. O CDN é bloqueado: baixar pelo fallback_download_url (storage.googleapis.com).
- Mixagem: efeitos baixam 5 dB sob fala, com limitador.
