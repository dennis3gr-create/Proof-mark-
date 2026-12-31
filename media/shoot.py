import os,sys,base64,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page();pg.goto('file://'+os.path.abspath("film.html")+'');pg.evaluate('ready.then(()=>1)')
    if sys.argv[1]=='test':
        fr=[12,33,50,70,84,91,108,125,138,145,152,160,170,178,183,186,195,232,238,300]
        im=[Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'shot({n})')))).resize((270,480)) for n in fr]
        o=Image.new('RGB',(2800,980),'gray')
        for i,x in enumerate(im):o.paste(x,(i%10*280,i//10*490))
        o.save('sheet.png')
    else:
        f=subprocess.Popen('ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=720:1280,format=yuv420p -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p small.tmp.mp4 -map 0:v -vf format=yuv420p -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p big.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(315):f.stdin.write(base64.b64decode(pg.evaluate(f'shot({n})')))
        f.stdin.close();sys.exit(f.wait())
