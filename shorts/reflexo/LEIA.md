# Reflexo — estado

Short de 30 s: o reflexo de Tito se atrasa 1 s, depois se adianta 1 s, acena sozinho e dá "Bom dia!". Loop: o último quadro é igual ao quadro 0.

- `cena.html`: cena 3D (Reflector de verdade, Tito + reflexo espelhado), título, legendas e card de comentário. A tabela `FALAS` no topo = tabela `VOZ` de `som/fonte/mix.py` (inícios) + `voz/falas.json` (durações). Mudou um tempo? Mude nos dois e rode `python3 shorts/reflexo/som/fonte/mix.py`.
- `som/mix.wav`: mix final (-16 LUFS, pico -2 dBFS), já sincronizado com as FALAS.
- `estudio/`: Estúdio ao vivo. Rode `sh shorts/reflexo/estudio/montar.sh` depois de mexer na cena ou no som.
- `PLANO.md`: roteiro em 10 beats.

## Detectores (última rodada)
- checa-colisao (30 fps, cena inteira, ~30 s): 0 achados. O gancho declara os 2 Titos, a mão direita segurando a escova (contato) e ignora a escova do reflexo (ocupa o mesmo lugar da do Tito, só aparece no espelho). O cabelo 'fios' é marcado `semColisao` (nascia depois do gancho e virava "cenário": era isso que deixava o detector lento demais).
- checa-velocidade: só "some de repente" de peças paradas do cenário (bancada, pia, copo, tapete) saindo pela borda do quadro com a câmera andando devagar nos planos; nada liga/desliga. Os trancos da mão esq. (5,6 s e 8,1 s) foram resolvidos trocando o modo da mão só com a mão no alto (6,2–7,6 s).
- O reflexo fica invisível fora do espelho, então os detectores só medem o Tito real; o reflexo usa a mesma tabela com t deslocado.

## Pendente
- Revisão do Asaiah no Estúdio. O vídeo final não foi exportado (só com a frase exata).


- Estúdio ao vivo: https://claude.ai/artifact/Pa1tfRNmGNacxDnLTgMUHv (artifact b6c524d4-2b7c-496c-994e-981a39d716b1, db de notas). Aguardando revisão do Asaiah.
