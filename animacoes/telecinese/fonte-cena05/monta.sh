#!/bin/sh
# junta os pedaços em animacoes/telecinese/cena05-parte4.html
cd "$(dirname "$0")" && cat c05_a_head.html c05_b_mundo.js c05_c_atores.js c05_d_tempo.js c05_e_anim.js c05_f_cam.js > ../cena05-parte4.html
