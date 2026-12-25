# Mix provisória Tesouro. Uso: python3 mix.py [n_musica 1-3] [saida.mp3]
import sys, subprocess, numpy as np, os, json
os.chdir(os.path.dirname(os.path.abspath(__file__))); T='..'; SR=48000; D=80.0
def ld(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True)
    return np.frombuffer(r.stdout,np.float32).astype(np.float64)
db=lambda x:10**(x/20); N=int(D*SR)
def put(tr,x,t,g=0,loop_to=None,fade=.05):
    a=int(t*SR)
    if loop_to:
        n=int((loop_to-t)*SR); x=np.tile(x,n//len(x)+1)[:n]
    x=x*db(g); f=min(int(fade*SR),len(x)//2)
    x=x.copy(); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    b=min(N,a+len(x)); tr[a:b]+=x[:b-a]
m=int(sys.argv[1]) if len(sys.argv)>1 else 1; out=sys.argv[2] if len(sys.argv)>2 else 'mix.mp3'
FALAS=[.25,4.3,10.6,13.15,14.55,22.9,29.95,38.9,52.0,56.5,62.3,72.45]
voz=np.zeros(N)
for i,t in enumerate(FALAS):
    x=ld(f'{T}/voz/t{i:02d}.wav'); x[:480]*=np.linspace(0,1,480); put(voz,x,t,fade=.01)
fx=np.zeros(N); mus=np.zeros(N)
W=lambda n:ld(f'{T}/som/mundo/{n}'); O=lambda n:ld(f'{T}/som/opcoes/{n}')
mu=['musica_1_selva_120bpm.mp3','musica_2_misterio_108bpm.mp3','musica_3_corrida_132bpm.mp3'][m-1]
ev=[('selva_loop.mp3',3,-14,24),('cachoeira_loop.mp3',3,-20,17),
 ('cipo_rangendo.wav',3.3,-8),('cipo_rangendo.wav',5.4,-10),('pedra_solta.wav',9.3,-6),
 ('pulo_agarra.wav',14.35,-6),('splash.wav',15.95,-8),('cipo_rangendo.wav',17.3,-9),('tabua_quebrando.wav',18.35,-4),
 ('pulo_agarra.wav',19.2,-7),('cipo_rangendo.wav',21,-10),('pulo_agarra.wav',21.6,-7),
 ('disco_pedra_girando_clique.wav',26.25,-6),('dardos.wav',26.85,-5),('pulo_agarra.wav',27.47,-9),
 ('disco_pedra_girando_clique.wav',32.55,-6),('disco_pedra_girando_clique.wav',33.3,-6),('disco_pedra_girando_clique.wav',34.05,-6),
 ('porta_pedra_abrindo.wav',34.3,-5),('pedra_solta.wav',37.0,-8),('pendulo_passando.wav',37.05,-7),('pendulo_passando.wav',39.4,-7),
 ('passos_correndo.wav',38,-10),('pendulo_passando.wav',41.6,-7),('espelho_pedra_girando.wav',46,-6),('espelho_pedra_girando.wav',50,-6),
 ('luz_acendendo.wav',51,-6),('porta_pedra_abrindo.wav',52.6,-6),('moedas.wav',56.2,-6),('moedas.wav',60.1,-5),('tremor.wav',60.3,-4),
 ('pedra_solta.wav',64.0,-6),('bola_pedra_rolando.wav',64.5,-4),('passos_correndo.wav',64.8,-8),('passos_correndo.wav',66.8,-8),
 ('grade_fechando.wav',68.6,-8),('deslize.wav',69.55,-5),('grade_fechando.wav',70.25,-4),('splash.wav',72.61,-6)]
for e in ev: put(fx,W(e[0]),e[1],e[2],e[3] if len(e)>3 else None,fade=.3 if len(e)>3 else .01)
for t,g in [(0,-6),(74.1,-8)]: put(fx,O('despertador_1_campainha.wav'),t,g,fade=.005)
for t,g in [(12.3,-3),(60.4,-3),(64.45,-6)]: put(fx,O('desabamento_1_estrondo.wav'),t,g,fade=.01)
for t,g in [(55,-5),(74.4,-6)]: put(fx,O('brilho_1_harpa.wav'),t,g,fade=.01)
put(mus,ld(f'{T}/som/opcoes/{mu}'),3,-16,74,fade=.8)
# ducking -5 dB sob a fala
env=np.convolve((np.abs(voz)>1e-3).astype(float),np.ones(int(.15*SR)),'same')>0
k=int(.08*SR); g=np.convolve(env.astype(float),np.ones(k)/k,'same'); duck=db(-5*g)
# voz em -17 LUFS (medida pelo ffmpeg)
def lufs(x):
    p='/tmp/claude-0/s/594668530630/scratchpad/m.wav'; os.makedirs(os.path.dirname(p),exist_ok=True)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','1','-i','-',p],input=x.astype('<f8').tobytes(),check=True)
    r=subprocess.run(['ffmpeg','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    s=r[r.rfind('Summary'):]; return float(s.split('I:')[1].split('LUFS')[0])
voz*=db(-17-lufs(voz))
mix=voz+(fx+mus)*duck
mix*=db(-16-lufs(mix)+0.3)
# limitador circular (wrap 1 s) compensando 144 amostras de atraso -> loop sem estalo
w=SR; ext=np.concatenate([mix[-w:],mix,mix[:w]])
r=subprocess.run(['ffmpeg','-v','error','-f','f64le','-ar',str(SR),'-ac','1','-i','-','-af','alimiter=limit=0.708:attack=3:release=60:level=false','-f','f64le','-'],input=ext.astype('<f8').tobytes(),capture_output=True,check=True)
y=np.frombuffer(r.stdout,'<f8'); y=y[w+144:w+144+N]
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','192k',out],input=y.tobytes(),check=True)
print(out,'voz/mix ok')
