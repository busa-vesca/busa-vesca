import {languages,chooseLanguage} from './languages.js?v=4';
const languageKey='vesca-lunar-base-language';
let savedLanguage;
try{savedLanguage=localStorage.getItem(languageKey)}catch{}
let lang=chooseLanguage(new URL(location.href).searchParams.get('lang'),savedLanguage);
let tr=languages[lang];
import {ports} from './ports.js?v=4';
import {start,route,pilot,drive,diff,clamp,dist} from './drive.js?v=4';
const $=s=>document.querySelector(s),icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const {sin,cos,abs,max,min,round,floor,hypot,atan2,PI}=Math;
const canvas=$('#surface'),ctx=canvas.getContext('2d'),fx=$('#fx'),g=fx.getContext('2d'),modal=$('dialog');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let E,world,mem,frame,scale,W,H,f,hor,camX,camY,camZ,yaw=0,quality=0,dirty=true,lights=[],smoke=[],regions=[],touch=false,pressed=new Set();
let car=start(),dest=null,path=[],parked=null,prevMark={x:0,z:0},joy=null,last=performance.now(),run=true;
let audio,engineTone,vol,mute=true;
function tone(freq,duration=.2){
 if(mute||!audio)return;
 const a=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;
 a.frequency.value=freq;v.gain.setValueAtTime(.065,t);v.gain.exponentialRampToValueAtTime(.0001,t+duration);
 a.connect(v).connect(audio.destination);a.start(t);a.stop(t+duration)
}
function sound(){
 if(!audio){
 audio=new (window.AudioContext||window.webkitAudioContext)();
 engineTone=audio.createOscillator();engineTone.type='triangle';vol=audio.createGain();vol.gain.value=0;engineTone.connect(vol).connect(audio.destination);engineTone.start()
 }
 mute=!mute;
 if(mute)audio.suspend();else{audio.resume();tone(587)}
 const button=$('#audio');button.innerHTML=icon(mute?'muted':'sound');button.title=mute?tr.soundOn:tr.soundOff;button.setAttribute('aria-label',button.title);button.classList.toggle('active',!mute)
}
$('#audio').onclick=sound;
function resize(){
 W=innerWidth;H=innerHeight;touch=W/H<.87;
 const dpr=min(devicePixelRatio,2,Math.sqrt(3000000/(W*H)));
 fx.width=round(W*dpr);fx.height=round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);
 dirty=true;quality=0;
}
function project(x,y,z){
 const dx=x-camX,dz=z-camZ,d=sin(yaw)*dx-cos(yaw)*dz;
 return [W*.5+f*(dx*cos(yaw)+dz*sin(yaw))/d,hor-f*(y-camY)/d,d];
}
function reset(){
 clearInput();car=start();dest=null;path=[];parked=null;yaw=0;prevMark={x:0,z:0};smoke=[];dirty=true;$('#status').hidden=true;
 if(!E)return;
 E.clearTracks();for(let q=1;q<54;q++){let t=q*.195;E.track(-sin(car.yaw)*t,cos(car.yaw)*t,car.yaw)}
 tone(392)
}
function render(high){
 const limit=high?3100000:475000,ratio=min(high?2.3:1.2,Math.sqrt(limit/(W*H)));
 let w=floor(W*ratio),h=floor(H*ratio);
 if(w!==canvas.width||h!==canvas.height||!frame){
 canvas.width=w;canvas.height=h;scale=w/W;frame=new ImageData(new Uint8ClampedArray(E.memory.buffer,65536,w*h*4),w,h)
 }
 let portrait=clamp((1.17-W/H)/.61,0,1);
 let pull=clamp((-car.z-2.8)*.079,0,1);
 const d=13.43-3.58*portrait+pull*3.73;
 f=min(H*1.042,W*(.576-.101*portrait));
 hor=H*(.327+.067*portrait-.053*pull);
 camY=(H*(.778-.051*portrait)-hor)*d/f;
 camX=car.x-sin(yaw)*d;camZ=car.z+cos(yaw)*d;
 const wide=W/H>1.58,sh=hor+H*.048,sw=sh*(wide?6:4),px=W*(wide?.74:.69)-sw*(wide?.70833:.692)-sin(yaw)*W*.109;
 $('#sky').style.backgroundImage=wide?'url(wide.webp)':'url(sky.webp)';
 $('#sky').style.backgroundSize=sw+'px '+sh+'px';$('#sky').style.backgroundPosition=px+'px '+'0px';
 E.view(w,h,camX,camY,camZ,yaw,f*scale,hor*scale,car.x,car.z,car.y,car.yaw);
 const ca=cos(car.yaw),sa=sin(car.yaw);
 let excluded=new Set();
 for(let a of world.groups){
 let draw=(x=0,y=0,z=0,ang=0,spin=0)=>E.draw(a.start,a.count,x,y,z,ang,spin);
 if(a.name==='wheel'){
 for(let i of [-1,1])for(let j of [-1.024,0,1.024])draw(car.x+i*1.03*ca-j*sa,car.y+.453,car.z+i*1.03*sa+j*ca,car.yaw,car.wheel)
 }else if(a.name==='car')draw(car.x,car.y+.009*sin(car.wheel*4),car.z,car.yaw);
 else {
 if(a.name==='glass'&&excluded.has('greenhouse'))continue;
 let p=ports.find(p=>p.mesh===a.name);
 if(p){
 let [x,y,z]=project(p.bx,p.top,p.bz);
 if(z<d&&abs(x-W/2)<f*(p.r+1.12)/max(.01,z)&&y<H*.8){
 excluded.add(p.mesh);continue
 }}
 draw()
 }}
 lights=[];
 const light=([x,y,z,color,r,owner],blink=false)=>{
 if(excluded.has(owner))return;
 let [sx,sy,d]=project(x,y,z);
 if(d>0&&E.visible(floor(sx*scale),floor(sy*scale),d))lights.push([sx,sy,color,clamp(r*f/d,4,125),blink])};
 world.glints.forEach(a=>light(a));world.blink.forEach(a=>light(a,true));
 for(let i of [-1,1])light([car.x+i*.563*ca-1.379*sa,car.y+1.1,car.z+i*.563*sa+1.379*ca,'#ff3516',.469]);
 light([car.x-.664*ca-.89*sa,car.y+2.75,car.z-.664*sa+.89*ca,'#ff7224',.44],true);
 ctx.putImageData(frame,0,0);
 // A short halo around working lights. The depth buffer hides occluded lights.
 ctx.save();ctx.scale(scale,scale);ctx.globalCompositeOperation='lighter';
 for(let [x,y,c,r] of lights)halo(ctx,x,y,c,r,.38);
 ctx.restore();
 regions=[];let labels=[];
 for(let p of ports){
 const [x,y,z]=project(p.bx,p.top+.16,p.bz),[mid,bot]=project(p.bx,0,p.bz);
 const [px,py,pz]=project(p.x,.07,p.z);
 let width=f*p.r/z;
 let tag=p.tag;
 let show=!excluded.has(p.mesh)&&z>2&&x>0&&x<W&&y<H*.72;
 if(show){
 let half=tag.offsetWidth/2;
 let tx=clamp(x,half+9,W-half-9);
 let ln=clamp(H*(touch?.026:.037),14,42),ty=max(y-ln,tag.offsetHeight+10);
 const shortLandscape=W>H&&H<=560;
 if(W<760&&!shortLandscape){
  if(p.id==='projects')ty-=55;
  else if(p.id==='about'||p.id==='contact')ty-=26;
  else ty-=10;
 }
 if((tx<W*.24||tx>W*.78)&&ty<88&&H>500)ty=94+tag.offsetHeight;
 if(shortLandscape)ty=max(ty,(tx>W*.39&&tx<W*.61?24:53)+tag.offsetHeight);
 else if(W<680)ty=max(ty,66+tag.offsetHeight);
 if(labels.some(a=>abs(a.x-tx)<a.half+half+5&&abs(a.y-ty)<tag.offsetHeight+5))show=false;
 if(show){tag.style.left=tx+'px';tag.style.top=ty+'px';tag.style.setProperty('--line',max(9,y-ty)+'px');labels.push({x:tx,y:ty,half})}
 regions.push({p,x:mid,y:(bot+y)*.5,w:width,h:(bot-y)*.57,z});
 }
 tag.style.visibility=show?'visible':'hidden';tag.classList.toggle('selected',p===dest);
 if(pz>0)regions.push({p,x:px,y:py,w:2.27*f/pz,h:max(17,2.23*camY*f/(pz*pz)),z:pz});
 }
 regions.sort((a,b)=>a.z-b.z);
 const speed=round(abs(car.v)*3.6);
 $('#velocity').textContent=String(speed).padStart(2,'0');
 bars.forEach((b,i)=>b.classList.toggle('on',i<2+speed/35*12));
 drawMap($('#mini'),true);dirty=false;quality=high?2:1;
}
const halos=new Map();
function halo(c,x,y,col,r,a){
 let img=halos.get(col);
 if(!img){
 img=document.createElement('canvas');img.width=img.height=128;
 const v=img.getContext('2d');
 const gradient=v.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,col);gradient.addColorStop(.27,col+'88');gradient.addColorStop(1,col+'00');v.fillStyle=gradient;v.fillRect(0,0,128,128);halos.set(col,img)
 }
 c.globalAlpha=a;c.drawImage(img,x-r,y-r,2*r,2*r);c.globalAlpha=1
}
let prevFx=0;
function effects(now){
 if(!dirty&&!smoke.length&&now-prevFx<60)return;
 prevFx=now;g.clearRect(0,0,W,H);
 if(!reduced){
 g.globalCompositeOperation='lighter';
 for(let [x,y,c,r,b] of lights)if(b)halo(g,x,y,c,r,.45+.41*sin(now*.004+x));
 let a=(now%12200)/1100;
 if(a<1){let x=W*(.58-.24*a),y=H*(.012+.132*a);let grad=g.createLinearGradient(x,y,x+W*.074,y-H*.041);grad.addColorStop(0,'#e8faff');grad.addColorStop(1,'#d7baff00');g.strokeStyle=grad;g.globalAlpha=sin(PI*a);g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+W*.074,y-H*.041);g.stroke();g.globalAlpha=1}
 g.globalCompositeOperation='source-over';
 for(let q of smoke){
 const t=(now-q.t)/800;
 if(t>1)continue;
 let [x,y,d]=project(q.x+q.dx*t,(t-t*t)*1.45+.18,q.z+q.dz*t);
 if(d>0)halo(g,x,y,'#f6daf3',f*(.16+t*.69)/d,.29*(1-t))
 }
 smoke=smoke.filter(s=>now-s.t<800)
 }}
