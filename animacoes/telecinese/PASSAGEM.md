# Passagem entre partes (ler antes de começar)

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
