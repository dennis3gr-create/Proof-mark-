const seg=(t,a,b)=>cl((t-a)/(b-a)),io=x=>{x=cl(x);return x<.5?4*x**3:1-(2-2*x)**3/2},mix=(a,b,x)=>a+(b-a)*x;
const txt=(g,s,x,y,px,col,{al=1,align='center',wt=600}={})=>{g.save();g.globalAlpha*=al;g.font=wt+' '+px+'px G';g.textAlign=align;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);g.restore()};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const ev=t=>{const f=t*30,i=Math.floor(f);return mix(ENV[i]||0,ENV[i+1]||0,f-i)};
const on=(k,t)=>t>=TM[k]&&t<TM[k]+DU[k]+.1;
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
const MX=300,WX=780,FY=1500,FR=150,CARD=14.25,BOOM=24.35,LOGO=26.35,END=30.4,C27='#19d3ff';
const FW=[[.25,.18],[.75,.13],[.5,.27],[.16,.36],[.86,.34],[.4,.1],[.66,.4]];
function burst(g,x,y,u,s,c){if(u<0||u>1.5)return;const r=ease(u/.9)*s,al=1-cl((u-.5)/1);g.save();g.globalAlpha*=al;g.strokeStyle=c;g.fillStyle=c;g.lineCap='round';for(let i=0;i<18;i++){const a=i/18*Math.PI*2+s,k=.62+.38*hash(i+s),R1=r*k,y1=y+Math.sin(a)*R1+90*u*u;g.lineWidth=7*al+1;g.beginPath();g.moveTo(x+Math.cos(a)*R1*.72,y+Math.sin(a)*R1*.72+70*u*u);g.lineTo(x+Math.cos(a)*R1,y1);g.stroke();if(i%2){g.beginPath();g.arc(x+Math.cos(a)*R1*1.12,y+Math.sin(a)*R1*1.12+110*u*u,6*al+1,0,7);g.fill()}}g.restore()}
function show(g,t,rate,al=1){g.save();g.globalAlpha=al;for(let i=0;i<14;i++){const p=(t*rate+i/14*2.4)%2.4,n=Math.floor((t*rate+i/14*2.4)/2.4),q=FW[(i+n*3)%7];burst(g,q[0]*W+(hash(i+n)-.5)*160,q[1]*H+(hash(i*3+n)-.5)*160,p,150+170*hash(i+n*5),[Y,'#fff',R,C27][(i+n)%4])}g.restore()}
// the visitor: party hat, and a mouth when it speaks
function guest(g,x,y,s,t,{talk=0,look=0,beam=0,mood='',sign='',rot=0,shades=0}={}){const v=talk?ev(t):0;g.save();g.translate(x,y-10*v);g.rotate(rot);g.scale(s,s);
 if(beam>0){const b=g.createLinearGradient(0,40,0,900);b.addColorStop(0,'rgba(255,226,61,.6)');b.addColorStop(1,'rgba(255,226,61,.02)');g.fillStyle=b;g.beginPath();g.moveTo(-70,40);g.lineTo(70,40);g.lineTo(70+190*beam,40+760*beam);g.lineTo(-70-190*beam,40+760*beam);g.closePath();g.fill()}
 if(sign){const w=.05*Math.sin(t*3.2);g.save();g.translate(0,60);g.rotate(w);g.strokeStyle='#fff';g.lineWidth=7;for(const d of[-1,1]){g.beginPath();g.moveTo(d*120,-10);g.lineTo(d*150,70);g.stroke()}g.fillStyle=Y;rr(g,-240,64,480,170,28);g.fill();word(g,sign,0,150,sign.length>4?104:150,K);g.restore()}
 g.fillStyle='#2b2b2b';g.beginPath();g.ellipse(0,-14,128,150,0,Math.PI,0);g.fill();g.lineWidth=9;g.strokeStyle='#fff';g.stroke();
 g.fillStyle=mood==='oops'?'#ff9a5a':'#7be36a';g.beginPath();g.ellipse(0,-66,58,66,0,0,7);g.fill();g.fillRect(-22,-20,44,26);
 const bl=(t%2.1)<.1?.1:1;g.fillStyle=K;for(const d of[-1,1]){g.beginPath();g.ellipse(d*25+look*7,-74,15,(mood==='oops'?17:23)*bl,d*.42,0,7);g.fill();if(bl===1){g.fillStyle='#fff';g.beginPath();g.arc(d*25+look*7-4,-83,4.5,0,7);g.fill();g.fillStyle=K}}
 if(talk){g.beginPath();g.ellipse(0,-30,15,3+13*v,0,0,7);g.fill()}else{g.strokeStyle=K;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-12,-30);g.quadraticCurveTo(0,mood==='oops'?-40:-20,12,-30);g.stroke()}
 g.fillStyle=R;g.beginPath();g.moveTo(-34,-158);g.lineTo(34,-158);g.lineTo(6,-236);g.closePath();g.fill();g.fillStyle=Y;for(const q of[[-10,-172],[12,-184],[2,-206]]){g.beginPath();g.arc(q[0],q[1],6,0,7);g.fill()}g.beginPath();g.arc(6,-238,13,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.ellipse(0,18,250,64,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(0,2,166,26,0,0,7);g.fill();for(let i=0;i<7;i++){const a=(i-3)/3.4;g.fillStyle=[Y,R,C27][(Math.floor(t*9)+i)%3];g.beginPath();g.arc(a*206,34+20*Math.cos(a*1.45),13,0,7);g.fill()}g.restore()}
function shades(g,x,y,r,p){r*=1.13;y+=r*.02;g.save();g.translate(x,y-r*.17-(1-p)*900);g.rotate((1-p)*1.4);g.fillStyle='#fff';for(const d of[-1,1]){rr(g,d*r*.36-r*.31,-r*.2,r*.62,r*.42,r*.12);g.fill()}g.fillStyle=K;for(const d of[-1,1]){rr(g,d*r*.36-r*.26,-r*.15,r*.52,r*.32,r*.08);g.fill()}g.fillStyle='#fff';g.fillRect(-r*.1,-r*.13,r*.2,r*.08);g.globalAlpha=.75;for(const d of[-1,1]){g.beginPath();g.moveTo(d*r*.36-r*.13,-r*.1);g.lineTo(d*r*.36-r*.03,-r*.1);g.lineTo(d*r*.36-r*.13,r*.1);g.lineTo(d*r*.36-r*.21,r*.1);g.closePath();g.fill()}g.restore()}
const duo=(g,t,m,w)=>{if(m)face(g,MX,FY,FR,t,{who:'m',col:Y,...m});if(w)face(g,WX,FY,FR,t,{who:'w',col:'#fff',...w})};
function app(g,t){const a=CARD,o=over(t-a,2.4,9),q='Ακυρώνεται το 2027;',n=Math.floor(seg(t,a+.2,a+.95)*q.length),go=a+1.2,y0=mix(H+300,330,Math.min(1.03,o));g.save();g.translate(0,y0);txt(g,'Τι θέλεις να ελέγξεις;',90,30,64,K,{align:'left',wt:900});g.fillStyle=K;rr(g,70,100,940,400,56);g.fill();txt(g,q.slice(0,n),122,195,66,'#fff',{align:'left'});const pr=t>go?1-.12*Math.exp(-9*(t-go)):1;g.save();g.translate(850,410);g.scale(pr,pr);g.fillStyle=Y;rr(g,-110,-52,220,104,52);g.fill();txt(g,'Πάμε',0,2,50,K);g.restore();if(t>go){g.fillStyle='#fff';rr(g,70,550,940,20,10);g.fill();g.fillStyle=K;rr(g,70,550,Math.max(20,940*io(seg(t,go+.05,TM.w2-.1))),20,10);g.fill()}g.restore();
 const p=io(seg(t,a+.6,go-.03)),k=1.25*(1-.2*Math.exp(-(((t-go)/.05)**2)));g.save();g.translate(mix(1180,868,p),y0+mix(1000,424,p));g.scale(k,k);g.beginPath();for(const q of[[0,0],[0,74],[17,58],[29,86],[43,80],[31,53],[54,53]])g.lineTo(...q);g.closePath();g.lineJoin='round';g.lineWidth=10;g.strokeStyle=K;g.stroke();g.fillStyle='#fff';g.fill();g.restore()}
const CON=[...Array(90)].map((_,i)=>[hash(i+1)*W,hash(i+77),hash(i+155)*7,[Y,'#fff',R,C27][i%4]]);
function confetti(g,u){for(const[x,k,p,c]of CON){const y=-80+u*(420+k*520)+hash(k*99)*-500;if(y<-40||y>H+40)continue;g.save();g.translate(x+Math.sin(u*3+p)*40,y);g.rotate(u*4+p);g.fillStyle=c;g.fillRect(-13,-7,26,14*Math.abs(Math.cos(u*5+p))+2);g.restore()}}
function scene(g,t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=K;g.fillRect(0,0,W,H);
 const sh=18*hit(t,TM.w1,8)+44*hit(t,TM.w2,8)+30*hit(t,TM.c3,8)+34*hit(t,TM.c2,8)+38*hit(t,TM.c1,8)+70*hit(t,BOOM,6)+24*hit(t,TM.u1+DU.u1*.62,8);
 g.save();g.translate(W/2+wig(t,22,sh,1),H/2+wig(t,22,sh,2));g.scale(1+sh*.0009,1+sh*.0009);g.translate(-W/2,-H/2);
 const fx=W/2+Math.sin(t*1.7)*40,fy=500+Math.sin(t*2.9)*16;
 if(t<TM.w1-.05){sky(g,t,t*12);show(g,t,.35,.28);town(g);
  const inY=mix(-400,0,Math.min(1.05,over(t-.1,.9,2.6)));guest(g,fx,fy+inY,1.2,t,{talk:on('u1',t)||on('u1b',t),beam:ease((t-.8)/.5)*.9,sign:t>TM.u1b+.75?'3000':'',look:t<TM.u1?-1:0});
  if(t<TM.u1-.08){if(t<TM.m1+.38)cap(g,'ΜΠΡΟ!',t,TM.m1,1010,'#fff',{max:260});else if(t<TM.m1+1.1)cap(g,'ΕΙΔΑ UFO!',t,TM.m1+.4,1010,Y,{max:230});else{word(g,'ΕΙΔΑ UFO!',W/2,1010,Math.min(230,fit(g,'ΕΙΔΑ UFO!',900)),Y);cap(g,'ΑΛΗΘΕΙΑ ΣΟΥ ΛΕΩ!',t,TM.m1+1.12,1170,'#fff',{max:96})}}
  else if(t<TM.u1+.82)cap(g,'ΠΡΟΣΟΧΗ, ΓΗΙΝΟΙ!',t,TM.u1,1080,'#fff',{max:120});
  else if(t<TM.u1b-.05){const p=TM.u1+.9;cap(g,'ΤΟ 2027',t,p,1010,'#fff',{max:220});const q=TM.u1+DU.u1*.7;if(t>q){const w=ease((t-q)/.16);g.save();g.translate(W/2,1010);g.rotate(-.06);g.fillStyle=R;g.fillRect(-440*w,-14,880*w,28);g.restore()}cap(g,'ΑΚΥΡΩΝΕΤΑΙ!',t,q,1180,K,{max:140,bar:Y,rot:-.03})}
  else{cap(g,'ΠΑΜΕ ΚΑΤΕΥΘΕΙΑΝ',t,TM.u1b,1050,'#fff',{max:100});cap(g,'ΣΤΟ 3000!',t,TM.u1b+.95,1190,Y,{max:170})}
  duo(g,t,{talk:on('m1',t),mood:'wow',lx:.7,ly:-1},t>TM.u1-.1?{mood:'doubt',lx:-.4,ly:-1,}:null);
 }else if(t<CARD){sky(g,t,t*12);show(g,t,.35,.2);town(g);guest(g,fx,fy,1.2,t,{talk:on('u2',t),beam:.5,sign:'3000',look:t>TM.u2+DU.u2?1:-.3,mood:t>TM.m2+.7?'oops':''});
  const gl=over(t-TM.m2-DU.m2b-.25,1.5,6);
  if(t<TM.w1+.5)cap(g,'ΚΑΤΣΕ.',t,TM.w1,1080,'#fff',{max:230});else if(t<TM.u2-.05)cap(g,'ΠΟΥ ΤΟ ΕΙΔΕΣ ΑΥΤΟ;',t,TM.w1+.6,1080,'#fff',{max:130});else if(t<TM.m2-.05)cap(g,'ΣΕ ΕΝΑ STORY.',t,TM.u2+.25,1080,'#7be36a',{max:150});else{cap(g,'ΤΙ UFO ΕΙΣΑΙ',t,TM.m2+DU.m2b,1040,Y,{max:160});cap(g,'ΡΕ BRO;',t,TM.m2+DU.m2b+.62*(DU.m2-DU.m2b),1190,'#fff',{max:180})}
  duo(g,t,{talk:on('m2',t),mood:t>TM.m2?'firm':'wow',lx:.5,ly:-1},{talk:on('w1',t),mood:'doubt',lx:-.5,ly:-1});if(t>TM.m2+DU.m2b+.25)shades(g,MX,FY-(on('m2',t)?9*ev(t):0),FR,Math.min(1.04,gl));
 }else if(t<TM.w2-.05){g.fillStyle=Y;g.fillRect(-200,-200,W+400,H+400);app(g,t);duo(g,t,{col:'#fff',mood:'doubt',ly:-1,lx:.5},{mood:'firm',ly:-1,lx:-.5});shades(g,MX,FY,FR,1);
 }else if(t<TM.c3-.1){sky(g,t,t*12);town(g);const b=TM.w2+DU.w2b,gone=inn(seg(t,TM.u3+1.15,TM.u3+1.75));show(g,t,.35,.25);
  if(gone<1)guest(g,fx+gone*900,fy-gone*900,1.2*(1-gone*.6),t,{talk:on('u3',t),mood:'oops',sign:t<b+.2?'3000':t>TM.u3?'SORRY':'',look:t>TM.u3+.6?1:0,rot:gone*.5+.04*Math.sin(t*11)*(t>TM.w2)});
  if(t<b-.05){const q=over(t-TM.w2,3.2,9);g.save();g.translate(W/2,1110);g.rotate(-.05);g.scale(2-q,2-q);g.fillStyle='#b81a35';rr(g,-430,-150,860,300,54);g.fill();word(g,'ΨΕΥΔΕΣ',0,0,196,'#fff');g.restore()}
  else if(t<TM.u3-.05){cap(g,'ΜΠΑΙΝΟΥΜΕ ΣΤΟ',t,b,925,'#fff',{max:120});cap(g,'2027',t,b+1.15,1130,K,{max:235,bar:Y,rot:-.03})}
  else if(t<TM.u3+1.6){cap(g,'ΩΧ!',t,TM.u3,1000,'#7be36a',{max:200});cap(g,'ΛΑΘΟΣ ΠΛΑΝΗΤΗΣ!',t,TM.u3+.45,1180,'#fff',{max:130})}
  duo(g,t,{mood:t>TM.u3?'':'doubt',ly:-1,lx:.5},{talk:on('w2',t),mood:t>TM.u3?'':'firm',ly:-.6,lx:-.3});shades(g,MX,FY,FR,1);
 }else if(t<BOOM){const i=t<TM.c2-.05?0:t<TM.c1-.05?1:2,k=['c3','c2','c1'][i],bg=[K,Y,R][i],u=t-TM[k]+.05;g.fillStyle=bg;g.fillRect(-200,-200,W+400,H+400);g.strokeStyle=i===1?K:'#fff';g.globalAlpha=.25;g.lineWidth=14;for(let r=0;r<4;r++){g.beginPath();g.arc(W/2,820,((Math.max(0,u)*.9+r*.25)%1)*1100,0,7);g.stroke()}g.globalAlpha=1;word(g,String(3-i),W/2,820,900,i===1?K:i?'#fff':Y,{sc:1.9-.9*over(u,2.8,9)});duo(g,t,{col:i===1?'#fff':Y,talk:1,mood:'wow',ly:-.6},{talk:1,mood:'',ly:-.6});shades(g,MX,FY-9*ev(t),FR,1);
 }else if(t<LOGO){const u=t-BOOM;sky(g,t,t*12);show(g,t,1.25);town(g);word(g,'ΚΑΛΗ ΧΡΟΝΙΑ',W/2,800,Math.min(170,fit(g,'ΚΑΛΗ ΧΡΟΝΙΑ',960)),'#fff',{sc:2-over(u,2.8,9)});if(u>.12)word(g,'2027',W/2,1040,400,Y,{sc:2.2-1.2*over(u-.12,2.8,8)});if(t>TM.m3+.55)cap(g,'BRO 😎'.slice(0,3)+'!',t,TM.m3+.6,1260,'#fff',{max:120});confetti(g,u);
  const j=-Math.abs(Math.sin(u*8))*46;face(g,MX,FY+j,FR,t,{who:'m',col:Y,talk:on('m3',t)});shades(g,MX,FY+j-(on('m3',t)?9*ev(t):0),FR,1);face(g,WX,FY-Math.abs(Math.sin(u*8+1.2))*46,FR,t,{who:'w',col:'#fff',ly:-.5});
 }else{const u=t-LOGO,p=io(seg(u,.12,.72)),f=1-seg(u,.5,.75),end=1-cl((t-END+.45)/.4),sc=1+.35*Math.exp(-11*Math.max(0,u-.72))*(u>.72)+Math.max(0,u-.72)*.005,cy=H/2-40;show(g,t,.6,.35*end);confetti(g,u+2);
  g.save();g.globalAlpha=end;g.translate(W/2,cy);g.scale(sc,sc);g.font='600 196px G';g.letterSpacing='-9px';const k=.85,a=g.measureText('pr').width,b=g.measureText('fmark').width,o=234,x0=-(a+b+o)/2,cx=(x0+a+o/2+2)*k,G0=TM.w5+.55,h=over(t-G0,1.6,6);g.letterSpacing='0px';if(t>G0)guest(g,250,-70-h*150,.52,t,{look:-1,sign:''});g.font='600 196px G';g.letterSpacing='-9px';
  g.textBaseline='alphabetic';g.fillStyle='#fff';const w=seg(u,.72,.8),q=ease((u-.72)/.35);g.save();g.scale(k,k);g.globalAlpha=end*w;g.save();g.translate(-60*(1-q),0);g.fillText('pr',x0,52);g.restore();g.translate(60*(1-q),0);g.fillText('fmark',x0+a+o,52);g.restore();g.letterSpacing='0px';
  const R0=mix(FR,68*k,p);if(p<1){face(g,mix(MX-W/2,cx-37*k,p),mix(FY-cy,0,p),R0,t,{who:'m',col:p>.6?'#fff':Y,f,ring:mix(.17,.154,p),fill:p>.5?'rgba(0,0,0,0)':K});face(g,mix(WX-W/2,cx+37*k,p),mix(FY-cy,0,p),R0,t,{who:'w',col:'#fff',f,ring:mix(.17,.154,p),fill:p>.5?'rgba(0,0,0,0)':K})}else{g.save();g.translate(cx,0);g.scale(k,k);rings(g,'#fff',ease((u-.72)/.25));g.restore()}
  g.restore();g.save();g.globalAlpha=end;const m=TM.w5;if(t>m-.05)word(g,'ΕΛΕΓΞΕ ΤΟ,',W/2,cy+230,118,Y,{sc:1.7-.7*over(t-m+.05,3,10)});if(t>m+.75)word(g,'ΠΡΙΝ ΤΟ ΠΙΣΤΕΨΕΙΣ.',W/2,cy+350,78,'#fff',{sc:1.6-.6*over(t-m-.75,3,10)});g.restore()}
 g.restore()}
function rings(g,col,fill){g.save();g.beginPath();g.arc(-37,0,68,0,7);g.clip();g.beginPath();g.arc(37,0,68,0,7);g.fillStyle=Y;g.globalAlpha*=fill;g.fill();g.restore();g.lineWidth=21;g.strokeStyle=col;for(const x of[-37,37]){g.beginPath();g.arc(x,0,68,0,7);g.stroke()}}
const CUTS=[TM.w1-.05,CARD,TM.w2-.05,TM.c3-.1,TM.c2-.05,TM.c1-.05,BOOM,LOGO];
const zb=t=>.36*cl((t-LOGO+.22)/.22)*(t<LOGO)+.45*hit(t,LOGO+.72,9)*(t>=LOGO+.72)+.4*hit(t,CARD,11)+.35*hit(t,TM.w2,10)+.55*hit(t,BOOM,7);
function frame(n){const t=n/FPS,N=3;L.globalAlpha=1;
 for(let i=0;i<N;i++){let s=t+(i/N)*.6/FPS;for(const c of CUTS)if(t<c-1e-6&&s>=c)s=c-1e-4;scene(S,s);L.globalAlpha=1/(i+1);L.drawImage(S.canvas,0,0)}
 const z=zb(t+1e-6);out.setTransform(1,0,0,1,0,0);out.globalAlpha=1;out.drawImage(L.canvas,0,0);
 if(z>.012){const M=14;for(let i=1;i<M;i++){const k=1+z*i/M;out.globalAlpha=1/(i+1);out.drawImage(L.canvas,W/2-W*k/2,H/2-H*k/2,W*k,H*k)}}out.globalAlpha=1}
/*GLITCH*/
const shot=n=>{frame(n);glitch(n);return out.canvas.toDataURL('image/jpeg',.92).slice(23)};
const ready=Promise.all(['900 50px G','600 50px G'].map(f=>document.fonts.load(f,'ΨΑόabcRS!’')));
