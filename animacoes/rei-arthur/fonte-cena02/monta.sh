#!/bin/sh
# junta os pedaços em animacoes/rei-arthur/cena02-parte2.html (cenários antes: as consts MESA/QUEBRA são usadas no corpo; os imports sobem sozinhos)
cd "$(dirname "$0")" && { cat ../comum/head.html; echo '<script type="module">'; cat c02_cenarios.js c02.js; echo '</script></body></html>'; } > ../cena02-parte2.html
