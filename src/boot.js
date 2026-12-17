const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8)
function route(keep=false){
 const page=location.hash.slice(1)
 // Keep the canvas, animation clock and pause state as plan steps change.
 const shelf=page==='dashboard'&&closeShelf&&document.documentElement.lang===(es?'es':'en')?main.querySelector('.toy-room'):null
 if(!shelf)stopShelf()
 if(typeof stopStage==='function')stopStage(true)
 modal.close();header()
 main.innerHTML=page==='community'?community():page==='dashboard'?dashboard():page==='impact'?impact():home()
 if(shelf)main.querySelector('.toy-room').replaceWith(shelf)
 else if(page==='dashboard')attachShelf()
 else if($('hero'))attachHero()
 if(!keep){if(page==='story')$('story').scrollIntoView();else window.scrollTo(0,0)}
}
function go(to){modal.close();if(location.hash==='#'+to)route();else location.hash=to}
function savePair(a,b){
 if(!a||!b||reserved(a)||reserved(b)||findPost(a).kind===findPost(b).kind)return
 state.matches.unshift({a,b,id:uid(),done:false});persist();go('dashboard');notify(tr('Paired in your demo','Conexión guardada'))
}
function reminder(id){
 const name=id==='plan'?tr('Review my support plan','Revisar mi plan'):findPost(state.matches.find(m=>m.id===id).a).name
 let d=new Date();d.setDate(d.getDate()+1);d.setHours(10,0,0,0)
 panel(tr('Save a personal reminder','Guardar recordatorio'),'<p>'+esc(name)+'</p><form id="event"><label>'+tr('Local date and time','Fecha y hora local')+'<input type="datetime-local" name="time" required value="'+new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)+'"></label><p class="meta">'+tr('Import the calendar file to block one hour. No invites will be sent.','Importa el archivo para reservar una hora. No se enviarán invitaciones.')+'</p><button class="btn">'+tr('Download .ics','Descargar .ics')+'</button></form>')
 $('event').onsubmit=e=>{e.preventDefault();download('GiveAbility.ics','text/calendar',calendar(name,e.target.elements.time.value));modal.close()}
}
function act(action,el){
 const [cmd,a,b]=action.split(':'),i=Number(a),n=findPost(a)
 switch(cmd){
 case 'close':modal.close();break
 case 'go':go(a);break
 case 'dance':together(i);break
 case 'heart':together();break
 case 'connections':{
  const section=$('my-connections')
  if(section){section.scrollIntoView({behavior:prefers.matches?'instant':'smooth',block:'center'});section.focus({preventScroll:true})}
  break
 }
 case 'jump':if(scene)scene.jumpAll();break
 case 'hug':if(scene)scene.hug();break
 case 'pause':if(scene)scene.pause(el);break
 case 'split':split();break
 case 'menu':panel('GiveAbility','<div class="menu">'+nav()+btn(tr('Dashboard','Panel'),'go:dashboard','grid')+'</div>');break
 case 'language':es=!es;try{localStorage.setItem('giveability.es',JSON.stringify(es))}catch{}route(true);break
 case 'about':panel(tr('About this demo','Sobre esta demo'),'<p>'+tr('All organizations, requests and stories here are examples. Entries are stored in this browser only. Pairings are practice actions. They do not transfer goods or notify others.','Todas las organizaciones, solicitudes e historias son ejemplos. Los datos se guardan en este navegador. Ninguna conexión envía mensajes ni transfiere bienes.')+'</p><p>'+tr('The local guide uses a set of English and Spanish keywords. You can reset your data from the dashboard.','La guía local usa palabras clave en inglés y español. Puedes borrar los datos en tu panel.')+'</p>');break
 case 'pillar':pillar(i);break
 case 'story':state.chapter=i;$('story').innerHTML=storyContent(i);if(innerWidth<700)$('story').scrollIntoView();break
 case 'give':composer('offer',a===undefined?-1:i);break
 case 'support':support();break
 case 'example':$('supportform').elements.input.value=example();$('supportform').elements.input.focus();break
 case 'org':composer('need');break
 case 'respond':composer('offer',n.i,a);break
 case 'request':composer('need',n.i,a);break
 case 'offers':case 'filter':query='';type=cmd==='offers'?'offer':'need';filter=i;go('community');break
 case 'type':type=a;route(true);break
 case 'cat':filter=i;route(true);break
 case 'clear':query='';filter=-1;route(true);break
 case 'detail':detail(n);break
 case 'edit':composer(n.kind,n.i,'',a);break
 case 'results':result(n);break
 case 'verify':detail(findPost(b),a);break
 case 'pair':savePair(a,b);break
 case 'undo':state.matches=state.matches.filter(m=>m.id!==a);persist();route(true);break
 case 'done':{const item=state.matches.find(m=>m.id===a);item.done=!item.done;persist();route(true);notify(item.done?tr('Added to impact','Impacto actualizado'):tr('Match reopened','Conexión reabierta'));break}
 case 'remove':state.posts=state.posts.filter(p=>p.id!==a);persist();route(true);break
 case 'inspect':focusPillar=i;route(true);break
 case 'remind':reminder(a);break
 case 'reset':panel(tr('Reset this demo?','¿Reiniciar esta demo?'),'<p>'+tr('This clears your local plans, listings and matches.','Se borrarán tus planes, anuncios y conexiones locales.')+'</p><div class="actions">'+btn(tr('Keep my data','Cancelar'),'close','','white')+btn(tr('Reset','Borrar'),'erase')+'</div>');break
 case 'erase':state={posts:[],matches:[],steps:[],plan:null,chapter:0};persist();route();break
 case 'export':download('GiveAbility.json','application/json',JSON.stringify({...state,board:board()},null,2));break
 case 'speak':{speechSynthesis.cancel();let speech=new SpeechSynthesisUtterance(detailStep(state.plan.steps[i])[1]);speech.lang=es?'es-US':'en-US';speechSynthesis.speak(speech);break}
 }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-do]');if(el)act(el.dataset.do,el);else if(e.target===modal||e.target.closest('.menu a'))modal.close()})
