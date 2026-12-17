const $=id=>document.getElementById(id),main=$('main'),modal=$('modal');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('giveability.'+k))??d}catch{return d}}
let es=get('es',false),saved=get('data',{}),state={posts:[],matches:[],steps:[],plan:null,complete:false,chapter:0,...saved};
const tr=(en,sp)=>es?sp:en,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
function persist(){try{localStorage.setItem('giveability.data',JSON.stringify(state))}catch{notify(tr('Changes last for this visit only.','Los cambios durarán solo esta visita.'))}}
const title=i=>tr(['Give Time','Give a Voice','Give a Chance','Give Resources','Give Independence'][i],['Dar tiempo','Dar voz','Dar oportunidades','Dar recursos','Dar independencia'][i])
function btn(t,a,ic='',cls=''){return '<button type="button" class="btn '+cls+'" data-do="'+a+'">'+(ic?icon(ic):'')+t+'</button>'}
function plain(t,a,ic='',cls=''){return '<button type="button" class="bare '+cls+'" data-do="'+a+'">'+(ic?icon(ic,18):'')+t+'</button>'}
let timer;
function notify(t){$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('on'),3500)}
const ids=[0,1,2,3,4],prefers=matchMedia('(prefers-reduced-motion: reduce)');
function nav(){return '<a href="#story">'+tr('How it works','Cómo funciona')+'</a><a href="#community">'+tr('Community','Comunidad')+'</a><a href="#impact">'+tr('Our impact','Impacto')+'</a>'}
function header(){
 document.documentElement.lang=es?'es':'en';
 $('mast').innerHTML='<div class="header">'+brand()+'<nav class="nav">'+nav()+'</nav><div class="row">'+plain(es?'ES':'EN','language','globe','lang')+btn(tr('Dashboard','Mi panel'),'go:dashboard','grid','dark')+plain('<span class="sr">Menu</span>','menu','menu','mobile-nav')+'</div></div>';
 $('footer').innerHTML='<div class="shell between">'+brand()+'<nav class="nav">'+nav()+'</nav>'+plain(tr('About this demo','Acerca de la demo'),'about')+'</div>'
}
function hero(){return '<section class="hero" id="hero">'+ids.map(i=>'<button class="actor a'+i+'" aria-label="'+title(i)+'" data-do="dance:'+i+'"><span class="puppet">'+body(i,true)+'</span><span class="hint">'+title(i)+'</span></button>').join('')+
 [0,1,2,3,4,5].map(i=>'<i aria-hidden="true" class="dot d'+i+'"></i>').join('')+
 '<div class="hero-content"><button class="heartzone" data-do="heart" aria-label="'+tr('Bring the five together','Unir a los cinco')+'">'+heart()+'<span>'+tr('Play together','Jugar juntos')+'</span></button><h1>'+tr('<span class="sr">Help comes in many shapes.</span>'+lettering('Help comes in',99,16.3,3.2)+lettering('many shapes.',5,16.3,3.2),'<span>Hay muchas formas de <span>ayudar.</span></span>')+'</h1><p class="sub">'+tr('<span>Everyone has something to give.</span><span>Everyone has something to gain.</span>','<span>Todos tenemos algo para dar.</span><span>Todos tenemos algo que ganar.</span>')+'</p><div class="actions">'+btn(tr('I want to give','Quiero dar'),'give','hand')+btn(tr('I need a hand','Busco ayuda'),'support','heart','white')+'</div>'+plain(tr('I represent an organization','Represento a una organización'),'org','org','orglink')+'</div><div class="stage" hidden></div></section>'}
