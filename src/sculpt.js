// Each character is one continuous surface. Its front pole is the face,
// and its equator is parameterised by the shared seams of the heart.
function claySurface(i,u,v,w){
 const [, ,height,width,depth]=cast[i]
 const r=Math.sqrt(Math.max(1e-7,1-v*v))
 const power=[2.38,2.53,2.05,2.65,2.15][i]
 let s=Math.pow(Math.max(0,1-Math.pow(Math.abs(v),power)),1/power)/r
 const bell=(x,n)=>Math.exp(-x*x*n)
 let px=0,py=height*v
 if(i===0){
  px=16*v+9*v*v-9
  s*=1-.12*v+.043*sin(v*5-1)
 }else if(i===1){
  py+=17*bell(u-.41,9)*bell(v-.85,11)+12*bell(u+.43,12)*bell(v-.85,11)-10*bell(u,16)*bell(v-.93,22)
  s*=1+.065*v;px=-7*v*v
 }else if(i===2){
  px=4*v*v;py+=4*u*v; s*=1-.046*v
 }else if(i===3){
  // A soft mushroom cap, with a subtle pinched waist.
  s*=.61+.418*glide(-.508,-.084,v)+.022*sin(4*v)
  px=-6*v-9*v*v;py-=9*u*s
 }else{
  // Circular spine with straight sections tangent to both ends.
  const f=Math.max(0,v),a=Math.min(1,f/.727)*1.32
  const radius=height*.727/1.32,ext=Math.max(0,f-.727)*height
  px=-radius*(1-cos(a))-sin(a)*ext
  py=height*Math.min(0,v)+radius*sin(a)+cos(a)*ext
  s=(.981-.082*v+.026*sin(v*6))*(v<0?s:Math.min(1,Math.sqrt(Math.max(0,1-(Math.max(0,v-.68)/.32)**2)))/r)
  return [px+width*u*s*cos(a),py+width*u*s*sin(a),depth*w*s]
 }
 if(v<-.865)py+=height*.071*((v+.865)/.135)**2
 return [px+width*u*s,py,depth*w*s*(i===3?1.03:1)]
}
function clayBody(T,i){
 const rows=52,cols=120
 const original=[],target=[],uvs=[],tris=[]
 // Offset the inner contours from a smoothed outline, so the seams
 // sink into a rounded cushion instead of radiating up to the face.
 const seam=Array.from({length:cols},(_,j)=>border(i,2*pi*j/cols))
 const inner=seam.map(([x,y],j)=>{
  let z=0,sum=0
  for(let n=-23;n<=23;n++){
   const a=seam[(cols+j+n)%cols],weight=Math.exp(-n*n/110)
   sum+=weight;z+=Math.hypot(a[0],a[1])*weight
  }
  return Math.min(1.23,z/(sum*Math.hypot(x,y)))
 })
 for(let j=0;j<=rows;j++){
  const a=pi*(.000025+.99995*j/rows),s=sin(a),z=cos(a)
  for(let l=0;l<=cols;l++){
   const [x,y]=seam[l%cols]
   const d=s/Math.hypot(x,y),u=x*d,v=y*d
   let p=claySurface(i,u,v,z)
   // Slightly uneven hand-rolled silhouettes. The seams meet precisely.
   const ripple=(1+.009*sin(6*u+5*v+2*z)*sin(8*v-3*z+i)+.0021*sin(19*u+13*z)*cos(17*v+8*u))
   original.push(p[0]*ripple,p[1]*ripple,p[2]*ripple)
   const bulb=mixClay(inner[l%cols],1,s**4)*1.014*s
   target.push(x*bulb,y*bulb,z*[104,79,79,83,104][i]*(1+.074*v))
   uvs.push(u,v,z)
   if(j&&l){
    const n=j*(cols+1)+l
    tris.push(n-cols-2,n-1,n,n,n-cols-1,n-cols-2)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(original,3))
 g.setAttribute('grainCoord',new T.Float32BufferAttribute(uvs,3))
 g.setIndex(tris)
 const p=g.attributes.position,filtered=new Float32Array(original.length)
 let previous=-1,bend=NaN
 function sculpt(join,flex){
  const lean=Math.round(flex*105)/105
  if(previous===join&&bend===lean)return
  previous=join;bend=lean
  for(let a=0;a<original.length;a+=3){
   const v=uvs[a+1]
   p.array[a]=mixClay(original[a]+lean*22*(v+.72)**2,target[a],join)
   p.array[a+1]=mixClay(original[a+1]-lean*uvs[a]*11*(v+.9),target[a+1],join)
   p.array[a+2]=mixClay(original[a+2],target[a+2],join)
  }
  p.needsUpdate=true;g.computeVertexNormals()
  // Weld the wraparound normals and both poles.
  const normal=g.attributes.normal,N=normal.array
  for(let row=0;row<=rows;row++){
   const a=3*row*(cols+1),b=a+3*cols
   for(let c=0;c<3;c++)N[a+c]=N[b+c]=(N[a+c]+N[b+c])*.5
  }
  for(let l=0;l<=cols;l++){normal.setXYZ(l,0,0,1);normal.setXYZ(rows*(cols+1)+l,0,0,-1)}
  if(join>0){
   // Diffuse the normals in the interior, never across colour boundaries.
   for(let j=1;j<rows;j++){
    const first=j*(cols+1)*3
    for(let l=0;l<cols;l++){
     const k=first+l*3
     for(let c=0;c<3;c++){
      let sum=N[k+c]*4
      for(let n=1;n<=4;n++){
       sum+=(N[first+((l+n)%cols)*3+c]+N[first+((l-n+cols)%cols)*3+c])*(5-n)
      }
      filtered[k+c]=mixClay(N[k+c],sum/24,join)
     }
    }
    filtered.set(filtered.subarray(first,first+3),first+cols*3)
   }
   const row=(cols+1)*3
   N.set(filtered.subarray(row,rows*row),row)
  }
  normal.needsUpdate=true
 }
 sculpt(0,0)
 return {geometry:g,sculpt}
}
