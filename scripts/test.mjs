import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import site from '../worker/index.js'
const req=(p,opt={})=>new Request('https://giveability.test'+p,opt)
const response=await site.fetch(req('/'),{})
assert.equal(response.status,200)
const page=await response.text()
assert.equal(page,readFileSync('public/index.html','utf8'))
assert.equal((await site.fetch(req('/api/status'))).status,200)
assert.equal((await site.fetch(req('/api/plan',{method:'POST',headers:{origin:'https://giveability.test','content-type':'application/json'},body:'{}'}))).status,503)
let steps=0,calls=0,draws=0,frame
const gl=null
function elem(){return {classList:{add(){},remove(){},contains(){return false}},scrollIntoView(){},focus(){},setAttribute(){},dataset:{},style:{setProperty(){}},innerHTML:'',addEventListener(k,v){this[k]=v},open:false,showModal(){this.open=true},close(){this.open=false},getContext:()=>gl,querySelectorAll:()=>[],querySelector:()=>elem(),append(){},appendChild(child){return child},clientWidth:1250,clientHeight:720}}
let elements={},document={documentElement:{},getElementById:id=>elements[id]??=elem(),querySelectorAll:()=>[],querySelector:()=>elem(),addEventListener(){},createElement:elem}
let ctx={document,assert,console,matchMedia:()=>({matches:false}),localStorage:{getItem:()=>null,setItem(){}},location:{protocol:'file:',hash:''},innerWidth:1380,innerHeight:850,scrollY:0,window:{scrollTo(){},addEventListener(){}},devicePixelRatio:1,requestAnimationFrame:f=>frame=f,cancelAnimationFrame:()=>{frame=null},setTimeout(){},clearTimeout(){},performance:{now:()=>0},FormData:class{constructor(f){return Object.entries(f.data)}}}
let app=page.split('<script>')[1].split('</script>')[0]
const run=command=>runInNewContext(command,ctx)
run(page.split('<script data-three>')[1].split('</script>')[0])
assert.equal(ctx.THREE.REVISION,'160')
ctx.THREE.WebGLRenderer=class {
 constructor({canvas}){this.domElement=canvas}
 setViewport(){}
 dispose(){}
 render(root,camera){
  root.updateMatrixWorld(true)
  root.traverseVisible(o=>{
   if(!o.isMesh)return
   draws++
   assert(o.matrixWorld.elements.every(Number.isFinite))
   if(draws%157===0)assert(o.geometry.attributes.position.array.every(Number.isFinite))
  })
 }
}
run(app)
run(`assert(main.innerHTML.includes('I want to give'))
assert.equal((hero().match(/class="actor /g)||[]).length,5)
for(let k=0;k<6;k++)assert(storyContent(k).includes('story-copy'))
for(const i of ids){pillar(i);assert(modal.innerHTML.includes(title(i)))}
modal.close();together(3);assert(scene)`)
for(let t=32;t<=6400;t+=32){if(t===2720)run('scene.jumpAll()');frame(t);steps++}
assert(draws>6000)
run('scene.hug()')
for(let t=6432;t<=13712;t+=32){frame(t);steps++}
run('assert(scene);split();assert(!scene);together()')
for(let t=32;t<=8750&&frame;t+=32){frame(t);steps++}
run(`assert(scene);split();assert(!scene)
for(let W of [393,1400]){
 const small=W<690
 for(const i of ids){
 const H=small?1680:738
 const init=poseClay(i,10100,5000,null,1060,H,0,0)
 const check=ms=>poseClay(i,10100,5000,hugBeats(ms),1060,H,0,0)
 const {x,y,join}=check(4000)
 assert.equal(join,1)
 assert(Math.abs(x-hugCenters[i][0]*1.035)<.001)
 assert(Math.abs(y+3-4*sin(10100*.004)-hugCenters[i][1]*1.035)<.001)
 assert(check(1340).love===1)
 assert(check(6120).hop>.75)
 assert(Math.abs(check(6920).x-init.x)<.001&&Math.abs(check(6920).y-init.y)<.001)
 for(let j=0;j<120;j++){
  let a=border(i,2*pi*j/120),b=border(i,2*pi*(j+1)/120)
  assert(a[0]*b[1]-a[1]*b[0]>0)
 }
 }
}`)
console.log('Clay scene transforms and math:',steps,'frames,',draws,'draw calls simulated')
run(`const lib3D=globalThis.THREE;globalThis.THREE=null
prefers.matches=true;together();scene.hug();split()
globalThis.THREE=lib3D;together(2);scene.hug();split();prefers.matches=false
assert(!scene)`)
// Exercise the actual dashboard listeners against a small DOM fixture.
// Include changing size, hover, touch, keyboard, reduced motion and exit.
const listener=(e={})=>Object.assign(e,{
 addEventListener(k,f){this[k]=f},removeEventListener(k,f){if(this[k]===f)delete this[k]}
})
for(const size of [[621,344],[365,215],[284,209]]){
 const [width,height]=size
 const actors=Array.from({length:5},(_,i)=>listener({...elem(),dataset:{friend:String(i)},matches:()=>true,firstElementChild:elem()}))
 const canvas=elem(),pause=listener(elem()),caption=elem()
 const tray=Object.assign(elem(),{
  clientWidth:width,clientHeight:height,
  getBoundingClientRect:()=>({top:0,left:0,width,height}),
  querySelector:s=>s==='canvas'?canvas:s==='.rest-clay'?pause:caption,
  querySelectorAll:()=>actors
 })
 tray.classList.toggle=()=>{}
 const old=ctx.document.querySelector
 listener(ctx.document);listener(ctx.window);listener(run('prefers'))
 ctx.document.querySelector=()=>tray
 run('attachShelf()')
 assert.equal((run('dashboard()').match(/data-friend=/g)||[]).length,5)
 let now=0
 const tick=()=>{now+=35;frame(now)}
 tick()
 assert(canvas.width===width&&canvas.height===height)
 for(const a of actors){
  const i=+a.dataset.friend
  a.pointerenter({pointerType:'mouse'});tick()
  assert.equal(caption.textContent,run('title('+i+')'))
  ctx.document.pointermove({clientX:width*.2,clientY:height*.7})
  a.click({pointerType:'touch',detail:1});tick()
  assert(parseFloat(a.style.width)>=44&&parseFloat(a.style.height)>=44)
  a.focus();tick();a.blur();a.pointerleave({pointerType:'mouse'})
 }
 pause.click();tick();assert(pause.innerHTML.includes('svg'))
 pause.click();tick()
 run('stopShelf()')
 assert(!frame);assert(!ctx.document.pointermove);assert(!pause.click)
 ctx.document.querySelector=old
}
run(`for(const i of ids){
 const rest=shelfPose(i,4200,4000,0,0,980,590,1,0,true)
 const high=shelfPose(i,4200,504,0,0,980,590,1,1,true)
 const left=shelfPose(i,4200,4000,-1,-1,980,590,1,0,true)
 const right=shelfPose(i,4200,4000,1,1,980,590,1,0,true)
 const stop=shelfPose(i,4200,504,1,1,980,590,1,1,false)
 assert(left.gx<0&&right.gx>0&&left.gy<0&&right.gy>0)
 assert(high.feet>rest.feet+45);assert(stop.feet===rest.feet&&stop.gx===0&&stop.gy===0)
}`)
console.log('Dashboard OK · Five jumps, gaze, pause, touch, keyboard, phone and desktop hit regions, listener cleanup.')
for (const lang of [false,true]){
 run('es='+lang)
 run(`assert.equal(planFor(example()).length,5);assert.equal(suggestions({i:3,name:'a laptop',detail:'',kind:'offer'})[0].id,'n0');assert(!esc('<script>').includes('<'))
 for(const func of [home,community,dashboard,impact]){const html=func();assert(!html.includes('undefined'));assert(html.length>100)}
 assert(calendar('test','2026-12-26T12:00').includes('END:VCALENDAR'))
 act('support');act('org');act('give');act('give:4');act('request:n10');act('org');`)
}
run(`es=false;act('support');`)
const submit=async(id,data,kind)=>{let target=elem();target.data=data;target.id=id;target.isConnected=true;target.dataset.kind=kind;await elements.modal.submit({preventDefault(){},target});calls++}
await submit('supportform',{input:run('example()')})
run(`assert.equal(state.plan.steps.length,5);state.steps=[0,1,2,3,4];assert(dashboard().includes('Give back'));act('org')`)
await submit('posting',{name:'Test laptop',detail:'A computer',loc:'Queens',org:'Group',pillar:'3'},'need')
run("assert.equal(state.posts.length,1);act('give:3')")
await submit('posting',{name:'Test laptop',detail:'A computer',loc:'Queens',pillar:'3'},'offer')
run(`assert.equal(state.posts.length,2);assert(modal.innerHTML.includes('Possible matches'));act('pair:'+state.posts[0].id+':'+state.posts[1].id);assert.equal(state.matches.length,1);act('done:'+state.matches[0].id);assert(state.matches[0].done);assert(impact().includes('width:100%'));act('undo:'+state.matches[0].id);assert.equal(state.matches.length,0)`)
console.log('OK · English and Spanish pages, search, reminders, all three forms, paired and completed listings, support plan and worker fallback.')

