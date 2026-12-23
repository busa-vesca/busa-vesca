// Same projection and mesh stream as the portable rasterizer, with static
// geometry resident on the GPU. Only the moving animals change each frame.
const vs=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 color;
uniform vec4 object;
uniform vec4 rot;
uniform vec3 eye;
uniform vec2 basis;
uniform vec3 lens;
uniform vec2 origin;
uniform int pass;
out vec3 rgb;
out vec3 world;
out float depth;
void main(){
 vec3 v=pos*(object.w/256.);
 vec2 xy=mat2(rot.z,rot.w,-rot.w,rot.z)*v.xy;
 vec2 xz=mat2(rot.x,rot.y,-rot.y,rot.x)*vec2(xy.x,v.z);
 world=object.xyz+vec3(xz.x,xy.y,xz.y);
 rgb=color;
 vec3 dir=world-eye;
 depth=dot(dir.xz,vec2(basis.y,-basis.x));
 if(pass==0){
  vec2 p=world.xz+vec2(.78,.42)*world.y;
  gl_Position=vec4((p-origin)*.1-1.,0.,1.);
 }else{
  gl_Position=vec4(lens.x*dot(dir.xz,basis),lens.y*dir.y+depth*lens.z,depth-.6,depth);
 }
}`
const fs=`#version 300 es
precision highp float;
precision highp int;
in vec3 rgb;
in vec3 world;
in float depth;
uniform vec2 origin;
uniform sampler2D soil;
uniform sampler2D mask;
uniform int pass;
out vec4 outColor;
void main(){
 if(pass==0){outColor=vec4(1.);return;}
 float fog=clamp((depth-7.)*.0082,0.,.867);
 vec3 color=rgb;
 if(pass==1){
  color=texture(soil,world.xz/64.+.5).rgb;
  vec2 uv=(world.xz-origin)*.05;
  float shadow=0.;
  if(min(uv.x,uv.y)>.002&&max(uv.x,uv.y)<.998){
   vec2 a=vec2(.00072,0.);
   shadow=(texture(mask,uv).r+texture(mask,uv+a).r+texture(mask,uv-a).r+texture(mask,uv+a.yx).r+texture(mask,uv-a.yx).r)*.2;
  }
  color*=vec3(1.)-shadow*vec3(.44,.35,.15);
 }
 outColor=vec4(mix(color,vec3(.676,.875,.93),fog),1.);
}`
export function hardware(canvas,world,terrain){
 let gl=canvas.getContext('webgl2',{alpha:true,antialias:true,failIfMajorPerformanceCaveat:true,powerPreference:'high-performance'})
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)return null
 const pr=gl.createProgram()
 for(let [source,t] of [[vs,gl.VERTEX_SHADER],[fs,gl.FRAGMENT_SHADER]]){
 let sh=gl.createShader(t);gl.shaderSource(sh,source);gl.compileShader(sh)
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
 gl.attachShader(pr,sh)
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
 gl.useProgram(pr)
 const loc=id=>gl.getUniformLocation(pr,id)
 const o=loc('object'),r=loc('rot'),pass=loc('pass'),eye=loc('eye'),lens=loc('lens'),basis=loc('basis'),origin=loc('origin')
 const count=world.length/32,capacity=count+42000
 const memory={buffer:new ArrayBuffer(capacity*32)},packed=new Uint16Array(capacity*15),raw=new Uint16Array(memory.buffer)
 new Uint8Array(memory.buffer).set(world)
 let vbo=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,packed.byteLength,gl.DYNAMIC_DRAW)
 gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1)
 gl.vertexAttribPointer(0,3,gl.SHORT,false,10,0);gl.vertexAttribPointer(1,3,gl.UNSIGNED_BYTE,true,10,6)
 function upload(i,n){
 for(let k=i*16,a=i*15;k<(i+n)*16;k+=16){
 for(let j=0;j<15;j++)packed[a++]=raw[k+j]
 }
 gl.bufferSubData(gl.ARRAY_BUFFER,i*30,packed,i*15,n*15)
 }
 upload(0,count)
 let groundStart=capacity-2
 let j=groundStart*16
 for(let [a,b] of [[-118,-118],[-118,118],[118,118],[118,118],[118,-118],[-118,-118]]){
 raw[j]=a*256;raw[j+2]=b*256;j+=5;if(j%16===15)j++
 }
 upload(groundStart,2)
 gl.uniform1i(loc('soil'),0);gl.uniform1i(loc('mask'),1)
 const tex=gl.createTexture(),shadow=gl.createTexture(),fb=gl.createFramebuffer()
 gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,terrain)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadow)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,1280,1280,0,gl.RED,gl.UNSIGNED_BYTE,null)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,shadow,0)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE||gl.getError())throw Error('WebGL setup')
 let width,height,lastIndex=0,stat=false
 function begin(w,h,x,y,z,yaw,f,hor,px,pz){
 width=w;height=h;lastIndex=count;stat=false
 gl.uniform3f(eye,x,y,z);gl.uniform2f(basis,Math.cos(yaw),Math.sin(yaw))
 gl.uniform3f(lens,2*f/w,2*f/h,1-2*hor/h);gl.uniform2f(origin,px-9,pz-9)
 gl.uniform1i(pass,0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 gl.viewport(0,0,1280,1280);gl.disable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT)
 }
 function field(){
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,shadow)
 gl.viewport(0,0,width,height);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 gl.uniform1i(pass,1);draw(groundStart,2,0,0,0,0,0,1)
 gl.uniform1i(pass,2)
 }
 function draw(i,n,x,y,z,theta,roll,size){
 if(i>=lastIndex&&i!==groundStart){upload(lastIndex,i+n-lastIndex);lastIndex=i+n}
 let identity=x===0&&y===0&&z===0&&size===1&&theta===0&&roll===0
 if(!identity||!stat){
 gl.uniform4f(o,x,y,z,size)
 gl.uniform4f(r,Math.cos(theta),Math.sin(theta),Math.cos(roll),Math.sin(roll))
 }
 stat=identity
 gl.drawArrays(gl.TRIANGLES,i*3,n*3)
 }
 return {memory,begin,draw,field,visible:()=>true,hardware:true}
}
