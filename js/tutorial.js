// Tutorials: a short practice round in the real level. Grandmother explains, a hand points, time waits, nothing counts.
'use strict';
const TUT={};
const ro=i=>word(i).ro,en=i=>word(i).en,Cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const btnOf=(G,a)=>{const b=a&&a.b!==undefined&&G.btns[a.b];return b?b._b:null};
/* Each lesson: n = right moves to finish. first = words that come up first. freeze = seconds after which the game waits for the player.
   slow = speed. say(a,w,k,G,tip) = what Grandmother says now: a is the next move, w the words on the card, k moves done, tip the level's own state.
   end = what is different in the real thing. */
TUT.ammu=[
  {n:2,say:(a,w,k,G)=>a.w?(k?'Now walk to the next person with a speech bubble.':'Tap someone with a speech bubble and Ammu walks over.'):`${Cap(w.ro)} means “${w.en}”. Answer with ${btnOf(G,a)&&ro(btnOf(G,a).w)}, “${en(btnOf(G,a).w)}”.`,end:'There are six neighbours to meet.'},
  {n:3,say:(a,w)=>w.id==='stop'?`${Cap(w.ro)} means stop. A cow is crossing, so press the hand.`:`${Cap(w.ro)} means ${w.en}. Press that arrow and the elephant takes one step.`,end:'Left and right are always from where the elephant is facing.'},
  {n:2,say:(a,w)=>`${Cap(w.ro)} means ${w.en}. Tap that stone and Ammu hops to it.`,end:'The numbers go up to ten, and wrong stones sink.'},
  {n:1,say:(a,w)=>a.b!==undefined?`${Cap(w.ro)} means ${w.en}. Pick up the ${w.en} basket.`:'Now drag your finger over the glowing petals until they are all filled.',end:'Pick a new basket each time the colour changes.'},
  {n:1,say:(a,w,k,G,t)=>a.b===4?'That box is stuck in a corner. Start again puts everything back.':`${Cap(ro(t[0]))} is ${en(t[0])} and ${ro(t[1])} is ${en(t[1])}. Use the arrows to push each box to the mat with its name.`,end:'The elephant can push but not pull, so keep boxes out of the corners.'},
  {n:1,say:(a,w,k,G,t)=>a.b!==undefined?'Good. Now tap Swap, so you can move the other friend.':`${Cap(ro(t.t))}, ${en(t.t)}, is the opposite of ${ro(t.o)}, ${en(t.o)}. Tap one of them to send ${t.who} there.`,end:'The gate opens when each friend stands on one of the pair.'},
  {n:1,say:(a,w,k,G,t)=>a?`Where is the ${en(t.id)}? You kept watching, so tap its basket.`:`Follow the ${en(t.id)}, ${ro(t.id)}. Keep your eye on its basket while they move.`,end:'After this you have to find the animal without help.'},
  {n:3,first:['chaadoo','kuniyoo','stop'],freeze:1.5,say:(a,w)=>a?`Ammu shouts ${w.ro}. That means ${w.en}, so press the matching button.`:'Something is coming down the road. Watch for the word above it.',end:'In the real run nothing waits for you, so press before the dust cloud arrives.'},
  {n:2,say:(a,w)=>`${Cap(w.ro)}: ${w.en.toLowerCase()}. Touch the screen, drag back like a slingshot, and let go when the target is on them.`,end:'People change places now and then.'},
  {n:1,say:(a,w,k,G,t)=>t.last?`${Cap(ro(t.id))}, “${en(t.id)}”, is the verb, so it goes last. Tap it.`:`We are saying “${w.en}”. Tap the lantern ${ro(t.id)}, “${en(t.id)}”.`,end:'Each sentence has an extra word that does not belong.'}];
