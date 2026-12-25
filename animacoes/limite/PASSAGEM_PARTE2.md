# LIMITE · Parte 2 (60–111 s): passagem

Arquivo: `animacoes/limite/parte2.html` (1080x1920 padrão, `window.renderAt(t)` com t GLOBAL, `window.pronto`).
Captura começando em 0: passe `?t0=60` (ex.: `EXTRA="&t0=60" TELA=1 JPG=1 node base/captura.mjs animacoes/limite/parte2.html 540 960 51 10 <pasta>`).
Rascunho: `animacoes/limite/rascunho/parte2.mp4` (540x960, 10 fps).

## O que tem (planos)
- **B 60–62,7**: Kauã entra pela cortina, esbarra na pilha de pneus (3.2, .9) em 61,0 e os 3 de cima caem; a Iara vira da bancada em 61,25.
- **62,7–64**: close da Iara olhando o Kauã. **64–68** (fala): de baixo para cima, ela levanta o braço hidráulico (vapor) e sorri de lado. Em 67,2 o Kauã já estende a mão.
- **68–70,4** (fala do Kauã): câmera atrás da mão cromada estendida. **70,45–73,4**: por cima do ombro dele, a Iara se inclina com a lupa.
- **73,4–75,1**: close da palma, com o texto grande "LZ-00 / PROP. ÁUREA" (a palma também mostra). **75,1–76**: a Iara estranha e olha para ele.
- **76–78,45**: o Kauã chega perto e as pulseiras se encostam (77,1). Aparece "R$ 9,00" e, em 77,3, "R$ 9,00 → R$ 0,00 / ENTRADA DO SERVIÇO". A pulseira dele fica R$ 0,00 em vermelho. Ele olha a pulseira, depois a Iara (fica triste); ela sorri.
- **78,45–80**: corte para ele deitado no elevador, visto de cima e dos pés; a Iara fica do outro lado.
- **80–84**: close no conector com faíscas verdes (a garra para 11 cm acima, sem encostar). **81,5–83,3**: rosto, com os olhos apertados e o grito (câmera com `up` girado para o rosto ficar em pé). Depois volta ao conector.
- **84–87**: a mão sobe sozinha e os dedos abrem um por um (84,9–85,6). A palma acende com código verde e um flash (85,25). **85,95**: o rosto dele, de olhos arregalados.
- **C 87–93,28**: rádios nas janelas soltam anéis amarelos. Ele olha o rádio 1, depois o 2, e os anéis formam uma trilha que sai do beco rumo à Torre. Ele vira e segue a trilha (anda de 90,9 a 93,4).
- **F 93,28** (corte na batida 128 bpm): plano geral do baile pulsando. **95–97**: o Kauã entra no baile. **97–99**: a câmera sobe para os drones. **99–103**: a Nina no paredão, com a câmera girando; em 102,3 ela estende a mão.
- **103,15**: o grave dispara (anéis do paredão até o drone, mais flash e tremor). **103,8**: o drone 0 congela (casca de gelo, olho apagado e hélices paradas) e fica congelado até o fim da parte. **103,8–104,45**: zoom no drone. **104,45–105,6**: a Nina termina "Áurea" e sorri.
- **105,6–107**: o Kauã olha para a Nina (até 106,4), depois para a própria mão (que já sobe).
- **107–109,55**: close na mão vibrando, com anéis entrando na palma ("GRAVE ▮▮▮▮ / COFRE: ABRE"). **109,55–111**: ele olha o drone congelado, determinado.

## Pontos fracos / atenção
- **Conflito de tempo, 103,15**: a fala da Nina no áudio começa em 103,15, junto com o grave. A boca segue o áudio (103,15–104,71), mas os planos mostram primeiro o grave, depois o drone congelando (103,8) e só então o rosto dela, com o fim da fala e o sorriso. Se a montagem atrasar a fala para ~103,9, mude `FALAS.nina`.
- **Olhos fechados**: o `olhoMin .66` do Kauã impede fechar com `eyeOpen`. No grito usei `eyeOpenL/eyeOpenR` (que multiplicam depois do mínimo). Vale para as outras partes.
- **Cenário**: a base de cenários dá o aviso "parameter 'map' has value of undefined" (é do `cenarios.js`, inofensivo).
- **Teletransporte em cortes**: ele "deita" por corte (78,45) e a Iara muda de lado da mesa no mesmo corte.
- **Partes fracas**: o plano 68–70 mostra pouco da mão cromada (fica no rodapé). Em 95–96,5 o fundo atrás do Kauã é escuro e vazio. O plano 99–103 da Nina é quase parado.
- **Drone congelado**: o drone 0 fica em `POS_GELO` ≈ (.70, 5.17, -6.45). A parte 3 (palma batendo no drone, 111–115) deve partir dessa posição, com o drone ainda congelado.
