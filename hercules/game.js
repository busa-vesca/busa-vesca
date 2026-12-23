import {trees,limit,spawns,startPos} from './meadow.js'
import {sin,cos,atan2,hypot,abs,min,max,clamp,PI,TAU,rng} from './mesh.js'
export const diff=(a,b)=>atan2(sin(a-b),cos(a-b))
export const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
export const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
export const turn=(a,b,s)=>a+clamp(diff(b,a),-s,s)
function bound(p,r){
 let d=hypot(p.x,p.z)
 if(d>limit-r){p.x*=(limit-r)/d;p.z*=(limit-r)/d}
 for(let [x,z,s] of trees){
 let dx=p.x-x,dz=p.z-z,l=hypot(dx,dz),radius=s*.245+r
 if(l<radius){p.x=x+dx*radius/(l||1);p.z=z+dz*radius/(l||1)}
 }
}
// Find a tangent steering direction when the current line to the target crosses a tree.
function steerClear(p,a,length,pad){
 let x=sin(a),z=-cos(a),best=min(length,5),offset=0
 for(let [u,v,s] of trees){
 let dx=u-p.x,dz=v-p.z,along=x*dx+z*dz,cross=x*dz-z*dx,rad=.25*s+pad
 if(along<=0||along>best||abs(cross)>rad)continue
 best=along
 offset=atan2(cross,along)-(cross<0?-1:1)*Math.asin(min(1,rad/hypot(dx,dz)))
 }
 return a+offset
}
export function newRound(seed=63){
 return {dog:{...startPos,phase:0,speed:0,y:0,vy:0},hares:spawns.map(([x,z,yaw],id)=>({x,z,yaw,id,phase:0,run:0,cool:0,offset:0,scared:0,age:0,gone:false})),time:0,started:false,wins:0,focus:null,events:[],rng:rng(seed),finished:false,align:false}
}
export function jump(g){
 let p=g.dog
 if(p.y||p.vy||g.finished)return
 g.started=true;p.vy=5.06;g.events.push({type:'jump',x:p.x,z:p.z})
}
export function chase(g,a){
 if(!a||a.gone||g.finished)return
 g.focus=a;g.started=true;g.align=false
}
export function nearest(g){
 let h=null,d=Infinity
 for(let a of g.hares){if(!a.gone&&dist(a,g.dog)<d){h=a;d=dist(a,g.dog)}}
 return h
}
function escape(g,h,dt){
 let p=g.dog,d=dist(h,p),r=hypot(h.x,h.z)
 if(d<5.99&&(abs(p.speed)>.55||g.focus===h))h.scared=1.02
 else h.scared=max(0,h.scared-dt)
 h.run=clamp(h.run+dt*(h.scared>0?3.5:-2.8))
 if(!h.run){h.age=0;return}
 h.age+=dt
 h.cool-=dt
 if(h.cool<0){h.cool=.46+g.rng()*.7;h.offset=(.39+g.rng()*.69)*(g.rng()>.5?1:-1)}
 let dir=angle(p,h)+h.offset
 if(r>19.5){
 let inward=atan2(-h.x,h.z)
 let delta=diff(dir,inward),edge=clamp((r-19.5)/3.25)
 dir=inward+clamp(delta,-PI+2.09*edge,PI-2.09*edge)
 }
 h.yaw=turn(h.yaw,steerClear(h,dir,2.8,.31),dt*5.16)
 let speed=h.run*(4.23+.21*h.id+min(.46,g.wins*.146)+.31*sin(h.phase))*max(.62,1-max(0,h.age-3)*.077)
 h.x+=speed*dt*sin(h.yaw);h.z-=speed*dt*cos(h.yaw)
 h.phase+=speed*dt*4.08
 bound(h,.19)
}
export function step(g,dt,input) {
 if(g.finished)return
 let {dog:p,focus:a}=g,{power=0,steer=0,joy=null,yaw=0}=input
 if(joy||power||steer){
 if(!g.started&&power&&!steer)g.align=true
 g.started=true;g.focus=a=null
 }
 if(!g.started)return
 g.time+=dt
 for(let b of g.hares)if(!b.gone)escape(g,b,dt)
 let speed=0
 if(a){
 let d=dist(p,a),lead=min(.27,.06*d)*a.run,point={x:a.x+lead*4.5*sin(a.yaw),z:a.z-lead*4.5*cos(a.yaw)}
 let dir=steerClear(p,angle(p,point),d,.501)
 p.yaw=turn(p.yaw,dir,dt*5.15)
 speed=max(0,cos(dir-p.yaw))*7.1
 }else if(joy){
 g.align=false
 let heading=yaw+joy.angle
 p.yaw=turn(p.yaw,heading,dt*5.9)
 speed=joy.force*max(0,cos(heading-p.yaw))*9.3
 }else{
 if(steer)g.align=false
 if(g.align){p.yaw=turn(p.yaw,yaw,dt*6.21);if(abs(diff(yaw,p.yaw))<.05)g.align=false}
 p.yaw+=dt*steer*(3.11-.083*abs(p.speed))
 speed=(power<0?3.2:9.3)*power
 // Slight assistance when a hare is already straight ahead of the dog.
 if(power>0&&!steer&&!g.align){
 let b=nearest(g)
 if(b&&dist(p,b)<6&&abs(diff(angle(p,b),p.yaw))<.32)p.yaw=turn(p.yaw,angle(p,b),dt*1.24)
 }
 }
 let accel=dt*(speed*p.speed<0||abs(speed)<abs(p.speed)?22:13.75)
 p.speed+=clamp(speed-p.speed,-accel,accel)
 let x=p.x,z=p.z
 p.x+=p.speed*dt*sin(p.yaw);p.z-=p.speed*dt*cos(p.yaw)
 bound(p,.19)
 let ds=hypot(p.x-x,p.z-z)
 if(ds<dt*abs(p.speed)*.06)p.speed=0
 let old=p.phase;p.phase+=ds*2.26*Math.sign(p.speed)
 if(p.y>0||p.vy>0){
 p.vy-=14.8*dt;p.y+=dt*p.vy
 if(p.y<=0){p.y=p.vy=0;g.events.push({type:'land',x:p.x,z:p.z})}
 }else if(Math.floor(old/PI)!==Math.floor(p.phase/PI)&&abs(p.speed)>1.6)g.events.push({type:'foot',x:p.x-.38*sin(p.yaw),z:p.z+.38*cos(p.yaw)})
 for(let h of g.hares){
 if(h.gone)continue
 let reach=.48,dx=h.x-p.x-reach*sin(p.yaw),dz=h.z-p.z+reach*cos(p.yaw)
 if(hypot(dx,dz)<.816+(p.y>.05?.41:0)||dist(h,p)<.705){
 h.gone=true;g.wins++
 if(g.focus===h){g.focus=null;p.speed*=.48}
 g.events.push({type:'tag',x:h.x,z:h.z,id:h.id})
 if(g.wins===g.hares.length){g.finished=true;p.speed=0;break}
 }
 }
}
