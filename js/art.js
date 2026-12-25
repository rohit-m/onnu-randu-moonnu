// Pictures: 3D models rendered to sprite sheets (see tools/art), plus ground textures.
'use strict';
const IMG=[],TEX={},TEXN=['grass','ngrass','sand','soil','stone','clay','wood','night','gravel','water','nwater','glint'];
// Colours used by the levels -> ground material. null = leave out.
const MATS={'#79c267':'grass','#4f8f52':'grass','#e6bd80':'sand','#27a3b0':'water','#143a5e':'nwater','#6cbb58':'grass','#2b2160':'ngrass','#5fb552':'grass',
  '#d9854f':'soil','#cf7a45':null,'#e0935d':null,'#df9059':null,'#c9b27c':'sand','#d6c08a':null,'#c99a62':'sand','#2fa3c4':'water','#a8442e':'clay','#b04c34':null,'#dca66a':'wood','#e6b47c':null,'#cfc3b0':'stone','#dad0bf':null,
  '#8a4a4a':'night','#94524f':null,'#9a8a80':'gravel','#c9b8a4':'stone','#d6c7b4':null,'#c9a45c':'sand'};
const SIDE={grass:'#6a5232',soil:'#83401f',sand:'#a5814e',stone:'#8a7d6a',clay:'#6e281a',wood:'#8a5c34',night:'#3a1f30',gravel:'#6a6058'};
function loadArt(tick){const list=[...Array(ATLAS_SHEETS).keys()].map(i=>['art/sheet'+i+'.webp',m=>IMG[i]=m]).concat(TEXN.map(n=>['art/'+n+'.webp',m=>TEX[n]=document.createElement('canvas').getContext('2d').createPattern(m,'repeat')]));let k=0;
  return Promise.all(list.map(([src,f])=>new Promise(r=>{const m=new Image();m.onload=()=>{f(m);tick(++k/list.length);r()};m.onerror=()=>{tick(++k/list.length);r()};m.src=src}))).then(()=>{TEX.grass2=TEX.grass})}
function pattern(n,ox=0,oy=0,s=1){const t=TEX[n],p=P(ox,oy),k=s/128;if(t&&t.setTransform)t.setTransform(new DOMMatrix([TW/2*k,TH/2*k,-TW/2*k,TH/2*k,p[0],p[1]]));return t}
function blit(n,s=1){const a=ATLAS[n];if(!a||!IMG[a[0]])return;const k=s/a[7];c.drawImage(IMG[a[0]],a[1],a[2],a[3],a[4],-a[5]*k,-a[6]*k,a[3]*k,a[4]*k)}
const el=(x,y,rx,ry,col)=>ell(x,y,rx,ry??rx,col);

const PEOPLE={};for(const id of['ammu','amma','achan','chechi','chettan','ammoomma','appooppan','ammini','raju','potter','teacher','boatman','big','small','unni','minu','farmer','nurse','mash'])PEOPLE[id]={id};
const CROWD=['teacher','raju','chechi','chettan','potter','amma','achan'];
const step8=w=>((Math.floor(w/TAU*8)%8)+8)%8;
/* dir: heading from 0 (towards the player) to 4 (away), or 0 to 8 for Ammu. The other side is the same picture mirrored */
function person(d,o={}){const n='p_'+d.id+'_',has=f=>ATLAS[n+f],fine=d.id==='ammu'?2:1,dir=o.dir!==undefined?o.dir:(o.back?3:1)*fine;let f='idle',still=!o.walk;
  if(o.sit)f=o.arms?'sitarms':o.back?'sitb':o.side?'sitr':'sit';else if(o.walk){const i=step8(o.walk);f=(o.hold?'h':'w')+dir+i;if(!has(f))f='w'+fine+i}else if(o.dir!==undefined&&has('s'+dir))f=(o.hold?'hs':'s')+dir;else if(o.hold)f='hold';else if(o.arms)f='arms';else if(o.mood&&o.mood!=='happy')f=o.mood;else if((E.t+d.id.length*1.3+d.id.charCodeAt(1)*.7)%3.9<.13)f='blink';
  if(!has(f))f='idle';if(still){const b=1+Math.sin(E.t*2.3+d.id.charCodeAt(1))*.008;c.save();c.scale(2-b,b);blit(n+f);c.restore()}else blit(n+f)}
