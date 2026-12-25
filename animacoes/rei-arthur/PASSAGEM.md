# PASSAGEM — Rei Arthur (continuar daqui)

Antes de mexer em qualquer coisa, ler os arquivos obrigatórios do CLAUDE.md. Depois ler PLANO.md (elenco, cenários, folha de tempos das partes 1–4).

## O que está pronto
- Vozes: audio/falas.json (vozes Gemini: Arthur=Charon, Merlin=Algenib, Dama=Vindemiatrix, Guinevere=Sulafat, Lancelot=Orus, Mordred=Alnilam). Os cortes ficam em audio/vozes/<id>.mp3. Todas foram conferidas por transcrição (audio/tempos.json, todas ok).
  - Ferramentas: audio/bin/gera.py gera as falas (o modelo padrão deu 429; usar MODELO=gemini-2.5-flash-preview-tts). audio/bin/corta.py corta cada fala alinhando as palavras do whisper ao roteiro. audio/bin/confere.py transcreve de novo.
- comum/tempos.js é gerado a partir de tempos.json. Gerar de novo sempre que uma voz mudar.
- comum/head.html (importmap) e comum/mundo.js (motor: ator, acessórios, cenários lago/estábulo/praça, espada, helpers de pegada quatCabo/punhoPara/giraMao/poeObjeto, legenda, tempos(), anda, boca).
- teste-elenco.html: silhuetas e pupilas conferidas.
- Parte 1: fonte-cena01/c01.js. Montar com `sh fonte-cena01/monta.sh` (gera cena01-parte1.html). O arquivo carrega e renderiza sem erro. Duração ≈ 51,7 s.

## Parte 1: estado (produtor 2, 25/12)
- ATUAL: detectores 0+0; especialistas mãos→corpo→movimento→olhos e revisor feitos (ver REVISAO.md). Pupilas estavam NaN desde 20 s (mixV sem duração): corrigido.
- Bug real achado: no b2 o `const eixo` estava DENTRO de um comentário `//` (a cena quebrava no estábulo; por isso a captura "parecia igual"). Corrigido com `/* */`.
- Câmeras refeitas: gancho afastado (lago e Arthur inteiros; a Excalibur fincada ainda aparece pouco: conferir), close do b7 por baixo com a espada acima da cabeça, b9/b10 mais abertos (Merlin inteiro).
- Pedra da praça menor e deslocada para a frente (mundo.js), quem puxa em z −0,42/−0,45, caminho do Arthur reto em z −0,42; cav2 e cav3 fora do caminho do Merlin/Arthur; recuo do cav0 para (−0,75, −1,2).
- Olhares trocam de alvo com `mixV` (sm 0,5 s); polo dos cotovelos fixo no reset; palma da pegada com direção fixa do corpo; arco da espada de lado (eixo nunca paralelo à palma).
- Detectores agora: colisão 2 achados (32,3–32,9 mão E 1,1 cm acima do máx; 33,27 antebraço D 2 cm num tubo de contorno), velocidade 3 (28,97 mão E 3,4 m/s no alcance; 29,2 parada dos cotovelos 42 m/s²; 41,73 cotovelo E ao baixar a espada). Faltam corrigir/explicar esses 5 e conferir quadros de novo (folha a 1 fps).
- Especialistas, revisor, som e estúdio: NÃO começados.

## Falta
- roteiro.md (folha de batidas), as Partes 2–4 (cenários: Camelot, salão com a Távola, jardim à noite, a Dama saindo da água, Camlann, barco), os especialistas (mãos → corpo → movimento → olhos, registrados em REVISAO.md), a revisão do revisor-asaiah, o som (trilha e efeitos a −12,5 dB sob a voz, registrados na seção `sons` do PLANO com `escolha`), o estúdio vertical revisao-rei-arthur/ (LICOES §8) com teste Playwright, e montar.sh.
- Lições gerais para LICOES/animar-cena: posicionar a câmera ANTES do anima (senão as pupilas erram); chamar anima(0) ao criar o ator; o fallback do modelo Gemini; passar ao whisper um array float32 em vez do arquivo; cortar falas por alinhamento.
