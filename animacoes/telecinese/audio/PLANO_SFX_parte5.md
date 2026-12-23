# PLANO DE SOM · PARTE 5 · Capítulo 3 "O MUNDO DESCOBRE" (global 318.55 → ~473)

Base: `PLANO_PARTE5.md` (batidas), `audio/tempos-parte5.json` (vozes). Tempos globais **aproximados** (soma das batidas a partir de 318.55).
A faixa (stem) só é montada depois que a revisão aprovar a animação com os tempos finais.
Regras: nenhum efeito cobre fala (ducking -5 dB sob voz); nada que soe como chuva. Arquivos `revisao/sfx/<id>_opN.mp3` (-18 LUFS, pico -1). Brutos: `audio/sfx-parte5-bruto/`. Efeitos da biblioteca do ElevenLabs.

## Lógica do mundo
- **Quarto, madrugada (b1–9):** silêncio do quarto; o celular vibrando na madeira é o despertador. A multidão entra abafada pela janela em b8.
- **Quadro-negro (b9–12):** giz riscando; no último 1,5 s de b12 o motor grosso entra por cima (re-gancho).
- **Rua (b13–16):** motor cresce, carros param, multidão se abre (murmúrio baixa), porta, botas.
- **Laboratório (b17–24):** cama `amb-lab` (zumbido de luz + ar-condicionado) do começo ao fim; caixas sobem com o `campo-zumbido` aprovado por baixo; bip "✔" a cada acerto; em b21 a cama baixa (silêncio do 10/10).

## Sons com 3 opções
| id | momento | t global aprox. | estado |
|---|---|---|---|
| celular-madeira | Celular vibrando sem parar na cômoda (b2) | 321.0 | op1/op2/op3 prontos |
| multidao-rua | Multidão na rua com repórteres (b8) | 354.0 | op1/op2/op3 prontos |
| motor-carros | Motor dos carros pretos chegando (b12–14) | 383.0 | op1/op2/op3 prontos |
| amb-lab | Laboratório: zumbido de luz e ar-condicionado (loop) (b17) | 405.5 | op1/op2/op3 prontos |
| caixa-sobe | Caixa sobe e desce na mesa do laboratório (b19) | 422.0 | op1/op2/op3 prontos |

## Sons com 1 opção
| id | momento | t global aprox. |
|---|---|---|
| notificacoes | Notificações empilhando (b3) | 324.0 |
| carimbo-fake | Carimbo "É FAKE?" na montagem (b5) | 339.0 |
| chamada-caixa-postal | Toque de chamada 3x + caixa postal (b7) | 347.5 |
| cortina | Cortina abrindo e fechando (b8) | 353.0 |
| giz-risca_op1 (reuso, parte 4) | Giz riscando o quadro-negro (b9–12) | 360.0 |
| porta-abre | Porta da casa abrindo (b15) | 395.5 |
| botas-asfalto | Botas no asfalto, porta do carro (b14) — PENDENTE (créditos do ElevenLabs acabaram) | 389.5 |
| bip-certo | Bip do computador "✔" (b19–21) | 423.5 |
| celular-bolso (reuso, parte 4) | Vibração do celular no bolso (b22) | 434.5 |
| tablet-bloqueia | Clique de bloqueio da tela do tablet (b25) | 471.0 |

## Reuso (sem custo)
| som | onde |
|---|---|
| campo-zumbido (op1) | caixas subindo, b19–21, ~421–434 |
| engolir | Téo engole seco diante do Vargas, b15, ~396 |
| celular-bolso (parte 4) | alternativa para a vibração no bolso, b22 |

Notas: bip-certo e tablet-bloqueia foram sintetizados (ffmpeg, sem IA) porque os créditos do ElevenLabs acabaram. Carimbo, bip e tablet ficam pelo pico (-1 dB).
