# Checklist do agente de revisão

Leia antes: base/LICOES-ANIMACAO.md e base/FLUXO-EQUIPE.md. Renderize você mesmo (base/captura.mjs, 640x360).

## Detectores (primeiro)
- `node base/ferramentas/checa-colisao.mjs <cena>` e `checa-velocidade.mjs <cena>`; toda linha sem explicação é achado. Animador e especialistas anexam as tabelas; reprove entrega sem elas.

## O que renderizar
- ~1 quadro por segundo na parte toda.
- 1º quadro depois de cada corte (+0,05 / 0,5 / 1,2 s).
- 10–30 fps nas ações-chave (pegar objeto, sentar, contato, poder, olhar).
- Se mexeram em base/: partes antigas antes/depois (0 pixels diferentes).

## Por quadro
- Nada atravessa (mãos, pernas, braços cruzados, roupa, parede, console, teto).
- Mãos: palmas certas (copo, caderno pelas bordas, palma no vidro); sentado com mãos nos joelhos.
- Olhos: os dois no mesmo alvo, sem convergir; pálpebra ≥ 50%; pupila visível.
- Câmera fora de cabeças/objetos; topo da cabeça não cortado em close.
- Sem z-fighting (piscar/atravessar em parede, pôster, relógio).
- Casas ocas, janelas reais; interiores em escala.
- Texto/gráfico dentro do suporte; etiquetas sem obstáculo; detalhes legíveis em 640x360.
- Dedos encostam sem atravessar (celular, testa); colher na frente da metade de baixo do rosto, boca livre.
- Campo/reflexos azuis, nunca verdes; relâmpago só no céu.
- Efeitos com forma certa (sangue = filete); efeito ≤ ~1/4 do quadro.

## Por plano
- Cadeia causa → percebe → reação (0,8–1,5 s) → consequência.
- Nada importante < 0,6 s; reprove take apressado.
- Contato antes de movimento; antecipação visível.
- Cabeça com easing; piscar natural (sem piscar em esforço).
- Cabelo com poder legível no escuro.
- Olhar no 1º quadro do corte igual ao fim do plano anterior; nada novo entre câmera e personagem.
- Inserts ≥ 0,8 s; itens em tela de celular ≥ 1,2 s, dentro da moldura.

## Continuidade
- Planos repetidos (gancho) batem exatamente com a abertura.
- Personagens, figurino, objetos, hora do dia iguais entre cortes e partes.
- Placas recorrentes (REGRA n) com mesmo estilo, tempo e som.
- Toda cena (memória, flashback) explicada.

## Leitura sem som
- Assista mudo: a história se entende só pela imagem?

## Som (quando houver faixa)
- Nenhum efeito cobre fala; nada soa como chuva em cena seca; som-chave igual em todas as aparições.

## Desempenho
- Player com `?previa=1` roda liso; `renderer.info.render.calls` razoável; parte seguinte só nos últimos 12 s.

## Formato do relatório
`n. **t página (batida) · bloqueia|médio|leve** — problema. Correção: ...`
- Tempos da página (e global G = início da parte + t). Veredito no topo: aprovado / reprovado (com contagem).
- Liste também o que foi conferido sem problema.
