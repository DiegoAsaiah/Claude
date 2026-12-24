#!/bin/sh
# junta os pedaços em animacoes/telecinese/cena08-parte7.html
cd "$(dirname "$0")" && cat c08_a_head.html c08_b_mundo.js c08_c_atores.js c08_d_tempo.js c08_e_anim.js c08_f_cam.js > ../cena08-parte7.html