let joinTimer,previous,stamp=0;
function attachHero(){
 const heartbutton=document.querySelector('.heartzone');
 let heartTimer
 heartbutton.onpointerenter=e=>{if(e.pointerType==='mouse'&&!prefers.matches&&!scene&&!heartbutton.dataset.held)heartTimer=setTimeout(()=>{if(heartbutton.isConnected&&!modal.open&&!scene){heartbutton.dataset.held='1';together()}},650)}
 heartbutton.onpointerleave=e=>{clearTimeout(heartTimer);if(!scene)delete heartbutton.dataset.held}
 heartbutton.onclick=()=>heartbutton.dataset.held='1'
 previous=null;
 document.querySelectorAll('.actor').forEach((a,i)=>{
  a.onpointerenter=()=>{
    if(previous&&previous!==a&&!prefers.matches&&performance.now()-stamp<4100){
     const r=previous.querySelector('.eyes').getBoundingClientRect(),b=a.querySelector('.eyes').getBoundingClientRect(),idx=+previous.dataset.do.split(':')[1];
     const item=document.createElement('span');item.className='giftflight';item.style.background=colors[idx];item.innerHTML=icon(gifts[idx],30);document.body.append(item);
     const xy=q=>[q.left+q.width/2-26,q.top+q.height/2-26],from=xy(r),to=xy(b);
     item.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px) scale(.35)'},{transform:'translate('+(from[0]+to[0])/2+'px,'+((from[1]+to[1])/2-90)+'px) rotate(12deg)',offset:.48},{transform:'translate('+to[0]+'px,'+to[1]+'px) scale(.18)',opacity:0}],{duration:810,easing:'ease-in-out'}).onfinish=()=>item.remove()
    }previous=a;stamp=performance.now()
  }
 });
 gaze(innerWidth/2,innerHeight*.4)
}
function gaze(x,y){if(prefers.matches||!$('hero'))return;
 for(const el of document.querySelectorAll('.actor .eyes')){const r=el.getBoundingClientRect(),a=el.closest('.actor'),theta=-parseFloat(getComputedStyle(a).getPropertyValue('--tilt'))*Math.PI/180;
 let dx=x-r.x-r.width/2,dy=y-r.y-r.height/2,l=Math.hypot(dx,dy)+100;
 el.style.setProperty('--px',((Math.cos(theta)*dx-Math.sin(theta)*dy)/l*37)+'%');el.style.setProperty('--py',((Math.sin(theta)*dx+Math.cos(theta)*dy)/l*37)+'%')}
}
let gazing=false;document.addEventListener('pointermove',e=>{if(gazing||scrollY>innerHeight||modal.open)return;gazing=true;requestAnimationFrame(()=>{gaze(e.clientX,e.clientY);gazing=false})})
function storyContent(n){
 const parts=tr([
 [1,'Discovery','It starts with a conversation.','Marisol wants to find work in New York. She explains in Spanish that job forms feel overwhelming and she only has a phone. GiveAbility helps her read the instructions in her own language.'],
 [3,'Connection','A laptop finds a purpose.','A neighbor has a spare laptop. A community organization checks it, connects the two and arranges a pickup that works for Marisol.'],
 [0,'Time','An hour opens up.','The coordinator can see a mentor’s availability alongside Marisol’s. They agree on a time and save the practice session to their calendars.'],
 [2,'Opportunity','A first interview, together.','A volunteer helps Marisol put years of kitchen experience on her résumé. They practice an interview for a school cafeteria job.'],
 [4,'Independence','Now she can do it herself.','Marisol learns to search for openings, tailor her résumé and attach it. For her next application, she does all three on her own.'],
 [1,'Giving back','A new teacher joins the table.','Marisol decides to share what she knows. She offers a cooking class in Spanish for her neighbors. The person who asked for a hand is now offering one.']
 ],[
 [1,'Descubrimiento','Todo empieza al hablar.','Marisol busca trabajo en Nueva York. Solo tiene un teléfono. GiveAbility la ayuda a leer las instrucciones de empleo en español.'],
 [3,'Conexión','Una computadora encuentra un hogar.','Una organización revisa la computadora de un vecino y coordina la entrega a Marisol.'],
 [0,'Tiempo','Una hora para aprender.','La coordinadora organiza una cita entre Marisol y una mentora y ambas la guardan en sus calendarios.'],
 [2,'Oportunidad','La primera entrevista.','Una voluntaria ayuda a Marisol a describir su experiencia en la cocina y a preparar una entrevista.'],
 [4,'Independencia','Ahora puede hacerlo sola.','Marisol aprende a buscar empleo, adaptar su currículum y adjuntarlo. Envía la siguiente solicitud por su cuenta.'],
 [1,'Compartir','Una nueva maestra.','Marisol decide ofrecer una clase de cocina en español para sus vecinos. Ahora puede dar una mano.']]);
 const [i,k,h,p]=parts[n];return '<div class="story-art" style="--tint:'+colors[i]+'">'+body(i)+'<span class="sceneicon">'+icon(gifts[i],66)+'</span><span class="storytag">'+title(i)+'</span></div><div class="story-copy"><div class="caps">'+tr('Marisol’s story · Example','Un ejemplo · Marisol')+'</div><h2>'+h+'</h2><p>'+p+'</p><div class="actions">'+(n===5?btn(tr('Offer a skill','Ofrecer una habilidad'),'give:4','hand')+plain(tr('Replay','Repetir'),'story:0','reset'):btn(tr('Continue the story','Continuar'),'story:'+(n+1)))+'</div><div class="dots">'+parts.map(([c,t],j)=>'<button aria-label="'+t+'" aria-pressed="'+(j===n)+'" data-do="story:'+j+'"></button>').join('')+'</div></div>'
}
function home(){return hero()+'<section id="story" class="story shell" aria-live="polite">'+storyContent(state.chapter)+'</section><section class="pillars"><div class="shell"><h2>'+tr('What’s your GiveAbility?','¿Cómo puedes ayudar?')+'</h2><div class="five">'+ids.map(i=>'<button class="pillar" data-do="pillar:'+i+'">'+portrait(i)+'<strong>'+title(i)+'</strong></button>').join('')+'</div></div></section><section class="end shell"><h2>'+tr('Where will your kindness go?','¿Hasta dónde llegará tu ayuda?')+'</h2><div class="actions">'+btn(tr('Start giving','Quiero dar'),'give','hand')+btn(tr('Find support','Encontrar apoyo'),'support','heart','white')+btn(tr('I’m a nonprofit','Soy una organización'),'org','org','white')+'</div></section>'}

