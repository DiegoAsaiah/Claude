# Passagem entre partes (ler antes de começar)

## ESTADO ATUAL (25/12/2026) — VÍDEO FECHADO
- Telecinese COMPLETO: partes 1–9 aprovadas, exportado e AGENDADO no YouTube (Recorte em Cena) pelo Buffer para **26/12/2026 08:00 Brasília** (post Buffer 6b2decebb153ef714d03d18a, asset 6b2decbac7a957245201bd3b).
- Final: termina no "COMENTA: SIM ou NÃO" (global 853,81, 14:13). **Sem tela final** e sem "A HISTÓRIA DELA" (pode não ter sequência).
- Título: "Eu fui o primeiro ser humano com telecinese". Descrição aprovada está no post do Buffer.
- Export: base/ferramentas/exporta.mjs (CORTE=853.81). Arquivos em animacoes/telecinese/EXPORT/ (gitignored): telecinese_final_1080p.mp4 (508 MB, master), telecinese_revisao.mp4 (165 MB), telecinese_buffer.mp4 (94 MB, o que subiu).
- Partes 7 e 8 corrigidas pelos detectores antes do export (REVISAO_PARTE7/8.md).
- Possível: quadro branco em 6:50 e 12:20 (clarões das cenas; ele aprovou o vídeo assim).
- Miniatura: automática do YouTube. Se ele quiser capa própria, fazer e trocar no Studio.

## Ferramentas de publicação
- Buffer (org "My organization"): canais YouTube Recorte em Cena, Instagram recorteemcen4, TikTok recorteemcena. Plano grátis: até 10 agendados; upload direto até 100 MB (gerar cópia 2-pass ~740k para vídeo longo).
- Taisly também conectado (shorts IG/TikTok/YT).
- Publicar/agendar SÓ com "pode publicar". Exportar SÓ com "pode exportar".

## Sobre o projeto
- Recorte em Cena é **canal dark pessoal** (sem rosto, sem a voz dele). NÃO tem ligação com a Um Sucesso Digital (lá ele é gestor de tráfego).
- Pesquisa de mercado: pesquisas/mercado-canal-dark.md (risco de "conteúdo inautêntico" no YPP para packs prontos; seguir com histórias e personagens próprios).
- Repositório: DiegoAsaiah/Claude-Animation (renomeado de DiegoAsaiah/Claude; remote já atualizado). PÚBLICO.
- Player: tela cheia no celular gira e ocupa a tela, controles por cima, toque esconde.

## Pendências
- Transcrição/checagem das vozes, trocar sons provisórios quando houver créditos, copiar guias para main (perguntar).
- Próximo vídeo: ainda não definido.


## Onde estamos
- Partes 1–4 aprovadas: 0:00–5:19 (global 0–318.55). Capítulos 1 e 2 fechados.
- Próxima: parte 5 = Capítulo 3 "O MUNDO DESCOBRE" (roteiro.md, PLANO_PARTE5.md), começa no global 318.55.
- Parte 4: fonte em fonte-cena05/ (monta.sh), estilo 'neide' + base/pegada.js para segurar objetos.

## Arquivos
- Regras da equipe: base/FLUXO-EQUIPE.md (ritmo, olhos, lógica do mundo, fluxo por parte). Cabelo: guia-cabelo.md.
- Roteiro: roteiro.md. Plano da parte: PLANO_PARTEn.md (a parte 3 serve de exemplo: PLANO_PARTE3.md).
- Personagens: base/personagem-3d.js (estilos teo, caio, lara, helena; P.poder, P.senta, P.agacha, trilhaOlhar, camPos).
- Cenas: cenaNN-parteN.html com window.renderAt(t) e window.pronto; t=0 da página = início global da parte.
  Fonte da parte 3: fonte-cena04/.
- Captura: `TELA=1 JPG=1 node base/captura.mjs <pagina> W H dur fps outdir [tempos]` (rodar na raiz do repo).
- Vozes: audio/AUDIO_*.mp3, tempos em audio/tempos-parteN.json. Vozes Gemini: Téo=Puck, Caio=Fenrir, Lara=Aoede, Helena=Sulafat, Vargas=Algenib/Orus, Neide=Leda.
- Faixas de efeitos: audio/AUDIO_sfx_parteN.mp3, montadas por audio/bin/stemN.py.
- Player do Estúdio: revisao/index.html (FALAS, TRILHAS, CEN, DUR). Empacotar com revisao/montar.sh. Só o Claude principal mexe no player.

