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
