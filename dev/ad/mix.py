# Score, effects and voice of the advert. Written at 120 bpm and the clock is real time, 80 bpm, and the hits are those of HITS in ad.html. Everything is synthesised; the voice, when it is asked for, comes from say.py
import numpy as np,json,sys
from scipy.signal import resample_poly
import soundfile as sf
src=open('/home/claude/proof-mark-/media/music.py').read();exec(src.split('# the lie runs')[0].replace('D=13.0','D=37.32'));END=37.32
W=lambda t:t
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
    for i,m in enumerate(ch):add(strings(m,d*1.2,.5,.6,cut),t0,g,(-.5,.5,-.25,.25)[i%4])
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
# A heavy half-time beat. s is a sixteenth. The drums hit with the type, and between the hits there is room
s=.1875
def growl(m_,d):t=T(d);f=hz(m_);w=1+.5*np.sin(2*np.pi*(1/.375)*t-np.pi/2);x=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,11));return np.tanh(3.2*flt(x,420)*1.1+flt(x,1500)*.45*w)*env(t,d,.004,.05)
def drop(m_,d=.5):t=T(d);return np.sin(2*np.pi*np.cumsum(hz(m_)*(1+2.5*np.exp(-16*t)))/sr)*np.exp(-4.5*t)
def hit(t,root,g=1,ch=None):
    boom(t,.85*g);add(drop(root,.6),t,.55*g,send=.05);add(growl(root,.34),t,.30*g,send=.05)
    if ch:stab(ch,t,.17*g,.6)
def beat(a,b,root,g=1,hats=1):
    k=0
    while a+k*s<b-1e-6:
        t=a+k*s;q=k%16
        if q in(0,7,10):add(kick(),t,.8*g,send=.03)
        if q==8:add(snare(),t,.5*g,.05,.4);add(clap(),t,.3*g,-.05,.4)
        if hats and q%2==0:add(hat(),t,(.05,.09)[q%4==2]*g,.3,.1)
        if hats and q in(13,14,15):add(hat(),t,.05*g,-.3,.1)
        if q%4!=0:add(growl(root+(12 if q in(6,14) else 0),s*.9),t,.13*g,send=.03)
        k+=1
def roll(a,b,g):
    n_=int((b-a)/(s/2))
    for k in range(n_):add(snare(),a+k*s/2,g*(.25+.75*k/n_),0,.2)
p5=lambda m_:(m_,m_+7,m_+12)
# 1 the claim. ΕΠΙΠΕΔΗ is flattened at 3
hit(.75,35,.9,p5(47));hit(1.5,35,.9,p5(47));hit(2.25,38,1,p5(50));rise(.6,3,.22);hit(3,31,1.35,(43,50,55,59));beat(3,4.5,31,.55)
# 2 NASA, and the bar at 7.125
hit(4.5,35,.9,p5(47));hit(5.25,38,1,p5(50));hit(6,40,1,p5(52));hit(7.125,30,1.35,(42,49,54,60));add(snare(),7.125,.5,0,.5)
beat(4.5,7.1,35,.5);rise(.9,8.25,.25)
# 3 the crowd: the roll grows with the rows
hit(8.25,35,1,p5(47));hit(9,35,1,p5(54))
for k in range(6):add(kick(),9.375+k*s,.6);add(growl(35+k,s),9.375+k*s,.24);stab(p5(47+k),9.375+k*s,.06+.012*k,.2)
roll(9.375,10.42,.30)
# 4 silence. Only a piano, and the weight of one sign
add(piano(66,2.6),10.5,.3);add(piano(59,3),11.25,.36);add(piano(71,2.6),11.27,.26);add(taiko(1.2,50),11.25,.35);hit(12,35,1.0);add(piano(47,2.4),12,.4);rise(1.2,13.5,.36)
# 5 three outlets, one after the other
add(kick(),13.5,.8);stab(Bm,13.5,.12);beat(13.5,17.25,35,.85)
for t,c,rt in((14.25,Bm,35),(15,G_,31),(15.75,A_,33)):hit(t,rt,.95,c);add(snare(),t+.375,.4,.1,.3)
hit(16.5,35,.7);rise(1.4,18,.42);roll(17.25,17.9,.22)
# 6 the verdict
hit(18,23+12,1.55,(35,47,54,59));boom(18,.8);stab((59,66,71),18,.14,1.2);add(choir(59,2,.02,1),18,.12);add(choir(54,2,.02,1),18,.10);add(cym(2),18,.06);beat(18.75,20.25,35,.6)
# 7 the box: quieter, the beat stays far behind
for a_,c,rt in((20.25,G_,31),(22.125,A_,33)):
    pad(c,a_-.05,2.0,.06,1800);beat(a_,a_+1.875,rt,.38,0)
    for k in range(10):add(pluck((c[1],c[2],c[3],c[2]+12)[k%4]+12),a_+k*s,.11,(-.45,.45)[k%2],.5)