## Decisões fixas do Asaiah
- Escolhas de som: placa REGRA op2, liquidificador op1, geladeira-treme op3, geladeira-cai op1, caderno op1, corredor op2.
- Cabelo do Téo: preto com o poder desligado, azul com o poder ligado, mais azul quanto maior o esforço.
- Ritmo para olho humano: causa → olha → reage (0,8–1,5 s) → consequência.
- Mais movimento, com tremor e zoom moderados. Nunca exportar nem publicar sem a palavra exata dele.

## Decisões do Asaiah
- Dona Neide: opção 1 (estilo neide), segurando o celular antigo, sem atravessar a mão.
- Gancho do fim da parte 4: opção A (celular do Caio vibra, tela acende, ele vira para baixo e sorri).
- Cartão de abertura da parte 4: "MESMO DIA · 17h40".
- Duração: pode passar de 12 min (14–15 min ok), priorizar ritmo legível.
- Sons da parte 4: amb-terreno op1, lata-voa op2, carro-sobe op3, carro-alarme op3, carro-cai op2.
- Coronel Vargas: opção 2 (estilo vargas2), cabeça triângulo invertido; voz Algenib.
- Gancho do fim da parte 5: opção A ("PROJETO ..." cortado no tablet do Vargas, ele bloqueia a tela, corta para preto).
- Sons da parte 5: celular-madeira op3, multidao-rua op1, motor-carros op1, amb-lab op3, caixa-sobe op2. Botas: usar passos-equipamento até ter créditos.

## Decisões parte 6 (Asaiah)
- Vargas fala atrás da porta: (a) celular/rádio, sem personagem novo.
- Quem tranca a porta do Téo: (c) um soldado.
- Ligação com o Caio: (a) mostrar o Caio no quarto, papéis "ALUGUEL ATRASADO".
- Gancho do fim: (A) close no relógio "23:59:59" caindo.

## Passagem parte 6 (agente de animação nº 1 → próximo agente)
- Soldado PRONTO e APROVADO pela revisão: estilo 'soldado' em base/personagem-3d.js (boina, farda de campanha, sem óculos). Folha: soldado/soldado_frente_corpo.jpg (teste-vargas.html?v=soldado). cena06 confirmada igual (quadros idênticos).
  Nota da revisão: no b21, iluminar bem o rosto dele no visor (farda e boina escuras contra o corredor escuro).
