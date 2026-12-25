// Screens, prompts, buttons, hints, scoring and the main loop.
'use strict';
const $=i=>document.getElementById(i), GAMES=[];
const KEY='onnu-randu-moonnu';let SV={stars:{},words:{},tut:{},snd:true};
try{SV=Object.assign(SV,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
const word=w=>typeof w==='string'?{ml:W[w][0],ro:W[w][1],en:W[w][2],pic:W[w][3],id:w}:w;
const mk=(t,cls,txt)=>{const e=document.createElement(t);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const STAR='<svg viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>';
const stars=n=>{const d=mk('div','stars');d.setAttribute('role','img');d.setAttribute('aria-label',n+' of 3 stars');d.innerHTML=[1,2,3].map(i=>i<=n?STAR.replace('<svg','<svg class="on"'):STAR).join('');return d};
const SPK='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm12.5-1.5v9a5 5 0 000-9zM14.5 2v2.2a8 8 0 010 15.6V22a10 10 0 000-20z"/></svg>';
function wcard(id,size=52,dots){const w=word(id),b=mk('button','wc');if(w.pic)b.append(pic(w.pic,size));b.append(mk('span','m',w.ml),mk('span','r',w.ro),mk('span','e',w.en));
  if(dots){const d=mk('span','dots'),n=Math.min(5,(SV.words[id]||0));d.innerHTML=[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('');d.title=n+' of 5 correct answers';b.append(d)}
  b.onclick=()=>{S.start();S.tap();Speech.say(w.ml)};return b}

let g=null; // the running level
const pointer={down:false,sx:0,sy:0,x:0,y:0};
function makeG(gi,li,tut){
  const L=GAMES[gi].levels[li],G={gi,li,L,goal:L.goal||8,n:0,miss:0,hints:0,t:0,timers:[],tweens:[],keys:new Set(),btns:[],busy:0,seen:{},over:false};
  if(tut)G.tut={...lesson(gi,li),k:0,first:(lesson(gi,li).first||[]).slice()};
  G.after=(t,f)=>G.timers.push({t,f});
  G.tween=(d,f,done)=>{const o={t:0,d,f,done};G.tweens.push(o);f(0);return o};
  G.say=(w,o={})=>{w=word(w);G.now=w;const k=$('ask');k.textContent='';if(o.none)return measure();const d=mk('div','card');if(o.pic)d.append(pic(o.pic,58));const x=mk('div');
    if(o.lead)x.append(mk('div','e',o.lead));if(w.ml)x.append(mk('div','m',w.ml));if(w.ro)x.append(mk('div','r',w.ro));if(o.en)x.append(mk('div',w.ml?'e':'big',o.en));d.append(x);
    if(w.ml&&!o.quiet){const b=mk('button','spk');b.setAttribute('aria-label','Hear it');b.innerHTML=SPK;b.onclick=()=>Speech.say(w.ml);d.append(b);Speech.say(w.ml)}k.append(d);measure()};
  G.meaning=()=>{const w=G.now;if(w&&w.en)G.toast(`${w.ro} means “${w.en}”`,3)};
  G.toast=(s,t=2.2)=>{const e=$('toast');e.textContent=s;e.classList.add('on');G.toastT=t};
  G.learn=id=>{if(!G.tut&&id&&W[id])SV.words[id]=(SV.words[id]||0)+1};
  G.good=(p,id,o={})=>{if(G.over)return;const T=G.tut;if(T){T.k++;if(T.ns)G.n=T.ns[T.k]||0}else{G.n++;G.learn(id)}S.good();if(p){E.burst(p[0],p[1],(p[2]||0)+.6,['#ffd23c','#ff8a1f','#f45a93','#fff'],16);if(!o.quiet)E.floater(o.text||(id?word(id).en:'Yes!'),p[0],p[1],(p[2]||0)+1.3,'#fff')}
    if(T){if(T.k>=T.n){G.over=true;G.after(1.7,tutDone)}return}pips();if(G.n>=G.goal){G.over=true;G.after(o.wait??1.3,()=>finish())}};
  G.bad=(msg,p)=>{if(G.over)return;G.miss++;S.bad();E.shakeT=.25;if(msg)G.toast(msg,2.8);if(p)E.burst(p[0],p[1],(p[2]||0)+.4,['#5a4a60','#8a7a90'],8)};
  G.not=(id)=>{const w=word(id);return`That's ${w.ro}, ${w.en}`};
  G.buttons=(list,cls='')=>{const a=$('act');a.textContent='';a.className=cls;G.btns=list.map((b,i)=>{const e=mk('button',b.cls||'');if(b.pic)e.append(pic(b.pic,b.size||42));if(b.w){const w=word(b.w);if(!b.picOnly){e.append(mk('span','',w.ro),mk('span','s',w.ml))}else e.setAttribute('aria-label',w.en)}if(b.t)e.append(mk('span','',b.t));
      if(b.hold){e.onpointerdown=v=>{v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch(x){}S.start();e.classList.add('dn');b.hold(true)};e.onpointerup=e.onpointercancel=()=>{e.classList.remove('dn');b.hold(false)}}else e.onclick=()=>{S.start();b.on&&b.on(i)};a.append(e);e._b=b;return e});measure()};
  G.near=(p,x,y,z,r=46)=>{const s=E.screen(x,y,z);return Math.hypot(s[0]-p.sx,s[1]-p.sy)<r};
  G.hit=(p,list,r=52)=>{let best=null,bd=r;for(const o of list){const s=E.screen(o.x,o.y,(o.z||0)+(o.hz??.35)),d=Math.hypot(s[0]-p.sx,s[1]-p.sy);if(d<bd){bd=d;best=o}}return best};
  G.dir=()=>{const k=G.keys,x=(k.has('ArrowRight')||k.has('d')?1:0)-(k.has('ArrowLeft')||k.has('a')?1:0),y=(k.has('ArrowDown')||k.has('s')?1:0)-(k.has('ArrowUp')||k.has('w')?1:0);return[x,y]};
  // Fair random order: every word comes up before any repeats
  G.deck=ids=>{let d=[],last;return()=>{if(G.tut&&G.tut.first.length&&ids.includes(G.tut.first[0]))return last=G.tut.first.shift();if(!d.length){d=shuffle(ids);if(d[d.length-1]===last&&d.length>1)d.unshift(d.pop())}return last=d.pop()}};
  G.others=(id,ids,n)=>shuffle([id,...shuffle(ids.filter(i=>i!==id)).slice(0,n)]);
  G.st=L.make(G)||{};return G;
}
function pips(){const p=$('pips');p.innerHTML='<i></i>';p.firstChild.style.width=Math.min(100,g.n/g.goal*100)+'%';p.setAttribute('aria-label',`${g.n} of ${g.goal}`)}
function measure(){const a=$('ask').getBoundingClientRect(),b=$('act').getBoundingClientRect(),land=E.H<481;E.inset.t=land?56:Math.max(60,a.height?a.bottom:60);E.inset.b=E.H-(b.height>20?b.top:E.H)+6;$('toast').style.bottom=E.inset.b+10+'px';E.inset.r=land&&a.width&&!(g&&g.st&&g.st.cam)?($('ask').firstChild?$('ask').firstChild.offsetWidth+16:0):0;if(g&&g.tut)coachPlace()}
const GI=()=>g?g.gi:0;

/* ---------- playing ---------- */
function openLevel(gi,li){
  document.body.className='g'+gi;show('play');g=null;$('act').textContent='';$('ask').textContent='';$('toast').classList.remove('on');E.resize();E.parts=[];pointer.down=false;E.flow=0;g=makeG(gi,li);pips();E.snap=true;
  coachReset(false);const L=g.L,p=mk('div','paper'),fresh=lesson(gi,li)&&!SV.tut[tutKey(gi,li)],play=L.intro?'Open the shop':'Play';
  const go=mk('div','row acts'),real=mk('button',fresh?'pill':'go',fresh?'Skip, I know how':play),how=mk('button',fresh?'go':'pill',fresh?'Show me how':'Tutorial');real.id='bPlay';how.id='bTut';real.onclick=()=>{S.start();S.tap();if(fresh)tutSkip();else run()};how.onclick=()=>{S.start();S.tap();startLevel(gi,li,1)};go.append(how,real);go.focus=o=>(fresh?how:real).focus(o);
  $('cash').hidden=!L.intro;$('cash').textContent='₹0';$('ask').className='';if(L.intro){L.intro(p,go);sheet(p);go.focus({preventScroll:true});return}
  p.append(mk('h2','',L.name),mk('p','',L.how));const w=mk('div','wg'+(L.words.length>8?' many10':''));L.words.forEach(i=>w.append(wcard(i,L.words.length>6?40:56)));p.append(w);
  p.append(go);sheet(p);go.focus({preventScroll:true})}
function run(){closeSheet();g.started=true;g.st.start&&g.st.start();$('cv').focus({preventScroll:true})}
function startLevel(gi,li,tut){$('act').textContent='';$('act').className='';$('ask').textContent='';$('ask').className='';$('toast').classList.remove('on');$('cash').textContent='₹0';E.parts=[];E.flow=0;pointer.down=false;g=null;g=makeG(gi,li,tut);coachReset(tut);if(!tut)pips();E.snap=true;run();measure()}
function sheet(p){const s=$('sheet');s.textContent='';s.append(p);s.hidden=false;s.scrollTop=0}
const closeSheet=()=>{$('sheet').hidden=true};
function finish(){
  const pen=g.miss+g.hints*.5,n=pen<=1?3:pen<=4?2:1,id=GAMES[g.gi].id+(g.li+1);SV.stars[id]=Math.max(SV.stars[id]||0,n);save();S.win();
  const p=mk('div','paper'),{gi,li}=g;p.append(stars(n),mk('h2','',n===3?'Kollaam! Brilliant':n===2?'Kollaam! Well done':'You made it'),mk('p','',g.miss?`${g.miss} slip${g.miss>1?'s':''} along the way. These are the words you used:`:'No slips at all. These are the words you used:'));
  const w=mk('div','wg'+(g.L.words.length>8?' many10':''));g.L.words.forEach(i=>w.append(wcard(i,36,true)));p.append(w);
  const r=mk('div','row'),a=mk('button','pill','Play again'),b=mk('button','go',li<9?'Next level':'All levels');a.onclick=()=>openLevel(gi,li);b.id='bNext';b.onclick=()=>li<9?location.hash=`${GAMES[gi].id}-${li+2}`:location.hash=GAMES[gi].id;r.append(a,b);p.append(r);g.ended=true;sheet(p);b.focus({preventScroll:true})}

function step(dt){ // one frame of game time
  E.t+=dt;if(!g)return;const s=g.st;
  if(g.started&&!g.ended){g.t+=dt;
    const T=g.timers;g.timers=[];for(const o of T){o.t-=dt;if(o.t<=0)o.f();else g.timers.push(o)}
    if(!g)return;const Q=g.tweens;g.tweens=[];for(const o of Q){o.t+=dt;const k=Math.min(1,o.t/o.d);o.f(k);if(k<1)g.tweens.push(o);else o.done&&o.done()}
    if(!g)return;const sp=g.tut?coachStep(dt):1;if(sp)s.update&&s.update(dt*sp);if(!g)return;
    if(g.toastT>0&&(g.toastT-=dt)<=0)$('toast').classList.remove('on');if(g.hintT>0)g.hintT-=dt}
  E.stepParts(dt)}
function paint(dt){
  if(!g)return;const s=g.st;if(s.cam)E.follow(...s.cam(),dt);else E.fit(typeof s.bounds==='function'?s.bounds():s.bounds||[0,0,8,8],s.h??1.6,dt);E.begin(s.bg||'#79c267');s.ground&&s.ground();s.draw&&s.draw();E.flush();s.overlay&&s.overlay();E.flushOver();E.drawParts();
  if(g.tut)coachPaint();else if((g.hintT>0||g.guide)&&s.aim&&g.started){const a=g.guide&&g.hintT<=0?guideAt(g.guide):s.aim();if(a&&a.w){const p=P(...a.w),k=1/E.cam.s,b=Math.abs(Math.sin(E.t*6))*10;c.save();c.translate(p[0],p[1]);c.scale(k,k);c.fillStyle='#b82a50';c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(0,-8-b);c.lineTo(-18,-32-b);c.lineTo(-7,-32-b);c.lineTo(-7,-54-b);c.lineTo(7,-54-b);c.lineTo(7,-32-b);c.lineTo(18,-32-b);c.closePath();c.stroke();c.fill();c.restore()}}
}
function guideAt(s){const q=E.screen(s.x,s.y,s.z||0);return q[0]>10&&q[0]<E.W-10&&q[1]>E.inset.t&&q[1]<E.H-E.inset.b?{w:[s.x,s.y,(s.z||0)+.5]}:null}
function hint(){if(!g||!g.started||g.ended)return;if(g.tut)return tutSkip();if(g.hintT>0)return;g.hints++;g.hintT=2.6;S.tap();if(!g.st.hint||!g.st.hint())g.meaning();const a=g.st.aim&&g.st.aim();if(a&&a.b!==undefined&&g.btns[a.b]){const e=g.btns[a.b];e.classList.remove('pulse');void e.offsetWidth;e.classList.add('pulse');setTimeout(()=>e.classList.remove('pulse'),2700)}}

/* ---------- input ---------- */
function setPtr(e){const r=$('cv').getBoundingClientRect();pointer.sx=e.clientX-r.left;pointer.sy=e.clientY-r.top;const w=E.world(pointer.sx,pointer.sy);pointer.x=w[0];pointer.y=w[1]}
function bindInput(){const v=$('cv');
  v.addEventListener('pointerdown',e=>{e.preventDefault();S.start();setPtr(e);pointer.down=true;try{v.setPointerCapture(e.pointerId)}catch(x){}if(g&&g.started&&!g.ended&&!g.over){g.st.press&&g.st.press(pointer);g.st.tap&&g.st.tap(pointer)}});
  v.addEventListener('pointermove',e=>{setPtr(e);if(g&&g.started&&!g.ended){g.st.hover&&g.st.hover(pointer);pointer.down&&g.st.drag&&g.st.drag(pointer)}});
  const up=e=>{if(!pointer.down)return;setPtr(e);pointer.down=false;if(g&&g.started&&!g.ended)g.st.release&&g.st.release(pointer)};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
  addEventListener('keydown',e=>{if($('play').hidden||!g)return;const k=e.key.length===1?e.key.toLowerCase():e.key;if(k==='Escape')return leave();if(!$('sheet').hidden||e.ctrlKey||e.metaKey)return;
    if(k.startsWith('Arrow')||k===' ')e.preventDefault();if(k===' '&&document.activeElement&&document.activeElement.tagName==='BUTTON')document.activeElement.blur();g.keys.add(k);if(!g.started||g.over)return;if(e.repeat)return;S.start();if(k==='h'&&!g.tut)return hint();
    if(g.st.key&&g.st.key(k)===true)return;const n=/^[0-9]$/.test(k)?(+k+9)%10:-1,b=g.btns.find((x,i)=>x._b.k?[].concat(x._b.k).includes(k):i===n);if(b){if(b._b.hold){b._b.hold(true)}else b.click()}});
  addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;if(!g)return;g.keys.delete(k);const b=g.btns.find(x=>x._b.hold&&x._b.k&&[].concat(x._b.k).includes(k));if(b)b._b.hold(false)});
  addEventListener('blur',()=>g&&g.keys.clear());$('bBack').onclick=leave;$('bHint').onclick=hint;
  const snd=()=>{S.on=SV.snd;$('bSnd').innerHTML=SV.snd?'<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 19V5L7.500 9.500zM16 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg>':'<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>';$('bSnd').setAttribute('aria-pressed',SV.snd)};$('bSnd').onclick=()=>{SV.snd=!SV.snd;save();snd();S.start()};snd();
  document.addEventListener('gesturestart',e=>e.preventDefault())}
const leave=()=>{location.hash=GAMES[GI()].id};

/* ---------- screens ---------- */
const stills=[];
function still(cv,fn){stills.push({cv,fn})}
function paintStill(s){const r=s.cv.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const o={c,W:E.W,H:E.H,dpr:E.dpr,cam:E.cam,inset:E.inset},d=Math.min(devicePixelRatio||1,2);if(s.cv.width!==Math.round(r.width*d)||s.cv.height!==Math.round(r.height*d)){s.cv.width=Math.round(r.width*d);s.cv.height=Math.round(r.height*d)}
  c=s.cv.getContext('2d');E.W=r.width;E.H=r.height;E.dpr=d;E.cam={x:0,y:0,s:1};E.inset={t:s.top||10,b:s.bot||0,l:0,r:0};E.snap=true;E.flow=0;s.fn();E.flush();E.flushOver();c=o.c;Object.assign(E,{W:o.W,H:o.H,dpr:o.dpr,cam:o.cam,inset:o.inset,snap:true})}
function show(id){for(const v of['home','levels','words','play'])$(v).hidden=v!==id;scrollTo(0,0)}
const total=gm=>gm.levels.reduce((a,_,i)=>a+(SV.stars[gm.id+(i+1)]||0),0);
function home(){show('home');document.body.className='';const b=$('bands');b.textContent='';stills.length=0;
  const band=(gm,i,big)=>{const a=mk('a','band g'+i+(big?' hero':''));a.href='#'+gm.id;const k=mk('canvas'),d=mk('div');d.append(mk('h2','',gm.name),mk('p','',gm.tag));const r=mk('div');r.style='display:flex;gap:14px;align-items:center;padding:0;background:none';const t=total(gm);r.append(mk('span',big?'go':'pill',t?'Carry on':big?'Open the shop':'Play'));if(t)r.append(mk('b','',`${t} of ${gm.levels.length*3} stars`));d.append(r);a.append(k,d);still(k,gm.scene);stills.at(-1).bot=big?(innerWidth<761?150:40):110;return a};
  b.append(band(GAMES[3],3,1),mk('h2','sub','Quick practice games'));GAMES.slice(0,3).forEach((g,i)=>b.append(band(g,i)))}
function levels(gi){const gm=GAMES[gi],m=$('levels');show('levels');m.className='view g'+gi;document.body.className='g'+gi;m.textContent='';stills.length=0;const h=mk('div','lhead'),k=mk('canvas'),b=mk('a','pill','All games');b.href='#home';const d=mk('div');d.append(mk('h1','',gm.name),mk('p','',gm.tag));h.append(k,b,d);still(k,gm.scene);stills[0].bot=70;stills[0].top=14;
  const l=mk('div','lgrid');let nx=gm.levels.findIndex((_,i)=>!SV.stars[gm.id+(i+1)]);gm.levels.forEach((L,i)=>{const e=mk('button','lv'+(i===nx?' next':''));const n=mk('span','n');n.append(pic(L.pic,56));const x=mk('span','x');x.append(mk('b','',`${gm.list?gm.list+' ':''}${i+1}${gm.list?':':'.'} ${L.name}`),mk('span','',L.learn));e.append(n,x,stars(SV.stars[gm.id+(i+1)]||0));e.onclick=()=>{S.start();location.hash=`${gm.id}-${i+1}`};l.append(e)});m.append(h,l)}
function phrasebook(){const m=$('words');show('words');document.body.className='g0';stills.length=0;m.textContent='';const b=mk('a','pill','All games');b.href='#home';const n=new Set(GAMES.flatMap(x=>x.levels.flatMap(l=>l.words)));const k=[...n].filter(i=>SV.words[i]).length;
  m.append(b,mk('h1','','Phrasebook'),mk('p','',`You have used ${k} of ${n.size} words and phrases. The dots fill up as you get each one right in a game.`));[GAMES[3],...GAMES.slice(0,3)].forEach(gm=>gm.levels.forEach(L=>{m.append(mk('h2','',`${gm.name}: ${L.learn.toLowerCase()}`));const w=mk('div','wg');L.words.forEach(i=>w.append(wcard(i,46,true)));m.append(w)}))}
function navigate(){save();const h=location.hash.slice(1),[a,b]=h.split('-'),i=GAMES.findIndex(x=>x.id===a);g=null;if(window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}if(a==='words')phrasebook();else if(i<0)home();else if(+b>=1&&+b<=GAMES[i].levels.length)openLevel(i,+b-1);else levels(i)}
async function boot(){
  await loadArt(k=>{$('loadbar').style.width=k*100+'%'});$('loading').remove();
  E.init($('cv'));bindInput();S.on=SV.snd;addEventListener('hashchange',navigate);addEventListener('resize',()=>{if(g)measure()});navigate();
  if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('700 20px "Baloo Chettan 2"','അമ്മ'),document.fonts.load('700 20px "Baloo Chettan 2"','abc')]).then(()=>g&&measure()).catch(()=>{});
  let last=performance.now(),acc=1;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let slow=0,fr=0;const loop=n=>{requestAnimationFrame(loop);if(E.manual)return;const raw=n-last,dt=Math.min(.05,raw/1000);last=n;if(g&&g.started&&raw<250){slow+=raw;if(++fr>=60){if(slow/fr>26&&(E.cap||2)>1&&E.dpr>1){E.cap=(E.cap||2)-.5;E.resize()}slow=fr=0}}if(document.hidden)return;if(g){step(dt);paint(dt);S.music(GAMES[GI()].root)}else if(stills.length){if(!calm)E.t+=dt;acc+=dt;if(acc>.045){acc=0;stills.forEach(paintStill)}}};requestAnimationFrame(loop)}
