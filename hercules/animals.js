import {TAU,PI,sin,cos,hypot,abs,min,max,clamp,lerp,rng,mix,add,tint,unit} from './mesh.js'
const snow='fffffc',silk='ffffff',shade='d4dbe2',black='14161b'
const white=(p)=>mix('eef1f5',silk,clamp(.59+p[1]*.28+p[2]*.23))
export function borzoi(m,p,t){
 const random=rng(762),f=p.phase,q=clamp(abs(p.speed)/6),air=clamp(p.y*3),gait=q*(1-air),pace=sin(f),flex=cos(f),breath=sin(t*3.2)
 m.rand=rng(22);m.light=unit([-.8*sin(p.yaw)+.42*cos(p.yaw),1,-.8*cos(p.yaw)-.42*sin(p.yaw)])
 const fur={noise:.063,grain:.112,smooth:.54,stagger:true}
 const tube=(l,c,n=9,o=fur)=>m.tube(l,c,n,o),ball=(a,r,c,n=8,h=5,angle=0)=>m.ball(a,r,c,n,h,{angle,smooth:.48})
 const feather=(a,b,w,c=snow,mid=.02)=>{
 let v=add(tint(a,.48),b,.52);v[1]+=mid
 tube([[...a,.87*w,.7*w],[...v,w,w*.49],[...b,0]],c,5)
 }
 const lift=.008*breath+gait*(.046*cos(f*2)+.011),stride=.062*gait*flex,arch=.064*gait*(1-flex)
 const hip=-.376-stride,shoulder=.343+stride,rear=.736+lift+gait*.048*pace,front=.731+lift-gait*.048*pace
 const coat=(s,a)=>{
 let top=cos(a),flank=sin(a)
 if(((s-8.25)/5.65)**2+((top-.73)/1.02)**2<1+.09*sin(a*7+s*.8))return black
 if(((s-23.6)/3.65)**2+((top-.37)/.63)**2<1+.1*sin(a*8)&&flank>0)return '17181c'
 if(((s-27.3)/4.6)**2+((top-.36)/.74)**2<1&&flank<0)return black
 if(((s-17.9)/1.85)**2+((top-.92)/.46)**2<1)return '101218'
 }
 const body=[[hip-.158,rear-.045,0,0,0],[hip-.102,rear-.012,0,.119,.101],[hip,rear+.012,0,.145,.122],[-.21,.796+lift+arch*.68,0,.11,.091],[-.161,.8+lift+arch*.81,0,.103,.088],[-.075,.791+lift+arch,0,.113,.084],[.074,front+.017+arch*.5,0,.164,.122],[.211,front-.01,0,.211,.14],[shoulder,front-.014,0,.238,.15],[shoulder+.092,front+.004,0,.178,.133],[shoulder+.166,front+.035,0,.074,.077],[shoulder+.18,front+.077,0,0,0]]
 const dense=[body[0]]
 for(let j=1;j<body.length;j++)for(let i=1;i<=4;i++)dense.push(body[j].map((v,k)=>lerp(body[j-1][k],v,i/4)))
 tube(dense,white,24,{...fur,noise:.025,pattern:coat})
 // Double suspension gallop. The rear legs fold forward under the waist,
 // while the forelegs sweep back and then open up for the next landing.
 for(let side of [-1,1]){
 let z=side*.088,col=side===1?snow:'edeff5',phase=f+side*.39;
 let reach=cos(phase)*gait+.89*air,fold=sin(phase)*gait,back=-reach;
 let ax=shoulder+.013,ay=front-.046,elbow=ax-.074+reach*.216,ey=ay-.212+abs(reach)*.072+max(0,fold)*.095
 let wrist=ax+.011+side*.046+.517*reach+.038*fold,wy=lerp(.115,.105+.267*reach*reach+.24*max(0,fold),min(1,gait+air))
 let pawX=wrist+.038-.109*max(0,fold)+reach*.039,pawY=max(.039,wy-.087)
 tube([[ax-.022,ay+.169,z,0],[ax+.004,ay+.064,z,.091,.071],[ax,ay-.049,z,.076,.061],[elbow,ey+.047,z,.046],[elbow,ey,z,.041],[(elbow+wrist)/2,(ey+wy)/2,z,.025],[wrist,wy,z,.026],[pawX-.027,pawY,z,.025],[pawX+.048,pawY-.007,z,.004]],col)
 ball([pawX,pawY-.003,z],[.068,.033,.036],col,8,4,reach*.36-.07)
 for(let i=0;i<6;i++){
 let a=i/6,x=lerp(ax-.062,elbow-.023,a),y=lerp(ay,ey,a)
 feather([x,y,z],[x-.046-.041*random()-q*.055,y-.077-.025*random(),z+.02*side],.022,col,-.012)
 }
 let bx=hip+.017,by=rear,stifle=bx+.083+.207*back,sy=by-.238+.064*abs(back)+max(0,-fold)*.102;
 let ankle=bx-.139+.443*back,hy=lerp(.21,.227+.209*back*back+.157*max(0,-fold),min(1,gait+air));
 let foot=bx-.12+side*.062+.628*back,fy=max(.038,hy-.175+.059*back*back+.048*max(0,-fold))
 tube([[bx-.025,by+.116,z,0],[bx-.035,by+.05,z,.091,.064],[bx-.018,by-.034,z,.119,.079],[lerp(bx,stifle,.5),by-.116,z,.099,.069],[stifle,sy,z,.057,.047],[lerp(stifle,ankle,.56),(sy+hy)*.5,z,.046,.036],[ankle,hy,z,.033],[lerp(ankle,foot,.5),(hy+fy)*.5,z,.023],[foot,fy,z,.026],[foot+.067,fy,z,.01]],col,12,{...fur,pattern:(s,a)=>s<2.2&&cos(a)>-.42?black:null})
 ball([foot+.034,fy-.002,z],[.068,.034,.037],col,8,4,back*.38)
 for(let i=0;i<13;i++){
 let a=i/13,x=lerp(bx-.121,stifle-.054,a),y=lerp(by+.05,sy,a);
 feather([x,y,z+side*.006],[x-.045-.051*random()-q*.07,y-.109-.044*random(),z+side*.02],.041,i%3?col:'f6f8ff',-.022)
 }
 }
 // Long, feathered, sickle-shaped tail. The tip follows the gait with delay.
 let tail=[]
 for(let i=0;i<=23;i++){
 let a=i/23,wind=sin(t*3.3-a*5)*.045+q*sin(f-a*4)*.061
 let x=hip-.074-a*(.707+.145*q),y=rear+.048-.53*sin(a*1.99)+.133*a**6+.311*q*a+wind*a,z=(.14*sin(2.32*t-2.5*a)+.057)*a;
 tail.push([x,y,z,.064*(1-a**2)+.001])
 if(i>0)for(let j of [-1,1]){
 let h=(.079+random()*.073)*(1-a**3)
 feather([x,y,z+j*.021],[x-.12-.052*q,y-h,z+.038*j],.045*(1-a*.36),j===1?silk:shade,-.023)
 }}
 tube(tail,white,10)
 // Lean neck and narrow, convex, long muzzle.
 let headX=shoulder+.265+.157*q+.007*sin(t*2),headY=front+.484-.212*q+.009*breath+.031*q*pace
 let nx=headX-.098,ny=headY-.168
 tube([[shoulder-.037,front+.027,0,.164,.127],[shoulder+.05,front+.138,0,.163,.139],[nx-.035,ny-.047,0,.124,.104],[nx+.01,ny+.026,0,.112,.091],[headX-.018,headY-.035,0,.095,.086],[headX+.015,headY+.026,0,.06,.069]],white,13)
 for(let i=0;i<26;i++){
 let u=i/26,k=lerp(shoulder-.109,nx-.068,u),b=lerp(front+.138,ny+.097,u)
 let c=lerp(.064,.032,u)
 feather([k,b,.024+.048*random()],[k-.078-.071*random()-.096*q,b-.071-.063*random(),.016+.071*random()],c,i%4?snow:'f6f9ff',.016)
 }
 for(let i=0;i<25;i++){
 let u=i/25,k=lerp(shoulder+.096,nx+.091,u),b=lerp(front-.078,ny-.04,u)
 let z=(random()-.5)*.184
 feather([k,b,z],[k-.029-.045*random()-.047*q,b-.125-.062*random(),z],.049,i%3?snow:'e6edf7',-.009)
 }
 // Scarf knot, two streaming ends and a brass tag.
 for(let j of [0,1]){
 let end=[]
 for(let i=0;i<=9;i++){
 let a=i/9,x=nx-.079-a*(.386+j*.181+.11*q),y=ny+.026+a*(.07+.084*j+.059*q)+sin(a*7-5*t+.6*j)*.034*a,z=.087+a*.068
 end.push([x,y,z,(.037-j*.008)*(1-.21*a),.012])
 }
 tube(end,j?'ee3020':'b61916',6,{noise:.05})
 }
 tube([[nx-.041,ny-.079,0,.141,.126],[nx-.014,ny-.044,0,.147,.128],[nx+.006,ny-.01,0,.142,.123],[nx+.017,ny+.008,0,.122,.109]],'f32b17',14,{smooth:.24,noise:.033})
 ball([nx-.096,ny,.083],[.069,.049,.05],'cd1f14')
 ball([nx+.107,ny-.122,.075],[.032,.041,.016],'ffb021',9,5)
 ball([nx+.107,ny-.116,.091],[.015,.018,.005],'fff598',6,3)
 let H=(x,y,z)=>[headX+x,headY+y, z]
 tube([[-.119,-.019,0,0],[-.08,.005,0,.094,.081],[-.016,.019,0,.112,.091],[.058,.017,0,.101,.079],[.115,.001,0,.076,.065],[.199,-.016,0,.056,.054],[.292,-.049,0,.044,.044],[.339,-.07,0,.023,.036],[.353,-.079,0,0]].map(([x,y,z,r,w])=>[...H(x,y,z),r,w??r]),silk,20,{smooth:.55,pattern:(s,a)=>s<3.3&&abs(sin(a))>.42&&cos(a)>-.45?black:null})
 let jaw=.014+.009*(sin(t*9)+1)+q*.017
 tube([[...H(.039,-.032,0),.016],[...H(.127,-.067,0),.037,.046],[...H(.264,-.075-jaw,0),.021,.028],[...H(.302,-.088-jaw,0),0]],snow)
 tube([[...H(.086,-.04,0),.006],[...H(.122,-.063,0),.014,.055],[...H(.237,-.075-jaw*.45,0),.012+jaw*.51,.036],[...H(.298,-.09,0),.002]],'3b2629')
 ball(H(.341,-.067,0),[.038,.033,.044],'242026',10,6,-.45)
 for(let j of [-1,1]){
 let e=H(.07,.033,.077*j)
 ball(e,[.026,.018,.013],'653f23',9,5,.15);ball(add(e,[.004,.001,.007*j]),.011,'100e14',7,4)
 ball(add(e,[.009,.006,.015*j]),.0047,'fffbe5',6,4)
 ball(H(.335,-.056,.031*j),[.012,.006,.007],'655557',6,4)
 let ear=sin(t*3.2+j)*.014;
 tube([[...H(.003,.094,.055*j),0],[...H(-.061,.079,.079*j),.049,.028],[...H(-.106,.036,.105*j),.056,.031],[...H(-.144,.01+ear,.114*j),.044,.016],[...H(-.215-q*.029,-.047+ear+.088*q,.112*j),0]],([x,y])=>y<headY?'0a0b0e':'20222a',9)
 for(let i=0;i<6;i++){
 let a=i/6
 feather(H(-.071-.032*a,.072-.056*a,.119*j),H(-.157-a*.083,-.02-a*.031+ear+.093*q,.115*j),.015,i%2?'171922':'282b33')
 }
 }
 tube([[...H(.179,-.084,.034),.018],[...H(.202,-.109,.058),.025,.011],[...H(.208,-.125-jaw,.067),.021,.008],[...H(.222,-.119-jaw,.066),0]],'f47770',8)
}
export function hare(m,h,t){
 let u=h.phase,leap=sin(u)*.5+.5,s=h.run,b=.024*sin(t*3+h.x),up=s*.178*leap;
 let c=h.id%2?'9a6348':'bd7842',coat=([x,y])=>y<.129+up?'ffe2ad':c
 m.light=unit([-.8*sin(h.yaw)+.42*cos(h.yaw),1,-.8*cos(h.yaw)-.42*sin(h.yaw)])
 let x=.186+.09*s,y=.39+up+b-.076*s
 m.ball([-.025,.212+up,0],[.264+.074*s,.177,.151],coat,10,7,.08)
 for(let j of [-1,1]){
 let k=j*.094
 m.ball([-.122,.166+up,k],[.122,.147,.086],coat,8,5,-.62)
 m.pole([-.131,.138+up,k],[-.162-s*.162*leap,.044+up*.53,k],.044,c,.029)
 m.ball([-.098-.258*s*leap,.042+up*.54,k],[.113,.034,.039],'e5bc88')
 m.pole([.108,.209+up,k*.86],[.151+s*.149*leap,.052+up,k*.86],.05,c,.031)
 m.ball([.189+s*.149*leap,.036+up,k*.86],[.062,.029,.031],'ffe1b6')
 }
 m.ball([x,y,0],[.148,.128,.124],c,10,6)
 m.ball([x+.102,y-.04,0],[.083,.071,.084],'ffe7bf')
 m.ball([x+.18,y-.02,0],.022,'502b29')
 for(let j of [-1,1]){
 let a=.16+.24*j+.24*sin(t*2+h.z+j)+s*.86;
 let pt=(k,r,o=0)=>[x-.034-k*sin(a)+o,y+.075+k*cos(a),j*(.041+.19*k),r,r*.58]
 m.tube([pt(0,.029),pt(.164,.051),pt(.262,.04),pt(.307,0)],(p,i)=>i>1?'593935':c,7)
 m.tube([pt(.04,.01,.024),pt(.164,.032,.029),pt(.249,.009,.024)],'ee9a82',6)
 m.ball([x+.069,y+.026,.098*j],[.027,.032,.023],'201720')
 m.ball([x+.079,y+.039,.117*j],.009,'fffbd9',6,3)
 }
 m.ball([-.294-s*.04,.255+up,0],.077,'fff7df')
}
