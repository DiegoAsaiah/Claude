# Aprendizados do projeto Telecinese (para novos projetos de animação)

> Onde este arquivo fala de subagente de revisão, vale o `CLAUDE.md`: desde 26/12 a revisão é do Asaiah pelas notas do Estúdio.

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

## Aprendido no Short "O Botão Proibido" (dez/2026)
- Cabelo: seguir base/CABELO.md (cabelo:'fios', cabeloTipo, cabeloFundo escuro). Ele cobra se esquecer.
- Apertar botão: mão virada para baixo, dedo indicador reto (modo 'aperta'). Apontar: modo 'aponta'.
- Queda: ir direto ao chão/sentado, nunca "travar em pé" antes de cair.
- Reação a algo atrás: virar tronco + cabeça, acenar com mão aberta, esperar a resposta, depois voltar à ação. Nada de pose estranha de braço pra frente/pra cima.
- Usar subagentes desde o começo (animação, som, edição, revisão). Ele reclama quando não uso.
- Vozes TTS (Gemini) ficaram robóticas e com sotaque de Portugal: ele preferiu gravar a própria voz.
- Estúdio de gravação (artifact com microfone): só gravar e enviar a voz crua. Efeitos no navegador ficaram robóticos e pesados. Não republicar a página enquanto ele grava (ela recarrega).
- Disfarce de voz bom: ffmpeg rubberband. Escolhido "C": pitch=1.26:formant=preserved:pitchq=quality + equalizer 3 kHz +3 dB + loudnorm -18. Coro: 6 camadas ±1 st, 8–25 ms, -13 dB + camada seca -2 dB.
- Baixar os takes: db_list da coleção takes + read_asset (WAV em base64 no texto).
- Gemini TTS: cotas acabam rápido (3.8-flash, 2.5-flash-preview). Transcrição com gemini-3.5-flash-lite funciona.
- ElevenLabs: créditos acabaram; efeitos foram sintetizados (som/fonte/sintese.py).
- Final: 1080x1920, 60 fps, CRF 16, AAC 320k (~21 MB/32 s). Cabe no git.
- Taisly precisa de link público: usar raw.githubusercontent.com com o hash do commit (o repo é público).
- "Pode baixar" não é "pode exportar"; perguntar.
- Comandos /guardar e /lembrar ficam em .claude/skills (precisam ir para o main para valer em toda conversa).

## Aprendido no Short "Invisível" (dez/2026)
- Gemini TTS deixa uma RAJADA DE RUÍDO nos últimos ~0,17 s de cada áudio (amostras em 0 dBFS): é o "áudio estourado no final". Sempre cortar o fim da última fala de cada pedido e conferir picos nos 200 ms finais.
- Falas Gemini: todas num pedido só (multi-speaker, uma parte por fala com speechMetadata.speaker). Vozes boas: Tito=Achird, Neide=Sulafat. Não usar rubberband nas falas (soa robô).
- Loop com frase: fim "E se você…" + começo falado "…acordasse invisível?" (o dono quer a frase falada, não só legenda).
- Personagem que some: não reativar peças que começam escondidas (linha de olho fechado aparecia no meio do olho).
- Formato "E SE VOCÊ…": título no começo ("E SE VOCÊ" pequeno + pergunta grande amarela com contorno preto). Duração pelo roteiro: nem corrido nem arrastado (~37 s, 13 batidas).
- Loop B+C escolhido: último quadro = mesmo enquadramento do quadro 0 (cama/despertador), corte seco.
- Tito (op2) invisível: corpo ~25% translúcido com brilho azul na borda, pijama listrado azul opaco. Cuidar: olhos não aparecem pela nuca; rosto visível no espelho; sem manchas na mão; translucidez igual em todas as cenas.
- Dona Neide (op1): óculos flutuam na altura dos olhos quando ela some, bobs centrados, sumir 100% (sem resto). Sombreado toon divide o rosto: ok.
- Boca precisa mexer em toda fala, inclusive as curtas ("Peraí").
- Sons: 3 opções com player para ele escolher (despertador, música, brilho). Ele escolheu desp.1, música 3, brilho 3.
- Mix: compensar atraso do limitador (144 amostras) senão estala na emenda do loop. Voz -17 LUFS, mix final ~-16 LUFS, pico -2 dB.
- Transcrição erra falas curtas ("Peraí"→"Espera aí"): ele confere de ouvido.
- Publicação: título com emoji + pergunta, descrição curta com pergunta para comentar e hashtags #shorts #animação #humor #recorteemcena. Miniatura = quadro expressivo + texto grande; Taisly só aceita quadro do vídeo (previewTime), a miniatura com texto se troca no YouTube.
- Taisly não cancela nem reagenda: ele cancela no app.
- Pedidos fora do projeto (ex.: anúncios da Zagh) precisam de plugin/conector; não há acesso sem ele.

