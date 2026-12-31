# Sound of the 21 s spot: voice (with a telephone effect in the first part), ringing phone, score. Run before shoot.py.
import numpy as np,json,re
from scipy.signal import resample_poly
src=open('../music.py').read().split('# the lie runs')[0].replace('D=13.0','D=21.0');exec(src)
T0=dict(ring=0.0,pick=1.55,p1=1.8,p2=3.95,hang=6.25,c1b=7.0,c23=9.3,c4=12.0,c5=15.3,logo=17.35,c6=17.75,end=21.0)
def load(k):
    r,x=wavfile.read(f'voice/{k}.wav');x=x.astype(float)/32768;x=resample_poly(x,sr//r,1);x=x/np.percentile(abs(x),99.5)*.8;f=int(.012*sr);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
def comp(x,th=.25,ra=3.5):
    e=np.sqrt(np.maximum(1e-9,flt(x**2,18)));return x*np.minimum(1,(np.maximum(e,1e-4)/th)**(1/ra-1))*1.5
vo=np.zeros(n);phone=np.zeros(n)
def put(b,x,t,g=1):i=int(t*sr);x=x[:n-i];b[i:i+len(x)]+=x*g
durs={}
for k in('p1','p2','c1b','c23','c4','c5','c6'):
    x=load(k);durs[k]=len(x)/sr
    if k[0]=='p': # telephone: narrow band, carbon-mic distortion, a little digital grit
        y=flt(flt(x,(420,2900),'band',4)*1.0,1100,'high',1)*.8+flt(x,(420,2900),'band',4);y=np.tanh(3.4*y/np.percentile(abs(y),99.5))*.62;y=np.repeat(y[::6],6)[:len(y)];y=flt(y,(380,3300),'band',4);put(phone,y,T0[k],1.0)
    else: # close microphone: low cut, presence, air rebuilt above the 8 kHz the voice was made in
        y=flt(x,85,'high');air=flt(np.tanh(6*flt(y,(3000,7500),'band')),7000,'high');y=comp(y+.35*flt(y,(2500,6000),'band')+.05*air);put(vo,y,T0[k],.95)
a,b=int(T0['pick']*sr),int(T0['hang']*sr);line=flt(rng.normal(size=n),(500,2800),'band')*.02+.012*np.sin(2*np.pi*100*np.arange(n)/sr);pops=(rng.random(n)>.99993)*rng.normal(size=n);line+=flt(pops,(600,3000),'band')*1.2
line[:a]=0;line[b:]=0;phone+=line
fx=np.zeros(n)
# a mechanical bell: two gongs struck 22 times a second
def bell(d):
    t=T(d);st=(t*22)%1;x=sum(g*np.sin(2*np.pi*f*t) for f,g in((1180,1),(1490,.9),(2870,.5),(3640,.45),(5210,.25),(7100,.12)));return x*(.35+.65*np.exp(-5*st))*np.minimum(1,t*80)*np.minimum(1,(d-t)*9+.0)
put(fx,bell(.62),.05,.13);put(fx,bell(.62),.85,.13)
def clunk():t=T(.16);return flt(rng.normal(size=len(t)),(300,2600),'band')*np.exp(-55*t)+.8*np.sin(2*np.pi*150*t)*np.exp(-38*t)+np.roll(flt(rng.normal(size=len(t)),(900,4000),'band')*np.exp(-120*t),int(.05*sr))*(t>.05)*.8
put(fx,clunk(),T0['pick']-.03,.75);put(fx,clunk(),T0['hang'],1.0)
for i in range(2):t=T(.17);put(fx,np.sin(2*np.pi*425*t)*env(t,.17,.006,.01),T0['hang']+.2+i*.3,.09)
# score
def add2(*a,**k):add(*a,**k)
for k in range(8):add(taiko(.7,46),1.55+k*.6,.26,send=.5)
for k in range(36):add(spic(38+(k%8==6)*1,.12),1.6+k*.13,.13+.004*k,(-.4,.4)[k%2])
add(strings(38,4.8,1.2,.12,900),1.5,.16);add(strings(39,2.3,.9,.08,900),3.95,.13,.4);add(swell(1.5),4.75,.34)
hit(7.0,(38,50),.35,.5)
t1=T0['c23'];hit(t1-.06,Dm,.5,.8)
for t0,ch in((t1,Dm),(t1+.6,Bb)):
    for i,m in enumerate(ch):add(strings(m,.7,.05,.14),t0,.12,(-.5,.5,-.25,.25,0)[i%5])
for k in range(10):add(spic((57,62,65,62)[k%4]+12),t1+k*.125,.26,(-.35,.35)[k%2])
_x=load('c23');_e=np.sqrt(np.maximum(0,flt(_x**2,25)));stop=t1+(len(_x)//4+int(np.argmin(_e[len(_x)//4:3*len(_x)//4])))/sr+.04;hit(stop,F,.6,1.05);add(taiko(.6,70),stop+.5,.6);add(taiko(.6,70),stop+.75,.7)
bar=((T0['c4'],Bb),(T0['c4']+1.6,C),(T0['c5'],F),(T0['c5']+1.0,A))
for (t0,ch),d in zip(bar,(1.65,1.7,1.05,1.05)):
    for i,m in enumerate(ch):add(strings(m,d+.1,.1,.2),t0,.1,(-.5,.5,-.25,.25,0)[i%5])
    add(taiko(.8,60),t0,.5);add(sub(1.2),t0,.3,send=.1)
    for k in range(int(d/.2)):add(spic(ch[2+(k*2)%3]+12,.14),t0+k*.2,.2,(-.35,.35)[k%2]);
    for k in range(int(d/.4)):add(taiko(.4,72),t0+.2+k*.4,.2,.2)
hit(T0['c5']-.05,F,.4,.6);add(swell(1.1),T0['logo']-1.1,.4)
L=T0['logo'];hit(L,DD,1.7,1.0);add(cym(3),L,.12)
for i,m in enumerate(DD[2:]):p=(-.5,.5,-.25,.25,0)[i%5];add(strings(m+12,3.6,.12,1.6,3400),L,.12,p);add(choir(m,3.6,.3,1.6),L,.3,-p)
for t0,m in((L+.45,69),(L+.9,74),(L+1.35,78),(L+1.8,81)):add(brass(m,1.4 if m==81 else .5,.06,.7 if m==81 else .2),t0,.26,.1)
t=T(2.4);ir=np.stack([flt(rng.normal(size=len(t)),5200)*np.exp(-2.8*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0))
w=np.stack([fftconvolve(flt(wet[:,c],140,'high'),ir[:,c])[:n] for c in(0,1)],1);mus=dry+.7*w;mus/=np.percentile(abs(mus),99.7)
g=np.sqrt(np.maximum(0,flt((vo**2+phone**2),6)));duck=1/(1+7*np.minimum(1,g/.12)*.55);mus*=duck[:,None]*.62
room=np.stack([fftconvolve(vo,ir[:,c])[:n] for c in(0,1)],1)
mix=mus+(vo*.95)[:,None]+.07*room+(phone*.62)[:,None]+fx[:,None]
c=int((T0['hang']+.02)*sr);cut=np.ones(n);cut[c:c+int(.7*sr)]=.0;s_=np.ones(n);s_=np.minimum(1,flt(cut,40));mix-=mus*(1-s_)[:,None]  # the music stops dead when the phone is put down
mix=np.tanh(mix*1.05);mix/=abs(mix).max()/.9;k=int(.5*sr);mix[-k:]*=(np.linspace(1,0,k)**1.5)[:,None]
wavfile.write('spot.wav',sr,(mix*32767).astype(np.int16))
hop=sr//30;v=vo+phone*1.0;E=[round(float(np.sqrt((v[i*hop:(i+1)*hop]**2).mean())),3) for i in range(630)]
x=load('c23');e=np.sqrt(np.maximum(0,flt(x**2,25)));mid=len(x)//4,3*len(x)//4;gap=(mid[0]+int(np.argmin(e[mid[0]:mid[1]])))/sr
json.dump(dict(t=T0,d=durs,gap=gap),open('t.json','w'));open('t.js','w').write(f'const TM={json.dumps(T0)},DU={json.dumps(durs)},GAP={gap},EV={E};')
print(durs,'gap',gap,'stop at',stop)
rms=lambda z:np.sqrt((z**2).mean()+1e-12)
for k in durs:
    i=int(T0[k]*sr);j=i+int(durs[k]*sr);vv=(vo*.95+phone*.62)[i:j];mm=(mus*s_[:,None])[i:j].mean(1);print(k,f'{T0[k]:.2f}-{T0[k]+durs[k]:.2f}','voice/music dB',round(20*np.log10(rms(vv)/rms(mm)),1))
