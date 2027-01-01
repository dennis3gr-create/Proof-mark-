# The music of the film, and after it the sound of the ending. base = the sound of the earlier 17.5 s film
import numpy as np,wave,sys
EN=len(sys.argv)>1
SR=48000;END=30.5;t=24.95;K=[]
for i,c in enumerate('Check it first.' if EN else 'Έλεγξέ το πρώτα.'):K.append(t);t+=.17 if c==' ' else .07+.022*((i*7)%4)
w=wave.open('intro.base.wav');a=np.frombuffer(w.readframes(1<<30),'<i2').reshape(-1,2)/32768
# six more seconds for the services: the bar from 12 to 14 s three times again, joined on the beat with short crossfades
X_=int(.012*SR);cut=lambda p,q:a[int(p*SR)-X_:int(q*SR)].copy()
def join(p,q):
    f=np.linspace(0,1,X_)[:,None];q=q.copy();p=p.copy();p[-X_:]=p[-X_:]*np.sqrt(1-f)+q[:X_]*np.sqrt(f);return np.concatenate([p,q[X_:]])
head=a[:14*SR];
for _ in range(3):head=join(head,cut(12,14))
a=join(head,cut(14,17.5))
L=int(END*SR);o=np.zeros((L,2));o[:min(len(a),L)]=a[:L];rng=np.random.default_rng(4);tt=np.arange(L)/SR
# a soft pad on the D chord of the music takes over as it fades
env=np.clip((tt-22.4)/1.2,0,1)*np.clip((END-.05-tt)/1.5,0,1);pad=np.zeros((L,2))
for f,g in((73.42,.5),(146.83,1),(220,.7),(293.66,.5),(369.99,.38),(440,.24)):
    for ch,d in((0,-.0016),(1,.0016)):pad[:,ch]+=g*np.sin(2*np.pi*f*(1+d)*tt)*(1+.18*np.sin(2*np.pi*.23*tt+f))
o+=pad*env[:,None]*.05
def add(at,x,g,p=0):
    i=int(at*SR);x=x[:L-i];o[i:i+len(x),0]+=x*g*(1-p*.5);o[i:i+len(x),1]+=x*g*(1+p*.5)
# a soft knock for each tile as it lands and as it turns, and a quiet shaker under both pages
for i in range(4):
    for at,f in((12.1+i*.2,520+i*44),(15.23+i*.1,620+i*50),(18.23+i*.1,720+i*56)):n=int(.09*SR);u=np.arange(n)/SR;add(at,np.sin(2*np.pi*f*u)*np.exp(-u*60),.07,-.5 if i%2==0 else .5)
for i in range(32):
    n=int(.06*SR);u=np.arange(n)/SR;z=rng.normal(size=n);z=z-np.convolve(z,np.ones(5)/5,'same');add(12+i*.25,z*np.exp(-u*80),.035 if i%2 else .018,.3)
# the two pushes of the camera: air that rushes in and falls away
for f0,g in((27.05,.3),(27.95,.2)):
    n=int(.75*SR);u=np.arange(n)/SR-.14;z=rng.normal(size=(n));z=np.convolve(z,np.ones(14)/14,'same');add(f0-.14,z*np.where(u<0,np.exp(u*22),np.exp(-u*8)),g);add(f0,np.sin(2*np.pi*(46*(u+.14)+5*(1-np.exp(-(u+.14)*16))))*np.exp(-(u+.14)*9),g*.9)
# one tick for each letter
for i,k in enumerate(K):
    n=int(.05*SR);u=np.arange(n)/SR;z=rng.normal(size=n);z=z-np.convolve(z,np.ones(9)/9,'same');add(k,z*np.exp(-u*190)+.5*np.sin(2*np.pi*(190+rng.integers(0,50))*u)*np.exp(-u*95),.14,-.4+.04*i)
# the light that fails: a short buzz with each dip, and a bell as the two pictures meet
for f0,g,f in((27.05,.15,587.33),(27.95,.11,880)):
    for d in(0,.17):
        n=int(.13*SR);u=np.arange(n)/SR;b=np.sign(np.sin(2*np.pi*100*u))*.5+rng.normal(size=n)*.5;add(f0+d,np.convolve(b,np.ones(5)/5,'same')*np.minimum(1,u/.004)*np.exp(-u*26),g)
    n=int(2.1*SR);u=np.arange(n)/SR;add(f0+.3,(np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.01*u)*np.exp(-u*3))*np.minimum(1,u/.006)*np.exp(-u*2.4),.12)
o[-int(.15*SR):]*=np.linspace(1,0,int(.15*SR))[:,None];print('peak',abs(o).max(),'typed',round(t,2))
v=wave.open('music-en.wav' if EN else 'music.wav','w');v.setnchannels(2);v.setsampwidth(2);v.setframerate(SR);v.writeframes((np.clip(o,-1,1)*32767).astype('<i2').tobytes())
