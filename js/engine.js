// Small isometric engine: projection, primitives, sorting, input, sound, effects.
'use strict';
const TW=64, TH=37, TZ=38, TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pickOne=a=>a[Math.floor(Math.random()*a.length)], dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*982451653)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const shadeC={};
function shade(hex,k){ // k<0 darker, k>0 lighter
  const id=hex+k; if(shadeC[id])return shadeC[id];
  if(hex.length===4)hex='#'+[...hex.slice(1)].map(q=>q+q).join('');const n=parseInt(hex.slice(1),16), f=v=>Math.round(k<0?v*(1+k):v+(255-v)*k);
  return shadeC[id]='#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('');
}
const E={W:0,H:0,t:0,cam:{x:0,y:0,s:1},inset:{t:0,b:0,l:0,r:0},q:[],over:[],parts:[],shakeT:0};
let c; // current drawing context
E.init=cv=>{E.cv=cv;c=E.c=cv.getContext('2d');E.resize();addEventListener('resize',E.resize)};
E.resize=()=>{const d=Math.min(devicePixelRatio||1,E.cap||2),r=E.cv.getBoundingClientRect();E.dpr=d;E.W=r.width||innerWidth;E.H=r.height||innerHeight;E.cv.width=E.W*d;E.cv.height=E.H*d;E.snap=true};
E.P=(x,y,z=0)=>[(x-y)*TW/2,(x+y)*TH/2-z*TZ];
E.screen=(x,y,z=0)=>{const p=E.P(x,y,z),k=E.cam;return[(p[0]-k.x)*k.s+E.W/2,(p[1]-k.y)*k.s+E.H/2]};
E.world=(sx,sy,z=0)=>{const k=E.cam,px=(sx-E.W/2)/k.s+k.x,py=(sy-E.H/2)/k.s+k.y+z*TZ,a=px/(TW/2),b=py/(TH/2);return[(a+b)/2,(b-a)/2]};
// Fit world bounds [x0,y0,x1,y1] and height h into the free part of the screen
E.fit=(b,h=1.5,dt=1)=>{
  const [x0,y0,x1,y1]=b,i=E.inset,L=E.P(x0,y1)[0],R=E.P(x1,y0)[0],T=E.P(x0,y0,h)[1],B=E.P(x1,y1)[1];
  const vw=E.W-i.l-i.r-16,vh=E.H-i.t-i.b-12,s=clamp(Math.min(vw/(R-L),vh/(B-T)),.3,2.4);
  const cx=(L+R)/2-((i.l-i.r)/2)/s, cy=(T+B)/2-((i.t-i.b)/2)/s, k=E.cam,a=E.snap?1:1-Math.exp(-dt*7);
  k.s=lerp(k.s,s,a);k.x=lerp(k.x,cx,a);k.y=lerp(k.y,cy,a);E.snap=false;
};
E.follow=(x,y,s,dt)=>{const k=E.cam,i=E.inset,p=P(x,y,.5),a=E.snap?1:1-Math.exp(-dt*5);k.s=lerp(k.s,s,a);k.x=lerp(k.x,p[0],a);k.y=lerp(k.y,p[1]-(i.t-i.b)/2/s,a);E.snap=false};
E.begin=bg=>{c.setTransform(E.dpr,0,0,E.dpr,0,0);c.globalAlpha=1;const mat=MATS[bg];if(!mat){c.fillStyle=bg;c.fillRect(0,0,E.W,E.H)}
  const k=E.cam,q=E.shakeT>0?Math.sin(E.t*70)*E.shakeT*14:0;c.setTransform(E.dpr*k.s,0,0,E.dpr*k.s,E.dpr*(E.W/2-k.x*k.s+q),E.dpr*(E.H/2-k.y*k.s));if(mat){const x=k.x-E.W/2/k.s-20,y=k.y-E.H/2/k.s-2,w=E.W/k.s+40,h=E.H/k.s+4,f=-(E.flow||0);c.fillStyle=pattern(mat,f);c.fillRect(x,y,w,h);if(mat==='water'||mat==='nwater'){c.globalAlpha=mat==='water'?.5:.22;c.fillStyle=pattern('glint',f+E.t*.16,E.t*.07);c.fillRect(x,y,w,h);c.globalAlpha*=.6;c.fillStyle=pattern('glint',f-E.t*.11+1.7,2.3-E.t*.05,1.6);c.fillRect(x,y,w,h);c.globalAlpha=1}}E.q.length=0;E.over.length=0;E.sh.length=0};
