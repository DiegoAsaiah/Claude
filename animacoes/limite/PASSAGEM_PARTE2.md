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

## Correções da revisão do rascunho (itens 16–29)
- **16 (ALTA) franja/olhos 76–79:** câmera mais baixa (+0,12 m) mirando os rostos; o olho do Kauã aparece olhando a pulseira e depois a Iara. Feito.
- **17 (ALTA) holograma das pulseiras:** sprite entre a câmera e as pulseiras, ~2x maior (valor ~80 px, legenda ~50 px em 1080x1920), segura até 79,0. O corte para o elevador (e `deitado`) passou de 78,45 para 79,0. Feito.
- **18 (ALTA) "GRAVE ▮▮▮▮ / COFRE: ABRE":** holograma grande acima da palma (`holoF`), entra em 107,6 e fica até 109,55. Feito.
- **19 (ALTA) drone atrás da cabeça da Nina:** os 3 drones ficam `livre` no F e são posicionados por `droneAt(t)` (mesma órbita do cenário). Em 98,2–103,75 sobem e recuam (`desvio`), e o drone 0 volta exatamente a `POS_GELO` antes de 103,8 (a parte 3 não muda). Feito.
- **20 (MÉDIA) olhos vesgos no close:** o olhar mira um ponto 6x mais longe na direção da mão; câmera do close um pouco mais afastada. Feito.
- **21 (MÉDIA) fala do Kauã 68,2–70,4:** novo plano de frente: rosto (boca) em cima e a mão cromada estendida grande no terço inferior. Feito.
- **22 (MÉDIA) "E vai ficar no caderno":** a fala fica quase toda no plano das pulseiras (até 79,0), com os dois rostos; o plano de cima (79,0) enquadra o rosto da Iara. Feito.
- **23 (MÉDIA) braço parecendo copo:** garra metálica (corpo, anel, duas pinças que apertam, cabo até a Iara) da mão hidráulica ao pulso; câmeras do conector trocadas para não mostrar o antebraço como copo; faíscas curtas e radiais em branco/amarelo/verde, luz verde mais fraca. Feito (a garra é simples, mas lê como pinça).
- **24 (MÉDIA) dedos:** a mão da Iara sai do quadro em 83,9; dedos abrem um por um a cada 0,42 s (84,3–85,9; 0,6 s não cabia sem mexer nas falas); a palma acende em 85,95 com luz local forte e flash de tela curto (0,15 s, 30%). O close do rosto passou para 86,3. Feito.
- **25 (MÉDIA) "Bom dia" fora de quadro:** corte rápido para o rosto da Nina em 103,15 (boca no "Bom"), plano aberto do grave em 103,5, drone congela em 103,8. Tempos de fala iguais. Feito.
- **26 (MÉDIA) fundo vazio 95–96,5:** multidão em silhueta pulando no ritmo, fundo roxo em gradiente e lasers atrás da entrada. Feito.
- **27 (MÉDIA) nuca cortada 89–93:** ele vira antes (88,3–88,85) e os planos 88,75 e 90,6 o mostram inteiro, 3/4 de costas, no terço inferior, seguindo a trilha (câmera acompanha). Feito.
- **28 (BAIXA) pistões soltos:** haste metálica ligando ombro e antebraço (`pistaoIara`). Parcial: em 64–68 (braço erguido para a câmera) os pistões da peça comum ainda ficam um pouco afastados; corrigir de vez exige mexer em `limite-pecas.js` (arquivo comum).
- **29 (BAIXA) Nina parada:** balança e encolhe os ombros no ritmo (128 bpm) e a cabeça acompanha o drone em 99–102,6. Feito.
- **Determinismo:** faíscas com semente fixa (sem `Math.random`); pneus e drones posicionados antes dos atores. Testado: mesmo quadro em ordens diferentes dá imagem idêntica.

## Correções da REVISAO_DETALHADA (parte 2) → feito/como
- **FALAS** atualizadas para os tempos atuais (vozes por personagem, `narracao_tempos.json`): Iara 64,15–67,8 / 72,15–75,22 / 76,15–79,16; Kauã 68,21–70,37; Nina 103,15–104,29. Boca só mexe nesses trechos.
- **ALTA 103–105 "Bom dia, Áurea":** os planos 103,5 (geral) e 103,8 (drone) saíram. Agora um só plano 103,15–104,35 com a Nina em 3/4 falando (boca visível) e o drone atrás dela: dá para ver as ondas do grave e o drone congelando (103,8) no mesmo quadro. Depois vem o zoom no drone (104,35) e o sorriso dela (104,95). Ajuste fino: `?qn=`.
- **ALTA 64–79 boca:** conferido em quadros. Iara aparece com a boca visível em 64–67,8, 72–75,2 (plano novo de 73,4) e 76–79,16. Kauã aparece de frente em 68,2–70,4. O plano 62,7 foi recentrado (a Iara estava cortada na borda).
- **MÉDIA 73–74 mão sem contexto / LZ-00 na legenda:** o plano 73,4 agora é de lado e por cima: a Iara inteira (rosto no terço de cima) e a palma embaixo, abaixo da faixa da legenda. A etiqueta "LZ-00 / PROP. ÁUREA" fica fixa no topo da tela. Ajuste fino: `?q7=`.
- **MÉDIA 93–94 planos vazios:** o plano geral 93,28–95 agora enquadra a Nina no paredão com os drones circulando.
- **MÉDIA 86–88 rosto laranja chapado:** palma acesa mais fraca no close do rosto (1,2 contra 3,5). No beco, luz da onda (0,7), luz principal (1,4) e recorte (1,6, creme) mais fracos. A luz da mão também caiu no plano 109,55.
- **BAIXA 61–63 personagem pequeno no canto:** a câmera de abertura ficou mais perto e acompanha o Kauã (centro do quadro), depois abre para os dois.
- Determinismo conferido (mesmos quadros em ordens diferentes dão md5 iguais). Rascunho re-renderizado.
