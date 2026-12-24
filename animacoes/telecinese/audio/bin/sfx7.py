import subprocess,numpy as np,os
# PARTE 7 (cap. 5, A PONTE): gera as 3 opções de ponte-racha, onibus-escorrega, moto-derrapa, bip-hospital
# + sons menores de 1 opção. Sem rede/ElevenLabs: biblioteca do repo (revisao/sfx, sons do gancho) + síntese numpy.
# Tudo que tem síntese no núcleo = PROVISÓRIO (ver PLANO_SFX_parte7.md).
# Alinhamento: o MOMENTO-CHAVE de cada opção cai em KEY segundos do arquivo (ver KEY abaixo).
R=48000; S='/home/user/claude/revisao/sfx/'; BR='/home/user/claude/animacoes/telecinese/audio/sfx-parte7-bruto/'
os.makedirs(BR,exist_ok=True); rng=np.random.default_rng(7)
KEY={'ponte-racha':0.30,'onibus-escorrega':0.30,'moto-derrapa':0.30,'bip-hospital':0.05}
def load(f):
  r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True); return np.frombuffer(r.stdout,np.float32).copy()
L=lambda k: load(S+k+'.mp3')
def save(x,nome,ln=-18,dest=(BR,S)):
  x=np.asarray(x,np.float32); x/=np.abs(x).max()+1e-9; x*=0.5
  w=BR+nome+'.wav'
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-',w],input=np.stack([x,x],1).tobytes())
  for d in dest:
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af',f'loudnorm=I={ln}:TP=-1:LRA=11,aresample={R}','-b:a','192k',d+nome+'.mp3'])
  os.remove(w)
n_=lambda d: int(R*d); t_=lambda d: np.arange(n_(d))/R
def band(x,lo=None,hi=None):
  X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R)
  if lo: X*=1/(1+(lo/np.maximum(f,1))**4)
  if hi: X*=1/(1+(f/hi)**4)
  return np.fft.irfft(X,len(x)).astype(np.float32)
def reso(x,fs,q=30):     # banco de ressonâncias (FFT)
  X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); H=np.zeros_like(f)
  for fc,a in fs: H+=a/(1+((f-fc)/(fc/q))**2)
  return np.fft.irfft(X*H,len(x)).astype(np.float32)
def env(n,a,d): e=np.exp(-np.arange(n)/(R*d)); k=int(R*a); e[:k]*=np.linspace(0,1,k) if k else 1; return e
def put(dst,x,t): s=int(R*t); e=min(len(dst),s+len(x)); dst[s:e]+=x[:e-s]
def speed(x,ratio): n=int(len(x)/ratio); return np.interp(np.arange(n)*ratio,np.arange(len(x)),x).astype(np.float32)
def pk(x): m=np.abs(x); w=n_(0.02); return int(np.argmax(np.convolve(m,np.ones(w)/w,'same')))
def align(x,key,dur):    # põe o pico de x em `key` s e corta em `dur` s
  out=np.zeros(n_(dur)); put(out,x[max(0,pk(x)-n_(key)):],max(0,key-pk(x)/R)); return out
def fade(x,i=0.005,o=0.3):
  x=x.copy(); a,b=n_(i),n_(o); x[:a]*=np.linspace(0,1,a); x[-b:]*=np.linspace(1,0,b); return x
def verb(x,d=1.2,mix=.35,lo=300,hi=5000):
  ir=band(rng.standard_normal(n_(d)),lo,hi)*np.exp(-np.arange(n_(d))/(R*d/6)); ir/=np.sqrt((ir**2).sum())
  n=len(x)+len(ir); y=np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n)[:len(x)]
  return (1-mix)*x+mix*y*np.abs(x).max()/(np.abs(y).max()+1e-9)
def crackle(d,dens0,dens1,seed,lo=1500):   # grãos de rachadura (densidade sobe/desce)
  g=np.random.default_rng(seed); x=np.zeros(n_(d)); t=0.0
  while t<d:
    u=t/d; dens=dens0+(dens1-dens0)*u; put(x,g.standard_normal(n_(0.004))*env(n_(0.004),0,0.0012)*(0.3+g.random()),t); t+=g.exponential(1/dens)
  return band(x,lo)