TUT.teashop=[
  {n:2,ns:[0,5],freeze:.3,say:(a,w,k,G,t)=>k?`Venda means “I don't want”. This customer wants ${ro(t)}, ${en(t)}, so tap that.`:`Venam means “I want”. They want ${ro(t)}, ${en(t)}. Tap it to hand it over.`,end:'Customers get tired of waiting, so watch the bar above their heads.'},
  {n:2,first:['kurachu','mathi'],slow:.6,say:(a,w,k,G,t)=>!a.hold?(t==='mathi'?'Mathi! That means enough. Let go!':'That is a little. Let go!'):t==='mathi'?'This time keep pouring until the customer says mathi, “enough”.':'Kurachu means a little. Press and hold to pour.',end:'Pakuthi is half and niraye is full. The marks on the glass help.'},
  {n:2,say:(a,w)=>a.w?'That is too much. Tap the dish to empty it.':a.b===4?'That adds up. Ring the bell.':`${Cap(w.ro)} is ${w.en}. Tap coins until the dish adds up to that.`,end:'You can use any mix of coins.'},
  {n:4,freeze:0,say:(a,w,k,G)=>a.b!==undefined?`This pan says ${ro(btnOf(G,a).w)}, “${en(btnOf(G,a).w)}”. Pick up that tool.`:'Now tap the pan to use it.',end:'With three pans going, always look for the reddest sign first.'},
  {n:3,freeze:.25,say:(a,w)=>a?`${Cap(w.ro)} means ${w.en}. Swipe your finger through it.`:`Watch for ${w.ro}, ${w.en}. Leave everything else alone.`,end:'The fruit keeps moving in the real game.'},
  {n:2,freeze:0,say:(a,w,k,G,t)=>!t?'Jars ride along the belt. Each belongs in the basket with its name.':a?`Now it is next to its own basket. Tap the basket to push it in.`:`This jar is ${ro(t)}, ${en(t)}. Wait until it reaches the basket called ${ro(t)}.`,end:'A jar that reaches the end of the belt is lost.'},
  {n:1,say:(a,w,k,G,t)=>a?`Now serve them in the same order. Next is ${ro(t)}, ${en(t)}.`:'Listen and remember the order of the dishes.',end:'The list grows from two dishes to five.'},
  {n:2,say:(a,w)=>`${Cap(w.ro)} means ${w.en}. Drag to move the torch, then tap the spark ${/^(on|under|in|behind|near|next)/.test(w.en)?w.en:'there'}.`,end:'After this you have to find each place in the dark yourself.'},
  {n:2,freeze:0,say:(a,w,k,G,t)=>a&&t?`${Cap(ro(t))} means “${en(t)}”. Drag the right thing from the front over to them.`:'Wait and see what your customers say.',end:'Several people will ask at once. Help the one with the red bubble first.'},
  {n:1,freeze:0,say:(a,w,k,G)=>a.b===7?'The tray matches the order. Hand it over.':a.b===6?'That is too much. Empty the tray and start again.':a.b===5?`Panchasaara is sugar. The order says “${w.en.split(', ').pop()}”, so tap the sugar button.`:`The order is “${w.en}”. Tap ${ro(btnOf(G,a).w)}, ${en(btnOf(G,a).w)}, to put it on the tray.`,end:'Orders get longer, and the guard will not wait for ever.'}];
