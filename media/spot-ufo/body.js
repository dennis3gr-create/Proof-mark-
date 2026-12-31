const LOGO=20.75,END=26.4,seg=(t,a,b)=>cl((t-a)/(b-a)),io=x=>{x=cl(x);return x<.5?4*x**3:1-(2-2*x)**3/2},mix=(a,b,x)=>a+(b-a)*x;
const txt=(g,s,x,y,px,col,{al=1,align='center',wt=600}={})=>{g.save();g.globalAlpha*=al;g.font=wt+' '+px+'px G';g.textAlign=align;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);g.restore()};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const ev=t=>{const f=t*30,i=Math.floor(f);return mix(ENV[i]||0,ENV[i+1]||0,f-i)};
const on=(k,t)=>t>=TM[k]&&t<TM[k]+DU[k]+.1,P=(k,i)=>TM[k]+PA[k][i];
// ---- night
const STAR=[...Array(90)].map((_,i)=>[hash(i)*W,hash(i+200)*1250,1+hash(i+400)*3.2,hash(i+600)*7]);
function sky(g,t,dx=0){for(const[x,y,r,p]of STAR){g.globalAlpha=.25+.55*Math.abs(Math.sin(t*1.7+p));g.fillStyle='#fff';g.beginPath();g.arc((x+dx*r*.35+W)%W,y,r,0,7);g.fill()}g.globalAlpha=1}
function town(g){g.fillStyle='#1c1c1c';for(let i=0;i<12;i++){const w=70+hash(i+3)*70,h=90+hash(i+9)*230;g.fillRect(i*96-30,1560-h,w,h+400);g.fillStyle='#ffe23d';for(let k=0;k<4;k++)if(hash(i*7+k)>.62){g.globalAlpha=.55;g.fillRect(i*96-12+(k%2)*30,1560-h+26+(k>>1)*44,14,18);g.globalAlpha=1}g.fillStyle='#1c1c1c'}g.fillRect(0,1555,W,400)}
function house(g,x,y){g.save();g.translate(x,y);g.fillStyle='#fff';g.fillRect(-88,-120,176,120);g.beginPath();g.moveTo(-118,-112);g.lineTo(0,-212);g.lineTo(118,-112);g.closePath();g.fill();g.fillStyle=K;g.fillRect(-26,-74,52,74);g.fillStyle=Y;g.fillRect(-68,-92,30,30);g.fillRect(38,-92,30,30);g.restore()}
// ---- visitor. m = 0 saucer, 1 weather balloon
function saucer(g,x,y,s,t,{beam=0,al=1,alien=1,look=0}={}){g.save();g.globalAlpha*=al;g.translate(x,y);g.scale(s,s);
 if(beam>0){const b=g.createLinearGradient(0,40,0,900);b.addColorStop(0,'rgba(255,226,61,.75)');b.addColorStop(1,'rgba(255,226,61,.04)');g.fillStyle=b;g.globalAlpha=al*(.8+.2*Math.sin(t*31));g.beginPath();g.moveTo(-70,40);g.lineTo(70,40);g.lineTo(70+190*beam,40+840*beam);g.lineTo(-70-190*beam,40+840*beam);g.closePath();g.fill();g.globalAlpha=al}
 g.fillStyle='#2b2b2b';g.beginPath();g.ellipse(0,-18,104,112,0,Math.PI,0);g.fill();g.lineWidth=9;g.strokeStyle='#fff';g.stroke();
 if(alien){const bl=(t%2.3)<.1?.1:1;g.fillStyle=Y;g.beginPath();g.ellipse(0,-62,40,48,0,0,7);g.fill();g.fillRect(-18,-30,36,30);g.fillStyle=K;for(const d of[-1,1]){g.beginPath();g.ellipse(d*18+look*6,-62,11,17*bl,d*.45,0,7);g.fill()}}
 g.fillStyle='#fff';g.beginPath();g.ellipse(0,8,236,62,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(0,-10,150,26,0,0,7);g.fill();
 for(let i=0;i<7;i++){const a=(i-3)/3.4;g.fillStyle=(Math.floor(t*9)+i)%3?Y:R;g.beginPath();g.arc(a*196,24+20*Math.cos(a*1.45),13,0,7);g.fill()}
 g.restore()}
function balloon(g,x,y,s,t,al=1){g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(.06*Math.sin(t*2.1));g.scale(s,s);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(0,160);g.quadraticCurveTo(14*Math.sin(t*3),250,0,340);g.stroke();
 g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,150,168,0,0,7);g.fill();g.beginPath();g.moveTo(-26,160);g.lineTo(26,160);g.lineTo(0,132);g.fill();g.fillStyle='rgba(13,13,13,.10)';g.beginPath();g.ellipse(34,14,112,146,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-26,-18,110,136,0,0,7);g.fill();
 g.fillStyle=Y;rr(g,-54,336,108,82,12);g.fill();g.fillStyle=K;g.fillRect(-34,356,68,8);g.fillRect(-34,374,46,8);g.fillStyle=R;g.beginPath();g.arc(32,396,8,0,7);g.fill();g.restore()}
