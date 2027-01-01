# python3 go.py test | python3 go.py <el|en|elw|enw>
import sys,base64,io,subprocess,os
from playwright.sync_api import sync_playwright
from PIL import Image
N=26*30
def page(p,k):
    g=p.chromium.launch(args=['--allow-file-access-from-files']).new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('ad.html')+'#'+k);g.evaluate('ready.then(()=>1)');return g
with sync_playwright() as p:
    if sys.argv[1]=='test':
        ts=[21.9,22.2,22.5,22.8,22.97,23,23.034,23.067,23.1,23.15,23.2,23.3,23.4,23.467,23.5,23.534,23.567,23.6,23.67,23.75,23.85,23.95,24.1,24.25,24.5,25.2]
        for k in sys.argv[2:] or ['el','elw']:
            g=page(p,k);im=[Image.open(io.BytesIO(base64.b64decode(g.evaluate(f'shot({round(t*30)})')))) for t in ts];w,h=(180,320) if 'w' not in k else (320,180);c=13 if 'w' not in k else 7;o=Image.new('RGB',(c*(w+4),-(-len(ts)//c)*(h+4)),'#777')
            for i,f in enumerate(im):o.paste(f.resize((w,h),Image.LANCZOS),(i%c*(w+4),i//c*(h+4)))
            o.save(f'sheet_{k}.png')
    else: # only the last 6 seconds, from frame 600. join.sh puts them after the first 20
        k=sys.argv[1];g=page(p,k);l=k[:2];q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-an','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-preset','slow','-g','60','-movflags','+faststart',f'end_{k}.tmp.mp4'],stdin=subprocess.PIPE)
        for n in range(600,N):q.stdin.write(base64.b64decode(g.evaluate(f'shot({n})')))
        q.stdin.close();q.wait()
        if q.returncode==0:os.replace(f'end_{k}.tmp.mp4',f'end_{k}.mp4');print('ok',k)
