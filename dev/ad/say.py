# The voice of the advert (Supertonic 3, synthetic). Every line is read many times; the clearest and liveliest take stays.
import sys,os,json;sys.path.insert(0,'/home/claude/spot2');os.chdir('/home/claude/spot2')
import tts as Q
from tts import *
L={'el':dict(
 a1=('Το μοιράστηκαν όλοι.',.92),a2=('Είναι όμως αλήθεια;',.9),
 b=('Με το Προυφμάρκ, βλέπεις τι λένε οι πηγές.',.92),
 c=('Κάθε έλεγχος, έχει το δικό του σήμα.',.92),
 d=('Κάθε σημείο, είναι ένα μέσο ενημέρωσης.',.95),
 e=('Κι όταν συμφωνούν, οι κύκλοι ενώνονται.',.93),
 f=('Εσύ βλέπεις τις πηγές. Εσύ κρίνεις.',.9),
 g1=('Προυφμάρκ.',.9),g2=('Έλεγξέ το πρώτα.',.88)),
 'en':dict(a1=('Everyone shared it.',.92),a2=('But is it true?',.9),b=('Put it into Proofmark, and see what the sources say.',.95),c=('Every check has a mark of its own.',.92),d=('Every point is a news outlet.',.95),e=('And when they agree, the circles come together.',.93),f=('You see the sources. You decide.',.9),g1=('Proofmark.',.9),g2=('Check it first.',.88))}
def go(lang):
    if lang=='en':
        w=Q.w;Q.rec=s.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='en',num_threads=2)
    def say_(t,sp,st):
        c=s.GenerationConfig();c.sid=0;c.speed=sp;c.num_steps=st;c.extra={'lang':lang};a=tts.generate(t,c);x=np.array(a.samples);e=np.where(abs(x)>.01)[0];return x[max(0,e[0]-300):e[-1]+2500],a.sample_rate
    clean=(lambda t:re.sub('[^a-z]','',t.lower())) if lang=='en' else nz
    D={};o='/home/claude/ad/voice/'
    for k,(t,sp) in L[lang].items():
        best=None
        for i in range(8):
            x,sr=say_(t,sp*(1+.02*(i%3-1)),18+4*(i%3));h=Q.hear(x,sr);ref=t.replace('Προυφμάρκ','Προυφ μαρκ');q=difflib.SequenceMatcher(None,clean(ref),clean(h)).ratio();p=f0(x,sr);sc=q*10+min(p[1],4.5)*.2
            if best is None or sc>best[0]:best=(sc,x,h,q,p)
        sf.write(o+f'{lang}_{k}.wav',best[1],sr);D[k]=round(len(best[1])/sr,3);print(lang,k,f'{D[k]:.2f}s {best[3]:.2f} F0 {best[4][0]:.0f}/{best[4][1]:.1f}',best[2],flush=True)
    json.dump(D,open(f'/home/claude/ad/dur_{lang}.json','w'))
if __name__=='__main__':go('el');go('en')