// ---- the two friends are the two rings of the logo
function face(g,x,y,r,t,o){const{who,talk=0,lx=0,ly=0,mood='',f=1,ring=.17,col,fill=K}=o,v=talk?ev(t):0,sq=1+(talk?.05*v:0);g.save();g.translate(x,y+(talk?-9*v:0));g.scale(1/sq**.5,sq);
 g.globalAlpha*=f;g.lineCap='round';g.lineJoin='round';
 if(who==='w'){g.fillStyle=col;g.beginPath();g.arc(0,-r*1.12,r*.42,0,7);g.fill()}else{g.strokeStyle=col;g.lineWidth=r*.13;for(const a of[-.32,0,.32]){g.beginPath();g.moveTo(a*r*.55,-r*.98);g.lineTo(a*r*1.5,-r*(1.42-Math.abs(a)*.35)-(mood==='wow'?r*.12:0));g.stroke()}}
 g.globalAlpha/=f||1;g.fillStyle=fill;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.lineWidth=r*ring*2;g.strokeStyle=col;g.stroke();
 g.globalAlpha*=f;const bl=((t+(who==='w'?1.1:0))%2.9)<.11?.12:1,big=mood==='wow'?1.35:1;
 for(const d of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(d*r*.33,-r*.17,r*.17*big,r*.21*big*bl,0,0,7);g.fill();if(bl===1){g.fillStyle=K;g.beginPath();g.arc(d*r*.33+lx*r*.08,-r*.17+ly*r*.1,r*.085,0,7);g.fill()}
  g.strokeStyle=col;g.lineWidth=r*.075;const by=-r*.5-(mood==='wow'?r*.1:0)-(mood==='doubt'&&d>0?r*.12:0),tilt=mood==='sorry'?d*r*.16:mood==='firm'?-d*r*.09:0;g.beginPath();g.moveTo(d*r*.33-r*.15,by-tilt*.5);g.lineTo(d*r*.33+r*.15,by+tilt*.5);g.stroke();
  if(who==='w'){g.lineWidth=r*.05;g.beginPath();g.moveTo(d*r*.49,-r*.3);g.lineTo(d*r*.6,-r*.39);g.stroke()}}
 const o_=talk?.05+.3*v:mood==='wow'?.17:.02;g.fillStyle=col;g.beginPath();
 if(talk||mood==='wow'){g.ellipse(0,r*.36,r*(.25-.06*v),r*o_,0,0,7);g.fill();if(o_>.16){g.fillStyle=R;g.beginPath();g.ellipse(0,r*.36+r*o_*.5,r*.13,r*o_*.36,0,0,7);g.fill()}}
 else{g.strokeStyle=col;g.lineWidth=r*.08;const c=mood==='sorry'?-.12:mood==='doubt'?0:.16;g.beginPath();g.moveTo(-r*.24,r*.36);g.quadraticCurveTo(0,r*(.36+c),r*.24,r*(mood==='doubt'?.3:.36));g.stroke()}
 if(mood==='sorry'){g.fillStyle=R;g.globalAlpha*=.75;for(const d of[-1,1]){g.beginPath();g.ellipse(d*r*.56,r*.14,r*.13,r*.08,0,0,7);g.fill()}}
 g.restore()}
