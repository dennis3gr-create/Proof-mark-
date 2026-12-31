# Sound of the New Year sketch: young voices, an alien, a trap-style beat, fireworks. All synthesised.
import numpy as np,json
from scipy.signal import resample_poly
import soundfile as sf
src=open('/home/claude/proof-mark-/media/music.py').read();exec(src.split('# the lie runs')[0].replace('D=13.0','D=30.4'))
exec("hs=lambda x:(np.sin(x*127.1)*43758.5453)%1\n"+src[src.index('fx=np.zeros'):src.index('for i,(a,d,g) in enumerate(GL)')])
S=json.loads(open('t.js').read().split('TM=')[1].split(',DU=')[0]);DU=json.load(open('dur.json'));CARD,BOOM,LOGO=14.25,24.35,26.35
vo=np.zeros((n,2));room=np.zeros((n,2))
for k,t in S.items():
    x,r=sf.read(f'voice/{k}.wav');x=resample_poly(x,160,147);x=flt(x,90,'high');x=x+.35*flt(x,3200,'high',1);e=np.sqrt(np.maximum(1e-9,flt(x**2,16)));ref=np.percentile(e,90);x*=np.minimum(1.6,(np.maximum(e,ref*.12)/ref)**(-.35));x/=np.sqrt((x[abs(x)>.02]**2).mean())/.17
    f=int(.008*sr);x[:f]*=np.linspace(0,1,f);x[-3*f:]*=np.linspace(1,0,3*f);p={'m':-.22,'u':.0,'w':.2,'c':0}[k[0]]
    if k in('w4','w5'):p=0
    i=int(t*sr);x=x[:n-i]
    for c,g in((0,np.cos((p+1)*np.pi/4)*1.41),(1,np.sin((p+1)*np.pi/4)*1.41)):vo[i:i+len(x),c]+=x*g;room[i:i+len(x),c]+=x*g*(2.6 if k[0]=='u' else 1)
def ther(ms,d):
    t=T(d);m=np.interp(np.linspace(0,len(ms)-1,len(t)),range(len(ms)),ms);f=hz(m+.3*np.sin(2*np.pi*5.6*t));ph=2*np.pi*np.cumsum(f)/sr;return(np.sin(ph)+.22*np.sin(2*ph))*env(t,d,.12,.3)
