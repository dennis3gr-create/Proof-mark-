# Sound of the UFO spot: two voices, a small mystery score that turns epic, effects. Everything is synthesised.
import numpy as np,json
from scipy.signal import resample_poly
src=open('/home/claude/proof-mark-/media/music.py').read();head=src.split('# the lie runs')[0].replace('D=13.0','D=26.4');exec(head)
fxd=src[src.index('fx=np.zeros'):src.index('for i,(a,d,g) in enumerate(GL)')];exec("hs=lambda x:(np.sin(x*127.1)*43758.5453)%1\n"+fxd)
import soundfile as sf
S=dict(a1=.95,b1=4.1,a2=5.85,b2=8.5,b3=12.6,a3=15.8,b4=18.3,b5=21.15);DU=json.load(open('dur.json'));LOGO=20.75
# voices: gentle compression, a little presence, the friends sit left and right
vo=np.zeros((n,2));room=np.zeros((n,2))
for k,t in S.items():
    x,r=sf.read(f'voice/{k}.wav');x=resample_poly(x,160,147);x=flt(x,85,'high');x=x+.35*flt(x,3200,'high',1);e=np.sqrt(np.maximum(1e-9,flt(x**2,16)));ref=np.percentile(e,90);x*=np.minimum(1.6,(np.maximum(e,ref*.12)/ref)**(-.35));x/=np.sqrt((x[abs(x)>.02]**2).mean())/.17
    f=int(.008*sr);x[:f]*=np.linspace(0,1,f);x[-3*f:]*=np.linspace(1,0,3*f);p=0 if k in('b4','b5') else(-.22 if k[0]=='a' else .22);i=int(t*sr);x=x[:n-i]
    for c,g in((0,np.cos((p+1)*np.pi/4)*1.41),(1,np.sin((p+1)*np.pi/4)*1.41)):vo[i:i+len(x),c]+=x*g;room[i:i+len(x),c]+=x*g
# theremin, plucks, low pulse
def ther(ms,d,g=1):
    t=T(d);k=np.linspace(0,len(ms)-1,len(t));m=np.interp(k,range(len(ms)),ms);f=hz(m+.28*np.sin(2*np.pi*5.6*t)*np.minimum(1,t*2));ph=2*np.pi*np.cumsum(f)/sr;return(np.sin(ph)+.22*np.sin(2*ph)+.07*np.sin(3*ph))*env(t,d,.12,.3)*g
def pluck(m,d=.35):t=T(d);return(np.sin(2*np.pi*hz(m)*t)+.4*np.sin(4*np.pi*hz(m)*t)*np.exp(-9*t))*np.exp(-11*t)
def pad(ch,t0,d,g):
    for i,m in enumerate(ch):add(strings(m,d,.4,.5,1500),t0,g,(-.5,.5,-.25,.25)[i%4])
