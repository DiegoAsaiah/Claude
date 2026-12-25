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

---
# Revisão em movimento · 25/12
Render a 12–15 fps com folhas de 16 quadros seguidos em cada nota, mais câmera de depuração aberta quando o plano não mostrava a nota. eventos.json não mudou: nenhum som mudou de tempo.

| Nota | Veredito | O que vi / fiz |
|---|---|---|
| cobertor 0 e 79,88 | aprovado | O domo estava invertido e no plano aberto não cobria nada. Desvirei o domo e agora ele cobre as pernas. A dobra fica no peito e as mãos apoiam nela. |
| braço 3,75 | aprovado | O braço cruzava o peito e o cipó cortava a aba do chapéu. Agora as duas mãos seguram o cipó, sem atravessar. |
| braço 10,46 | aprovado (parcial) | A mão teleportava quando a subida voltava, porque o relógio não parava durante a pedra. Agora a subida pausa. Os pés ficam soltos, sem apoio visível. |
| pés 12,14 | aprovado | Agachado com os pés na plataforma (vista lateral). |
| braços 16,41 | aprovado (parcial) | O peito atravessava a borda e os braços se cruzavam. Agora as mãos ficam em cima da borda e o rosto aparece (câmera de cima). O corte em 17,0 ainda chega antes de ele terminar de subir. |
| dura 19,53 | aprovado | Os saltos da ponte agora têm braços para trás no impulso e abertos no ar, e o tronco inclina. A câmera de 21,4 acompanha (antes ele saía do quadro). |
| deslize 24,45 | aprovado | Sem patinar na vista lateral. Antes os braços ficavam parados; agora balançam. |
| dardos 27,44 | aprovado | Antes o plano mostrava quase só o chapéu. Agora ele vira para a câmera: rosto visível, mãos na nuca, dardos passando acima. |
| lógica do puzzle 31,32 | aprovado | A ordem dos discos (sol/lua/peixe) bate com o painel e cada disco acende no seu som. |
| sincronia discos 34,31 | aprovado (parcial) | Os sons 32,55, 33,3 e 34,05 batem com os giros. Não há reação de rosto em 34,1 (está de costas). |
| entrada 35,56 | aprovado | Caminhada com braços e pés plantados. |
| pulo 41,19 | aprovado | Placas e pêndulos, com equilíbrio. |
| deslize 44,62 | aprovado | Anda até o espelho sem patinar. |
| pegada espelho 45,96 | aprovado | As duas mãos ficam na borda do espelho 1. |
| luz 51,95 | aprovado (corrigido) | O símbolo aceso mal aparecia. Agora o sol fica pintado na laje e acende grande e brilhante; o close mostra o feixe batendo nele, e o sol apaga e desce junto com a laje. O close do "Ahá!" agora não tem o feixe na cara. |
| atravessou 54,83 | aprovado (corrigido) | Antes ele passava por dentro do espelho 2. Agora contorna por fora, e o feixe 2 some depois que a laje abre. |
| cicatriz 57,18 | aprovado | Não há marca no rosto no close "TESOURO!" (16 quadros). |
| mão/ouro 59,67 | aprovado | A mão pega a moeda dentro do baú, leva ao rosto e morde. Contato visível. |
| bola 63,95 | aprovado | Primeiro ele olha (para cima), depois a bola cai, depois ele reage e corre. Nada aparece do nada (o buraco no teto já estava antes). |
| corrida parada 66,14 | aprovado | A corrida avança, sem ficar parado no lugar. |
| braços corrida 68,11 | aprovado | Antes as mãos ficavam na barriga. Agora os braços vão dobrados e alternados, longe do corpo. |
| portão 69,68 | aprovado | O deslize leva cerca de 0,8 s (69,15 a 70,0). Ele passa por baixo em ~69,75 e a grade fecha atrás em 70,25. |
| água 73,17 | aprovado | Splash, ondas e cabeça boiando; a chamada SIM/NÃO some antes do corte. |
| levantar 76,27 | aprovado | Sentado na cama, olhando o mapa, sorri; as pernas ficam sob o cobertor. |
| loop 79,88 | aprovado | Olhos fechados, mesmo enquadramento do quadro 0. |

Piscar: só vi piscadas fora de esforço (77,1 na cama; 63,9 antes da bola). Olhos juntos depois dos cortes nas folhas vistas.
Pendente: pés na escalada sem agarra; subida da borda incompleta no corte de 17,0; sem reação de rosto em 34,1.
Rascunho novo: rascunho/rascunho.mp4 (540x960, 10 fps, sem som) + folha-1..4. Vídeo final NÃO exportado.
