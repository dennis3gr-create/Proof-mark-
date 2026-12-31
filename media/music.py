# Original score: epic, orchestral, 120 bpm. Synthesised from scratch, no samples.
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=13.0;n=int(sr*D);dry=np.zeros((n,2));wet=np.zeros((n,2));rng=np.random.default_rng(11)
def flt(x,f,k='low',o=2):return sosfilt(butter(o,f,k,fs=sr,output='sos'),x)
def add(x,t,g=1,pan=0,send=.35):
    i=int(t*sr);x=x[:max(0,n-i)];l,r=np.cos((pan+1)*np.pi/4)*1.41,np.sin((pan+1)*np.pi/4)*1.41
    for b,a in((dry,1),(wet,send)):b[i:i+len(x),0]+=x*g*l*a;b[i:i+len(x),1]+=x*g*r*a
T=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def saw(f,t,v=(-.10,-.05,0,.06,.11)):return sum(((f*2**(c/12)*t+rng.random())%1)*2-1 for c in v)/len(v)
def env(t,d,a,r):return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,d-t)/r)
def strings(m,d,a=.25,r=.3,cut=2600):t=T(d);return flt(saw(hz(m),t),cut)*env(t,d,a,r)*(1+.05*np.sin(2*np.pi*5.3*t+m))
def spic(m,d=.16):t=T(d);return flt(saw(hz(m),t),3200)*np.exp(-15*t)*np.minimum(1,t*400)
def brass(m,d,a=.05,r=.3):
    t=T(d);x=saw(hz(m),t,(-.05,0,.05));o=env(t,d,a,r);return flt(x,700)*o*.7+flt(x,2600)*o*np.exp(-2.2*t)*.8
def choir(m,d,a=.5,r=.8):
    t=T(d);x=saw(hz(m),t*(1+0)+.0006*np.sin(2*np.pi*5*t));return(flt(x,(500,900),'band')+.6*flt(x,(1000,1400),'band')+.25*flt(x,(2500,3100),'band'))*env(t,d,a,r)*1.8
def taiko(d=1.1,f=58):
    t=T(d);return np.sin(2*np.pi*(f*t+5*(1-np.exp(-22*t))))*np.exp(-4.6*t)+flt(rng.normal(size=len(t)),900)*np.exp(-30*t)*1.3
def sub(d=2.2):t=T(d);return np.sin(2*np.pi*(36.7*t+6*(1-np.exp(-7*t))))*np.exp(-1.7*t)
def cym(d=2.4):t=T(d);return flt(rng.normal(size=len(t)),4500,'high')*np.exp(-2.2*t)*np.minimum(1,t*300)
def swell(d):t=T(d);return flt(rng.normal(size=len(t)),(900,6500),'band')*(t/d)**3
def hit(t,ch,d,g=1):
    add(taiko(),t,.95*g);add(sub(),t,.6*g,send=.1);add(cym(1.6),t,.1*g)
    for i,m in enumerate(ch):add(brass(m,d),t,.3*g,(-.3,.3,-.15,.15)[i%4])
Dm,Bb,C,F,A,DD=(38,50,57,62,65),(34,46,53,58,62),(36,48,55,60,64),(41,53,57,60,65),(33,45,52,57,61,64),(26,38,50,57,62,66,69)
# the lie runs: driving strings over a widening pad
for t0,ch in((0,Dm),(1,Bb),(2,C)):
    for i,m in enumerate(ch):add(strings(m,1.12,.12 if t0 else .02,.14),t0,.1+.03*t0,(-.5,.5,-.25,.25,0)[i])
    up=ch[2:]
    for k in range(8):m=up[(0,1,2,1)[k%4]]+12;add(spic(m),t0+k*.125,.34+.05*t0,-.35);add(spic(m-12),t0+k*.125,.3,.35)
for t0,g in((0,.7),(.5,.35),(.75,.4),(1,.8),(1.5,.75),(1.75,.4),(2,.7),(2.25,.4),(2.5,.6),(2.625,.45),(2.75,.65),(2.875,.75)):add(taiko(.7,64),t0,g*.7,.1)
add(swell(1.3),1.68,.3)
# we stop it: full orchestra
hit(3,Bb,.5,1);add(taiko(.6,70),3.25,.55);hit(3.5,F,.55,1.05)
for i,m in enumerate(C):add(brass(m,.5,.12),4,.24,(-.3,.3,0)[i%3])
for t0,g in((4,.6),(4.125,.45),(4.25,.6),(4.375,.7)):add(taiko(.6,66),t0,g)
for t0,ch in((4.5,Dm),(4.75,C),(5,Bb)):hit(t0,ch,.24,.75)
hit(5.25,A,.9,.95)
for k in range(7):add(spic((57,61,64,69,73,76,81)[k]+0),5.25+k*.118,.36,(-.3,.3)[k%2])
add(swell(.95),5.15,.42)
# logo: arrival on D major, choir and brass held under the line
hit(6.1,DD,1.7,1.05);add(taiko(1.2,52),6.5,.85);add(cym(3.2),6.1,.13)
for i,m in enumerate(DD[2:]):
    p=(-.5,.5,-.25,.25,0)[i];add(strings(m+12,6.6,.15,1.8,3400),6.1,.13,p);add(choir(m,6.6,.35,1.8),6.1,.34,-p)
