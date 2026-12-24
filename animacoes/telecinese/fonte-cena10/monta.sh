#!/bin/sh
# junta os pedaços em animacoes/telecinese/cena10-parte9.html
cd "$(dirname "$0")" && cat c10_a_head.html c10_b_mundo.js c10_c_atores.js c10_d_tempo.js c10_e_anim.js c10_f_cam.js > ../cena10-parte9.html
