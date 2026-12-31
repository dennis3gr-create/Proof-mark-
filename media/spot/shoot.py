import os,sys,base64,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page();pg.goto('file://'+os.path.abspath("spot.html")+('?en' if 'en' in sys.argv else ''));pg.evaluate('ready.then(()=>1)')
    if sys.argv[1]=='test':
        fr=[8,30,52,60,84,105,112,125,142,156,175,192,214,232,250,262,284,296,320,336,352,372,396,420,440,455,470,490,512,522,530,560,590,615]
        im=[Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'shot({n})')))).resize((270,480)) for n in fr]
        o=Image.new('RGB',(3360,1470),'gray')
        for i,x in enumerate(im):o.paste(x,(i%12*280,i//12*490))
        o.save('sheet.png')
    else:
        f=subprocess.Popen('ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=720:1280,format=yuv420p -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p small.tmp.mp4 -map 0:v -vf format=yuv420p -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p big.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(630):f.stdin.write(base64.b64decode(pg.evaluate(f'shot({n})')))
        f.stdin.close();sys.exit(f.wait())