E.flow=0;
E.add=(d,f)=>E.q.push({d,f,i:E.q.length});
E.flush=()=>{E.flushSh();E.q.sort((a,b)=>a.d-b.d||a.i-b.i);for(const o of E.q)o.f();E.q.length=0};
E.flushOver=()=>{for(const f of E.over)f();E.over.length=0};
E.visible=()=>{const a=E.world(0,0),b=E.world(E.W,0),d=E.world(0,E.H),e=E.world(E.W,E.H);return[Math.floor(a[0])-1,Math.floor(b[1])-1,Math.ceil(e[0])+1,Math.ceil(d[1])+2]};

/* ---------- primitives (drawn at once; wrap in E.add for sorting) ---------- */
const paintOf=k=>TEX[k]?pattern(k):k;
function poly(col,...p){c.fillStyle=paintOf(col);c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fill()}
const P=E.P;
function quad(x,y,z,w,d,col){poly(col,P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z))}
function tiles(cells,col,edge,z=0,ox=0){ // many flat tiles in one path; edge = thickness in px; ox slides the texture
  const mat=MATS[col]===undefined?col:MATS[col];if(!mat||!cells.length)return;
  const go=(o,cs=cells)=>{c.beginPath();for(const[x,y]of cs){const p=P(x,y,z);c.moveTo(p[0],p[1]+o);c.lineTo(p[0]+TW/2+.4,p[1]+TH/2+o);c.lineTo(p[0],p[1]+TH+.5+o);c.lineTo(p[0]-TW/2-.4,p[1]+TH/2+o);c.closePath()}c.fill()};
  if(edge){const k=(x,y)=>Math.round((x+500)*2000+y+500),all=new Set(cells.map(q=>k(q[0],q[1]))),rim=cells.filter(q=>!all.has(k(q[0]+1,q[1]))||!all.has(k(q[0],q[1]+1)));c.fillStyle='rgba(20,20,40,.16)';go(edge+4,rim);c.fillStyle=SIDE[mat]||'#7a5a3a';for(let o=edge;o>0;o-=Math.min(3,edge))go(o,rim)}
  c.fillStyle=TEX[mat]?pattern(mat,ox):mat;go(0);if(mat==='water'){c.globalAlpha=.5;c.fillStyle=pattern('glint',E.t*.16,E.t*.07);go(0);c.globalAlpha=1}
}
const RX=TW/2*1.414,RY=TH/2*1.414;
function ell(px,py,rx,ry,col){c.fillStyle=paintOf(col);c.beginPath();c.ellipse(px,py,rx,ry,0,0,TAU);c.fill()}
function disc(x,y,z,r,col){const p=P(x,y,z);ell(p[0],p[1],r*RX,r*RY,col)}
function shadow(x,y,r,z=0,a=.2){disc(x,y,z,r,`rgba(20,20,40,${a})`)}
function ring(x,y,z,r,col,w=3){const p=P(x,y,z);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(p[0],p[1],r*RX,r*RY,0,0,TAU);c.stroke()}
function line(pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}

