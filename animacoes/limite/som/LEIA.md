# Som — EP.01 LIMITE

Tudo sintetizado por código (sem ElevenLabs: sem créditos, ver APRENDIZADOS). Trilha original (synthwave escuro 96 BPM, Lá m–Fá–Sol–Mi; drop em 40 s; tamborzão de surdo 130 BPM no baile 91–131; respiro em 33–36 e 131–135; escritório 152–157 em silêncio limpo + bipes; sobe em 157–162,8).

- `mix_final.wav`: voz + trilha + efeitos, 48 kHz estéreo, 165 s. -16,1 LUFS, pico real -2,3 dB. Voz a -17 LUFS; trilha/efeitos baixam 5 dB sob a fala (tempos de `../narracao_tempos.json`).
- `mix_sem_voz.wav`: trilha + efeitos sem ducking (-19,5 LUFS, pico -2,3 dB).
- Limitador sem atraso (ganho alinhado) + fade de 10 ms nas pontas: loop sem estalo. A corda rangendo em 3,0 s e 162,8 s é o mesmo som.

## Regerar
    pip install pyloudnorm   # numpy/scipy já existem
    python3 animacoes/limite/som/sintese.py

## Eventos (t em s → som)
- 0-6,6, 21-44, 131-135, 162,8-165	vento da Torre
- 1.0	bipe vermelho pulseira
- 3.0	corda rangendo
- 3.4	clique do guincho (trava)
- 3.5	bipe vermelho guincho
- 6.6	glitch do título
- 17.3	faísca da mão
- 19.0	faísca da mão
- 29.2	clique do botão do guincho
- 29.8	clique do botão do guincho
- 30.4	clique do botão do guincho
- 31.0	clique do botão do guincho
- 31.6	clique do botão do guincho
- 32.2	clique do botão do guincho
- 33.0	bipe de alerta (holograma R$ 31.870)
- 33.4	hélices do drone (crescendo)
- 36.3	bipe de cobrança
- 40.0	trovão
- 48.2	passo em poça
- 48.7	passo em poça
- 49.2	passo em poça
- 49.7	passo em poça
- 50.2	passo em poça
- 50.7	passo em poça
- 51.2	passo em poça
- 57.0	bipe pulseira R$ 9,00
- 60	forró no rádio (até 84,5)
- 60.1	pneus caindo
- 65.0	pistão + vapor do braço hidráulico
- 78.0	bipe pulseira R$ 0,00
- 80.3	pistão
- 80.6	faíscas/estalos elétricos
- 81.25	faíscas/estalos elétricos
- 81.9	faíscas/estalos elétricos
- 82.55	faíscas/estalos elétricos
- 83.2	faíscas/estalos elétricos
- 84.15	mão acorda (data-rush)
- 95.5	hélices de drone de ronda
- 96.5	hélices de drone de ronda
- 97.5	hélices de drone de ronda
- 98.5	hélices de drone de ronda
- 103.15	grave dispara / drone congela
- 107.2	mão vibra captando
- 113.0	estouro eletromagnético
- 113.0	faíscas
- 119.0	sobrecarga / data-rush
- 123.5	bipe verde quitação
- 127.0	drone caindo faiscando
- 131.2	clique do guincho (destrava)
- 131.3	bipe verde
- 135.5	bipe chamada pulseira
- 139.3	bipe R$ 0,00 vermelho
- 143	forró no rádio (até 147)
- 149.0	glitch LZ-00
- 152.3	bipe do mapa (escritório)
- 154.0	bipe do mapa
- 155.0	toque na tela / bipe
- 157.5	mão se ergue (servo + faísca)
- 162.8	corda rangendo (mesmo som, loop)
- 91-131	multidão do baile
- 52-60, 135-143	trânsito do viaduto
- 9-21, 44-60, 87-91, 135-143, 157-162,8	chuva (rua); fraca dentro da borracharia/baile
- beco/borracharia	zumbido de neon/lâmpada
