# Score and effects of the intro: slow and heavy, half time at 75 bpm. The clock is the table CELLS of ad.html, so every drum falls on its word. Everything is synthesised; the voice, when it is asked for, comes from say.py
import numpy as np,json,sys,re
from scipy.signal import resample_poly
import soundfile as sf
BEAT,LEAD,TAILK=.8,.4,1.15
CELLS=json.loads(re.search(r'const CELLS=(\[\[.*?\]\]);',open('ad.html').read()).group(1));SEG=[(0,.5,0,LEAD)];T_=LEAD
for a,b,nb,h,k in CELLS:
    c=.9;f=(nb*BEAT-c*(b-a-(k-h)))/(k-h)
    for p,q,v in((a,a+h,c),(a+h,a+k,f),(a+k,b,c)):
        if q-p>1e-9:SEG.append((p,q,T_,T_+(q-p)*v));T_+=(q-p)*v
SEG.append((15.84,99,T_,T_+(99-15.84)*TAILK))
def W(t):
    a,b,x,y=next(g for g in SEG if t<g[1]);return x+(t-a)/(b-a)*(y-x)
END=W(22.5);R=lambda b:LEAD+b*BEAT
src=open('/home/claude/proof-mark-/media/music.py').read();exec(src.split('# the lie runs')[0].replace('D=13.0',f'D={END}'))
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

# ---- slow and heavy. Beats (b) count the table of the film; hits are placed on the film itself
def drive(m,d):t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,11))+.5*np.sin(np.pi*f*t);return flt(np.tanh(5*x),750)*env(t,d,.004,.05)
def snare():t=T(.34);return flt(rng.normal(size=len(t)),(700,7000),'band')*np.exp(-15*t)+.8*np.sin(2*np.pi*(170*t+1.2*(1-np.exp(-40*t))))*np.exp(-18*t)
def heavy():t=T(1.5);return np.tanh(2.4*np.sin(2*np.pi*(36*t+7*(1-np.exp(-26*t))))*np.exp(-2.6*t))+.4*flt(rng.normal(size=len(t)),(900,5000),'band')*np.exp(-60*t) # a kick with a long, bent, distorted tail
def brass(ch,t0,g,d=1.5): # a low chord that opens and growls
    for i,m in enumerate(ch):
        t=T(d);f=hz(m)*(1-.012*np.exp(-9*t));p=2*np.pi*np.cumsum(f)/sr;x=sum(np.sin(p*k+.4*i)/k for k in range(1,14));y=np.tanh(2.2*x);add(.55*flt(y,500)*env(t,d,.01,.3)+flt(y,(500,2400),'band')*np.exp(-3.5*t)*env(t,d,.006,.2),t0,g,(-.5,.5,-.2,.2)[i%4])
def boom(t0,g):add(heavy(),t0,g*.95,send=.16);add(taiko(1.2,50),t0,g*.7)
def groove(b0,b1,root,g=1,hats=1,snares=1): # sixteenths; the snare falls once every two beats
    for k in range(int(round((b1-b0)*4))):
        t=R(b0)+k*BEAT/4;q=k%8
        if q in(0,3):add_(kick(),t,(.9 if q==0 else .6)*g,send=.03)
        if q==4 and snares:add_(snare(),t,.5*g,.05,.45)
        if q in(0,1,3,6):add_(drive(root+(12 if q==6 else 0),.3 if q==1 else .19),t,.24*g,send=.03)
        if hats and q not in(0,4):add_(hat(),t,.07*g,.3,.1)
        if hats and q==7:
            for z in(1/3,2/3):add_(hat(),t+z*BEAT/4,.055*g,.3,.1)
def roll(t1,d,g): # a snare roll that ends on a hit
    k=0;t=W(t1)-d
    while t<W(t1)-.03:u=1-(W(t1)-t)/d;add_(snare(),t,g*(.12+.5*u*u),.1,.2);t+=BEAT/(4 if u<.5 else 8);k+=1
# the claim: a blow for each word, with silence between them
for t,m,g in((.5,23,.8),(1,23,.8),(1.5,26,.75),(2,28,.5),(2.25,23,1)):boom(t,g);add(drive(m+12,.34),t,.3,send=.05)
brass((35,42,47,54),2.25,.15,1.9);rise(1.3,2.75,.36)
# everybody says it
groove(6,9,23+12,1);brass(Bm,2.75,.10,.7);boom(3.25,.9);brass((35,47,54,59),3.25,.13,1.4)
# silence, and the question
add(piano(54,2.6),4,.34);boom(4.5,.95);add(piano(47,2.8),4.5,.36);add(piano(59,2.4),4.52,.24);roll(5.5,.8,.5);rise(1.5,5.5,.3)
# the button: the pulse holds its breath, the click lets it go
add(drive(23+12,1.3),5.5,.16);boom(6.03,.8)
# the outlets answer, one on each beat
groove(14,18,35,.85,1,0)
for t,c in((7,(35,42,47)),(7.5,(31,43,47)),(8,(33,45,49))):brass(c,t,.13,.75);boom(t,.8);add(snare(),t,.34,0,.4)
roll(9,1.5,.75);rise(1.6,9,.42)
# the verdict: the heaviest moment, alone, then the beat comes back under it
boom(9,1.35);brass((23,35,42,47),9,.24,2.3);add(snare(),9,.6,0,.7);add(choir(59,2,.02,.9),9,.12);groove(21,23,35,.85)
# the box
groove(23,25,31,.8);groove(25,27,33,.85)
for b0,c in((23,G_),(25,A_)):
    for i,m in enumerate(c):add_(strings(m,2,.3,.6,2000),R(b0)-.05,.05,(-.5,.5,-.25,.25)[i])
    for k in range(8):add_(pluck((c[1],c[2],c[3],c[2]+12)[k%4]+12),R(b0)+k*BEAT/4,.10,(-.45,.45)[k%2],.5)
