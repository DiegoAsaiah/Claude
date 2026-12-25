#!/bin/sh
# junta os pedaços em animacoes/rei-arthur/cena03-parte3.html
cd "$(dirname "$0")" && { cat ../comum/head.html; echo '<script type="module">'; cat c03.js; echo '</script></body></html>'; } > ../cena03-parte3.html
