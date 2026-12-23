import {Mesh,TAU,PI,sin,cos,min,max,abs,clamp,floor,lerp,hypot} from './mesh.js'
import {borzoi,hare} from './animals.js'

export function renderer(e,groups,world,field){
 const BASE=e.hardware?0:100728832
 let mem=new Uint8Array(e.memory.buffer);mem.set(world,BASE);if(!e.hardware)mem.set(field,33619968)
 let mesh=new Mesh(e.memory.buffer,BASE/32+world.length/32);
 function render(w,h,p,hares,t,yaw,blend,high,zoom=0){
 let s=sin(yaw),c=cos(yaw),ratio=w/h,narrow=clamp((1.24-ratio)/.65)
 let d=lerp(3.71,5.12,blend)-.24*narrow+zoom,f=min(h*1.025,w*.965),hor=h*(.381+ .001*narrow-blend*.063),side=(1-blend)*(.384-.216*narrow)
 let cy=(h*(.79-.058*narrow-.033*blend)-hor)*d/f+p.y*.34,cx=p.x-d*s+c*side,cz=p.z+d*c+s*side
 function project(x,y,z){
 let dx=x-cx,dz=z-cz,depth=dx*s-dz*c
 return [w*.5+f*(dx*c+dz*s)/depth,hor-f*(y-cy)/depth,depth]
 }
 e.begin(w,h,cx,cy,cz,yaw,f,hor,p.x,p.z)
 mesh.n=mesh.start
 let models=[]
 function model(action,a,scale,k){
 let i=mesh.n
 action(mesh,a,t)
 let args=[i-BASE/32,mesh.n-i,a.x,a.y||0,a.z,a.yaw-PI/2,0,scale]
 models.push(args);if(hypot(a.x-p.x,a.z-p.z)<13)e.draw(...args,k)
 }
 model(borzoi,p,1,89)
 for(let a of hares){
 if(a.gone)continue
 let [x,y,z]=project(a.x,0,a.z)
 if(z>.4&&x>-f*.58/z&&x<w+f*.58/z)model(hare,a,1.06,99)
 }
 e.field()
 for(let args of models)e.draw(...args,0)
 for(let i=0;i<groups.length;i++){
 let [kind,index,n,x,z,r,y]=groups[i]
 let depth=(x-cx)*s-(z-cz)*c,across=(x-cx)*c+(z-cz)*s
 if(depth < -r||abs(across)*f>w*.5*(depth+r)+r*f)continue;
 if(kind==='grass'&&(depth>(high?21:14)||depth<-.4||hor+f*(cy-.5)/(depth+r)>h))continue
 if(kind==='tree'&&depth<d+.3&&abs(across)<r*.77)continue;
 if(kind==='fence'&&depth<d&&abs(across)<2.1)continue
 if(kind==='blade'){for(let k=0;k<4;k++)e.draw(index,n,x,y,z,0,.62+t*.31+k*PI*.5,1,0)}
 else e.draw(index,n,0,0,0,0,0,1,0)
 }
 return {project,hor,f,d,cy,cx,cz,yaw,frame:e.hardware?null:new Uint8ClampedArray(e.memory.buffer,65536,w*h*4)}
 }
 return render
}
export function sky(ctx,img,w,h,{hor,f,yaw}){
 let iw=img.width,ih=img.height
 let sw=TAU*min(f*.905,w*1.03),sh=max(sw*ih/iw,hor*1.39),start=(w-sw)/2-yaw*sw/TAU
 start=(start%sw+sw)%sw;
 for(let left=start-sw;left<w;left+=sw)ctx.drawImage(img,Math.floor(left),hor-sh+3,Math.ceil(sw)+1,sh)
}