# three words are cut, and a no
for t,m in((12.5,23),(13,23),(13.5,26)):boom(t,1);add(drive(m+12,.3),t,.3);brass((m+12,m+19,m+24),t,.12,.5);add(snare(),t+.23,.5,.1,.4)
add(piano(50,2),14,.34);boom(14.25,1.3);brass((19,31,43,50),14.25,.22,1.8);add(snare(),14.25,.5,0,.6)
# you decide: the same weight, now in the major
boom(15,.7);brass((38,50,57),15,.10,.6);boom(15.25,1);brass((26,38,50,57,66),15.25,.15,1.9);add(piano(66,2.4),15.25,.24);rise(1.1,16.54,.28)
# the name
O=-5.5;C=22.04+O
for i,m in enumerate((38,50,57,62,66,69,74)):add(piano(m,3.6),C+i*.02,.36,(-.3,.3)[i%2])
pad((50,57,62,66,69),C-.1,4.5,.085,2600);add(sub(2.2),C,.22,send=.1);add(taiko(1.2,54),C,.2);add(cym(2.6),C,.05);add(choir(62,5,.3,1.8),C,.12);add(choir(66,5,.3,1.8),C,.1)
for i,(a,m) in enumerate(((23.4,78),(23.82,81),(24.95,78),(25.35,86))):add(piano(m,2.2),a+O,.22,(-.3,.3)[i%2])
add(piano(50,2.4),23.4+O,.2);add(piano(57,2.4),23.82+O,.2);add(sub(1.4),23.82+O,.12,send=.1)
# only three effects in the whole film: the button, the verdict, the click on the name
def stamp():t=T(.3);return np.sin(2*np.pi*(70*t+4*(1-np.exp(-40*t))))*np.exp(-16*t)+.5*flt(rng.normal(size=len(t)),(300,2600),'band')*np.exp(-45*t)
sfx(click(),6.02,.6);sfx(stamp(),9,.7);sfx(click(),23.395+O,.32);sfx(click(),23.815+O,.24)
# voice: clean low end, gentle compression, a little presence, a small dry room
vo=np.zeros((n,2))
for k,a in VO.items():
    x,r=sf.read(f'voice/{L}_{k}.wav');x=resample_poly(x,160,147);x=flt(x,80,'high');x=x+.30*flt(x,(2200,5200),'band',1)+.10*flt(x,(140,260),'band',1)-.35*flt(x,(6200,9500),'band',1);e=np.sqrt(np.maximum(1e-9,flt(x**2,14)));ref=np.percentile(e,90);x*=np.minimum(1.7,(np.maximum(e,ref*.12)/ref)**(-.4));x/=np.sqrt((x[abs(x)>.02]**2).mean())/.17
    f=int(.008*sr);x[:f]*=np.linspace(0,1,f);x[-3*f:]*=np.linspace(1,0,3*f);i=int(a*sr);vo[i:i+len(x)]+=x[:n-i,None]
t=T(1.9);ir=np.stack([flt(rng.normal(size=len(t)),5000)*np.exp(-3.6*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0));conv=lambda b,h:np.stack([fftconvolve(flt(b[:,c],180,'high'),h[:,c])[:n] for c in(0,1)],1)
mus=dry+.7*conv(wet,ir);mus/=np.percentile(abs(mus),99.7);lv=np.clip(np.sqrt(np.maximum(0,flt(vo.mean(1)**2,4)))/.10,0,1);duck=(1-.66*lv)[:,None]
short=ir*np.exp(-9*T(1.9))[:,None];bgd=mus*.43*duck+fx*.75*(1-.45*lv)[:,None];gl=np.ones(n);q=int(W(16.4)*sr);gl[q:]=.72;gl[q-int(.25*sr):q]=np.linspace(1,.72,int(.25*sr));bgd*=gl[:,None] # the end is softer than the film
mix=bgd+vo*1.7+.07*conv(vo,short);mix=np.tanh(mix*(.95 if VO else 2.1));mix/=abs(mix).max()/.9;k=int(1.5*sr);z=int(.12*sr);mix[-k-z:-z]*=(np.cos(np.linspace(0,np.pi/2,k))**1.4)[:,None];mix[-z:]=0 # silence at both ends, so that the loop has no click
z=int(.1*sr);mix[:z]=0;mix[z:z+800]*=np.linspace(0,1,800)[:,None]
wavfile.write(f'mix_{L}.wav',sr,(mix*32767).astype(np.int16))
d=json.load(open(f'dur_{L}.json'))
for k,a in VO.items():i,j=int(a*sr),int((a+d[k])*sr);print(k,f'{a:.2f}-{a+d[k]:.2f}','φωνή πάνω από μουσική %.0f dB'%(20*np.log10(1.7*np.sqrt((vo[i:j]**2).mean())/np.sqrt((bgd[i:j]**2).mean()))))
