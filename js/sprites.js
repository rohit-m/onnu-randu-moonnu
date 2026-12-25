// Every picture in the games, drawn in a 100-unit box: x -50..50, y -100..0 (feet at 0).
'use strict';
const pathC={};
const pa=(col,d)=>{c.fillStyle=col;c.fill(pathC[d]||(pathC[d]=new Path2D(d)))};
const st=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(pathC[d]||(pathC[d]=new Path2D(d)))};
const el=(x,y,rx,ry,col)=>ell(x,y,rx,ry??rx,col);
const re=(x,y,w,h,r,col)=>{c.fillStyle=col;rr(x,y,w,h,r)};

/* ---------- people ---------- */
const PEOPLE={
  ammu:{skin:'#b9774a',hair:'#2a1a1c',top:'#ff8a1f',bot:'#d6246a',style:'plaits',girl:1,s:.8,kid:1},
  amma:{skin:'#b06f45',hair:'#241719',top:'#1c8a5c',bot:'#fff7e2',style:'bun',girl:1,sari:'#e3a81c'},
  achan:{skin:'#a4643c',hair:'#221618',top:'#3d74c9',bot:'#ffffff',style:'short',tash:1},
  chechi:{skin:'#bd7d50',hair:'#2a1a1c',top:'#e8437f',bot:'#7a2ea0',style:'long',girl:1,s:.95},
  chettan:{skin:'#a96a41',hair:'#221618',top:'#ffc21a',bot:'#35506e',style:'quiff',s:.97},
  ammoomma:{skin:'#a96a41',hair:'#d9d5da',top:'#ffffff',bot:'#fff7e2',style:'bun',girl:1,sari:'#c9962b',specs:1,s:.9},
  appooppan:{skin:'#9c5e39',hair:'#e6e3e6',top:'#fff',bot:'#fff',style:'bald',tash:2,s:.93,bare:1,specs:1},
  ammini:{skin:'#b06f45',hair:'#241719',top:'#7b3fb0',bot:'#f6c23c',style:'bun',girl:1},
  raju:{skin:'#94562f',hair:'#1f1416',top:'#e5533a',bot:'#f4f0e6',style:'short',tash:1},
  potter:{skin:'#8c5230',hair:'#cfcacf',top:'#8a9a3b',bot:'#fff',style:'short',tash:2,s:.95},
  teacher:{skin:'#bd7d50',hair:'#2a1a1c',top:'#1f9aa0',bot:'#0f6a70',style:'long',girl:1,specs:1},
  boatman:{skin:'#8c5230',hair:'#1f1416',top:'#fff',bot:'#f2f2f2',style:'short',tash:1,bare:1,towel:'#e2452f'},
  big:{skin:'#a4643c',hair:'#221618',top:'#e5533a',bot:'#ffffff',style:'short',tash:1,s:1.05},
  small:{skin:'#b9774a',hair:'#221618',top:'#3fa647',bot:'#35506e',style:'short',s:.5},
};
const CROWD=['ammini','raju','teacher','chettan','potter','chechi','achan','amma'];
function person(d,o={}){ // o: walk phase, mood, sit, arms up, blink
  const s=d.s||1,w=o.walk?Math.sin(o.walk):0,bob=o.walk?Math.abs(Math.cos(o.walk))*2.5:Math.sin((o.t??E.t)*2.4)*.8;c.save();c.scale(s,s);
  const leg=shade(d.skin,-.12),sk=d.skin,hs=d.kid||s<.6?1.12:1;
  if(!o.sit){re(-10+w*5,-13,8,13,3,leg);re(2-w*5,-13,8,13,3,leg);if(!d.girl){re(-11+w*5,-3,10,4,2,'#5a3722');re(1-w*5,-3,10,4,2,'#5a3722')}}
  c.translate(0,-bob+(o.sit?8:0));
  pa(d.bot,'M-14 -34 L14 -34 L18 -9 Q0 -4 -18 -9Z');pa('rgba(40,20,50,.13)','M3 -34 L14 -34 L18 -9 Q10 -6.5 5 -6.5Z');
  if(d.sari||(!d.girl&&d.bot.startsWith('#f')))st(d.sari||'#c9962b',2.4,'M-17 -11.5 Q0 -7 17 -11.5');
  const up=o.arms?1:0,a1=up?-150:w*28+10,a2=up?150:w*28-10;
  const arm=(x,a)=>{c.save();c.translate(x,-51);c.rotate(a*Math.PI/180);re(-4,-2,8,12,4,d.bare?sk:d.top);re(-3.6,7,7.2,14,3.6,sk);c.restore()};
  arm(-14,a1);
  pa(d.bare?sk:d.top,'M-13 -55 Q0 -60 13 -55 L15 -32 Q0 -28 -15 -32Z');pa('rgba(40,20,50,.13)','M4 -57 Q10 -57 13 -55 L15 -32 Q11 -30 6 -30Z');
  if(d.sari){pa('#fff7e2','M-13 -55 L-5 -57 L15 -33 L13 -31 L2 -31Z');st(d.sari,2.2,'M-5 -57 L14 -33')}
  if(d.towel)st(d.towel,6,'M-9 -56 Q-12 -44 -9 -36');
  if(d.bare&&!d.towel)st('#fff',5,'M8 -56 Q12 -46 9 -37');
  arm(14,a2);
  c.translate(0,-57);c.scale(hs,hs);
  if(d.style==='long')pa(d.hair,'M-19 -20 Q-23 8 -13 14 L13 14 Q23 8 19 -20Z');
  if(d.style==='plaits'){st(d.hair,7,'M-15 -8 Q-23 2 -20 13');st(d.hair,7,'M15 -8 Q23 2 20 13');el(-20,14,4,4,'#ffe14d');el(20,14,4,4,'#ffe14d')}
  if(d.style==='bun')el(0,-37,9,8,d.hair),el(-6,-39,3.4,3.4,'#fff'),el(0,-43,3.4,3.4,'#fff'),el(6,-39,3.4,3.4,'#fff');
  el(-18,-15,4,5,shade(sk,-.1));el(18,-15,4,5,shade(sk,-.1));el(0,-17,18.5,18,sk);
  c.save();c.beginPath();c.ellipse(0,-17,18.5,18,0,0,TAU);c.clip();el(13,-10,10,20,'rgba(60,20,20,.1)');
  const H=d.hair;
  if(d.style==='bald'){el(-19,-17,6,9,H);el(19,-17,6,9,H)}
  else if(d.girl)pa(H,'M-20 -10 Q-18 -28 0 -30 Q18 -28 20 -10 L22 -40 L-22 -40Z');
  else if(d.style==='quiff')pa(H,'M-20 -18 Q-14 -27 2 -25 Q14 -25 20 -16 L22 -40 L-22 -40Z');
  else pa(H,'M-20 -17 Q-10 -28 6 -26 Q16 -25 20 -16 L22 -40 L-22 -40Z');
  c.restore();if(d.style==='quiff')pa(H,'M-10 -32 Q2 -46 15 -33 Q8 -29 -10 -30Z');
  const m=o.mood||'happy',bl=((o.t??E.t)+s*7)%3.7<.12||m==='sleep';
  for(const x of[-7,7]){if(bl)st('#2a1a1c',2,`M${x-3} -14 Q${x} -12 ${x+3} -14`);else{el(x,-14,2.7,3.5,'#2a1a1c');el(x+.9,-15.3,1,1,'#fff')}}
  if(m==='sad'||m==='cross'){st('#2a1a1c',2,m==='cross'?'M-11 -22 L-4 -19':'M-11 -19 L-4 -22');st('#2a1a1c',2,m==='cross'?'M11 -22 L4 -19':'M11 -19 L4 -22')}
  if(d.specs){c.strokeStyle='#3a2a2c';c.lineWidth=1.6;for(const x of[-7,7]){c.beginPath();c.arc(x,-14,6,0,TAU);c.stroke()}st('#3a2a2c',1.6,'M-1 -14 L1 -14')}
  if(d.girl)el(0,-22,1.7,1.7,'#c2182b');
  if(d.tash)pa(d.tash>1?'#e6e3e6':'#2a1a1c','M-9 -6 Q-4 -10 0 -8 Q4 -10 9 -6 Q4 -5 0 -6 Q-4 -5 -9 -6Z');
  if(m==='sad'||m==='cross')st('#6b2320',2,'M-4 -2 Q0 -6 4 -2');else if(m==='open')el(0,-3.5,3.5,4,'#6b2320');else st('#6b2320',2,d.tash?'M-3 -4 Q0 -1.5 3 -4':'M-5 -6 Q0 -1 5 -6');
  if(d.girl||s<.6){el(-12,-8,3,2,'rgba(230,80,80,.35)');el(12,-8,3,2,'rgba(230,80,80,.35)')}
  c.restore();
}
function elephant(o={}){ // side view facing right
  const w=o.walk?Math.sin(o.walk):0,b=o.walk?Math.abs(w)*2:Math.sin(E.t*2)*.7,G=o.col||'#8d93a6',D=shade(G,-.2),tr=o.trunk||0;
  re(-30-w*4,-24,14,24,5,D);re(10+w*4,-24,14,24,5,D);
  c.save();c.translate(0,-b);st(D,3.5,`M-37 -46 Q-46 -36 ${-42+w*3} -26`);
  el(-6,-42,34,25,D);el(-8,-45,32,22,G);el(-14,-54,18,9,shade(G,.13));
  if(o.cloth){pa(o.cloth,'M-24 -66 Q-6 -70 10 -65 L12 -40 Q-6 -34 -26 -41Z');st('#ffd23c',3,'M-26 -42 Q-6 -35 12 -41')}
  re(-24+w*4,-22,14,22,5,G);re(2-w*4,-22,14,22,5,G);for(const x of[-24+w*4,2-w*4]){el(x+4,-2,2.2,1.7,'#e8e2dc');el(x+9,-2,2.2,1.7,'#e8e2dc')}
  c.translate(24,-54);const A=tr*-1.3+Math.sin(E.t*1.7)*.05;
  c.save();c.translate(11,3);c.rotate(A);c.strokeStyle=D;c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(14,8,11,25);c.stroke();c.strokeStyle=G;c.lineWidth=10;c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(12,8,9,25);c.stroke();c.lineWidth=8;c.beginPath();c.moveTo(9,24);c.quadraticCurveTo(9,33,17,32);c.stroke();c.restore();
  el(1,-4,21,20,D);el(0,-6,20,18,G);pa('#fff8ea','M10 9 Q18 14 21 9 Q17 8 14 4Z');
  if(o.gold){pa('#f2b81e','M-1 -23 Q10 -26 17 -12 L16 8 Q12 12 8 6 Q0 -6 -1 -23Z');for(const[x,y]of[[5,-17],[10,-12],[8,-6],[13,-4],[12,3]])el(x,y,2.2,2.2,'#fff0a6')}
  el(9,-7,2.6,3.3,'#241a26');el(9.8,-8.2,1,1,'#fff');
  c.save();c.translate(-7,-6);c.scale(1+Math.sin(E.t*3)*.06,1);el(-4,2,15,18,D);el(-5,1,12,15,shade('#d99a9a',-.06));el(-6.5,0,11,14.5,G);c.restore();c.restore();
}
const duck=(m='happy',o={})=>{const col=o.col||'#fff6dc',w=Math.sin(E.t*5+(o.p||0))*1.5;pa('#f08a1c','M-10 -6 L-14 0 L-2 0Z');pa('#f08a1c','M8 -6 L4 0 L16 0Z');el(-4,-22,28,19,shade(col,-.14));el(-6,-25,26,16,col);pa(shade(col,-.1),'M-34 -26 L-44 -38 L-26 -38Z');el(-8,-24,15,9,shade(col,-.09));
  c.translate(16,-52+w);el(0,0,21,20,shade(col,-.12));el(-1,-2,20,18,col);pa('#ff9d1c','M13 -4 Q30 -4 31 3 Q24 9 12 7Z');
  if(m==='sad'){st('#2a1a1c',2.4,'M-3 -9 L5 -12');st('#2a1a1c',2.4,'M14 -11 L20 -8');el(2,-3,3,3.6,'#2a1a1c');el(14,-3,3,3.6,'#2a1a1c');el(0,6,3,5,'#4aa8f0');el(15,8,2.6,4.4,'#4aa8f0')}
  else if(m==='angry'){el(0,2,17,8,'rgba(230,60,40,.35)');st('#c2182b',3.6,'M-6 -13 L5 -7');st('#c2182b',3.6,'M22 -13 L12 -7');el(2,-3,3,3,'#2a1a1c');el(14,-3,3,3,'#2a1a1c')}
  else if(m==='scared'){el(1,-5,7,8,'#fff');el(15,-5,6,8,'#fff');c.lineWidth=1.5;c.strokeStyle='#2a1a1c';c.beginPath();c.ellipse(1,-5,7,8,0,0,TAU);c.stroke();c.beginPath();c.ellipse(15,-5,6,8,0,0,TAU);c.stroke();el(1,-4,2,2,'#2a1a1c');el(15,-4,2,2,'#2a1a1c');st('#2a1a1c',2,'M-14 -18 L-18 -26');st('#2a1a1c',2,'M-2 -23 L-2 -32');st('#2a1a1c',2,'M10 -21 L15 -29')}
  else{st('#2a1a1c',2.8,'M-2 -3 Q2 -9 6 -3');st('#2a1a1c',2.8,'M11 -3 Q15 -9 19 -3');el(-6,3,4,3,'rgba(255,110,110,.55)')}};
