"""Gera o storyboard da Fase 3 de LIMITE EP.01 expandindo os tokens fixos."""
import json, pathlib

T = {
"GSP": "Dark 2D anime, aggressive cel-shading, rough expressive ink lines, 90s-meets-modern Studio Trigger energy, subtle film grain, edge chromatic aberration, rainy oppressive atmosphere, wet blue-gray concrete, deep shadows, acid neon accents, dutch angle, forced perspective, dramatic wide-angle lens, vertical 9:16 composition",
"KAUA": "skinny 17-year-old Brazilian boy, tired defiant eyes, short twisted black hair wet with rain, faded oversized dark windbreaker, cheap second-hand cybernetic left hand with scratched chrome fingers and cracked palm display flickering blue, LED balance bracelet on right wrist",
"JUSSARA": "26-year-old Brazilian woman, strong tired face, braided hair under yellow helmet, waterproof skyscraper window-cleaner uniform, industrial climbing harness with motorized rope winch, LED bracelet blinking critical red",
"IARA": "58-year-old Black Brazilian woman, short gray afro, grease-stained mechanic overalls tied at waist, tank top, cybernetic jeweler loupe over one eye, heavy hydraulic car-jack prosthetic right arm hissing steam",
"NINA": "17-year-old girl, bleached buzzcut, neon-yellow face paint stripes, cropped bomber jacket, oversized headphones with hacking antennas, spray-can drone orbiting her shoulder",
"CUBOS": "chaotic stacked concrete housing blocks like a vertical favela, tangled illegal cyber power cables, narrow alleys, constant rain, worn Portuguese neon signs \"CONSERTO DE CROMO\" and \"ACEITA PIX NEURAL\"",
"TORRE": "Torre Aurea, monolithic 500-floor skyscraper piercing the clouds, flawless mirrored glass, luxury brutalist architecture, above the rain line, artificial golden sunlight",
"VIADUTO": "wet asphalt reflecting holographic billboards for health plans and banks, debt-collection drones with red eye lenses, rain streaks",
"BORRACHARIA": "back of a periphery tire repair shop, stacked old tires, car lift converted into surgery table, flickering fluorescent tubes, alcohol jars beside stolen military cyber parts, hand-painted sign \"BORRACHARIA DA IARA\"",
"BAILE": "underground funk party under a viaduct, towering speaker walls, laser-green strobes, crowd silhouettes in rain mist, bass shockwaves visible in the air",
}