function elephant(o={}){const p=o.gold||o.cloth?(o.cloth==='#1d8a84'?'eT_':'eR_'):'e_',i=step8(o.walk||0),dir=o.dir!==undefined?o.dir:o.back?3:1;let f=o.walk?'w'+dir+i:o.back?'bidle':'t'+clamp(Math.round((o.trunk||0)*2),0,2);if(!ATLAS[p+f])f=o.walk?'w1'+i:'t0';const b=o.walk?1:1+Math.sin(E.t*1.9)*.007;c.save();c.scale(1,b);blit(p+f);c.restore()}
const duck=m=>blit('i_d_'+(m||'happy'));
const FISH={'#e23b2e':'red','#ffc91f':'yellow','#2f6fe0':'blue','#3fa647':'green','#2a2530':'black','#ff8a3c':'orange'},fishy=k=>blit('i_f_'+FISH[k]);
const NAMES={g1:'g_4',g2:'g_7',g3:'g_13'};
function draw(n){if(!n)return;if(n.startsWith('w:')){const a=ATLAS[n.slice(2)];if(!a)return;const k=92/Math.max(a[3],a[4]);return c.drawImage(IMG[a[0]],a[1],a[2],a[3],a[4],-a[3]*k/2,-50-a[4]*k/2,a[3]*k,a[4]*k)}const i=n.indexOf(':'),b=n.slice(i+1);
  if(n[0]==='#'){blit('i_num');txt(n.slice(1),0,-39,n.length>2?40:50,'#fff',800);return}
  if(n[0]==='*')return blit('i_c_'+{...FISH,'#ffffff':'white'}[n.slice(1)]);
  if(i>0){const a=n.slice(0,i);if(a==='p')return person(PEOPLE[b],{});if(a==='f')return fishy(b);if(a==='fs')return blit('i_fs');if(a==='d')return duck(b);if(a==='j')return blit('i_j_'+b)}
  if(n==='elephant')return elephant();
  if(n==='jump'){for(const x of[-24,0,24]){c.fillStyle='#b82a50';rr(x-3,-12,6,12,3)}c.save();c.translate(0,-20);c.scale(.8,.8);person(PEOPLE.ammu,{arms:1});c.restore();return}
  if(n==='duckdown'){c.save();c.scale(1.1,.68);person(PEOPLE.ammu,{});c.restore();c.save();c.translate(0,-66);c.scale(.36,.36);blit('i_adown');c.restore();return}
  if(n==='run'){for(const[x,y]of[[-48,-58],[-52,-40],[-46,-22]]){c.fillStyle='#b82a50';rr(x,y,18,5,2.5)}c.save();c.translate(8,0);c.rotate(.1);person(PEOPLE.ammu,{walk:1.3});c.restore();return}
  blit('i_'+(NAMES[n]||n))}
// A picture for buttons and cards, scaled to fill its box
function pic(n,size=64){const k=document.createElement('canvas');k.width=k.height=size*2.5;k.style.width=k.style.height=size+'px';k.setAttribute('aria-hidden','true');const o=c,t=E.t;c=k.getContext('2d');E.t=1;
  const i=n.indexOf(':'),key=n[0]==='#'?0:n==='p:small'?0:n.startsWith('p:')?'p_'+n.slice(2)+'_idle':n==='elephant'?'e_t0':['jump','duckdown','run'].includes(n)?0:n[0]==='*'?0:n.startsWith('f:')?'i_f_'+FISH[n.slice(2)]:i>0?'i_'+n.replace(':','_'):'i_'+(NAMES[n]||n),a=key&&ATLAS[key];
  if(a&&n!=='fs:#ff8a3c'){const s=Math.min(k.width*.97/a[3],k.height*.97/a[4]);c.imageSmoothingQuality='high';c.drawImage(IMG[a[0]],a[1],a[2],a[3],a[4],(k.width-a[3]*s)/2,(k.height-a[4]*s)/2,a[3]*s,a[4]*s)}else{c.scale(size/40,size/40);c.translate(50,92);if(n==='#'||n[0]==='#'||n[0]==='*'){c.translate(0,4);c.scale(1.08,1.08)}draw(n)}c=o;E.t=t;return k}
