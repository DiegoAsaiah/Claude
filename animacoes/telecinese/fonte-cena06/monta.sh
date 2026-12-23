#!/bin/sh
# junta os pedaços em animacoes/telecinese/cena06-parte5.html
cd "$(dirname "$0")" && cat c06_a_head.html c06_b_mundo.js c06_c_atores.js c06_d_tempo.js c06_e_anim.js c06_f_cam.js > ../cena06-parte5.html
