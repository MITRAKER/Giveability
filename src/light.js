// Studio shading in display space. The analytic occlusion volumes follow
// the surface and the eyeballs, including during the heart morph.
const glazeVertex=`
#ifdef HANDMADE
 attribute vec3 grainCoord;
#endif
varying vec3 wp,norm,brush;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 wp=world.xyz;
 norm=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
 #ifdef HANDMADE
 brush=grainCoord;
 #else
 brush=position;
 #endif
 gl_Position=projectionMatrix*viewMatrix*world;
}`
const glazeFragment=`
uniform vec3 dye;
uniform sampler2D pores;
uniform vec4 lump[20];
uniform float type;
uniform float owner;
uniform float floorY;
varying vec3 wp,norm,brush;
float sat1(float x){return clamp(x,0.,1.);}
void main(){
 vec3 n=normalize(norm);
 vec3 v=normalize(cameraPosition-wp);
 vec2 uv=brush.xy+vec2(.28,.17)*brush.z;
 float fine=texture2D(pores,uv*.93).x-.5;
 float dust=texture2D(pores,uv*2.63).y-.5;
 float wave=texture2D(pores,uv*.059).z-.5;
 vec2 offset=uv-vec2(-.39,.42);
 float r=length(offset*vec2(1.,1.35));
 float ridges=sin(r*265.+sin(uv.y*16.)*1.9+wave*2.2)*exp(-r*r*6.);
 float clay=1.-step(.5,type);
 n=normalize(n+clay*vec3(.049*fine+.027*wave+.018*ridges,.037*dust+.038*wave+.011*ridges,.014*wave));
 vec3 key=normalize(vec3(-.64,.89,.69));
 vec3 soft=normalize(vec3(.92,.44,-.32));
 float nv=sat1(dot(n,v)),nl=dot(n,key);
 float oc=0.;
 for(int j=0;j<20;j++){
  if(abs(float(j)-owner*4.)<1.5 && float(j)>=owner*4.)continue;
  vec3 d=lump[j].xyz-wp;
  float r2=lump[j].w*lump[j].w;
  float d2=dot(d,d)+.1;
  float facing=sat1(dot(n,d)*inversesqrt(d2)+.27);
  oc+=facing*min(1.,r2/d2)*smoothstep(.024,.31,r2/d2);
 }
 float gap=max(wp.y-floorY,0.);
 float ao=exp(-.715*oc-.605*exp(-gap*.039));
 float wrap=sat1((nl+.47)/1.47);
 float rim=pow(1.-nv,3.5);
 float bounce=pow(sat1(-n.y),2.);
 vec3 tint=dye*(vec3(.602,.594,.645)+vec3(.473,.48,.438)*wrap);
 tint+=dye*vec3(.118,.081,.05)*bounce;
 tint+=vec3(.214,.201,.183)*pow(sat1(dot(n,soft)),2.4);
 tint+=vec3(.128,.121,.092)*rim;
 float spec=sat1(dot(n,normalize(v+key)));
 float window=sat1(dot(n,normalize(v+soft)));
 vec3 gloss=(.17*pow(spec,14.)+.091*pow(spec,54.)+.126*pow(window,22.))*vec3(1.,.976,.943);
 if(type>1.5){
  tint=dye*(.72+.37*wrap);
  gloss=vec3(.145*pow(spec,38.)+.052*rim);
 }else if(type>.5){
  tint=dye*(.74+.34*wrap)+vec3(.045,.036,.03)*rim;
  gloss=vec3(.11*pow(spec,27.)+.066*pow(window,27.));
 }
 vec3 rgb=(tint+gloss*(1.-.43*dye))*mix(vec3(.23,.115,.09),vec3(1.),ao);
 rgb+=(.051*fine+.023*dust+.015*wave+.009*ridges)*clay;
 if(type>2.5)rgb=dye;
 gl_FragColor=vec4(rgb,1.);
}`
const pigments=['#66bdf6','#b697f1','#ffcc3f','#ff9089','#78d7ab']
function clayPaint(T){
 let seed=4109
 const values=new Uint8Array(256*256*4)
 for(let i=0;i<values.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  values[i]=seed>>>24
 }
 const pores=new T.DataTexture(values,256,256)
 pores.magFilter=T.LinearFilter;pores.minFilter=T.LinearMipMapLinearFilter;pores.generateMipmaps=true
 pores.wrapS=pores.wrapT=T.RepeatWrapping;pores.needsUpdate=true
 const lumps=Array.from({length:20},()=>new T.Vector4(0,0,0,0))
 const cache=new Map()
 function material(hex,type=0,owner=-6,body=false){
  const id=hex+'_'+type+'_'+owner+'_'+body
  if(cache.has(id))return cache.get(id)
  const dye=new T.Color(hex).convertLinearToSRGB()
  const mat=new T.ShaderMaterial({defines:body?{HANDMADE:1}:{},
   uniforms:{pores:{value:pores},lump:{value:lumps},owner:{value:owner},type:{value:type},floorY:{value:clayFloor},dye:{value:dye}},
   vertexShader:glazeVertex,fragmentShader:glazeFragment})
  cache.set(id,mat);return mat
 }
 return {material,lumps,pores}
}
function contactShadow(T){
 return new T.ShaderMaterial({transparent:true,depthWrite:false,
 uniforms:{falloff:{value:1}},
 vertexShader:'varying vec2 st;void main(){st=(uv-.5)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 st;uniform float falloff;
 void main(){
 float d=dot(st,st);
 float a=(.157*exp(-4.3*d)+.27*exp(-13.*d)+.295*exp(-42.*d))*falloff;
 gl_FragColor=vec4(.29,.16,.128,a);}`})
}
