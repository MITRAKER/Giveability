// A separate clock for the dashboard. It never starts the full-page show.
let closeShelf
function stopShelf(){closeShelf?.();closeShelf=null}
function shelfPose(i,t,elapsed,px,py,w,h,energy,attention,motion){
 const q=poseClay(i,t,elapsed,null,w,h,px,py)
 const [, ,height]=cast[i]
 // Each friend has its own resting tilt, balance and response.
 const y0=[.47,.15,.17,.31,.68][i]
 const fixed=[-215,325,-343,-45,170][i]
 const lean=[-.094,.125,-.144,.109,.036][i]
 const a=motion?attention:0
 const flight=motion?q.hop*energy:0
 const z=motion?elapsed:6000
 const nod=pulseClay(z-100,731)*energy
 const bounce=pulseClay(z-920,301)*energy
 const squash=(q.sy-1-.014*sin(t*.00286+i*1.93))*energy
 q.sy=motion?1+.016*sin(t*.00286+i*1.93)+squash*.83+a*(i===0?.017:.024):1
 q.k=1+.038*a
 q.x=fixed+(q.x-cast[i][0])*energy*.72+[-3,-7,10,4,-3][i]*a
 q.feet=clayFloor+flight*[54,132,154,121,57][i]
 q.ang=lean+(motion?.028*sin(t*.00156+i*2):0)+nod*[.111,-.234,.341,-.307,-.178][i]*sin(z*.008)+.051*a*sides[i]
 q.y=q.feet+height*q.k*q.sy*cos(q.ang)
 const targetX=w*px/2,targetY=h*py/2
 const dx=targetX-(q.x+(i===4?-88:0)),dy=targetY-(q.y+height*y0)
 q.gx=motion?Math.tanh(dx/139):0
 q.gy=motion?Math.tanh(dy/131):0
 q.yaw=.066*sides[i]+.139*q.gx+.195*nod*sides[i]
 q.pitch=-.082*q.gy-.078*nod
 q.flex=.122*q.gx+(.08+.14*a)*(motion?sin(t*.0021+i):0)+nod*[.28,-.08,.21,.15,-.35][i]
 q.excite=.19+.72*flight+.14*a+.23*nod
 q.love=i===1?.94*pulseClay(z-116,533)*energy:i===3?.9*bounce:0
 q.hop=flight
 if(!motion)q.blink=1
 if(i===0&&motion)q.wink=pulseClay(z-296,284)*energy
 return q
}
function attachShelf(){
 const box=document.querySelector('.toy-room')
 if(!box)return
 const canvas=box.querySelector('canvas'),knob=box.querySelector('.rest-clay'),caption=box.querySelector('.shelf-caption span')
 const actors=Array.from(box.querySelectorAll('[data-friend]'))
 if(actors.length!==5)return
 const hint=caption.textContent
 const unbind=[]
 function on(o,event,f,options){o.addEventListener(event,f,options);unbind.push(()=>o.removeEventListener(event,f,options))}
 let render
 try{render=clayStudio(canvas)}catch(error){console.warn('Lightweight dashboard mode',error)}
 box.classList.toggle('real-clay',!!render)
 const at=ids.map(()=>-5000),force=ids.map(()=>1),interest=ids.map(()=>0)
 let t=2410,prev=0,frame=0,visible=true,closed=false,paused=prefers.matches
 let px=0,py=0,mouse=null,active=-1,expire=0,next=4050,counter=0,selected=-1
 let rect,W,H,w,h
 function measure(){
  rect=box.getBoundingClientRect()
  W=Math.max(1,box.clientWidth);H=Math.max(1,box.clientHeight)
  const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(1200000/(W*H)))
  const width=Math.round(W*ratio),height=Math.round(H*ratio)
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  const scale=Math.min(W/951,H/583)
  w=W/scale;h=H/scale
  for(const el of actors){
   const i=Number(el.dataset.friend)
   // Hit regions stay on their resting marks during a jump. This prevents
   // a bouncing silhouette from continually triggering pointerenter.
   const [x,y,dx,dy]=[[-200,54,176,288],[327,-76,212,247],[-344,-100,198,196],[-45,-60,238,260],[124,27,207,365]][i]
   el.style.width=dx*scale+'px';el.style.height=dy*scale+'px'
   el.style.left=(W/2+x*scale)+'px';el.style.top=(H/2-y*scale)+'px'
  }
 }
 function request(){
  if(!closed&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(tick)
 }
 function pause(){
  cancelAnimationFrame(frame);frame=0;prev=0
 }
 function cap(i){
  if(i===selected)return
  selected=i;caption.textContent=i<0?hint:title(i)
  box.classList.toggle('identified',i>=0)
 }
 function react(i,click=false){
  active=i
  clearTimeout(expire);cap(i)
  if(!paused&&(t-at[i]>(click?400:850)||force[i]<1)){
   at[i]=t;force[i]=click?1.14:1
  }
  next=t+3230
  request()
 }
 function relax(i,delay=480){
  if(i!==active)return
  clearTimeout(expire)
  expire=setTimeout(()=>{active=-1;cap(-1);request()},delay)
 }
 function tick(now){
  frame=0
  if(closed||!visible||document.hidden)return
  const busy=active>=0||at.some(start=>t-start<1340)||Math.abs((mouse?(mouse.x-rect.left)/W*2-1:0)-px)>.04
  if(!paused&&prev&&now-prev<(busy?15:32)){request();return}
  const dt=prev?Math.min(72,Math.max(0,now-prev)):0;prev=now
  if(!paused)t+=dt
  if(!paused&&active<0&&t>next&&!modal.open){
   const j=[2,1,4,0,3][counter++%5]
   at[j]=t;force[j]=.64
   if(counter%3===1){const k=(j+1)%5;at[k]=t+266;force[k]=.54}
   next=t+3340+627*sin(counter*3.5)
  }
  const ease=1-Math.exp(-dt*.013)
  const mx=mouse?(mouse.x-rect.left)/W*2-1:0
  const my=mouse?1-(mouse.y-rect.top)/H*2:-.13
  px+=(Math.max(-2,Math.min(2,mx))-px)*ease;py+=(Math.max(-2,Math.min(2,my))-py)*ease
  const items=ids.map(i=>{
   interest[i]+=((active===i?1:0)-interest[i])*ease
   return shelfPose(i,t,t-at[i],px,py,w,h,force[i],interest[i],!paused)
  })
  if(render)render.draw(items,w,h,t,Math.tanh(px),Math.tanh(py),null)
  else for(const el of actors){
   let q=items[Number(el.dataset.friend)],stand=el.firstElementChild
   stand.style.transform='translateY('+(-(q.feet-clayFloor)*H/h)+'px) rotate('+(-q.ang)+'rad) scale('+q.k/sqrt(q.sy)+','+q.k*q.sy+')'
   stand.style.setProperty('--px',q.gx*39+'%');stand.style.setProperty('--py',-q.gy*39+'%')
  }
  if(!paused)request()
 }
 for(const el of actors){
  const i=Number(el.dataset.friend)
  on(el,'pointerenter',e=>{if(e.pointerType!=='touch')react(i)})
  on(el,'pointerleave',e=>{if(e.pointerType!=='touch')relax(i)})
  on(el,'focus',()=>{if(el.matches(':focus-visible'))react(i)})
  on(el,'blur',()=>relax(i,70))
  on(el,'click',e=>{
   react(i,true)
   if(e.pointerType==='touch'||e.detail===0)relax(i,1980)
  })
 }
 function updateMotion(value){
  paused=value
  box.classList.toggle('still',value)
  knob.innerHTML=icon(value?'play':'pause',16)
  knob.title=value?tr('Play','Reproducir'):tr('Pause','Pausa')
  knob.setAttribute('aria-label',value?tr('Play character motion','Animar personajes'):tr('Pause character motion','Pausar personajes'))
  at.fill(-5000);next=t+2200
  pause();request()
 }
 on(knob,'click',()=>updateMotion(!paused))
 on(document,'pointermove',e=>{if(!paused&&visible&&!modal.open)mouse={x:e.clientX,y:e.clientY}},{passive:true})
 on(document,'pointerleave',()=>mouse=null)
 on(window,'scroll',()=>{if(visible)rect=box.getBoundingClientRect()},{passive:true})
 on(window,'resize',()=>{measure();request()})
 on(document,'visibilitychange',()=>document.hidden?pause():request())
 on(prefers,'change',e=>updateMotion(e.matches))
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(()=>{measure();request()}):null
 const watch=typeof IntersectionObserver==='function'?new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible){measure();request()}else pause()
 }):null
 resize?.observe(box);watch?.observe(box)
 measure();updateMotion(paused)
 closeShelf=()=>{closed=true;pause();clearTimeout(expire);watch?.disconnect();resize?.disconnect();unbind.forEach(f=>f());render?.free()}
}