function drawMap(c,mini){
 let v=c.getContext('2d'),w=c.width,h=c.height,s=mini?w/49:h/42;
 v.clearRect(0,0,w,h);
 v.save();v.translate(w/2,h/2+s*5.3);v.scale(s,s);
 function circle(x,y,r,fill,stroke){v.beginPath();v.arc(x,y,r,0,PI*2);if(fill){v.fillStyle=fill;v.fill()}if(stroke){v.lineWidth=.16;v.strokeStyle=stroke;v.stroke()}}
 for(let i=-30;i<=30;i+=6){
 v.beginPath();v.moveTo(i,-35);v.lineTo(i,23);v.moveTo(-50,i);v.lineTo(50,i);v.strokeStyle='#c5cefa20';v.lineWidth=.114;v.stroke()}
 if(mini){circle(0,-5.3,14.7,null,'#c4d3ff50');circle(0,-5.3,22.8,null,'#dfe4ff6e')}
 for(let p of ports){
 v.strokeStyle='#ede9ff9b';v.lineWidth=.36;v.beginPath();v.setLineDash([.8,.85]);v.moveTo(0,0);v.lineTo(p.x,p.z);v.lineTo(p.bx*.95,p.bz*.9);v.stroke();v.setLineDash([]);
 let x=p.bx*.95,z=p.bz*.87;
 circle(x,z,mini?2.46:2,'#75789766','#efeaff85');circle(x,z,mini?1.32:1.28,p===parked?'#ff9451':p.id==='greenhouse'?'#7deac4':p.id==='construction'?'#ffc55e':'#fff');
 if(!mini){v.textAlign=x<0?'right':x>0?'left':'center';v.font='bold 3.05px Manrope';v.fillStyle='white';v.fillText(p.label,x+Math.sign(x)*3.1,z+(x?1:-3.1))}
 }
 v.translate(car.x,car.z);v.rotate(car.yaw);v.fillStyle='#ff8534';v.strokeStyle='#ffcd9b';v.lineWidth=.28;v.beginPath();v.moveTo(0,-3.41);v.lineTo(2.43,2.69);v.lineTo(0,1.53);v.lineTo(-2.43,2.69);v.closePath();v.fill();v.stroke();v.restore();
 if(mini){v.fillStyle='white';v.textAlign='center';v.font='bold 26px Manrope';v.fillText('N',w*.5,39)}
}
const bars=Array.from({length:14},()=>$('#segments').appendChild(document.createElement('i')));
function clearInput(){
 pressed.clear();joy=null;$('#knob').style.transform='';document.querySelectorAll('.down').forEach(el=>el.classList.remove('down'))
}
function stop(){
 dest=null;path=[];$('#status').hidden=true;dirty=true;
}
function go(p){
 modal.close();clearInput();stop();tone(523);
 if(!E||dist(car,p)<1.2||reduced){if(E&&dist(car,p)<1.5)parked=p;openPanel(p.id);return}
 path=route(car,p);
 if(!path.length){openPanel(p.id);return}
 dest=p;car.v=0;
 $('#status').textContent=tr.autopilot+' · '+p.label;$('#status').hidden=false
}
function park(p){
 parked=p;stop();clearInput();car.v=0;tone(784,.38);openPanel(p.id)
}
function jump(){
 if(car.y<=0&&car.vy===0&&!modal.open){stop();car.vy=4.16;tone(310);dirty=true}
}
function tick(now){
 let elapsed=min(dest?.36:.14,(now-last)/1000);last=now;
 if(!run||document.hidden){requestAnimationFrame(tick);return}
 if(!modal.open){
 const down=(a,b)=>+(pressed.has(a)||pressed.has(b));
 let power=down('KeyW','ArrowUp')-down('KeyS','ArrowDown'),steer=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft');
 if(joy&&joy.force>.1){let a=diff(joy.angle+yaw,car.yaw);steer=clamp(a*2.6,-1,1);power=joy.force*max(0,cos(a))}
 if(power||steer||car.v||car.y||car.vy||dest){
 dirty=true;
 while(elapsed>0){
 let dt=min(1/60,elapsed);elapsed-=dt;
 if(dest){pilot(car,path,dt);if(!path.length){park(dest);break}}
 else drive(car,dt,steer,power);
 if(car.vy||car.y){car.vy-=6.74*dt;car.y+=car.vy*dt;if(car.y<=0){car.vy=0;car.y=0;tone(140,.1)}}
 if(car.y===0&&dist(car,prevMark)>.18){
 E.track(car.x,car.z,car.yaw);prevMark={x:car.x,z:car.z};
 if(abs(car.v)>1.5&&!reduced&&smoke.length<36)for(let i of [-1,1]){
 let z=Math.sign(car.v)*1.023,c=cos(car.yaw),s=sin(car.yaw);
 smoke.push({t:now,x:car.x+c*i-s*z,z:car.z+s*i+c*z,dx:Math.random()-.5-s*z,dz:c*z+Math.random()-.5})
 }
 }
 if(parked&&dist(car,parked)>2.52)parked=null;
 if(!dest&&car.y<.05&&!parked){let p=ports.find(a=>dist(a,car)<1.49);if(p){park(p);break}}
 }
 }}
 let moving=car.v||pressed.size||joy||dest||car.vy||drag?.moved;
 if(dirty||(!moving&&quality===1))render(!moving);
 if(vol&&!mute){vol.gain.setTargetAtTime(abs(car.v)*.007,audio.currentTime,.07);engineTone.frequency.value=54+abs(car.v)*13}
 effects(now);requestAnimationFrame(tick)
}