TUT.boat=[
  {n:3,first:['idathu','randum','stop'],freeze:0,say:(a,w,k,G,t)=>a?`${Cap(ro(t))} means ${en(t)}. The float is in the ring, so press it now.`:t==='stop'?'This one says nilkkoo, stop. Do not press anything and drift past it.':t?`${Cap(ro(t))} means ${en(t)}. Wait until the float reaches the white ring.`:'Floats come down the river. Each one says which side to paddle.',end:'The drum gets a little faster, and the floats will not stop for you.'},
  {n:2,freeze:.15,say:(a,w)=>`${Cap(w.ro)} means ${w.en}. Tap the water just in front of a fish like that.`,end:'The fish keep swimming, so always aim a little ahead.'},
  {n:2,freeze:.5,say:(a,w)=>a?`${Cap(w.ro)} means ${w.en}. Tap the gate with that picture to steer there.`:`${Cap(w.ro)} means ${w.en}. You are lined up, so sail on through.`,end:'The boat never stops, so choose your gate early.'},
  {n:1,slow:.6,say:(a,w,k,G,t)=>a.b===0?`You have ${t.n}. Press mathi, “enough”.`:`${Cap(w.ro)} is ${w.en}. Slide your finger to move the boat under them, and dodge the rest. ${t.got} of ${t.n}`,end:'One too many and you start that order again.'},
  {n:1,say:(a,w,k,G)=>a.b===0?'The water leads all the way. Press pokaam, “let\'s go”.':`${w.en}. Tap a piece of canal to turn it, until water joins the boat to that place.`,end:'You choose which pieces to turn.'},
  {n:1,say:(a,w,k,G,t)=>!t?'Every word has a partner with its meaning. Tap a lantern to open it.':t.w?`This one says ${ro(t.id)}, which means ${en(t.id)}. Tap its partner.`:`This one says ${en(t.id)}. That is ${ro(t.id)}. Tap its partner.`,end:'Next time you have to remember where each lantern was.'},
  {n:1,say:(a,w,k,G,t)=>t?`This duck feels ${en(t)}, which is ${ro(t)}. Take it to the island with that word.`:'Hold and drag to row the boat. Touch a duck and it will follow you.',end:'Up to three ducks can follow you at once.'},
  {n:2,say:(a,w,k,G)=>`Your crew shouts “${w.en}”. That answers ${ro(btnOf(G,a).w)}, “${en(btnOf(G,a).w)}”, so press it.`,end:'Two other boats are racing you.'},
  {n:2,say:(a,w)=>`${Cap(w.ro)} means ${w.en}. Tap the mosquito there and nowhere else.`,end:'Tap the wrong place and he starts to wake.'},
  {n:1,say:(a,w,k,G,t)=>`We are saying “${w.en}”. Hop to the log ${ro(t)}, “${en(t)}”.`,end:'The logs drift, and the wrong ones sink.'}];
// The tea shop: each day teaches only what is new. The lesson is a list of things that happen, one after another.
TUT.kada=[
  {plan:[['walk'],['cust','chaaya'],['cust','pazham']],end:'The green bar is how long a customer will wait. Fast service earns bigger tips. Every order also stays at the top of the screen.'},
  {plan:[['cust','kaappi','vada'],['chat']],end:'You can carry two things at once, so try to serve two people in one trip.'},
  {plan:[['empty','milk'],['cust','chaaya']],end:'The numbers next to paal, vellam and pazham show how much is left. Fetch more before you run out.'},
  {plan:[['cust','dosha']],end:'A dosa burns if you forget it. Brew a tea while you wait.'},
  {plan:[['puddle'],['cust','chaaya']],end:'Puddles slow you down, and mopping one earns ₹3.'},
  {plan:[['home','pazham']],end:'Deliveries pay extra, and people at home wait longer than people in the shop.'},
  {plan:[['cust','limew'],['monkey']],end:'If the monkey reaches the bananas he takes them all. Chasing him off earns ₹10.'},
  {plan:[['cust','teaS']],end:'When the school bell goes, four children arrive together.'},
  {plan:[['train','vada']],end:'Passengers pay double, but the train leaves after about half a minute.'},
  {plan:[['cust','paayasam','teaS']],end:'Everything you have learned happens tonight. Good luck!'},
  {plan:[['cust','chaaya','vada']],end:'There is no clock. The bar at the top shrinks each time someone leaves hungry, and five is the limit.'}];

