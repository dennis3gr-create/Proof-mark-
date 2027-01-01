# the first 20 seconds of the film, the new end, and the music
j(){ ffmpeg -v error -y -i ../ad/ad_$1.mp4 -i end_$1.mp4 -i mix_${1:0:2}.wav -filter_complex "[0:v]trim=end_frame=600,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -map 2:a -t 26 -r 30 -c:v libx264 $2 -preset slow -g 60 -c:a aac -b:a 160k -movflags +faststart $3; }
W="-b:v 1150k -maxrate 2600k -bufsize 5200k"
j el "$W" intro.mp4 & j en "$W" intro-en.mp4; wait
[ "$1" = all ] && j elw "-crf 21 -maxrate 4000k -bufsize 8000k" spot-tv.mp4
