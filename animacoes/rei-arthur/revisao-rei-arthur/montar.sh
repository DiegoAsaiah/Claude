#!/bin/sh
# Estúdio vertical do Rei Arthur: copia cenas, áudio e dependências para dentro desta pasta (gitignored) antes de atualizar o artifact.
cd "$(dirname "$0")" && R=$(pwd) && cd ../../..
A=animacoes/rei-arthur
mkdir -p $R/$A/comum $R/$A/audio/vozes $R/base/node_modules/three/build $R/sfx
cp $A/cena01-parte1.html $A/cena02-parte2.html $A/cena03-parte3.html $A/cena04-parte4.html $R/$A/
cp $A/comum/mundo.js $A/comum/tempos.js $R/$A/comum/
cp $A/audio/stem_parte?.mp3 $A/audio/musica_parte?.mp3 $R/$A/audio/
cp $A/audio/vozes/*.mp3 $R/$A/audio/vozes/
cp base/personagem-3d.js $R/base/
cp base/node_modules/three/build/three.module.js base/node_modules/three/build/three.core.js $R/base/node_modules/three/build/
touch $R/diario-pendente.txt
# Anti-cache: cada montagem gera versão nova nos imports das cenas (senão o navegador mostra a cena antiga).
V=$(date +%s)
sed -i "s|'./comum/mundo.js'|'./comum/mundo.js?v=$V'|; s|'./comum/tempos.js'|'./comum/tempos.js?v=$V'|" $R/$A/cena0?-parte?.html