/* ---------- running a lesson ---------- */
const tutKey=(gi,li)=>GAMES[gi].id+(li+1);
const lesson=(gi,li)=>{const t=TUT[GAMES[gi].id];return t&&t[li]};
const HAND='<svg viewBox="0 0 48 56"><path d="M17 4c3 0 5 2 5 5v14c1-1.700 6-1.700 7 .8 1.500-1.600 6-1 6.700 1.400 2-1.200 6.300 0 6.300 4V38c0 9-5 15-14 15-7 0-11-3-14-8L5.500 34c-1.600-3 1.900-6 4.700-3.500L12 32.500V9c0-3 2-5 5-5z"/></svg>';
const coach={a:null,t:0,since:0,text:''};
function coachReset(on){coach.a=null;coach.t=0;coach.since=0;coach.text='';coach.hot=null;$('play').classList.toggle('tut',!!on);$('coach').hidden=!on;$('hand').hidden=true;$('tutTag').hidden=!on;$('pips').hidden=!!on;$('bHint').textContent=on?'Skip':'Show me';if(on){$('hand').innerHTML=HAND;const k=$('coach');k.textContent='';k.append(pic('p:ammoomma',50),mk('p','','Let me show you how it works.'))}}
function coachPlace(){const k=$('coach');if(k.hidden)return;const land=E.H<481,a=$('ask').getBoundingClientRect(),kada=g&&g.st&&g.st.cam;let top=land?56:Math.max(60,a.height&&$('ask').firstChild?a.bottom:60)+8;k.style.top=top+'px';k.style.left='10px';k.style.right=land?'46vw':'10px';if(land&&kada){k.style.top='auto';k.style.bottom='12px';k.style.left='10px';k.style.right='196px';k.style.maxWidth='520px';return}k.style.bottom='auto';k.style.maxWidth='';E.inset.t=top+k.offsetHeight+4;}
// called every frame of game time; returns the speed the level should run at
function coachStep(dt){const t=g.tut;coach.t-=dt;if(coach.t<=0){coach.t=.12;const a=g.over?null:g.st.aim&&g.st.aim();coach.a=a||null;
    let s;if(g.over)s='That is it. You have got it!';else{const tip=g.st.tip?g.st.tip():null;try{s=g.st.coach?g.st.coach(a):t.say(a||'',g.now||{ro:'',en:''},t.k,g,tip)}catch(e){s=null}if(!a&&!g.st.coach&&!/a\?|!a|!t\?/.test(String(t.say)))s=null}
    if(s&&s!==coach.text){coach.text=s;$('coach').lastChild.textContent=s;coachPlace()}}
  coach.since=coach.a?coach.since+dt:0;return t.freeze!==undefined&&coach.a&&coach.since>t.freeze?0:t.slow||1}
function coachPaint(){const h=$('hand'),a=coach.a;let p=null,down=0;const T=E.t;
  if(coach.hot&&coach.hot.isConnected)coach.hot.classList.remove('cue');coach.hot=null;
  if(a&&g.started&&!g.ended){
    if(a.b!==undefined&&g.btns[a.b]){const b=g.btns[a.b],r=b.getBoundingClientRect(),q=$('play').getBoundingClientRect();coach.hot=b;b.classList.add('cue');p=[r.left-q.left+r.width*.62,r.top-q.top+r.height*.5];down=a.hold!==undefined?(a.hold?1:0):Math.sin(T*5)>.2}
    else if(a.drag){const k=(T*.62)%1,e=clamp((k-.18)/.5,0,1),m=e*e*(3-2*e),A=E.screen(...a.drag[0]),B=E.screen(...a.drag[1]);if(!pointer.down){p=[lerp(A[0],B[0],m),lerp(A[1],B[1],m)];down=k>.1&&k<.75}}
    else if(a.w||a.at){p=E.screen(...(a.at||a.w));down=Math.sin(T*5)>.2;if(a.at&&pointer.down)p=null}}
  h.hidden=!p;if(p){h.classList.toggle('dn',!!down);h.style.transform=`translate(${clamp(p[0],6,E.W-20)-17}px,${clamp(p[1],50,E.H-24)-4}px)`}}
function tutDone(){const{gi,li}=g,t=g.tut;SV.tut[tutKey(gi,li)]=1;save();S.win();g.ended=true;$('act').textContent='';$('ask').textContent='';coachReset(false);$('hand').hidden=true;
  const p=mk('div','paper'),w=mk('div','who');w.append(pic('p:ammoomma',92));const x=mk('div');x.append(mk('h2','','You are ready'),mk('p','',t.end));w.append(x);p.append(w);
  p.append(mk('p','goal',GAMES[gi].list?'Practice money does not count. The till starts at ₹0.':'Fewer slips earn more stars. Tap Show me if you get stuck.'));
  const r=mk('div','row'),a=mk('button','pill','Practise again'),b=mk('button','go',GAMES[gi].list?'Open the shop':'Play');a.onclick=()=>{S.tap();startLevel(gi,li,1)};b.id='bPlay';b.onclick=()=>{S.tap();startLevel(gi,li,0)};r.append(a,b);p.append(r);sheet(p);b.focus({preventScroll:true})}
const tutSkip=()=>{const{gi,li}=g;SV.tut[tutKey(gi,li)]=1;save();S.tap();startLevel(gi,li,0)};