// big words, one beat at a time, so the film also works without sound
const cap=(g,s,t,t0,y,col,{w=900,max=230,bar=null,rot=0}={})=>{if(t<t0-.05)return;const p=over(t-t0+.05,3.2,10),px=Math.min(max,fit(g,s,w));if(bar){g.save();g.translate(W/2,y);g.rotate(rot);g.fillStyle=bar;const q=ease((t-t0+.05)/.13);g.fillRect(-W*q,-px*.62,2*W*q,px*1.24);g.restore()}word(g,s,W/2,y,px,col,{sc:1.7-.7*p,rot})};
const RUM=['ΗΡΘΑΝ!','ΕΞΩΓΗΙΝΟΙ','ΚΟΙΝΟΠΟΙΗΣΕ ΤΟ','UFO','ΜΑΣ ΤΟ ΚΡΥΒΟΥΝ','ΤΟ ΕΙΔΑΝ ΟΛΟΙ','ΣΟΚ!'];
function rumour(g,t,al,col='#fff'){const run=520*t+260*t*t;for(let i=0;i<9;i++){const s=(RUM[i%7]+'   '+RUM[(i*3+2)%7]+'   ').repeat(4),px=i%3===1?170:104,y=80+i*165,dir=i%2?-1:1;g.font=`900 ${px}px G`;const w=g.measureText(s).width/4;let x=-((run*(.6+hash(i)))%w);if(dir>0)x=-w-x;word(g,s,x,y,px,i%4===2?R:col,{al,align:'left'})}}
const MX=300,WX=780,FY=1440,FR=150;
function card(g,t){const a=TM.b2+.8,o=over(t-a,2.4,8),q='UFO πάνω από το σπίτι',n=Math.floor(seg(t,a+.35,a+1.65)*q.length),go=a+2.05,done=TM.b3-.05,y0=mix(H+300,300,Math.min(1.03,o));
 g.save();g.translate(0,y0);txt(g,'Τι θέλεις να ελέγξεις;',90,30,64,K,{align:'left',wt:900});g.fillStyle=K;rr(g,70,100,940,430,56);g.fill();
 const s=q.slice(0,n)+(t<go&&Math.floor(t*3)%2?'|':'');txt(g,s,122,190,62,'#fff',{align:'left'});const pr=t>go?1-.1*Math.exp(-9*(t-go)):1;g.save();g.translate(850,440);g.scale(pr,pr);g.fillStyle=Y;rr(g,-110,-52,220,104,52);g.fill();txt(g,'Πάμε',0,2,50,K);g.restore();
 if(t>go){const u=seg(t,go+.1,done);g.fillStyle='#fff';rr(g,70,580,940,20,10);g.fill();g.fillStyle=K;rr(g,70,580,Math.max(20,940*io(u)),20,10);g.fill();['Ποιος το λέει','Τι δείχνουν οι πηγές','Από πού ξεκίνησε'].forEach((l,i)=>{const p=seg(t,go+.25+i*.38,go+.42+i*.38);g.globalAlpha=p;g.save();g.translate(110,680+i*84);g.lineWidth=11;g.lineCap='round';g.strokeStyle=K;g.beginPath();g.moveTo(-18,0);g.lineTo(-4,15);g.lineTo(22,-17);g.stroke();g.restore();txt(g,l,160,680+i*84,52,K,{align:'left'});g.globalAlpha=1})}
 g.restore();
 if(t>a+1.3){const p=io(seg(t,a+1.45,go-.05)),k=1.25*(1-.2*Math.exp(-(((t-go)/.05)**2)));g.save();g.translate(mix(1180,868,p),y0+mix(1000,452,p)-120*Math.sin(p*Math.PI));g.scale(k,k);g.beginPath();for(const q of[[0,0],[0,74],[17,58],[29,86],[43,80],[31,53],[54,53]])g.lineTo(...q);g.closePath();g.lineJoin='round';g.lineWidth=10;g.strokeStyle=K;g.stroke();g.fillStyle='#fff';g.fill();g.restore()}}
