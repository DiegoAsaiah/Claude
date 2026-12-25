# LIMITE EP.01 · Revisão do rascunho (partes 1, 2 e 3)

**Veredito: REPROVADO para o Estúdio.** A estrutura, o ritmo geral e a sincronia de boca estão bons. Faltam correções ALTAS de leitura de texto, objetos atravessando, ações do plano que não aparecem e o loop final.

Como revisei:
- Assisti os três rascunhos (10 fps) e fiz folhas de contato a cada 0,5 s.
- Renderizei 89 quadros próprios em 1080x1920 (TELA=1) nos cortes, closes, hologramas, emendas 59,9/60,0 e 110,9/111,0, e no loop 164,95 vs 0,0.
- Conferi as bocas no código e nos quadros (`fala()`/`boca()` e as FALAS de cada parte) contra `narracao_tempos.json`.
- Mix: 165,0 s e -16,1 LUFS. O início e o fim do mix estão baixos, sem estalo.

**Sincronia de boca:** todas as falas de personagem têm boca animada no tempo certo:
- Jussara: 30,05, chamada 2D 44,15 e 135,15.
- Kauã: 48,15, 68,21 e 139,15.
- Iara: 64,15, 72,15, 76,15 e 143,15.
- Nina: 103,15, 115,15, 127,15 e 147,15.

No VO a boca fica parada. As aberturas fixas em 4,5, 86 e 87,5–89,5 são reação, não fala, e estão OK. A IA (drone) e a Voz (silhueta) não têm boca, o que está OK. O problema é outro: em várias falas **a boca não aparece no quadro**. Esses casos estão listados abaixo.

Prioridade: ALTA = tem que corrigir antes do Estúdio. MÉDIA = deveria corrigir. BAIXA = polimento.

## Parte 1 (0–60)

1. **21,0–21,4, ALTA.** A mão cromada passa na frente do rosto e cobre o olho e a boca. **Correção:** levar a mão para baixo/para o lado (pelo quadril) antes do corte, ou começar o plano com a mão já no bolso.
2. **25,5–26,6 e 28,0–28,6, ALTA.** O rodo fica flutuando ao lado do capacete com o braço dela abaixado: o objeto está solto no ar. **Correção:** prender o rodo na mão direita (pegada.js) o tempo todo, ou esconder o rodo quando o braço desce (pendurado no cinto).
3. **33,2–36,0, ALTA.** O holograma "EQUIPAMENTO SUSPENSO" tem título vermelho sobre fundo vermelho e não dá para ler. Ele fica no peito, não na frente do rosto, e a mão dela atravessa a borda do painel. **Correção:** pôr o painel na frente do rosto/ombro, longe da mão, com título branco ou amarelo de ~70 px (1080p) e valor de ~90 px.
4. **36,5–40,0, ALTA.** O texto "+R$ 50/min" fica atrás do corpo dela (aparece "+R$ 50 ... in"). **Correção:** projetar o texto à frente do corpo (z na direção da câmera, com depthTest off) ou deslocá-lo para o lado do tronco.
5. **36,0–37,0, MÉDIA.** O drone entra cortado no topo do quadro (só a borda vermelha) e a fala da IA começa com ele fora de cena. **Correção:** descer o drone ou a câmera para ele estar inteiro em 36,15.
6. **33–36, MÉDIA (ajuste 11 do plano).** A Jussara não vira a cabeça para o som da hélice antes de o drone entrar. Ela olha para a frente/a pulseira. **Correção:** em 35,2–36,0, olhar e rosto para o lado de onde o drone vem.
7. **3,0–6,0, MÉDIA.** O guincho travando (clique, luz vermelha) e o tranco não se veem no plano de cima. O guincho fica pequeno e quase não balança. **Correção:** balanço visível (roll ±8°) em 4,2 e LED vermelho maior no guincho, enquadrado.
8. **40–44, MÉDIA.** O plano aberto não tem tempestade nem relâmpago: é só vidro. Some o motivo do trovão. **Correção:** nuvens escuras atrás da Torre, um flash de relâmpago (~41,5) e chuva mais forte.
9. **48,0–51,5, ALTA.** No plano mostra-se o contrário de "fecha a mão e corre". O Kauã fica parado fazendo "joinha" com as duas mãos, e em 50,5 os braços cruzam por dentro do tronco (a mão esquerda entra na jaqueta). **Correção:** fechar o punho em 48,0 (fim da chamada), corrida de frente com passos e poças a partir de ~49,8, e braços balançando sem atravessar o corpo.
10. **52–56, MÉDIA.** O Kauã olha para a câmera em vez de olhar o outdoor (plano: "olha para cima"). **Correção:** olhar e cabeça para o outdoor a partir de 52,5.
11. **56,0–56,4, MÉDIA.** O close da pulseira entra com o texto "R$ 9,00" de lado (vertical) e ainda subindo. **Correção:** começar o close com o pulso já parado e o texto na horizontal.
12. **58,3–60,0, ALTA (ajuste 2 do plano).** O Kauã sai pela borda e o letreiro "CONSERTO DE CROMO · IARA →" aparece só como "CONS" na borda. Não dá para entender por que ele vai à borracharia. **Correção:** enquadrar o Kauã de 3/4 olhando o letreiro, com o letreiro inteiro e legível no terço superior por ≥1 s, e só então ele virar e sair.
13. **9–13, BAIXA.** O urubu-drone que vira a cabeça (plano) quase não se nota. **Correção:** pôr o urubu num fio em primeiro plano, virando em ~11 s.
14. **23–25, BAIXA.** A Torre não fura nuvens: aparecem várias torres finas iguais. **Correção:** camada de nuvem/névoa na metade da altura e destacar uma torre só.
15. **44–48, BAIXA.** O rosto do Kauã fica cortado na borda esquerda durante a chamada. **Correção:** abrir um pouco o plano para ver o olho dele indo para a tela.