const fishy=(col,s=1)=>{c.save();c.translate(0,-45);c.scale(s,s);pa(shade(col,-.2),'M-22 0 L-46 -20 Q-38 0 -46 20Z');pa(shade(col,-.15),'M-8 -18 Q4 -36 18 -20Z');el(4,0,32,21,shade(col,-.14));el(4,-3,31,17,col);el(6,-9,20,7,shade(col,.22));st(shade(col,-.3),2.5,'M14 -13 Q8 0 14 13');el(23,-5,5.5,6,'#fff');el(24.5,-5,2.8,3.4,'#241a26');pa(shade(col,-.28),'M-4 2 Q-16 4 -12 12 Q-2 12 4 6Z');c.restore()};
const jar=(fill,extra)=>{re(-24,-66,48,64,10,'#dff0ee');re(-20,-46,40,40,7,fill);extra&&extra();re(-24,-66,9,64,5,'rgba(255,255,255,.55)');re(-26,-78,52,14,5,'#b5702e');re(-26,-78,52,5,3,'#d2904a')};
const bowl=(food,top,col='#c8ccd6')=>{el(0,-4,26,5,'rgba(20,20,40,.15)');pa(shade(col,-.12),'M-38 -40 Q-34 -4 0 -4 Q34 -4 38 -40Z');pa(shade(col,-.3),'M10 -5 Q34 -8 38 -40 L20 -40Z');el(0,-40,38,14,shade(col,.3));el(0,-39,32,10.5,food);top&&top()};
const cup=(liq,glass)=>{pa(glass||'rgba(225,240,245,.95)','M-22 -74 L22 -74 L16 -4 Q0 2 -16 -4Z');if(liq){pa(liq,'M-20 -60 L20 -60 L15 -6 Q0 -1 -15 -6Z');el(0,-60,20,5,shade(liq,.25))}pa('rgba(255,255,255,.5)','M-17 -70 L-11 -70 L-9 -8 L-13 -8Z');for(const x of[-6,3,12])st('rgba(255,255,255,.28)',1.6,`M${x} -56 L${x*.75} -8`);c.strokeStyle='#9fb6c2';c.lineWidth=2;c.beginPath();c.ellipse(0,-74,22,5,0,0,TAU);c.stroke()};
const arrow=a=>{c.save();c.translate(0,-50);c.rotate(a);pa('#d6246a','M0 -40 L34 -2 L14 -2 L14 36 L-14 36 L-14 -2 L-34 -2Z');pa('#f45a93','M0 -40 L-34 -2 L-14 -2 L-14 36 L-6 36 L-6 -14Z');c.restore()};
const glassy=l=>{cup();c.save();c.beginPath();c.rect(-30,-4-62*l,60,62*l+8);c.clip();pa('#b8692e','M-21.5 -72 L21.5 -72 L15 -5 Q0 0 -15 -5Z');c.restore();el(0,-4-62*l,16+5*l,4.5,'#dca066')};
const SP={
  aup:()=>arrow(0),adown:()=>arrow(Math.PI),aleft:()=>arrow(-Math.PI/2),aright:()=>arrow(Math.PI/2),
  nw:()=>arrow(-1.05),ne:()=>arrow(1.05),sw:()=>arrow(-2.09),se:()=>arrow(2.09),
  both:()=>{c.save();c.translate(-22,-16);c.scale(.62,.66);arrow(-Math.PI/2);c.restore();c.save();c.translate(22,-16);c.scale(.62,.66);arrow(Math.PI/2);c.restore()},
  stop:()=>{pa('#c4211f','M-18 -90 L18 -90 L42 -66 L42 -32 L18 -8 L-18 -8 L-42 -32 L-42 -66Z');pa('#ea4335','M-16 -85 L16 -85 L37 -64 L37 -36 L16 -15 L-16 -15 L-37 -36 L-37 -64Z');for(const[x,h]of[[-15,24],[-6,30],[3,30],[12,25]])re(x,-52-h+18,7,h,3.5,'#fff');re(-15,-44,34,20,8,'#fff');st('#fff',8,'M-22 -44 L-14 -32')},
  jump:()=>{for(const x of[-22,0,22])st('#d6246a',5,`M${x} -4 L${x} -14`);c.save();c.translate(0,-22);c.scale(.75,.75);person(PEOPLE.ammu,{arms:1});c.restore()},
  duckdown:()=>{c.save();c.translate(0,0);c.scale(1.05,.62);person(PEOPLE.ammu,{t:1});c.restore();c.save();c.translate(0,-62);c.scale(.34,.34);arrow(Math.PI);c.restore()},
  run:()=>{st('#d6246a',5,'M-46 -58 L-30 -58');st('#d6246a',5,'M-48 -40 L-30 -40');st('#d6246a',5,'M-44 -22 L-28 -22');c.save();c.translate(8,0);c.rotate(.14);person(PEOPLE.ammu,{walk:1.3});c.restore()},
  house:()=>{pa('#e9d9bd','M-32 -46 L6 -46 L6 -4 L-32 -4Z');pa('#c9b48f','M6 -46 L34 -52 L34 -10 L6 -4Z');pa('#c4522e','M-42 -42 L-20 -78 L22 -82 L10 -42Z');pa('#963a1c','M10 -42 L22 -82 L44 -50Z');pa('#6b3d22','M-20 -32 L-6 -32 L-6 -4 L-20 -4Z');pa('#3a6f78','M14 -38 L27 -41 L27 -26 L14 -23Z');st('#e07a52',3,'M-20 -78 L22 -82')},
  shop:()=>{pa('#ffe8b0','M-38 -60 L38 -60 L38 -4 L-38 -4Z');pa('#5a3722','M-30 -46 L30 -46 L30 -24 L-30 -24Z');re(-34,-26,68,10,3,'#b5702e');for(let i=0;i<6;i++)pa(i%2?'#fff':'#1d8a84',`M${-44+i*14.7} -78 L${-29.3+i*14.7} -78 L${-29.3+i*14.7} -54 Q${-36.6+i*14.7} -46 ${-44+i*14.7} -54Z`);for(const[x,q]of[[-20,'#ffc91f'],[-6,'#e23b2e'],[8,'#3fa647'],[21,'#ffc91f']])el(x,-32,6,6,q)},
  school:()=>{pa('#ffd968','M-42 -48 L42 -48 L42 -4 L-42 -4Z');pa('#c4522e','M-48 -46 L-30 -66 L30 -66 L48 -46Z');pa('#fff','M-14 -72 L0 -86 L14 -72 L14 -4 L-14 -4Z');re(-7,-28,14,24,3,'#6b3d22');el(0,-56,8,8,'#3a6f78');st('#fff',2,'M0 -61 L0 -56 L4 -54');for(const x of[-34,22])re(x,-38,13,16,2,'#3a6f78');st('#6b3d22',2.5,'M0 -86 L0 -99');pa('#e23b2e','M0 -99 L15 -94 L0 -89Z')},
  temple:()=>{pa('#e6d2ae','M-34 -26 L34 -26 L34 -4 L-34 -4Z');pa('#8c4a26','M-46 -26 L-28 -46 L28 -46 L46 -26Z');pa('#b5612f','M-46 -26 L-28 -46 L0 -46 L-4 -26Z');pa('#e6d2ae','M-20 -54 L20 -54 L20 -46 L-20 -46Z');pa('#8c4a26','M-32 -54 L0 -84 L32 -54Z');pa('#b5612f','M-32 -54 L0 -84 L-3 -54Z');re(-7,-22,14,18,2,'#5a2f18');el(0,-88,4,4,'#ffc91f');st('#ffc91f',3,'M0 -90 L0 -98');for(const x of[-24,20])re(x,-20,5,10,2,'#ffc91f')},
  lamp:()=>{el(0,-6,26,7,'#a8741a');re(-22,-13,44,8,4,'#e0a526');re(-4.5,-64,9,54,4,'#e0a526');re(1,-64,3.5,54,2,'#b5801a');el(0,-34,9,5,'#f0c14a');el(0,-66,32,9,'#b5801a');el(0,-69,32,8,'#f2c545');const f=Math.sin(E.t*9)*2;for(const x of[-24,0,24]){pa('#ff8a1f',`M${x-5} -72 Q${x+f*.4} ${-96+f} ${x+5} -72Z`);el(x,-75,2.6,5,'#fff2a8')}},
  umbrella:()=>{st('#5a3722',4,'M0 -80 L0 -12 Q0 -3 8 -3 Q15 -3 15 -11');pa('#d6246a','M-44 -46 Q-38 -88 0 -90 Q38 -88 44 -46 Q34 -54 22 -46 Q11 -54 0 -46 Q-11 -54 -22 -46 Q-34 -54 -44 -46Z');pa('#ffc91f','M-22 -46 Q-16 -84 0 -90 Q16 -84 22 -46 Q11 -54 0 -46 Q-11 -54 -22 -46Z');st('#5a3722',4,'M0 -90 L0 -96')},
  key:()=>{c.save();c.translate(0,-50);c.rotate(-.7);c.strokeStyle='#e0a526';c.lineWidth=10;c.beginPath();c.arc(-22,0,14,0,TAU);c.stroke();re(-8,-5,48,10,3,'#e0a526');re(22,3,7,13,2,'#e0a526');re(33,3,7,16,2,'#e0a526');re(-6,-5,44,3.5,2,'#ffdc7a');c.restore()},
  book:()=>{pa('#8f1d2c','M-40 -62 L6 -78 L42 -60 L-4 -42Z');pa('#c9273b','M-40 -66 L6 -82 L42 -64 L-4 -46Z');pa('#fff7e2','M-4 -44 L42 -61 L42 -48 L-4 -30Z');pa('#a81d30','M-40 -66 L-4 -46 L-4 -28 L-40 -48Z');pa('#8f1d2c','M-4 -30 L42 -48 L42 -45 L-4 -26Z');st('#ffd968',3,'M-16 -66 L10 -74')},
  flower:()=>{st('#3a8a3f',5,'M0 -40 Q-4 -20 0 -2');pa('#4fae52','M-1 -16 Q-22 -30 -26 -18 Q-16 -6 -1 -12Z');for(let i=0;i<8;i++){const a=i/8*TAU;el(Math.cos(a)*18,-60+Math.sin(a)*18,11,11,i%2?'#ff8a1f':'#ff9f3a')}el(0,-60,14,14,'#ffc91f');el(0,-60,8,8,'#e87a10')},
  gift:()=>{pa('#d6246a','M-28 -44 L2 -36 L2 -2 L-28 -10Z');pa('#a81550','M2 -36 L30 -44 L30 -10 L2 -2Z');pa('#f45a93','M-28 -44 L0 -54 L30 -44 L2 -36Z');pa('#ffd23c','M-16 -41 L-9 -39 L-9 -5 L-16 -7Z');pa('#e0a526','M13 -39 L20 -41 L20 -7 L13 -5Z');el(-8,-56,9,6,'#ffd23c');el(10,-56,9,6,'#ffd23c');el(1,-52,4,4,'#e0a526')},
  fire:()=>{const f=Math.sin(E.t*8)*3;pa('#e8441f',`M-28 -20 Q-34 -50 -12 -66 Q-10 -52 -4 -52 Q-6 -78 10 ${-94+f} Q8 -72 22 -58 Q36 -42 28 -20 Q20 -2 0 -2 Q-20 -2 -28 -20Z`);pa('#ff9d1c',`M-18 -18 Q-20 -38 -6 -48 Q-2 -36 4 -40 Q2 -54 10 ${-64+f} Q10 -48 18 -38 Q24 -22 14 -8 Q0 0 -14 -8Z`);pa('#ffe57a','M-9 -14 Q-8 -28 2 -34 Q12 -22 9 -10 Q0 -2 -9 -14Z')},
  ice:()=>{pa('#8fd4f0','M-32 -56 L0 -40 L0 -4 L-32 -20Z');pa('#5fb4dc','M32 -56 L0 -40 L0 -4 L32 -20Z');pa('#d6f3ff','M0 -72 L32 -56 L0 -40 L-32 -56Z');st('#fff',4,'M-24 -44 L-24 -30');st('#fff',4,'M-14 -39 L-14 -32');for(const[x,y]of[[-34,-84],[34,-82],[2,-90]]){st('#5fb4dc',3,`M${x-7} ${y} L${x+7} ${y}`);st('#5fb4dc',3,`M${x} ${y-7} L${x} ${y+7}`)}},
  potnew:()=>{el(0,-32,32,28,'#b5512a');el(-3,-35,29,24,'#dc7340');re(-15,-68,30,12,5,'#b5512a');el(0,-68,18,6,'#f09a66');el(0,-68,12,3.6,'#5a2413');st('#ffe14d',3.5,'M-29 -38 Q0 -26 29 -38');for(const[x,y,s]of[[34,-78,8],[-34,-72,6]]){st('#ffc91f',3,`M${x-s} ${y} L${x+s} ${y}`);st('#ffc91f',3,`M${x} ${y-s} L${x} ${y+s}`)}},
  potold:()=>{el(0,-32,32,28,'#6a5a50');el(-3,-35,29,24,'#8c7a6c');pa('#6a5a50','M-15 -56 L-15 -68 L-6 -64 L0 -70 L15 -64 L15 -56Z');st('#4a3d36',3,'M-8 -58 L-2 -46 L-10 -36 L-3 -24');st('#4a3d36',2.4,'M14 -44 L20 -34 L15 -26');st('#c9c2bc',1.5,'M22 -68 L38 -84 M24 -74 L36 -72 M28 -82 L32 -68')},
  cat:()=>{const t=Math.sin(E.t*3)*4;st('#e08a2a',8,`M24 -14 Q42 -18 ${36+t} -40`);el(4,-20,25,19,'#e08a2a');re(-14,-14,9,14,4,'#f7a13f');re(14,-14,9,14,4,'#d07a1c');pa('#e08a2a','M-34 -56 L-32 -80 L-16 -66Z');pa('#e08a2a','M10 -56 L8 -80 L-8 -66Z');el(-12,-50,23,20,'#f7a13f');for(const x of[-18,-12,-6])st('#c96f16',3,`M${x} -69 L${x} -62`);el(-20,-51,3.4,4.6,'#241a26');el(-4,-51,3.4,4.6,'#241a26');pa('#e05a6a','M-15 -44 L-9 -44 L-12 -40Z');st('#fff',1.6,'M-24 -42 L-38 -45 M-24 -39 L-38 -37 M0 -42 L14 -45 M0 -39 L14 -37')},
  dog:()=>{const t=Math.sin(E.t*9)*5;st('#a8713f',7,`M26 -24 Q38 -30 ${38+t} -44`);el(4,-22,26,17,'#a8713f');re(-16,-16,9,16,4,'#c48a54');re(16,-16,9,16,4,'#93602f');el(-14,-50,21,19,'#c48a54');el(-22,-42,13,10,'#e6c39a');pa('#7a4c24','M-2 -66 Q16 -64 10 -40 Q0 -44 -2 -56Z');pa('#7a4c24','M-26 -66 Q-40 -62 -36 -44 Q-28 -48 -26 -58Z');el(-20,-54,3,3.8,'#241a26');el(-7,-54,3,3.8,'#241a26');el(-26,-46,5,3.6,'#241a26');pa('#ee6a7a','M-24 -36 Q-18 -24 -14 -36Z')},
  hen:()=>{pa('#7a2414','M20 -30 Q48 -48 40 -62 Q28 -58 16 -40Z');pa('#b5381c','M20 -26 Q46 -36 46 -48 Q30 -50 14 -36Z');st('#f0a01c',3.5,'M-4 -12 L-4 -1 M8 -12 L8 -1');el(2,-28,25,19,'#d9612a');el(6,-28,14,9,'#b5451a');pa('#d9612a','M-20 -28 Q-26 -60 -10 -66 Q4 -60 4 -36Z');el(-12,-60,12,12,'#e8763c');pa('#d61f2c','M-20 -70 Q-18 -82 -12 -74 Q-8 -84 -4 -74 Q2 -78 0 -68Z');pa('#ffb01f','M-23 -62 L-34 -57 L-22 -54Z');pa('#d61f2c','M-22 -53 Q-24 -42 -17 -46Z');el(-15,-62,2.4,3,'#241a26')},
  cow:()=>{re(-24,-22,9,22,3,'#d8cfc4');re(18,-22,9,22,3,'#d8cfc4');el(2,-36,32,20,'#f5eee6');el(14,-42,14,10,'#8a5a3a');el(-6,-28,9,6,'#8a5a3a');re(-14,-20,9,20,3,'#f5eee6');re(8,-20,9,20,3,'#f5eee6');st('#d8cfc4',4,'M33 -42 Q42 -30 38 -16');pa('#e6d2a0','M-38 -68 Q-46 -80 -36 -86 Q-38 -74 -30 -70Z');pa('#e6d2a0','M-16 -68 Q-8 -80 -18 -86 Q-16 -74 -24 -70Z');el(-42,-62,8,5,'#8a5a3a');el(-12,-62,8,5,'#8a5a3a');el(-27,-56,15,17,'#f5eee6');el(-28,-45,13,9,'#f0b0a8');el(-32,-45,2,2.6,'#a8605c');el(-24,-45,2,2.6,'#a8605c');el(-33,-60,2.8,3.6,'#241a26');el(-21,-60,2.8,3.6,'#241a26')},
  monkey:()=>{st('#7a4c2c',5,'M18 -14 Q44 -10 40 -38 Q38 -50 30 -44');el(4,-22,20,20,'#8f5c38');el(2,-18,12,13,'#e0b48a');re(-14,-8,14,8,4,'#7a4c2c');re(8,-8,14,8,4,'#7a4c2c');el(-24,-56,9,9,'#e0b48a');el(22,-56,9,9,'#e0b48a');el(-1,-58,22,21,'#8f5c38');el(-1,-52,17,14,'#f0cba2');el(-8,-61,8,8,'#f0cba2');el(6,-61,8,8,'#f0cba2');el(-7,-60,3,3.8,'#241a26');el(5,-60,3,3.8,'#241a26');st('#7a3a24',2.4,'M-8 -48 Q-1 -41 6 -48')},
  crow:()=>{st('#4a4450',3.5,'M-4 -14 L-6 -1 M8 -14 L8 -1');pa('#1f1a28','M16 -36 L46 -22 L20 -20Z');el(2,-30,25,17,'#2f2838');pa('#45405a','M-6 -40 Q24 -44 34 -24 Q8 -18 -6 -30Z');el(-16,-52,15,14,'#4a4560');pa('#1a1620','M-28 -56 L-48 -49 L-27 -46Z');el(-20,-55,3.4,3.8,'#fff');el(-20.8,-55,2,2.4,'#111')},
  elephant:()=>elephant(),
  tea:()=>cup('#b8692e'),coffee:()=>{cup('#4a2513');el(0,-60,19,5,'#a87848')},water:()=>cup('#8ed2ee'),milk:()=>cup('#fffdf6','rgba(190,215,230,.95)'),
  g1:()=>glassy(.25),g2:()=>glassy(.52),g3:()=>glassy(.96),
  banana:()=>{pa('#e0a010','M-34 -70 Q-34 -14 32 -14 Q40 -18 34 -24 Q-6 -26 -20 -72Z');pa('#ffd23c','M-34 -72 Q-28 -22 33 -20 Q-4 -26 -20 -74Z');re(-34,-80,13,11,3,'#6b4a1a');el(35,-19,4,4,'#6b4a1a')},
  vada:()=>{el(0,-22,36,20,'#8f4f1c');el(0,-28,36,19,'#c97a30');el(-8,-34,18,7,'#e09a4c');el(0,-28,10,5,'#7a3f14');for(const[x,y]of[[-22,-24],[20,-34],[14,-18],[-14,-40]])el(x,y,2.4,2,'#5a8a2c')},
  dosa:()=>{el(0,-14,46,13,'#dfe6ea');pa('#a8611c','M-40 -22 Q-36 -46 30 -44 Q46 -36 38 -20 Q-10 -10 -40 -22Z');pa('#e0a04a','M-40 -26 Q-34 -50 30 -48 Q42 -40 34 -28 Q-10 -18 -40 -26Z');st('#c47a28',3,'M-28 -32 Q0 -42 28 -40');el(-38,-24,5,7,'#7a4312')},
  idli:()=>{el(0,-12,44,12,'#c8d2d8');for(const[x,y]of[[-17,-16],[17,-16],[0,-26]]){el(x,y,19,11,'#dcd6c8');el(x,y-4,19,10,'#fffdf4')}el(2,-14,8,4,'#7fb84a')},
  coin:()=>{el(0,-46,34,36,'#b07a14');el(-3,-48,33,35,'#f2c030');el(-3,-48,26,28,'#e0a820');txt('₹',-3,-46,40,'#7a4f08')},
  ladle:()=>{st('#8a94a0',7,'M-6 -36 L22 -92');pa('#6a7480','M-36 -40 Q-34 -8 -10 -8 Q14 -8 14 -40Z');el(-11,-40,25,8,'#fff3d6');pa('#fff3d6','M-36 -38 Q-42 -20 -36 -14 Q-30 -20 -32 -38Z')},
  spread:()=>{el(0,-24,44,18,'#3a3f48');el(0,-28,34,12,'#fff3d6');c.strokeStyle='#d9b878';c.lineWidth=3;for(const r of[.35,.7]){c.beginPath();c.ellipse(0,-28,34*r,12*r,0,0,TAU);c.stroke()}st('#8a94a0',7,'M10 -34 L30 -86');el(8,-32,12,6,'#aab4be')},
  spatula:()=>{st('#6b3d22',9,'M8 -56 L26 -92');pa('#8a94a0','M-34 -22 L-6 -50 L14 -44 L-4 -8Z');pa('#c0cad2','M-34 -24 L-6 -52 L4 -49 L-18 -16Z');st('#d6246a',5,'M-40 -52 Q-30 -82 0 -82');pa('#d6246a','M-48 -56 L-30 -54 L-42 -40Z')},
  plate:()=>{el(0,-20,46,18,'#aab6be');el(0,-24,46,18,'#eef4f6');el(0,-24,32,11,'#d3dde2');c.save();c.translate(0,-44);c.scale(.55,.5);arrow(0);c.restore()},
  mango:()=>{pa('#d97a10','M-30 -40 Q-30 -78 6 -80 Q38 -74 34 -40 Q28 -6 -4 -6 Q-28 -8 -30 -40Z');pa('#ffb01f','M-28 -44 Q-26 -76 6 -78 Q30 -72 24 -42 Q16 -14 -6 -12 Q-26 -14 -28 -44Z');el(-12,-58,9,12,'#ffd968');st('#6b4a1a',5,'M6 -78 L10 -90');pa('#3fa647','M10 -88 Q30 -98 38 -84 Q24 -76 10 -88Z')},
  coconut:()=>{el(0,-38,34,33,'#5f3a1c');el(-4,-42,29,27,'#8a5a2f');st('#a8764a',2.4,'M-26 -52 Q-10 -46 -2 -66 M-28 -34 Q-6 -30 8 -52 M-16 -18 Q8 -20 18 -40');for(const[x,y]of[[8,-52],[17,-44],[7,-40]])el(x,y,3.4,3.4,'#3a2010')},
  lime:()=>{el(0,-38,33,28,'#5f8f1c');el(-3,-41,29,23,'#9acb34');pa('#5f8f1c','M28 -44 L42 -40 L30 -32Z');el(-13,-49,10,7,'#cfeb7a');pa('#3a8a3f','M-20 -62 Q-34 -78 -40 -64 Q-32 -56 -20 -62Z')},
  tomato:()=>{el(0,-36,36,31,'#a81d1a');el(-3,-39,32,26,'#e8392c');el(-14,-48,10,7,'#ff8a72');pa('#3a8a3f','M0 -64 L-20 -70 L-9 -60 L-17 -50 L0 -57 L17 -50 L9 -60 L20 -70Z');st('#3a8a3f',4,'M0 -64 L3 -76')},
  melon:()=>{pa('#2c7a34','M-46 -56 Q-40 -8 0 -8 Q40 -8 46 -56Z');pa('#d8efb8','M-41 -56 Q-36 -14 0 -14 Q36 -14 41 -56Z');pa('#ef4256','M-37 -56 Q-32 -19 0 -19 Q32 -19 37 -56Z');for(const[x,y]of[[-20,-46],[0,-46],[20,-46],[-10,-33],[10,-33]])el(x,y,2.6,4,'#2a1418')},
  pineapple:()=>{for(const[a,b]of[[-20,-88],[20,-88],[0,-98],[-32,-74],[32,-74]])pa('#3a8a3f',`M-8 -58 Q${a*.5} -72 ${a} ${b} Q${a*.8+4} -72 8 -58Z`);el(0,-32,25,30,'#c47a10');el(-2,-34,22,26,'#f2b01f');st('#b56a08',2.4,'M-20 -46 L12 -10 M-10 -58 L21 -26 M20 -46 L-12 -10 M10 -58 L-21 -26 M0 -60 L-22 -36 M0 -60 L22 -36')},
  sugar:()=>jar('#fffdf8',()=>{for(const[x,y]of[[-10,-34],[2,-26],[10,-36],[-4,-16],[12,-18]])re(x-4,y-4,8,8,1.5,'#dfe8ee')}),
  rice:()=>bowl('#fffef8',()=>{el(0,-46,26,14,'#fffef8');for(const[x,y]of[[-14,-48],[-4,-55],[7,-50],[14,-44],[0,-44],[-8,-41]])st('#dcd6c6',2,`M${x} ${y} l4 2`)}),
  sambar:()=>bowl('#d06a1c',()=>{re(-18,-44,14,6,3,'#ff9d3a');el(8,-40,5,3,'#e8392c');el(17,-37,4,2.6,'#5a9a2c');el(-2,-36,4,2.4,'#5a9a2c')}),
  payasam:()=>bowl('#fbe6bd',()=>{for(const[x,y]of[[-16,-41],[2,-44],[14,-38]])el(x,y,4.4,3,'#c47a28');el(-5,-36,3.4,2.4,'#6b2a1c')},'#e0a526'),
  thoran:()=>bowl('#8fc04a',()=>{for(const[x,y]of[[-20,-42],[-10,-46],[0,-41],[9,-46],[18,-40],[-4,-36],[12,-35]]){st('#3f8a2c',3.4,`M${x-3} ${y} l7 1`);el(x+3,y+3,2,1.4,'#fff')}},'#7a5a3a'),
  pappadam:()=>{el(4,-34,42,32,'#c99a3c');el(0,-38,42,32,'#f4d27c');for(const[x,y,r]of[[-18,-50,7],[8,-54,6],[18,-36,7],[-6,-32,6],[-24,-30,5],[6,-18,5]]){el(x,y,r,r*.8,'#e0b04c');el(x-1.5,y-1.5,r*.6,r*.45,'#fff0bc')}},
  pickle:()=>jar('#c4341c',()=>{for(const[x,y]of[[-10,-34],[3,-28],[9,-38],[-5,-18],[11,-18]])pa('#ff9d3a',`M${x-5} ${y} L${x+4} ${y-5} L${x+5} ${y+4}Z`)}),
  fan:()=>{pa('#c98f3c','M-38 -58 Q-36 -94 0 -94 Q36 -94 38 -58 Q34 -34 6 -30 L-6 -30 Q-34 -34 -38 -58Z');c.strokeStyle='#8f5c1c';c.lineWidth=2.5;for(let i=-3;i<4;i++){c.beginPath();c.moveTo(0,-32);c.lineTo(i*11,-88+Math.abs(i)*5);c.stroke()}st('#d6246a',4,'M-36 -58 Q-34 -91 0 -91 Q34 -91 36 -58');re(-4.5,-34,9,32,4,'#6b3d22')},
  blanket:()=>{pa('#1d6f9a','M-40 -34 L0 -20 L40 -34 L40 -14 L0 0 L-40 -14Z');pa('#2f93c4','M-40 -34 L0 -50 L40 -34 L0 -20Z');pa('#e23b2e','M-40 -50 L0 -36 L0 -24 L-40 -38Z');pa('#a81d1a','M40 -50 L0 -36 L0 -24 L40 -38Z');pa('#ff6a50','M-40 -50 L0 -66 L40 -50 L0 -36Z');st('#ffd968',3.5,'M-26 -55 L14 -41 M-12 -60 L28 -46')},
  stool:()=>{re(-26,-36,7,34,3,'#7a4a24');re(19,-36,7,34,3,'#7a4a24');re(-4,-30,7,30,3,'#8f5a2e');el(0,-36,36,13,'#8f5a2e');el(0,-43,36,13,'#c98f4c');el(-4,-45,24,7,'#dcab6a')},
  sun:()=>{c.save();c.translate(0,-50);for(let i=0;i<12;i++){c.rotate(TAU/12);pa('#ff9d1c','M-5 -30 L0 -46 L5 -30Z')}c.restore();el(0,-50,28,28,'#ff9d1c');el(-2,-52,25,25,'#ffc91f');el(-9,-60,9,7,'#ffe88a')},
  sunrise:()=>{pa('#ffd9a0','M-46 -92 L46 -92 L46 -34 L-46 -34Z');el(0,-36,24,24,'#ff8a1f');for(let i=-2;i<3;i++){c.save();c.translate(0,-36);c.rotate(i*.62);pa('#ffb01f','M-4 -30 L0 -44 L4 -30Z');c.restore()}pa('#3fa647','M-46 -40 Q-20 -46 0 -36 Q24 -28 46 -38 L46 -8 L-46 -8Z');c.save();c.translate(0,-6);c.scale(.4,.4);arrow(0);c.restore()},
  sunset:()=>{pa('#7a3f9a','M-46 -92 L46 -92 L46 -64 L-46 -64Z');pa('#e8527a','M-46 -66 L46 -66 L46 -34 L-46 -34Z');el(0,-38,22,22,'#ffb01f');pa('#1d6f9a','M-46 -36 L46 -36 L46 -8 L-46 -8Z');for(const[y,w]of[[-30,18],[-23,13],[-16,8]])re(-w,y,w*2,3.5,2,'#ffc94a')},
  moon:()=>{el(0,-50,42,42,'#23285a');pa('#ffeeb0','M10 -84 Q-26 -80 -26 -50 Q-26 -20 10 -16 Q-6 -30 -6 -50 Q-6 -70 10 -84Z');for(const[x,y]of[[18,-62],[26,-42],[14,-34]])el(x,y,2.6,2.6,'#fff')},
  star:()=>{pa('#e08a10','M0 -94 L13 -62 L46 -60 L20 -38 L30 -6 L0 -24 L-30 -6 L-20 -38 L-46 -60 L-13 -62Z');pa('#ffd23c','M0 -90 L11 -60 L40 -58 L16 -39 L25 -12 L0 -29 L-25 -12 L-16 -39 L-40 -58 L-11 -60Z');pa('#fff0a6','M0 -90 L0 -29 L-16 -39 L-40 -58 L-11 -60Z')},
  cloud:()=>{for(const[x,y,r]of[[-24,-38,17],[24,-38,18],[0,-46,25],[-6,-32,20],[12,-32,18]])el(x,y+4,r,r*.86,'#b8cbe0');for(const[x,y,r]of[[-24,-40,17],[24,-40,18],[0,-48,25],[-6,-34,20],[12,-34,18]])el(x,y,r*.95,r*.82,'#fff')},
  rain:()=>{c.save();c.translate(0,-24);c.scale(.9,.9);for(const[x,y,r]of[[-24,-38,17],[24,-38,18],[0,-46,25],[-6,-32,20],[12,-32,18]])el(x,y,r,r*.86,'#7d8ea8');el(-6,-50,18,14,'#a3b2c8');c.restore();for(const[x,y]of[[-26,-22],[-8,-16],[10,-22],[26,-15]])st('#2f8ee0',5.5,`M${x} ${y} l-6 12`)},
  mountain:()=>{pa('#4a7a5a','M-48 -6 L-14 -70 L14 -30 L26 -50 L48 -6Z');pa('#6fa87a','M-48 -6 L-14 -70 L-10 -34 L-22 -6Z');pa('#fff','M-14 -70 L-25 -49 L-17 -52 L-12 -44 L-6 -51 L0 -50Z');pa('#8fc49a','M12 -6 L26 -50 L30 -28 L24 -6Z')},
  tree:()=>{re(-7,-36,14,34,3,'#7a5236');for(const[x,y,r]of[[-18,-50,20],[18,-50,20],[0,-72,24],[0,-46,22]]){el(x,y,r,r*.95,'#2f8a3f');el(x-3,y-4,r*.85,r*.75,'#4fb053')}},
  mosquito:()=>{const f=Math.sin(E.t*60);el(-8,-62,8,22+f*3,'rgba(200,225,240,.8)');el(10,-62,8,22-f*3,'rgba(200,225,240,.8)');st('#3a3040',2.5,'M-8 -36 L-20 -14 M0 -34 L-4 -10 M10 -36 L20 -14');el(4,-42,20,8,'#5a4a60');st('#8a7a90',3,'M2 -49 L2 -35 M12 -48 L12 -36');el(-18,-46,9,9,'#3a3040');st('#3a3040',2.5,'M-25 -42 L-40 -26');el(-21,-48,3.4,3.4,'#ff5a4a')},
  boat:()=>{pa('#3a2214','M-48 -30 Q-40 -4 0 -4 Q40 -4 48 -30 Q0 -16 -48 -30Z')},
};
const SPICE={pepper:['#4a3a34',()=>{for(let i=0;i<14;i++)el(-14+i%5*7,-38+(i/5|0)*11,3.4,3.4,'#1f1614')}],cardamom:['#c8dc9a',()=>{for(let i=0;i<9;i++)el(-12+i%3*12,-37+(i/3|0)*12,5.5,3.6,'#6f9a3c')}],
  turmeric:['#f5a80c',()=>{el(-6,-46,14,5,'#ffc843')}],cinnamon:['#ecd2b0',()=>{for(const x of[-12,-2,8])re(x,-56,8,48,3,'#8f4a1f'),re(x+1,-56,2.5,48,1,'#c4753c')}],salt:['#fff',()=>{for(let i=0;i<10;i++)el(-13+i%4*9,-37+(i/4|0)*11,1.7,1.7,'#a8b8c8')}],chilli:['#f7c9b8',()=>{for(const[x,y]of[[-10,-34],[4,-24],[-6,-14],[10,-38]])st('#d61f1f',6,`M${x-7} ${y} q7 6 14 0`)}]};
