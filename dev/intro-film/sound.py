# The music of the film, and after it the sound of the ending. base = the sound of the earlier 17.5 s film
import numpy as np,wave,sys
EN=len(sys.argv)>1
SR=48000;END=20.5;K=[3,4,6,16.7,18]
w=wave.open('intro.base.wav');a=np.frombuffer(w.readframes(1<<30),'<i2').reshape(-1,2)/32768
# the picture is cut from two stretches: source 10.5 to 20.5 s is 0 to 10 s here, source 24 to 29 s is 15 to 20 s
X_=int(.012*SR);cut=lambda p,q:a[int(p*SR)-X_:int(q*SR)].copy()
def join(p,q):
    f=np.linspace(0,1,X_)[:,None];q=q.copy();p=p.copy();p[-X_:]=p[-X_:]*np.sqrt(1-f)+q[:X_]*np.sqrt(f);return np.concatenate([p,q[X_:]])
head=a[int(10.5*SR):14*SR].copy();head[:200]*=np.linspace(0,1,200)[:,None]
for p,e in((12,14),(12,14),(12,14),(12,14),(12,12.5)):head=join(head,cut(p,e))
a=join(head,cut(14,17.5))
L=int(END*SR);o=np.zeros((L,2));o[:min(len(a),L)]=a[:L];rng=np.random.default_rng(4);tt=np.arange(L)/SR
# a soft pad on the D chord of the music takes over as it fades
env=np.clip((tt-13)/1.2,0,1)*np.clip((END-.05-tt)/1.5,0,1);pad=np.zeros((L,2))
for f,g in((73.42,.5),(146.83,1),(220,.7),(293.66,.5),(369.99,.38),(440,.24)):
    for ch,d in((0,-.0016),(1,.0016)):pad[:,ch]+=g*np.sin(2*np.pi*f*(1+d)*tt)*(1+.18*np.sin(2*np.pi*.23*tt+f))
o+=pad*env[:,None]*.05
def add(at,x,g,p=0):
    i=int(at*SR);x=x[:L-i];o[i:i+len(x),0]+=x*g*(1-p*.5);o[i:i+len(x),1]+=x*g*(1+p*.5)
# a soft pop for the box, the paste bubble and each pasted word, a shimmer while it checks, and the parts of the answer
for at,f,g in[(1.56,300,.11),(3.1,640,.1)]+[(4.06+i*.075,520+i*52,.085) for i in range(7)]+[(7.6+i*.045,700-i*30,.05) for i in range(6)]+[(8.4,620,.07),(8.9,880,.09)]:n=int(.1*SR);u=np.arange(n)/SR;add(at,np.sin(2*np.pi*(f*u+40*(1-np.exp(-u*40))/40))*np.exp(-u*45),g)
for i in range(11):n=int(.12*SR);u=np.arange(n)/SR;add(6.25+i*.1,np.sin(2*np.pi*(880+i*70)*u)*np.exp(-u*40),.032,np.sin(i*1.3))
n=int(.55*SR);u=np.arange(n)/SR;add(7.5,np.sin(2*np.pi*(52*u+7*(1-np.exp(-u*22))))*np.exp(-u*7),.38)
for i in range(48):
    n=int(.06*SR);u=np.arange(n)/SR;z=rng.normal(size=n);z=z-np.convolve(z,np.ones(5)/5,'same');add(1.5+i*.25,z*np.exp(-u*80),.035 if i%2 else .018,.3)
# the two pushes of the camera: air that rushes in and falls away
for f0,g in((7.5,.28),(10.1,.16),(12.1,.2),(16.7,.3),(18,.2)):
    n=int(.75*SR);u=np.arange(n)/SR-.14;z=rng.normal(size=(n));z=np.convolve(z,np.ones(14)/14,'same');add(f0-.14,z*np.where(u<0,np.exp(u*22),np.exp(-u*8)),g);add(f0,np.sin(2*np.pi*(46*(u+.14)+5*(1-np.exp(-(u+.14)*16))))*np.exp(-(u+.14)*9),g*.9)
# the mouse: press and release
for k in K:
    for d,f,v in((-.02,2100,.3),(.075,2900,.17)):
        n=int(.03*SR);u=np.arange(n)/SR;z=rng.normal(size=n);z=z-np.convolve(z,np.ones(7)/7,'same');add(k+d,(z*.7+np.sin(2*np.pi*f*u))*np.exp(-u*260),v)
# the light that fails: a short buzz with each dip, and a bell as the two pictures meet
for f0,g,f in((16.7,.15,587.33),(18,.11,880)):
    for d in(0,.17):
        n=int(.13*SR);u=np.arange(n)/SR;b=np.sign(np.sin(2*np.pi*100*u))*.5+rng.normal(size=n)*.5;add(f0+d,np.convolve(b,np.ones(5)/5,'same')*np.minimum(1,u/.004)*np.exp(-u*26),g)
    n=int(2.1*SR);u=np.arange(n)/SR;add(f0+.3,(np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.01*u)*np.exp(-u*3))*np.minimum(1,u/.006)*np.exp(-u*2.4),.12)
# phishing: a pop for each tile, a swipe as it is crossed out, and a stamp
for at,f in((10.36,440),(10.52,587)):n=int(.14*SR);u=np.arange(n)/SR;add(at,np.sin(2*np.pi*(f*u+50*(1-np.exp(-u*40))/40))*np.exp(-u*34),.12)
for at in(11.08,11.22):
    n=int(.18*SR);u=np.arange(n)/SR;z=rng.normal(size=n);z=z-np.convolve(z,np.ones(9)/9,'same');add(at,z*np.sin(np.pi*u/.18)**2,.12);n=int(.25*SR);u=np.arange(n)/SR;add(at+.16,np.sin(2*np.pi*(70*u+5*(1-np.exp(-u*30))))*np.exp(-u*16),.3)
# the number: a tick for each digit as the counter stops, and two short rings
for i in range(5):
    for k in range(4):n=int(.05*SR);u=np.arange(n)/SR;add(12.25+i*.07+k*.075,np.sin(2*np.pi*(900+i*60)*u)*np.exp(-u*110),.06,-.4+i*.2)
for f0 in(13.25,14):n=int(.6*SR);u=np.arange(n)/SR;add(f0,(np.sin(2*np.pi*587.33*u)+np.sin(2*np.pi*739.99*u))*(.5+.5*np.sign(np.sin(2*np.pi*16*u)))*np.sin(np.pi*u/.6),.05)
# the way out: air that is pulled in and lets go as the circles fly apart
n=int(.62*SR);u=np.arange(n)/SR;z=rng.normal(size=n);z=np.convolve(z,np.ones(12)/12,'same');add(19.86,z*np.where(u<.34,(u/.34)**2,np.exp(-(u-.34)*9)),.3)
o[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))[:,None];o*=.89/abs(o).max()
v=wave.open('music-en.wav' if EN else 'music.wav','w');v.setnchannels(2);v.setsampwidth(2);v.setframerate(SR);v.writeframes((np.clip(o,-1,1)*32767).astype('<i2').tobytes())
