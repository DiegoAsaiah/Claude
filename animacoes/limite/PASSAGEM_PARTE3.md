# LIMITE · Parte 3 (111–165 s) · passagem

Arquivo: `animacoes/limite/parte3.html` (1080x1920, `window.renderAt(t)` com t GLOBAL, `window.pronto`). `?t0=111` soma o início para a captura (que gera t a partir de 0).
Rascunho: `animacoes/limite/rascunho/parte3.mp4` (540x960, 10 fps). Render: `EXTRA="&t0=111" TELA=1 JPG=1 node base/captura.mjs animacoes/limite/parte3.html 540 960 54 10 <pasta>`.
Pós-processo próprio (render target + quad): aberração de cor, glitch por linhas, flash e o card. Por isso use TELA=1 ou o canvas (os dois dão o mesmo).

## Planos
- 111–113,2 F: Kauã corre de lado e pula numa caixa de som (caixa criada no arquivo), vira para a frente, olha o drone congelado.
- 113,2–115 F: close da palma; tapa em 113,8 com estouro (anel, flash, faíscas, tremor, aberração).
- 115–119 F: Nina no paredão vira (115–115,45), furiosa, aponta e fala.
- 119–123 F: sobrecarga (Kauã de perfil): palma amarela, faíscas, nariz sangra a partir de 119,6, dentes cerrados, números verdes do drone para a palma, glitch. Sem piscar.
- 123–127 F: holograma "R$ 31.870 → JUSSARA M. / QUITAÇÃO APROVADA" abaixo do rosto; ele respira e sorri.
- 127–131 F: drone cai faiscando, Nina pega no colo, olha o drone e depois o Kauã e fala.
- 131–134,6 T: LED do guincho vermelho → verde em 131,7 (flash leve), ela olha o guincho, alívio, desce (corda sai do guincho na cintura).
- 134,6–139 P: pousa na calçada dourada, agacha, chora (gota), liga pela pulseira ("CHAMANDO: KAUÃ").
- 139–143 C: Kauã sentado no beco, sangue no rosto, sorri, pulseira R$ 0,00 (holograma "R$ 0,00 / PULSEIRA ZERADA"), palma mostra "JUSSARA". Fala com boca.
- 143–147 B: Iara escreve "Kauã: R$ 31.870" no caderno (texto vai aparecendo), foco sobe para o rosto, sorriso.
- 147–152 F: Nina agachada com o drone; "LZ-00 // PROP. ÁUREA" aparece com glitch em 148,1, olhos se estreitam.
- 152–157 E: silhueta respira, toca a tela (152,8–153,7), mapa dá zoom no ponto (153,9–156,4).
- 157–162,8 C: mão sobe sozinha e aponta a Torre, ele olha a mão assustado; câmera sobe por trás revelando o beco e a Torre.
- 162,8–165: card "EP.01 · LIMITE / CONTINUA" com glitch; em 164,35–165 o card se desfaz para o close da pulseira vermelha da Jussara "LIMITE EXCEDIDO" (loop para o quadro 0).

## Pontos fracos (para a revisão)
- 111–111,7: Kauã corre de costas/lado; rosto pouco visível.
- 119–127: Kauã de perfil, com rosto meio laranja pela luz da palma; o holograma fica embaixo e ele olha mais para a câmera do que para o holograma.
- 160–162,8: a Torre ao longe aparece pouco por causa da chuva e o urubu-drone quase não aparece. Se quiser, suba mais a câmera ou abra a névoa.
- O último quadro é um close da pulseira montado aqui; confira se bate com o enquadramento real do quadro 0 da parte 1.
- Nenhum bug encontrado nos arquivos comuns. Os drones 1 e 2 do baile ficam `livre` com rota alta (y 6,2) para não atravessar a Nina no paredão.

## Correções da revisão do rascunho (itens 30–46)
- 30 loop: feito. 164,35–165 copia o quadro 0 da parte 1 (pose, armR (.2,1,.34), faceY .32/faceX .12, pulseira #ff8a8a, câmera pulso+(.3,.08,.12), luz pontual #ffe6c8, sem luz direcional/recorte, vinheta→0). 164,97 conferido lado a lado com 0,0: igual.
- 31: drone 0,4 m mais alto (DR0 y 2,85); câmeras reapontadas. Sem contato com o cabelo.
- 32: jaqueta: na parte 2 a nina2 verde-ácido aparece AMARELA sob a luz rosa #ff3aa8. Pus a mesma luz (6, 5 m) nas cenas da Nina; design sem troca. 116 e 148 agora iguais à parte 2 e a 128.
- 33: holograma preso na tela (helper naTela), texto ajustado à largura; ele olha para baixo, para o holograma, a partir de 124,2; câmera de frente.
- 34: Nina gira 3/4 para a câmera depois de pegar o drone e olha o Kauã só com os olhos; câmera mais aberta pega os dois.
- 35/39: sangue = filete fino de uma narina com gota, termina antes da boca; cabeça menos baixa.
- 36: "R$ 0,00" dentro do quadro, perto do pulso.
- 37: LZ-00 num painel maior, no terço médio, acima do drone; "LOTE ZERO" legível.
- 38: o renderAt re-anima os atores depois de pôr a câmera; reset restaura o estado inteiro (determinístico em t).
- 40: luz frontal mais fraca e neon rosa/ciano no beco. A parede do fundo ainda fica clara (luz do cenário comum, não mexi).
- 41/42: pousa de corpo inteiro, agacha e fica agachada; close com lágrima (135,5–136,9); calçada dourada molhada (placa com reflexos); liga em 136,4+.
- 43: câmera 3/4 frontal na sobrecarga, dentes cerrados à mostra.
- 44: névoa abre na direção da Torre a partir de 160; urubu num fio em primeiro plano (aparece pouco, pequeno).
- 45: câmera da corrida lateral/frontal.
- 46: zoom mostra o contorno dos Cubos e o rótulo "CUBOS / BECO".

## Correções da REVISAO_DETALHADA (parte 3)
- Bocas nos tempos novos (narracao_tempos.json): Nina 115,15–116,78 / 127,15–128,41 / 147,15–149,43; Jussara 135,15–137,56; Kauã 139,15–141,99; Iara 143,15–145,38. 32 e 41 são VO (sem boca); 40 é a IA (silhueta).
- ALTA 127–128,4 Nina cortada: feito. Câmera reapontada para ela (centro do quadro, rosto e boca visíveis); Kauã fica na borda esquerda.
- ALTA 136 close do olho: feito. Agora é plano médio (rosto inteiro, boca e lágrima visíveis) de 135,5 a 136,9.
- Iara (143–145,4): a câmera sobe do caderno ao rosto em 143,3–144,1 (antes só em 144,6–145,6, e a boca ficava fora do quadro durante a fala).
- MÉDIA 131–132 olho fora da cabeça: feito. Giro da cabeça para o guincho reduzido (peso .9 → .5).
- MÉDIA 155–157 silhueta: feito. Escala .6 (-40%).
- MÉDIA 147–150 LZ-00 sobre a legenda: feito. Painel no meio do quadro (~50%), acima da faixa da legenda.
- BAIXA 141–142 "R$ 0,00": feito. 1,3x (largura .6 → .78 do quadro).
- BAIXA 164,35 glitch: feito. A saída do card usa curva suave e glitch mais fraco (sem o salto de 1 quadro). 164,97 continua idêntico ao de antes (PSNR inf) = quadro 0 da parte 1. renderAt fora de ordem dá o mesmo quadro (130 → 164,97 → 164,97: PSNR inf).
