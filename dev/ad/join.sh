# picture (go.py) and music (mix.py) together
j(){ ffmpeg -v error -y -i pic_$1.mp4 -i mix_${1:0:2}.wav -map 0:v -map 1:a -af adelay=70:all=1 -t 37.3 -r 30 -c:v libx264 $2 -pix_fmt yuv420p -preset slow -g 60 -c:a aac -b:a 160k -movflags +faststart $3; }
W="-b:v 1050k -maxrate 3200k -bufsize 6800k"
j el "$W" intro.mp4 & j en "$W" intro-en.mp4; wait
j elw "-crf 21 -maxrate 4000k -bufsize 8000k" spot-tv.mp4