function draw(n){
  if(!n)return;const i=n.indexOf(':');
  if(n[0]==='#'){el(0,-50,40,40,'#d6246a');el(-2,-52,37,37,'#f0457f');txt(n.slice(1),-1,-50,n.length>2?42:54,'#fff',800);return}
  if(n[0]==='*'){const k=n.slice(1);el(0,-48,38,38,shade(k,-.25));el(-2,-51,35,34,k);el(-13,-64,11,8,shade(k,.4));return}
  if(i>0){const a=n.slice(0,i),b=n.slice(i+1);if(a==='p')return person(PEOPLE[b]);if(a==='f')return fishy(b);if(a==='fs')return fishy(b,.5);if(a==='d')return duck(b);if(a==='j')return jar(...SPICE[b])}
  SP[n]&&SP[n]();
}
// DOM picture
function pic(n,size=64){const k=document.createElement('canvas');k.width=k.height=size*2;k.style.width=k.style.height=size+'px';k.setAttribute('aria-hidden','true');const o=c;c=k.getContext('2d');c.scale(size/50,size/50);const e=n.startsWith('p:')?1.02:n==='elephant'?.95:.92;c.translate(50,96);c.scale(e,e);if(n.startsWith('p:'))c.scale(.92,.92);draw(n);c.restore();c=o;return k}