function scene(g,t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=K;g.fillRect(0,0,W,H);
 const sh=22*hit(t,TM.b2,8)+46*hit(t,TM.b3,8)+30*hit(t,P('b4',0),8)+34*hit(t,TM.b4,8);
 g.save();g.translate(W/2+wig(t,22,sh,1),H/2+wig(t,22,sh,2));g.scale(1+sh*.0009,1+sh*.0009);g.translate(-W/2,-H/2);
 if(t<TM.a2-.05){ // the sighting
  sky(g,t,t*12);town(g);house(g,W/2,1562);
  const y=mix(-260,560,Math.min(1.04,over(t-.05,.9,2.6))),x=W/2+Math.sin(t*1.9)*46,b=ease((t-.75)/.5);
  saucer(g,x,y+Math.sin(t*3.1)*16,1.25,t,{beam:b*.95,look:Math.sin(t*1.3)});
  if(t<TM.b1-.1){if(t>=P('a1',0)-.05)cap(g,'ΕΝΑ UFO!',t,P('a1',0),900,Y,{bar:t>=P('a1',1)?null:null,max:250});else cap(g,'ΤΟ ΕΙΔΕΣ;',t,TM.a1,900,'#fff',{max:200});if(t>=P('a1',1)-.05)cap(g,'ΠΑΝΩ ΑΠΟ ΤΟ ΣΠΙΤΙ ΜΟΥ!',t,P('a1',1),1068,'#fff',{max:90})}
  else{cap(g,t<P('b1',0)-.05?'UFO;':'ΠΟΙΟΣ ΤΟ ΛΕΕΙ;',t,t<P('b1',0)-.05?TM.b1:P('b1',0),960,'#fff',{max:t<P('b1',0)-.05?300:190})}
  face(g,mix(-220,MX,over(t-.45,2.2,7)),FY+60,FR,t,{who:'m',col:Y,talk:on('a1',t),mood:'wow',lx:.7,ly:-1});
  const wi=over(t-TM.b1+.35,2.2,7);if(wi>0)face(g,mix(W+220,WX,wi),FY+60,FR,t,{who:'w',col:'#fff',talk:on('b1',t),mood:'doubt',lx:-1,ly:on('b1',t)?0:-.6});
 }else if(t<TM.b2-.03){ // everyone says so
  const u=t-TM.a2;rumour(g,u,.16+.05*u);for(let i=0;i<7;i++){const p=over(u-.15-i*.13,1.6,5);if(p>0)saucer(g,120+hash(i+5)*840,-200+p*(330+hash(i+31)*620)+Math.sin(t*4+i)*18,.32+.3*hash(i+12),t+i*.7,{alien:1})}
  if(t<P('a2',0)-.05)cap(g,'ΟΛΟΙ ΤΟ ΛΕΝΕ!',t,TM.a2,1130,Y,{max:190});else cap(g,'ΗΡΘΑΝ ΟΙ ΕΞΩΓΗΙΝΟΙ!',t,P('a2',0),1130,K,{max:130,bar:Y,rot:-.035});
  face(g,MX+40+wig(t,9,10,3),FY+60-Math.abs(Math.sin(u*9))*26,FR*1.12,t,{who:'m',col:Y,talk:on('a2',t),mood:'wow',ly:-.4,lx:.9});
  face(g,WX+10,FY+60,FR,t,{who:'w',col:'#fff',mood:'doubt',lx:-1});
 }else if(t<TM.b3-.05){ // stop, check
  g.fillStyle=Y;g.fillRect(-200,-200,W+400,H+400);rumour(g,2.2,.05,K);const a=TM.b2+.8;
  if(t<a+.25)word(g,'ΣΤΑΣΟΥ.',W/2,H/2-190-1500*inn(seg(t,a-.12,a+.25)),fit(g,'ΣΤΑΣΟΥ.'),K,{sc:2.8-1.8*over(t-TM.b2,3,10)});
  if(t>=a)card(g,t);
  face(g,WX,FY+90,FR,t,{who:'w',col:'#fff',talk:on('b2',t),mood:'firm',lx:-.6,ly:t>a?-1:0});face(g,MX,FY+90,FR,t,{who:'m',col:'#fff',mood:t>a+2.2?'wow':'doubt',lx:.6,ly:t>a?-1:0});
 }else if(t<TM.b4-.05){ // it was a balloon
  sky(g,t,t*12);town(g);house(g,W/2,1562);const r=P('b3',0),u=t-r,x=W/2+Math.sin(t*1.2)*40;
  if(u<.28)saucer(g,x,600+Math.sin(t*3.1)*16,1.25,t,{beam:.95*(1-seg(u,-.5,0))});
  if(u>=0&&t<TM.a3-.05){const p=over(u,2.2,6);for(const d of[-1,1]){g.save();g.translate(x+d*(60+620*u),640+900*u*u-260*u);g.rotate(d*u*3);g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,150,46,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);g.fill();g.restore()}balloon(g,x,430+Math.sin(t*2)*14,1.05*p,t)}
  else if(t>=TM.a3-.05)balloon(g,x+(t-TM.a3)*30,430-(t-TM.a3)*40+Math.sin(t*2)*14,1.05,t);
  if(t<r-.05){const q=over(t-TM.b3,3.2,9);g.save();g.translate(W/2,1010);g.rotate(-.05);g.scale(2-q,2-q);g.fillStyle='#b81a35';rr(g,-430,-150,860,300,54);g.fill();word(g,'ΨΕΥΔΕΣ',0,0,196,'#fff');g.restore()}
  else if(t<TM.a3-.05){cap(g,'ΜΕΤΕΩΡΟΛΟΓΙΚΟ',t,r,955,'#fff',{max:120});cap(g,'ΜΠΑΛΟΝΙ',t,r+.95,1130,K,{max:180,bar:Y,rot:-.03})}
  else if(t<P('a3',0)-.05)cap(g,'ΜΠΑΛΟΝΙ;',t,TM.a3,1060,Y,{max:210});
  else{const p=P('a3',0);for(let i=0;i<6;i++){const q=seg(t,p+i*.16,p+.9+i*.16);if(q>0&&q<1){g.save();g.globalAlpha=Math.min(1,4*(1-q));g.translate(MX+60+q*(300+i*70),FY-120-q*(500+hash(i)*500));g.rotate(-.5);g.fillStyle=Y;g.beginPath();g.moveTo(44,0);g.lineTo(-34,-30);g.lineTo(-18,0);g.lineTo(-34,30);g.closePath();g.fill();g.restore()}}cap(g,'ΤΟ ΕΣΤΕΙΛΑ ΗΔΗ',t,p,1010,'#fff',{max:130});cap(g,'ΣΕ ΟΛΟΥΣ!',t,p+.8,1150,Y,{max:170});}
  face(g,MX,FY+60,FR,t,{who:'m',col:Y,talk:on('a3',t),mood:t<TM.a3-.05?'wow':'sorry',lx:t<TM.a3?.7:.9,ly:t<TM.a3?-1:0});
  face(g,WX,FY+60,FR,t,{who:'w',col:'#fff',talk:on('b3',t),mood:t>TM.a3?'doubt':'',lx:t>TM.a3?-1:-.4,ly:t<TM.a3?-.8:0});
 }else if(t<LOGO){ // the line of the campaign
  const s=P('b4',0);if(t<s-.05){const u=t-TM.b4;rumour(g,1+u,.14);word(g,'ΤΟ ΨΕΜΑ',W/2,H/2-190,fit(g,'ΤΟ ΨΕΜΑ'),'#fff',{sc:2.2-1.2*over(u+.05,3,9)});const v=u-.5;if(v>0){const px=fit(g,'ΤΡΕΧΕΙ'),x=W/2+wig(v,9,26,5)*(1+v*2),k=-.28*ease(v/.25);for(let i=9;i>0;i--)word(g,'ΤΡΕΧΕΙ',x-i*(38+v*55),H/2+110,px,R,{sk:k,al:.34*(1-i/10)});word(g,'ΤΡΕΧΕΙ',x-(1-ease(v/.2))*1500,H/2+110,px,Y,{sk:k})}}
  else{const u=t-s+.05;g.fillStyle=Y;g.fillRect(-200,-200,W+400,H+400);word(g,'ΕΜΕΙΣ',W/2,H/2-265,fit(g,'ΕΜΕΙΣ'),K,{sc:3-2*over(u,3,10)});if(u>.34)word(g,'ΤΟ',W/2,H/2-20,200,K,{sc:2.2-1.2*over(u-.34,3,11)});if(u>.46){const v=u-.46,p=over(v,3.4,9);g.save();g.translate(W/2,H/2+165);g.rotate(-.035);g.fillStyle=K;g.fillRect(-W*ease(v/.12),-92,2*W*ease(v/.12),184);g.restore();word(g,'ΣΤΑΜΑΤΑΜΕ',W/2,H/2+165,Math.min(170,fit(g,'ΣΤΑΜΑΤΑΜΕ',820)),Y,{sc:2.6-1.6*p,rot:-.035})}}
 }else{ // the two faces lock together and become the logo
  const u=t-LOGO,p=io(seg(u,.12,.72)),f=1-seg(u,.5,.75),end=1-cl((t-END+.45)/.4),sc=1+.35*Math.exp(-11*Math.max(0,u-.72))*(u>.72)+Math.max(0,u-.72)*.005,cy=H/2-40;
  g.save();g.globalAlpha=end;g.translate(W/2,cy);g.scale(sc,sc);g.font='600 196px G';g.letterSpacing='-9px';const k=.85,a=g.measureText('pr').width,b=g.measureText('fmark').width,o=234,x0=-(a+b+o)/2,cx=(x0+a+o/2+2)*k;
  // saucer peeks out from behind the word, then leaves
  const G0=TM.b5+DU.b5+.05,h=over(t-G0,1.7,6),lv=inn(seg(t,G0+1.15,G0+1.6));if(t>G0){saucer(g,250+lv*900,-40-h*185-lv*900,.62,t,{look:-1+2*seg(t,G0+.55,G0+.75)})}
  if(t>G0){g.fillStyle=K;g.fillRect(cx+90,-42,520,150)}
  g.textBaseline='alphabetic';g.fillStyle='#fff';const w=seg(u,.72,.8),q=ease((u-.72)/.35);g.save();g.scale(k,k);g.globalAlpha=end*w;g.save();g.translate(-60*(1-q),0);g.fillText('pr',x0,52);g.restore();g.translate(60*(1-q),0);g.fillText('fmark',x0+a+o,52);g.restore();g.letterSpacing='0px';
  const R0=mix(FR,68*k,p);if(p<1){face(g,mix(MX-W/2,cx-37*k,p),mix(FY+60-cy,0,p),R0,t,{who:'m',col:p>.6?'#fff':Y,f,ring:mix(.17,.154,p),fill:p>.5?'rgba(0,0,0,0)':K});face(g,mix(WX-W/2,cx+37*k,p),mix(FY+60-cy,0,p),R0,t,{who:'w',col:'#fff',f,ring:mix(.17,.154,p),fill:p>.5?'rgba(0,0,0,0)':K})}
  else{g.save();g.translate(cx,0);g.scale(k,k);rings(g,'#fff',ease((u-.72)/.25));g.restore()}
  g.restore();g.save();g.globalAlpha=end;const m=P('b5',0);if(t>m-.05){word(g,'ΕΛΕΓΞΕ ΤΟ,',W/2,cy+230,118,Y,{sc:1.7-.7*over(t-m+.05,3,10)})}if(t>m+.88)word(g,'ΠΡΙΝ ΤΟ ΠΙΣΤΕΨΕΙΣ.',W/2,cy+350,78,'#fff',{sc:1.6-.6*over(t-m-.88,3,10)});g.restore();
 }
 g.restore()}
