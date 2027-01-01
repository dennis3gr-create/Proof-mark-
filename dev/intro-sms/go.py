import sys,base64,subprocess,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for l in('','en'):
        g=b.new_page();g.goto('file:///home/claude/introsms/scene.html'+('#en' if l else ''));g.evaluate('ready.then(()=>1)');g.reload() if False else None
        S=lambda n:base64.b64decode(g.evaluate(f'shot({n})'))
        if sys.argv[1]=='test':
            fr=[1,6,11,17,30,43,47,60,73,78,83,88,92,100,120,133];o=Image.new('RGB',(8*230,2*408),'gray')
            for i,n in enumerate(fr):o.paste(Image.open(io.BytesIO(S(n))).resize((225,400)),(i%8*230,i//8*408))
            o.save(f'sheet{l}.png')
        else:
            n='intro'+('-en' if l else '');V=f'/home/claude/introsms/orig-{n}.mp4'
            f=subprocess.Popen(['ffmpeg','-y','-v','error','-i',V,'-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i','mid.wav','-filter_complex',
              '[0:v]split[a][b];[a]trim=end_frame=90,setpts=PTS-STARTPTS,setsar=1[v0];[b]trim=start_frame=90,setpts=PTS-STARTPTS,setsar=1[v2];[1:v]format=yuv420p,fps=30,setsar=1[v1];[v0][v1][v2]concat=n=3:v=1[v];'
              '[0:a]asplit[c][d];[c]atrim=end=3,asetpts=PTS-STARTPTS,afade=t=out:st=2.985:d=0.015[a0];[d]atrim=start=3:end=13,asetpts=PTS-STARTPTS[a2];[2:a]aresample=48000,aformat=channel_layouts=stereo[a1];[a0][a1][a2]concat=n=3:v=0:a=1[o]',
              '-map','[v]','-map','[o]','-c:v','libx264','-crf','23','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',n+'.tmp.mp4'],stdin=subprocess.PIPE)
            for k in range(135):f.stdin.write(S(k))
            f.stdin.close();assert f.wait()==0
