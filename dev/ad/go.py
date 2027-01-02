# python3 go.py test | python3 go.py <el|en|elw|enw>
import sys,base64,io,subprocess,os
from playwright.sync_api import sync_playwright
from PIL import Image
N=645
def page(p,k):
    g=p.chromium.launch(args=['--allow-file-access-from-files']).new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('ad.html')+'#'+k);g.evaluate('ready.then(()=>1)');return g
with sync_playwright() as p:
    if sys.argv[1]=='test':
        ts=[.8,1.3,1.6,1.8,2.1,2.35,2.6,2.7,2.9,3.35,3.8,4.7,6,7.2,7.7,8.3,8.9,9.3,10.1,10.7,11.2,11.95,12.85,14.4,15.5,18]
        for k in sys.argv[2:] or ['el','elw']:
            g=page(p,k);im=[Image.open(io.BytesIO(base64.b64decode(g.evaluate(f'shot({round(t*30)})')))) for t in ts];w,h=(180,320) if 'w' not in k else (320,180);c=13 if 'w' not in k else 7;o=Image.new('RGB',(c*(w+4),-(-len(ts)//c)*(h+4)),'#777')
            for i,f in enumerate(im):o.paste(f.resize((w,h),Image.LANCZOS),(i%c*(w+4),i//c*(h+4)))
            o.save(f'sheet_{k}.png')
    else: # the whole film
        k=sys.argv[1];g=page(p,k);l=k[:2];q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-an','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-preset','slow','-g','60','-movflags','+faststart',f'pic_{k}.tmp.mp4'],stdin=subprocess.PIPE)
        for n in range(N):q.stdin.write(base64.b64decode(g.evaluate(f'shot({n})')))
        q.stdin.close();q.wait()
        if q.returncode==0:os.replace(f'pic_{k}.tmp.mp4',f'pic_{k}.mp4');print('ok',k)
