# LIMITE — opções de design (3 por personagem)

Folhas: `opcoes-kaua.png`, `opcoes-jussara.png`, `opcoes-iara.png`, `opcoes-nina.png` (em cima corpo inteiro, embaixo close do rosto).
Página: `index.html?p=kaua|jussara|iara|nina`. Estilos em `base/personagem-3d.js` (kaua1..3, jussara1..3, iara1..3, nina1..3); peças em `base/limite-pecas.js` (via `C.extra`, não mexe nos estilos antigos).
Render: `TELA=1 EXTRA="&p=kaua" node base/captura.mjs animacoes/limite/design/index.html 1080 1500 1 1 <pasta> 0.5`

Elementos fixos em todas: Kauã = mão esquerda cromada com tela azul rachada na palma + pulseira LED de saldo no pulso direito, olheiras; Jussara = capacete amarelo, tranças, uniforme impermeável, arnês + guincho motorizado, pulseira LED vermelha; Dona Iara = black curto grisalho, regata, macacão amarrado na cintura, lupa cibernética, braço direito hidráulico com pistões e vapor; Nina = buzzcut platinado, listras neon amarelas no rosto, bomber cropped, fones com antenas, drone de spray no ombro.

## Kauã
- op1: fios lisos úmidos caindo na testa, rosto mais comprido, corta-vento grafite com faixa refletiva, pulseira verde.
- op2: cachinhos fechados, pele mais escura, corta-vento verde-musgo, cromo amarelado (mais barato), pulseira laranja larga.
- op3: laterais raspadas com twists curtos no alto, corta-vento roxo-escuro com faixa lilás, cromo azulado, pulseira ciano, tênis vermelho.

## Jussara
- op1: capacete clássico, 2 tranças pela frente, uniforme laranja com faixas refletivas, arnês preto, guincho amarelo.
- op2: capacete com lanterna, 4 tranças (2 na frente, 2 atrás), uniforme azul-marinho com faixas amarelas, arnês vermelho, guincho grafite.
- op3: capacete com abafadores e adesivo rosa, 1 trança grossa no ombro, uniforme verde-petróleo, arnês amarelo, guincho laranja, argolas.

## Dona Iara
- op1: black grisalho, regata branca, macacão azul, pistões vermelhos, lupa vermelha.
- op2: black cinza-escuro, regata preta, macacão ferrugem, pistões amarelos, lupa verde, argolas douradas.
- op3: black branco com faixa amarela, regata vermelha, macacão verde-oliva, braço cobre, lupa âmbar.

## Nina
- op1: 2 listras sob cada olho, bomber preta com blusa rosa e ribana amarela, fones brancos, drone amarelo com lata rosa.
- op2: listra única atravessando o nariz, bomber verde-ácido, fones pretos com antenas longas, drone preto.
- op3: 3 tracinhos diagonais em cada bochecha, bomber roxa com blusa amarela, fones prata, argolas, drone ciano.

Notas: o lado "direito" segue o padrão do sistema (s>0 = maos.dir). Para a cena, o drone e o vapor já animam sozinhos em P.anima(t).