# (dur, personagens, locação, ação, narração, câmera 2.5D, sfx)
S = [
(3,["JUSSARA"],"TORRE","extreme close-up of her wrist, LED bracelet flashing alarm-red text \"LIMITE EXCEDIDO\", tiny Banco Aurea logo on winch, rain droplets frozen","VO: \"Em Nova Guanabara, [/] tudo tem limite...\"","Push-in rápido 110%→130% + shake leve","Bipe agudo de pulseira"),
(3,["JUSSARA"],"TORRE","motorized winch locks with red light, she jolts and swings helplessly on floor 312, mirrored glass reflecting her panic, high-angle looking down into clouds","VO: \"...até a corda.\"","Pan vertical para baixo + pendular (rotação ±4°)","Corda rangendo + clunk metálico"),
(3,[],None,"pure black frame, glitching bold title \"LIMITE\" in electric-yellow with RGB split, rain streaks across","—","Zoom-out 120%→100% + glitch offset","Impacto grave + estática"),
(4,[],"CUBOS","wide vertical establishing shot, rain sheets, a red-eyed vulture drone perched on cable","VO: \"Sou o Kauã. [/] Nasci aqui embaixo.\"","Crane down lento com parallax de 3 camadas (fios / blocos / céu)","Chuva + rádio distante"),
(4,["KAUA"],"CUBOS","walking in narrow alley, shoving chrome cybernetic hand into windbreaker pocket, ashamed glance, low-angle dutch tilt 20°","VO: \"A mão? [/] Comprei numa feira. [/] Funciona... quase sempre.\"","Tracking lateral + parallax de poças","Passos molhados"),
(4,["KAUA"],"CUBOS","close-up of cybernetic hand trembling, cracked palm display glitching blue, sparks","—","Push-in macro + micro-shake","Estalo elétrico"),
(4,[],"TORRE","extreme low-angle tilt from rainy slums up to golden tower piercing clouds, light shafts","VO: \"Lá em cima, a Torre Áurea. [/] Lá não chove.\"","Tilt-up longo com transição de cor cinza→dourado","Trilha abre, coro sintético"),
(4,["JUSSARA"],"TORRE","wiping mirrored glass, seeing only her own tired reflection, straight symmetric camera, golden light","VO: \"Minha irmã limpa os vidros deles. [/] Me criou com isso.\"","Dolly-in lento, simétrico, sem dutch","Esguicho de rodo + vento"),
(4,["JUSSARA"],"TORRE","desperately pressing winch button, nothing responds, sweat and fear, dutch angle returning","JUSSARA (sus.): \"Vai, vai...\"","Shake progressivo","Cliques secos"),
(3,["JUSSARA"],"TORRE","holographic HUD in front of her face reading \"EQUIPAMENTO SUSPENSO ATE QUITACAO: R$ 31.870,00\" in alarm-red","Silêncio","Estático, HUD com flicker","Só vento"),
(4,["JUSSARA"],"TORRE","red-eyed debt-collection drone with Banco Aurea logo hovering, projecting rising fine counter \"+R$ 50/min\" onto her chest","IA: \"Juros de permanência aplicados.\"","Orbit 2.5D lento em volta do drone","Hélices + voz sintética"),
(4,["JUSSARA"],"TORRE","black storm clouds rolling behind the tower, lightning, tiny figure hanging, extreme wide shot","—","Zoom-out dramático 140%→100%","Trovão + drop da trilha"),
(4,["KAUA"],"CUBOS","video call projected from his cybernetic palm showing sister's face, he stares intensely","JUSSARA: \"Kauã, [/] não vem. [//] Eu dou um jeito.\"","Push-in no rosto","Ruído de chamada"),
(4,["KAUA"],"CUBOS","sprinting through rain, splashing puddles, motion lines, dynamic foreshortening","KAUÃ: \"Você sempre diz isso.\"","Tracking frontal rápido + speed lines","Passos + respiração"),
(4,["KAUA"],"VIADUTO","small silhouette under giant hologram billboard \"BANCO AUREA: SEU LIMITE E O CEU\"","VO: \"Trinta e um mil. [/] Eu tinha nove reais.\"","Crane up revelando outdoor","Zumbido de neon"),
(4,["KAUA"],"VIADUTO","close-up of wrist bracelet glowing toxic-green \"R$ 9,00\"","—","Push-in lento","Bipe triste"),
(4,["KAUA","IARA"],"BORRACHARIA","he bursts in knocking over tire stack, she turns from workbench, calendar on wall showing another person with identical chrome hand","SFX","Whip-pan entrada","Pneus caindo + forró no rádio"),
(4,["IARA"],"BORRACHARIA","raising hydraulic car-jack arm releasing steam, half smile, low-angle","IARA: \"Toda peça tem troca, menino. [/] Menos gente.\"","Contra-plongée + push-in","Pistão + vapor"),
(4,["KAUA"],"BORRACHARIA","extending chrome hand toward camera, forced perspective, determined eyes","KAUÃ: \"Faz ela abrir qualquer pulseira.\"","Dolly-in com mão em primeiro plano","Silêncio do rádio"),
(4,["IARA","KAUA"],"BORRACHARIA","cybernetic loupe macro on palm revealing micro-engraving \"LZ-00 // PROP. AUREA\"","IARA: \"Essa mão não é de feira. [//] Quem te vendeu mentiu.\"","Rack focus lupa→gravação","Zoom mecânico da lupa"),
(4,["KAUA","IARA"],"BORRACHARIA","he lies strapped on converted car lift, she looms above, fluorescent tubes flickering","IARA: \"Vai doer. [/] E vai ficar no caderno.\"","Plongée + rotação lenta","Lâmpada zumbindo"),
(4,["KAUA","IARA"],"BORRACHARIA","hydraulic arm clamps connectors into his wrist, green sparks explode, he screams","Grito abafado","Cortes rápidos 0,5s + shake forte","Pistão + faíscas"),
(3,["KAUA"],"BORRACHARIA","chrome fingers open by themselves, palm display booting golden code","VO: \"E aí... [//] ela acordou.\"","Push-in + flash branco","Boot eletrônico"),
(4,[],"CUBOS","POV: sound waves from radios and speakers visualized as electric-yellow data ribbons","VO: \"Ela não via dinheiro. [/] Ela OUVIA.\"","Parallax de ondas em 4 camadas","Áudio filtrado em frequências"),
(4,[],"BAILE","massive speaker walls, crowd jumping, bass shockwaves","—","Crane lateral + pulso de escala no beat","Grave de funk"),
(4,[],"BAILE","debt-collection drones with red eyes patrolling above crowd","VO: \"No Baile do Buraco, os drones fazem a ronda.\"","Tilt-up para os drones","Hélices sobre o grave"),
(4,["NINA"],"BAILE","standing atop speakers, spray drone orbiting, graffiti behind reading \"O CEU NAO TEM LIMITE, TEM DONO\"","—","Orbit 2.5D + contraluz laser","Spray + scratch"),
(4,["NINA"],"BAILE","drops bass, visible shockwave freezes a corporate drone midair, smirk","NINA: \"Bom dia, Áurea.\"","Zoom de impacto + slow-mo","Drop + travamento"),
(4,["KAUA"],"BAILE","his chrome hand vibrating, catching yellow data waves","VO: \"O grave abria o cofre deles.\"","Macro na mão + parallax das ondas","Vibração"),
(4,["KAUA"],"BAILE","climbing speaker wall and slapping palm onto frozen drone, electromagnetic burst","—","Tracking vertical + flash","Estalo eletromagnético"),
(4,["NINA"],"BAILE","furious glare toward camera, headphone antennas sparking","NINA: \"Ei! [/] Esse golpe é MEU.\"","Push-in rápido no rosto","Feedback de som"),
(4,["KAUA"],"BAILE","neural overload, palm blazing electric-yellow, nosebleed, gritted teeth","VO (rápido): \"Desculpa. [/] Tenho uma corda pra soltar.\"","Shake + aberração cromática forte","Data-rush crescendo"),
(4,["KAUA"],"BAILE","HUD over palm reading \"QUITACAO: JUSSARA M.\" in toxic-green","—","Estático + HUD animado","Confirmação digital"),
(4,["NINA"],"BAILE","drone falls sparking, she leaps and catches it","NINA: \"Você me deve um drone.\"","Tracking da queda","Metal caindo"),
(4,["JUSSARA"],"TORRE","winch unlocks with green light, she descends through storm clouds","Silêncio → bipe verde","Pan descendente suave","Bipe verde"),
(4,["JUSSARA"],"VIADUTO","feet touch the wet ground, crying and calling on bracelet","JUSSARA: \"Kauã, [/] o que você fez?\"","Push-in lento","Chuva leve"),
(4,["KAUA"],"VIADUTO","sitting exhausted in rain, bloody smile, bracelet showing \"R$ 0,00\" alarm-red","KAUÃ: \"Dei um jeito. [/] Pela primeira vez.\"","Crane up se afastando","Respiração"),
(4,["IARA"],"BORRACHARIA","writing in greasy notebook \"Kaua: R$ 31.870\", smiling","IARA: \"Cliente bom é cliente que volta.\"","Rack focus caderno→rosto","Caneta riscando"),
(5,["NINA"],"BAILE","examining broken drone, holographic signature \"LZ-00\" floating","NINA (sus.): \"Aquela mão... [//] é do Lote Zero.\"","Push-in lento + glitch","Estática"),
(5,[],"TORRE","golden office at the top, faceless silhouette watching map with blinking dot labeled \"UNIDADE ZERO\"","VOZ: \"Unidade Zero ativa. [/] Recolher.\"","Dolly-in simétrico","Silêncio limpo + bipe"),
(5,["KAUA"],"CUBOS","chrome hand rising by itself pointing at distant golden tower, vulture drone watching, rain","VO: \"Em Nova Guanabara tudo tem limite... [//] menos ela.\"","Crane up revelando a Torre","Trilha sobe"),
(3,[],None,"black card \"EP.01: LIMITE / CONTINUA\" glitching yellow","—","Glitch out","Corda rangendo (= cena 02)"),
]

rows, t = [], 0
for i,(d,chars,loc,acao,narr,cam,sfx) in enumerate(S,1):
    parts = [T["GSP"]] + [T[c] for c in chars] + ([T[loc]] if loc else []) + [acao]
    tc = lambda s: f"{s//60}:{s%60:02d}"
    rows.append(dict(cena=i, inicio=t, fim=t+d, tempo=f"{tc(t)}–{tc(t+d)}", tokens=["GSP"]+chars+([loc] if loc else []),
                     narracao=narr, prompt=", ".join(parts), camera=cam, sfx=sfx))
    t += d
assert t == 165, t
out = pathlib.Path(__file__).parent
(out/"storyboard.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2))
md = ["# LIMITE EP.01: Fase 3, Storyboard Técnico\n","| Cena | Tempo | Narração | Prompt Completo | Câmera 2.5D | SFX |","|---|---|---|---|---|---|"]
for r in rows:
    md.append(f"| {r['cena']:02d} | {r['tempo']} | {r['narracao'].replace('|','/')} | `{r['prompt']}` | {r['camera']} | {r['sfx']} |")
(out/"storyboard.md").write_text("\n".join(md)+"\n")
print("ok", len(rows), "cenas,", t, "s")
