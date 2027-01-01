// copied from public/index.html, so that the advert shows the real mark
const sealEye=(d,R,cx,cy)=>{const h=d<2*R?Math.sqrt(R*R-d*d/4):0;return h?`M${cx} ${(cy-h).toFixed(2)}A${R} ${R} 0 0 1 ${cx} ${(cy+h).toFixed(2)}A${R} ${R} 0 0 1 ${cx} ${(cy-h).toFixed(2)}z`:''};
function sealPaint(x,m,o){const TAU=2*Math.PI;x.save();x.lineCap='butt';x.fillStyle=o.wash;x.beginPath();x.arc(0,0,78,0,TAU);x.fill();const by=new Set(m.all.map(q=>q.n)),on=o.on||(()=>1);
 x.strokeStyle=o.line;x.lineWidth=15;for(let n=0;n<24;n++)if(!by.has(n)||on(m.all.findIndex(q=>q.n===n))<=0){const a=(n/24-.25)*TAU;x.beginPath();x.arc(0,0,90,a-.021,a+.021);x.stroke()}
 m.all.forEach((q,i)=>{const e=on(i);if(e<=0)return;const a=(q.n/24-.25)*TAU,w=.0995;x.save();x.rotate(a);x.translate(90,0);x.scale(e,e);x.translate(-90,0);x.strokeStyle=q.k?o.ok:o.bad;x.lineWidth=16;x.beginPath();x.arc(0,0,90,-w,w);x.stroke();x.translate(90,0);x.rotate(-a);x.strokeStyle=o.key;x.lineWidth=2.6;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(q.k?'M-3.800 .3L-1.200 3 4-2.900':'M-3-3L3 3M3-3L-3 3'));x.restore()});
 const d=o.d??m.d;x.fillStyle=o.eye;x.fill(new Path2D(sealEye(d,32,0,0)));x.strokeStyle=o.ink;x.lineWidth=8;for(const k of[-1,1]){x.beginPath();x.arc(k*d/2,0,32,0,TAU);x.stroke()}
 // words around the ring, letter by letter
 const ring=(t,R,up,wt)=>{if(!t)return;x.fillStyle=o.ink;x.font=`${wt} 13px ${o.font||'Geologica, system-ui, sans-serif'}`;x.textAlign='center';x.textBaseline='alphabetic';const ch=[...t],ws=ch.map(c=>x.measureText(c).width+.5),all=ws.reduce((a,b)=>a+b,0);let p=-all/2;ch.forEach((c,i)=>{const a=(p+ws[i]/2)/R;p+=ws[i];x.save();x.rotate(up?a:-a);x.translate(0,up?-R:R);x.fillText(c,0,0);x.restore()})};
 ring(o.top,112,true,700);ring(o.low,121,false,600);x.restore()}
