# Claude — Animações (Recorte em Cena / Um Sucesso Digital)

Arquivos e testes de animação feitos com o Claude na nuvem.

## Pastas
- `animacoes/rua-noite-three/` — rua à noite com chuva em three.js (luz, sombra, poças)
  - `index.html` — cena com personagem 2D vetorial
  - `index-3d.html` — versão antiga com o stickman 3D
  - `personagem.js` — personagem 2D (estilos `stick` e `det`) e a atuação de 8 s
  - `captura.mjs` — gera os quadros (PNG) pelo Chromium
  - `pers.mjs` — exporta só o personagem, para conferir as poses
- `animacoes/rua-noite-blender/rua.py` — mesma rua no Blender (Cycles)
- `testes/` — testes de motor (three.js e Blender)
- `videos/` — vídeos gerados
- `previas/` — imagens de conferência

## Como gerar o vídeo (three.js)
```
cd animacoes/rua-noite-three
npm install
ESTILO=det node captura.mjs 1080 1920 8 30 ./quadros    # ou ESTILO=stick
ffmpeg -framerate 30 -i quadros/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 video.mp4
```