pad((38,50,57,65),0,5.9,.10)
for a,ms,d in((.2,(74,77,76,73,74),2.6),(3.2,(74,70,69),1.5),(4.6,(69,73,74),1.1)):add(ther(ms,d),a,.085,.1,.7)
for i in range(22):add(pluck((50,57,62,65,61,57,50,53)[i%8]),.5+i*.25,.17,(-.4,.4)[i%2],.5)
# the rumour grows
pad((34,46,53,62),5.8,1.4,.13);pad((33,45,52,61),7.1,1.45,.16)
for i in range(21):add(spic((62,65,69,74,69,65)[i%6]),5.8+i*.125,.18+.008*i,(-.4,.4)[i%2])
for i in range(11):add(taiko(.5,66),5.8+i*.25,.22+.03*i)
add(swell(1.2),7.28,.28)
# full stop on "Στάσου", then a clean ticking check
add(taiko(1.2,50),8.5,1);add(sub(1.8),8.5,.5,send=.1);add(cym(1.5),8.5,.08)
for i in range(24):add(pluck((62,66,69,74)[i%4],.22),9.4+i*.125,.10+.003*i,(-.3,.3)[i%2],.3);
for i in range(12):add(taiko(.25,90),9.4+i*.25,.13)
pad((38,50,57,66),9.4,3.1,.07);add(swell(.8),11.75,.25)
# verdict, and the balloon: light and comic
hit(12.5,(38,50,57,62),.4,.75)
for i in range(20):
    a=13.6+i*.23
    if a<18.1:add(pluck((62,69,66,69,64,69,67,69)[i%8],.3),a,.15,(-.3,.3)[i%2],.4);
    if a<18.1 and i%2==0:add(pluck((38,45)[i//2%2]+12,.4),a,.2,0,.2)
pad((43,55,59,62),15.7,2.4,.05)
# the campaign line and the logo
add(swell(.5),17.8,.35)
hit(18.3,(34,46,53,58,62),.6,.8)
for i in range(9):add(spic((62,65,69,74)[i%4]+(12 if i%2 else 0)),18.8+i*.075,.25,(-.35,.35)[i%2])
E0=S['b4']+1.16;hit(E0,(41,53,57,60,65),.4,.85);add(taiko(.6,70),E0+.34,.5);hit(E0+.46,(45,52,57,61),.6,.95);add(swell(.75),20.55,.4)
C=LOGO+.72;DD=(26,38,50,57,62,66,69);hit(C,DD,1.7,.85)
for i,m in enumerate(DD[2:]):p=(-.5,.5,-.25,.25,0)[i];add(strings(m+12,4.6,.15,1.6,3000),C,.09,p);add(choir(m,4.6,.35,1.6),C,.22,-p)
for a,m in((22.4,69),(22.9,74),(23.4,78),(24.0,81)):add(brass(m,.8 if m<81 else 1.8,.06,.5),a,.16,.1)
# effects
def ufo(d,f=150):t=T(d);w=np.sin(2*np.pi*(f*t+7*np.sin(2*np.pi*4.2*t)/4.2*2))+.5*np.sin(2*np.pi*(f*1.5*t+5*np.sin(2*np.pi*6.1*t)/6));return w*env(t,d,.4,.5)*(.7+.3*np.sin(2*np.pi*8.4*t))
def slide(a,b,d):t=T(d);f=np.geomspace(a,b,len(t));return np.sin(2*np.pi*np.cumsum(f)/sr)*env(t,d,.02,.08)
def pop():t=T(.13);return np.sin(2*np.pi*(900*np.exp(-28*t)+140)*t)*np.exp(-26*t)
sfx(slide(1900,420,.75),.05,.10);sfx(ufo(5.6),.2,.055);sfx(ufo(1.0,190),12.55,.05);sfx(whoosh(.5,.6),.45,.28,-.5);sfx(whoosh(.5,.6),3.7,.3,.6)
for i in range(7):sfx(slide(700+90*i,1300+120*i,.16),5.98+i*.13,.05,(-.6,.6)[i%2])
sfx(crush(.12,1),8.48,.26);sfx(whoosh(.45,.5),9.15,.4)
for i in range(22):sfx(click()*.5,9.63+i*.059,.35+.15*hs(i),(-.15,.15)[i%2])
sfx(click(),S['b2']+.8+2.05,1.0)
for i in range(3):sfx(slide(900+200*i,1100+200*i,.09),11.6+i*.38,.10)
sfx(crush(.1,2),12.5,.24);sfx(taiko(.4,80),12.55,.5)
B=S['b3']+1.04;sfx(pop(),B,.7);sfx(slide(1100,240,.45),B,.12);sfx(whoosh(.5,.3),B,.4)
for i in range(6):sfx(whoosh(.45,.4),S['a3']+.88+i*.16,.2,-.5+i*.2)
sfx(slide(420,250,.5),17.9,.06);sfx(whoosh(.6,.8),LOGO+.05,.55);sfx(click(),C,.8);sfx(zap(.5),C,.16)
G=S['b5']+DU['b5']+.05;sfx(slide(500,1150,.3),G,.09,.4);sfx(ufo(1.3,240),G+.1,.06,.4)
for i,f in enumerate((1500,1900,1700)):sfx(slide(f,f*1.12,.07),G+.62+i*.1,.09,.4)
sfx(slide(700,3400,.42),G+1.12,.10,.6);sfx(whoosh(.5,.5),G+1.1,.4,.5)
t=T(2.4);ir=np.stack([flt(rng.normal(size=len(t)),5000)*np.exp(-2.8*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0))
w=np.stack([fftconvolve(flt(wet[:,c],140,'high'),ir[:,c])[:n] for c in(0,1)],1);rm=np.stack([fftconvolve(flt(room[:,c],300,'high'),ir[:,c]*np.exp(-6*t))[:n] for c in(0,1)],1)
mus=dry+.75*w;mus/=np.percentile(abs(mus),99.7)
lv=np.sqrt(np.maximum(0,flt(vo.mean(1)**2,5)));lv=np.clip(lv/.10,0,1);duck=(1-.68*lv)[:,None]
fin=np.ones(n);fin[int(20.9*sr):int(24.1*sr)]=.75;fin=flt(fin-1,3,'low',1)[:,None]+1
mix=mus*.62*duck*fin+fx*.85*(1-.35*lv)[:,None]+vo*1.75+rm*.10
mix=np.tanh(mix*.95);mix/=abs(mix).max()/.9;k=int(.5*sr);mix[-k:]*=(np.linspace(1,0,k)**1.5)[:,None]
wavfile.write('mix.wav',sr,(mix*32767).astype(np.int16));wavfile.write('voice_only.wav',sr,(vo/abs(vo).max()*.9*32767).astype(np.int16))
for k,t in S.items():
    a,b=int(t*sr),int((t+DU[k])*sr);bg=mus[a:b]*.62*duck[a:b]+fx[a:b]*.85;print(k,'voice over background: %.1f dB'%(20*np.log10(np.sqrt((vo[a:b]**2).mean())*1.75/np.sqrt((bg**2).mean()))))