document.addEventListener('input',e=>{const el=e.target;if(el.id==='query'){query=el.value;$('cards').innerHTML=cards()}if(el.hasAttribute('data-step')){const k=+el.dataset.step;state.steps=el.checked?[...new Set([...state.steps,k])]:state.steps.filter(n=>n!==k);persist();route(true);document.querySelectorAll('[data-step]')[k]?.focus({preventScroll:true});if(state.steps.length===state.plan.steps.length)notify(tr('All steps done! You can now give back.','¡Listo! Ahora puedes ayudar.'))}})
modal.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));for(const k of Object.keys(d))d[k]=d[k].trim()
 if(f.id==='supportform'){
  if(!d.input)return f.elements.input.focus()
  f.querySelector('.btn').disabled=true;f.querySelector('.btn').textContent=tr('Building your plan…','Creando tu plan…')
  const plan=await getPlan(d.input,!!d.claude);if(!modal.open||!f.isConnected)return
  state.plan=plan;state.steps=[];persist();go('dashboard')
  if(plan.fallback)notify(tr('Claude unavailable. Using the local guide.','Claude no disponible. Usando la guía local.'))
 }else if(f.id==='posting'){
  for(const k of ['org','name','loc'])if(k in d&&!d[k])return f.elements[k].focus()
  let idx=+d.pillar,match=infer(d.name+' '+d.detail);if(idx<0&&match.length!==1){let pick=f.elements.pillar;pick.value=match[0]??-1;pick.focus();let msg=f.querySelector('.warning')||document.createElement('small');msg.className='warning';msg.textContent=tr('Please confirm the best category, then save again.','Confirma la categoría y guarda de nuevo.');pick.after(msg);return}
  const item={id:editId||uid(),name:d.name,detail:d.detail,i:idx>=0?idx:match[0],kind:f.dataset.kind,org:d.org||(f.dataset.kind==='need'?tr('My request','Mi solicitud'):tr('My offer','Mi oferta')),loc:d.loc}
  state.posts=[item,...state.posts.filter(x=>x.id!==item.id)];persist()
  if(linkId)return savePair(item.id,linkId)
  route(true);result(item)
 }
})
window.addEventListener('hashchange',()=>route());window.addEventListener('keydown',e=>{if(e.key==='Escape')split()});route()
