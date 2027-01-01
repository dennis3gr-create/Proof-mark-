import sys,base64,subprocess,io,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for l in('','en'):
        g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/film4/scene.html'+('#en' if l else ''));g.evaluate('ready.then(()=>1)')
        S=lambda n:base64.b64decode(g.evaluate(f'shot({n})'))
        if sys.argv[1]=='test':
            ts=[16.5,17.3,17.6,18,18.5,19.2,19.8,20.6,20.76,20.85,20.95,21.1,21.5,21.66,21.8,22,6.3,7.15,7.3,7.45,7.7,8.2,8.9,9.3,9.9,10.3,10.75,11.5,12.3,13.6,14.3,17.2];o=Image.new('RGB',(8*232,3*410),'#777')
            for i,t in enumerate(ts):
                im=Image.open(io.BytesIO(S(int(t*60)))).resize((225,400));d=ImageDraw.Draw(im);[d.line((x*225/1080,0,x*225/1080,400),fill='#0af') for x in(97,983)];o.paste(im,(i%8*232,i//8*410))
            o.save(f'sheet{l}.png');print(l,er)
        else:
            n='intro'+('-en' if l else '');f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-i','/home/claude/film4/music.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','27','-maxrate','3500k','-bufsize','7000k','-preset','slow','-tune','animation','-g','120','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-t','24.5',n+'.tmp.mp4'],stdin=subprocess.PIPE);t0=time.time()
            for k in range(1470):f.stdin.write(S(k))
            f.stdin.close();assert f.wait()==0;print(n,round(time.time()-t0),er)
