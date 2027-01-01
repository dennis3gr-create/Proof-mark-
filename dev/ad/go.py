# python3 go.py test | python3 go.py <el|en|elw|enw>
import sys,base64,io,subprocess,os
from playwright.sync_api import sync_playwright
from PIL import Image
N=26*30
def page(p,k):
    g=p.chromium.launch(args=['--allow-file-access-from-files']).new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('ad.html')+'#'+k);g.evaluate('ready.then(()=>1)');return g
with sync_playwright() as p:
    if sys.argv[1]=='test':
        ts=[.3,1.2,2.0,3.3,4.6,5.5,5.8,6.6,7.5,8.1,9.5,12.4,14.9,15.7,16.1,17.2,18.0,18.35,19.0,20.5,21.55,22.0,22.3,23.6,24.4,25.7]
        for k in sys.argv[2:] or ['el','elw']:
            g=page(p,k);im=[Image.open(io.BytesIO(base64.b64decode(g.evaluate(f'shot({round(t*30)})')))) for t in ts];w,h=(180,320) if 'w' not in k else (320,180);c=13 if 'w' not in k else 7;o=Image.new('RGB',(c*(w+4),-(-len(ts)//c)*(h+4)),'#777')
            for i,f in enumerate(im):o.paste(f.resize((w,h),Image.LANCZOS),(i%c*(w+4),i//c*(h+4)))
            o.save(f'sheet_{k}.png')
    else:
        k=sys.argv[1];g=page(p,k);l=k[:2];q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-i',f'mix_{l}.wav','-t','26','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','22','-preset','slow','-maxrate','4000k','-bufsize','8000k','-g','60','-c:a','aac','-b:a','160k','-movflags','+faststart',f'ad_{k}.tmp.mp4'],stdin=subprocess.PIPE)
        for n in range(N):q.stdin.write(base64.b64decode(g.evaluate(f'shot({n})')))
        q.stdin.close();q.wait()
        if q.returncode==0:os.replace(f'ad_{k}.tmp.mp4',f'ad_{k}.mp4');print('ok',k)
