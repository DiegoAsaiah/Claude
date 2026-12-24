# VOZES — Gemini TTS (1 pedido só, multi-speaker)
- Modelo gemini-3.8-flash-tts, languageCode pt-BR, Tito=Puck, Neide=Gacrux. Sem instrução de estilo.
- 1ª tentativa recusada (400): multi-speaker exige 5 partes, cada uma com speechMetadata.speaker. A 2ª (aprovada) funcionou.
- Bruto: voz/todas_gemini.wav (5,78 s, 24 kHz). Cortes pelo silencedetect (-40 dB, 0,3 s):
  cade 0–0,50 | perai 0,74–1,13 | bomdia 1,31–2,75 | achou 3,23–4,53 | esevoce 4,79–5,78
- Em cada corte: 10 ms iniciais zerados (clique) + fades, loudnorm -17 LUFS TP -2, 44,1 kHz.
- Transcrição (gemini-3.5-flash-lite): "Cadê eu? / Espera aí. / Bom dia, Tito. / Achou que era só você? / E se você". Nenhuma fala inventada; "Peraí" foi ouvido como "Espera aí" (fala curta e rápida, 0,39 s).
- Sotaque: o transcritor diz Brasil, mas precisa ser ouvido (no Botão Proibido a voz soou de Portugal). Falas curtas e rápidas: podem precisar de atempo para caber nos tempos do PLANO.