## Dados do YouTube (24/12, análise do próprio YouTube Studio)
- Canal: 11.227 views, +34 inscritos, 96,6% vem do feed de Shorts, 99,8% espectadores novos, só 8 voltaram. "Continuaram assistindo" médio 55,95%.
- Melhor: "E se desse pra ver a BATERIA das pessoas?" 2.912 views, 70,55% continuaram, 70,51% visualizado médio, +8 inscritos.
- "Voz do futuro: NÃO OLHA PRA TRÁS" 61,6% / 1.268 views. Pior: "SUPERVELOCIDADE" 43,35% visualizado médio.
- Regras daí: 1) primeiros 2–3 s já na pergunta ou na cena mais curiosa, com movimento, sem introdução; 2) sem pausas longas, pequenas revelações a cada poucos segundos até o fim; 3) série fixa "E se..." reconhecível (mesma abertura, mesmo Tito) para virar recorrente; 4) não repetir tema parecido em sequência (ex.: tempo parado duas vezes em poucos dias).

## Lições do short Pausa (24/12)
- Estúdio: som tocado por Web Audio (fetch + decodeAudioData + BufferSource), com <audio src> só como reserva; o áudio em blob ficava mudo no artifact.
- NÃO exportar antes da revisão: entregar no Estúdio ao vivo; exportar só depois que ele aprovar lá e disser "pode exportar". "Faça tudo do começo ao fim" = até o Estúdio, não até o export.
- Estúdio ao vivo (artifact + db "notas") funciona: ele anota no segundo exato, eu leio com db_list, mando ao agente, rodo montar.sh, atualizo o artifact e marco feito=true. Evita exportar a cada ajuste.
- Estúdio: iframe fixo 540x960 escalado com transform (senão corta/fica grande); relógio próprio (performance.now) e áudio via blob — o currentTime do <audio> não aceitava seek no artifact.
- Correções que ele sempre vê: dedos/mão no controle (mão virada, dedos na lateral), braço/cotovelo atravessando corpo ou objetos, personagem congelado não pode mexer nem olho, contato real ao tocar em algo, cobertor atravessando (cobertor tem que seguir o corpo).
- Chamada para comentar: escolha simples induz mais ("VOCÊ APERTARIA O BOTÃO? COMENTA: SIM ou NÃO"), no fim, sumindo antes do quadro do loop. Repetir na descrição.
- Gemini API: modelos de imagem bloqueados no plano gratuito (limite 0). Ele gera imagem grátis pela barra do Google/app Gemini: eu mando prompt + quadro de referência e depois ponho o texto por cima.
- Miniatura do YouTube (Shorts inclusive) no Studio é 16:9: fazer sempre as duas (9:16 e 16:9 1280x720). Ele troca pelo app YouTube Studio > vídeo > lápis > Miniatura.
- Repo mudou para DiegoAsaiah/Claude-Animation: link do Taisly = raw.githubusercontent.com/DiegoAsaiah/Claude-Animation/<hash>/...
- "Publique o vídeo da última atualização" = exportar de novo antes de publicar se o arquivo final estiver velho.