## Parte 2 (60–111)

16. **76,0–78,4, ALTA.** A franja do Kauã cobre os dois olhos no plano das pulseiras. Não se vê ele olhar a pulseira e depois a Iara (a reação do plano). **Correção:** subir a franja ou baixar a câmera (ângulo mais baixo), para os olhos aparecerem.
17. **77,3–78,4, ALTA.** O texto "ENTRADA DO SERVIÇO" é minúsculo e "R$ 9,00 → R$ 0,00" está no limite. A reação dele dura ~0,7 s. **Correção:** dobrar o tamanho do holograma (valor ~80 px, legenda ~45 px) e segurar até ~79,0 antes do corte para o elevador.
18. **107–109,5, ALTA.** O texto "GRAVE ▮▮▮▮ / COFRE: ABRE" não aparece. Só há uma gravação ilegível na palma. **Correção:** holograma acima da palma, grande (~80 px), entrando em 107,6.
19. **100–101, ALTA.** O drone passa logo atrás da cabeça da Nina: as hélices parecem saindo da cabeça/fones. **Correção:** rota do drone mais alta ou mais para o lado na janela 99–103.
20. **85,8–86,4, MÉDIA.** No close de olhos arregalados, as pupilas convergem (efeito vesgo pela câmera próxima). **Correção:** mirar o olhar num ponto mais distante (câmera ~1 m atrás) ou afastar a câmera.
21. **68,2–70,4, MÉDIA.** O Kauã fala sem aparecer, e a mão cromada fica só no rodapé. **Correção:** plano por trás do ombro com a mão grande no terço inferior e o perfil do rosto (boca) visível, ou corte para o rosto em 68,2.
22. **78,45–79,25, MÉDIA.** A Iara fala "E vai ficar no caderno" cortada na borda direita, sem boca visível. **Correção:** enquadrar o rosto dela no plano de cima.
23. **80–81,5 e 83,3–84, MÉDIA.** O "braço hidráulico" lê como um copo despejando líquido verde. Não parece garra/conector. **Correção:** garra metálica com pinças e cabo, faíscas saindo do ponto de contato.
24. **84–85,6, MÉDIA.** Os dedos abrindo sozinhos se perdem: a mão da Iara segura e o flash (85,25) estoura o quadro inteiro. **Correção:** tirar a mão da Iara do quadro, flash mais curto/local na palma, e segurar 0,6 s em cada dedo.
25. **103,15–104,45, MÉDIA.** O "Bom dia" começa com a Nina fora de quadro (o plano mostra o grave e o drone). **Correção:** no mix, atrasar só essa fala para ~103,9 e ajustar `FALAS.nina`, ou fazer um corte rápido para o rosto em 103,15.
26. **95–96,5, MÉDIA.** O Kauã entra no baile com o fundo preto vazio. **Correção:** silhuetas da multidão e lasers atrás dele.
27. **89–93, MÉDIA.** A nuca do Kauã aparece cortada na borda inferior e um rosto aparece na quina em 89,0. **Correção:** pôr o Kauã inteiro em 3/4 de costas no terço inferior, seguindo a trilha.
28. **66,0, BAIXA.** Os pistões amarelos do braço da Iara parecem peças soltas ao lado do ombro. **Correção:** ligar os pistões ao braço (um cilindro ligando ombro e antebraço).
29. **99–103, BAIXA.** A Nina fica quase parada por 4 s. **Correção:** balanço no ritmo (128 bpm) e cabeça acompanhando o drone.

## Parte 3 (111–165)

