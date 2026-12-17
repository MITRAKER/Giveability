let scene
const sat=v=>Math.min(1,Math.max(0,v)),pi=Math.PI,{sin,cos,sqrt}=Math
function together(selected=-1){
 const host=document.querySelector('.stage');if(!host||scene||modal.open)return
 const hero=$('hero'),motion=!prefers.matches,focus=document.activeElement;
 host.hidden=false;host.innerHTML='<div class="stage-top"><h2>'+tr('Better together.','Mejor juntos.')+'</h2><p>'+tr('Tap a friend to make them jump.','Toca un personaje para hacerlo saltar.')+'</p></div><button class="x" data-do="split" aria-label="'+tr('Close','Cerrar')+'">'+icon('close')+'</button><canvas aria-hidden="true"></canvas><div class="landers"></div><div class="stage-panel"><div class="actions">'+btn(tr('Jump together','Saltar juntos'),'jump','play','white small')+btn(tr('Group hug','Abrazo grupal'),'hug','heart','small')+'<span id="meet"></span>'+plain(tr('Pause','Pausa'),'pause','pause')+'</div></div>'
 hero.classList.add('playing');let canvas=host.querySelector('canvas'),render;
 try{render=clayStudio(canvas)}catch(error){console.warn('Using the lightweight clay scene',error)}
 const land=host.querySelector('.landers')
 const nodes=ids.map(i=>{let el=document.createElement('button');el.className='hit';el.setAttribute('aria-label',title(i));el.innerHTML=render?'':'<span class="softmodel">'+body(i)+'</span>';land.append(el);return el})
 function meet(i){$('meet').innerHTML=btn(title(i),'pillar:'+i,gifts[i],'white small')}
 if(scrollY>95)window.scrollTo({top:0,behavior:motion?'smooth':'auto'})
 let start=performance.now(),last=start,time=0,raf=0,paused=!motion,px=0,py=0,next=3950,counter=0,jumps=ids.map(()=>-3000),lastOver=-1,closed=false
 const panel=host.querySelector('.stage-panel'),caption=host.querySelector('.stage-top p')
 const backup=render?null:land.appendChild(document.createElement('div'))
 if(backup)backup.innerHTML=softHeart()
 const soft=backup?.querySelector('.soft-heart')
 let hugTime=null,smX=0,smY=0
 function startHug(){
  if(hugTime!==null)return
  hugTime=motion?Math.max(time,1540):0
  host.classList.add('in-hug')
  for(const el of nodes)el.disabled=true
  caption.textContent=tr('Five ways to give. One community.','Cinco formas de dar. Una comunidad.')
  if(!motion){tick(last);joinTimer=setTimeout(finishHug,3300)}
  else resume()
 }
 function finishHug(){
  if(closed)return
  hugTime=null;next=time+3870;clearTimeout(joinTimer)
  host.classList.remove('in-hug')
  caption.textContent=tr('Tap a friend to make them jump.','Toca un personaje para hacerlo saltar.')
  for(const el of nodes)el.disabled=false
  if(!motion)tick(last)
 }
 function jump(i,delay=0){jumps[i]=time+delay}
 function pauseToggle(el){
 paused=!paused;el.innerHTML=icon(paused?'play':'pause',18)+tr(paused?'Play':'Pause',paused?'Jugar':'Pausa');last=performance.now()
 cancelAnimationFrame(raf);if(!paused)raf=requestAnimationFrame(tick)
 }
 function resume(){if(paused&&motion)pauseToggle(host.querySelector('[data-do=pause]'))}
 function jumpAll(){if(hugTime!==null)return;resume();[2,3,4,0,1].forEach((i,j)=>jump(i,j*112));next=time+4000}
 host.onpointermove=e=>{let r=canvas.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=1-2*(e.clientY-r.top)/r.height}
 nodes.forEach((el,i)=>{
 el.onclick=()=>{if(hugTime!==null)return;resume();jump(i);meet(i);next=time+2900}
 el.onpointerenter=e=>{if(hugTime===null&&e.pointerType==='mouse'&&lastOver!==i&&time>1550&&!paused){lastOver=i;jump(i);meet(i)}}
 el.onpointerleave=()=>lastOver=-1
 })
 function tick(now){
  if(closed)return
  const dt=Math.max(0,Math.min(90,now-last))
  time+=dt;last=now
  const t=motion?time:3900
  const W=host.clientWidth,H=host.clientHeight
  const ratio=Math.min(1.8,devicePixelRatio||1,Math.sqrt(2250000/Math.max(1,W*H)))
  const width=Math.round(W*ratio),height=Math.round(H*ratio)
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  const age=hugTime===null?-1:t-hugTime
  if(age>=hugLength)finishHug()
  const hug=hugTime!==null&&age>=0?hugBeats(age):null
  const focus=hug?hug.gather:0
  const scale=Math.max(.1,Math.min(W/(968-focus*245),(H-(W<690?235:188))/(570+focus*3),1.42))
  const w=W/scale,h=H/scale
  smX+=(px-smX)*(1-Math.exp(-dt*.009));smY+=(py-smY)*(1-Math.exp(-dt*.009))
  if(hugTime===null&&t>next&&motion){
   let ix=[2,3,1,0,4][counter++%5];jump(ix);jump([1,3,0,4,2][ix],294);next=t+3970
  }
  const items=ids.map(i=>poseClay(i,t,t-jumps[i],hug,w,h,smX,smY))
  if(render)render.draw(items,w,h,t,smX,smY,hug)
  if(soft){
   soft.style.width=556*scale*1.035+'px'
   soft.style.opacity=hug?glide(.12,.87,hug.join):0
   soft.style.transform='translate(-50%,-50%) scale('+(1+(hug?hug.beat:0))+')'
  }
  for(const q of items){
   const {i,x,y,k,sy,ang,gx,gy}=q
   const el=nodes[i],rx=cast[i][3],rh=cast[i][2]
   const targetX=render?(q.hitX*.58+x*.42):x
   const targetY=render?(q.hitY*.48+y*.52):y
   el.style.width=(2.04*rx)*scale+'px';el.style.height=(1.94*rh)*scale+'px'
   el.style.left=(targetX*scale+W*.5)+'px';el.style.top=(H*.5-targetY*scale)+'px'
   if(!render){
    el.style.opacity=1-glide(.06,.74,q.join)
    el.style.transform='translate(-50%,-50%) rotate('+(-ang)+'rad) scale('+k+','+sy*k+')'
    el.style.setProperty('--px',gx*30+'%');el.style.setProperty('--py',-gy*30+'%')
   }
  }
  if(!paused)raf=requestAnimationFrame(tick)
 }
 function close(immediate=false){closed=true;clearTimeout(joinTimer);cancelAnimationFrame(raf);render?.free();host.onpointermove=null;hero.classList.remove('playing','returning');host.classList.remove('in-hug');host.hidden=true;host.innerHTML='';hero.querySelectorAll('.hero-content,.actor').forEach(el=>el.inert=false);if(!immediate&&focus?.isConnected)focus.focus({preventScroll:true});scene=null}
 hero.querySelectorAll('.hero-content,.actor').forEach(el=>el.inert=true)
 scene={jumpAll,hug:startHug,pause:pauseToggle,close};meet(selected>=0?selected:0);tick(start);if(selected>=0)jump(selected,1430);
 if(!motion)for(const el of panel.querySelectorAll('[data-do=pause],[data-do=jump]'))el.hidden=true
 host.querySelector('.x').focus({preventScroll:true})
}
function stopStage(immediate){if(scene)scene.close(immediate)}
function split(){stopStage(false)}
