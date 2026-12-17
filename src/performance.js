// World space is right handed, in millimetres. Anchor each squash to the feet.
const clayFloor=-199
const cast=[
 // x, depth, resting half-height, width, thickness, resting roll, face height, eye radius
 [-214,-91,186,103,93,-.08,.47,29],
 [307,26,114,117,97,.06,.15,29],
 [-327,54,90,96,89,-.08,.17,26],
 [-39,77,128,125,103,-.035,.31,30],
 [173,-104,218,80,78,.04,.68,24]
]
const sides=[1,-1,1,-1,-1]
const leapCurve=p=>4*sat(p)*(1-sat(p))
function poseClay(i,t,jump,hug,w,h,px,py){
 const [homeX,homeZ,rh,rx,rz,roll]=cast[i],side=sides[i]
 const raw=t-[120,340,240,440,0][i]
 const entrance=sat(raw/1050),come=glide(0,1,entrance)
 const start=[[-.51,.31,-1.08],[.53,.24,1.07],[-.35,-.59,-.37],[0,-.64,.02],[.42,-.58,.44]][i]
 const d=jump,span=[686,637,744,604,676][i],air=sat((d-184)/span)
 const up=leapCurve(air),anticipate=pulseClay(d,225)
 const land=d-184-span
 const compress=.208*pulseClay(land,202)-.051*pulseClay(land-176,250)+.011*pulseClay(land-409,184)
 const breath=sin(t*.00286+i*1.93),drift=sin(t*.00156+i*2)
 let x=mixClay(start[0]*w,homeX,come)+drift*2.6+side*up*[29,43,62,39,35][i]
 let z=mixClay(homeZ+182,homeZ,come)+up*(i===3?76:38)
 let sy=1+.014*breath-.183*anticipate+.107*sin(pi*air*2)*up-compress-.155*pulseClay(raw-976,227)+.042*pulseClay(raw-1180,260)
 let scale=1+.43*(1-come)
 let lift=up*[103,179,192,150,86][i]
 let feet=mixClay(start[1]*h-rh,clayFloor,come)+lift+leapCurve(entrance)*[40,55,184,175,138][i]
 let ang=mixClay(start[2],roll+side*.024*drift,come)+side*(.32*sin(air*2*pi)*up+.079*anticipate-.089*pulseClay(land,270))+.038*px
 let yaw=side*.092+px*.125+side*.23*sin(pi*air)
 let pitch=-py*.06-.18*sin(air*pi*2)*up
 const b=(t+1457*i+235)%(3920+i*280)
 let blink=1-Math.max(pulseClay(b,183),i%2?pulseClay(b-253,167):0,.92*pulseClay(land+68,169))
 let excite=.25+.13*breath+.68*up+.5*leapCurve(entrance)
 let gx=Math.tanh((px*w*.5-x)/258),gy=Math.tanh((py*h*.5-feet-rh*1.34)/196)
 let love=0,join=0,hold=0,gather=0,beat=0,reach=0,swish=0
 let hop=up,flex=side*(.55*sin(air*2*pi)*up+.24*sin(entrance*2*pi))+.11*drift+.22*px
 if(hug){
  const ms=hug.ms,lag=[16,105,48,146,0][i]
  const hopIn=sat((ms-194-lag)/613),hopOut=sat((ms-5700-lag)/763)
  const inc=glide(0,1,hopIn)*(1-glide(0,1,hopOut))
  const bound=leapCurve(hopIn),jumpBack=leapCurve(hopOut)
  const weight=pulseClay(ms-799-lag,245),squish=pulseClay(ms-6440-lag,219)
  const crouch=.116*pulseClay(ms-lag,256)+.097*pulseClay(ms-1793,433)+.115*pulseClay(ms-5510-lag,273)
  ;({love,join,gather,beat}=hug)
  reach=glide(250,830,ms)*(1-glide(2240,2910,ms))
  hold=glide(0,260,ms)*(1-glide(6650,6920,ms))
  hop=Math.max(up*(1-hold),bound,jumpBack)
  const breathHug=sin((ms-970)*.0057)
  const xTouch=[-126,188,-181,0,158][i]
  const zTouch=[-88,40,45,80,-105][i]
  scale=mixClay(scale,[1.04,.965,1,.808,1.007][i],inc)
  x=mixClay(x,xTouch+side*(4+breathHug*2),inc)
  z=mixClay(z,zTouch,inc)
  sy=mixClay(sy,1-.045*love+.015*breathHug,hold)
  sy-=crouch+.11*weight+.175*squish-.052*pulseClay(ms-6610-lag,157)
  sy+=.095*hop*sin(pi*2*(hopIn+hopOut))
  feet=mixClay(feet,clayFloor,hold)+bound*[46,63,76,28,25][i]+jumpBack*[105,168,184,141,72][i]
  ang=mixClay(ang,[-.108,.13,-.127,.01,.064][i]+.032*breathHug,inc)
  ang+=side*(.154*bound*sin(2*pi*hopIn)-.31*jumpBack*sin(2*pi*hopOut)-.054*weight)
  yaw=mixClay(yaw,side*.1,inc)*(1-gather)+side*.22*jumpBack
  pitch=mixClay(pitch,.046*love,inc)*(1-gather)-.106*jumpBack
  flex=mixClay(flex,side*.26*love,inc)+side*.58*sin(hopOut*2*pi)*jumpBack
  gx=mixClay(gx,side*.52,inc);gy=mixClay(gy,i===0||i===4?-.3:.4,inc)
  gx=mixClay(gx,px*.37,gather);gy=mixClay(gy,.11+py*.38,gather)
  blink=1-(1-blink)*(1-Math.max(love,gather))
  excite=mixClay(excite,.32+.4*hop+.36*gather,hold)
  swish=sin(gather*pi)*(ms<4100?1:-1)
 }
 const k=mixClay(scale,1.035*(1+beat),gather)
 const [cx,cy]=hugCenters[i]
 const baseY=feet+rh*sy*scale*cos(ang)
 let y=mixClay(baseY,cy*k-3+4*sin(t*.004),gather)+17*Math.abs(swish)
 x=mixClay(x,cx*k,gather)+swish*[-15,29,-29,0,18][i]
 z=mixClay(z,0,gather)+swish*[-18,14,17,30,-22][i]
 ang=ang*(1-gather)+swish*side*.19
 return {i,x,y,z,k,sy:mixClay(sy,1,gather),feet,ang,yaw,pitch,flex:flex*(1-gather),blink,excite,gx,gy,love,join,gather,beat,reach,hop}
}
