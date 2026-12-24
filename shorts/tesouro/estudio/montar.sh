#!/bin/sh
# Monta estudio/ para publicar: cena (caminhos ./base), base 3D, sons de escolha e mixes.
cd "$(dirname "$0")" && B=../../../base
mkdir -p base/node_modules/three/build sfx
sed 's#"/base/#"./base/#g; s#'"'"'/base/#'"'"'./base/#g' ../cena.html > cena.html
cp $B/personagem-3d.js $B/pegada.js base/
cp $B/node_modules/three/build/three.module.js $B/node_modules/three/build/three.core.js base/node_modules/three/build/
cp ../som/opcoes/*.wav sfx/
for i in 1 2 3; do ffmpeg -loglevel error -y -i ../som/opcoes/musica_${i}_*.mp3 -t 30 -b:a 128k sfx/musica_$i.mp3; done
python3 mix.py 1 mix.mp3 && python3 mix.py 2 mix-musica2.mp3 && python3 mix.py 3 mix-musica3.mp3
