// The dashboard uses the same data as the board and impact pages.
const reliefArt={heart:'@relief-heart@',star:'@relief-star@',link:'@relief-link@',sprout:'@relief-sprout@',flower:'@relief-flower@',bean:'@relief-bean@'}
const relief=(key,cls='')=>'<img class="relief '+cls+'" src="'+reliefArt[key]+'" alt="" draggable="false">'
function clayShelf(){
 const friends=[2,0,3,4,1].map(i=>'<button class="friend f'+i+'" data-friend="'+i+'" aria-label="'+title(i)+'" type="button"><span class="stand-in">'+body(i)+'</span></button>').join('')
 return '<div class="toy-room" role="group" aria-label="'+tr('Five ways to give','Cinco formas de dar')+'">'+
  '<canvas class="clay-friends" aria-hidden="true"></canvas>'+friends+
  '<div class="shelf-caption"><span aria-live="polite">'+tr('Tap a friend','Toca un personaje')+'</span><svg viewBox="0 0 51 26" aria-hidden="true"><path d="M2 20q26 9 44-15M34 6l13-3 1 12" stroke="currentColor" fill="none" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'+
  '<button class="rest-clay" aria-label="'+tr('Pause character motion','Pausar personajes')+'" title="'+tr('Pause','Pausar')+'">'+icon('pause',16)+'</button></div>'
}
function claySpecks(){
 return '<div class="bits" aria-hidden="true">'+relief('flower','bloom')+relief('star','tiny-star')+relief('heart','tiny-heart')+relief('bean','bean')+'<i class="pellet p1"></i><i class="pellet p2"></i><i class="pellet p3"></i><i class="thumb"></i></div>'
}
function dashboard(){
 const live=board().filter(n=>!reserved(n.id)),needs=live.filter(n=>n.kind==='need'),gives=live.filter(n=>n.kind==='offer')
 const blocks=[
  ['heart',tr('Open needs','Solicitudes'),needs.length,'filter:-1'],
  ['star',tr('Available offers','Ofertas disponibles'),gives.length,'offers:-1'],
  ['link',tr('My matches','Mis conexiones'),state.matches.length,'connections'],
  ['sprout',tr('Completed','Completadas'),state.matches.filter(m=>m.done).length,'go:impact']
 ]
 const stats=blocks.map(([img,label,value,cmd])=>'<button class="mold token '+img+'-clay" data-do="'+cmd+'">'+relief(img)+'<span>'+label+'<strong>'+value+'</strong></span><span aria-hidden="true" class="go-mark">↗</span></button>').join('')
 const scene='<section class="mold welcome">'+claySpecks()+'<div class="welcome-copy">'+
  '<h1>'+tr('<span class="sr">My dashboard</span>'+lettering('My dashboard',99,15,3),'Mi panel')+'</h1>'+
  '<p>'+tr('Share what you can, or ask for a hand.','Comparte lo que puedas o pide ayuda.')+'</p><div class="actions">'+
  btn(tr('Give something','Ofrecer ayuda'),'give','hand')+btn(tr('Post a need','Pedir ayuda'),'org','plus','white')+
  '</div></div>'+clayShelf()+'</section>'
 const sampleNeeds=needs.filter(n=>!state.posts.some(p=>p.id===n.id)).slice(0,3)
 const showcase='<section class="card mold community-tray"><div class="between"><h3>'+tr('Community board','Tablero comunitario')+'</h3>'+plain(tr('See all','Ver todo'),'filter:-1','people')+'</div>'+
  (sampleNeeds.length?sampleNeeds.map(n=>mini(n)).join(''):'<p>'+tr('All the sample requests have a match.','Todas las solicitudes de ejemplo tienen una conexión.')+'</p>')+'</section>'
 const matches='<section class="card mold matches-tray" id="my-connections" tabindex="-1"><div class="between"><h3>'+tr('My matches','Mis conexiones')+'</h3>'+plain(tr('Impact','Impacto'),'go:impact','plant')+'</div>'+
  (state.matches.length?state.matches.map(connection).join(''):'<p>'+tr('Choose a request on the community board to make your first match.','Elige una solicitud en el tablero para crear tu primera conexión.')+'</p>')+'</section>'
 const listings='<section class="card mold listings-tray"><div class="between"><h3>'+tr('My listings','Mis anuncios')+'</h3>'+plain(tr('Post','Publicar'),'give','plus')+'</div>'+
  (state.posts.length?state.posts.map(n=>mini(n)).join(''):'<p>'+tr('Your offers and requests will appear here.','Aquí aparecerán tus ofertas y solicitudes.')+'</p>')+'</section>'
 const plan=planCard().replace('class="card ','class="card mold ').replace(portrait(1),relief('flower','plan-flower'))
 return '<div class="dash-clay"><div class="shell workspace">'+scene+'<section class="totals" aria-label="'+tr('Activity','Actividad')+'">'+stats+'</section>'+
  '<div class="columns"><div class="stack">'+plan+listings+'</div><div class="stack">'+showcase+matches+'</div></div>'+
  '<div class="dash-tools between"><small>'+demo()+' · '+tr('Saved on this device','Guardado en este dispositivo')+'</small><div class="actions">'+plain(tr('Export activity','Exportar actividad'),'export','copy')+plain(tr('Reset demo','Reiniciar demo'),'reset','reset')+'</div></div></div></div>'
}
