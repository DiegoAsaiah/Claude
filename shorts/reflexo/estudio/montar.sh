#!/bin/sh
# Copia a cena, o som (se já existir) e o que a cena usa para estudio/ antes de atualizar o Estúdio ao vivo.
cd "$(dirname "$0")" && R=. && B=../../../base
mkdir -p $R/base/node_modules/three/build $R/base/node_modules/three/examples/jsm/objects
sed 's#"/base/#"./base/#g; s#'"'"'/base/#'"'"'./base/#g' ../cena.html > $R/cena.html
cp $B/personagem-3d.js $B/pegada.js $B/limite-pecas.js $R/base/
cp $B/node_modules/three/build/three.module.js $B/node_modules/three/build/three.core.js $R/base/node_modules/three/build/
cp $B/node_modules/three/examples/jsm/objects/Reflector.js $R/base/node_modules/three/examples/jsm/objects/
if [ -f ../som/mix.wav ]; then ffmpeg -loglevel error -y -i ../som/mix.wav -c:a libmp3lame -b:a 160k $R/mix.mp3; else echo "sem ../som/mix.wav ainda: Estúdio fica sem som"; fi
