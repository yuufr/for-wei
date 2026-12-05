// PERSONALIZE YOUR GIFT HERE ♡
const CONFIG = {
  myName: "Yuu",
  girlfriendName: "My Love",
  monthsTogether: 1,
  anniversaryDate: "", // Optional: YYYY-MM-DD; if set, whole months are calculated.
  welcomeMessage: "♥ Hi My Love! ♥",
  question: "Do you want to be my girlfriend? ♡",
  noResponses: ["Sure kanaba ganda? 🥺", "Really, really sure?", "Sana sinaksak mo nalang ako", "Pretty please baby? ♡", "Grabe hindi mo na ako love:(", "Grabe ayaw mo na sa'kin?", "Promise lalaplapin kita araw araw", "Ayaw mo na talaga sa'kin?", "Damn you hate me huh", "Hays sabi na e kabit ako"],
  letter: [
    "Hi, my honeybunchsugarplumputobumbongwithcheese...",

    "I just wanted to take a little moment to remind you how special you are to me, how much i love you and how incredibly grateful i am that life brought you into mine.",

    "Out of all the people in this world, I'm so glad na ikaw yung nakilala ko my baby, I'm so happy that our paths crossed, that we got to know each other and that after all those months, I finally get to call you my girlfriend na LIKEEEE GIRLFRIEND NA KITA??? HAYYSSS IM SO HAPPY NA I GET TO CALL YOU MY GIRLFRIEND OFFICALLY :DD.",

    "Sometimes, napapangiti na lang ako randomly whenever i realize na ikaw na yung girlfriend ko, ang saya lang isipin na yung girl na super crush ko una palang, yung girl na nagpapakilig sa akin, at yung girl na lagi kong gustong makausap ay girlfriend ko na talaga ehehehwhehwh i'm so, so happy to call you my baby.",

    "You have no idea how much happiness you've brought into my life, even the simplest conversations, the smallest moments, our random kulitan, and the most ordinary days feel so much more special because of you, kahit wala naman tayong masyadong pinag-uusapan basta ikaw yung kausap ko masaya na ako.",

    "And baby, can I just remind you how ridiculously pretty you are??? GRABEEEEEEEEEEE Sobrang ganda ng girlfriend ko sometimes, i find myself just admiring you and wondering how i got so lucky.",

    "You're pretty when you're smiling, when you're laughing, when you're sleepy, when you're makulit, when you're nakasimangot, and even when you think you don't look pretty at all, kahit bagong gising ka pa, kahit magulo buhok mo, kahit wala kang ayos, ang ganda-ganda mo pa rin sa paningin ko tangina walang mintis kahit anong angle fuck sobrang ganda talaga",

    "I hope you never forget that you don't have to look a certain way for me to find you beautiful my baby, you don't even have to try so hard or change anything about yourself just being you is already more than enough for me, if only you could see yourself through my eyes, you'd understand why i can't stop admiring you.",

    "Thank you for being yourself, my love. Thank you for your smile, your kindness, your sweetness, your kulit, your random kwentos, and all the little things that make you who you are hehe Thank you for every good morning, every good night, every update, and every little moment you choose to share with me.",

    "Thank you for giving me your time, your affection, and your trust, Most importantly thank you for giving me the chance to love you and be your boyfriend hehehei, i hope you know that i'll never take that for granted.",

    "It's been four months since we started getting to know each other and now we're finally starting our very first day together as an official couple ang bilis ng panahon, noh? Parang kailan lang kinikilig pa ako sa thought na baka maging tayo tapos ngayon baby ko na talaga ikaw HEHEHEHE, Thank you for saying yes, baby. Sobrang saya ko na sa wakas, masasabi ko nang tayo na talaga:))",

    "I'm already so grateful for every single moment we've shared and i'm even more excited for all the memories we're still going to make together.",

    "I want to experience even the most ordinary things with you, yung simpleng sabay tayong kakain, maglalakad, manonood ng movies, magkukwentuhan tungkol sa araw natin or kahit magkatabi lang tayo doing absolutely nothing, Because as long as it's with you, I'd be happy.",

    "I know that not every day will be perfect, there will be misunderstandings, tampuhan, and days when things might feel a little difficult. But I hope we always remember that we're on the same team, gusto kong matuto pa kung paano ka mas maiintindihan, kung paano kita aalagaan, at kung paano kita mamahalin in the way you deserve to be loved.",

    "I want to be someone you can be comfortable with someone you can tell everything to, whether it's something exciting, something sad, or kahit pinaka-random na bagay lang, i want to be there not only during your happiest days but also during the days when you don't feel like yourself.",

    "You don't always have to be okay around me, baby. You can be tired, emotional, quiet, or makulit. You can just be yourself. I want to love you through all those little versions of you, not just the happy ones.",

    "I know I'm not the perfect boyfriend, and i may not always know the perfect words to say or the right things to do, but i'm willing to learn, to listen, to understand and to become better. I hope my actions will always remind you how much you mean to me, hindi lang puro salita.",

    "And please, never think na nakakasawa kang mahalin or nakakasawa kang sabihan ng i love you, i want to keep reminding you how beautiful you are, how appreciated you are, and how loved you are, even on the days when you forget those things yourself.",

    "If i could go back to the day we first met, i would still choose to meet you, get to know you, make kulit with you, and fall for you all over again, kahit paulit-ulit pa i'd still want to experience those little moments that eventually led me to you.",

    "I'm genuinely so happy that you're in my life, and i'm even happier that i get to call you my girl, my baby, my love, my pretty girlfriend, and my honeybunchsugarplumputobumbongwithcheese.",

    "Ang swerte-swerte ko na nakilala kita, baby out of all the unexpected things that happened in my life, meeting you is definitely one of my favorites.",

    "I'm so proud to be your boyfriend sobrang saya ko na tayo na and i hope i get to make you just as happy as you make me.",

    "Happy first day of being officially together, my prettiest girl! ♡",

    "To more memories, more laughter, more lambing, more kulitan, more adventures, and all the beautiful chapters of our little love story.",

    "Thank you for coming into my life baby. Thank you for choosing me, and thank you for letting me love you.",

    "I'm so grateful for you, so proud of you, so happy with you, and so in love with you.",

    "Mahal na mahal na mahal kita, baby ko. More than these words could ever explain.",

    "YOUREE NOWWW MYYY GIRLFRIEND I STILL CANT BELIEVE IT HEHEHEHE KINIKILIG NA NAMAN AKO AHAHHAHAHAHAHAH",

    "I love youuuuuuu, my pretty babyyyyy! MWA MWA MWA! ♡"

].join("\n\n"),
  imagePaths: [
    "assets/images/photo1.png",
    "assets/images/photo2.png",
    "assets/images/photo3.png",
    "assets/images/photo4.png",
    "assets/images/photo5.png",
    "assets/images/photo6.jpg",
    "assets/images/photo7.jpg"
],
  musicPath: "assets/music/earl.aya.aac", shotInterval: 2000,
  celebrationDuration: 4000, typingSpeed: 52, carouselRotationSeconds: 30, musicVolume: .3
};
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const game = $('game'), gc = $('gameCanvas'), g = gc.getContext('2d'), ec = $('effects'), e = ec.getContext('2d');
const music = $('music'), gallery = $('gallery'), ring = $('ring');
let scene = 'game', state = 'aim', generation = 0, timers = new Set(), activeAnimations = new Set();
let arrows = [], particles = [], ambient = [], gameSize = {w:1,h:1}, effectSize = {w:1,h:1}, angle = 0, desired = 0, aiming = false, nextShot = 0, snap = 0, pointerId = null;
let noCount = 0, typed = 0, typingTimer = null, letters = [], galleryAngle = 0, galleryPaused = reduced, galleryHover = false, drag = null, suppressClick = 0, radius = 130;
let audioAttempted = false, audioWanted = false, fadeFrame = 0, noticeTimer;
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const rand = (a,b)=>a+Math.random()*(b-a);
const now = ()=>performance.now();
function later(fn,ms){const token=generation;const id=setTimeout(()=>{timers.delete(id);if(token===generation)fn();},ms);timers.add(id);return id;}
function cancelTimers(){for(const id of timers)clearTimeout(id);timers.clear();typingTimer=null;}
function animate(el,from,to,duration=550,ease='power2.out'){
  if(reduced){Object.assign(el.style,to);return;}
  if(window.gsap){window.gsap.fromTo(el,from,{...to,duration:duration/1000,ease,overwrite:true});activeAnimations.add(el);}
  else {const a=el.animate([from,to],{duration,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});a.onfinish=()=>{Object.assign(el.style,to);a.cancel();};}
}
function clearAnimation(el){if(window.gsap)window.gsap.killTweensOf(el);el.getAnimations().forEach(a=>a.cancel());el.style.removeProperty('transform');el.style.removeProperty('opacity');el.style.removeProperty('filter');}
function transitionSequence(outgoing,incoming,oldEl,newEl){
  if(window.gsap&&!reduced){const token=generation;activeAnimations.add(oldEl);activeAnimations.add(newEl);const tl=window.gsap.timeline();activeAnimations.add(tl);tl.to(oldEl,{opacity:0,scale:.94,filter:'blur(4px)',duration:.4,ease:'power2.in'}).call(()=>{if(token===generation){showScene(incoming);if(incoming==='final')startLetter();}}).fromTo(newEl,{opacity:0,scale:.87,y:18,filter:'blur(5px)'},{opacity:1,scale:1,y:0,filter:'blur(0px)',duration:.75,ease:'back.out(1.35)',clearProps:'transform,filter,opacity'});}
  else {animate(oldEl,{opacity:1},{opacity:0},350);later(()=>{showScene(incoming);animate(newEl,{opacity:0,transform:'translateY(16px) scale(.9)'},{opacity:1,transform:'none'},650);if(incoming==='final')startLetter();},reduced?0:350);}
}
function showScene(id){scene=id;for(const name of ['game','question','final'])$(name).hidden=name!==id;window.scrollTo(0,0);if(id==='question')$('yes').focus({preventScroll:true});if(id==='final'){layoutGallery();$('letterScroll').focus({preventScroll:true});}if(id==='game')resizeGame();}
function resizeCanvas(canvas,ctx,w,h){const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);return {w,h};}
function resizeGame(){if(game.hidden)return;const rect=game.getBoundingClientRect();if(rect.width<1)return;const prev=gameSize;gameSize=resizeCanvas(gc,g,rect.width,rect.height);if(prev.w>1&&(Math.abs(prev.w-gameSize.w)>2||Math.abs(prev.h-gameSize.h)>2))arrows=[];}
function resizeEffects(){effectSize=resizeCanvas(ec,e,innerWidth,innerHeight);}
new ResizeObserver(resizeGame).observe(game);window.addEventListener('resize',()=>{resizeEffects();layoutGallery();});resizeEffects();resizeGame();
function bowOrigin(){return {x:gameSize.w*.5,y:gameSize.h*.69};}
function targetRect(){const r=$('target').querySelector('.envelope-art').getBoundingClientRect(), b=gc.getBoundingClientRect();return {left:r.left-b.left+r.width*.055,right:r.right-b.left-r.width*.055,top:r.top-b.top+r.height*.135,bottom:r.bottom-b.top-r.height*.12};}
function aimAt(x,y){if(scene!=='game'||state!=='aim')return;const r=gc.getBoundingClientRect(),o=bowOrigin(), dx=x-r.left-o.x,dy=y-r.top-o.y;if(Math.hypot(dx,dy)>8)desired=Math.atan2(dy,dx)+Math.PI/2;if(!aiming){aiming=true;nextShot=now()+CONFIG.shotInterval;}}
function aimCenter(){const r=$('target').querySelector('.envelope-art').getBoundingClientRect();aimAt(r.left+r.width/2,r.top+r.height/2);}
game.addEventListener('pointerdown',ev=>{if(ev.target.closest('button'))return;pointerId=ev.pointerId;game.setPointerCapture(ev.pointerId);aimAt(ev.clientX,ev.clientY);});
game.addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse'||ev.pointerId===pointerId)aimAt(ev.clientX,ev.clientY);});
// Mouse movement anywhere on the page controls the arrow; touch uses the game surface.
window.addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse'&&!game.contains(ev.target))aimAt(ev.clientX,ev.clientY);});
for(const name of ['pointerup','pointercancel','lostpointercapture'])game.addEventListener(name,ev=>{if(pointerId===ev.pointerId)pointerId=null;});
$('aimKey').addEventListener('click',aimCenter);
function drawHeart(ctx,x,y,size,color,rotation=0,alpha=1){ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.scale(size/20,size/20);ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,8);ctx.bezierCurveTo(-20,-4,-10,-15,0,-6);ctx.bezierCurveTo(10,-15,20,-4,0,8);ctx.fill();ctx.restore();}
function arrowShape(ctx,x,y,a,len=52){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.lineCap='round';ctx.strokeStyle='#a56f48';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,len);ctx.stroke();ctx.fillStyle='#eeb0b8';ctx.beginPath();ctx.moveTo(0,len-12);ctx.lineTo(-7,len-2);ctx.lineTo(0,len+5);ctx.lineTo(7,len-2);ctx.closePath();ctx.fill();drawHeart(ctx,0,1,17,'#e94b64',Math.PI);ctx.restore();}
function drawBow(t){const o=bowOrigin();g.save();g.translate(o.x,o.y);g.rotate(angle);const remaining=aiming?nextShot-t:CONFIG.shotInterval;const pull=aiming?clamp((440-remaining)/440,0,1)*14:0;const recoil=Math.max(0,1-(t-snap)/180)*4;g.strokeStyle='#a66f39';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-60,-11);g.bezierCurveTo(-75,21,75,21,60,-11);g.stroke();g.strokeStyle='#e5ad6d';g.lineWidth=3;g.beginPath();g.moveTo(-60,-11);g.bezierCurveTo(-71,18,71,18,60,-11);g.stroke();g.strokeStyle='#9f7658';g.lineWidth=1.6;g.beginPath();g.moveTo(-60,-11);g.lineTo(0,-11+pull-recoil);g.lineTo(60,-11);g.stroke();g.fillStyle='#8d603f';g.beginPath();g.roundRect(-16,9,32,11,5);g.fill();arrowShape(g,0,-83+pull,0,65);g.restore();}
function shoot(t){const o=bowOrigin(),dx=Math.sin(angle),dy=-Math.cos(angle);arrows.push({x:o.x+dx*83,y:o.y+dy*83,dx,dy,a:angle,trail:0});snap=t;nextShot=t+CONFIG.shotInterval;}
// Slab intersection checks the entire movement segment, not just the tip's end point.
function intersects(x,y,nx,ny,r){let lo=0,hi=1;for(const [p,d,min,max] of [[x,nx-x,r.left,r.right],[y,ny-y,r.top,r.bottom]]){if(Math.abs(d)<.00001){if(p<min||p>max)return false;}else{let a=(min-p)/d,b=(max-p)/d;if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b);if(lo>hi)return false;}}return true;}
function gameFrame(t,dt){if(scene!=='game')return;g.clearRect(0,0,gameSize.w,gameSize.h);if(state!=='aim')return;angle+=Math.atan2(Math.sin(desired-angle),Math.cos(desired-angle))*Math.min(1,dt*13);if(aiming&&t>=nextShot)shoot(t);$('shotProgress').style.width=(aiming?clamp(1-(nextShot-t)/CONFIG.shotInterval,0,1)*100:0)+'%';$('shotLabel').textContent=aiming?Math.max(0,(nextShot-t)/1000).toFixed(1)+'s':'READY';drawBow(t);const r=targetRect();const canvasRect=gc.getBoundingClientRect();const speed=Math.max(430,gameSize.h*.95);for(const a of arrows){const nx=a.x+a.dx*speed*dt,ny=a.y+a.dy*speed*dt;if(intersects(a.x,a.y,nx,ny,r)){hitEnvelope();return;}a.x=nx;a.y=ny;a.trail+=dt;if(a.trail>.035){a.trail=0;addParticle(canvasRect.left+a.x-a.dx*12,canvasRect.top+a.y-a.dy*12,rand(-20,20),rand(-15,20),rand(5,10),'#ed9eb1',.45,0);}arrowShape(g,a.x,a.y,a.a);}
arrows=arrows.filter(a=>a.x>-90&&a.x<gameSize.w+90&&a.y>-90&&a.y<gameSize.h+90);}
function hitEnvelope(){if(state!=='aim')return;state='hit';aiming=false;arrows=[];g.clearRect(0,0,gameSize.w,gameSize.h);$('target').classList.add('hit');$('shotLabel').textContent='HIT!';const r=$('target').querySelector('.envelope-art').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,65);animate(gc,{opacity:1},{opacity:0},400);later(()=>transitionSequence('game','question',game,$('retro')),reduced?100:1150);}
const colors=['#e94b64','#f4a1b6','#f8c8dc','#e7b4e9','#ffdc93','#fff7ef'];
function addParticle(x,y,vx,vy,size,color,life=2,gravity=80,kind='heart'){if(particles.length>500)return;particles.push({x,y,vx,vy,size,color,life,max:life,gravity,kind,rotation:rand(-1,1),spin:rand(-2,2)});}
function burst(x,y,count=60,dir=null){if(reduced)count=Math.min(12,count);for(let i=0;i<count;i++){const a=dir===null?rand(0,Math.PI*2):dir+rand(-.65,.65),v=rand(65,340);addParticle(x,y,Math.cos(a)*v,Math.sin(a)*v,rand(8,26),colors[i%colors.length],rand(1.1,3.2),85,i%9===0?'spark':'heart');}}
function poppers(){burst(effectSize.w*.08,effectSize.h*.92,80,-.95);burst(effectSize.w*.92,effectSize.h*.92,80,-2.2);const r=$('retro').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,40);}
function resetAmbient(){ambient=Array.from({length:reduced?8:32},()=>({x:rand(0,effectSize.w),y:rand(0,effectSize.h),speed:rand(9,29),s:rand(5,12),phase:rand(0,6.28),color:colors[Math.floor(rand(0,4))]}));}resetAmbient();
function effectFrame(t,dt){e.clearRect(0,0,effectSize.w,effectSize.h);for(const p of ambient){if(!reduced)p.y+=p.speed*dt;if(p.y>effectSize.h+20){p.y=-15;p.x=rand(0,effectSize.w);}drawHeart(e,(p.x+Math.sin(t*.001+p.phase)*11)%effectSize.w,p.y,p.s,p.color,Math.sin(p.phase+t*.001)*.3,.38);}for(const p of particles){p.life-=dt;p.vy+=p.gravity*dt;p.vx*=Math.pow(.65,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.rotation+=p.spin*dt;const alpha=clamp(p.life/.45,0,1);if(p.kind==='spark'){e.save();e.globalAlpha=alpha;e.fillStyle=p.color;e.translate(p.x,p.y);e.rotate(p.rotation);e.fillRect(-1,-p.size/3,2,p.size*2/3);e.fillRect(-p.size/3,-1,p.size*2/3,2);e.restore();}else drawHeart(e,p.x,p.y,p.size,p.color,p.rotation,alpha);}particles=particles.filter(p=>p.life>0&&p.y<effectSize.h+80);}
// Hand-drawn pixel cat, with separately animated eyes, ears, and heart.
$('cat').innerHTML=`<svg viewBox="0 0 32 30" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><g fill="#302a30"><path class="ear" d="M4 11V3H6V1H8V5H11V8H21V5H24V1H26V3H28V13Z"/><path d="M4 8H28V10H30V22H27V26H23V28H9V26H5V24H2V12H4Z"/><path d="M7 24H14V29H7ZM19 24H26V29H19Z"/></g><path fill="#b98492" d="M6 5H8V9H6ZM24 5H26V9H24Z"/><g class="eyes" fill="#fff9f4"><path d="M6 12H12V18H10V14H8V18H6Z"/><path d="M20 12H26V18H24V14H22V18H20Z"/></g><path d="M14 16H18V18H14Z" fill="#eaa2ae"/><path d="M4 19H7V20H4ZM25 19H28V20H25Z" fill="#b77e8b"/><g class="cat-heart" fill="#e64b53"><path d="M10 20H13V18H15V20H17V18H20V20H22V24H20V26H18V28H14V26H12V24H10Z"/><path d="M12 20H14V22H12Z" fill="#ff9ba4"/></g><path d="M7 21H11V24H7ZM21 21H25V24H21Z" fill="#453943"/></svg>`;
function updateWelcome(){let months=CONFIG.monthsTogether;if(CONFIG.anniversaryDate){const d=new Date(CONFIG.anniversaryDate+'T00:00:00'),t=new Date();if(!Number.isNaN(+d)&&d<=t){months=Math.max(0,(t.getFullYear()-d.getFullYear())*12+t.getMonth()-d.getMonth()-(t.getDate()<d.getDate()?1:0));}}$('welcome').textContent=CONFIG.welcomeMessage.replace('{months}',months).replace('{plural}',months===1?'':'s').replace('{girlfriend}',CONFIG.girlfriendName);$('questionText').textContent=CONFIG.question;$('signedName').textContent=CONFIG.myName;}
updateWelcome();
// Keep YES still; NO makes a playful little hop within the button row.
let noHop = null, noPosition = {x:0,y:0};
function resetNoPosition(){
  if(noHop){noHop.cancel();noHop=null;}
  noPosition={x:0,y:0};$('no').style.transform='';
}
function hopNo(){
  const row=$('choices'), no=$('no'), yes=$('yes');
  const w=no.offsetWidth,h=no.offsetHeight,maxX=Math.max(0,row.clientWidth-w),maxY=Math.max(0,row.clientHeight-h-4);
  const x0=no.offsetLeft,y0=no.offsetTop;
  const current=getComputedStyle(no).transform;
  if(noHop){noHop.cancel();noHop=null;}
  const positions=[];
  for(const x of [0,maxX*.2,maxX*.4,maxX*.6,maxX*.8,maxX])for(const y of [0,maxY/2,maxY]){
    // Leave room around YES, and keep every landing inside the window.
    if(x+w+5>yes.offsetLeft&&x-5<yes.offsetLeft+yes.offsetWidth&&y+h+5>yes.offsetTop&&y-5<yes.offsetTop+yes.offsetHeight)continue;
    const dx=x-x0,dy=y-y0, distance=Math.hypot(dx-noPosition.x,dy-noPosition.y);
    positions.push({x:dx,y:dy,distance});
  }
  positions.sort((a,b)=>b.distance-a.distance);
  const pool=positions.filter(p=>p.distance>=Math.max(8,(positions[0]?.distance||0)*.7));
  const next=pool.length?pool[Math.floor(Math.random()*pool.length)]:positions[0];
  if(!next)return;
  const end=`translate(${next.x}px,${next.y}px)`;
  const turn=next.x>=noPosition.x?1:-1;
  noPosition={x:next.x,y:next.y};no.style.transform=end;
  if(!reduced){
    const m=current==='none'?new DOMMatrix():new DOMMatrix(current);
    // A soft squash, a tiny tilt, and a springy landing.
    noHop=no.animate([
      {transform:current==='none'?'translate(0px,0px)':current,offset:0},
      {transform:`translate(${m.m41+(next.x-m.m41)*.16}px,${m.m42+(next.y-m.m42)*.16}px) scale(.9,1.06)`,offset:.18},
      {transform:`translate(${m.m41+(next.x-m.m41)*.72}px,${m.m42+(next.y-m.m42)*.72}px) rotate(${turn*8}deg) scale(1.04)`,offset:.63},
      {transform:end,offset:1}
    ],{duration:420,easing:'cubic-bezier(.22,.75,.25,1)'});
    noHop.onfinish=()=>{noHop=null;};
  }
}
window.addEventListener('resize',()=>{if(scene==='question'&&state==='hit')resetNoPosition();});
$('no').addEventListener('click',()=>{if(scene!=='question'||state!=='hit')return;noCount++;$('response').textContent=CONFIG.noResponses[(noCount-1)%CONFIG.noResponses.length];hopNo();const cat=$('cat');cat.classList.remove('sad');void cat.offsetWidth;cat.classList.add('sad');later(()=>cat.classList.remove('sad'),550);const r=cat.getBoundingClientRect();for(let i=0;i<8;i++)addParticle(r.left+r.width/2,r.top+r.height*.55,rand(-70,70),rand(-100,-25),9,'#e8a0a8',1.2,40);});
$('yes').addEventListener('click',()=>{if(scene!=='question'||state!=='hit')return;state='celebrate';$('questionText').textContent='Yayyy! I love you! ♡';$('retroKicker').textContent='MY FAVORITE YES';$('response').textContent="I'm so happy I get to call you my girlfriend!";$('choices').hidden=true;resetNoPosition();$('celebrationText').hidden=false;$('cat').classList.remove('sad');$('cat').classList.add('happy');poppers();for(const ms of [1800,3800,5800])if(ms<CONFIG.celebrationDuration)later(poppers,ms);later(()=>{state='letter';transitionSequence('question','final',$('retro'),$('loveCard'));},CONFIG.celebrationDuration);});
function startLetter(){typed=0;letters=Array.from(CONFIG.letter);$('letterText').textContent='';$('signature').hidden=true;$('cursor').hidden=false;$('skipTyping').hidden=false;$('hug').hidden=true;$('letterScroll').scrollTop=0;galleryAngle=0;galleryPaused=reduced;updateGalleryPause();if(reduced)finishLetter();else typeNext();}
function typeNext(){if(scene!=='final'||typed>=letters.length){finishLetter();return;}const ch=letters[typed++];$('letterText').textContent+=ch;const sc=$('letterScroll');sc.scrollTop=sc.scrollHeight;const delay=CONFIG.typingSpeed*rand(.77,1.25)+(ch==='\n'?220:/[.!?]/.test(ch)?150:ch===','?75:0);typingTimer=later(typeNext,delay);}
function finishLetter(){if(typingTimer){clearTimeout(typingTimer);timers.delete(typingTimer);typingTimer=null;}$('letterText').textContent=CONFIG.letter;$('cursor').hidden=true;$('skipTyping').hidden=true;$('signature').hidden=false;$('hug').hidden=false;animate($('signature'),{opacity:0},{opacity:1},800);}
$('skipTyping').addEventListener('click',finishLetter);
function buildGallery(){ring.replaceChildren();CONFIG.imagePaths.forEach((path,i)=>{const btn=document.createElement('button');btn.className='photo-card';btn.setAttribute('aria-label',`View picture ${i+1}`);const img=document.createElement('img');img.alt=`Sweet memory ${i+1}`;img.onerror=()=>{img.onerror=null;img.src=`assets/images/illustration${i%8+1}.svg`;};img.src=path;btn.append(img);btn.addEventListener('click',()=>{if(now()<suppressClick)return;$('largePhoto').src=img.src;$('lightbox').showModal();});ring.append(btn);});}buildGallery();
function layoutGallery(){if($('final').hidden)return;const n=ring.children.length;if(!n)return;const width=gallery.clientWidth;const cardW=clamp(width*.28,70,110);ring.style.width=cardW+'px';ring.style.height=cardW*1.4+'px';radius=Math.max(55,Math.min((cardW+9)/(2*Math.tan(Math.PI/Math.max(n,3))),width*.35));[...ring.children].forEach((el,i)=>el.style.transform=`rotateY(${360*i/n}deg) translateZ(${radius}px)`);}
function updateGalleryPause(){$('pauseGallery').textContent=galleryPaused?'▶':'Ⅱ';$('pauseGallery').setAttribute('aria-label',galleryPaused?'Play gallery':'Pause gallery');}
$('pauseGallery').addEventListener('click',()=>{galleryPaused=!galleryPaused;updateGalleryPause();});
function rotateGallery(dir){galleryAngle+=dir*360/Math.max(1,ring.children.length);}
$('prevPhoto').addEventListener('click',()=>rotateGallery(1));$('nextPhoto').addEventListener('click',()=>rotateGallery(-1));gallery.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();rotateGallery(ev.key==='ArrowLeft'?1:-1);}});
gallery.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')galleryHover=true;});gallery.addEventListener('pointerleave',()=>galleryHover=false);
gallery.addEventListener('pointerdown',ev=>{drag={id:ev.pointerId,start:ev.clientX,y:ev.clientY,last:ev.clientX,moved:false};});gallery.addEventListener('pointermove',ev=>{if(!drag||drag.id!==ev.pointerId)return;if(!drag.moved&&Math.abs(ev.clientX-drag.start)>7&&Math.abs(ev.clientX-drag.start)>Math.abs(ev.clientY-drag.y)){drag.moved=true;gallery.setPointerCapture(ev.pointerId);}if(drag.moved){galleryAngle+=(ev.clientX-drag.last)*.65;drag.last=ev.clientX;}});for(const event of ['pointerup','pointercancel','lostpointercapture'])gallery.addEventListener(event,ev=>{if(drag?.id===ev.pointerId){if(drag.moved)suppressClick=now()+350;drag=null;}});
function galleryFrame(t,dt){if(scene!=='final')return;if(!galleryPaused&&!galleryHover&&!drag&&!$('lightbox').open&&!$('hugDialog').open)galleryAngle-=360*dt/Math.max(1,CONFIG.carouselRotationSeconds);ring.style.transform=`translateY(${reduced?0:Math.sin(t*.0014)*4}px) translateZ(${-radius}px) rotateY(${galleryAngle}deg)`;}
for(const dialog of document.querySelectorAll('dialog')){dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close();}});}
$('hug').addEventListener('click',()=>{$('hugDialog').showModal();burst(innerWidth/2,innerHeight*.55,70);});
function notice(msg){clearTimeout(noticeTimer);$('notice').textContent=msg;$('notice').hidden=false;noticeTimer=setTimeout(()=>$('notice').hidden=true,4300);}
function updateMusic(){const playing=!music.paused&&!music.ended;$('musicToggle').classList.toggle('playing',playing);$('musicToggle').setAttribute('aria-pressed',String(playing));$('musicToggle').setAttribute('aria-label',playing?'Pause music':'Play music');$('musicToggle').title=playing?'Pause music':'Play music';}
music.src=CONFIG.musicPath;music.volume=0;music.addEventListener('play',updateMusic);music.addEventListener('pause',updateMusic);music.addEventListener('error',updateMusic);
async function playMusic(manual=false){audioAttempted=true;audioWanted=true;cancelAnimationFrame(fadeFrame);try{await music.play();if(!audioWanted){music.pause();return;}const start=now(),v=music.volume;function fade(t){if(!audioWanted)return;const f=clamp((t-start)/1200,0,1);music.volume=clamp(v+(CONFIG.musicVolume-v)*f,0,1);if(f<1)fadeFrame=requestAnimationFrame(fade);}fadeFrame=requestAnimationFrame(fade);}catch(err){console.error("Music playback failed:", err);}updateMusic();}
function autoMusic(ev){if(ev.target.closest('#musicToggle'))return;if(!audioAttempted)playMusic();}document.addEventListener('pointerdown',autoMusic);document.addEventListener('keydown',autoMusic);$('musicToggle').addEventListener('click',()=>{if(music.paused)playMusic(true);else{audioWanted=false;cancelAnimationFrame(fadeFrame);music.pause();}});
function reset(){generation++;cancelTimers();for(const item of activeAnimations){if(item.kill)item.kill();else if(window.gsap)window.gsap.killTweensOf(item);}activeAnimations.clear();for(const el of [game,gc,$('retro'),$('loveCard'),$('yes'),$('signature')])clearAnimation(el);resetNoPosition();$('target').classList.remove('hit');$('cat').classList.remove('happy','sad');$('choices').hidden=false;$('celebrationText').hidden=true;$('retroKicker').textContent='A LITTLE QUESTION FOR YOU';$('response').textContent='My little heart has a question for you.';updateWelcome();for(const d of document.querySelectorAll('dialog'))if(d.open)d.close();state='aim';aiming=false;nextShot=0;angle=desired=0;snap=0;pointerId=null;arrows=[];particles=[];noCount=0;typed=0;galleryAngle=0;galleryPaused=reduced;galleryHover=false;drag=null;suppressClick=0;$('letterText').textContent='';$('signature').hidden=true;$('hug').hidden=true;showScene('game');$('aimKey').focus({preventScroll:true});}
$('replay').addEventListener('click',reset);
let last=now();function frame(t){const dt=clamp((t-last)/1000,0,.05);last=t;gameFrame(t,dt);effectFrame(t,dt);galleryFrame(t,dt);requestAnimationFrame(frame);}requestAnimationFrame(frame);
