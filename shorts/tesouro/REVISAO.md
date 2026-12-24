# Revisão · Short Tesouro — 24/12

Quadros renderizados por mim a cada 0,5 s (540x960, com legendas/HTML) e conferidos; depois rascunho sequencial 10 fps.

## Aprovado
- Ritmo: algo novo a cada 2–3 s (cipó → escalada/pedra → plataforma racha/queda → ponte → discos → dardos → placas/pêndulos → espelhos → baú → fuga/bola/grade/rio → cama).
- Título 0–2,85, flash no corte, legendas batendo com as falas (palavra amarela segue a fala), boca abre nas falas.
- Chamada SIM/NÃO 66–73,4 some antes do acordar; fim 79,5 = olhos fechados na cama, mesmo enquadramento do quadro 0 (emenda ok nos quadros).
- Luz do baú com pele normal; personagem original (chapéu de areia, camisa amarela com remendos, cinto de bolsinhas).

## Corrigido (cena.html)
- Escalada 7–9: corpo 3/4 mais virado (PI+.85) e câmera de frente-lateral relativa à cabeça; rosto legível o tempo todo (antes: de costas, braço cobrindo).
- Escalada 9–12: a cabeça ATRAVESSAVA a plataforma (subia até 1,45 + altura); agora sobe só até 1,2 e as mãos param na agarra 6 (antes pegavam agarras dentro da plataforma). Câmeras 9,0 e 10,35 refeitas: na fala "Eu não sei escalar!" rosto de frente (faceX virado para a câmera).
- Dardos 26,7–27,9: câmera nova ao lado da parede, de frente para o rosto abaixado (antes de costas).

## Fix 2 (pedido do coordenador)
- Dardos 26,7–27,75: corpo girado para a câmera (ROTD) e olhar vem para a câmera; dardo passa raspando no chapéu, cabeça inteira no quadro.
- 27,75 e 30,6: trocado fc() por câmera 3/4 relativa ao rosto (o fc deixava 1 quadro só parede em 27,9 e 31,6).
- 34,05 (saída da porta, antes de costas): plano lateral de perfil. Espelhos 44,0 e 46,4: câmera na frente do rosto.
- Render com 3 iterações por quadro (câmera/pose convergem no quadro de corte).
- Cortes conferidos a 10 fps (±0,2 s em todos os 56 cortes): sem quadro vazio, olhos juntos e no lugar após cada corte; varredura automática sem quadro liso no rascunho.

## Resta / não verificado
- Pés nas agarras: o plano novo da escalada enquadra da cintura para cima; pés não aparecem (não ajustei o contato deles).
- 31,6–34: close nos discos ainda mostra mais nuca/perfil que rosto.
- Piscar: só vi nos quadros de corte e nos closes; não medi intervalo de 2,5–5 s em todo o vídeo.
- Sem som no rascunho; vídeo final NÃO exportado.
