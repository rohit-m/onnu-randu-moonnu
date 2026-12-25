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
E.begin=bg=>{c.setTransform(E.dpr,0,0,E.dpr,0,0);c.globalAlpha=1;c.fillStyle=bg;c.fillRect(0,0,E.W,E.H);
  const k=E.cam,q=E.shakeT>0?Math.sin(E.t*70)*E.shakeT*14:0;c.setTransform(E.dpr*k.s,0,0,E.dpr*k.s,E.dpr*(E.W/2-k.x*k.s+q),E.dpr*(E.H/2-k.y*k.s));E.q.length=0;E.over.length=0};
E.add=(d,f)=>E.q.push({d,f,i:E.q.length});
E.flush=()=>{E.q.sort((a,b)=>a.d-b.d||a.i-b.i);for(const o of E.q)o.f();E.q.length=0};
E.flushOver=()=>{for(const f of E.over)f();E.over.length=0};
E.visible=()=>{const a=E.world(0,0),b=E.world(E.W,0),d=E.world(0,E.H),e=E.world(E.W,E.H);return[Math.floor(a[0])-1,Math.floor(b[1])-1,Math.ceil(e[0])+1,Math.ceil(d[1])+2]};

/* ---------- primitives (drawn at once; wrap in E.add for sorting) ---------- */
function poly(col,...p){c.fillStyle=col;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fill()}
const P=E.P;
function quad(x,y,z,w,d,col){poly(col,P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z))}
function tiles(cells,col,edge,z=0){ // many flat tiles in one path; edge = thickness in px
  const go=(o,cs=cells)=>{c.beginPath();for(const[x,y]of cs){const p=P(x,y,z);c.moveTo(p[0],p[1]+o);c.lineTo(p[0]+TW/2+.4,p[1]+TH/2+o);c.lineTo(p[0],p[1]+TH+.5+o);c.lineTo(p[0]-TW/2-.4,p[1]+TH/2+o);c.closePath()}c.fill()};
  if(edge){const k=(x,y)=>Math.round((x+500)*2000+y+500),all=new Set(cells.map(q=>k(q[0],q[1]))),rim=cells.filter(q=>!all.has(k(q[0]+1,q[1]))||!all.has(k(q[0],q[1]+1)));c.fillStyle=shade(col,-.32);for(let o=edge;o>0;o-=Math.min(3,edge))go(o,rim)}c.fillStyle=col;go(0);
}
function box(x,y,z,w,d,h,col,top){
  poly(shade(col,-.12),P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h));
  poly(shade(col,-.34),P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h));
  quad(x,y,z+h,w,d,top||shade(col,.14));
}
const RX=TW/2*1.414,RY=TH/2*1.414;
function ell(px,py,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(px,py,rx,ry,0,0,TAU);c.fill()}
function disc(x,y,z,r,col){const p=P(x,y,z);ell(p[0],p[1],r*RX,r*RY,col)}
function shadow(x,y,r,z=0,a=.2){disc(x,y,z,r,`rgba(20,20,40,${a})`)}
function ring(x,y,z,r,col,w=3){const p=P(x,y,z);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(p[0],p[1],r*RX,r*RY,0,0,TAU);c.stroke()}
function cyl(x,y,z,r,h,col,top,r2=r){
  const a=P(x,y,z),b=P(x,y,z+h);
  c.beginPath();c.ellipse(a[0],a[1],r*RX,r*RY,0,0,Math.PI);c.lineTo(b[0]-r2*RX,b[1]);c.ellipse(b[0],b[1],r2*RX,r2*RY,0,Math.PI,0,true);c.closePath();c.fillStyle=shade(col,-.1);c.fill();
  c.save();c.clip();c.fillStyle=shade(col,-.32);c.fillRect(a[0]+Math.max(r,r2)*RX*.25,b[1]-50,200,a[1]-b[1]+120);c.fillStyle=shade(col,.12);c.fillRect(a[0]-Math.max(r,r2)*RX*.72,b[1]-50,r*RX*.24,a[1]-b[1]+120);c.restore();
  ell(b[0],b[1],r2*RX,r2*RY,top||shade(col,.16));
}
function ball(x,y,z,r,col){const p=P(x,y,z),R=r*RX;ell(p[0],p[1],R,R,shade(col,-.22));c.save();c.beginPath();c.arc(p[0],p[1],R,0,TAU);c.clip();ell(p[0]-R*.2,p[1]-R*.22,R*.95,R*.92,col);ell(p[0]-R*.34,p[1]-R*.42,R*.5,R*.42,shade(col,.2));c.restore()}
function line(pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}