def stick(d,f0,f1,jit,seed):                # stick-slip (rangido), retorna trem de pulsos
  g=np.random.default_rng(seed); x=np.zeros(n_(d)); t=0.0
  while t<d-0.01:
    u=t/d; f=f0+(f1-f0)*u; x[min(len(x)-1,n_(t))]+=np.sin(np.pi*min(1,u*1.2+.05))**.6*(0.6+0.4*g.random()); t+=1/(f*(1+jit*(g.random()-.5)))
  return x
def mixs(*a):
  o=np.zeros(max(len(x) for x in a))
  for x in a: o[:len(x)]+=x
  return o
def boom(f=45,d=0.9): tt=t_(d*3); return np.sin(2*np.pi*f*tt*(1-0.25*tt/(d*3)))*env(len(tt),0.004,d)

if __name__=='__main__':
  # ================= PONTE-RACHA (b6: estalo em G 647.05 = arquivo 0.30; racha anda 2,2 s) =================
  k=KEY['ponte-racha']; D=3.4
  # op1 "Estalo grave e pesado": ponte_op2 (gancho, distante e pesada) a 0.55x, grave, + rachadura miúda por cima
  p2=band(speed(L('ponte_op2'),0.55),None,2500); o1=align(p2,k,D)*np.r_[np.ones(n_(2.6)),np.linspace(1,0,n_(0.8))]
  put(o1,crackle(2.3,30,90,1)*0.25,k+0.05); save(fade(o1),'ponte-racha_op1')
  # op2 "Concreto rachando (sintético)": boom grave + grãos de concreto andando 2,2 s + ressonância de estrutura
  o2=np.zeros(n_(D)); put(o2,mixs(boom(42,0.7)*1.0,0.6*band(rng.standard_normal(n_(1.2))*env(n_(1.2),0.002,0.12),None,400)),k)
  cr=crackle(2.3,25,160,2,900); cr=cr*np.r_[np.linspace(.4,1,n_(1.8)),np.linspace(1,.2,len(cr)-n_(1.8))]; put(o2,cr*0.55,k+0.05)
  put(o2,reso(stick(2.2,9,20,.7,3),[(160,1),(330,.6),(720,.3)],12)*0.5,k+0.2); save(fade(o2),'ponte-racha_op2')
  # op3 "Estrutura metálica rangendo": ponte_op3 (gancho, cabos) a 0.5x + rangido de aço sintético + boom
  p3=band(speed(L('ponte_op3'),0.5),60,6000); o3=align(p3,k,D)*np.r_[np.ones(n_(2.4)),np.linspace(1,0,n_(1.0))]*0.8
  put(o3,boom(50,0.5)*0.6,k); put(o3,reso(stick(2.6,14,30,.5,4),[(420,1),(880,.7),(1700,.4)],25)*0.6,k+0.1)
  save(fade(o3),'ponte-racha_op3')
  # ================= ONIBUS-ESCORREGA (b7+0.3: começa a escorregar G 653.15 = arquivo 0.30;
  #                   ponta quebra G 656.95 = arquivo 4.10, frente cai no vazio e balança até ~8 s) =================
  k=KEY['onibus-escorrega']; D=8.0; J=k+3.8
  oi=L('onibus-interior'); dz=L('carro-derrapagem'); gt=L('geladeira-treme_op2'); ca=L('carro-cai_op3')
  def balanco(x,t0,seed):  # rangidos do balanço depois do tranco
    for i,dt in enumerate((0.0,1.4,2.9)): put(x,reso(stick(0.9,12,8,.6,seed+i),[(260,1),(540,.7),(1100,.4)],15)*(0.5-0.12*i),t0+0.4+dt)
  # op1 "Lataria rangendo + tranco" (biblioteca): onibus-interior lento + geladeira-treme + carro-cai no tranco
  o1=np.zeros(n_(D)); s=speed(np.tile(oi,3),0.7)[:n_(3.9)]; put(o1,fade(s,0.3,0.3)*0.6,k)
  put(o1,fade(speed(gt,0.8)[:n_(3.6)],0.2,0.4)*0.5,k+0.1); put(o1,align(ca,0.0,3.0)*1.0,J); balanco(o1,J,10)
  save(fade(o1),'onibus-escorrega_op1')
  # op2 "Ferro raspando no asfalto (sintético)": raspagem (ruído granulado) que acelera + faíscas + tranco + balanço
  o2=np.zeros(n_(D)); sc=band(rng.standard_normal(n_(3.9)),400,3500)*(0.5+0.5*np.abs(np.sin(2*np.pi*np.cumsum(np.linspace(3,9,n_(3.9)))/R)))
  sc=sc*np.r_[np.linspace(.2,1,n_(3.4)),np.linspace(1,.5,n_(0.5))]; put(o2,sc*0.4+reso(stick(3.9,20,55,.5,11),[(700,1),(1500,.6),(3100,.4)],30)*0.5,k)
  put(o2,crackle(0.8,200,40,12,4000)*0.6,J); put(o2,mixs(boom(60,0.35)*1.0,0.5*band(rng.standard_normal(n_(.6))*env(n_(.6),0,.08),None,900)),J); balanco(o2,J,13)
  save(fade(o2),'onibus-escorrega_op2')
  # op3 "Pneus arrastando + estrutura" (biblioteca + síntese): carro-derrapagem lento/grave + rangido de aço + tranco
  o3=np.zeros(n_(D)); put(o3,fade(band(speed(dz,0.5),None,3000)[:n_(3.9)],0.4,0.3)*0.7,k)
  put(o3,reso(stick(3.9,8,16,.8,14),[(180,1),(370,.6)],10)*0.6,k); put(o3,align(L('carro-cai_op1'),0.0,3.5)*0.9,J); balanco(o3,J,15)
  save(fade(o3),'onibus-escorrega_op3')
  # ================= MOTO-DERRAPA (b16: acelera G 705.0, derrapa G 706.30 = arquivo 0.30, para G 707.7) =================
  k=KEY['moto-derrapa']; D=3.6; sk=1.4
  ch=L('amb-chuva')
  def spray(d,seed): x=band(np.random.default_rng(seed).standard_normal(n_(d)),1500,9000); return x*np.r_[np.linspace(0,1,n_(.15)),np.linspace(1,0,n_(d)-n_(.15))]**1.5
  def motor(d,f0,f1,seed):  # motor de moto (2 cilindros) sintético
    tt=t_(d); f=np.linspace(f0,f1,len(tt))+3*np.random.default_rng(seed).standard_normal(len(tt)).cumsum()/np.sqrt(len(tt)); ph=2*np.pi*np.cumsum(f)/R
    x=sum(np.sign(np.sin(h*ph))*a for h,a in ((1,1),(2,.5),(3,.25))); return band(x*(0.7+0.3*np.sin(ph/2)),None,1800)
  # op1 "Derrapagem no molhado" (biblioteca): carro-derrapagem mais aguda (1.25x) + spray de água + motor cai
  o1=np.zeros(n_(D)); put(o1,align(speed(L('carro-derrapagem'),1.25),0.15,2.0)*0.9,k-0.15)
  put(o1,spray(sk+.3,1)*0.5,k); put(o1,fade(motor(D,95,38,1),0.01,0.6)*0.25*np.r_[np.ones(n_(1.6)),np.linspace(1,.3,n_(D)-n_(1.6))],0); save(fade(o1),'moto-derrapa_op1')
  # op2 "Moto freando + spray (sintético)": motor reduzindo, pneu chiando (tom que cai), spray forte
  o2=np.zeros(n_(D)); tt=t_(sk); sq=np.sin(2*np.pi*np.cumsum(np.linspace(1150,700,len(tt)))/R)*(0.6+0.4*rng.random(len(tt)))*np.sin(np.pi*np.minimum(1,tt/sk))**.5
  put(o2,band(sq,500,4000)*0.35,k); put(o2,spray(sk+.4,2)*0.8,k-0.05); put(o2,fade(motor(D,110,30,2),0.01,0.5)*0.35*np.r_[np.ones(n_(.4)),np.linspace(1,.25,n_(D)-n_(.4))],0)
  save(fade(o2),'moto-derrapa_op2')
  # op3 "Derrapagem longa + motor" (biblioteca + síntese): carro-derrapagem a 0.85x, motor ronca forte antes, chuva espirrando
  o3=np.zeros(n_(D)); put(o3,align(speed(L('carro-derrapagem'),0.85),0.25,2.6)*0.8,k-0.25)
  put(o3,band(ch[:n_(1.8)],2000)*np.linspace(1,0,n_(1.8))*2.0,k); put(o3,fade(motor(D,130,35,3),0.01,0.5)*0.4*np.r_[np.ones(n_(.3)),np.linspace(1,.15,n_(D)-n_(.3))],0)
  save(fade(o3),'moto-derrapa_op3')
  # ================= BIP-HOSPITAL (b23+0.3: 1º bip G 736.47 = arquivo 0.05; vai até o fim 739.97) =================
  k=KEY['bip-hospital']; D=3.5
  bm=L('bip-monitor_op1')
  def pip(f,d=0.13): tt=t_(d); x=np.sin(2*np.pi*f*tt)+0.15*np.sin(2*np.pi*2*f*tt); return x*np.minimum(1,np.minimum(tt/.004,(d-tt)/.01))
  # op1 "Monitor da parte 6, longe" (biblioteca): bip-monitor_op1 a cada 0,9 s, com sala/eco (casa com o eco da Lara)
  o1=np.zeros(n_(D))
  for i in range(4): put(o1,bm,k+0.9*i)
  save(fade(verb(band(o1,300,4000),1.6,.45),0.001,0.4),'bip-hospital_op1')
  # op2 "Bipe clássico de UTI (sintético)": tom limpo 1 kHz a cada 1,0 s, seco
  o2=np.zeros(n_(D))
  for i in range(4): put(o2,pip(1000),k+1.0*i)
  save(fade(verb(o2,0.6,.15),0.001,0.3),'bip-hospital_op2')
  # op3 "Bipe acelerando, abafado (sintético)": começa lento e acelera (0,95 → 0,5 s), filtrado como ouvido de longe
  o3=np.zeros(n_(D)); t=k; dt=0.95
  while t<D-0.2: put(o3,pip(880,0.11),t); t+=dt; dt=max(0.5,dt*0.82)
  save(fade(verb(band(o3,None,1800),1.2,.35),0.001,0.3),'bip-hospital_op3')
  # ================= sons de 1 opção (só bruto; PROVISÓRIOS) =================
  B1=(BR,)
  # cabo de aço estalando (pico em 0.05)
  c=np.zeros(n_(1.4)); put(c,mixs(reso(rng.standard_normal(n_(.03))*env(n_(.03),0,.006),[(1900,1),(2900,.8),(4300,.6)],80)*3,band(rng.standard_normal(n_(.05)),2000)*env(n_(.05),0,.01)),0.05)
  tt=t_(1.3); put(c,np.sin(2*np.pi*np.cumsum(np.linspace(900,300,len(tt)))/R)*env(len(tt),0,.35)*0.4,0.06); put(c,boom(70,.2)*0.5,0.05)
  save(fade(c),'cabo-estala',dest=B1)
  # concreto cedendo (rangido grave longo, 3 s)
  g=reso(stick(3.2,6,14,.9,21),[(90,1),(190,.7),(400,.3)],8)+0.4*band(rng.standard_normal(n_(3.2)),None,250)*np.sin(np.pi*t_(3.2)/3.2)
  save(fade(g,0.3,0.6),'concreto-cede',dest=B1)
  # respingo grande (pico em 0.15)
  def resp(d,seed):
    gg=np.random.default_rng(seed); x=np.zeros(n_(d)); put(x,boom(55,.4)*0.8,0.15)
    w=gg.standard_normal(n_(d-.1))*env(n_(d-.1),0.01,d/5); put(x,band(w,150,6000)*1.0,0.14)
    for i in range(60): put(x,band(gg.standard_normal(n_(.03)),2500)*env(n_(.03),0,.008)*gg.random()*0.5,0.3+gg.random()*(d*.6))
    return x
  save(fade(resp(2.5,31)),'respingo',dest=B1)
  # motor de moto chegando (4 s, sobe)
  save(fade(band(sum(np.sign(np.sin(h*2*np.pi*np.cumsum(np.linspace(40,100,n_(4)))/R))*a for h,a in ((1,1),(2,.5))),None,1500),0.8,0.05),'moto-chega',dest=B1)
  # porta de ônibus forçada (metal + pancada) e campo apagando (zumbido que desce)
  p=np.zeros(n_(1.6))
  for i,tq in enumerate((0.05,0.55,1.0)): put(p,mixs(boom(90,.12)*0.7,reso(rng.standard_normal(n_(.08))*env(n_(.08),0,.02),[(500,1),(1150,.6),(2300,.4)],25)*2),tq)
  save(fade(p),'porta-forcada',dest=B1)
  print('ok')
