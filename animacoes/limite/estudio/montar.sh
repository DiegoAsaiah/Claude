#!/bin/bash
# Monta o pré-vídeo do Estúdio: renderiza as 3 partes (540x960, 30 fps), queima legendas e põe o mix final.
# Uso (de qualquer lugar): bash animacoes/limite/estudio/montar.sh [partes...]   ex.: montar.sh 2
set -e
R=$(cd "$(dirname "$0")/../../.." && pwd); L=$R/animacoes/limite; Q=${QUADROS:-/tmp/limite-quadros}; FPS=30; P=${PROC:-4}
cd "$R"
declare -A TI=([1]=0 [2]=60 [3]=111) TF=([1]=60 [2]=111 [3]=165)
PARTES="${*:-1 2 3}"; [ "$1" = som ] && PARTES=""  # "som": só refaz legendas + áudio sobre as partes já renderizadas
for n in $PARTES; do
  dur=$(( ${TF[$n]} - ${TI[$n]} )); N=$(( dur*FPS )); rm -rf $Q/p$n; mkdir -p $Q/p$n
  for ((k=0;k<P;k++)); do a=$((N*k/P)); b=$((N*(k+1)/P))
    TELA=1 JPG=1 INI=$a FIM=$b EXTRA="&t0=${TI[$n]}" node base/captura.mjs animacoes/limite/parte$n.html 540 960 $dur $FPS $Q/p$n > $Q/p$n-$k.log 2>&1 &
  done; wait
  ffmpeg -loglevel error -y -framerate $FPS -i $Q/p$n/f%04d.jpg -c:v libx264 -crf 20 -pix_fmt yuv420p $Q/p$n.mp4
done
printf "file '%s'\n" $Q/p1.mp4 $Q/p2.mp4 $Q/p3.mp4 > $Q/lista.txt
python3 $L/estudio/legendas.py >/dev/null
ffmpeg -loglevel error -y -f concat -safe 0 -i $Q/lista.txt -i $L/som/mix_final.wav \
  -vf "scale=1080:1920:flags=lanczos,ass=$L/estudio/legendas.ass,scale=540:960" -c:v libx264 -crf 24 -preset veryfast -pix_fmt yuv420p \
  -c:a aac -b:a 160k -t 165 -shortest $L/estudio/previa.mp4
ffmpeg -loglevel error -y -i $L/som/mix_final.wav -c:a libmp3lame -b:a 160k $L/estudio/mix.mp3
ls -la $L/estudio/previa.mp4 $L/estudio/mix.mp3
