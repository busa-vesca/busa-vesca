import {ports} from './ports.js?v=4';
const {sin,cos,hypot,atan2,abs,min,max}=Math;
export const clamp=(x,a,b)=>min(b,max(a,x));
export const diff=(a,b)=>atan2(sin(a-b),cos(a-b));
export const start=()=>({x:0,z:0,y:0,yaw:.69,v:0,vy:0,wheel:0});
export const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
export const obstacles=ports.map(p=>({x:p.bx,z:p.bz,r:p.r+1.14}));
for(let i of [-1,1])for(let [x,z,r] of [[12.95,-14.91,2.04],[15.85,-15.21,2.04],[16.2,-10.85,2.65],[17.3,6.76,2.04]])obstacles.push({x:x*i,z,r});
export function constrain(p){
 let hit=false;
 for(let k=0;k<4;k++){
  p.x=clamp(p.x,-21,21);p.z=clamp(p.z,-24,13);
  for(let o of obstacles){
   let d=dist(p,o);if(d>=o.r)continue;
   let a=atan2(p.x-o.x,p.z-o.z);p.x=o.x+sin(a)*o.r;p.z=o.z+cos(a)*o.r;hit=true;
  }
 }
 return hit;
}
function clear(a,b){
 const dx=b.x-a.x,dz=b.z-a.z;
 return obstacles.every(o=>{
 let s=clamp(((o.x-a.x)*dx+(o.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);
 return hypot(o.x-a.x-s*dx,o.z-a.z-s*dz)>=o.r-.005
 })
}
// Shortest collision-free path through a visibility graph around the base.
export function route(a,b){
 if(clear(a,b))return [b];
 let nodes=[a,b];
 for(let o of obstacles)for(let i=0;i<16;i++){
 let p={x:o.x+(o.r+.18)*cos(i*Math.PI/8),z:o.z+(o.r+.18)*sin(i*Math.PI/8)};
 if(abs(p.x)<=21&&p.z<=13&&p.z>=-24&&clear(p,p))nodes.push(p)
 }
 const d=nodes.map(()=>Infinity),prev=[],seen=[];d[0]=0;
 for(;;){
  let j=-1;for(let i=0;i<nodes.length;i++)if(!seen[i]&&d[i]<(j<0?Infinity:d[j]))j=i;
  if(j===-1)return [];
  if(j===1){let path=[];while(j){path.unshift(nodes[j]);j=prev[j]}return path}
  seen[j]=true;
  for(let i=0;i<nodes.length;i++){if(seen[i])continue;
   let s=d[j]+dist(nodes[j],nodes[i]);if(s<d[i]&&clear(nodes[j],nodes[i])){d[i]=s;prev[i]=j}
  }
 }
}
export function pilot(p,path,dt){
 let b=path[0],d=dist(p,b),angle=atan2(b.x-p.x,p.z-b.z),delta=diff(angle,p.yaw);
 p.yaw+=clamp(delta,-dt*5.1,dt*5.1);
 let speed=min(path.length===1?Math.sqrt(36*d):8.6,8.6,max(0,p.v)+dt*16);
 p.v=abs(delta)>.49?0:speed;
 let step=min(d,p.v*dt);
 p.x+=step*sin(angle);p.z-=step*cos(angle);p.wheel-=step/.457;
 if(d<=step+.016){p.x=b.x;p.z=b.z;path.shift();if(!path.length)p.v=0}
}
export function drive(p,dt,steer,power){
 let acc=(power*p.v<0?20:10.4)*dt;
 p.v+=clamp(power*9.7-p.v,-acc,acc);
 if(!power)p.v*=Math.exp(-dt*1.8);
 if(abs(p.v)<.02)p.v=0;
 p.yaw+=steer*(2.46-.054*abs(p.v))*dt;
 let a=p.x,b=p.z;p.x+=p.v*dt*sin(p.yaw);p.z-=p.v*dt*cos(p.yaw);
 constrain(p);
 let step=hypot(a-p.x,b-p.z);p.wheel-=Math.sign(p.v)*step/.457;
 if(step<abs(p.v)*dt*.12)p.v=0
}
