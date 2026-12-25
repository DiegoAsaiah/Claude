#!/bin/sh
# Copia as cenas e o que elas usam para dentro de revisao/ antes de atualizar a página de revisão.
cd "$(dirname "$0")/.." && R=revisao
mkdir -p $R/animacoes/telecinese/audio $R/base/modelos/onibus $R/base/node_modules/three/build $R/base/node_modules/three/examples/jsm/loaders $R/base/node_modules/three/examples/jsm/environments
cp animacoes/telecinese/cena01-gancho.html animacoes/telecinese/cena02-parte1.html animacoes/telecinese/cena03-parte2.html animacoes/telecinese/cena04-parte3.html animacoes/telecinese/cena05-parte4.html animacoes/telecinese/cena06-parte5.html animacoes/telecinese/cena07-parte6.html animacoes/telecinese/cena08-parte7.html animacoes/telecinese/cena09-parte8.html animacoes/telecinese/cena10-parte9.html $R/animacoes/telecinese/
cp animacoes/telecinese/audio/*.mp3 $R/animacoes/telecinese/audio/
cp base/personagem-3d.js base/pegada.js $R/base/
cp base/modelos/onibus/bus.obj base/modelos/onibus/bus_texture3.png base/modelos/onibus/readme.txt $R/base/modelos/onibus/
cp base/node_modules/three/build/three.module.js base/node_modules/three/build/three.core.js $R/base/node_modules/three/build/
cp base/node_modules/three/examples/jsm/loaders/OBJLoader.js $R/base/node_modules/three/examples/jsm/loaders/
cp base/node_modules/three/examples/jsm/environments/RoomEnvironment.js $R/base/node_modules/three/examples/jsm/environments/
mkdir -p $R/base/node_modules/three/examples/jsm/geometries && cp base/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js $R/base/node_modules/three/examples/jsm/geometries/
mkdir -p $R/base/node_modules/three/examples/jsm/utils && cp base/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js $R/base/node_modules/three/examples/jsm/utils/
