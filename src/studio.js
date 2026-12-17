// All facial features and the arms are independent animated 3D meshes.
function clayStudio(canvas){
 const T=globalThis.THREE
 if(!T)return null
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
 const root=new T.Scene(),camera=new T.PerspectiveCamera(20,1,20,4700)
 const distance=2430
 const {material,lumps,pores}=clayPaint(T)
 const ball=new T.SphereGeometry(1,28,18),plane=new T.PlaneGeometry(1,1)
 const ivory=material('#fffdf6',1),ink=material('#201c31',2),shine=material('#fffdfa',3),mouth=material('#442333',2),tongue=material('#ff8580',1)
 const vec=new T.Vector3(),screen=new T.Vector3()
 function group(parent){const o=new T.Group();parent.add(o);return o}
 function mesh(parent,geo,mat){
  const o=new T.Mesh(geo,mat);parent.add(o);o.frustumCulled=false;return o
 }
 function bead(parent,mat){return mesh(parent,ball,mat)}
 function put(obj,x,y,z,rx,ry,rz,angle=0){
  obj.position.set(x,y,z);obj.scale.set(rx,ry,rz);obj.rotation.z=angle
 }
 function placeAo(j,obj,x,y,z,r){
  vec.set(x,y,z).applyMatrix4(obj.matrixWorld)
  lumps[j].set(vec.x,vec.y,vec.z,r)
 }
 // A curved, rounded arm is a single swept surface, including both caps.
 function elbow(bend,depth){
  const g=new T.SphereGeometry(1,24,32)
  const pos=g.attributes.position
  for(let n=0;n<pos.count;n++){
   const x=pos.getX(n),y=pos.getY(n),z=pos.getZ(n)
   const u=(y+1)*.5
   const rad=(1+.11*y)/Math.pow(Math.max(.011,1-y*y),.175)
   pos.setXYZ(n,u,bend*(1-y*y)+x*rad,depth*u-z*rad)
  }
  g.computeVertexNormals()
  return g
 }
 function build(i){
  const main=group(root),sculpture=clayBody(T,i)
  const bodyMesh=mesh(main,sculpture.geometry,material(pigments[i],0,i,true))
  const face=group(main),shadow=mesh(root,plane,contactShadow(T))
  const clay=material(pigments[i],0,i)
  const blush=material(i===3?'#f36571':'#ffaaa2',1)
  const grin=bead(face,mouth),lip=bead(face,tongue)
  function arc(parent,mat){
   const curve=new T.QuadraticBezierCurve3(new T.Vector3(-1,0,0),new T.Vector3(0,.99,0),new T.Vector3(1,0,0))
   return mesh(parent,new T.TubeGeometry(curve,18,.145,10,false),mat)
  }
  const smile=arc(face,mouth)
  const eyes=[-1,1].map(side=>{
   const orbit=group(face),eye=bead(orbit,ivory),iris=bead(orbit,ink)
   const dot=bead(orbit,shine),small=bead(orbit,shine)
   const cheek=bead(face,blush),closed=arc(face,ink)
   const arm=group(main),hand=mesh(arm,elbow(i===3?.79:-.59,i===3?.62:1.08),clay)
   return {side,orbit,eye,iris,dot,small,cheek,closed,arm,hand}
  })
  return {main,sculpture,bodyMesh,face,shadow,eyes,grin,lip,smile}
 }
 const models=ids.map(build)
 const bloom=mesh(root,plane,contactShadow(T))
 function pose(q,time){
  const {i,x,y,z,sy,k,ang,yaw,pitch,gx,gy,blink,join,love,reach,hop,excite,flex}=q
  const {main,sculpture,face,shadow,eyes,grin,lip,smile}=models[i]
  const [,,rh,rx,rz,,v,r0]=cast[i]
  const side=sides[i],squint=glide(.22,.93,love)
  const width=k/Math.sqrt(sy)
  main.position.set(x,y,z)
  main.scale.set(width,k*sy,width)
  main.rotation.set(pitch,yaw,ang,'ZXY')
  sculpture.sculpt(join,flex)
  const h=Math.max(0,q.feet-clayFloor)
  const spread=(1+h*.0012)*rx*k
  put(shadow,x+10,clayFloor+(i===4?1:7),z-14,spread*4.45,76+h*.26,1)
  shadow.material.uniforms.falloff.value=(1-q.gather)*.94*Math.exp(-h*.013)
  const head=claySurface(i,0,v,sqrt(1-v*v))
  const r=mixClay(r0,i===3?20:23.2,join)
  const cx=mixClay(head[0]+flex*22*(v+.72)**2,0,join)
  const cy=mixClay(head[1],8,join)
  const cz=mixClay(head[2],[104,79,79,83,104][i],join)
  face.position.set(cx+gx*4+([0,8,-8,0,11][i]*(1-join)),cy+gy*3,cz+1)
  face.rotation.set(-.055*gy,.083*gx,mixClay([.13,-.104,.082,-.105,.52][i],side*.055,join)+.045*gx+.04*flex)
  const happy=love>.47||((i===4||i===1||i===0)&&excite<.49)||join>.75&&i!==3
  const grinWidth=r*(.37+.21*excite)
  const mouthY=-r*1.43
  grin.visible=lip.visible=!happy;smile.visible=happy
  put(grin,0,mouthY,2,grinWidth,r*(.174+.285*excite),6)
  put(lip,0,mouthY-r*(.097+.128*excite),7,grinWidth*.65,r*(.056+.064*excite),1.93)
  put(smile,0,mouthY+6,8,r*.54,r*.54,15,pi)
  for(const e of eyes){
   const a=e.side,dx=a*r*1.044,dy=a*1.25+hop*2
   const wink=a===1?(q.wink||0):0
   const openness=Math.max(.035,blink*(1-squint)*(1-wink))
   e.orbit.visible=openness>.13;e.closed.visible=!e.orbit.visible
   e.orbit.position.set(dx,dy,0)
   e.orbit.scale.set(1,openness,.56+.44*openness)
   put(e.eye,0,0,0,r,.995*r,.854*r)
   const ux=gx*.358-a*.036,uy=gy*.286+.018
   const depth=r*.814*sqrt(1-ux*ux-uy*uy)
   put(e.iris,r*ux,r*uy,depth,r*.46,r*.485,r*.194)
   e.iris.rotation.set(-uy,ux,0)
   put(e.dot,r*(ux-.135),r*(uy+.149),depth+r*.183,r*.088,r*.088,r*.044)
   put(e.small,r*(ux+.156),r*(uy-.134),depth+r*.172,r*.042,r*.042,r*.024)
   put(e.closed,dx,dy-3,7,r*.71,r*(.18+.749*Math.max(squint,wink)),14,-a*.088)
   put(e.cheek,a*r*1.72,-r*.78,-4,r*(.32+.128*love),r*(.154+.056*love),4.8,-a*.19)
   // The coral arms curl up over the shoulders. Yellow and lavender
   // reach underneath. The taller characters wrap around from the back.
   const back=i===0||i===4
   const active=(i===3||a===(back?-side:side))
   const reachArm=active?reach:0
   const wave=hop*(1-reach)*(.72+.28*sin(time*.012+i))
   const show=(1-glide(.001,.4,join))*reachArm
   e.arm.visible=show>.026
   const handPos=[
    [72,6,81,64,-.73],[78,-38,91,93,.006],
    [49,-19,77,87,.02],[67,6,72,105,.45],[48,4,91,79,-.63]
   ][i]
   const [ax,ay,az,len,roll]=handPos
   const restX=Math.min(rx*.65,ax)
   const lo=reachArm
   e.arm.position.set(a*mixClay(restX,ax,lo),mixClay(-.22*rh,ay+(i===3&&a<0?17:0),lo),mixClay(rz*.47,az,lo))
   e.arm.rotation.z=a*(mixClay(.66+wave*.54,roll+(i===3&&a<0?.094:0),lo)+.042*sin(time*.006+i))
   const armSize=(i===3?20:18)*Math.sqrt(show)
   const length=mixClay(36,len,lo)*show
   // Preserve the handedness of the mesh on the opposite side.
   put(e.hand,-a*13,0,0,a*(length+16),armSize,armSize)
  }
  main.updateMatrixWorld(true)
  const volume=mixClay(Math.min(rx,rz)*.929,[94,70,70,70,94][i],join)*width
  placeAo(i*4,main,0,-rh*.31*(1-join),0,volume)
  placeAo(i*4+1,main,cx,cy,0,volume*(1-.86*join))
  eyes.forEach((e,j)=>placeAo(4*i+2+j,e.orbit,0,0,0,r*width*(e.orbit.visible?1.09:.13)))
 }
 // Little cast-clay hearts lift away on alternate pulses.
 const gem=new T.Shape()
 gem.moveTo(0,.43)
 gem.bezierCurveTo(-.58,1.22,-1.39,.33,-.66,-.35)
 gem.bezierCurveTo(-.4,-.58,-.14,-.75,0,-.84)
 gem.bezierCurveTo(.14,-.75,.4,-.58,.66,-.35)
 gem.bezierCurveTo(1.39,.33,.58,1.22,0,.43)
 const gemGeo=new T.ExtrudeGeometry(gem,{depth:.25,bevelEnabled:true,bevelSegments:7,steps:1,bevelSize:.136,bevelThickness:.28,curveSegments:15})
 gemGeo.center()
 const charms=[
  [-1,3200,1.3,18,101,'#ff8078'],[1,3390,1.52,12,58,'#fcaf5c'],
  [1,4040,1.28,18,114,'#ff828e'],[-1,4230,1.23,11,-5,'#aa82e5']
 ].map(([side,delay,duration,size,high,col])=>({side,delay,duration,size,high,obj:mesh(root,gemGeo,material(col))}))
 function draw(items,w,h,time,pointerX,pointerY,hug){
  // The caller sizes the drawing buffer to the device's pixel budget.
  renderer.setViewport(0,0,canvas.width,canvas.height)
  const t=items[0].gather
  const yaw=.057*sin(time*.0013)*t+.037*pointerX,angle=.041+.023*pointerY
  camera.position.set(distance*sin(yaw),distance*angle,distance*cos(yaw))
  camera.lookAt(0,0,0)
  camera.aspect=w/h
  camera.fov=2*Math.atan(h/(2*distance))*180/pi
  camera.zoom=1-.022*t
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld(true)
  put(bloom,9,clayFloor-71,-44,778,70,1)
  bloom.material.uniforms.falloff.value=.51*t
  for(const {obj,side,delay,duration,size,high} of charms){
   const f=hug?sat((hug.ms-delay)/(1000*duration)):0
   obj.visible=f>0&&f<1
   if(!obj.visible)continue
   const r=size*glide(0,.2,f)*(1-glide(.54,1,f))
   const x=side*(236+Math.min(w*.5-255,148)*(1-(1-f)**3))
   const y=high+129*f-24*f*f
   put(obj,x,y,-52+119*f,r,r,r,side*(-.18-.39*sin(f*pi)))
   obj.rotation.y=side*(.42-.98*f);obj.rotation.x=.24*sin(pi*f)
  }
  items.forEach(q=>pose(q,time))
  renderer.render(root,camera)
  for(const q of items){
   const m=models[q.i]
   screen.copy(m.face.position).applyMatrix4(m.main.matrixWorld).project(camera)
   q.hitX=screen.x*w*.5;q.hitY=screen.y*h*.5
  }
 }
 function free(){
  const dispose=new Set([pores])
  root.traverse(o=>{if(o.geometry){dispose.add(o.geometry);dispose.add(o.material)}})
  dispose.forEach(o=>o.dispose());renderer.dispose();renderer.forceContextLoss?.()
 }
 return {draw,free}
}
