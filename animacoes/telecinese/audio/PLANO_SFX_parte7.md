# PLANO DE SOM · PARTE 7 · Capítulo 5 "A PONTE" (global 624.19 → 739.97, 115.78 s)

Base: `PLANO_PARTE7.md` (tabela de sons), `audio/tempos-parte7.json`, eventos de `fonte-cena08` (c08_d_tempo.js, c08_e_anim.js, c08_f_cam.js).
Faixa: `bin/stem7.py` → `AUDIO_sfx_parte7.mp3/.wav` (escolhas no dict `ESC` no topo; rebuild com troca: `python3 bin/stem7.py ponte-racha=op3 bip-hospital=op2`).
Opções e sons menores: `bin/sfx7.py` → `revisao/sfx/<id>_opN.mp3` (brutos em `audio/sfx-parte7-bruto/`).
Sem créditos ElevenLabs e sem rede: reaproveitado o que já existe (sons escolhidos do gancho: ponte op2/op3, campo-impacto op3, campo-zumbido op1, chuva, vento, rio, ônibus, derrapagem, multidão…). **Onde a síntese numpy é o núcleo = PROVISÓRIO.**

## Sons com 3 opções (Asaiah escolhe) — por enquanto op1 está na faixa
Cada arquivo começa um pouco antes do momento-chave (KEY em sfx7.py): o "t global" é onde o momento-chave cai.
| id | momento | t global (chave) | início do arquivo | op1 | op2 | op3 |
|---|---|---|---|---|---|---|
| ponte-racha | b6: estalo grave + rachadura andando 2,2 s no asfalto | 647.05 | 646.75 | Estalo grave e pesado (ponte op2 do gancho, lenta) | Concreto rachando — PROVISÓRIO (sintético) | Estrutura metálica rangendo (ponte op3 do gancho + rangido sintético) |
| onibus-escorrega | b7→b8: ônibus escorrega na inclinação; tranco quando a ponta quebra (656.95) e balança | 653.15 (tranco 656.95) | 652.85 | Lataria rangendo + tranco (ônibus/geladeira/carro-cai da biblioteca) | Ferro raspando no asfalto — PROVISÓRIO (sintético) | Pneus arrastando + estrutura (derrapagem lenta + rangido sintético) |
| moto-derrapa | b16: Caio derrapa na chuva e para (707.7) | 706.30 | 706.00 | Derrapagem no molhado (derrapagem do gancho + spray; motor sintético) | Moto freando + spray — PROVISÓRIO (sintético) | Derrapagem longa + motor (derrapagem lenta + chuva; motor sintético) |
| bip-hospital | b23: preto, sob o eco da Lara "Téo… Téo…" | 736.47 (1º bip) | 736.42 | Monitor da parte 6, longe (bip-monitor + eco) | Bipe clássico de UTI — PROVISÓRIO (sintético) | Bipe acelerando, abafado — PROVISÓRIO (sintético) |

## Sons com 1 opção (na faixa)
| t global | som | origem |
|---|---|---|
| 624.2 → ~736 | chuva + vento + rio (abafa na câmera lenta b9; some no desmaio b21→b23) | amb-chuva/vento/rio (gancho) |
| 624.7 → 649.9 | comboio andando (motores + caminhões), freia no estalo, marcha lenta até b13 | motor-carros op1, caminhoes |
| 626.7 → 631 | moto do Caio bem baixo atrás do comboio (decisão 2c) | moto-chega — PROVISÓRIO |
| 633.8 → 646.4 | ônibus diesel passando ao lado; interior do ônibus nos planos da Lara (b4) | onibus-interior |
| 648.15, 649.05 | 2 cabos de aço estalando | cabo-estala — PROVISÓRIO |
| 647.5 | freio do carro no molhado | carro-derrapagem filtrada |
| 652.85 | concreto cedendo/inclinando + 5 cabos arrebentando | concreto-cede, cabo-estala — PROVISÓRIO |
| 655.7 → 662 | gritos abafados no ônibus | multidao-rua op2 filtrada |
| 658.85 | respingo da ponta do trecho no rio | respingo — PROVISÓRIO |
| 661.85 → 668.47 | câmera lenta: tudo abafado + coração | coracao |
| 673.6 / 674.8 | porta do carro abre (+x) + chuva forte de fora | porta-abre, amb-chuva |
| 676.7 → 683.6 | passos correndo na água + ofegante | passos-tenis, ofegante op1 |
| 684.5 | borda cede | concreto-cede |
| 685.39 | campo pega o ônibus | campo-impacto op3 (escolha do gancho) |
| 685.4 → 727.9 | zumbido do campo seguindo o esforço: forte ao pegar, assenta, sobe 39→40→41, treme no 41 | campo-zumbido op1 (escolha do gancho) |
| 695.89, 699.19, 702.19 | bip do termômetro em cada número; pisca baixo a cada 0,8 s no 41 | bip-monitor op1 (parte 6) |
| 704.5 → 706 | moto chegando | moto-chega — PROVISÓRIO |
| 710.9 | porta de trás forçada | porta-forcada — PROVISÓRIO |
| 711.4 → 722.7 | pessoas saindo, passos (resgate dos 38) | multidao-rua op2, passos-equipamento |
| 721.5 | Lara pula na ponte | passos-tenis |
| 727.94 | campo apaga | poder-desliga op1 |
| 729.69 | ônibus vazio cai no rio (respingo grande) | respingo — PROVISÓRIO |
| 730.24 | joelhos na poça | passos-terra op1 + respingo |
| 731 → 736.2 | coração; tudo some até o preto | coracao |

## Mixagem
Ducking pelas vozes reais (AUDIO_<id>.mp3, tempos-parte7.json) −5 dB + limitador L+R em −12,5 dB em toda a janela de cada fala (pausas internas incluídas; parte 6 só nos trechos com voz).
Resultado (op1 em tudo): **pior pico L+R sob fala −12,5 dB; pico total −4,6 dB em 685.42 (campo pegando o ônibus); média −27,3 dB.**
Música não está nesta faixa (tensão b6, só coração b9, forte b13–b19, some b20 — ver PLANO_PARTE7.md).
