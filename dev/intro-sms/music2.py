import numpy as np,re
from scipy.io import wavfile
src=open('/home/claude/intro/music.py').read().split('# racing section')[0].replace('D=8.8','D=4.5');exec(src)
for i in range(18):add(hat(),.25*i,.3,(-.4,.4)[i%2])
for i in range(9):
    add(kick(.24),.5*i,.75);add(bass((41.2,41.2,49,41.2,55,49)[i%6],.22),.5*i,.3);add(bass(41.2,.2),.5*i+.25,.2)
def buzz(d):
    t=T(d);return np.sign(np.sin(2*np.pi*155*t))*.35*(.6+.4*np.sin(2*np.pi*31*t))*np.minimum(1,t*80)*np.minimum(1,(d-t)*80)
add(boom(1.1),0,1);add(snare(),0,.6);add(flt(buzz(.22),900),.5,.55);add(flt(buzz(.2),900),.85,.55)
for f,t0 in((1046.5,1.5),(1568,1.6)):
    t=T(.5);add(np.sin(2*np.pi*f*t)*np.exp(-7*t),t0,.22)
add(snare(),1.5,.6);add(boom(.8),1.5,.7);add(whoosh(.6),2.25,.8);add(boom(1.5),3,1.15);add(snare(),3,.7)
for t0 in(3.5,3.75,4,4.125,4.25,4.375):add(kick(.2),t0,.6);add(snare(),t0,.25)
add(whoosh(.5),4,.6)
mix=np.tanh(mix*1.05);mix/=abs(mix).max()/.86;wavfile.write('mid.wav',sr,(mix*32767).astype(np.int16))