rise(.9,24,.25)
# 8 three cuts
for i,(t,rt) in enumerate(((24,35),(25.125,38),(26.25,40))):hit(t,rt,1,p5(rt+12));add(snare(),t+.6,.75,0,.5);add(growl(rt-5,.3),t+.6,.34);add(cym(.7),t+.6,.035);add(kick(),t+.6,.7)
# 9 you decide: bright, and open
hit(27.75,38,1.05,D_);hit(28.5,38,1.25,(50,57,66,74));pad(D_,28.4,2.0,.07,2600);beat(28.5,30,38,.6);rise(1.0,30.3,.26)
# the name. N turns the clock of logo() into real time
N_=lambda a:30+(a-21.35)*1.1
C=N_(22.04)
for i,m_ in enumerate((38,50,57,62,66,69,74)):add(piano(m_,3.8),C+i*.02,.36,(-.3,.3)[i%2])
pad((50,57,62,66,69),C-.1,5,.085,2600);add(sub(2.2),C,.22,send=.1);add(taiko(1.2,54),C,.2);add(cym(2.6),C,.05);add(choir(62,5.4,.3,1.8),C,.12);add(choir(66,5.4,.3,1.8),C,.1)
for i,(a_,m_) in enumerate(((23.4,78),(23.82,81),(24.95,78),(25.35,86))):add(piano(m_,2.2),N_(a_),.22,(-.3,.3)[i%2])
add(piano(50,2.4),N_(23.4),.2);add(piano(57,2.4),N_(23.82),.2);add(sub(1.4),N_(23.82),.12,send=.1)
# only three effects: the bar, the verdict, the click on the name
def stamp():t=T(.3);return np.sin(2*np.pi*(70*t+4*(1-np.exp(-40*t))))*np.exp(-16*t)+.5*flt(rng.normal(size=len(t)),(300,2600),'band')*np.exp(-45*t)
sfx(stamp(),7.2,.4);sfx(stamp(),18.1,.5);sfx(click(),N_(23.395),.32);sfx(click(),N_(23.815),.24)
# voice: clean low end, gentle compression, a little presence, a small dry room
vo=np.zeros((n,2))
for k,a in VO.items():
    x,r=sf.read(f'voice/{L}_{k}.wav');x=resample_poly(x,160,147);x=flt(x,80,'high');x=x+.30*flt(x,(2200,5200),'band',1)+.10*flt(x,(140,260),'band',1)-.35*flt(x,(6200,9500),'band',1);e=np.sqrt(np.maximum(1e-9,flt(x**2,14)));ref=np.percentile(e,90);x*=np.minimum(1.7,(np.maximum(e,ref*.12)/ref)**(-.4));x/=np.sqrt((x[abs(x)>.02]**2).mean())/.17
    f=int(.008*sr);x[:f]*=np.linspace(0,1,f);x[-3*f:]*=np.linspace(1,0,3*f);i=int(a*sr);vo[i:i+len(x)]+=x[:n-i,None]
t=T(1.9);ir=np.stack([flt(rng.normal(size=len(t)),5000)*np.exp(-3.6*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0));conv=lambda b,h:np.stack([fftconvolve(flt(b[:,c],180,'high'),h[:,c])[:n] for c in(0,1)],1)
mus=dry+.7*conv(wet,ir);mus/=np.percentile(abs(mus),99.7);lv=np.clip(np.sqrt(np.maximum(0,flt(vo.mean(1)**2,4)))/.10,0,1);duck=(1-.66*lv)[:,None]
short=ir*np.exp(-9*T(1.9))[:,None];bgd=mus*.43*duck+fx*.75*(1-.45*lv)[:,None];gl=np.ones(n);q=int(W(30.2)*sr);gl[q:]=.75;gl[q-int(.25*sr):q]=np.linspace(1,.75,int(.25*sr));bgd*=gl[:,None] # the end is softer than the film
mix=bgd+vo*1.7+.07*conv(vo,short);mix=np.tanh(mix*(.95 if VO else 1.55));mix/=abs(mix).max()/.9;k=int(1.5*sr);z=int(.12*sr);mix[-k-z:-z]*=(np.cos(np.linspace(0,np.pi/2,k))**1.4)[:,None];mix[-z:]=0 # silence at both ends, so that the loop has no click
z=int(.1*sr);mix[:z]=0;mix[z:z+800]*=np.linspace(0,1,800)[:,None]
wavfile.write(f'mix_{L}.wav',sr,(mix*32767).astype(np.int16))
d=json.load(open(f'dur_{L}.json'))
for k,a in VO.items():i,j=int(a*sr),int((a+d[k])*sr);print(k,f'{a:.2f}-{a+d[k]:.2f}','φωνή πάνω από μουσική %.0f dB'%(20*np.log10(1.7*np.sqrt((vo[i:j]**2).mean())/np.sqrt((bgd[i:j]**2).mean()))))
