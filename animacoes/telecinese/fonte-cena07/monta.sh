#!/bin/sh
# junta os pedaços em animacoes/telecinese/cena07-parte6.html
cd "$(dirname "$0")" && cat c07_a_head.html c07_b_mundo.js c07_c_atores.js c07_d_tempo.js c07_e_anim.js c07_f_cam.js > ../cena07-parte6.html
