#!/bin/sh
# junta os pedaços em animacoes/rei-arthur/cena04-parte4.html (c04_mundo.js traz os imports e os cenários próprios da parte 4)
cd "$(dirname "$0")" && { cat ../comum/head.html; echo '<script type="module">'; cat c04_mundo.js c04.js; echo '</script></body></html>'; } > ../cena04-parte4.html
