# Score, effects and voice of the advert. 120 bpm. Everything is synthesised; the voice, when it is asked for, comes from say.py
import numpy as np,json,sys
from scipy.signal import resample_poly
import soundfile as sf
src=open('/home/claude/proof-mark-/media/music.py').read();exec(src.split('# the lie runs')[0].replace('D=13.0','D=27.0'));END=27
fxd=src[src.index('fx=np.zeros'):src.index('for i,(a,d,g) in enumerate(GL)')];exec("hs=lambda x:(np.sin(x*127.1)*43758.5453)%1\n"+fxd)
L=sys.argv[1];VO=dict(a1=.75,a2=2.5,b=5.0,c=8.6,d=11.65,e=14.85,f=18.35,g1=22.14,g2=22.98)
if 'voice' not in sys.argv:VO={} # the advert plays with music and effects only. "mix.py el voice" brings the voice back
def piano(m,d=1.6):t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t*(1+.0004*k*k))*np.exp(-(2.2+k*1.5)*t)/k**1.3 for k in range(1,7))*np.minimum(1,t*300)
def pluck(m,d=.4):t=T(d);return(np.sin(2*np.pi*hz(m)*t)+.35*np.sin(4*np.pi*hz(m)*t)*np.exp(-9*t))*np.exp(-9*t)
def kick():t=T(.32);return np.sin(2*np.pi*(50*t+4.5*(1-np.exp(-34*t))))*np.exp(-10*t)
def clap():t=T(.2);return flt(rng.normal(size=len(t)),(1100,4200),'band')*(np.exp(-28*t)+.6*np.exp(-90*abs(t-.018)))*.8
def hat():t=T(.05);return flt(rng.normal(size=len(t)),7500,'high')*np.exp(-90*t)
def bass(m,d):t=T(d);return(np.sin(2*np.pi*hz(m)*t)+.25*np.sin(4*np.pi*hz(m)*t))*env(t,d,.01,.08)
def pad(ch,t0,d,g,cut=1500):
    for i,m in enumerate(ch):add(strings(m,d,.5,.6,cut),t0,g,(-.5,.5,-.25,.25)[i%4])
Bm,G_,D_,A_,Em=(47,54,59,62),(43,55,59,62),(50,57,62,66),(45,57,61,64),(40,52,59,67)
# 0-2.35 the post spreads: a clock that runs faster and faster. Then silence for the question
add(piano(47,2.4),.34,.5);add(piano(66,2),.34,.25)
t=.7;g=.1
while t<2.3:add(pluck((59,62,66,71)[int(t*8)%4]),t,g,(-.4,.4)[int(t*16)%2]);t+=max(.0625,.25-.11*(t-.7));g+=.008
pad(Bm,.3,2.1,.07);add(swell(1.5),.85,.3)
add(taiko(1.2,50),2.38,.7);add(sub(1.8),2.38,.45,send=.1);add(piano(66,2),3.25,.3);add(piano(59,2),3.3,.3)
add(swell(.9),4.1,.25)
# 5-17.7 the groove: two bars for each chord
seq=[(5,G_),(7,A_),(8.5,Bm),(10.5,G_),(12.5,Em),(14.5,A_),(16,D_)];seq=[(a,c,(seq+[(17.75,0)])[i+1][0]-a) for i,(a,c) in enumerate(seq)]
for a,c,d in seq:
    pad(c,a-.1,d+.35,.055 if a<14 else .075,1500 if a<14 else 2400);add(bass(c[0]-(12 if c[0]>45 else 0),d*.96),a,.3,send=.05);add(piano(c[0]+12,2),a,.25)
    for k in range(int(d*4)):add(pluck((c[1],c[2],c[3],c[2]+12)[k%4]+12),a+k*.25,.11,(-.45,.45)[k%2],.5)
for k in range(51):
    t=5+k*.25
    if t>=17.6:break
    if k%2==0 and not 15.4<t<16:add(kick(),t,.55 if t>=8.5 else .3,send=.03)
    if k%4==2 and t>8.4:add(clap(),t,.16,.1,.3)
    if t>8.4:add(hat(),t+.125,.05,.3,.1)
add(swell(1.1),14.95,.28)
# 16 the circles meet
for i,m in enumerate((62,66,69,74,78)):add(piano(m,2.2),16+i*.045,.3,(-.3,.3)[i%2])
add(choir(62,1.8,.2,.7),16,.12);add(choir(69,1.8,.2,.7),16,.1);add(cym(1.8),16,.06);add(sub(1.5),16,.35,send=.1)
# 17.75 yellow: two stamps, then the voice almost alone
add(swell(.6),17.6,.25);pad((43,55,62,66),18.2,3.3,.06,2000)
for a,m in((18.3,(55,62,66)),(19.3,(57,64,69)),(20.3,(59,66,71))):
    for i,q in enumerate(m):add(piano(q,1.8),a+i*.03,.2,(-.3,.3)[i%2])
