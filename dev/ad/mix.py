# Score, effects and voice of the advert. Written at 120 bpm and played at 80 by the clock W, the same as film() in ad.html. Everything is synthesised; the voice, when it is asked for, comes from say.py
import numpy as np,json,sys
from scipy.signal import resample_poly
import soundfile as sf
src=open('/home/claude/proof-mark-/media/music.py').read();exec(src.split('# the lie runs')[0].replace('D=13.0','D=32.17'));END=32.17
W=lambda t:t*1.5 if t<2.55 else 3.825+(t-2.55)*5 if t<2.75 else 4.825+(t-2.75)*1.5 if t<16 else 24.7+(t-16)*1.15
add_=add
def add(x,t,g=1,pan=0,send=.35):add_(x,W(t),g,pan,send)
def rise(d,end,g):add_(swell(d),W(end)-d,g) # a swell always ends on its hit
fxd=src[src.index('fx=np.zeros'):src.index('for i,(a,d,g) in enumerate(GL)')];exec("hs=lambda x:(np.sin(x*127.1)*43758.5453)%1\n"+fxd)
sfx_=sfx
def sfx(x,t,g=1,pan=0):sfx_(x,W(t),g,pan)
L=sys.argv[1];VO=dict(a1=.75,a2=2.5,b=5.0,c=8.6,d=11.65,e=14.85,f=18.35,g1=22.14,g2=22.98)
if 'voice' not in sys.argv:VO={} # the advert plays with music and effects only. "mix.py el voice" brings the voice back
def piano(m,d=1.6):t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t*(1+.0004*k*k))*np.exp(-(2.2+k*1.5)*t)/k**1.3 for k in range(1,7))*np.minimum(1,t*300)
def pluck(m,d=.4):t=T(d);return(np.sin(2*np.pi*hz(m)*t)+.35*np.sin(4*np.pi*hz(m)*t)*np.exp(-9*t))*np.exp(-9*t)
def kick():t=T(.32);return np.sin(2*np.pi*(50*t+4.5*(1-np.exp(-34*t))))*np.exp(-10*t)
def clap():t=T(.2);return flt(rng.normal(size=len(t)),(1100,4200),'band')*(np.exp(-28*t)+.6*np.exp(-90*abs(t-.018)))*.8
def hat():t=T(.05);return flt(rng.normal(size=len(t)),7500,'high')*np.exp(-90*t)
def bass(m,d):t=T(d);return(np.sin(2*np.pi*hz(m)*t)+.25*np.sin(4*np.pi*hz(m)*t))*env(t,d,.01,.08)
def pad(ch,t0,d,g,cut=1500):
    for i,m in enumerate(ch):add(strings(m,d*(1.45 if t0<16 else 1.3),.5,.6,cut),t0,g,(-.5,.5,-.25,.25)[i%4])
Bm,G_,D_,A_,Em=(47,54,59,62),(43,55,59,62),(50,57,62,66),(45,57,61,64),(40,52,59,67)

# ---- harder and faster, led by the drums. The type lands on the beat, so the music itself does the work of the effects
def drive(m,d):t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,9));return flt(np.tanh(2.6*x),900)*env(t,d,.004,.03)
def snare():t=T(.22);return (flt(rng.normal(size=len(t)),(900,6500),'band')*np.exp(-22*t)+.5*np.sin(2*np.pi*190*t)*np.exp(-26*t))
def stab(ch,t0,g,d=.42):
    for i,m in enumerate(ch):
        t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t+(.4*i))/k for k in range(1,12));add(flt(np.tanh(1.4*x),2600)*env(t,d,.004,.12)*np.exp(-3.2*t),t0,g,(-.5,.5,-.2,.2)[i%4])
def boom(t0,g):add(taiko(1.2,50),t0,g);add(sub(1.3),t0,g*.55,send=.08);add(kick(),t0,g)
def groove(a,b,root,g=1,hats=1,clapg=.3):
    k=0
    while a+k*.125<b-1e-6:
        t=a+k*.125
        if k%4==0:add(kick(),t,.72*g,send=.03)
        if k%8==4:add(snare(),t,clapg*g,.08,.25)
        if hats and k%2==1:add(hat(),t,.07*g,.3,.1)
        if k%4:add(drive(root+(12 if k%8==7 else 0),.172),t,.19*g,send=.03)
        k+=1
# 0.5 the claim: five hits, one for each word
for t,m in((.5,35),(1,35),(1.5,38),(2,40),(2.25,42)):boom(t,.62);add(drive(m,.2),t,.3);stab((m+24,m+31),t,.07)
rise(1.3,2.75,.3)
# 2.75 everybody says it
groove(2.75,4,35,.95);stab(Bm,2.75,.12);stab(Bm,3.25,.16);boom(3.25,.5)
# 4 silence, and the question
add(piano(66,2),4,.3);boom(4.5,.55);add(piano(59,2.2),4.5,.34);add(piano(71,2),4.52,.24);rise(1.3,6.5,.34)
# 6.5 the outlets answer, one on each beat
groove(6.5,8.5,35,1)
for t,c in((7,Bm),(7.5,G_),(8,A_)):stab(c,t,.17);boom(t,.42)
for k in range(8):add(snare(),8.5+k*.0625,.06+.02*k,0,.2)
# 9 the verdict: the heaviest moment, then the beat comes back
boom(9,1);stab((35,47,54,59),9,.26,1.1);add(choir(59,1.3,.02,.6),9,.10)
groove(9.5,10.5,35,.9)
# 10.5 the box
for a,c,rt in((10.5,G_,31),(11.5,A_,33)):
    groove(a,a+1,rt,.8);pad(c,a-.05,1.1,.05,2000);stab(c,a,.1)
    for k in range(8):add(pluck((c[1],c[2],c[3],c[2]+12)[k%4]+12),a+k*.125,.12,(-.45,.45)[k%2],.5)
