# Original score: 120 bpm, synthesised from scratch
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
sr=48000;D=8.8;n=int(sr*D);mix=np.zeros((n,2));rng=np.random.default_rng(7)
def flt(x,f,k='low'):return sosfilt(butter(2,f,k,fs=sr,output='sos'),x)
def add(x,t,g=1,pan=0):
    i=int(t*sr);x=x[:max(0,n-i)];mix[i:i+len(x),0]+=x*g*(1-max(0,pan));mix[i:i+len(x),1]+=x*g*(1+min(0,pan))
T=lambda d:np.arange(int(d*sr))/sr
def kick(d=.42,drive=3.5):
    t=T(d);return np.tanh(drive*np.sin(2*np.pi*(46*t+ (170/28)*(1-np.exp(-28*t))))*np.exp(-6*t))
def snare():
    t=T(.25);return np.tanh(2*(flt(rng.normal(size=len(t)),1400,'high')*np.exp(-17*t)*.7+np.sin(2*np.pi*190*t)*np.exp(-24*t)*.8))
def hat(d=.05):
    t=T(d);return flt(rng.normal(size=len(t)),7500,'high')*np.exp(-t*70)
def bass(f,d):
    t=T(d);x=sum(((f*k*t)%1)*2-1 for k in(1,1.007,.993));x=np.tanh(2.2*flt(x,(300,900)[f>50]));return x*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def boom(d=1.6):
    t=T(d);return np.tanh(3*np.sin(2*np.pi*(34*t+12*(1-np.exp(-9*t))))*np.exp(-2.4*t))+flt(rng.normal(size=len(t)),2600)*np.exp(-9*t)*.9
def whoosh(d,up=True):
    t=T(d);x=rng.normal(size=len(t));e=(t/d)**2.6 if up else (1-t/d)**2.6;return (flt(x,(700,5000),'band'))*e
# racing section
for i in range(12):add(kick(.24),.25*i,.5+.03*i)
for i in range(24):add(hat(),.125*i,.35 if i%2 else .2,(-.4,.4)[i%2])
for i in range(12):add(bass((41.2,41.2,49,41.2,55,49)[i%6],.22),.25*i,.24)
for t in(.5,1.5,2.5):add(snare(),t,.55)
add(whoosh(1),0,.35);add(boom(.9),1,.7);add(whoosh(.35),1.2,.5);add(whoosh(1.0),1.85,.6)
t=T(1.2);add(np.sin(2*np.pi*(300*t+420*t*t))*(t/1.2)**2,1.62,.13)
# tape stop: the race is pulled to a halt just before 3.0
a,b=int(2.72*sr),int(3*sr);L=b-a;p=np.linspace(0,1,L);src=mix[a:b].copy();idx=(L*(p-p**2/2)).astype(int);mix[a:b]=src[idx]*((1-p)**.5)[:,None];mix[b:]*=0
# the stop
add(boom(1.4),3,1.05);add(snare(),3,.6);add(kick(.3),3.25,.8);add(boom(1.5),3.5,1.15);add(snare(),3.5,.8)
for i,t0 in enumerate((4,4.125,4.25)):add(kick(.2),t0,.6)
add(whoosh(.45),4.05,.5)
for t0 in(4.5,4.75,5.0):add(kick(.24),t0,.95);add(snare(),t0,.55);add(bass(41.2,.2),t0,.3);add(hat(),t0+.125,.4)
add(boom(1),5.25,1);add(snare(),5.25,.6);add(whoosh(.6),5.5,.75)
# logo: two hits, electric flicker, deep tail
add(boom(2.4),6.1,1.15);add(boom(1.4),6.5,.85);add(whoosh(.3),6.24,.6)
hs=lambda x:(np.sin(x*127.1)*43758.5453)%1
for f in range(20):
    u=f/15
    if u<1.35 and hs(f*3.7+2)>=.25+u*.55:
        t=T(.05);add((np.sign(np.sin(2*np.pi*100*t))*.4+flt(rng.normal(size=len(t)),3000,'high')*.5)*np.exp(-t*25),6.1+u,.3,(-.5,.5)[f%2])
t=T(2.6);e=np.minimum(1,t*3)*np.exp(-1.1*t);add(sum(np.sin(2*np.pi*f*t)for f in(82.4,123.5,164.8,246.9))*e,6.2,.1)
t=T(.9);add(np.sin(2*np.pi*1318.5*t)*np.exp(-5*t),7.15,.14)
mix=np.tanh(mix*1.05);mix/=abs(mix).max()/.89;k=int(.3*sr);mix[-k:]*=np.linspace(1,0,k)[:,None]
wavfile.write('music.wav',sr,(mix*32767).astype(np.int16))
