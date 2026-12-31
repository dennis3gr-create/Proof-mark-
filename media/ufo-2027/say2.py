from tts import *
import json
from scipy.signal import resample_poly
W,M,U=1,7,5;D=json.load(open('dur.json'))
def alien(x,sr):
    x=resample_poly(x,100,128);q=np.arange(len(x))/sr;x=.8*x+.42*x*np.sin(2*np.pi*62*q);d=int(.011*sr);x[d:]+=.35*x[:-d]*np.sin(2*np.pi*.9*q[d:]);return x
def pick(T,sid,sps,ok,reps=3):
    best=None
    for t in T:
        for sp in sps:
            for i in range(reps):
                x,sr=say(t,sid,sp,14+5*i)
                if sid==U:x=alien(x,sr)
                h=hear(x,sr);sc=ok(h,t)*10+min(f0(x,sr)[1],6)*.15
                if best is None or sc>best[0]:best=(sc,x,h,t,sp)
    print(f'{best[0]:.1f}',len(best[1])/sr,best[3],best[4],'=>',best[2],flush=True);return best[1],sr
num=lambda h,t:(1 if re.search(r'2027|2\.027|είκοσι ε[φπ]τά|2000 27',h) else .4)+.5*sim(t,h)
def join(k,parts,gap):
    sr=44100;o=[]
    for i,(x,_) in enumerate(parts):
        x=x/abs(x).max()*.8;o+=[x]+([np.zeros(int(gap*sr))] if i<len(parts)-1 else [])
    x=np.concatenate(o);sf.write(f'voice/{k}.wav',x,sr);D[k]=len(x)/sr
join('m1',[pick(['Μπρο! Είδα ούφο!'],M,[.98,1.04],lambda h,t:sim(t,h)),pick(['Αλήθεια σου λέω!'],M,[1.0,1.06],lambda h,t:sim(t,h))],.08)
join('u1',[pick(['Γήινοι!','Προσοχή, γήινοι!'],U,[.78,.86],lambda h,t:sim(t,h)),pick(['Το δύο χιλιάδες είκοσι επτά ακυρώνεται!','Το δύο χιλιάδες είκοσι εφτά ακυρώνεται!'],U,[.84,.9],num)],.12)
join('w2',[pick(['Ψευδές!'],W,[.9,.98],lambda h,t:sim(t,h)),pick(['Μπαίνουμε στο δύο χιλιάδες είκοσι επτά.','Μπαίνουμε κανονικά στο δύο χιλιάδες είκοσι επτά!'],W,[.95,1.02],num)],.2)
for k,t in(('c3','Τρία!'),('c2','Δύο!'),('c1','Ένα!')):join(k,[pick([t],W,[.85,.95],lambda h,t:sim(t,h),2)],0)
join('m3',[pick(['Καλή χρονιά, μπρο!','Καλή χρονιά, ρε μπρο!'],M,[.8,.88],lambda h,t:sim(t,h))],0)
join('w5',[pick(['Έλεγξέ το, πριν το πιστέψεις!','Έλεγξέ το πριν το πιστέψεις.'],W,[.8,.86],lambda h,t:sim(t,h))],0)
D.pop('c',None);json.dump(D,open('dur.json','w'));print(D)