/* ---------- scenery made from the baked 3D models ---------- */
function now(n,x,y,z=0,s=1,o={}){const p=P(x,y,z);c.save();c.translate(p[0],p[1]);if(o.a!==undefined)c.globalAlpha*=o.a;if(o.flip||o.sy)c.scale(o.flip?-1:1,o.sy||1);blit(n,s);c.restore()}
// Cast shadows share one soft layer, so overlapping shade never gets darker
let shC;E.sh=[];
E.flushSh=()=>{if(!E.sh.length)return;const q=.5,w=Math.ceil(E.W*q),h=Math.ceil(E.H*q);shC=shC||document.createElement('canvas');if(shC.width!==w||shC.height!==h){shC.width=w;shC.height=h}const o=c;c=shC.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);const k=E.cam;c.setTransform(q*k.s,0,0,q*k.s,q*(E.W/2-k.x*k.s),q*(E.H/2-k.y*k.s));for(const[n,x,y,s]of E.sh){const p=P(x,y);c.save();c.translate(p[0],p[1]);blit(n,s);c.restore()}c=o;E.sh.length=0;c.save();c.setTransform(E.dpr,0,0,E.dpr,0,0);c.globalAlpha=.46;c.drawImage(shC,0,0,E.W,E.H);c.restore()};
const cast=(n,x,y,s=1)=>{const k='s_'+n.slice(2);if(ATLAS[k])E.sh.push([k,x,y,s])};
const prop=(n,x,y,o={})=>(!o.z&&cast(n,x,y,o.s||1),0)||E.add(x+y+(o.b||0),()=>now(n,x,y,o.z||0,o.s||1,o));
const palm=(x,y,s=1)=>prop('w_palm'+Math.floor(hash(x*7|0,y*13|0,3)*3),x,y,{s});
const tree=(x,y,s=1,col)=>prop(col?'w_treeo':hash(x*5|0,y*3|0)<.5?'w_treeg':'w_treem',x,y,{s});
const BUSH={'#3f9a48':'g','#5f9e44':'o','#2f8a4a':'d'};
const bush=(x,y,s=1,col='#3f9a48',fl)=>prop('w_bush'+(fl?{'#ff8fb4':'p','#ffe14d':'y','#ff8a1f':'m'}[fl]:BUSH[col]),x,y,{s:s*1.25});
const rock=(x,y,s=1)=>prop('w_rock',x,y,{s}),grass=(x,y,col)=>prop(col?'w_grasso':'w_grassg',x,y,{b:-.3,s:1.35});
const hut=(x,y,w=2.4,d=2,wall)=>(cast('w_hut0',x,y,w/2.4),0)||E.add(x+w/2+y+d/2,()=>now('w_hut'+(wall==='#f7dfa4'?1:wall==='#cfe6e2'?2:0),x,y,0,w/2.4));
// Endless scenery outside the play area. fn(x,y,h) is called for each visible cell outside `keep`.
E.scatter=(keep,fn)=>{const[a,b,e,d]=E.visible(),m=TW;for(let x=a;x<=e;x++)for(let y=b;y<=d;y++){if(x>=keep[0]&&x<keep[2]&&y>=keep[1]&&y<keep[3])continue;const s=E.screen(x+.5,y+.5);if(s[0]<-m||s[0]>E.W+m||s[1]<-m||s[1]>E.H+150*E.cam.s)continue;fn(x,y,hash(x,y))}};
/* ---------- billboards, labels, effects ---------- */
E.bill=(f,x,y,z=0,size=60,o={})=>E.add(x+y+(o.b||0),()=>{ // f draws in a 100-unit box, feet at 0,0
  if(!o.fix)size*=clamp(.9/E.cam.s,1,1.3);if(o.shadow!==0)shadow(x,y,(o.shadow||.3)*size/60,o.gz||0,.2);const p=P(x,y,z),s=size/100;c.save();c.translate(p[0],p[1]+(o.dy||0));if(o.a!==undefined)c.globalAlpha=o.a;if(o.rot){c.translate(0,-size/2);c.rotate(o.rot);c.translate(0,size/2)}c.scale(s*(o.flip?-1:1)*(o.sx||1),s*(o.sy||1));f();c.restore()});
