# Revisão detalhada — LIMITE EP.01 (animação, som, design)

## 1. SOM — corrigido (feito pelo revisor)
**Causa do bug "narração sobre a voz da personagem":** `gerar_vozes.py` apagava a fala antiga do Kauã usando `narracao_tempos.json`, mas no fim gravava ali os tempos da voz NOVA (mais curtos). Na 2ª montagem (`--so-montar`) apagava só o trecho curto e sobrava o fim da fala antiga do Kauã por baixo/depois da personagem.
Sobras medidas (Kauã original ainda presente): 11 (38,88–39,17), 18 (67,80–68,21), 20 (75,22–75,63), 21 (79,16–79,25), 28 (104,29–104,71), 31 (116,78–117,21), 34 (128,41–128,87), 36 (137,56–137,81), 38 (145,38–145,99), 39 (149,43–150,25); e em 13/18/20/21/31/36/38/39/40 a voz antiga seguia tocando junto com a nova nos buracos de energia.
**Correção:** novo `narracao_tempos_kaua.json` (tempos originais, nunca sobrescritos); o apagamento usa ele, cobre até +0,6 s de cauda sem tocar a próxima fala, e a voz nova é limitada a 0,12 s antes da próxima fala. Conferido por energia (janelas de 50 ms): 0 sobreposição; nenhuma sobra entre o fim da voz nova e a fala seguinte; volume das vozes novas (RMS 0,09–0,21) ≈ narração (0,16). Mix -16,2 LUFS. (Transcrição Gemini indisponível: 503.)
**Legendas:** cor da palavra falada por personagem (Kauã amarelo, Jussara laranja, Iara verde, Nina rosa, IA vermelho) e quebra por ≤20 letras (antes estourava a largura em 157–159 s).

## 2/3. ANIMAÇÃO e DESIGN — para o animador (não editado)
### Parte 1 (0–60)
- ALTA 37–39 s: legenda (MarginV 470) cobre a etiqueta "+R$ 50/min". Correção: subir a etiqueta para y≈55% do quadro (acima do peito da Jussara) na cena 11.
- ALTA 44–48 s: fala da Jussara só no holograma pequeno cortado na borda direita ("JUSSAR"). Correção: holograma inteiro dentro do quadro (x ≤ 85%) e boca dela animando 44,15–47,5.
- MÉDIA 19–22 s: close extremo corta metade do rosto do Kauã (olho fora do quadro em 19–20). Correção: recuar a câmera ~20% na cena 6.
- MÉDIA 40–43 s: Jussara fica minúscula (pullback) e some na chuva; manter ≥15% da altura no fim do zoom.
- MÉDIA 13–18 s: braço/mão parado em T sem animação entre falas; dar balanço leve.
- BAIXA 0–2 s: plano de abertura muito colado no pulso; letreiro "LIMITE EXCEDIDO" ilegível em 540p — aumentar 1,5x.
- BAIXA cor de pele do Kauã varia por iluminação (verde-oliva 44–51 s): reduzir tinta da luz ambiente sobre a pele.
### Parte 2 (60–111)
- ALTA 103–105 s: "Bom dia, Áurea" (Nina) cai sobre plano do drone, Nina fora do quadro. Correção: cortar para a Nina (boca mexendo) em 103,15–104,3.
- ALTA 64–79 s: conferir boca da Iara só nas falas (64,15–67,8 / 72,15–75,2 / 76,15–79,2) e boca do Kauã em 68,2–70,4.
- MÉDIA 73–74 s: close da mão sem contexto e etiqueta "LZ-00" sobre a legenda; mover etiqueta ao topo.
- MÉDIA 93–94 s: planos quase vazios (só fumaça/drone pequeno). Dar sujeito ou encurtar.
- MÉDIA 86–88 s: rosto do Kauã muda de cor (laranja chapado) — luz de baile muito forte.
- BAIXA 61–63 s: personagem pequeno no canto em plano largo escuro.
### Parte 3 (111–165)
- ALTA 115–117 s: fala da Nina ("Ei! Esse golpe é MEU") — ok enquadrada; mas em 127–128,4 ("Você me deve um drone") a Nina está cortada na borda inferior direita. Centralizá-la.
- ALTA 135–138 s: 136 s é close extremo do olho da Jussara durante a fala dela (boca fora do quadro). Trocar por plano médio.
- MÉDIA 131–132 s: olho da Jussara sai do contorno da cabeça (rig de olho fora do rosto).
- MÉDIA 155–157 s: silhueta preta enorme cobre metade inferior do escritório; reduzir 40%.
- MÉDIA 147–150 s: letreiro "LZ-00" sobrepõe a legenda; subir.
- BAIXA 163–165 s: transição do card "CONTINUA" para o loop tem glitch alaranjado de 1 quadro; ok se intencional, alinhar com o quadro 0.
- BAIXA 141–142 s: "R$ 0,00 PULSEIRA ZERADA" pequeno em 540p; aumentar 1,3x.

Contagem: Parte 1 = 7 (2 ALTA, 3 MÉDIA, 2 BAIXA); Parte 2 = 6 (2/3/1); Parte 3 = 7 (2/3/2).
