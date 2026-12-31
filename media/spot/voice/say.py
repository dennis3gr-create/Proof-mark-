# Voice of the spot: Piper, Greek voice rapunzelina (dataset CC0). Synthetic voice, not a real person.
# Needs the voice and the Whisper check model from the sherpa-onnx releases on GitHub.
import sherpa_onnx as s,soundfile as sf,numpy as np,glob,difflib,unicodedata,re,json,warnings
warnings.filterwarnings('ignore')
from piper_tts import PiperVoice,SynthesisConfig
v=PiperVoice.load(glob.glob('vits-piper-el_GR-rapunzelina-low/*.onnx')[0])
L=dict(p1=('Έλα, το έμαθες; Το γράφουν παντού!',1.12),p2=('Στείλε το σε όλους, πριν το κατεβάσουν!',1.12),c1b=('Στάσου, το έλεγξες πριν το στείλεις;',.98),c23=('Το ψέμα τρέχει, εμείς το σταματάμε.',.9),c4=('Βάλε έναν σύνδεσμο, ένα κείμενο, ή μια φωτογραφία.',1.04),c5=('Και παίρνεις πόρισμα, με πηγές.',.96),c6=('Δοκίμασε το Προύφ Μαρκ, και απόδειξέ το!',.95))
w='sherpa-onnx-whisper-small/small-'
rec=s.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='el',num_threads=2)
nz=lambda t:re.sub(r'[^α-ω ]','',unicodedata.normalize('NFD',t.lower()).replace('ς','σ')).replace('ει','ι').replace('η','ι').replace('υ','ι').replace('οι','ι').replace('ω','ο').replace('αι','ε').replace(' ','')
rep={}
for k,(t,sp) in L.items():
    best=None
    for i in range(5):
        C=list(v.synthesize(t,SynthesisConfig(length_scale=1/sp,noise_scale=.5+.08*i,noise_w_scale=.55+.1*i)));sr=C[0].sample_rate;x=np.concatenate([c.audio_float_array for c in C]);e=np.where(abs(x)>.012)[0];x=x[max(0,e[0]-250):e[-1]+1600]
        st=rec.create_stream();st.set_option('max_tokens_per_second','25');st.accept_waveform(sr,np.concatenate([x,np.zeros(12000)]).astype('float32'));rec.decode_stream(st);r=st.result.text
        q=difflib.SequenceMatcher(None,nz(t),nz(r)).ratio()
        if best is None or q>best[0]:best=(q,x,r)
    sf.write(k+'.wav',best[1],sr);rep[k]=len(best[1])/sr;print(k,f'{rep[k]:.2f}s {best[0]:.2f}',best[2])
json.dump(rep,open('dur.json','w'))