add(swell(1),20.65,.34)
# 21.6 the name
C=22.04
for i,m in enumerate((38,50,57,62,66,69,74)):add(piano(m,3.6),C+i*.02,.34,(-.3,.3)[i%2])
pad((50,57,62,66,69),C-.1,3.9,.085,2600);add(sub(2.2),C,.2,send=.1);add(taiko(1.2,54),C,.16);add(cym(2.6),C,.045);add(choir(62,3.6,.3,1.4),C,.12);add(choir(66,3.6,.3,1.4),C,.1)
for i,(a,m) in enumerate(((23.5,78),(23.9,81),(24.25,78),(24.6,86))):add(piano(m,2.2),a,.24,(-.3,.3)[i%2])
# the click on the logo: one low, quiet note
add(piano(50,2.4),23.1,.16)
# effects, only where something happens
def stamp():t=T(.3);return np.sin(2*np.pi*(70*t+4*(1-np.exp(-40*t))))*np.exp(-16*t)+.5*flt(rng.normal(size=len(t)),(300,2600),'band')*np.exp(-45*t)
def tick(f):t=T(.07);return np.sin(2*np.pi*f*t)*np.exp(-70*t)+.3*flt(rng.normal(size=len(t)),3000,'high')*np.exp(-160*t)
sfx(whoosh(1.5,.75),.8,.35);sfx(whoosh(.8,.5),4.1,.4);sfx(click(),5.7,.7);sfx(whoosh(.8,.5),6.2,.4,.3)
for i in range(4):sfx(tick(740*2**(i/12*3)),7.35+i*.25,.17,(-.4,.4)[i%2])
sfx(whoosh(.55,.5),11.45,.28)
for i in range(3):sfx(tick(980*2**(i/12*2)),12.14+i*.16,.1,(-.3,0,.3)[i])
sfx(click(),13.4,.5)
for i in range(4):sfx(tick(1180*2**(i/12*2)),14.6+i*.2,.14,(-.4,.4)[i%2])
sfx(whoosh(.6,.85),15.5,.4);sfx(whoosh(.7,.5),17.7,.5);sfx(stamp(),18.34,.75,-.35);sfx(stamp(),18.62,.75,.35);sfx(whoosh(.7,.6),21.3,.3);sfx(stamp(),C-.06,.14)
# the end is quiet: one soft click, and a breath of fine dust under the hint of glitch
def dust(d):t=T(d);return flt(rng.normal(size=len(t)),6000,'high')*np.sin(np.pi*t/d)**2
sfx(click(),23.1-.005,.34);sfx(dust(.14),23.1,.05,.1);sfx(dust(.1),23.1+.3,.03,-.1)
# voice: clean low end, gentle compression, a little presence, a small dry room
vo=np.zeros((n,2))
for k,a in VO.items():
    x,r=sf.read(f'voice/{L}_{k}.wav');x=resample_poly(x,160,147);x=flt(x,80,'high');x=x+.30*flt(x,(2200,5200),'band',1)+.10*flt(x,(140,260),'band',1)-.35*flt(x,(6200,9500),'band',1);e=np.sqrt(np.maximum(1e-9,flt(x**2,14)));ref=np.percentile(e,90);x*=np.minimum(1.7,(np.maximum(e,ref*.12)/ref)**(-.4));x/=np.sqrt((x[abs(x)>.02]**2).mean())/.17
    f=int(.008*sr);x[:f]*=np.linspace(0,1,f);x[-3*f:]*=np.linspace(1,0,3*f);i=int(a*sr);vo[i:i+len(x)]+=x[:n-i,None]
t=T(1.9);ir=np.stack([flt(rng.normal(size=len(t)),5000)*np.exp(-3.6*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0));conv=lambda b,h:np.stack([fftconvolve(flt(b[:,c],180,'high'),h[:,c])[:n] for c in(0,1)],1)
mus=dry+.7*conv(wet,ir);mus/=np.percentile(abs(mus),99.7);lv=np.clip(np.sqrt(np.maximum(0,flt(vo.mean(1)**2,4)))/.10,0,1);duck=(1-.66*lv)[:,None]
short=ir*np.exp(-9*T(1.9))[:,None];bgd=mus*.43*duck+fx*.75*(1-.45*lv)[:,None];gl=np.ones(n);q=int(21.9*sr);gl[q:]=.42;gl[q-int(.25*sr):q]=np.linspace(1,.42,int(.25*sr));bgd*=gl[:,None] # the end is softer than the film
mix=bgd+vo*1.7+.07*conv(vo,short);mix=np.tanh(mix*(.95 if VO else 1.55));mix/=abs(mix).max()/.9;k=int(1.5*sr);z=int(.12*sr);mix[-k-z:-z]*=(np.cos(np.linspace(0,np.pi/2,k))**1.4)[:,None];mix[-z:]=0 # silence at both ends, so that the loop has no click
z=int(.1*sr);mix[:z]=0;mix[z:z+800]*=np.linspace(0,1,800)[:,None]
wavfile.write(f'mix_{L}.wav',sr,(mix*32767).astype(np.int16))
d=json.load(open(f'dur_{L}.json'))
for k,a in VO.items():i,j=int(a*sr),int((a+d[k])*sr);print(k,f'{a:.2f}-{a+d[k]:.2f}','φωνή πάνω από μουσική %.0f dB'%(20*np.log10(1.7*np.sqrt((vo[i:j]**2).mean())/np.sqrt((bgd[i:j]**2).mean()))))
