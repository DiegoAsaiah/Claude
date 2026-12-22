# Rua à noite com chuva

Teste de luz, sombra e ambiente em three.js, com personagem 2D (stickman e detalhado).

- `index.html` — cena (rua molhada, postes, neon, chuva) + personagem 2D
- `atuacao.js` — 8 s: olha a chuva → gota na mão → arrepio → põe o capuz → mãos no bolso → suspiro → olha para a câmera
- `index-3d.html` — versão antiga com stickman 3D
- `blender/rua.py` — mesma rua no Blender (Cycles)
- `videos/`, `previas/`

Gerar: `ESTILO=det node base/captura.mjs animacoes/rua-noite-chuva/index.html 1080 1920 8 30 ./quadros`