let fontF="'Baloo Chettan 2','FreeSans',system-ui,sans-serif";
// Sign that always stays readable: size is in screen pixels
E.sign=(lines,x,y,z,o={})=>E.over.push(()=>{
  const p=P(x,y,z),k=1/E.cam.s,fs=(o.size||15)*Math.max(1,Math.min(1.25,E.cam.s));lines=[].concat(lines).filter(Boolean);c.save();c.translate(p[0],p[1]);c.scale(k,k);if(o.a!==undefined)c.globalAlpha=o.a;
  const F=i=>`${i||lines.length<2?600:700} ${i?fs*.86:fs}px ${fontF}`;let w=0;lines.forEach((l,i)=>{c.font=F(i);w=Math.max(w,c.measureText(l).width)});w+=18;const lh=fs*1.22,h=lh*lines.length+8;
  if(o.tail){c.fillStyle=o.bg||'#fff';c.beginPath();c.moveTo(-6,-7);c.lineTo(6,-7);c.lineTo(0,3);c.fill()}
  const y0=-h-(o.tail?6:0);c.fillStyle='rgba(20,15,30,.22)';rr(-w/2,y0+2.5,w,h,9);c.fillStyle=o.bg||'#fff';rr(-w/2,y0,w,h,9);if(o.line){c.strokeStyle=o.line;c.lineWidth=2.5;rr(-w/2,y0,w,h,9,1)}
  c.fillStyle=o.fg||'#33172a';c.textAlign='center';c.textBaseline='middle';lines.forEach((l,i)=>{c.font=F(i);c.fillText(l,0,y0+4+lh*(i+.54))});c.restore()});
