"""Gera legendas ASS estilo Shorts (até 4 palavras, palavra falada em amarelo) a partir dos tempos reais da narração."""
import json, re, pathlib
A = pathlib.Path(__file__).resolve().parent.parent
sb = {str(c["cena"]): c for c in json.loads((A/"storyboard.json").read_text())}
tempos = json.loads((A/"narracao_tempos.json").read_text())
def ts(s): h=int(s//3600); m=int(s%3600//60); return f"{h}:{m:02d}:{s%60:05.2f}"
out = ["[Script Info]","PlayResX: 1080","PlayResY: 1920","","[V4+ Styles]",
 "Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, Outline, Shadow, Alignment, MarginV",
 "Style: L, DejaVu Sans, 78, &H00FFFFFF, &H00000000, &H80000000, -1, 7, 2, 2, 470","","[Events]",
 "Format: Layer, Start, End, Style, Text"]
# cor da palavra falada por quem fala (BGR do ASS): Kauã/narração amarelo, Jussara laranja, Iara verde, Nina rosa, IA vermelho
COR = {"JUSSARA":"&H2A8CFF&","IARA":"&H7FE07A&","NINA":"&HC77BFF&","IA":"&H4040FF&","VOZ":"&H4040FF&"}
def grupos(pal, maxc=20):
    """até 4 palavras e no máx. ~20 letras por linha (antes estourava a largura do quadro em 157 s)"""
    g=[]; cur=[]
    for i,p in enumerate(pal):
        if cur and (len(cur)==4 or sum(len(pal[j])+1 for j in cur)+len(p)>maxc): g.append(cur); cur=[]
        cur.append(i)
    return g+[cur] if cur else g
for k,(a,b) in tempos.items():
    quem = sb[k]["narracao"].split(":")[0].split("(")[0].strip().upper()
    cor = COR.get(quem, "&H00E6FF&")
    falas = re.findall(r'"([^"]+)"', sb[k]["narracao"])
    txt = " ".join(falas).replace("[//]"," ").replace("[/]"," ")
    pal = [p for p in txt.split() if p]
    peso = [len(p)+2 for p in pal]; tot=sum(peso); t=a; marcas=[]
    for p,w in zip(pal,peso): d=(b-a)*w/tot; marcas.append((t,t+d)); t+=d
    for grupo in grupos(pal):
        for j in grupo:
            linha = " ".join(("{\\c"+cor+"}"+pal[g].upper()+"{\\c&HFFFFFF&}") if g==j else pal[g].upper() for g in grupo)
            fim = marcas[j][1] if j!=grupo[-1] else marcas[j][1]+0.15
            out.append(f"Dialogue: 0,{ts(marcas[j][0])},{ts(fim)},L,{linha}")
(A/"estudio/legendas.ass").write_text("\n".join(out)+"\n")
print(len(out))
