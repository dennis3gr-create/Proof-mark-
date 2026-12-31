import sherpa_onnx as s,soundfile as sf,numpy as np,difflib,unicodedata,re,warnings
warnings.filterwarnings('ignore')
m='m/'
tts=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(m+'duration_predictor.int8.onnx',m+'text_encoder.int8.onnx',m+'vector_estimator.int8.onnx',m+'vocoder.int8.onnx',m+'tts.json',m+'unicode_indexer.bin',m+'voice.bin'),num_threads=2)))
w='/home/claude/tts/sherpa-onnx-whisper-small/small-'
rec=s.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='el',num_threads=2)
def say(t,sid,speed=1.0,steps=16):
    c=s.GenerationConfig();c.sid=sid;c.speed=speed;c.num_steps=steps;c.extra={'lang':'el'}
    a=tts.generate(t,c);x=np.array(a.samples);e=np.where(abs(x)>.01)[0];return x[max(0,e[0]-300):e[-1]+2500],a.sample_rate
def hear(x,sr):
    st=rec.create_stream();st.accept_waveform(sr,np.concatenate([x,np.zeros(sr)]).astype('float32'));rec.decode_stream(st);return st.result.text
def nz(t):
    t=re.sub(r'[^α-ω ]','',unicodedata.normalize('NFD',t.lower()).replace('ς','σ'))
    for a,b in(('ει','ι'),('οι','ι'),('η','ι'),('υ','ι'),('ω','ο'),('αι','ε'),(' ','')):t=t.replace(a,b)
    return t
sim=lambda a,b:difflib.SequenceMatcher(None,nz(a),nz(b)).ratio()
def f0(x,sr):
    out=[];n=int(.04*sr)
    for i in range(0,len(x)-n,n//2):
        y=x[i:i+n]*np.hanning(n)
        if np.sqrt((y**2).mean())<.02:continue
        r=np.correlate(y,y,'full')[n-1:];lo,hi=int(sr/400),int(sr/70);k=lo+np.argmax(r[lo:hi])
        if r[k]>.4*r[0]:out.append(sr/k)
    return np.median(out),np.std(12*np.log2(np.array(out)/np.median(out)))