function rr(x,y,w,h,r,s){c.beginPath();c.roundRect(x,y,w,h,r);s?c.stroke():c.fill()}
function txt(s,x,y,size,col='#33172a',w=700){c.font=`${w} ${size}px ${fontF}`;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
E.burst=(x,y,z,col,n=14,o={})=>{for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.5,1)*(o.v||2.4);E.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(1,o.up||4),g:o.g??9,l:rnd(.5,1)*(o.l||.9),t:0,r:rnd(2.5,5)*(o.r||1),col:Array.isArray(col)?pickOne(col):col})}};
E.floater=(text,x,y,z,col='#fff')=>E.parts.push({text,x,y,z,t:0,l:1.5,col});
E.stepParts=dt=>{E.shakeT=Math.max(0,E.shakeT-dt);E.parts=E.parts.filter(p=>{p.t+=dt;if(p.text){p.z+=dt*.75;return p.t<p.l}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=p.g*dt;if(p.z<0&&p.g>0){p.z=0;p.vz*=-.4;p.vx*=.6;p.vy*=.6}return p.t<p.l})};
E.drawParts=()=>{for(const p of E.parts){const s=P(p.x,p.y,p.z),a=clamp((p.l-p.t)*3,0,1);if(p.text){const k=1/E.cam.s;c.save();c.globalAlpha=a;c.translate(s[0],s[1]);c.scale(k,k);c.font=`700 19px ${fontF}`;c.textAlign='center';c.lineWidth=5;c.lineJoin='round';c.strokeStyle='#33172a';c.strokeText(p.text,0,0);c.fillStyle=p.col;c.fillText(p.text,0,0);c.restore()}else{c.globalAlpha=a;ell(s[0],s[1],p.r,p.r*.9,p.col);c.globalAlpha=1}}};
// Darkness with holes of light. lights: [x,y,z,radius in tiles]
let nightC;
E.night=(col,lights)=>{const q=.25,w=Math.ceil(E.W*q),h=Math.ceil(E.H*q);nightC=nightC||document.createElement('canvas');if(nightC.width!==w||nightC.height!==h){nightC.width=w;nightC.height=h}
  const n=nightC.getContext('2d');n.globalCompositeOperation='source-over';n.clearRect(0,0,w,h);n.fillStyle=col;n.fillRect(0,0,w,h);n.globalCompositeOperation='destination-out';
  for(const[x,y,z,r,a=1]of lights){const s=E.screen(x,y,z),R=r*TW*.6*E.cam.s*q,g=n.createRadialGradient(s[0]*q,s[1]*q,0,s[0]*q,s[1]*q,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.55,`rgba(0,0,0,${a*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');n.fillStyle=g;n.fillRect(0,0,w,h)}
  c.save();c.setTransform(E.dpr,0,0,E.dpr,0,0);c.imageSmoothingEnabled=true;c.drawImage(nightC,0,0,E.W,E.H);c.restore()};

/* ---------- sound ---------- */
const S={on:true,ac:null,start(){if(S.ac||!S.on)return S.ac&&S.ac.resume();try{S.ac=new(window.AudioContext||window.webkitAudioContext)();S.m=S.ac.createGain();S.m.gain.value=.5;S.m.connect(S.ac.destination);S.next=S.ac.currentTime+.2}catch(e){S.on=false}},
  tone(f,t=0,d=.25,v=.2,type='triangle',to){if(!S.ac||!S.on)return;const a=S.ac.currentTime+t,o=S.ac.createOscillator(),g=S.ac.createGain();o.type=type;o.frequency.setValueAtTime(f,a);if(to)o.frequency.exponentialRampToValueAtTime(to,a+d);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+.008);g.gain.exponentialRampToValueAtTime(.0008,a+d);o.connect(g);g.connect(S.m);o.start(a);o.stop(a+d+.02)},
  noise(d=.15,v=.2,f=1200,t=0){if(!S.ac||!S.on)return;const n=S.ac.sampleRate*d,b=S.ac.createBuffer(1,n,S.ac.sampleRate),q=b.getChannelData(0);for(let i=0;i<n;i++)q[i]=(Math.random()*2-1)*(1-i/n);const s=S.ac.createBufferSource(),g=S.ac.createGain(),l=S.ac.createBiquadFilter();l.type='bandpass';l.frequency.value=f;s.buffer=b;g.gain.value=v;s.connect(l);l.connect(g);g.connect(S.m);s.start(S.ac.currentTime+t)},
  good(){[523,659,784].forEach((f,i)=>S.tone(f,i*.07,.35,.2))},bad(){S.tone(220,0,.18,.16,'sawtooth',150);S.tone(165,.12,.25,.14,'sawtooth',110)},tap(){S.tone(660,0,.08,.1)},hop(){S.tone(330,0,.14,.13,'sine',660)},
  splash(){S.noise(.35,.35,900)},drum(h){S.tone(h?190:120,0,.16,.4,'sine',h?120:60);S.noise(.05,.16,h?2600:1500)},slide(){S.noise(.16,.18,500)},win(){[392,523,659,784,1047].forEach((f,i)=>S.tone(f,i*.11,.5,.2))},pop(){S.tone(500,0,.1,.16,'sine',900)},boom(){S.noise(.6,.4,300);S.tone(90,0,.5,.3,'sine',40)},
  music(root){ // gentle plucked loop on a five-note scale
    if(!S.ac||!S.on||!root)return;const sc=[0,2,4,7,9,12,14,16],b=.3;while(S.next<S.ac.currentTime+.4){const i=S.beat=(S.beat||0)+1,t=S.next-S.ac.currentTime;if(t>0){const bar=i%16;if(bar%8===0)S.tone(root/2,t,1.3,.1,'sine');if([0,3,6,8,11,14].includes(bar)||Math.random()<.15){S.k=clamp((S.k||2)+Math.floor(rnd(-2,3)),0,7);S.tone(root*2**(sc[S.k]/12),t,.7,.055,'triangle')}if(bar%4===2)S.noise(.03,.03,4000,t)}S.next+=b}if(S.next<S.ac.currentTime)S.next=S.ac.currentTime+.1}};
// Real Malayalam voice, only if the device has one
const Speech={v:null,find(){try{Speech.v=speechSynthesis.getVoices().find(v=>/^ml/i.test(v.lang))||null}catch(e){}document.documentElement.classList.toggle('voice',!!Speech.v)},say(t){if(!Speech.v||!S.on||!t)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=Speech.v;u.lang=Speech.v.lang;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}};
if(window.speechSynthesis){Speech.find();try{speechSynthesis.addEventListener('voiceschanged',Speech.find)}catch(e){}}