30. **164,35–165,0 → 0,0, ALTA (loop).** O close final da pulseira não bate com o quadro 0. No final, a pulseira fica à direita com texto pequeno e o fundo é o tronco. No quadro 0, ela é grande e diagonal no centro-esquerda, com o vidro quadriculado ao fundo. **Correção:** copiar a câmera, a pose da mão e o fundo do quadro 0 da parte 1, e conferir 164,95 contra 0,0 lado a lado.
31. **112,4–113,6, ALTA.** O drone congelado encosta e atravessa o cabelo do Kauã. **Correção:** subir o drone ~0,4 m ou baixar a caixa. O tapa sobe o braço até o drone, sem contato com a cabeça.
32. **115–119 e 147–152, ALTA.** A jaqueta da Nina fica verde-limão. Na parte 2 e em 127–131 ela é amarela. **Correção:** tirar a luz verde forte do rosto e do corpo ou ajustar o material, para manter o mesmo amarelo.
33. **123–127, ALTA.** O holograma "R$ 31.870 → JUSSARA M." sai pela borda direita ("JUSSA"). O Kauã olha para a câmera, não para o holograma. **Correção:** centralizar e reduzir a largura do painel em 1080, e fazer o olhar dele ir ao holograma em 124,2.
34. **127,15–128,87, ALTA.** A Nina fala de perfil/cortada à direita e a boca não aparece. A cabeça do Kauã fica cortada no topo esquerdo. **Correção:** depois de pegar o drone (~127,6), virar o rosto dela 3/4 para a câmera e enquadrar os dois.
35. **139,15–142, ALTA.** O sangue do nariz (dois traços vermelhos grandes) cobre a boca durante a fala, e em 139,2–140,5 a franja cobre os olhos (ele olha para baixo). **Correção:** sangue fino só sob uma narina, sem passar na boca, e a cabeça menos baixa.
36. **139–143, ALTA.** O holograma "R$ 0,00 / PULSEIRA ZERADA" fica cortado na borda esquerda. **Correção:** pôr o painel dentro do quadro, perto do pulso, com valor ~80 px.
37. **147,5–150, ALTA.** "LZ-00 // PROP. ÁUREA" sai pela borda de baixo e fica atrás do drone. A linha "LOTE ZERO" é ilegível. **Correção:** pôr o texto acima do drone, no terço médio, com ~90 px.
38. **158,0, MÉDIA.** Olhos totalmente brancos (sem pupila) ao renderizar o quadro avulso. No rascunho sequencial aparecem pupilas. É o bug do "olho branco no 1º quadro", que aparece também ao pular o player no Estúdio. **Correção:** calcular o olhar sem depender do quadro anterior (reposicionar em todo `renderAt`).
39. **119–143, MÉDIA.** O sangue em "‖"/"+" lê como cicatriz ou marca de costura, não como sangue. **Correção:** filete orgânico (gota escorrendo) de uma narina.
40. **139–143, MÉDIA.** A parede do beco está estourada de branco e parece uma sala, não o beco chuvoso. **Correção:** baixar a luz frontal e pôr neon e poças, como em 9–25.
41. **134,6–139, MÉDIA.** O choro (gota) não aparece e a "calçada dourada" lê como piso quadriculado. Ela não agacha. **Correção:** lágrima visível em close em ~136, textura de calçada molhada e agachar antes de ligar.
42. **134,4–134,6, MÉDIA.** Fica um quadro só com as pernas dela no topo antes do pouso. **Correção:** cortar direto para o pouso ou enquadrar o corpo inteiro na descida.
43. **119–123, MÉDIA.** O rosto do Kauã fica de baixo e laranja, com um olho só, na sobrecarga. Os "dentes cerrados" não aparecem. **Correção:** ângulo 3/4 frontal e mostrar os dentes (mCurve negativo com boca levemente aberta mostrando os dentes).
44. **160–162,8, MÉDIA.** A Torre aparece pequena na chuva e o urubu-drone não aparece. **Correção:** abrir a névoa na direção da Torre e pôr o urubu no fio em primeiro plano.
45. **111,0–111,7, BAIXA.** Ele corre de costas, com o rosto escondido. **Correção:** câmera mais lateral/frontal.
46. **153,9–156,4, BAIXA.** O zoom do mapa termina num ponto vermelho sem o beco reconhecível. **Correção:** mostrar o contorno dos Cubos e o rótulo "CUBOS / BECO" no zoom.

## Emendas
- **59,9 → 60,0:** corte seco do viaduto (Kauã na borda) para a borracharia (Kauã atrás da cortina). Funciona, mas depende do item 12.
- **110,9 → 111,0:** corte seco do close olhando o drone para o plano aberto da corrida. OK.
- **164,95 → 0,0:** não bate (item 30).

## Contagem
| Parte | ALTA | MÉDIA | BAIXA | Total |
|---|---|---|---|---|
| 1 (0–60) | 6 | 6 | 3 | 15 |
| 2 (60–111) | 4 | 8 | 2 | 14 |
| 3 (111–165) | 8 | 7 | 2 | 17 |
| **Total** | **18** | **21** | **7** | **46** |
