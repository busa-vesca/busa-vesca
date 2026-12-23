import {languages,chooseLanguage} from './languages.js'
import {hardware} from './gpu.js'
import {renderer,sky} from './scene.js'
import {step,chase,jump,nearest,newRound,diff,angle,dist} from './game.js'
import {paths,trees} from './meadow.js'
import {TAU,PI,abs,cos,sin,atan2,min,max,hypot,floor,round,clamp,lerp,rng} from './mesh.js'
const $=id=>document.getElementById(id),svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const canvas=$('field'),bg=$('background'),bgCtx=bg.getContext('2d'),fx=$('effects'),g=fx.getContext('2d'),modal=$('panel'),joy=$('joy')
const scene=new Image(),terrain=new Image()
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let ctx,gpuCanvas,game=newRound(),yaw=0,blend=0,sim=0,end=0,mode='',camHold=0,last=performance.now(),sampleT=-10,keys=new Set(),tap=null,stick=null
let draw,engine,frame,targets=[],particles=[],W,H,res=435000,high,clock='',best=0,previous=0,dpr=1,ready=false,dirty=true
const recordKey='hercules.best.v1'
try{best=Number(localStorage.getItem(recordKey))||0}catch{}
let ac,mute=true,buf,soundTimer=0
const format=(t,precise=false)=>[floor(t/60),floor(t)%60].map(x=>('0'+x).slice(-2)).join(':')+(precise?'.'+String(floor(t*100)%100).padStart(2,'0'):'')
const langKey='hercules.language.v1'
let savedLang,tr
try{savedLang=localStorage.getItem(langKey)}catch{}
function translate(code,save=false){
 tr=languages[code]
 document.documentElement.lang=code
 document.documentElement.dir=code==='he'?'rtl':'ltr'
 document.title=tr.title
 document.querySelector('meta[name="description"]').content=tr.description
 for(let [id,key] of Object.entries({name:'name',loadingText:'loading',runLabel:'run',spaceLabel:'space',jumpLabel:'jump',lookLabel:'look',findLabel:'find',restartLabel:'restart',resume:'resume'})){
 if($(id))$(id).textContent=tr[key]
 }
 for(let [id,key] of Object.entries({languages:'language',langSelect:'language',field:'field',score:'score',time:'time',audio:mute?'soundOn':'soundOff',mapButton:'map',miniButton:'map',helpButton:'help',pauseButton:'pause',joy:'stick',paw:'jump',dismiss:'close'})){
 let el=$(id);el.setAttribute('aria-label',tr[key])
 if(el.tagName==='BUTTON')el.title=tr[key]+(id==='miniButton'?' (M)':'')
 }
 for(let btn of document.querySelectorAll('[data-lang]'))btn.setAttribute('aria-pressed',String(btn.dataset.lang===code))
 $('langSelect').value=code;$('shortCode').textContent=code.toUpperCase()
 if(save){
 try{localStorage.setItem(langKey,code)}catch{}
 try{let u=new URL(location.href);u.searchParams.set('lang',code);history.replaceState(null,'',u)}catch{}
 }
 dirty=true
}
for(let btn of document.querySelectorAll('[data-lang]'))btn.onclick=()=>translate(btn.dataset.lang,true)
$('langSelect').onchange=e=>{translate(e.target.value,true);e.target.blur()}
translate(chooseLanguage(new URL(location.href).searchParams.get('lang'),savedLang))
function tone(a,b,d,v=.06,delay=0,type='sine'){
 if(!ac||mute)return
 let osc=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+delay
 osc.type=type;osc.frequency.setValueAtTime(a,t);osc.frequency.exponentialRampToValueAtTime(b,t+d)
 gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(v,t+.009);gain.gain.exponentialRampToValueAtTime(.00005,t+d)
 osc.connect(gain).connect(ac.destination);osc.start(t);osc.stop(t+d)
}
function rustle(v){
 if(!ac||mute)return
 let source=ac.createBufferSource(),amp=ac.createGain(),filter=ac.createBiquadFilter(),t=ac.currentTime
 source.buffer=buf;filter.frequency.value=400+Math.random()*470;filter.type='lowpass'
 source.connect(filter).connect(amp).connect(ac.destination);amp.gain.value=v;amp.gain.exponentialRampToValueAtTime(.0001,t+.128);source.start(t)
}
$('audio').onclick=async()=>{
 try{
 if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.14),ac.sampleRate);let samples=buf.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1}
 mute=!mute
 if(!mute){await ac.resume();tone(670,1040,.16);soundTimer=1.2}else await ac.suspend()
 $('audio').innerHTML=svg(mute?'mute':'sound');$('audio').title=mute?tr.soundOn:tr.soundOff;$('audio').setAttribute('aria-label',$('audio').title)
 }catch{$('audio').hidden=true}
}
function clearKeys(){
 keys.clear()
 document.querySelectorAll('.held').forEach(el=>el.classList.remove('held'))
}
function stopInput(){
 clearKeys();stick=null;tap=null;$('knob').style.transform=''
}
function reset(){
 stopInput();game=newRound((Math.random()*2**32)>>>0);end=0;blend=0;sim=0;yaw=0;camHold=0;particles=[];targets=[];last=performance.now();sampleT=-1;dirty=true
 $('score').querySelector('b').textContent='0';$('hint').textContent='';$('locate').hidden=true
 tone(560,850,.21)
}
function resize(){
 W=innerWidth;H=innerHeight;dpr=min(devicePixelRatio,2,Math.sqrt(3500000/(W*H)))
 fx.width=round(W*dpr);fx.height=round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0)
 sampleT=-5;dirty=true
}
function event(ev){
 let {type,x,z}=ev
 if(type==='tag'){
 let s=$('score')
 s.classList.remove('catch');void s.offsetWidth;s.classList.add('catch');s.querySelector('b').textContent=game.wins
 for(let i=0;i<3;i++)tone([523,659,784][i],[523,659,784][i],.28,.073,i*.064)
 particles.push({type,x,z,t:sim})
 if(!reduced)for(let i=0;i<21;i++)particles.push({type:'star',x,z,t:sim,dx:Math.random()*2-1,dz:Math.random()*2-1,dy:.35+1.5*Math.random(),r:4+Math.random()*7})
 if(game.finished){previous=best;if(!best||game.time<best){best=game.time;try{localStorage.setItem(recordKey,String(best))}catch{}}}
 }else if(type==='jump'){tone(214,630,.24,.053);rustle(.16)}
 else{
 let land=type==='land'
 tone(125,48,.082,land?.087:.034);rustle(land?.33:.12)
 if(!reduced)for(let i=0;i<(land?10:4);i++)particles.push({type:'dust',x,z,dx:Math.random()-.5,dz:Math.random()-.5,t:sim})
 }
}
function update(dt){
 sim+=dt
 let p=game.dog
 if(!mute&&(soundTimer-=dt)<0){
 let hz=1610+Math.random()*640
 tone(hz,hz*1.29,.142,.028);tone(hz*1.26,hz*.87,.131,.024,.147);tone(hz*1.15,hz*.81,.14,.019,.31);soundTimer=2.5+Math.random()*6
 }
 if(game.finished){
 end+=dt
 if(end>.83)open('won')
 return
 }
 let held=(a,b)=>+(keys.has(a)||keys.has(b))
 let input={power:held('KeyW','ArrowUp')-held('KeyS','ArrowDown'),steer:held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),joy:stick?.force>.1?stick:null,yaw}
 camHold-=dt
 let left=dt
 while(left>0){
 let u=min(left,1/90);step(game,u,input);left-=u
 if(game.started)blend=lerp(blend,1,1-Math.exp(-u*3.9))
 if(game.started&&!tap&&!game.align&&camHold<=0&&!input.joy&&(abs(p.speed)>.15||input.steer||game.focus)){
 let bias=game.focus?clamp(diff(angle(p,game.focus),p.yaw),-.63,.63)*.72:0
 yaw+=diff(p.yaw+bias,yaw)*(1-Math.exp(-u*5.2))
 }
 }
 for(let e of game.events)event(e);game.events.length=0
 let time=format(game.time)
 if(clock!==time){clock=time;$('time').querySelector('span').textContent=time}
}
function star(x,y,r,a,c){
 g.beginPath()
 for(let i=0;i<8;i++){let t=a+PI*i/4,k=i%2?.32*r:r;g.lineTo(x+cos(t)*k,y+sin(t)*k)}
 g.closePath();g.fillStyle=c;g.fill()
}
function marker(x,y,r,lit){
 g.save();g.translate(x,y);g.scale(r,r)
 g.lineWidth=2.1;g.lineJoin='round';g.strokeStyle='#fffbd3'
 g.shadowColor='#4c2e0099';g.shadowBlur=4;g.shadowOffsetY=2
 g.fillStyle=lit?'#ff7534':'#ffbb15'
 g.beginPath();g.moveTo(-11,-6);g.lineTo(0,-9);g.lineTo(11,-6);g.lineTo(0,7);g.closePath();g.fill();g.stroke()
 g.shadowColor='transparent';g.fillStyle=lit?'#ffd255':'#fff390'
 g.beginPath();g.moveTo(-9,-6);g.lineTo(0,-8);g.lineTo(9,-6);g.lineTo(0,-3);g.fill()
 g.restore()
}
function effects(view,s){
 g.clearRect(0,0,W,H);targets=[]
 let F=view.f/s,p=game.dog
 const project=(x,y,z)=>{let [a,b,d]=view.project(x,y,z);return [a/s,b/s,d]}
 let inSight=false,nearestHare=nearest(game)
 for(let h of game.hares){
 if(h.gone)continue
 let [x,y,d]=project(h.x,0,h.z),top=project(h.x,.765+h.run*.187,h.z)[1]
 if(d<1.05||x<-9||x>W+9||y<0||top>H)continue
 let size=clamp(F*.042/d,.68,1.16),my=top-18-3*sin(sim*3+h.id)
 let visible=engine.visible(floor(x*s),floor((y+top)*.5*s),d)
 if(!visible&&d>11&&game.focus!==h)continue
 if(x>16&&x<W-16&&my>70&&y<H*.89)inSight=true
 if(game.focus===h){
 g.save();g.beginPath();g.ellipse(x,y,clamp(.62*F/d,10,86),clamp(.62*F*view.cy/d/d,3,28),0,0,TAU)
 g.strokeStyle='#fff696';g.lineWidth=3;g.setLineDash([9,6]);g.lineDashOffset=-sim*16;g.stroke();g.restore()
 }
 if(d<26||h===nearestHare)marker(x,my,size,game.focus===h)
 targets.push({x,y,top:my-15,d,w:max(26,.52*F/d),h})
 }
 targets.sort((a,b)=>a.d-b.d)
 let locate=!inSight&&nearestHare&&!game.focus&&game.started
 $('locate').hidden=!locate
 let hint=game.focus?tr.inChase:!game.started?(getComputedStyle(joy).display==='none'?tr.point:tr.tap):''
 if($('hint').textContent!==hint)$('hint').textContent=hint
 if(!reduced){
 for(let j=0;j<5;j++){
 let x=.454*W+F*(diff(-.062-yaw+.043*j-.016*sim%6.28,0)),y=H*(.109+.032*sin(j*3.71)+.026*cos(.37*sim+j)),r=clamp(W*.0064,3.6,11)*(j%2?.64:.94)
 if(x<0||x>W||(engine.hardware&&(x<.3*W||x>.67*W))||!engine.visible(floor(x*s),floor(y*s),91))continue
 let b=r*(.45+.29*sin(5*sim+j*2))
 g.strokeStyle='#305561ce';g.lineWidth=clamp(r*.21,1,2.5)
 g.beginPath();g.moveTo(x-r,y-b);g.quadraticCurveTo(x-r*.3,y-b*.75,x,y);g.quadraticCurveTo(x+r*.3,y-b*.78,x+r,y-b);g.stroke()
 }
 }
 particles=particles.filter(k=>sim-k.t<(k.type==='dust'?.43:.84))
 for(let k of particles){
 let age=sim-k.t
 if(k.type==='tag'){
 let [x,y,d]=project(k.x,1.02+age,k.z)
 if(d<=.3)continue
 g.font='700 28px Unbounded';g.textAlign='center';g.globalAlpha=clamp((.83-age)*4);g.lineWidth=5;g.strokeStyle='#315448';g.strokeText('+1',x,y);g.fillStyle='#ffec6e';g.fillText('+1',x,y)
 }else if(k.type==='star'){
 let [x,y,d]=project(k.x+k.dx*age*2,.43+age*k.dy*2.86-age*age*4,k.z+age*k.dz)
 if(d<=.15)continue
 g.globalAlpha=clamp(1-age);star(x,y,k.r,age*8,k.r>7?'#fffdeb':'#ffcd20')
 }else{
 let [x,y,d]=project(k.x+k.dx*age,.07+age*.52,k.z+k.dz*age)
 if(d<.2)continue
 g.globalAlpha=clamp(.34-age*.835);g.fillStyle='#fff0b4';g.beginPath();g.arc(x,y,(.04+.26*age)*F/d,0,TAU);g.fill()
 }
 g.globalAlpha=1
 }
 if(getComputedStyle($('miniButton')).display!=='none')map($('mini'),true)
}
function map(elem,mini=false){
 let c=elem.getContext('2d'),size=elem.width,k=size/54,t=mini?-yaw:0
 c.save();c.clearRect(0,0,size,size);c.translate(size/2,size/2);c.rotate(t);c.scale(k,k)
 function disc(x,y,r,color,stroke,w=.29){
 c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 }
 disc(0,0,27.01,'#1a4241f6');disc(0,0,23.8,'#668659','#d3dea69a',.4)
 c.save();c.clip();c.strokeStyle='#e1d79d8a';c.lineWidth=1.9;c.lineJoin='round'
 for(let path of paths){c.beginPath();for(let a of path)c.lineTo(...a);c.stroke()}
 for(let [x,z,s] of trees){disc(x,z,1.59*s,'#315f46');disc(x-.32,z-.41,1.16*s,'#487958')}
 c.restore()
 let p=game.dog
 for(let h of game.hares){
 if(h.gone)continue
 if(game.focus===h){c.strokeStyle='#fffadf';c.lineWidth=.42;c.setLineDash([1,1]);c.beginPath();c.moveTo(p.x,p.z);c.lineTo(h.x,h.z);c.stroke();c.setLineDash([])}
 disc(h.x,h.z,mini?1.52:1.26,'#ffcc36','#643903',.49)
 if(!mini){c.fillStyle='#ffcc36';for(let a of [-1,1]){c.beginPath();c.ellipse(h.x+a*.54,h.z-1.49,.34,.92,a*.31,0,TAU);c.fill();c.stroke()}}
 }
 c.translate(p.x,p.z);c.rotate(p.yaw)
 let a=mini?1:.78;c.scale(a,a)
 c.fillStyle='#ffffff';c.strokeStyle='#143b3b';c.lineWidth=.56;c.lineJoin='round';c.beginPath();c.moveTo(0,-3.3);c.lineTo(2.49,2.3);c.lineTo(0,1.48);c.lineTo(-2.49,2.3);c.closePath();c.fill();c.stroke()
 c.restore()
}
function paint(){
 let p=game.dog,motion=abs(p.speed)>.1||game.focus||p.y||tap||stick||keys.size||game.finished
 let idle=!motion
 let scale=engine.hardware?min(2,Math.sqrt(2590000/(W*H))):min(idle?max(1.2,devicePixelRatio):1.16,Math.sqrt((idle?2190000:res)/(W*H)))
 let w=floor(W*scale),h=floor(H*scale)
 if(bg.width!==w||bg.height!==h||(!frame&&!engine.hardware)){bg.width=w;bg.height=h;if(engine.hardware){gpuCanvas.width=w;gpuCanvas.height=h}else{canvas.width=w;canvas.height=h};frame=null}
 let t=performance.now()
 let view=draw(w,h,p,game.hares,sim,yaw,blend,idle)
 if(!engine.hardware){if(!frame)frame=new ImageData(view.frame,w,h);ctx.putImageData(frame,0,0)}
 sky(bgCtx,scene,w,h,view)
 effects(view,w/W)
 if(!idle&&!engine.hardware){
 let cost=performance.now()-t
 if(cost>55&&res>295000)res=max(295000,res*.75)
 else if(cost<19&&res<850000)res=min(850000,res*1.22)
 res=round(res/5000)*5000
 }
 high=idle;sampleT=sim;dirty=false
}
function tick(now){
 let dt=clamp((now-last)/1000,0,.23);last=now
 if(!mode&&!document.hidden){
 update(dt)
 if(dirty||!high||sim-sampleT>(reduced?.5:.094)||tap||keys.size||stick||game.focus||game.dog.speed||game.dog.y||particles.length)paint()
 }
 requestAnimationFrame(tick)
}
function close(){
 mode='';modal.close();last=performance.now();dirty=true;stopInput()
 if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur()
 if(!mute&&ac)ac.resume().catch(()=>{})
}
function follow(h){if(!h)return;stopInput();camHold=0;chase(game,h);dirty=true;tone(567,764,.131)}
function open(type){
 if(!ready)return
 mode=type;stopInput()
 let win=type==='won',mapPanel=type==='map',help=type==='help'
 $('title').textContent=win?tr.won:mapPanel?tr.map:help?tr.help:tr.pause
 $('dismiss').hidden=win;$('again').hidden=win
 $('emblem').innerHTML=svg(win?'trophy':mapPanel?'map':help?'rabbit':'pause')
 $('resume').textContent=win?tr.again:game.started?tr.resume:tr.back
 if(win){
 $('content').innerHTML='<p>'+tr.finish+'</p><div class="record" dir="ltr">'+format(game.time,true)+'</div><p>'+(game.time<previous?tr.newBest:previous?tr.best+' <bdi dir="ltr">'+format(best,true)+'</bdi>':tr.first)+'</p>'
 ;[523,659,784,1046].forEach((v,i)=>tone(v,v,.47,.083,i*.13))
 }else if(mapPanel){
 $('content').innerHTML='<canvas id="big" width="640" height="640" aria-label="'+tr.map+'"></canvas><p>'+tr.mapTip+'</p>'
 let b=$('big');map(b)
 b.onclick=e=>{
 let r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*54-27,z=(e.clientY-r.top)/r.height*54-27,hit=game.hares.filter(h=>!h.gone).sort((a,b)=>dist(a,{x,z})-dist(b,{x,z}))[0]
 if(hit&&dist(hit,{x,z})<4.5){close();follow(hit)}
 }
 }else if(help){
 let mobile=getComputedStyle(joy).display!=='none'
 $('content').innerHTML='<p>'+tr.intro+'</p>'+[
 ['rabbit',tr.auto],
 ['mouse',mobile?tr.mobile:tr.keys],
 ['jump',mobile?tr.mobileJump:tr.shortcuts],
 ['map',tr.lost]
 ].map(([id,txt])=>'<div class="row">'+svg(id)+'<span>'+txt+'</span></div>').join('')
 }else{
 $('content').innerHTML='<p>'+tr.caught+' <bdi dir="ltr">'+game.wins+' / 5</bdi></p><div class="record" dir="ltr">'+format(game.time,true)+'</div>'+(best?'<p>'+tr.best+' <bdi dir="ltr">'+format(best,true)+'</bdi></p>':'')+'<button id="rules">'+svg('help')+tr.help+'</button><button id="showMap">'+svg('map')+tr.map+'</button>'
 $('rules').onclick=()=>open('help');$('showMap').onclick=()=>open('map')
 }
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('resume').onclick=()=>{if(mode==='won')reset();close()}
$('again').onclick=()=>{reset();close()}
$('dismiss').onclick=close
modal.oncancel=e=>{e.preventDefault();if(mode!=='won')close()}
modal.onclick=e=>{if(e.target!==modal||mode==='won')return;let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}
$('mapButton').onclick=$('miniButton').onclick=()=>open('map')
$('pauseButton').onclick=()=>open('pause')
$('helpButton').onclick=()=>open('help')
$('locate').onclick=()=>follow(nearest(game))
$('space').onclick=()=>jump(game)
$('paw').onpointerdown=e=>{e.preventDefault();if(ready)jump(game)}
$('paw').onclick=e=>{if(e.detail===0)jump(game)}
function hit(e){
 return targets.find(a=>abs(a.x-e.clientX)<a.w&&e.clientY>=a.top-8&&e.clientY<a.y+12)?.h
}
canvas.onpointerdown=e=>{
 if(!ready||tap)return
 canvas.setPointerCapture(e.pointerId);tap={id:e.pointerId,x:e.clientX,y:e.clientY,old:yaw,moved:false,h:hit(e)}
}
canvas.onpointermove=e=>{
 if(!tap){if(e.pointerType==='mouse')canvas.style.cursor=hit(e)?'pointer':'grab';return}
 if(tap.id!==e.pointerId)return
 if(hypot(tap.x-e.clientX,tap.y-e.clientY)>7)tap.moved=true
 if(tap.moved){yaw=tap.old+(tap.x-e.clientX)*3.85/W;camHold=1.16;dirty=true}
}
canvas.onpointerup=e=>{
 if(!tap||tap.id!==e.pointerId)return
 if(!tap.moved)follow(tap.h||hit(e));tap=null;dirty=true
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(tap?.id===e.pointerId)tap=null}
function moveJoy(e){
 if(!stick||stick.id!==e.pointerId)return
 let a=joy.getBoundingClientRect(),x=e.clientX-a.x-a.width*.5,y=e.clientY-a.y-a.width*.5
 stick.force=min(1,hypot(x,y)/(.296*a.width));stick.angle=atan2(x,-y)
 let d=stick.force*a.width*.29
 $('knob').style.transform='translate('+sin(stick.angle)*d+'px,'+-cos(stick.angle)*d+'px)'
}
joy.onpointerdown=e=>{if(!ready)return;joy.setPointerCapture(e.pointerId);game.focus=null;stick={id:e.pointerId};moveJoy(e)}
joy.onpointermove=moveJoy
joy.onpointerup=joy.onpointercancel=joy.onlostpointercapture=e=>{if(stick?.id===e.pointerId){stick=null;$('knob').style.transform=''}}
const codes=['KeyW','KeyA','KeyS','KeyD','Space'],arrows=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight']
const keyboard=[...document.querySelectorAll('kbd')]
addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||!ready||e.repeat||e.target===$('langSelect'))return
 let c=e.code
 if(mode){if(mode==='map'&&c==='KeyM')close();return}
 if(c==='Escape'||c==='KeyP'){e.preventDefault();open('pause');return}
 if(c==='KeyR'){reset();return}
 if(c==='KeyM'){open('map');return}
 if(c==='KeyH'){open('help');return}
 if(e.code==='Space'&&document.activeElement?.matches('button:focus-visible'))return
 let i=max(codes.indexOf(c),arrows.indexOf(c));if(i<0)return
 e.preventDefault();keys.add(c);keyboard[i]?.classList.add('held')
 if(i===4){jump(game);$('paw').classList.add('held')}
})
addEventListener('keyup',e=>{let c=e.code;keys.delete(c);keyboard[max(codes.indexOf(c),arrows.indexOf(c))]?.classList.remove('held');if(c==='Space')$('paw').classList.remove('held')})
// A visible page can lose window focus while a finger is still steering.
// Keyup may be lost on blur. Touch control ends on release or pointer cancellation.
addEventListener('blur',clearKeys)
function suspendRound(){
 stopInput()
 if(ac&&!mute)ac.suspend().catch(()=>{})
}
function restoreRound(){
 // Exclude background time. Only the player can open or dismiss the pause menu.
 last=performance.now();dirty=true
 if(!mute&&!mode&&ac)ac.resume().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)suspendRound()
 else restoreRound()
})
addEventListener('pagehide',suspendRound)
addEventListener('pageshow',()=>{if(!document.hidden)restoreRound()})
addEventListener('resize',resize)
async function load(){
 resize();scene.src='alpine.webp';terrain.src='field.webp'
 let asset=async url=>{let r=await fetch(url);if(!r.ok)throw Error(url);return r.arrayBuffer()}
 let [groups,world]=await Promise.all([fetch('groups.json').then(r=>r.json()),asset('world.bin'),scene.decode(),terrain.decode(),document.fonts.ready])
 let layer=document.createElement('canvas')
 try{engine=hardware(layer,new Uint8Array(world),terrain)}catch(e){console.warn('Using portable renderer',e.message)}
 if(engine){
 layer.setAttribute('aria-hidden','true');layer.id='accelerated';gpuCanvas=layer
 canvas.before(layer)
 canvas.style.background='transparent'
 layer.addEventListener('webglcontextlost',e=>{e.preventDefault();stopInput();location.reload()})
 draw=renderer(engine,groups,new Uint8Array(world))
 }else{
 ctx=canvas.getContext('2d')
 engine=await asset('scene.wasm').then(data=>WebAssembly.instantiate(data)).then(v=>v.instance.exports).catch(()=>import('./compat.js'))
 let temp=document.createElement('canvas');temp.width=temp.height=4096
 let a=temp.getContext('2d');a.drawImage(terrain,0,0)
 draw=renderer(engine,groups,new Uint8Array(world),a.getImageData(0,0,4096,4096).data)
 temp.width=temp.height=1
 }
 terrain.removeAttribute('src')
 ready=true;reset();paint();$('loading').hidden=true;requestAnimationFrame(tick)
}
load().catch(err=>{
 console.error(err)
 $('loading').innerHTML='<strong>'+tr.error+'</strong><button style="padding:14px" class="glass">'+tr.retry+'</button>'
 $('loading').querySelector('button').onclick=()=>location.reload()
})
