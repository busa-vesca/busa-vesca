// Compact triangle stream shared by the landscape baker and live animal rigs.
// The longitudinal axis of the animal is +X. The vertical axis is +Y.
export const {sin,cos,atan2,hypot,min,max,abs,sqrt,PI,round,floor}=Math,TAU=2*PI;
export const clamp=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
export const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
export const colors={};
export function col(hex){
 if(typeof hex!=='string')return hex;
 if(!colors[hex]){let v=parseInt(hex.replace('#',''),16);colors[hex]=[v>>16,v>>8&255,v&255]}
 return colors[hex]
}
export function mix(a,b,t){a=col(a);b=col(b);return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]}
export function tint(a,k){a=col(a);return [a[0]*k,a[1]*k,a[2]*k]}
export const add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],sub=(a,b)=>add(a,b,-1);
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-b[0]*a[1]];
export function unit(v){let s=1/(sqrt(dot(v,v))||1);return [v[0]*s,v[1]*s,v[2]*s]}
export class Mesh{
 constructor(buf,offset=0){this.v=new Int16Array(buf);this.b=new Uint8ClampedArray(buf);this.n=this.start=offset;this.light=unit([-.8,1,-.4]);this.rand=rng(76)}
 put(p,c,i){
 let a=this.v,b=this.b;
 a[i>>1]=round(p[0]*256);a[(i>>1)+1]=round(p[1]*256);a[(i>>1)+2]=round(p[2]*256);
 b[i+6]=c[0];b[i+7]=c[1];b[i+8]=c[2]
 }
 tri(a,b,c,x,y=x,z=x){let i=32*this.n++;this.put(a,col(x),i);this.put(b,col(y),i+10);this.put(c,col(z),i+20)}
 quad(a,b,c,d,k,l=k){this.tri(a,b,c,k,k,l);this.tri(a,c,d,k,l,l)}
 lightColor(c,d){
 c=col(c);let l=clamp(.49+d*.57);
 return [c[0]*(.62+.51*l)+l*9,c[1]*(.65+.44*l)+l*6,c[2]*(.76+.25*l)+9-l*2]
 }
 // Tapered swept cross sections. Width in the plane of curvature, depth across.
 tube(points,color,N=8,opt={}){
 let prev,prevN,prevC,L=this.light;
 for(let j=0;j<points.length;j++){
 let p=points[j],before=points[max(0,j-1)],after=points[min(j+1,points.length-1)];
 let v=unit(sub(after,before)),w=opt.axis||[0,0,1];
 if(abs(dot(v,w))>.985)w=[1,0,0];
 let u=unit(cross(w,v)),z=cross(v,u),ring=[],norms=[],base=[],slope=clamp((before[3]-after[3])/(hypot(...sub(after,before))||1),-4,4);
 for(let i=0;i<N;i++){
 let a=TAU*(i+(opt.stagger&&j%2?.5:0))/N,ca=cos(a),sa=sin(a),rnd=1+(opt.noise||0)*(this.rand()-.5);
 let q=add(add(p,u,ca*p[3]*rnd),z,sa*(p[4]??p[3])*rnd);
 ring.push(q);norms.push(unit(add(add(tint(u,ca),z,sa),v,slope)));
 base.push(typeof color==='function'?color(q,j,i):color)
 }
 if(prev){
 for(let i=0;i<N;i++){
 let k=(i+1)%N;
 let f=(dot(L,prevN[i])+dot(L,norms[k]))*.5+(opt.grain||0)*(this.rand()-.5);
 // Fixed coat markings follow the same section of the rig through each stride.
 let ink=opt.pattern?.(j-.5,(i+.5+(opt.stagger?.25:0))*TAU/N);
 let lit=(c,n)=>opt.unlit?c:this.lightColor(ink||c,lerp(f,dot(n,L),opt.smooth??.4));
 let c1=lit(prevC[i],prevN[i]),c2=lit(prevC[k],prevN[k]),c3=lit(base[k],norms[k]),c4=lit(base[i],norms[i]);
 if(i+j&1){this.tri(prev[i],prev[k],ring[i],c1,c2,c4);this.tri(prev[k],ring[k],ring[i],c2,c3,c4)}
 else{this.tri(prev[i],prev[k],ring[k],c1,c2,c3);this.tri(prev[i],ring[k],ring[i],c1,c3,c4)}
 }}
 prev=ring;prevN=norms;prevC=base
 }}
 ball(p,r,c,n=8,h=5,o={}){
 if(typeof r==='number')r=[r,r,r];
 let a=[],ang=o.angle||0;
 for(let j=0;j<=h;j++){
 let t=PI*(j/h-.5),s=r[0]*sin(t);
 a.push([p[0]+cos(ang)*s,p[1]+sin(ang)*s,p[2],cos(t)*r[1],cos(t)*r[2]])}
 this.tube(a,c,n,o)
 }
 pole(a,b,r,c,s=r,n=6){
 let dir=unit(sub(b,a));
 this.tube([[...a,0],[...add(a,dir,.001),r],[...add(b,dir,-.001),s],[...b,0]],c,n,{axis:abs(dir[2])>.8?[1,0,0]:[0,0,1]})
 }
 box(x,y,z,w,h,d,c){
 let a=x-w/2,b=x+w/2,t=y+h/2,u=y-h/2,f=z+d/2,r=z-d/2;
 for(let k of [r,f])this.quad([a,u,k],[b,u,k],[b,t,k],[a,t,k],tint(c,.78),c);
 for(let k of [a,b])this.quad([k,u,r],[k,u,f],[k,t,f],[k,t,r],tint(c,k===a?1:.62),tint(c,k===a?1.15:.84));
 this.quad([a,t,r],[a,t,f],[b,t,f],[b,t,r],tint(c,1.15))
 }
}
