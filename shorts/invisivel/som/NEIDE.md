# Disfarce de voz — Dona Neide (senhora)
Demonstração aplicada no cru do dono `shorts/botao/voz/cru/aperta.wav` (1,02 s). Só para ouvir o timbre; as falas reais ("Bom dia, Tito." · "Achou que era só você?") o dono grava. Sem clonagem, sem voz gerada.
Dica de gravação: falar mais devagar e com sorriso, final de frase descendo ("Bom dia, Tito~").

| Op | Arquivo | Ideia | Medido |
|---|---|---|---|
| A | neide-disfarce/neide_A.mp3 | senhora calma: tom +2 st, formante preservado, menos grave | 1,04 s · -17,2 LUFS |
| B | neide-disfarce/neide_B.mp3 | vovó de desenho: tom +3 st com formante deslocado (voz "menor"), 8% mais lenta, nasal 1,8 kHz | 1,15 s · -17,2 LUFS |
| C | neide-disfarce/neide_C.mp3 | senhora com voz trêmula: +2,4 st, 5% mais lenta, tremolo 6 Hz (idade), sala pequena | 1,12 s · -17,2 LUFS |
| D | neide-disfarce/neide_D.mp3 | (revisão) senhora mais GRAVE que o Tito: pitch 1,10 formante deslocado, 12% mais lenta, tremor 5,5 Hz | 1,20 s · -17,2 LUFS |

Comandos (da raiz do repo; trocar IN/OUT):
```
A: ffmpeg -i IN.wav -af "highpass=f=120,rubberband=pitch=1.12:formant=preserved,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=2500:t=q:w=1.5:g=3,loudnorm=I=-17:TP=-2" -ar 44100 -b:a 192k OUT.mp3
B: ffmpeg -i IN.wav -af "highpass=f=150,rubberband=pitch=1.19:formant=shifted,rubberband=tempo=0.92,equalizer=f=1800:t=q:w=1:g=4,lowpass=f=7000,vibrato=f=6:d=0.12,loudnorm=I=-17:TP=-2" -ar 44100 -b:a 192k OUT.mp3
C: ffmpeg -i IN.wav -af "highpass=f=130,rubberband=pitch=1.15:formant=preserved,rubberband=tempo=0.95,tremolo=f=6:d=0.12,equalizer=f=3200:t=q:w=1:g=2,aecho=0.8:0.5:18:0.15,loudnorm=I=-17:TP=-2" -ar 44100 -b:a 192k OUT.mp3
```
Notas: A com `vibrato` quebrou o encoder MP3 (assert do LAME) — tirado. Na montagem final cortar 10 ms iniciais + fade 10 ms (regra das vozes). O Tito segue com o disfarce C do Botão (pitch 1,26) — a Neide precisa soar diferente dele: B é a mais distante; A e C ficam mais perto do tom do Tito.