function rings(g,col,fill){g.save();g.beginPath();g.arc(-37,0,68,0,7);g.clip();g.beginPath();g.arc(37,0,68,0,7);g.fillStyle=Y;g.globalAlpha*=fill;g.fill();g.restore();g.lineWidth=21;g.strokeStyle=col;for(const x of[-37,37]){g.beginPath();g.arc(x,0,68,0,7);g.stroke()}}
const CUTS=[TM.a2-.05,TM.b2-.03,TM.b3-.05,TM.b4-.05,P('b4',0)-.05,LOGO];
const zb=t=>.36*cl((t-LOGO+.22)/.22)*(t<LOGO)+.45*hit(t,LOGO+.72,9)*(t>=LOGO+.72)+.4*hit(t,TM.b2,10)+.35*hit(t,TM.b3,10);
function frame(n){const t=n/FPS,N=t>TM.b4&&t<P('b4',0)?6:3;L.globalAlpha=1;
 for(let i=0;i<N;i++){let s=t+(i/N)*.6/FPS;for(const c of CUTS)if(t<c-1e-6&&s>=c)s=c-1e-4;scene(S,s);L.globalAlpha=1/(i+1);L.drawImage(S.canvas,0,0)}
 const z=zb(t+1e-6);out.setTransform(1,0,0,1,0,0);out.globalAlpha=1;out.drawImage(L.canvas,0,0);
 if(z>.012){const M=14;for(let i=1;i<M;i++){const k=1+z*i/M;out.globalAlpha=1/(i+1);out.drawImage(L.canvas,W/2-W*k/2,H/2-H*k/2,W*k,H*k)}}out.globalAlpha=1}
/*GLITCH*/
const shot=n=>{frame(n);glitch(n);return out.canvas.toDataURL('image/jpeg',.92).slice(23)};
const ready=Promise.all(['900 50px G','600 50px G'].map(f=>document.fonts.load(f,'ΨΑόabcRS!’')));