function panelContent(id){
 const projectNames=['Busa Vesca','Dot','Tallyline Mission'];
 switch(id){
 case 'about':return ['user',tr.about,'BUSA VESCA','<p><strong>AI Systems Engineer</strong></p>'+tr.aboutText+'<button data-go="1" class="cta">'+tr.toProjects+'</button>'];
 case 'projects':return ['box',tr.launch,tr.projects,tr.items.map((body,i)=>'<div class="project"><b>'+projectNames[i]+'</b>'+body+'</div>').join('')+'<button data-go="2" class="cta">'+tr.toContact+'</button>'];
 case 'contact':return ['radio',tr.comms,tr.contact,tr.contactText+'<a class="cta" href="https://github.com/busa-vesca" target="_blank" rel="noopener noreferrer">'+icon('git')+' '+tr.git+'</a>'];
 case 'greenhouse':return ['leaf',tr.greenhouse,tr.greenTitle,'<img class="stationView" src="berries.webp?v=4" alt="'+tr.greenView+'"><p>'+tr.greenText+'</p><button data-go="1" class="cta">'+icon('box')+tr.toProjects+'</button>'];
 case 'construction':return ['crane',tr.construction,tr.buildTitle,'<img class="stationView" src="crane.webp?v=4" alt="'+tr.buildView+'"><p>'+tr.buildText+'</p><button data-map class="cta">'+icon('map')+tr.map+'</button>'];
 case 'help':return ['help',tr.manual,tr.help,tr.instructions.map(([name,body])=>'<div class="step"><b>'+name+'</b>'+body+'</div>').join('')+'<button class="cta" data-map>'+tr.map+'</button>'];
 case 'map':return ['map',tr.navigation,tr.map,'<canvas width="800" height="380" id="big"></canvas>'+ports.map((p,i)=>'<button class="stop" data-go="'+i+'">'+icon(p.icon)+p.label+'<em>'+(parked===p?tr.here:round(dist(car,p))+' '+tr.unit)+'</em></button>').join('')+'<button class="cta" data-home>'+tr.home+'</button>'];
 }
}
function updateLanguage(next,remember=false){
 lang=next;tr=languages[lang];document.documentElement.lang=lang;
 if(remember){
  try{localStorage.setItem(languageKey,lang)}catch{}
  try{let u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u)}catch{}
 }
 document.title='BUSA VESCA · '+tr.base;
 $('meta[name="description"]').content=tr.description;
 for(let [key,value] of Object.entries({'#scene':'BUSA VESCA · '+tr.base,'#surface':tr.driveLabel,'#brand':tr.home,'#audio':mute?tr.soundOn:tr.soundOff,'#info':tr.help,'#fullscreen':document.fullscreenElement?tr.exit:tr.full,'#mapSmall':tr.map,'#markers':tr.sections,'#radar':tr.map,'#joy':tr.stick,'#jumpBtn':tr.jump,'#resetBtn':tr.reset,'#close':tr.close,'.locale':tr.language})){
  let e=$(key);e.setAttribute('aria-label',key==='#brand'?'BUSA VESCA · '+value:value);if(e.tagName==='BUTTON')e.title=value
 }
 for(let [key,value] of Object.entries({'#speed span':tr.speed,'#driveLabel':tr.drive,'#jumpKey kbd':tr.space,'#jumpLabel':tr.jump,'#resetLabel':tr.reset}))$(key).textContent=value;
 if($('#load button'))$('#load button').textContent=tr.retry;else $('#load').textContent=tr.loading;
 for(let b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',String(b.dataset.lang===lang));
 let other=$('#otherLanguage'),alt=lang==='ru'?'en':'ru';
 other.textContent=alt.toUpperCase();other.lang=alt;other.title=alt==='en'?'English':'Русский';other.setAttribute('aria-label',other.title);
 for(let p of ports){p.label=tr[p.id];p.tag.innerHTML=icon(p.icon)+p.label}
 if(dest)$('#status').textContent=tr.autopilot+' · '+dest.label;
 if(modal.open)paintPanel(modal.dataset.panel);
 dirty=true
}
function paintPanel(id){
 const [symbol,sub,title,body]=panelContent(id);
 modal.dataset.panel=id;
 $('article').innerHTML='<div class="eyebrow">'+icon(symbol)+sub+'</div><h1 id="title">'+title+'</h1>'+body;
 modal.scrollTop=0;
 if(id==='map')drawMap($('#big'),false)
}
function openPanel(id){
 if(modal.open)modal.close();
 stop();clearInput();car.v=0;paintPanel(id);modal.showModal()
}
for(let b of document.querySelectorAll('[data-lang]'))b.onclick=()=>updateLanguage(b.dataset.lang,true);
$('#otherLanguage').onclick=()=>updateLanguage(lang==='en'?'ru':'en',true);
modal.onclick=e=>{
 let b=e.target.closest('button');
 if(b?.dataset.go!=null)go(ports[+b.dataset.go]);
 else if(b?.hasAttribute('data-map'))openPanel('map');
 else if(b?.hasAttribute('data-home')){modal.close();reset()}
 else if(b?.id==='close'||e.target===modal){modal.close();if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur()}
}
$('#brand').onclick=$('#resetBtn').onclick=$('#resetKey').onclick=reset;
$('#jumpBtn').onclick=$('#jumpKey').onclick=jump;
$('#radar').onclick=$('#mapSmall').onclick=()=>openPanel('map');
$('#info').onclick=()=>openPanel('help');
if(!document.fullscreenEnabled)$('#fullscreen').hidden=true;
$('#fullscreen').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#fullscreen').hidden=true}
};
document.onfullscreenchange=()=>{let b=$('#fullscreen'),on=!!document.fullscreenElement;b.title=on?tr.exit:tr.full;b.innerHTML=icon(on?'small':'expand');b.setAttribute('aria-label',b.title);resize()};
for(let p of ports){
 let tag=document.createElement('button');tag.className='tag';tag.dataset.station=p.id;tag.innerHTML=icon(p.icon)+p.label;tag.onclick=()=>go(p);p.tag=tag;$('#markers').appendChild(tag);tag.style.visibility='hidden'
}
let drag;
const point=e=>regions.find(r=>abs(e.clientX-r.x)<r.w&&abs(e.clientY-r.y)<r.h)?.p;
canvas.onpointerdown=e=>{if(!E)return;canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,theta:yaw,moved:false}}
canvas.onpointermove=e=>{
 if(!drag){
 if(e.pointerType!=='mouse')return;
 let target=point(e);canvas.style.cursor=target?'pointer':'grab';ports.forEach(p=>p.tag.classList.toggle('lit',p===target));return
 }
 if(hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;
 if(drag.moved){yaw=drag.theta+(drag.x-e.clientX)/W*3.85;dirty=true}
}
canvas.onpointerleave=()=>ports.forEach(p=>p.tag.classList.remove('lit'));
canvas.onpointerup=e=>{if(!drag?.moved){let p=point(e);if(p)go(p)}drag=null;dirty=true};
canvas.onpointercancel=()=>{drag=null;dirty=true};
let stick=$('#joy');
function stickMove(e){
 if(!joy||joy.id!==e.pointerId)return;
 let rect=stick.getBoundingClientRect(),x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
 joy.angle=atan2(x,-y);joy.force=min(hypot(x,y)/36,1);
 let amount=rect.width*.30*joy.force;
 $('#knob').style.transform='translate('+amount*sin(joy.angle)+'px,'+(-amount*cos(joy.angle))+'px)'
}
stick.onpointerdown=e=>{stop();stick.setPointerCapture(e.pointerId);joy={id:e.pointerId};stickMove(e)};
stick.onpointermove=stickMove;
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=()=>{joy=null;$('#knob').style.transform='';dirty=true};
const keys=['KeyW','KeyA','KeyS','KeyD','Space','KeyR'],arrows=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'];
let keycaps=[...document.querySelectorAll('kbd')];
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||modal.open||!E)return;
 let c=e.code;
 if(c==='KeyM'){openPanel('map');return}
 if(c==='Escape'){stop();car.v=0;return}
 if(c==='Space'&&document.activeElement?.matches('button:focus-visible'))return;
 let index=max(keys.indexOf(c),arrows.indexOf(c));
 if(index<0)return;e.preventDefault();if(e.repeat)return;
 if(c==='KeyR')reset();else if(c==='Space')jump();else{stop();pressed.add(c)}
 keycaps[index].classList.add('down')
})
window.addEventListener('keyup',e=>{let c=e.code;pressed.delete(c);keycaps[max(keys.indexOf(c),arrows.indexOf(c))]?.classList.remove('down')});
window.addEventListener('blur',()=>{clearInput();drag=null;if(!dest)car.v=0;dirty=true});
document.onvisibilitychange=()=>{if(audio&&!mute)document.hidden?audio.suspend():audio.resume();last=performance.now()};
addEventListener('resize',resize);
async function load(){
 resize();
 const asset=async url=>{let r=await fetch(url);if(!r.ok)throw Error(url);return r.arrayBuffer()};
 let ground=new Image();ground.src='regolith.webp?v=4';
 let [wasm,objects,geometry]=await Promise.all([asset('engine.wasm?v=3').then(b=>WebAssembly.instantiate(b)).catch(async()=>({instance:{exports:await import('./raster.js?v=3')}})),fetch('world.json?v=4').then(r=>r.json()),asset('world.bin?v=4'),ground.decode(),document.fonts.ready]);
 world=objects;E=wasm.instance.exports;mem=new Uint8Array(E.memory.buffer);
 let tmp=document.createElement('canvas');tmp.width=tmp.height=2048;let c=tmp.getContext('2d');c.drawImage(ground,0,0);
 mem.set(c.getImageData(0,0,2048,2048).data,33619968);tmp.width=tmp.height=1;mem.set(new Uint8Array(geometry),50397184);
 reset();render(true);effects(0);$('#load').hidden=true;requestAnimationFrame(tick);
 const target=new URL(location.href).searchParams.get('station'),port=ports.find(p=>p.id===target);
 if(port)go(port)
}
updateLanguage(lang);
load().catch(e=>{console.error(e);$('#load').hidden=true;$('#load').innerHTML='<button>'+tr.retry+'</button>';$('#load button').onclick=()=>location.reload();$('#info').onclick=()=>openPanel('map');openPanel('map')})

