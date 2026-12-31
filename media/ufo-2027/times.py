import json,numpy as np,soundfile as sf
S=dict(m1=.75,u1=3.0,u1b=6.0,w1=8.55,u2=10.6,m2=11.72,w2=16.1,u3=20.32,c3=21.95,c2=22.75,c1=23.55,m3=24.75,w4=27.15,w5=27.95)
D=json.load(open('dur.json'));E=[0.0]*(31*30)
for k,t in S.items():
    x,sr=sf.read(f'voice/{k}.wav');h=int(sr/30);e=[float(np.sqrt((x[i:i+h]**2).mean())) for i in range(0,len(x),h)];m=np.percentile(e,92)
    for i,v in enumerate(e):E[int(round(t*30))+i]=round(min(1,v/m),2)
print({k:round(S[k]+D[k],2) for k in S},D['w2b'])
open('t.js','w').write('const TM='+json.dumps(S)+',DU='+json.dumps(D)+',ENV='+json.dumps(E)+';')