for i,(t0,m) in enumerate(((6.5,69),(7.0,74),(7.5,78),(8.0,76),(8.5,74),(9.0,76),(9.8,78),(10.8,81))):add(brass(m,1.9 if i==7 else 1.0 if i==6 else .7,.06,1.1 if i==7 else .25),t0,.3,.1)
for t0,ch in((7.5,(31,43,50,59,62)),(8.5,(33,45,52,57,64))):
    for i,c in enumerate(ch):add(strings(c,1.15,.2,.3),t0,.15,(-.5,.5,-.25,.25,0)[i])
    add(taiko(1.2,54),t0,.45)
for k in range(8):add(taiko(.6,64),9.3+k*.0625,.12+.05*k,.1)
hit(9.8,DD,2.6,.8);add(cym(3),9.8,.12)
# faint electric ticks with the picture's flicker
hs=lambda x:(np.sin(x*127.1)*43758.5453)%1
for f in range(20):
    u=f/15
    if u<1.35 and hs(f*3.7+2)>=.25+u*.55:t=T(.04);add(flt(rng.normal(size=len(t)),3500,'high')*np.exp(-t*70),6.1+u,.09,(-.5,.5)[f%2])
# sound effects, in the outro only (from 6.1 s), on their own bus so they stay clear of the hall. GL matches the glitch bursts in film.html
GL=[[6.1,.14,.42],[6.5,.1,.36],[7.2,.07,.3],[9.83,.1,.34],[11.75,.12,.36]]
fx=np.zeros((n,2))
def sfx(x,t,g=1,pan=0):
    i=int(t*sr);x=x[:max(0,n-i)];fx[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.41;fx[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.41
def crush(d,s):  # stuttering digital burst: held noise and detuned squares, chopped in 1/60 s grains
    t=T(d);h=11+s%4*9;x=np.repeat(rng.uniform(-1,1,len(t)//h+1),h)[:len(t)];st=(t*60).astype(int)
    f=np.array([90,1400,320,2600,180,900,4200,60])[(st*5+s)%8];x=.55*x+.45*np.sign(np.sin(2*np.pi*f*t));return flt(np.round(x*5)/5*(hs(st*3.1+s)>.28),7500)*np.minimum(1,(d-t)*200)
def whoosh(d,up=.7):  # air passing: band sweeps while the level peaks at `up`
    t=T(d);p=t/d;x=rng.normal(size=len(t));lo,mi,hi=flt(x,(200,700),'band'),flt(x,(700,2200),'band'),flt(x,(2200,7000),'band');e=np.where(p<up,(p/up)**2.5,((1-p)/(1-up))**1.5);return(lo*(1-p)+mi*(1-abs(2*p-1))+hi*p)*e
def zap(d=.35):t=T(d);return np.sin(2*np.pi*(2400*np.exp(-9*t)+70)*t)*np.exp(-9*t)
def reverse(d):t=T(d);return flt(rng.normal(size=len(t)),3500,'high')*(t/d)**4
def click():t=T(.09);return(flt(rng.normal(size=len(t)),(1800,6000),'band')*np.exp(-160*t)+.5*np.sin(2*np.pi*1900*t)*np.exp(-90*t))+np.roll(.6*np.sin(2*np.pi*1300*t)*np.exp(-120*t),int(.045*sr))*(t>.045)
for i,(a,d,g) in enumerate(GL):sfx(crush(d,i),a,.3*g,(-.45,.45)[i%2])
for a,d,g,p in((6.1,.4,.5,-.2),(6.42,.45,.55,.2),(7.45,.45,.7,.6),(7.85,.3,.45,-.5),(8.15,.3,.45,.5),(8.45,.3,.45,-.5),(8.85,.4,.6,.5),(9.15,.4,.6,-.5),(10.5,.3,.3,-.3)):sfx(whoosh(d,.5),a,g,p)
sfx(zap(.6),6.1,.26);sfx(zap(.5),6.5,.2);sfx(click(),CK:=9.8,1.3)
for a,d in((10.2,.4),(10.8,.45)):  # pen strokes under the pointer
    t=T(d);sfx(flt(rng.normal(size=len(t)),(2200,6500),'band')*(.55+.45*np.sin(2*np.pi*19*t))*env(t,d,.03,.08),a,.16)
t=T(.4);sfx((np.sin(2*np.pi*50*t)+.6*np.sign(np.sin(2*np.pi*100*t)))*(hs((t*15).astype(int)*3.7+2)>.45)*.5,6.15,.16)  # neon hum
# hall
t=T(2.6);ir=np.stack([flt(rng.normal(size=len(t)),5200)*np.exp(-2.6*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0))
w=np.stack([fftconvolve(flt(wet[:,c],140,'high'),ir[:,c])[:n] for c in(0,1)],1)
mix=dry+.75*w;mix/=np.percentile(abs(mix),99.7);mix=mix*.9+fx;mix=np.tanh(mix*.95);mix/=abs(mix).max()/.88;k=int(.55*sr);mix[-k:]*=(np.linspace(1,0,k)**1.5)[:,None]
wavfile.write('music.wav',sr,(mix*32767).astype(np.int16))
for a in np.arange(0,13,.5):print(f'{a:.1f}:{np.sqrt((mix[int(a*sr):int((a+.5)*sr)]**2).mean()):.2f}',end=' ')
