const sample=[
[3,'A laptop for a job search','Computadora para buscar trabajo','A working laptop with a charger for someone applying to jobs from their phone.','Una computadora con cargador para solicitar empleo.','Queens','Bridge House'],
[2,'Practice a first interview','Practicar una entrevista','Help a job seeker describe their experience in a 30-minute video call.','Ayuda a presentar la experiencia profesional por videollamada.','Online','Next Step'],
[1,'Translate a welcome guide','Traducir una guía','Check the Spanish version of a neighborhood resource guide.','Revisa una guía de recursos en español.','Online','Open Door'],
[0,'Pack a grocery bag','Preparar bolsas de comida','Spend an hour sorting food and packing bags for older neighbors.','Dedica una hora a preparar alimentos para vecinos mayores.','Brooklyn','Kitchen Circle'],
[4,'Share a favorite recipe','Compartir una receta','Teach a small group how to cook a low-cost dish from scratch.','Enseña a preparar una comida económica desde cero.','Queens','Kitchen Circle'],
[0,'Coordinate a pickup','Coordinar una entrega','Find a pickup time for a family collecting equipment.','Acuerda una hora para que una familia recoja su equipo.','Online','Bridge House'],
[4,'Teach email basics','Enseñar a usar el correo','Walk a first-time computer user through attaching a document and sending an email.','Explica cómo adjuntar documentos y enviar un correo electrónico.','Online','Next Step'],
[3,'Give a ride to class','Llevar a alguien a clase','Help an adult learner get to an evening class on Thursdays.','Ayuda a un estudiante adulto a llegar a clase el jueves.','Bronx','Open Door'],
[2,'Review a résumé','Revisar un currículum','Help someone translate their cooking experience into résumé bullet points.','Ayuda a describir la experiencia en la cocina en un currículum.','Online','Next Step'],
[1,'Read a form together','Leer un formulario','Help a Spanish speaker understand an English application in a practice session.','Ayuda a entender una solicitud en inglés durante una sesión de práctica.','Queens','Open Door']
]
const offers=[
 [1,'Spanish form practice','Practicar formularios en español','Read a practice form with a bilingual volunteer.','Lee un formulario de práctica con una persona bilingüe.','Online','Open Door'],
 [3,'A refurbished laptop','Una computadora reacondicionada','A tested laptop with Wi-Fi and a charger.','Una computadora probada con wifi y cargador.','Queens','Bridge House'],
 [0,'Scheduling help','Ayuda con el horario','A volunteer can help plan a pickup or a meeting.','Un voluntario puede coordinar una entrega o cita.','Online','Bridge House'],
 [2,'Mock interview coaching','Preparación de entrevistas','Practice a first interview with a career mentor.','Practica una entrevista con una mentora.','Online','Next Step'],
 [4,'Email lessons','Clases de correo electrónico','Learn to attach a file and send it to yourself.','Aprende a adjuntar un archivo y enviártelo.','Brooklyn','Next Step'],
 [4,'Cook on a budget','Cocina económica','Learn a quick recipe for a shared meal.','Aprende una receta rápida para compartir.','Queens','Kitchen Circle']
]
function stock(){return [...sample,...offers].map(([i,en,sp,de,ds,loc,org],j)=>({id:'n'+j,i,name:tr(en,sp),detail:tr(de,ds),loc:loc==='Online'?tr('Online','En línea'):loc,org,kind:j<sample.length?'need':'offer',tags:en+' '+sp+' '+de+' '+ds}))}
const board=()=>[...state.posts,...stock()],findPost=id=>board().find(n=>n.id===id),reserved=id=>state.matches.find(m=>m.a===id||m.b===id)
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const keys=[/volunt|hours?|hora|time|coordina|schedul|pack |food|grocer|logistic|pickup|horario|recog|comida|bolsa|turno/,/translat|interpre|english|spanish|ingles|espanol|lengua|idioma|language|traduc|bilingual|document|formular|speak|habl|communicat/,/work|career|job|mentor|interview|resume|opportun|employ|school|admission|trabaj|empleo|curricul|entrevista|estudio|appli/,/laptop|phone|comput|tablet|donat|rent|furnitur|suppl|belong|ride|driv|transport|recurs|donar|portatil|recurso|equipo|auto |money|clothing|rop[a]|bike|food bank/,/teach|learn|guid|email|digital|practice|cook|recip|lesson|independen|aprender|aprend|ensen|cocina|receta|correo|clase/]
function infer(s){let txt=norm(s);return ids.filter(i=>keys[i].test(txt))}
const tokens=s=>new Set(norm(s).split(/[^a-z0-9]+/).filter(w=>w.length>3&&!['about','from','with','have','need','help','want','someone','would','para','ayuda','tengo','puedo','necesito','quiero','hacer','give','work','your','will','good','every'].includes(w)))
const topics=[/comput|laptop|tablet|portatil|equipo/,/recipe|receta|cocin|cook/,/interview|entrevista/,/resume|curricul/,/spanish|espanol|traduc|translat/,/transport|ride|car |driv|coche|llevar/,/email|correo|attach|adjunt/,/grocery|food|aliment|comida/,/pickup|recog|schedul|horario/]
function suggestions(post){
 const text=norm(post.name+' '+post.detail),words=tokens(text)
 return board().filter(n=>n.kind!==post.kind&&!reserved(n.id)&&n.i===post.i).map(n=>{
 let body=norm(n.name+' '+n.detail+' '+(n.tags||'')),score=[...tokens(body)].filter(w=>words.has(w)).length*3;
 score+=topics.filter(re=>re.test(text)&&re.test(body)).length*5;
 return {...n,score}
 }).sort((a,b)=>b.score-a.score).slice(0,3)
}
const supportSteps=()=>tr([
 ['Coordinate a time','Pick a day that works. Write down what you need to bring and how you will get there. Save a reminder in your calendar.'],
 ['Ask in your language','Try this message with a coordinator: “Could you help me understand this form in my language? I’d like to practice filling it out myself.”'],
 ['Prepare for the interview','Choose a job you want. Write down one task you did well, how you did it and the result. Say it out loud, then practice it with a mentor.'],
 ['Get connected','Ask for a laptop and charger together. At pickup, test the keyboard and Wi-Fi. Sign in with your own account and choose a private password.'],
 ['Try it on your own','Save your résumé as a PDF. Open a practice email to yourself, attach it, and check you can open the file. Repeat without the instructions.']
],[
 ['Coordina una cita','Elige un día. Anota qué debes llevar y cómo llegarás. Guarda un recordatorio en tu calendario.'],
 ['Pide ayuda en tu idioma','Practica este mensaje: “Could you help me understand this form in Spanish?” Significa “¿Me podría ayudar a entender este formulario en español?”'],
 ['Prepara una entrevista','Elige un puesto. Describe una tarea que hiciste bien, cómo la hiciste y el resultado. Practica con un mentor.'],
 ['Consigue una computadora','Pide una computadora con cargador. Prueba el teclado y la conexión. Usa tu propia cuenta y una contraseña privada.'],
 ['Practica por tu cuenta','Guarda tu currículum en PDF, adjúntalo a un correo y envíatelo. Ábrelo y vuelve a intentarlo sin instrucciones.']
])
function planFor(input){
 const t=norm(input),idx=infer(input),job=idx.includes(2),device=topics[0].test(t)||/phone|telefono/.test(t);
 if(job||device)idx.push(0,4);if(device)idx.push(3);if(!idx.length)idx.push(0,4)
 return [1,3,0,2,4].filter(i=>idx.includes(i)).map(i=>({i,work:job,device,ride:topics[5].test(t),food:topics[7].test(t),cook:topics[1].test(t)}))
}
function detailStep(s){
 if(s.custom)return [s.label,s.custom]
 if(s.i===3&&s.ride&&!s.device)return tr(['Plan your trip','Pick a public meeting point. Ask a coordinator about accessible travel options and confirm the return trip.'],['Organiza tu viaje','Elige un lugar público. Consulta las opciones accesibles y confirma el regreso.'])
 if(s.i===3&&!s.device)return tr(['Request an item','Describe what you need, which alternatives work and when you can collect it. Ask a coordinator to confirm availability.'],['Solicita un recurso','Describe lo que necesitas, tus alternativas y cuándo puedes recogerlo. Confirma la disponibilidad.'])
 if(s.i===4&&!s.work)return s.cook?tr(['Cook it together','Choose one affordable recipe. List the ingredients, practice with a helper, then try it solo.'],['Cocina en compañía','Elige una receta económica, practica con alguien y vuelve a hacerla por tu cuenta.']):tr(['Practice independently','Ask for a demonstration. Try each step yourself, write a short checklist, then use it to repeat the task alone.'],['Practica de forma independiente','Pide una demostración y escribe los pasos. Repite la tarea sin ayuda.'])
 return supportSteps()[s.i]
}
const example=()=>tr('I speak Spanish and need a job. I only have a phone. I want to learn how to apply on my own. I used to cook professionally.','Hablo español y busco trabajo. Solo tengo un teléfono. Quiero aprender a postularme por mi cuenta. Antes trabajaba en la cocina.')
const givePrompts=()=>tr(['I can help coordinate pickups on weekends.','I can translate English and Spanish.','I can practice interviews with job seekers.','I have a working laptop with a charger.','I can teach a cooking class in Spanish.'],['Puedo coordinar recogidas los fines de semana.','Puedo traducir inglés y español.','Puedo ayudar a practicar entrevistas.','Tengo una computadora con cargador.','Puedo enseñar una clase de cocina en español.'])
let aiReady=false
if(location.protocol.startsWith('http'))fetch('/api/status').then(r=>r.json()).then(s=>aiReady=s.claude===true).catch(()=>{})
async function getPlan(input,consent){
 let plan={steps:planFor(input),give:topics[1].test(norm(input))?4:infer(input).includes(1)?1:0,mode:'local'}
 if(consent){
  try{const res=await fetch('/api/plan',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({input,lang:es?'es':'en'}),signal:AbortSignal.timeout(18000)});if(!res.ok)throw Error()
  const data=await res.json();if(data.steps.length)return {...data,mode:'claude'}}catch{}
  plan.fallback=true
 }
 return plan
}
function encodeCal(s){return s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m)}
function calendar(name,time){
 let t=new Date(time),fmt=x=>x.toISOString().replace(/[:-]|\.\d{3}/g,'');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GiveAbility//Personal reminder//EN','BEGIN:VEVENT','UID:'+t.getTime()+'@giveability.local','DTSTAMP:'+fmt(new Date()),'DTSTART:'+fmt(t),'DTEND:'+fmt(new Date(t.getTime()+3600000)),'SUMMARY:'+encodeCal('GiveAbility · '+name),'END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
function download(name,mime,body){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([body],{type:mime}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
