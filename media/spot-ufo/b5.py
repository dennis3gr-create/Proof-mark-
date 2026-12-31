from tts import *
import json
best=[None,None]
for j,(txts,sp) in enumerate([(['Προυφμάρκ.','Προυφ μαρκ.'],[.92,1.0]),(['Έλεγξέ το, πριν το πιστέψεις!','Έλεγξέ το πριν το πιστέψεις.','Έλεγξε το, πριν το πιστέψεις.'],[.86,.92,.98])]):
    for t in txts:
        for s_ in sp:
            for st in(14,20,26):
                x,sr=say(t,0,s_,st);h=hear(x,sr);q=sim(['Προυφ Μαρκ','Έλεγξέ το πριν το πιστέψεις'][j],h);p=f0(x,sr);sc=q*10+min(p[1],5)*.2
                if best[j] is None or sc>best[j][0]:best[j]=(sc,x,h,q,t,s_)
    print(best[j][2:],len(best[j][1])/sr)
a,b=best[0][1],best[1][1];x=np.concatenate([a,np.zeros(max(0,int(.22*sr))),b]);sf.write('voice/b5.wav',x,sr);D=json.load(open('dur.json'));D['b5']=len(x)/sr;json.dump(D,open('dur.json','w'));print(D['b5'],len(a)/sr+.22)
