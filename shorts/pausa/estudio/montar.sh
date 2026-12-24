#!/bin/sh
# Copia a cena, o som e o que a cena usa para estudio/ antes de atualizar o Estúdio ao vivo.
cd "$(dirname "$0")" && R=. && B=../../../base
mkdir -p $R/base/node_modules/three/build
sed 's#"/base/#"./base/#g; s#'"'"'/base/#'"'"'./base/#g' ../cena.html > $R/cena.html
cp $B/personagem-3d.js $B/pegada.js $R/base/
cp $B/node_modules/three/build/three.module.js $B/node_modules/three/build/three.core.js $R/base/node_modules/three/build/
ffmpeg -loglevel error -y -i ../som/mix.wav -c:a libmp3lame -b:a 160k $R/mix.mp3
