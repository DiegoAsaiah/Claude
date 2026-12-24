#!/bin/sh
# junta os pedaços em animacoes/telecinese/cena09-parte8.html
cd "$(dirname "$0")" && cat c09_a_head.html c09_b_mundo.js c09_c_atores.js c09_d_tempo.js c09_e_anim.js c09_f_cam.js > ../cena09-parte8.html
