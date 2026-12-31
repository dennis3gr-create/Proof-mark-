import json,numpy as np,soundfile as sf
S=dict(a1=.95,b1=4.1,a2=5.85,b2=8.5,b3=12.6,a3=15.8,b4=18.3,b5=21.15)
D=json.load(open('dur.json'));E=[0.0]*(27*30);P={}
for k,t in S.items():
    x,sr=sf.read(f'voice/{k}.wav');h=int(sr/30);e=[float(np.sqrt((x[i:i+h]**2).mean())) for i in range(0,len(x),h)];m=np.percentile(e,92)
    for i,v in enumerate(e):
        j=int(round(t*30))+i
        if j<len(E):E[j]=round(min(1,v/m),2)
    # pauses inside the line: starts of the next sentence
    w=int(.01*sr);q=np.array([np.abs(x[i:i+w]).max() for i in range(0,len(x)-w,w)])<.02;runs=[];c=0
    for i,b in enumerate(q):
        if b:c+=1
        else:
            if c>=9 and i-c>5:runs.append(round(i*.01,2))
            c=0
    P[k]=runs
print({k:(S[k],round(S[k]+D[k],2),P[k]) for k in S})
open('t.js','w').write('const TM='+json.dumps(S)+',DU='+json.dumps(D)+',PA='+json.dumps(P)+',ENV='+json.dumps(E)+';')