/* ---------- cached scenery ---------- */
const cache={};
function cached(id,w,h,ox,oy,draw){ // drawn once at 2x, then blitted
  if(!cache[id]){const k=document.createElement('canvas');k.width=w*2;k.height=h*2;const old=c;c=k.getContext('2d');c.scale(2,2);c.translate(ox,oy);draw();c=old;cache[id]=k}
  return(px,py,rot=0,s=1)=>{c.save();c.translate(px,py);if(rot)c.rotate(rot);if(s!==1)c.scale(s,s);c.drawImage(cache[id],-ox,-oy,w,h);c.restore()};
}
function palm(x,y,s=1,seed=0){
  const v=Math.floor(hash(x*7|0,y*13|0,seed)*3),g=['#2f9e4f','#3bab4a','#258c52'][v],bend=[14,-16,22][v];
  const blit=cached('palm'+v,170,210,85,196,()=>{
    c.strokeStyle='#7d5638';c.lineCap='round';
    for(const[w,col,o]of[[11,'#6d4830',0],[7,'#95694a',-1.5]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(o,0);c.quadraticCurveTo(o-bend*.4,-70,bend+o,-138);c.stroke()}
    c.strokeStyle='rgba(60,35,20,.35)';c.lineWidth=2;for(let i=1;i<9;i++){const t=i/9,qx=(2*(1-t)*t*-bend*.4)+t*t*bend,qy=-(2*(1-t)*t*70+t*t*138);c.beginPath();c.moveTo(qx-5,qy);c.lineTo(qx+4,qy+2);c.stroke()}
    c.translate(bend,-140);
    const F=[[-2.9,58],[-2.35,60],[-1.75,50],[-1.2,54],[-.6,62],[-.1,60],[.45,46],[2.7,48],[1.9,36],[1.1,36]];
    F.forEach(([a,l],i)=>{const ex=Math.cos(a)*l,ey=Math.sin(a)*l*.6+l*.42,mx=Math.cos(a)*l*.55,my=Math.sin(a)*l*.62-9;
      c.fillStyle=shade(g,i%2?-.14:i>6?-.3:.06);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(mx-3,my-9,ex,ey);c.quadraticCurveTo(mx+2,my+10,0,5);c.fill();
      c.strokeStyle=shade(g,.28);c.lineWidth=1.3;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(mx,my-2,ex,ey);c.stroke()});
    for(const[a,b]of[[-6,6],[5,7],[0,10]]){ell(a,b,5,5.5,'#8a5a2b');ell(a-1.5,b-2,2,2,'#b98348')}
  });
  E.add(x+y,()=>{shadow(x+.25,y+.1,.45*s,0,.16);const p=P(x,y);blit(p[0],p[1],Math.sin(E.t*.9+x*2+y)*.018,s)});
}
function tree(x,y,s=1,col='#4aa34d'){const blit=cached('tree'+col,110,120,55,112,()=>{c.fillStyle='#7a5236';c.fillRect(-6,-40,12,40);c.fillStyle='#5f3f2a';c.fillRect(1,-40,5,40);
  for(const[a,b,r]of[[-20,-46,22],[20,-48,22],[0,-40,24],[0,-74,28]]){ell(a,b,r,r*.92,shade(col,-.2));ell(a-3,b-4,r*.88,r*.78,col);ell(a-7,b-9,r*.45,r*.36,shade(col,.18))}});
  E.add(x+y,()=>{shadow(x,y,.55*s,0,.18);const p=P(x,y);blit(p[0],p[1],Math.sin(E.t+x)*.012,s)})}
function bush(x,y,s=1,col='#3f9a48',fl){const blit=cached('bush'+col+(fl||''),70,50,35,42,()=>{for(const[a,b,r]of[[-14,-9,13],[13,-9,13],[0,-15,16]]){ell(a,b,r,r*.86,shade(col,-.18));ell(a-2,b-3,r*.82,r*.68,col);ell(a-4,b-6,r*.4,r*.3,shade(col,.2))}
  if(fl)for(const[a,b]of[[-16,-12],[-3,-22],[9,-14],[17,-10],[1,-9]]){ell(a,b,3.4,3,fl);ell(a,b,1.2,1.2,'#fff3a8')}});
  E.add(x+y,()=>{shadow(x,y,.4*s,0,.16);const p=P(x,y);blit(p[0],p[1],0,s)})}
function rock(x,y,s=1){E.add(x+y,()=>{shadow(x,y,.3*s);const p=P(x,y);c.save();c.translate(p[0],p[1]);c.scale(s,s);poly('#7c7f8c',[-18,0],[-13,-14],[2,-20],[15,-10],[18,0],[0,7]);poly('#a3a7b3',[-18,0],[-13,-14],[2,-20],[0,-7]);poly('#5f626f',[0,-7],[18,0],[0,7],[-18,0]);c.restore()})}
function grass(x,y,col='#2f8a3f'){E.add(x+y-.3,()=>{const p=P(x,y);c.strokeStyle=col;c.lineWidth=2.4;c.lineCap='round';c.beginPath();for(const[a,h]of[[-5,7],[-1,11],[4,8]]){c.moveTo(p[0]+a*.6,p[1]);c.lineTo(p[0]+a+Math.sin(E.t*1.6+x+y)*1,p[1]-h)}c.stroke()})}
function hut(x,y,w=2,d=2,wall='#f4ead6',roof='#c4522e',o={}){ // Kerala house, tiled hip roof, veranda door faces down-left
  E.add(x+w/2+y+d/2+(o.b||0),()=>{const h=o.h||1.15,e=.32,top=h+.95;shadow(x+w/2+.2,y+d/2+.2,Math.max(w,d)*.72,0,.14);
    box(x-.08,y-.08,0,w+.16,d+.16,.12,'#9c4a32');box(x,y,.12,w,d,h,wall);
    const f=(a,b,z,ww,hh,col)=>poly(col,P(x+a,y+d,z),P(x+a+ww,y+d,z),P(x+a+ww,y+d,z+hh),P(x+a,y+d,z+hh));
    f(w*.38,0,.12,w*.26,.82,'#6b3d22');f(w*.42,0,.18,w*.08,.7,'#8a5430');f(w*.1,0,.48,w*.18,.38,'#3a6f78');f(w*.74,0,.48,w*.18,.38,'#3a6f78');
    poly('#2f5b63',P(x+w,y+d*.3,.5),P(x+w,y+d*.62,.5),P(x+w,y+d*.62,.92),P(x+w,y+d*.3,.92));
    const R1=P(x+w*.28,y+d/2,top),R2=P(x+w*.72,y+d/2,top),a=P(x-e,y+d+e,h),b=P(x+w+e,y+d+e,h),g=P(x+w+e,y-e,h),k=P(x-e,y-e,h);
    poly(shade(roof,-.1),k,a,R1);poly(roof,a,b,R2,R1);poly(shade(roof,-.28),b,g,R2);
    c.strokeStyle='rgba(70,15,5,.22)';c.lineWidth=1.4;c.beginPath();for(let i=1;i<9;i++){const t=i/9;c.moveTo(lerp(a[0],b[0],t),lerp(a[1],b[1],t));c.lineTo(lerp(R1[0],R2[0],t),lerp(R1[1],R2[1],t))}for(let i=1;i<6;i++){const t=i/6;c.moveTo(lerp(b[0],g[0],t),lerp(b[1],g[1],t));c.lineTo(R2[0],R2[1])}c.stroke();
    line([R1,R2],shade(roof,.25),4);line([a,b],shade(roof,-.4),2.5);line([b,g],shade(roof,-.5),2.5)})}
function fence(x0,y0,x1,y1,col='#b98a5a'){const n=Math.ceil(dist(x0,y0,x1,y1)*2);for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),y=lerp(y0,y1,i/n);E.add(x+y,()=>{if(i<n){const a=P(x,y,.34),b=P(lerp(x0,x1,(i+1)/n),lerp(y0,y1,(i+1)/n),.34);line([a,b],shade(col,-.1),4)}box(x-.05,y-.05,0,.1,.1,.52,col)})}}
// Endless scenery outside the play area. fn(x,y,h) is called for each visible cell outside `keep`.
E.scatter=(keep,fn)=>{const[a,b,e,d]=E.visible(),m=TW;for(let x=a;x<=e;x++)for(let y=b;y<=d;y++){if(x>=keep[0]&&x<keep[2]&&y>=keep[1]&&y<keep[3])continue;const s=E.screen(x+.5,y+.5);if(s[0]<-m||s[0]>E.W+m||s[1]<-m||s[1]>E.H+150*E.cam.s)continue;fn(x,y,hash(x,y))}};
E.patches=(col,p=.35,seed=3)=>{const[a,b,e,d]=E.visible(),l=[];for(let x=a;x<=e;x++)for(let y=b;y<=d;y++)if(hash(x>>1,y>>1,seed)<p){const s=E.screen(x+.5,y+.5);if(s[0]>-60&&s[0]<E.W+60&&s[1]>-60&&s[1]<E.H+60)l.push([x,y])}tiles(l,col)};
E.waves=(col='rgba(255,255,255,.35)',flow=0)=>{const[a,b,e,d]=E.visible();c.strokeStyle=col;c.lineWidth=2.2;c.lineCap='round';c.beginPath();const f=Math.floor(flow);for(let x=a;x<=e;x++)for(let y=b-1;y<=d;y++){const h=hash(x,y+f,9);if(h>.22)continue;const p=P(x+h*3,y-(flow-f)*-1+.5),q=Math.sin(E.t*1.4+h*60);if(q<-.3)continue;const w=5+q*7;c.moveTo(p[0]-w,p[1]);c.quadraticCurveTo(p[0]-w/2,p[1]-3,p[0],p[1]);c.quadraticCurveTo(p[0]+w/2,p[1]+3,p[0]+w,p[1])}c.stroke()};

/* ---------- billboards, labels, effects ---------- */
E.bill=(f,x,y,z=0,size=60,o={})=>E.add(x+y+(o.b||0),()=>{ // f draws in a 100-unit box, feet at 0,0
  if(!o.fix)size*=clamp(.85/E.cam.s,1,1.25);if(o.shadow!==0)shadow(x,y,(o.shadow||.3)*size/60,o.gz||0,.2);const p=P(x,y,z),s=size/100;c.save();c.translate(p[0],p[1]+(o.dy||0));if(o.a!==undefined)c.globalAlpha=o.a;if(o.rot){c.translate(0,-size/2);c.rotate(o.rot);c.translate(0,size/2)}c.scale(s*(o.flip?-1:1)*(o.sx||1),s*(o.sy||1));f();c.restore()});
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
