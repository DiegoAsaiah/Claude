# VOZES — Gemini TTS v2 (1 pedido só, multi-speaker)
- Modelo gemini-3.8-flash-tts, pt-BR, Tito=Achird, Neide=Sulafat (vozes mais quentes). Sem instrução de estilo. Pontuação para desacelerar: "Cadê… eu?!", "Peraí…", "Bom dia, Tito.", "Achou que era só você?", "E se você…".
- v1 (Puck/Gacrux, soou robotizada: falas curtíssimas + rubberband no "Peraí") guardada em voz/v1/.
- Bruto: voz/todas_gemini.wav (10,23 s, 24 kHz). Cortes (silencedetect -40 dB):
  cade 0–0,27 + 1,32–1,60 (pausa interna encurtada p/ 0,25 s) = 0,80 s | perai 2,65–3,16 = 0,51 s | bomdia 4,09–5,06 = 0,97 s | achou 6,27–7,23 = 0,96 s | esevoce 8,07–10,23 com pausas internas encurtadas p/ 0,12 s = 1,43 s
- Só se cortou silêncio entre palavras; nenhuma mudança de tempo/tom. 10 ms iniciais zerados + fades 20 ms, loudnorm -17 LUFS TP -2, 44,1 kHz.
- Transcrição (gemini-3.5-flash-lite): "Cadê? Eu? Espera aí. / Bom dia, Tito. / Achou que era só você? / E você é você?". "Peraí" de novo ouvido como "Espera aí"; "E se você" ouvido como "E você é você?" (fala espaçada) — conferir de ouvido.

## Emenda do loop: "…acordasse invisível?" (quadro 0)
- 1 pedido ao gemini-3.8-flash-tts, single speaker Achird, pt-BR, sem estilo, texto "acordasse invisível?". Bruto voz/acordasse_bruto.wav (1,72 s, sem silêncio nas pontas) → voz/acordasse.wav (inteiro, 10 ms zerados, fade-out 20 ms, -17 LUFS, sem mudar tempo/tom). No mix: lowpass 3 kHz, entra em 0,0.
- Transcrição da emenda (mix 36,0–37,5 + 0–2,0, gemini-3.5-flash-lite): "Você é você? O Coruja é invisível?" — o lowpass e a música atrapalham o transcritor; conferir de ouvido. (Um 1º pedido, feito antes de corrigir um estalo na emenda, deu "É, é você?".)
