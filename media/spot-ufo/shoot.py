import sys,os,base64,subprocess,io
from playwright.sync_api import sync_playwright
from PIL import Image
N=int(26.4*30)
def page(p):
    b=p.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+os.path.abspath('spot.html'));
    if er:sys.exit(er[0])
    pg.evaluate('ready.then(()=>1)');return pg
with sync_playwright() as p:
    pg=page(p)
    if sys.argv[1]=='test':
        T=[float(x) for x in sys.argv[2].split(',')];im=[Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'shot({round(x*30)})')))).resize((324,576)) for x in T]
        c=6;o=Image.new('RGB',(c*334,(len(T)+c-1)//c*586),'gray')
        for i,x in enumerate(im):o.paste(x,(i%c*334,i//c*586))
        o.save('sheet.png')
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3])
        f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -vf format=yuv420p -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p part{sys.argv[1]}.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(a,min(b,N)):f.stdin.write(base64.b64decode(pg.evaluate(f'shot({n})')))
        f.stdin.close();f.wait();os.rename(f'part{sys.argv[1]}.tmp.mp4',f'part{sys.argv[1]}.mp4')
