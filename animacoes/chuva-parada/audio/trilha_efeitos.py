# Monta os efeitos 'Cinema' no tempo do vídeo (106,5 s). Uso: python3 trilha_efeitos.py pasta_dos_efeitos saida.wav
import numpy as np,wave,sys
sr=44100;D,out=sys.argv[1:];N=int(106.5*sr);o=np.zeros(N)
def ler(n):
    w=wave.open(f'{D}/efeito-3-{n}.wav');return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32767
def put(x,t,v=1):
    i=int(t*sr);z=min(N,i+len(x))
    if i<N:o[i:z]+=x[:z-i]*v
E={k:ler(k) for k in('chuva','congela','gota','celular','coracao','carro')}
ch=E['chuva'];loop=lambda d:np.resize(ch,int(d*sr))
# chuva: 0–10.3 forte, some no congelamento; volta 80.35–fim
c1=loop(10.4);c1[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));put(c1,0,.5)
c2=loop(22.65);c2[:int(.08*sr)]*=np.linspace(0,1,int(.08*sr));c2[-int(1.5*sr):]*=np.linspace(1,0,int(1.5*sr));put(c2,80.35,.55)
put(E['congela'],8.85,.9)            # puxão termina no congelamento (10.3)
put(E['gota'],19.05,.8)              # dedo toca a gota
for i in range(4):put(E['celular'],22.6+i*1.35,.55)   # celular tocando
for k in range(int((75.6-63.8)/.78)):put(E['coracao'],63.8+k*.78,.75)  # coração
put(E['carro'],79.5,1.)              # carro passa (impacto 80.35)
put(E['gota'],101.5,.7)              # gota final
o=o/np.abs(o).max()*.8;s=np.stack([o,o],1)
w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((s*32767).astype('<i2').tobytes());w.close()
