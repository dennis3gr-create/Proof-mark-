# Young voices (Supertonic 3, Greek) and an alien made from a third voice, pitched up.
from tts import *
import json
from scipy.signal import resample_poly
W,M,U=1,7,5
L=dict(
 m1=(M,['Μπρο! Είδα ούφο! Στο ορκίζομαι!'],1.06),
 u1=(U,['Γήινοι! Ακυρώνεται το δύο χιλιάδες είκοσι εφτά!'],.86),
 u1b=(U,['Πάτε κατευθείαν στο τρεις χιλιάδες!','Πηγαίνετε κατευθείαν στο τρεις χιλιάδες!'],.86),
 w1=(W,['Κάτσε. Και πού το είδες αυτό;','Κάτσε! Πού το είδες αυτό;'],1.0),
 u2=(U,['Σε ένα στόρι.','Το είδα σε ένα στόρι.'],.84),
 m2=(M,['Μα καλά, τι ούφο είσαι, ρε μπρο;','Μα καλά! Τι ούφο είσαι ρε μπρο;'],1.0),
 w2=(W,['Ψευδές! Μπαίνουμε κανονικά στο δύο χιλιάδες είκοσι εφτά.'],1.05),
 u3=(U,['Ουπς! Λάθος πλανήτης!','Ωχ! Λάθος πλανήτης!'],.86),
 c=(W,['Τρία! Δύο! Ένα!','Τρία, δύο, ένα!'],.95),
 m3=(M,['Καλή χρονιά, μπρο!'],1.0),
 w4=(W,['Προυφμάρκ.','Προυφ μαρκ.'],.95),
 w5=(W,['Έλεγξέ το, πριν το πιστέψεις!','Έλεγξέ το πριν το πιστέψεις.'],.9))
D={}
for k,(sid,T,sp) in L.items():
    best=None
    for t in T:
        for i in range(5):
            x,sr=say(t,sid,sp*(1+.02*(i%3-1)),14+5*(i%3))
            if sid==U:
                x=resample_poly(x,100,128);n=len(x);q=np.arange(n)/sr;x=.8*x+.42*x*np.sin(2*np.pi*62*q);d=int(.011*sr);x[d:]+=.35*x[:-d]*np.sin(2*np.pi*.9*q[d:])
            h=hear(x,sr);q=max(sim(t,h),0);p=f0(x,sr);sc=q*10+min(p[1],6)*.18
            if best is None or sc>best[0]:best=(sc,x,h,q,p,t)
    sf.write(f'voice/{k}.wav',best[1]/abs(best[1]).max()*.8,sr);D[k]=len(best[1])/sr;print(k,f'{D[k]:.2f}s {best[3]:.2f} F0 {best[4][0]:.0f}/{best[4][1]:.1f}',best[5],'=>',best[2],flush=True)
json.dump(D,open('dur.json','w'))
