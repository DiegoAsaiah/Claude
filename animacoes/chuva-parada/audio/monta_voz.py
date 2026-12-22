# Encaixa cada frase da narração no tempo do vídeo. Uso: monta_voz.py narrador.mp3 futuro.mp3 [outros.mp3 ...] cortes.json saida.wav
# cortes.json: [[arquivo, inicio, fim, entra_em, limite], ...] em segundos; arquivo 1 = voz do futuro (com efeito)
import json,subprocess,sys
*A,c,o=sys.argv[1:];L=json.load(open(c));fl=[];nm=[]
for i,(a,s,e,t,lim) in enumerate(L):
    s=max(0,s-.05);e=e+.12;r=max(1,min(1.25,(e-s)/(lim-t)))
    if (e-s)/r>lim-t+.05:print('passa do tempo:',i,round((e-s)/r-(lim-t),2))
    # voz do futuro: mais grave e com som de ligação
    fx=',asetrate=44100*0.9,aresample=44100,atempo=1.1111,highpass=f=280,lowpass=f=3300,volume=1.35,aecho=0.8:0.5:55:0.18' if a==1 else ''
    fl.append(f'[{a}:a]aresample=44100,aformat=channel_layouts=mono,atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={e-s-.06}:d=0.06,atempo={r}{fx},adelay={int(t*1000)}[s{i}]');nm.append(f'[s{i}]')
fl.append(''.join(nm)+f'amix=inputs={len(L)}:normalize=0:duration=longest,loudnorm=I=-16:TP=-2:LRA=9,aresample=44100,apad,atrim=0:106.5[o]')
subprocess.run(['ffmpeg','-y','-loglevel','error']+sum([['-i',x] for x in A],[])+['-filter_complex',';'.join(fl),'-map','[o]','-ac','2',o],check=True)
