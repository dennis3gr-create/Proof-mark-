import sys,base64,subprocess,io,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for l in('','en'):
        g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/film2/scene.html'+('#en' if l else ''));g.evaluate('ready.then(()=>1)')
        S=lambda n:base64.b64decode(g.evaluate(f'shot({n})'))
        if sys.argv[1]=='test':
            ts=[.6,1.3,2.2,2.8,3.9,4.56,5.2,5.6,6.3,7.34,7.8,8.3,8.95,9.3,9.9,10.3,10.75,11,11.5,12.3,13.6,14.3,15.6,16.5];o=Image.new('RGB',(8*232,3*410),'#777')
            for i,t in enumerate(ts):
                im=Image.open(io.BytesIO(S(int(t*30)))).resize((225,400));d=ImageDraw.Draw(im);[d.line((x*225/1080,0,x*225/1080,400),fill='#0af') for x in(97,983)];o.paste(im,(i%8*232,i//8*410))
            o.save(f'sheet{l}.png');print(l,er)
        else:
            n='intro'+('-en' if l else '');f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i',f'/home/claude/proof-mark-/public/{n}.mp4','-map','0:v','-map','1:a','-c:v','libx264','-crf','22','-preset','medium','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','-t','17.5',n+'.tmp.mp4'],stdin=subprocess.PIPE);t0=time.time()
            for k in range(525):f.stdin.write(S(k))
            f.stdin.close();assert f.wait()==0;print(n,round(time.time()-t0),er)
