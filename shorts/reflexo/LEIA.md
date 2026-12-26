# Reflexo — estado

Short de 30 s: o reflexo de Tito se atrasa 1 s, depois se adianta 1 s, acena sozinho e dá "Bom dia!". Loop: o último quadro é igual ao quadro 0.

- `cena.html`: cena 3D (Reflector de verdade, Tito + reflexo espelhado), título, legendas e card de comentário. A tabela `FALAS` fica no topo; quem cuida do som ajusta os tempos ali.
- `estudio/`: Estúdio ao vivo. Rode `sh estudio/montar.sh` antes de publicar o Estúdio; sem `../som/mix.wav` ele monta sem som.
- `PLANO.md`: roteiro em 10 beats.

## Detectores
- checa-velocidade: sobram só "some de repente" (malhas que somem na troca de plano: parede do espelho escondida no contraplano) e 2 trancos da mão esquerda em 5,6 s e 8,1 s (troca de modo de mão; ainda falta suavizar).
- checa-colisao: ver o último relatório no commit/handback.

## Pendente
- Áudio final (agente de som) e acerto das FALAS com a voz.
- Revisão do Asaiah no Estúdio. O vídeo final não foi exportado (só com a frase exata).
