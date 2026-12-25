# PASSAGEM — Rei Arthur (continuar daqui)

Antes de mexer em qualquer coisa, ler os arquivos obrigatórios do CLAUDE.md. Depois ler PLANO.md (elenco, cenários, folha de tempos das partes 1–4).

## O que está pronto
- Vozes: audio/falas.json (vozes Gemini: Arthur=Charon, Merlin=Algenib, Dama=Vindemiatrix, Guinevere=Sulafat, Lancelot=Orus, Mordred=Alnilam). Os cortes ficam em audio/vozes/<id>.mp3. Todas foram conferidas por transcrição (audio/tempos.json, todas ok).
  - Ferramentas: audio/bin/gera.py gera as falas (o modelo padrão deu 429; usar MODELO=gemini-2.5-flash-preview-tts). audio/bin/corta.py corta cada fala alinhando as palavras do whisper ao roteiro. audio/bin/confere.py transcreve de novo.
- comum/tempos.js é gerado a partir de tempos.json. Gerar de novo sempre que uma voz mudar.
- comum/head.html (importmap) e comum/mundo.js (motor: ator, acessórios, cenários lago/estábulo/praça, espada, helpers de pegada quatCabo/punhoPara/giraMao/poeObjeto, legenda, tempos(), anda, boca).
- teste-elenco.html: silhuetas e pupilas conferidas.
- Parte 1: fonte-cena01/c01.js. Montar com `sh fonte-cena01/monta.sh` (gera cena01-parte1.html). O arquivo carrega e renderiza sem erro. Duração ≈ 51,7 s.

## Parte 1: problemas abertos
1. Reposicionei a pedra e a câmera: os cavaleiros ficam em meia-lua atrás da pedra, e quem puxa a espada fica em z≈−0,55, de frente para a câmera. Ainda não conferi na folha de contato, porque a última captura parecia igual à anterior (talvez cache). Capturar de novo com `node base/captura.mjs animacoes/rei-arthur/cena01-parte1.html 540 960 60 1 <saída> 2,6,10,...` e conferir.
2. Estábulo (b2): conferir se o cabo da vassoura ainda atravessa o corpo (já mudei base e topo para a frente).
3. Gancho (b1): o close no Arthur velho está apertado demais. Afastar a câmera para mostrar a espada fincada e o lago.
4. Ainda não rodei checa-colisao e checa-velocidade.
5. Corrigido em mundo.js: ator() agora chama P.anima(0) ao criar. Antes disso, a boca (esfera de raio 1) aparecia gigante na tela.

## Falta
- roteiro.md (folha de batidas), as Partes 2–4 (cenários: Camelot, salão com a Távola, jardim à noite, a Dama saindo da água, Camlann, barco), os especialistas (mãos → corpo → movimento → olhos, registrados em REVISAO.md), a revisão do revisor-asaiah, o som (trilha e efeitos a −12,5 dB sob a voz, registrados na seção `sons` do PLANO com `escolha`), o estúdio vertical revisao-rei-arthur/ (LICOES §8) com teste Playwright, e montar.sh.
- Lições gerais para LICOES/animar-cena: posicionar a câmera ANTES do anima (senão as pupilas erram); chamar anima(0) ao criar o ator; o fallback do modelo Gemini; passar ao whisper um array float32 em vez do arquivo; cortar falas por alinhamento.
