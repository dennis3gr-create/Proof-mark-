src=open('/home/claude/proof-mark-/media/film.html').read()
i=src.index('const W=1080');j=src.index('// film.html is the Greek cut');head=src[i:j].replace("Math.min(EN?(s===TX.p?230:300):430,","Math.min(430,")
g=src[src.index('A=mk(),B=mk();'):src.index('const shot=')]
g='const GL=[[TM.b2-.02,.12,.4],[TM.b3-.1,.1,.36],[LOGO+.7,.14,.42],[LOGO+1.0,.1,.3]],'+g
top=src[:src.index('const W=1080')].replace('<script>','<script src="t.js"></script><script>')
open('spot.html','w').write(top+head+open('body.js').read().replace('/*GLITCH*/',g)+'</script>')
