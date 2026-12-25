#!/bin/bash
# Exporta o vídeo FINAL de LIMITE ep.01: 1080x1920, 60 fps, CRF 16, AAC 320k, legendas queimadas.
# Só rodar depois do "pode exportar". Uso: bash animacoes/limite/estudio/exportar.sh
set -e
R=$(cd "$(dirname "$0")/../../.." && pwd); L=$R/animacoes/limite; Q=${QUADROS:-/tmp/limite-final}; FPS=60; P=${PROC:-6}
cd "$R"
declare -A TI=([1]=0 [2]=60 [3]=111) TF=([1]=60 [2]=111 [3]=165)
for n in 1 2 3; do
  dur=$(( ${TF[$n]} - ${TI[$n]} )); N=$(( dur*FPS )); mkdir -p $Q/p$n
  for ((k=0;k<P;k++)); do a=$((N*k/P)); b=$((N*(k+1)/P))
    TELA=1 JPG=1 INI=$a FIM=$b EXTRA="&t0=${TI[$n]}" node base/captura.mjs animacoes/limite/parte$n.html 1080 1920 $dur $FPS $Q/p$n > $Q/p$n-$k.log 2>&1 &
  done; wait
  ffmpeg -loglevel error -y -framerate $FPS -i $Q/p$n/f%04d.jpg -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p $Q/p$n.mp4
  echo "parte $n ok"
done
printf "file '%s'\n" $Q/p1.mp4 $Q/p2.mp4 $Q/p3.mp4 > $Q/lista.txt
python3 $L/estudio/legendas.py >/dev/null
mkdir -p $L/final
ffmpeg -loglevel error -y -f concat -safe 0 -i $Q/lista.txt -i $L/som/mix_final.wav \
  -vf "ass=$L/estudio/legendas.ass" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -r 60 \
  -c:a aac -b:a 320k -t 165 -shortest -movflags +faststart $L/final/limite_ep01.mp4
ls -la $L/final/limite_ep01.mp4
