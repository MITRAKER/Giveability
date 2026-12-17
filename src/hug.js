// The seams are shared Bézier curves in the XY plane. Reverse each shared
// edge for its neighbour, keeping all five outlines counterclockwise.
const hugCenters=[[-119,108],[142,-38],[-142,-38],[0,-93],[119,108]]
function heartOutlines(){
 const left=[[0,125],[-93,269],[-291,218],[-252,42]]
 const flank=[left[3],[-235,-23],[-167,-91],[-103,-146]]
 const tip=[flank[3],[-53,-190],[-18,-225],[0,-225]]
 const mid=[[0,125],[2,96],[-4,77],[0,43]]
 const seam=[left[3],[-202,12],[-113,41],[-59,16]]
 const corner=[seam[3],[-37,34],[-17,43],mid[3]]
 const edge=[flank[3],[-88,-94],[-41,-38],seam[3]]
 const flip=arc=>arc.map(([x,y])=>[-x,y]),back=arc=>arc.slice().reverse()
 return [
 [mid,back(flip(corner)),back(flip(seam)),back(flip(left))],
 [flip(seam),back(flip(edge)),back(flip(flank))],
 [flank,edge,back(seam)],
 [tip,back(flip(tip)),flip(edge),flip(corner),back(corner),back(edge)],
 [left,seam,corner,back(mid)]
 ]
}
const heartParts=heartOutlines()
const patches=[heartParts[4],heartParts[1],heartParts[2],heartParts[3],heartParts[0]]
function border(i,b){
 const curves=patches[i],q=b/(2*pi)*curves.length,n=Math.floor(q),f=q-n,g=1-f;
 const [A,B,C,D]=curves[n%curves.length]
 return [0,1].map(c=>A[c]*g**3+3*B[c]*g*g*f+3*C[c]*g*f*f+D[c]*f**3-hugCenters[i][c])
}
const mixClay=(a,b,t)=>a+(b-a)*t
function glide(a,b,t){const f=sat((t-a)/(b-a));return f*f*(3-2*f)}
const pulseClay=(v,d)=>sin(pi*sat(v/d))**2
const hugLength=6920
// One beat for anticipation, a staggered hop in, held contact, a lift,
// two heartbeats and a final leap. Timings are in milliseconds.
function hugBeats(ms){
 const smooth=(a,b)=>glide(a,b,ms)
 const squeeze=smooth(180,990)*(1-smooth(2110,3200))
 const love=smooth(708,1035)*(1-smooth(2350,2690))
 const join=smooth(2190,3320)*(1-smooth(4920,5850))
 const gather=smooth(1960,3280)*(1-smooth(5010,5970))
 const beat=.064*pulseClay(ms-3300,390)+.029*pulseClay(ms-3680,300)+.056*pulseClay(ms-4120,400)+.027*pulseClay(ms-4510,290)
 return {ms,squeeze,love,join,gather,beat}
}
function softHeart(){
 const defs=[],segments=[]
 for(const i of ids){
  const outlines=patches[i],face=hugCenters[i],col=colors[i]
  const d='M'+outlines[0][0]+' '+outlines.map(a=>'C'+a.slice(1).join(' ')).join(' ')+' Z'
  defs.push('<radialGradient id="glaze'+i+'" cx="38%" cy="70%" r="68%"><stop stop-color="#fff" stop-opacity=".44"/><stop offset=".57" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#362142" stop-opacity=".18"/></radialGradient>')
  segments.push('<path fill="'+col+'" d="'+d+'"/><path fill="url(#glaze'+i+')" d="'+d+'"/><g transform="translate('+face+') scale(1 -1)">'+[-1,1].map(side=>'<g class="mini-eye" transform="translate('+side*24+' -3)"><ellipse rx="22" ry="22" fill="white"/><circle r="10" fill="#26243c"/><circle r="3" cx="-3" cy="-4" fill="white"/></g>').join('')+'<path d="M-10 30Q0 42 10 30" stroke="#392444" stroke-width="6" fill="none" stroke-linecap="round"/></g>')
 }
 return '<svg class="soft-heart" viewBox="-278 -237 556 474" aria-hidden="true"><defs>'+defs.join('')+'</defs><g transform="scale(1 -1)">'+segments.join('')+'</g></svg>'
}