## Lições do short Pensamento (24/12)
- Ordem que funcionou: roteiro+voz (1 agente, 1 requisição TTS) → cena e som em paralelo → revisão própria com quadros a cada 0,5 s → Estúdio. Ele revisa no Estúdio.
- Sempre legendas nas falas faladas (estilo Shorts: branco com contorno, palavra falada em amarelo, até 4 palavras, terço inferior); pensamentos/balões não repetem legenda.
- Mãos segurando pano/roupa: palma no objeto, polegar para dentro, dedos fechando na borda de cima; objeto do lado certo (frente para a câmera).
- Gemini TTS multi-speaker exige speaker em cada parte (senão 400). Transcrição em lote embaralha a ordem: conferir as suspeitas uma a uma.
- Monetização: "visualizações qualificadas" (1,9 mil) ≠ total (11 mil); só views intencionais, com atraso de dias. Meta YPP: 1.000 inscritos + 10 mi views qualificadas/90 dias.
- Taisly não põe miniatura própria; opções: previewTime + ele troca no YouTube Studio.
- Agendar "no próximo dia livre às 8h": olhar taisly_posts_list para não bater com post já agendado.

## Lições do short Tesouro (25/12)
- Personagem de jogo/filme famoso: não copiar visual (Nathan Drake etc.). Fazer original e usar o nome só como referência no título/hashtag ("estilo Uncharted").
- Duração: ele prefere ~80 s com algo novo a cada 2–3 s, não 2–3 min.
- Voz Gemini TTS: estilo entre colchetes faz o modelo LER a emoção. Funciona: uma requisição single-speaker com seção "NOTAS DE DIREÇÃO (não ler)" separada da "TRANSCRIÇÃO". gemini-2.5-flash-preview-tts (voz Achird) ok; 3.1-flash troca palavras; pro tem limite 0.
- Banco do Estúdio: ids de documento só ASCII (sem acento: "Musica", não "Música"), senão não salva. Declarar db nas capacidades.
- Seletor de som no Estúdio (botões ✓ por grupo) funcionou para ele escolher despertador/música/sons.
- Revisão tem que ser EM MOVIMENTO (rascunho em vídeo), não só quadros soltos de 0,5 s: a primeira revisão deixou passar 25 problemas.
- Personagem escalando: pés presos nas pedras, não cortar antes de terminar de subir, evitar costas viradas para a câmera.
- Estúdios de vídeos prontos podem ser apagados (ele pediu); arquivos ficam no GitHub.

## Decisão do dono no episódio LIMITE (25/12)
- "Não quero mais me envolver na criação": decidir tudo (designs, sons, ritmo) sem pedir permissão nem escolha; só entregar no Estúdio ao vivo para a revisão final dele e esperar "pode exportar".
- Designs escolhidos pelo Claude: Kauã op2, Jussara op1, Iara op2, Nina op2.
- 25/12: Taisly bateu o limite do plano (PLAN_LIMIT_REACHED). Agendar pelo Buffer (org "My organization"; limite de 10 agendados; YouTube só 1 post por dia → usar o próximo dia livre e avisar).
- Vozes por personagem: um texto completo e uma chamada TTS por personagem (gerar_vozes.py). Apagar a fala antiga pelos tempos ORIGINAIS (narracao_tempos_kaua.json), senão sobra voz por cima. Conferir com transcrição (gemini-flash-latest).
- Horário preferido de agendamento: 8h (BRT). Ele pediu para trocar de 17h para 8h.
- Gemini TTS: Iara funcionou com Kore; Gacrux e Sulafat cortaram falas. Cota 429 → esperar 90 s. Para transcrição, gemini-2.5-flash deu 404; usar gemini-flash-latest.
- Exportação longa estoura o tempo do segundo plano: renderizar em /tmp e terminar concat/mux à mão.
- Revisão detalhada (animação, som, design) por subagente pegou bugs que passaram (sobreposição de voz).

## Lições do short Veridiana (26/12)
- Estilo testado: stickman estilizado e expressivo (fora do padrão 3D toon); estúdio híbrido 3D/2D de 72 s.
- Estúdio em arquivo único: Three.js e voz embutidos (roda offline, sem fetch); versão para PC e versão de página.
- Voz Gemini (Achird); legendas no tempo medido da fala.
- Revisor automático roda em segundo plano e pausa ao tocar (antes travava o Play).