- Regra 8: quem desenhou o personagem entrega; um agente NOVO anima a cena 07 (cena07-parte6.html, fonte-cena07/ + monta.sh, molde fonte-cena06/). Ainda não existe nenhum arquivo da cena 07.
- Vozes: a cota do Gemini acabou (429 em todos os modelos TTS e de transcrição) em 24/12. Prontas (12 ms iniciais cortados):
  AUDIO_c06_caio.mp3 7,92 s (modelo 2.5-flash-preview-tts) · AUDIO_g34_teo.mp3 4,91 s (3.8-flash-tts). Nenhuma transcrita ainda.
  Faltam 11: h03, h04, g35, v02, t02, v03, g36, t03, g37, g38, g39. Textos e vozes em audio/bin/parte6/*.txt|*.voz;
  `bash audio/bin/parte6/gera.sh` gera as que faltam (pula as prontas) em raw_*.mp3; depois cortar 12 ms e salvar como audio/AUDIO_<id>.mp3, transcrever com audio/bin/stt.py.
- Sem a cota: animar com estimativas (Puck ~2,3 palavras/s) e trocar pelas durações reais quando a cota voltar. tempos-parte6.json ainda NÃO foi escrito (só depois da animação travar os tempos).

## Decisões parte 7 (Asaiah)
- Ponte: (1a) frente do ônibus pendurada, rodas de trás na borda, balança; despenca quando o Téo chega a 10 m.
- Caio: (2c) já seguia o comboio de moto (pequeno no b2 e farol no vidro de trás no b10), acelera e chega no b16.
- 38 passageiros: (3a) grupo crescendo + contador "1/38 … 38/38".
- Gancho do fim: (4b) preto + voz longe da Lara "Téo… Téo…" (feita do início de l03, com eco) + bip de hospital.

## Decisões parte 8 (Asaiah)
- Corredor: (1a ajustada) Téo e Caio se reconciliam: mão aberta → Caio olha ~1 s → segura → Téo puxa e ele levanta; sorriso pequeno, sem abraço; depois de "Mas eu lembro quem voltou pra ponte".
- Poder: (2a) só o copo. Helena: (3a) não aparece. Gancho: (4a) celular "Dra. Helena enviou um vídeo" → play → preto.
- Animação: cena09-parte8.html, fonte em fonte-cena09/ (monta.sh). Começa no global 739.97.
- Parte 8 animada (rascunho, não revisada pelo revisor-asaiah ainda): 86,34 s, fim global 826,31. Tempos em audio/tempos-parte8.json. Falta: revisão, stem de SFX da parte 8, entrar no player (revisao/).

### Parte 8 — correções da revisão 1 (aplicadas)
Insert do copo (t 24,6–28,4), Caio com a roupa da P7, aperto 3/4 + close dos sorrisos (t 73,3–74,6), Lara fora da silhueta + contraplano dela (t 78,6–80), close g53 frontal-3/4 com raiva→cansaço→lembrança, insert da batida (t 39,2–40,5), dedo de verdade no play. Tempos inalterados (tempos-parte8.json igual).

### Parte 8 — revisão 2 (aplicada)
Sem anel no olho (cabeças sem sombra), curativo pequeno na ponte do nariz, contraplano da Lara de frente 3/4 (t 78,6–80), corredor com as cores, o rodapé, a porta de madeira com vidro fosco e o bebedouro da parte 6, só com mais luz. Tempos iguais.

### Parte 8 — notas do Asaiah 811,86 e 817,57 (aplicadas)
Aperto em ordem com contato real (Téo dá um passo e se abaixa; contato em t 71,44, segura até 71,89, Caio sobe 71,99–73,24), plano de cima-lado. Lara sai do quarto pela porta a partir de t 75,0 (câmera do b14 à direita, porta livre), Caio a vê em 76,1, Téo segue o olhar em 76,8; contraplano dela de frente. Tempos iguais (tempos-parte8.json sem mudança).

## Decisões parte 9 (Asaiah)
- (1a) menina de Osaka 3D simples (estilo 'lara' com paleta própria, cabeça 1,14×, presilha amarela), olha para a câmera e sorri depois de "Eu fui o primeiro".
- (2a) g57 sobre preto com "E SE FOSSE VOCÊ?". (3b) cartão "O CAIO MERECE PERDÃO?" + "COMENTA: SIM ou NÃO". (4a) tela final 20 s no quarto de Osaka, lápis para apontando para o vídeo, "A HISTÓRIA DELA →".
- Osaka é a cidade (Japão), não uma pessoa; a menina não tem nome no roteiro.
- Animação: cena10-parte9.html, fonte em fonte-cena10/ (monta.sh). Começa no global 826.31. Tempos em audio/tempos-parte9.json.
- Parte 9 animada (rascunho, não revisada pelo revisor-asaiah ainda): 47,5 s, fim global 873,81 (fim do vídeo). Falta: revisão, stem de SFX da parte 9, entrar no player (revisao/).

### Parte 9 — correções da revisão 1 (aplicadas)
Téo com a roupa/pele/bochechas da P2, sentado no banquinho da ilha, plano 3/4 com relógio e cacto; olhos sem bojo branco (sem monóculo); menina com franja (cabeloTipo 'franja'), presilha grande, camiseta azul-clara, mãos na mesa longe do lápis, insert 2× do lápis parando + empurrão até o close do sorriso; caderno fora do insert; SIM/NÃO junto com a pergunta do Caio; tela do celular igual à P8; tela final aberta com luminária e janela, sem o estojo; cabelo azul fraco; celular no quadro desde o início do close; "UMA SEMANA DEPOIS" até 3,95. Tempos iguais (tempos-parte9.json sem mudança).

### Parte 9 — correções da revisão 2 (aplicadas)
POV de abertura (t 1–2,4): celular embaixo no quadro, sem manga na frente, tigela inteira na mesa, mão com tom de pele. Tela final: luminária no canto esquerdo da mesa (fora do círculo e do retângulo), cortina do lado esquerdo da janela e mais curta (fora do retângulo). Menina com visual próprio: chanel em capacete com pontas viradas, olhos maiores com cílios, nariz rosado, sem as sobrancelhas grossas do Téo (tudo em fonte-cena10/c10_c_atores.js; base/personagem-3d.js sem mudança). Tempos iguais.

