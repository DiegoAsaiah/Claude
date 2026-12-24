# PLANO DE SOM · PARTE 4 · Capítulo 2 "OS TESTES" (global 199.1 → ~315)

Base: `PLANO_PARTE4.md` (batidas), `audio/tempos-parte4.json` (vozes). Os tempos globais aqui são **aproximados**, pela soma das batidas do plano (início da batida 1 = 199.1).
Regra nova: a faixa (stem) **só é montada depois que a revisão aprovar a animação com os tempos finais**. Agora é só plano + opções.
Regras de sempre: nenhum efeito cobre fala (ducking -5 dB sob voz); nada que soe como chuva (dia seco, noite seca).
Arquivos: `revisao/sfx/<id>_opN.mp3` (-18 LUFS; sons de impacto muito curtos ficam pelo pico, -1 dB, porque não chegam a -18 LUFS sem esmagar). Brutos: `audio/sfx-parte4-bruto/`.
Todos os novos são da biblioteca de efeitos do ElevenLabs (sem voz clonada).

## Lógica do mundo
- **Terreno, fim de tarde (batidas 1–16):** cama `amb-terreno` (passarinhos de fim de tarde, vento no mato, cachorro longe) do começo ao fim do mundo C. O silêncio da lata de 20 m é só essa cama, sem nada por cima: o silêncio é a piada.
- **Poder:** usa o zumbido aprovado (`campo-zumbido`, a escolha das partes anteriores) em crescendo: fraco na lata 5 m, médio na 10 m, forte na 20 m, máximo e tremido no carro. Entre os testes ele some junto com o cabelo azul.
- **Carro:** conta a história em camadas: suspensão rangendo e carroceria subindo nas molas → folhas escorregando do capô → pneu murcho descolando do chão → alarme + pisca → passarinhos voam do fio → cachorro late de volta.
- **Queda:** estalo do poder desligando → TUMP grave → vidro e lata vibrando → calota rolando até parar → alarme morrendo num "bip" engasgado (derivado da opção de alarme escolhida, sem custo).
- **Noite (batidas 18–23):** cama `amb-noite` (grilos, TV abafada da casa da Neide, carro longe) + zumbido do poste (cauda de `poste-acende` em loop). A música cai na batida 22.

## Sons com 3 opções (o Asaiah escolhe na página)
| id | momento | t global aprox. | arquivos |
|---|---|---|---|
| amb-terreno | Terreno no fim da tarde: passarinhos, vento no mato, cachorro longe (loop) | 201.1 | amb-terreno_op1/op2/op3 |
| lata-voa | Lata de 5 m: plim, voa girando e cai no mato | 213.5 | lata-voa_op1/op2/op3 |
| carro-sobe | Carro sobe: suspensão rangendo, carroceria nas molas, pneu descolando | 259.1 | carro-sobe_op1/op2/op3 |
| carro-alarme | Alarme do carro dispara com o pisca | 262.0 | carro-alarme_op1/op2/op3 |
| carro-cai | Carro cai: TUMP grave, vidro tremendo, calota soltando | 271.0 | carro-cai_op1/op2/op3 |

## Sons com 1 opção (novos)
| id | momento | t global aprox. | arquivo |
|---|---|---|---|
| passos-terra | Caio correndo na terra (volta do muro) | 204.0 | passos-terra_op1 |
| lata-raspa | Lata de 10 m arrasta no caixote e tilinta | 218.0 | lata-raspa_op1 |
| pe-arrasta | Téo cambaleia, tênis arrastando na terra | 226.0 | pe-arrasta_op1 |
| lanterna-clique | Clique da lanterna do celular | 245.6 | lanterna-clique_op1 |
| folhas-capo | Folhas escorregando do capô | 260.0 | folhas-capo_op1 |
| passarinhos-voam | Passarinhos voam do fio quando o alarme dispara | 262.2 | passarinhos-voam_op1 |
| cachorro-late | Cachorro late de volta para o alarme | 262.8 | cachorro-late_op1 |
| poder-desliga | Estalo do poder desligando (olhar desce, carro cai) | 270.8 | poder-desliga_op1 |
| calota-rola | Calota rolando e girando no chão até parar | 272.5 | calota-rola_op1 |
| cortina-argolas | Argolas da cortina da Dona Neide | 275.6 | cortina-argolas_op1 |
| giz-risca | Giz riscando os rótulos 0,5 m · 1 t · 3 s | 282.0 | giz-risca_op1 |
| poste-acende | Poste acende (estalo + zumbido), vira noite | 287.5 | poste-acende_op1 |
| amb-noite | Calçada à noite: grilos, TV abafada, carro longe (loop) | 288.6 | amb-noite_op1 |
| saco-gelo | Saco de gelo estalando quando o Téo tira da testa | 293.5 | saco-gelo_op1 |
| aperto-mao | Palmas batendo no aperto de mão | 299.5 | aperto-mao_op1 |
| poste-estalo | Poste pisca uma vez (estalo elétrico) | 302.0 | poste-estalo_op1 |

## Reuso de sons já aprovados (sem custo, sem nova escolha)
| som | onde |
|---|---|
| dia1 (versão curta, a escolhida no DIA 1) | cartão "MESMO DIA · 17h40", 199.1 |
| ofegante_op1 | Caio chegando ofegante, ~205 |
| campo-zumbido (escolha anterior) | poder fraco/médio/forte/máximo: 212, 217, 222, 255–271 |
| engolir | Téo engole seco olhando a lata de 20 m, ~208 |
| caderno-lapis | Caio anota "5 m ✓ 10 m ~ 20 m ✗" (~230) e traços das barras (~237–241) |
| placa-regra_op2 | placa REGRA 3, ~232.5 |
| bip-rec | REC do celular do Caio filmando o rosto, ~256 |
| pisca-alerta | pisca do carro junto com o alarme, ~262 |
| celular-bolso | só se o gancho A for escolhido (celular vibra), ~306 |
| derivado do alarme escolhido | alarme morrendo num bip engasgado, ~273 |

## Lacunas conhecidas
- Gemido de esforço e o "soltar o ar" do Téo: são voz, não efeito. Ficam sem som por ora (ou entram como respiração na próxima rodada de voz, se o Asaiah quiser).
- Gancho da batida 22 ainda depende da escolha do Asaiah; só a opção A tem som (celular-bolso).
