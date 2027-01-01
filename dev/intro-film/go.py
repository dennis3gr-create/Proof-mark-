import sys,base64,subprocess,io,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for l in('','en'):
        g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/film14/scene.html'+('#en' if l else ''));g.evaluate('ready.then(()=>1)')
        S=lambda n:base64.b64decode(g.evaluate(f'shot({n})'))
        if sys.argv[1]=='test':
            ts=[.5,1.9,3.2,4.3,5.5,7,8,9.5,10.15,10.35,10.5,10.65,10.9,11.1,11.25,11.4,11.7,11.95,12.15,12.3,12.5,13.2,14,14.8,15,15.6,16.5,16.75,17.3,18.3,18.7,19.6];o=Image.new('RGB',(8*232,4*410),'#777')
            for i,t in enumerate(ts):
                im=Image.open(io.BytesIO(S(int(t*60)))).resize((225,400));d=ImageDraw.Draw(im);[d.line((x*225/1080,0,x*225/1080,400),fill='#0af') for x in(97,983)];o.paste(im,(i%8*232,i//8*410))
            o.save(f'sheet{l}.png');print(l,er)
        else:
            n='intro'+('-en' if l else '');f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-i','/home/claude/film14/music'+('-en' if l else '')+'.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','28','-maxrate','3500k','-bufsize','7000k','-preset','slow','-tune','animation','-g','120','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-t','20',n+'.tmp.mp4'],stdin=subprocess.PIPE);t0=time.time()
            for k in range(1200):f.stdin.write(S(k))
            f.stdin.close();assert f.wait()==0;print(n,round(time.time()-t0),er)
