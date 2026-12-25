#!/bin/sh
# junta os pedaços em animacoes/rei-arthur/cena01-parte1.html
cd "$(dirname "$0")" && { cat ../comum/head.html; echo '<script type="module">'; cat c01.js; echo '</script></body></html>'; } > ../cena01-parte1.html