def bell(m,d=.5):t=T(d);return(np.sin(2*np.pi*hz(m)*t)+.5*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-12*t))*np.exp(-7*t)
def kick():t=T(.35);return np.sin(2*np.pi*(48*t+5.5*(1-np.exp(-32*t))))*np.exp(-9*t)
def b808(m,d):t=T(d);return np.tanh(1.8*np.sin(2*np.pi*(hz(m)*t+1.2*(1-np.exp(-30*t)))))*env(t,d,.004,.08)*np.exp(-1.6*t)
def clap():t=T(.22);return flt(rng.normal(size=len(t)),(900,5200),'band')*(np.exp(-26*t)+.7*(t>.012)*np.exp(-60*(t-.012)))
def hat(d=.05):t=T(d);return flt(rng.normal(size=len(t)),7500,'high')*np.exp(-t*3.2/d)
B=.4;g0=21.95
def groove(a,b,full=1,g=1):
    k=int(np.ceil((a-g0)/B-1e-6));
    while g0+k*B<b-.05:
        t0=g0+k*B;s=k%8
        if s in(0,3,6):add(kick(),t0,.75*g,send=.05)
        if s in(2,6) or(s==4 and full>1):add(clap(),t0,.32*g,.05,.3)
        if s in(0,3):add(b808((38,34,36,33)[(k//8)%4],.75),t0,.42*g,send=0)
        for j in range(2):add(hat(),t0+j*B/2,.10*g,(-.3,.3)[j])
        if s==7:
            for j in range(4):add(hat(.03),t0+j*B/4,.09*g,.3)
        m=(62,None,65,69,None,68,65,None)[s]
        if m and full:add(bell(m+12),t0,.13*g,(-.35,.35)[k%2],.5)
        k+=1
for i,m in enumerate((38,50,57,65)):add(strings(m,2.9,.4,.5,1500),0,.1,(-.5,.5,-.25,.25)[i])
add(ther((74,77,76,73,74),2.4),.2,.08,.1,.7);groove(2.95,8.35);add(swell(.7),7.75,.2)
add(ther((74,70,69),1.2),9.2,.05,.2,.7);groove(10.35,CARD-.1,1,.85)
add(taiko(1.2,50),CARD,.8);add(cym(1.2),CARD,.07)
for i in range(16):add(bell((74,78,81,86)[i%4],.2),CARD+.1+i*.12,.09+.005*i,(-.3,.3)[i%2],.3)
add(swell(.6),15.4,.3);hit(S['w2']-.05,(38,50,57,62),.4,.7);groove(S['w2']+DU['w2b']-.05,20.2,1,.75)
add(ther((69,66,61),.9),20.5,.06,.2,.7)
for i,t0 in enumerate((21.95,22.75,23.55)):add(taiko(1,54+6*i),t0,.9);add(sub(.7),t0,.4,send=.05);add(clap(),t0,.3);[add(hat(.04),t0+j*.1,.07+.02*i,(-.3,.3)[j%2]) for j in range(8)]
t=T(2.35);f=np.geomspace(140,1250,len(t));add(flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),2600)*(t/2.35)**2,21.95,.10);add(swell(1.0),23.35,.45)
hit(BOOM,(26,38,50,57,62,66,69),1.9,1.0);groove(BOOM,29.2,2,.95)
for i,m in enumerate((50,57,62,66,69)):add(strings(m+12,5.4,.05,1.4,3200),BOOM,.07,(-.5,.5,-.25,.25,0)[i])
for i,m in enumerate((74,78,81,86,81,78,81,86,90,86)):add(bell(m,.6),BOOM+i*.2,.15,(-.4,.4)[i%2],.5)
hit(LOGO+.72,(26,38,50,57,62,66,69),1.5,.6)
def ufo(d,f=150):t=T(d);return(np.sin(2*np.pi*(f*t+3.4*np.sin(2*np.pi*4.2*t)))+.5*np.sin(2*np.pi*(f*1.5*t+.8*np.sin(2*np.pi*6.1*t))))*env(t,d,.3,.4)
def slide(a,b,d):t=T(d);f=np.geomspace(a,b,len(t));return np.sin(2*np.pi*np.cumsum(f)/sr)*env(t,d,.02,.08)
def fwk():t=T(1.5);x=rng.normal(size=len(t));return flt(x,500)*np.exp(-16*t)*1.6+flt(x,3000,'high')*(rng.random(len(t))>.985)*np.exp(-2.6*t)*2.2*(t>.08)
sfx(slide(1900,420,.7),.02,.10);sfx(ufo(2.8),.1,.05)
for a in(.6,2.2,4.4,6.9,9.6,12.4,18.2):sfx(fwk(),a,.10,rng.uniform(-.7,.7))
for a,b_ in((3.0,(1200,1600,1400)),(10.5,(1500,1300)),(20.25,(1300,900,700))):
    for i,f in enumerate(b_):sfx(slide(f,f*1.1,.06),a-.24+i*.08,.08)
sfx(zap(.4),S['u1']+DU['u1']*.7,.22);sfx(slide(300,900,.3),S['u1b']+.7,.07)
sfx(slide(1600,300,.42),S['m2']+DU['m2b']+.25,.09,-.4);sfx(click(),S['m2']+DU['m2b']+.66,.9,-.4);sfx(slide(2400,3200,.12),S['m2']+DU['m2b']+.72,.06,-.4)
sfx(whoosh(.4,.5),CARD-.15,.45)
for i in range(18):sfx(click()*.5,CARD+.22+i*.041,.32+.15*hs(i))
sfx(click(),CARD+1.2,1);sfx(crush(.1,2),S['w2']-.05,.22)
sfx(slide(500,3400,.6),S['u3']+1.15,.11,.5);sfx(whoosh(.6,.4),S['u3']+1.12,.5,.5)
for i in range(13):sfx(fwk(),BOOM+i*.31+hs(i)*.1,.26*(1-.04*i),(-.7,.7,0)[i%3])
sfx(slide(700,2600,.4),BOOM-.45,.10);sfx(whoosh(.6,.8),LOGO+.05,.5);sfx(zap(.5),LOGO+.72,.14);sfx(ufo(1.2,240),S['w5']+.55,.05,.4);sfx(slide(500,1150,.3),S['w5']+.55,.07,.4)
t=T(2.2);ir=np.stack([flt(rng.normal(size=len(t)),5000)*np.exp(-3*t) for _ in'lr'],1);ir/=np.sqrt((ir**2).sum(0))
w=np.stack([fftconvolve(flt(wet[:,c],160,'high'),ir[:,c])[:n] for c in(0,1)],1);rm=np.stack([fftconvolve(flt(room[:,c],300,'high'),ir[:,c]*np.exp(-6*t))[:n] for c in(0,1)],1)
mus=dry+.6*w;mus/=np.percentile(abs(mus),99.7)
lv=np.clip(np.sqrt(np.maximum(0,flt(vo.mean(1)**2,5)))/.10,0,1);duck=(1-.76*lv)[:,None]
mix=mus*.62*duck+fx*.85*(1-.45*lv)[:,None]+vo*1.95+rm*.10
mix=np.tanh(mix*.95);mix/=abs(mix).max()/.9;k=int(.5*sr);mix[-k:]*=(np.linspace(1,0,k)**1.5)[:,None];wavfile.write('mix.wav',sr,(mix*32767).astype(np.int16))
