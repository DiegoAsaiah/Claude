# REVISÃO DO PLANO · Invisível
**Veredito: APROVADO COM AJUSTES**

## O que mudou e por quê
- B7 (cozinha, pegar xícara + gole): 3,0 → 3,5 s. Entrar, pegar e beber em 3 s ficava corrido.
- B8 (Neide desconfia): 3,5 → 4,5 s. São 5 ações + Tito congelado + devolução lenta; cada olhar dela agora tem 0,8–1 s.
- B10: "sem óculos" contradizia a B8 (ela pôs os óculos). Agora ela TIRA os óculos antes de olhar nos olhos dele (gesto que vende a virada).
- B11 (piscar + sumir + fala + reação do Tito): 2,5 → 3,5 s. A fala sozinha leva ~1,5 s; o sumiço precisa de ≥1 s para ser entendido.
- Sons adicionados: whoosh do título (B1), tlim ao pegar a xícara (B7).
- Resto mantido: B4 (3 s, olhar espelho→mãos→espelho) e B6 (0,8 + 1 s) já estão no ritmo certo; B12 de 2 s é bom para o corte seco.

## Notas para a animação
- Piscar: nunca na B1, nem na B4 durante o arregalar, nem na B12. Neide pisca de propósito na B11 (é piscadela, um olho só).
- Translucidez é nova na base: material do corpo com transparent + opacity .25 + depthWrite false, contorno opaco; pijama/chinelos/roupão como malhas opacas separadas. Ordenar render (corpo antes da roupa) para o pijama não "atravessar". Pijama e roupas soltas precisam ser criados (Neide op1 já existe; roupão dela já é peça).
- Espelho: usar segunda câmera/cena espelhada só com roupa+escova visíveis (layers do three.js).
- Espuma da pasta na boca ajuda a ler o Tito no banheiro.
- Título e manchete do jornal grandes, dentro da área segura.

**Duração total final: 34,5 s**
