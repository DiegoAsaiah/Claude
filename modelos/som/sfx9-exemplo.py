import numpy as np,os,sys
# PARTE 9 (final, cena10): 3 opções de lapis-gira, cartao-entra (preto "E SE FOSSE VOCÊ?"), amb-osaka (quarto de Osaka = fundo da tela final)
# + sons menores de 1 opção. Sem rede/ElevenLabs: biblioteca do repo (revisao/sfx) + síntese numpy (helpers de sfx7.py). Síntese no núcleo = PROVISÓRIO.
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import sfx7 as s7
from sfx7 import R,S,L,n_,t_,band,reso,env,put,speed,fade,verb,mixs,boom
BR='/home/user/claude/animacoes/telecinese/audio/sfx-parte9-bruto/'; os.makedirs(BR,exist_ok=True); s7.BR=BR
rng=np.random.default_rng(9)
def save(x,nome,ln=-18,dest=(BR,S)): s7.save(x,nome,ln,dest)
# momento-chave (s dentro do arquivo): lápis começa a volta inteira / cartão aparece (pop) / início do ambiente
KEY={'lapis-gira':0.0,'cartao-entra':0.5,'amb-osaka':0.0}
GIRA=1.6   # no arquivo lapis-gira: toque de parada em 1.6 s
def clique(seed,f=(2400,4100,6300),a=1.0,d=.008):   # faceta do lápis hexagonal batendo na madeira
  g=np.random.default_rng(seed); return reso(g.standard_normal(n_(d))*env(n_(d),0,.0015),[(fc,1/(i+1)) for i,fc in enumerate(f)],30)*a
def toque_madeira(seed,a=1.0):
  return mixs(clique(seed,(900,1900,3300),a,.02),boom(220,.04)*.3*a)
def pop(seed):   # pop leve de texto
  tt=t_(.09); f=900*(1-.5*tt/.09); x=np.sin(2*np.pi*np.cumsum(f)/R)*env(len(tt),.002,.025); return x
