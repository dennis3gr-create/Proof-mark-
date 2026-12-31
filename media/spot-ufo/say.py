# Two synthetic voices (Supertonic 3, Greek). Each line is read several times; the clearest and liveliest take stays.
from tts import *
import json,os
W,M=0,5
L=dict(
 a1=(M,'Το είδες; Ένα ούφο! Πάνω από το σπίτι μου!',1.08),
 b1=(W,'Ούφο; Και ποιος το λέει;',1.02),
 a2=(M,'Όλοι το λένε! Ήρθαν οι εξωγήινοι!',1.1),
 b2=(W,'Στάσου. Πάμε να το ελέγξουμε πρώτα.',1.04),
 b3=(W,'Ψευδές! Ήταν μετεωρολογικό μπαλόνι.',1.02),
 a3=(M,'Μπαλόνι; Μα το έστειλα ήδη σε όλους!',1.06),
 b4=(W,'Το ψέμα τρέχει. Εμείς το σταματάμε.',1.0),
 b5=(W,'Προυφμάρκ. Έλεγξέ το, πριν το πιστέψεις.',.98))
os.makedirs('voice',exist_ok=True);D={}
for k,(sid,t,sp) in L.items():
    best=None
    for i in range(6):
        x,sr=say(t,sid,sp*(1+.015*(i%3-1)),14+4*(i%3));h=hear(x,sr);q=sim(t,h);p=f0(x,sr);sc=q*10+min(p[1],5.5)*.15
        if best is None or sc>best[0]:best=(sc,x,h,q,p)
    sf.write(f'voice/{k}.wav',best[1],sr);D[k]=len(best[1])/sr;print(k,f'{D[k]:.2f}s {best[3]:.2f} F0 {best[4][0]:.0f}/{best[4][1]:.1f}',best[2])
json.dump(D,open('dur.json','w'))
