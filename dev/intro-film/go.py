import sys,base64,subprocess,io,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for l in('','en'):
        g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/film10/scene.html'+('#en' if l else ''));g.evaluate('ready.then(()=>1)')
        S=lambda n:base64.b64decode(g.evaluate(f'shot({n})'))
        if sys.argv[1]=='test':
            ts=[11.9,12.1,12.25,12.6,13.1,13.52,13.7,14.2,14.55,14.7,14.85,15.1,15.8,16.3,16.55,16.9,17.3,17.7,17.95,18.03,18.12,18.3,18.6,19,19.5,20.5,21.5,22.8,23.25,25.8,27.3,29];o=Image.new('RGB',(8*232,4*410),'#777')
            for i,t in enumerate(ts):
                im=Image.open(io.BytesIO(S(int(t*60)))).resize((225,400));d=ImageDraw.Draw(im);[d.line((x*225/1080,0,x*225/1080,400),fill='#0af') for x in(97,983)];o.paste(im,(i%8*232,i//8*410))
            o.save(f'sheet{l}.png');print(l,er)
        else:
            n='intro'+('-en' if l else '');f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-i','/home/claude/film10/music'+('-en' if l else '')+'.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','28','-maxrate','3500k','-bufsize','7000k','-preset','slow','-tune','animation','-g','120','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-t','30',n+'.tmp.mp4'],stdin=subprocess.PIPE);t0=time.time()
            for k in range(1800):f.stdin.write(S(k))
            f.stdin.close();assert f.wait()==0;print(n,round(time.time()-t0),er)