if __name__=='__main__':
  D=2.2; gira=np.r_[np.linspace(.4,1,n_(.5)),np.ones(n_(.7)),np.linspace(1,.2,n_(.4))]   # 1.6 s de giro
  # ===== LAPIS-GIRA (G 834.31 = página 8,0: volta inteira; para com toque em 835.91) =====
  # op1 "Lápis rolando na madeira (biblioteca caderno-lapis)": arrasto do lápis repetido no ritmo do giro + toque
  cl=band(L('caderno-lapis'),300,None); cl=np.tile(cl,3)[:len(gira)]
  o1=np.zeros(n_(D)); put(o1,cl*gira*(.6+.4*np.abs(np.sin(2*np.pi*3*t_(len(gira)/R)))),0); put(o1,toque_madeira(1),GIRA); save(fade(o1,.01,.3),'lapis-gira_op1')
  # op2 "Objeto rolando mais leve (biblioteca calota-rola, acelerada e aguda)"
  cr=band(speed(L('calota-rola_op1'),2.4),1200,None); cr=np.r_[cr,np.zeros(max(0,len(gira)-len(cr)))][:len(gira)]
  o2=np.zeros(n_(D)); put(o2,cr*gira,0); put(o2,toque_madeira(2,.8),GIRA); save(fade(o2,.01,.3),'lapis-gira_op2')
  # op3 "Tec-tec das 6 faces do lápis acelerando e freando" — PROVISÓRIO (sintético)
  o3=np.zeros(n_(D)); t=0.0; vel=lambda t: 4+14*np.sin(np.pi*min(t,GIRA)/GIRA)   # faces/s
  i=0
  while t<GIRA-.05: put(o3,clique(10+i,a=.5+.5*rng.random()),t); t+=1/vel(t); i+=1
  put(o3,band(rng.standard_normal(n_(GIRA)),2000,6000)*gira*.04,0); put(o3,toque_madeira(3),GIRA); save(fade(o3,.005,.3),'lapis-gira_op3')
  # ===== CARTAO-ENTRA (G 844.41 = página 18,1: "E SE FOSSE VOCÊ?" aparece no preto; pico em 0.5 s do arquivo) =====
  k=KEY['cartao-entra']
  # op1 "Batida grave curta (biblioteca pulso-grave)"
  pg=L('pulso-grave_op1'); o1=np.zeros(n_(3.0)); put(o1,pg,k-0.02); put(o1,verb(np.r_[pg,np.zeros(n_(1.5))],1.8,.4,60,800)*.5,k-.02); save(fade(o1,.001,.8),'cartao-entra_op1')
  # op2 "Whoosh grave + impacto abafado (biblioteca memoria-whoosh + campo-impacto op3)"
  wh=band(L('memoria-whoosh'),None,1500); wi=wh[:n_(0.5)]; im=band(L('campo-impacto_op3'),None,900)
  o2=np.zeros(n_(3.0)); put(o2,wi*np.linspace(0,1,len(wi)),0); put(o2,im,k); save(fade(o2,.01,.8),'cartao-entra_op2')
  # op3 "Tom grave baixinho sob o preto (17,6–27,5) + toque leve" — PROVISÓRIO (sintético); arquivo 10 s
  tt=t_(10.0); dr=(np.sin(2*np.pi*55*tt)+.5*np.sin(2*np.pi*82.5*tt)+.25*np.sin(2*np.pi*110*tt))*(1+.15*np.sin(2*np.pi*.3*tt))
  dr*=np.minimum(1,np.minimum(tt/.5,(10-tt)/1.5)); o3=dr*.35; put(o3,band(pg,None,600)*1.0,k-.02); save(fade(o3,.01,.5),'cartao-entra_op3')
  # ===== AMB-OSAKA (quarto de Osaka: vídeo da menina e tela final de 20 s; loop de 20 s) =====
  D=20.0
  def rasga(x): return x*np.r_[np.linspace(0,1,n_(1.5)),np.ones(n_(D)-n_(3)),np.linspace(1,0,n_(1.5))]
  # op1 "Vento leve na cortina" (amb-vento abafado + cortina op1 baixinha)
  av=band(np.tile(L('amb-vento'),3)[:n_(D)],None,2000); o1=av*.6
  for t0 in (3.0,12.0): put(o1,band(L('cortina_op1'),None,4000)*.25,t0)
  save(rasga(o1),'amb-osaka_op1',ln=-30)
  # op2 "Cidade longe + trem passando longe" (amb-cidade/amb-lab op3 abafados; trem = sintético por baixo)
  cd=band(np.tile(L('amb-cidade'),3)[:n_(D)],None,1200); ac=band(L('amb-lab_op3')[:n_(D)],None,2500)
  tr=band(rng.standard_normal(n_(9)),80,700)*np.sin(np.pi*t_(9)/9)**2*(1+.4*np.sign(np.sin(2*np.pi*2.6*t_(9))))
  o2=cd*.35+ac*.35; put(o2,tr*.12,6.0); save(rasga(o2),'amb-osaka_op2',ln=-30)
  # op3 "Cigarras de verão lá fora" — PROVISÓRIO (cigarras sintéticas)
  tt=t_(D); cig=band(rng.standard_normal(n_(D)),3800,6500)*(.6+.4*np.sin(2*np.pi*38*tt))*(.6+.4*np.sin(2*np.pi*.11*tt))
  o3=cig*.25+ac*.4; save(rasga(o3),'amb-osaka_op3',ln=-30)
  # ===== sons de 1 opção (só bruto; PROVISÓRIOS salvo nota) =====
  B1=(BR,)
  # vídeo carrega: clique de play + "toque" suave de início
  vc=np.zeros(n_(.7)); put(vc,clique(40,(1200,2600),1,.02),.0); put(vc,np.sin(2*np.pi*660*t_(.25))*env(n_(.25),.01,.08)*.3,.35); save(fade(vc,.001,.1),'video-carrega',dest=B1)
  # lápis treme (tec-tec curto, 0,6 s)
  lt=np.zeros(n_(.7)); t=0
  while t<.6: put(lt,clique(50+int(t*100),a=.4+.6*rng.random()),t); t+=.03+.03*rng.random()
  save(fade(lt,.001,.1),'lapis-treme',dest=B1)
  # colher tilintando na tigela (biblioteca colher-cai-tigela, ataque cortado e tremido)
  cc=L('colher-cai-tigela'); tl=np.zeros(n_(1.0))
  for i,tq in enumerate((0,.12,.21,.33,.42,.55,.7)): put(tl,cc[n_(.0):n_(.12)]*(1-.1*i),tq)
  save(fade(tl,.001,.2),'colher-treme',dest=B1)
  # zumbido leve (biblioteca campo-zumbido op1, grave e curto)
  zb=band(L('campo-zumbido_op1'),None,400)[:n_(.8)]; save(fade(zb,.1,.3),'zumbido-leve',dest=B1)
  # celular pousado na mesa de madeira
  save(fade(np.r_[toque_madeira(60),np.zeros(n_(.2))],.001,.1),'celular-mesa',dest=B1)
  # pop de texto (cartões de comentário)
  save(fade(np.r_[pop(1),np.zeros(n_(.1))],.001,.05),'cartao-pop',dest=B1)
  print('ok')
