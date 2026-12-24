cd "$(dirname "$0")"
for f in *.txt; do k=${f%.txt}; [ -s raw_$k.mp3 ] || [ -s ../../AUDIO_$k.mp3 ] && continue
 for M in gemini-3.8-flash-tts gemini-3.1-flash-tts-preview gemini-3.8-flash-lite-tts gemini-2.5-flash-preview-tts; do
  MODELO=$M python3 /home/user/claude/base/voz-gemini.py $f raw_$k.mp3 $(cat $k.voz) 2>&1 | tail -1 && [ -s raw_$k.mp3 ] || [ -s ../../AUDIO_$k.mp3 ] && { echo "$k $M" >> modelos.txt; break; }
 done; done; echo FIM
