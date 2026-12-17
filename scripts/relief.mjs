// Procedural height fields for tiny sculpted reliefs and a repeating clay surface.
// These are baked once. The web page needs neither FFmpeg nor an asset server.
import {spawnSync} from 'node:child_process'
import {mkdirSync} from 'node:fs'
const {sin,cos,min,max,sqrt,hypot,exp,abs,floor,PI}=Math
let seed=70433
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const table=Float32Array.from({length:65536},()=>rand()*2-1)
const mix=(a,b,f)=>a*(1-f)+b*f,clamp=x=>min(1,max(0,x)),ease=x=>x*x*(3-2*x)
function n(x,y,m=256){
 const X=floor(x),Y=floor(y),f=ease(x-X),g=ease(y-Y)
 const at=(p,q)=>table[(p&(m-1))+256*(q&(m-1))]
 return mix(mix(at(X,Y),at(X+1,Y),f),mix(at(X,Y+1),at(X+1,Y+1),f),g)
}
const rgb=s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16))
const vec=(x,y,c,d,a)=>[(x-c)*cos(a)+(y-d)*sin(a),(y-d)*cos(a)-(x-c)*sin(a)]
const blob=(x,y,c,d,w,h,a=0,p=2)=>{
 const [u,v]=vec(x,y,c,d,a)
 return 1-(abs(u/w)**p+abs(v/h)**p)
}
const egg=(x,y,c,d,w,h,a=0)=>sqrt(max(0,blob(x,y,c,d,w,h,a)))*min(w,h)
const soft=(a,b,k=.16)=>max(a,b)+max(0,k-abs(a-b))**2/(4*k)
const heart=(x,y)=>.57*sqrt(max(0,soft(blob(x,y,-.26,-.04,.477,.839,-.69,2.27),blob(x,y,.263,-.043,.46,.826,.679,2.28),.25)))
const star=(x,y)=>{
 let a=Math.atan2(x,-y),d=hypot(x,y)
 let r=.716+.144*cos(5*a-.04)+.018*sin(3*a)+.009*cos(2*a)
 return .49*sqrt(max(0,1-(d/r)**(3.1)))
}
const ring=(x,y,u,v,a)=>{
 const [p,q]=vec(x,y,u,v,a)
 const r=sqrt((p/.47)**2+(q/.324)**2)
 return .157*sqrt(max(0,1-((r-1)/.417)**2))
}
const stem=(x,y)=>.082*sqrt(max(0,1-((x-.03*sin(y*5))/.083)**2-(abs((y-.37)/.448))**5))
const parts={
 heart:[['f57476',heart]],
 star:[['ffbe31',star]],
 link:[['659fe9',(x,y)=>ring(x,y,-.246,.191,-.638)],['aa7aeb',(x,y)=>ring(x,y,.259,-.176,-.66), (x,y)=>x>-.01?-.022:.024]],
 sprout:[['419877',stem],['52c99a',(x,y)=>egg(x,y,-.37,-.036,.477,.255,.651)],['68c777',(x,y)=>egg(x,y,.323,-.317,.526,.289,-.83)]],
 bean:[['f09070',(x,y)=>egg(x,y,0,0,.441,.812,.18)]],
 flower:[['faf4e4',(x,y)=>{let z=-2;for(let j=0;j<6;j++){let a=j*PI/3;z=soft(z,blob(x,y,.459*cos(a),.459*sin(a),.41,.231,a),.15)}return .24*sqrt(max(0,z))}],['ffbb33',(x,y)=>egg(x,y,0,.016,.32,.308),()=>.20]]
}
mkdirSync('art/relief',{recursive:true})
function bake(name,N,buf){
 const dest='art/relief/'+name+'.webp'
 const r=spawnSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',N+'x'+N,'-i','pipe:0','-vcodec','libwebp','-q:v','94',dest],{input:buf})
 if(r.status!==0)throw Error(r.stderr.toString())
}
for(const [key,layers] of Object.entries(parts)){
 const N=224,buf=Buffer.alloc(N*N*4),Z=new Float32Array(N*N),C=new Uint8Array(N*N)
 for(let b=0;b<N;b++)for(let a=0;a<N;a++){
  let j=b*N+a,x=2*a/N-1,y=2*b/N-1
  x+=.012*n(x*4,y*3)+.004*n(12*x,12*y)
  y+=.009*n(y*4,x*3)+.004*n(13*y,15*x)
  layers.forEach(([,fn,bias],l)=>{
   let z=fn(x,y)
   if(z>0){z+=bias?.(x,y)||0;z+=.008*n(5*x+25,6*y)+.0015*n(17*x,21*y)
    if(z>Z[j]){Z[j]=z;C[j]=l}
   }
  })
 }
 const colors=layers.map(l=>rgb(l[0]))
 for(let b=1;b<N-1;b++)for(let a=1;a<N-1;a++){
  const j=b*N+a,h=Z[j];if(!h)continue
  let x=(Z[j-1]-Z[j+1])*N*.25,y=(Z[j-N]-Z[j+N])*N*.25,z=1
  const length=hypot(x,y,1);x/=length;y/=length;z/=length
  const light=clamp(.55-.29*x-.37*y+.244*z),spec=clamp(-.242*x-.418*y+.871*z)
  const occlusion=clamp((Z[j-N*7-5]-h-.055)*3.25)
  const grain=(rand()+rand()-1)*10+2*n(a*.3,b*.3)
  for(let k=0;k<3;k++){
   const base=colors[C[j]][k]
   const gloss=.23*spec**15+.118*spec**66+.11*(1-z)**3
   const value=base*(.62+.486*light)+[19,4,8][k]*(1-light)
   buf[4*j+k]=max(0,min(255,mix(value,255,gloss)*(1-.31*occlusion)+grain))
  }
  buf[4*j+3]=255*clamp(h*50)
 }
 bake(key,N,buf)
}
const N=448,texture=Buffer.alloc(N*N*4)
for(let j=0;j<N*N;j++){
 const u=(j%N)/N,v=floor(j/N)/N
 let g=126+(rand()+rand()-1)*68
 for(let p of [4,8,16,32,64,128,256])g+=n(u*p,v*p,p)*(p<32?11:17)
 texture.fill(max(0,min(255,g)),4*j,4*j+3);texture[4*j+3]=255
}
bake('texture',N,texture)
