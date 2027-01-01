import sys,base64,subprocess,io,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for l in('','en'):
        g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/film3/scene.html'+('#en' if l else ''));g.evaluate('ready.then(()=>1)')
        S=lambda n:base64.b64decode(g.evaluate(f'shot({n})'))
        if sys.argv[1]=='test':
            ts=[.6,1.3,2.2,3.2,3.9,4.62,5.1,5.6,6.3,7.15,7.3,7.45,7.7,8.2,8.9,9.3,9.9,10.3,10.75,11.5,12.3,13.6,14.3,16];o=Image.new('RGB',(8*232,3*410),'#777')
            for i,t in enumerate(ts):
                im=Image.open(io.BytesIO(S(int(t*60)))).resize((225,400));d=ImageDraw.Draw(im);[d.line((x*225/1080,0,x*225/1080,400),fill='#0af') for x in(97,983)];o.paste(im,(i%8*232,i//8*410))
            o.save(f'sheet{l}.png');print(l,er)
        else:
            n='intro'+('-en' if l else '');f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-i',f'/home/claude/proof-mark-/public/{n}.mp4','-map','0:v','-map','1:a','-c:v','libx264','-crf','27','-maxrate','3500k','-bufsize','7000k','-preset','slow','-tune','animation','-g','120','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','-t','17.5',n+'.tmp.mp4'],stdin=subprocess.PIPE);t0=time.time()
            for k in range(1050):f.stdin.write(S(k))
            f.stdin.close();assert f.wait()==0;print(n,round(time.time()-t0),er)