# 12.5 three cuts and a no
for i,(t,rt) in enumerate(((12.5,35),(13,35),(13.5,38))):boom(t,.6);stab((rt+12,rt+19,rt+24),t,.2);add(snare(),t+.25,.34,0,.3);add(drive(rt,.2),t+.25,.2)
add(piano(62,1.5),14,.3);boom(14.25,.95);stab((31,43,55,62),14.25,.24,.8)
# 15 you decide: the same beat, now bright
groove(15,16.3,38,.85);stab(D_,15,.16);stab((50,57,66,74),15.25,.16);pad(D_,14.95,1.6,.06,2600);rise(1.1,16.54,.28)
# the name
O=-5.5;C=22.04+O
for i,m in enumerate((38,50,57,62,66,69,74)):add(piano(m,3.6),C+i*.02,.36,(-.3,.3)[i%2])
pad((50,57,62,66,69),C-.1,4.5,.085,2600);add(sub(2.2),C,.22,send=.1);add(taiko(1.2,54),C,.2);add(cym(2.6),C,.05);add(choir(62,5,.3,1.8),C,.12);add(choir(66,5,.3,1.8),C,.1)
for i,(a,m) in enumerate(((23.4,78),(23.82,81),(24.95,78),(25.35,86))):add(piano(m,2.2),a+O,.22,(-.3,.3)[i%2])
add(piano(50,2.4),23.4+O,.2);add(piano(57,2.4),23.82+O,.2);add(sub(1.4),23.82+O,.12,send=.1)
# only three effects in the whole film: the button, the verdict, the click on the name
def stamp():t=T(.3);return np.sin(2*np.pi*(70*t+4*(1-np.exp(-40*t))))*np.exp(-16*t)+.5*flt(rng.normal(size=len(t)),(300,2600),'band')*np.exp(-45*t)
sfx(click(),6.02,.6);sfx(stamp(),9,.5);sfx(click(),23.395+O,.32);sfx(click(),23.815+O,.24)
# voice: clean low end, gentle compression, a little presence, a small dry room
vo=np.zeros((n,2))
for k,a in VO.items():
    x,r=sf.read(f'voice/{L}_{k}.wav');x=resample_poly(x,160,147);x=flt(x,80,'high');x=x+.30*flt(x,(2200,5200),'band',1)+.10*flt(x,(140,260),'band',1)-.35*flt(x,(6200,9500),'band',1);e=np.sqrt(np.maximum(1e-9,flt(x**2,14)));ref=np.percentile(e,90);x*=np.minimum(1.7,(np.maximum(e,ref*.12)/ref)**(-.4));x/=np.sqrt((x[abs(x)>.02]**2).mean())/.17
    f=int(.008*sr);x[:f]*=np.linspace(0,1,f);x[-3*f:]*=np.linspace(1,0,3*f);i=int(a*sr);vo[i:i+len(x)]+=x[:n-i,None]
t=T(1.9);ir=np.stack([flt(rng.normal(size=len(t)),5000)*np.exp(-3.6*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0));conv=lambda b,h:np.stack([fftconvolve(flt(b[:,c],180,'high'),h[:,c])[:n] for c in(0,1)],1)
mus=dry+.7*conv(wet,ir);mus/=np.percentile(abs(mus),99.7);lv=np.clip(np.sqrt(np.maximum(0,flt(vo.mean(1)**2,4)))/.10,0,1);duck=(1-.66*lv)[:,None]
short=ir*np.exp(-9*T(1.9))[:,None];bgd=mus*.43*duck+fx*.75*(1-.45*lv)[:,None];gl=np.ones(n);q=int(W(16.4)*sr);gl[q:]=.42;gl[q-int(.25*sr):q]=np.linspace(1,.42,int(.25*sr));bgd*=gl[:,None] # the end is softer than the film
mix=bgd+vo*1.7+.07*conv(vo,short);mix=np.tanh(mix*(.95 if VO else 1.55));mix/=abs(mix).max()/.9;k=int(1.5*sr);z=int(.12*sr);mix[-k-z:-z]*=(np.cos(np.linspace(0,np.pi/2,k))**1.4)[:,None];mix[-z:]=0 # silence at both ends, so that the loop has no click
z=int(.1*sr);mix[:z]=0;mix[z:z+800]*=np.linspace(0,1,800)[:,None]
wavfile.write(f'mix_{L}.wav',sr,(mix*32767).astype(np.int16))
d=json.load(open(f'dur_{L}.json'))
for k,a in VO.items():i,j=int(a*sr),int((a+d[k])*sr);print(k,f'{a:.2f}-{a+d[k]:.2f}','φωνή πάνω από μουσική %.0f dB'%(20*np.log10(1.7*np.sqrt((vo[i:j]**2).mean())/np.sqrt((bgd[i:j]**2).mean()))))
