# Claude — Animações (Recorte em Cena / Um Sucesso Digital)

## Como está organizado
- **`main`** = só o que serve para **qualquer animação** (ferramentas, personagem, testes).
- **Cada animação específica** fica num **ramo só dela**: `animacao/<nome>`.
  O ramo tem tudo do `main` + a pasta `animacoes/<nome>/` (cena, atuação, vídeos, prévias).

## Base reutilizável (`base/`)
- `personagem-2d.js` — personagem 2D vetorial (estilos `stick` e `det`), com contorno, sombra de desenho, capuz, mãos e rosto animáveis.
  Uso: `criaPersonagem(estilo, atuacao)`; a `atuacao(t, tk)` de cada animação diz a pose a cada instante.
- `captura.mjs` — gera os quadros PNG de qualquer página (three.js/Canvas) no Chromium.
- `pers.mjs` — exporta só o personagem em poses, para conferir.
- `blank.html`, `package.json` (three.js).
- **Regras e aprendizados: comece por `base/LEIA-PRIMEIRO.md` (obrigatório).**

## Testes (`testes/`)
- `teste-three.mjs` — confere se o three.js roda (WebGL).
- `teste-blender.py` — compara os motores do Blender (Cycles, Workbench, Eevee).

## Como gerar um vídeo
```
cd base && npm install && cd ..
ESTILO=det node base/captura.mjs animacoes/<nome>/index.html 1080 1920 8 30 ./quadros
ffmpeg -framerate 30 -i quadros/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 video.mp4
```

## Animações (ramos)
- `animacao/rua-noite-chuva` — rua à noite com chuva (three.js + personagem 2D).
