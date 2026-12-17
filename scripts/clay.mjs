// Build the clay bodies from implicit solids. X and Y run from -1 to 1, Y points down.
import {writeFileSync,mkdirSync} from "node:fs";
import {spawnSync} from "node:child_process";
const abs=Math.abs,max=Math.max,min=Math.min,sin=Math.sin,cos=Math.cos,pow=Math.pow,sqrt=Math.sqrt;
const clamp=x=>max(0,min(1,x));
let seed=532;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
let noiseMap=Float32Array.from({length:65536},()=>rand()*2-1);
const v=(x,y)=>noiseMap[(x&255)+((y&255)<<8)];
const mix=(a,b,f)=>a+(b-a)*f;
function noise(x,y){let a=Math.floor(x),b=Math.floor(y),i=x-a,j=y-b;i=i*i*(3-2*i);j=j*j*(3-2*j);return mix(mix(v(a,b),v(a+1,b),i),mix(v(a,b+1),v(a+1,b+1),i),j)}
// Rounded, kneaded shapes. Each union blends signed squared heights.
function blob(x,y,cx,cy,w,h,d,p=2,a=0){
 let dx=x-cx,dy=y-cy,u=(dx*cos(a)+dy*sin(a))/w,t=(dy*cos(a)-dx*sin(a))/h;
 return (1-pow(abs(u),p)-pow(abs(t),p))*d*d
}
const blend=(a,b,k=.32)=>max(a,b)+max(0,k-abs(a-b))**2/(4*k);
const forms=[
 {rgb:[93,190,249],height(x,y){return blend(blob(x,y-.02,.01,.42,.72,1.31,.73,2.27,-.07),blob(x,y,-.40,-.53,.38,.37,.43),.19)}},
 {rgb:[184,148,248],height(x,y){return blend(blend(blob(x,y,.01,.50,.79,1.22,.74,2.72,.05),blob(x,y,.38,-.54,.39,.38,.43),.20),blob(x,y,-.29,-.5,.415,.38,.45),.21)}},
 {rgb:[255,205,54],height(x,y){return blend(blend(blob(x,y,0,.55,.83,1.28,.84,2.38,-.05),blob(x,y,.49,-.20,.454,.55,.59,2.25,-.2),.23),blob(x,y,-.5,-.16,.39,.49,.59,2.1,.25),.16)}},
 {rgb:[255,129,124],height(x,y){return blend(blend(blob(x,y,.0,.42,.8,1.19,.84,2.31,.05),blob(x,y,-.48,.16,.445,.54,.59),.2),blob(x,y,.54,.19,.42,.50,.60),.2)}},
 {rgb:[103,211,163],height(x,y){let t=x-.13*sin(2.23*y);return blend(blob(t,y,-.01,.49,.72,1.39,.735,2.5,-.05),blob(x,y,-.38,-.49,.44,.42,.53),.23)}},
 {rgb:[254,100,99],height(x,y){const a=blob(x,y,.25,-.075,.47,.78,.46,2.45,.67),b=blob(x,y,-.25,-.075,.47,.78,.46,2.45,-.67);return blend(a,b,.108)}}
];
mkdirSync('art',{recursive:true});
function render(form,size,i){
 let pixels=Buffer.alloc(size*size*4),zmap=new Float32Array(size*size),idx=0;
 for(let r=0;r<size;r++)for(let c=0;c<size;c++){
 let x=c*2/size-1,y=r*2/size-1;
 let h=form.height(x+noise(x*3,y*3)*.009+noise(x*14,y*14)*.0018,y+noise(x*4+3,y*3+45)*.007+noise(x*21,y*21)*.001);
 zmap[idx++]=sqrt(max(h,0))+(h>0?.009*noise(x*4,y*4)+.0025*noise(x*11,y*11)+.0005*noise(x*70,y*70):0)
 }
 for(let r=0;r<size;r++) for(let c=0;c<size;c++){
 let j=r*size+c,z=zmap[j];if(!z)continue;
 let x=c*2/size-1,y=r*2/size-1;
 let nx=(zmap[j-1]-zmap[j+1])*size/4,ny=(zmap[r>0?j-size:j]-zmap[r===size-1?j:j+size])*size/4;
 let R=Math.hypot(x+.51+.12*y,y+.43);
 let grain=rand()+rand()-1,fp=sin(488*R+6*noise(3*x,3*y))*Math.exp(-((x+.36)**2+(y+.48)**2)/.12);
 nx+=.018*grain+.035*fp;ny+=.022*(rand()-.5)+.027*fp;
 let l=Math.hypot(nx,ny,1);nx/=l;ny/=l;let nz=1/l;
 let light=clamp((-.43*nx-.69*ny+.57*nz+.4)/1.4),fresnel=(1-nz)**2;
 let key=clamp(-.253*nx-.43*ny+.866*nz);
 let spec=pow(key,15)*.155+pow(key,54)*.065+pow(clamp(.73*nx-.47*ny+.492*nz),18)*.075;
 let rim=clamp(.73*nx-.48*ny-.10*nz);
 let amb=.46+.61*light+.10*fresnel+.27*rim**2;
 let fine=grain*10+fp*1.75+noise(x*250,y*250)*3.8+noise(x*100,y*100)*1.7+noise(x*25,y*25)*1.55;
 for(let k=0;k<3;k++){
 let color=form.rgb[k], warm=(k==0?1:k==1?.74:.56);
 let a=color*(amb+(1-light)*(k===0?.018:k===2?.06:0));
 a=mix(a,255,spec*(k===2?.92:1)+fresnel*.11)+pow(key,4)*5*warm+fine;
 if(k===0&&color>245)a+=14*(1-light);
 pixels[j*4+k]=max(0,min(255,Math.round(a)))
 }
 pixels[j*4+3]=Math.round(255*clamp(z*18));
 }
 const dest='art/'+i+'.webp';let proc=spawnSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',size+'x'+size,'-i','pipe:0','-vcodec','libwebp','-q:v','94',dest],{input:pixels});
 if(proc.status) throw Error(proc.stderr.toString());console.log(dest)
}
forms.forEach((f,i)=>render(f,i===5?320:840,i))
