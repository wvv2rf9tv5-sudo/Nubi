// Los premios se añaden después del catálogo histórico para conservar cada índice.
const prizes=[
 ['Perla de marea','🦪'],['Brújula del norte','🧭'],['Cristal polar','💎'],
 ['Corona de coral','🪸'],['Estrella fugaz','🌠'],['Lazo de amor','💝'],
 ['Rey del verano','🌻'],['Calabacita','🎃'],['Acebo de nieve','🎄'],['Velita feliz','🎂']
]
const traits=[
 ['Cariñosa','💗','¡Dame un abrazo!','mimos'],['Glotona','🍣','¿Compartimos sushi?','comidas'],
 ['Traviesa','🫧','¡Burbujas, porfa!','baños'],['Dormilona','💤','¡Cinco minutitos!','siestas'],['Juguetona','🎯','¿Echamos una partida?','juegos']
]
const routes=[['Bahía de nácar',1,12],['Islas de la niebla',3,45],['Cueva de cristal',6,110]]
const pals=[['Pipo','🐧',40],['Lúa','🦦',100],['Pinzas','🦀',180]]
const furniture=[
 ['Camas',['Menta','🌿',0,'#83decb'],['Nube','☁️',45,'#9ccfff'],['Real','👑',240,'#e0adff']],
 ['Muebles',['Butaca','🛋️',30],['Estantería','📚',60],['Piano','🎹',180]],
 ['Juguetes',['Pelota','⚽',12],['Osito','🧸',35],['Tren','🚂',75]],
 ['Adornos',['Flor','🌷',15],['Farol','🏮',50],['Bola de fiesta','🪩',150]]
]
const dateKey=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()
const today=()=>dateKey(new Date())
const trust=[0,25,100,300,750],levels=['Primeros pasos','Amistad','Confianza','Inseparables','Almas gemelas']
const rank=()=>trust.filter(n=>s.world.bond>=n).length-1
function newWorld(){
 return {trait:Math.floor(Math.random()*5),bond:0,log:[],stage:-1,day:0,chests:0,food:foods.map(()=>0),
  home:false,room:[1,0,0,0],bought:[1],friends:[],pal:-1,trip:null,visits:[0,0,0],events:[],play:0}
}
let prizeStart
function initRooms(world){
 world.currentRoom??=0
 world.extraRooms??=[]
 while(world.extraRooms.length<7)world.extraRooms.push([1,0,0,0])
 world.island??=islandState()
}
function setupWorld(){
 prizeStart=catalog.length
 prizes.forEach(([name,emoji],i)=>catalog.push([name,emoji,0,hat(emoji,['#ffbabc','#426aab','#89dff6','#ff827d','#6654b9','#e95382','#ffb737','#ed732f','#289a79','#d69eea'][i])]))
 s.world??=newWorld()
 initRooms(s.world)
 $('hub').onclick=()=>hub()
 $('friend').onclick=playPal
}
function remember(label){
 const w=s.world
 w.log.unshift({label,at:Date.now(),gear:[...s.gear],stage:phaseAt(s,Date.now()),pal:w.pal,home:w.home,name:s.name})
 w.log.length=Math.min(60,w.log.length)
}
function bond(action,points=2){
 const w=s.world,old=rank()
 w.bond+=points*(traits[w.trait][3]===action?2:1)
 if(rank()>old)remember(levels[rank()])
 if(action==='baños'&&s.counts.baths===1)remember('Mi primer baño')
 if(action==='comidas'&&s.counts.meals===1)remember('Mi primera comida')
}
function award(i){
 const id=prizeStart+i
 if(s.owned.includes(id))return ''
 s.owned.push(id)
 return ' · '+prizes[i].join(' ')
}
function festivals(){
 const key=today()%10000,birth=dateKey(new Date(s.born))%10000
 return [['San Valentín','10–16 feb',key>=210&&key<=216],['Verano','jun–ago',key>=601&&key<=831],
 ['Halloween','24–31 oct',key>=1024&&key<=1031],['Navidad','20 dic–6 ene',key>=1220||key<=106],
 ['Cumpleaños',new Date(s.born).toLocaleDateString('es',{month:'short',day:'numeric'}),key===birth&&Date.now()-s.born>300*DAY]]
}
function eventId(i){return i+'-'+(new Date().getFullYear()-(i===3&&today()%10000<107?1:0))}
const available=i=>festivals()[i][2]&&!s.world.events.includes(eventId(i))
function worldView(){
 resetDay()
 const w=s.world,phase=phaseAt(s,s.time)
 if(s.gender&&w.stage<phase){remember(w.stage<0?'¡Llegué a casa!':'Ya soy '+stages[phase].label);w.stage=phase}
 $('hub').classList.toggle('ready',w.day<today()||!!(w.trip&&w.trip.end<=Date.now())||festivals().some((_,i)=>available(i)))
 main.classList.toggle('indoors',w.home)
 if(w.home)interior(w.currentRoom)
 const journey=w.trip&&!w.home?String(w.trip.i):''
 main.classList.toggle('atSea',journey!=='')
 if($('voyage').dataset.route!==journey){
  $('voyage').dataset.route=journey
  $('voyage').innerHTML=journey? voyage(w.trip.i):''
 }
 $('friend').hidden=w.pal<0
 $('friend').textContent=pals[w.pal]?.[1]||''
 const now=new Date(),h=now.getHours(),block=Math.floor(h/3)
 const sky=h<6||h>=21?'Noche':h<9?'Amanecer':h>=18?'Atardecer':'Día'
 const weather=['Despejado','Lluvia','Despejado','Nieve','Despejado'][(today()*3+block*2)%5]
 const el=$('sky'),key=sky+' · '+weather
 if(el.dataset.key!==key){
  el.dataset.key=key;el.className=sky
  el.innerHTML=weather==='Despejado'?'':Array.from({length:24},(_,i)=>'<i style="left:'+(i*37%100)+'%;animation-delay:-'+i*.37+'s;animation-duration:'+(weather==='Nieve'?6+i%4:1+i%3*.2)+'s">'+(weather==='Nieve'?'❄':'╱')+'</i>').join('')
 }
}
function pageWorld(title,html='',back=backToWorld){
 panel.className='world'
 panel.innerHTML='<div class="line"><button id="backWorld">‹ Volver</button><strong>'+title+'</strong><button id="exitWorld" aria-label="Cerrar">×</button></div>'+html
 $('backWorld').hidden=!back
 $('backWorld').onclick=()=>back?.()
 $('exitWorld').onclick=()=>s.gender?panel.close():profile()
 panel.scrollTop=0
 if(!panel.open)panel.showModal()
}
function option(label,fn,disabled=false,parent=panel){
 const b=document.createElement('button')
 b.innerHTML=label;b.onclick=fn;b.disabled=disabled;parent.append(b)
 return b
}
let menuScroll=0
function backToWorld(){hub(menuScroll)}
function hub(scroll=0){
 closeTray();tick();resetDay()
 const w=s.world,a=island(),now=Date.now()
 const groups=[
  ['Hoy y progreso',[
   ['📋','Misiones',quests,a.claimed.length===3||dailyTasks().some(i=>a.tasks[i]>=tasks[i][1]&&!a.claimed.includes(i))],
   ['🎁','Premios',rewards,w.day<today()||a.wheel<today()||a.boxes.some(Boolean)||currentMonth()>a.month],
   ['🎉','Eventos',eventsPage,festivals().some((_,i)=>available(i))],
   ['🏆','Logros',()=>achievements(true),goals.some(ready)]]],
  ['Pesca y cocina',[
   ['🎣','Pescar',fishing],['🐠','Acuario',aquarium],
   ['🌱','Huerto',garden,a.plots.some(p=>p&&p.water&&p.end<=now)],['🥘','Cocina',kitchen]]],
  ['Explorar y conocer',[
   ['🗺️','Mapa',mapPage],['⛵','Viajes',trips,w.trip&&w.trip.end<=now],
   ['🐾','Mascotas',friends],['💌','Vecinos',neighbors]]],
  ['Casa y estilo',[
   ['🏡','Mi casa',house],['🛍️','Tienda',()=>shop(0,true)],['🎨','Pelajes',skinShop],['🏺','Colecciones',collections]]],
  ['Mi foca',[
   ['💞','Vínculo',heart],['📷','Álbum',album],['📊','Historial',historyPage],['☁️','Guardado',cloudPage]]]
 ]
 pageWorld('Mi mundo',baseInfo()+'<div class="mood">'+mood()[1]+' '+mood()[0]+' · '+traits[w.trait][0]+' · '+w.bond+' ♥</div>'+
  groups.map(([title],i)=>'<section><h3>'+title+'</h3><div class="destinations" id="group'+i+'"></div></section>').join(''),null)
 panel.className='world directory'
 groups.forEach(([,items],i)=>items.forEach(([icon,name,open,pending])=>{
  const button=option('<span aria-hidden="true">'+icon+'</span>'+name,()=>{
   menuScroll=panel.scrollTop
   open()
  },false,$('group'+i))
  if(pending){
   button.classList.add('pending')
   button.setAttribute('aria-label',name+' · para recoger')
  }
 }))
 panel.scrollTop=scroll
}
function heart(){
 const w=s.world,r=rank()
 pageWorld('Vínculo','<h2>'+levels[r]+'</h2><progress max="'+(trust[r+1]||750)+'" value="'+w.bond+'"></progress><p>'+w.bond+' ♥ '+(r<4?' · siguiente nivel a los '+trust[r+1]:' · nivel máximo')+'</p><p>Cuidarme nos une. Elige mi personalidad para ganar el doble de corazones con mi actividad favorita.</p>')
 traits.forEach(([name,emoji,,action],i)=>option(emoji+' '+name+' · '+action+(i===w.trait?' ✓':''),()=>{w.trait=i;render();heart()},i===w.trait))
 ;['Besitos','Baile feliz','Abrazo arcoíris','Lluvia de estrellas'].forEach((label,i)=>option(r>i?'💗 '+label:'🔒 '+label+' · '+trust[i+1]+' ♥',()=>{
  panel.close();if(s.sleep)return say('Zzz…')
  cuddle([1,4,5,7][i],innerWidth/2,innerHeight*.56)
  burst(innerWidth/2,innerHeight*.46,['💋','🎵','🌈','🌟'][i],14);say(['¡Muac!','¡Baila conmigo!','¡Mi persona favorita!','¡Juntos para siempre!'][i])
 },r<=i))
}
function dailyChest(){
 const w=s.world,next=w.chests+1
 panel.insertAdjacentHTML('beforeend','<h3>🎁 Cofre diario</h3><p>'+w.chests+' cofres abiertos · Un premio especial cada 7 cofres. Puedes saltarte días.</p><progress value="'+(w.chests%7|| (w.chests?7:0))+'" max="7"></progress><p>'+w.food.map((n,i)=>n?foods[i][1]+' × '+n:'').join(' ')+'</p>')
 option(w.day>=today()?'Vuelve mañana':'Abrir cofre',()=>{
  if(w.day>=today())return
  const i=1+Math.floor(Math.random()*8),cash=10+next%7*3
  w.chests++;w.day=today();w.food[i]++;s.coins+=cash
  const extra=next%7?'':award(next===7?3:4)||' · Bonus de 50 monedas'
  if(next>14&&next%7===0)s.coins+=50;render();rewards('+'+cash+' '+coin+' y '+foods[i][1]+' gratis en Comer'+extra)
 },w.day>=today())
}
const rooms=[
 ['Dormitorio','🌙','#a69bdd','#ffe3e9','#ba8e9e','🌙'],
 ['Salón','🛋️','#6cced0','#fff3cc','#dc9866','☀️'],
 ['Cocina','🍳','#fc9c88','#ffeec0','#c27854','🍊'],
 ['Sala de juegos','🎨','#8fafff','#bff4ef','#9c87d6','🪁'],
 ['Jardín','🌻','#aae7fc','#ecfcda','#82cb71','🌻'],
 ['Piscina','🏊','#58cfe3','#dcf8ff','#22adcd','🌴'],
 ['Gimnasio','🏋️','#b1b8ff','#e1e8ff','#5671af','🏅'],
 ['Baño','🛁','#94e8dc','#ebfffe','#75c8ea','🫧']
]
furniture[0].push(['Fresa','🍓',65,'#fe94a2'],['Panda','🐼',115,'#b3c5cd'],['Coral','🪸',155,'#ffb083'],['Galaxia','🪐',300,'#978bf0'],['Perla','🦪',420,'#fff2dc'],['Diamante','💎',750,'#80e5fd'])
furniture[1].push(['Tocador','🪞',50],['Televisión','📺',105],['Cocina','🍳',85],['Bañera','🛁',120],['Armario','🗄️',165],['Arcade','🕹️',360])
furniture[2].push(['Patito','🐥',18],['Cometa','🪁',32],['Puzzle','🧩',48],['Tambor','🥁',65],['Robot','🤖',155],['Cohete','🚀',240])
furniture[3].push(['Maceta','🪴',24],['Reloj','🕰️',55],['Cuadro','🖼️',80],['Luna','🌙',125],['Mariposa','🦋',165],['Aurora','🌈',350])
const layout=i=>i?s.world.extraRooms[i-1]:s.world.room
function interior(i){
 roomBody($('room'),i,layout(i),decor(i))
}
function house(i=s.world.currentRoom,category=0){
 const w=s.world,chosen=layout(i)
 pageWorld('Mi casa','<p>'+s.coins+' '+coin+' · Cada estancia conserva su decoración.</p><div id="roomList"></div><div id="roomTools"></div><div id="roomShop"></div>')
 const enter=()=>{w.currentRoom=i;w.home=true;render();panel.close()}
 rooms.forEach(([title,emoji],n)=>{
  const b=option(emoji+' '+title,()=>house(n,category),false,$('roomList'))
  b.setAttribute('aria-pressed',String(n===i))
 })
 option('Entrar · '+rooms[i][0],enter)
 option('🎨 Decorar y mover',()=>roomEditor(i))
 option('Usar la habitación',()=>{
  enter()
  if(s.sleep)return say('Zzz…')
  ;[()=>{s.napStart=s.v[3];s.sleep=true;render();say();playMusic()},aquarium,kitchen,arcade,garden,()=>instructions(11),()=>instructions(7),bath][i]()
 })
 option('Usar mis objetos',()=>{enter();useRoom(i)})
 if(w.home)option(w.trip?'⛵ Volver al barco':'🌊 Volver al mar',()=>{w.home=false;render();panel.close()})
 furniture.forEach(([name],n)=>{
  const b=option(name,()=>house(i,n),false,$('roomTools'))
  b.setAttribute('aria-pressed',String(category===n))
 })
 furniture[category].slice(1).forEach(([name,icon,price],j)=>{
  const id=category*10+j+1,owned=w.bought.includes(id),on=chosen[category]===j+1
  const label=on?(category?'Quitar':'En uso'):owned?'Usar':price+' '+coin
  const b=option('<strong>'+icon+'</strong>'+name+'<small>'+label+'</small>',()=>{
   if(!w.bought.includes(id)){if(s.coins<price)return;s.coins-=price;w.bought.push(id)}
   chosen[category]=on&&category?0:j+1;enter()
  },on&&!category||!owned&&s.coins<price,$('roomShop'))
  b.setAttribute('aria-pressed',String(on))
 })
}
function voyage(i){
 const [sky,water,land,accent]=[['#85dfe8','#0fabc9','#56bc9c','#ff8469'],['#bcbddc','#446f9b','#667599','#ecbb5e'],['#8079cf','#346bb6','#9ee9ff','#fd91bd']][i]
 return '<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="routeSky" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="#fff5ce"/></linearGradient></defs>'+
 '<rect width="400" height="800" fill="url(#routeSky)"/><circle fill="#fff5c9" cx="327" cy="298" r="44"/>'+
 '<path fill="'+land+'" d="M0 400V316L28 285L80 366L111 347L156 400M245 400L340 331L357 354L400 308V400"/>'+
 ['<path stroke="#885942" stroke-width="8" d="M44 344Q25 311 44 269" fill="none"/><path fill="#318467" d="M44 269Q8 239 2 287L41 274L17 310L48 275L82 300Q87 260 44 269"/>','<path stroke="#fff9" stroke-width="12" stroke-linecap="round" d="M-5 310H136M285 368H410M227 333H363"/>','<path fill="#defaff" d="M0 314L28 285L58 331L31 316L23 325L19 313M300 360L340 331L357 354L338 346L320 356"/>'][i]+
 '<rect y="390" width="400" height="410" fill="'+water+'"/>'+
 Array.from({length:18},(_,k)=>'<path d="M'+(k*97%400-20)+' '+(405+k*21)+'q22 9 44 0t44 0" fill="none" stroke="#fff6" stroke-width="4"/>').join('')+'</svg>'+
 '<svg class="sail" viewBox="0 0 400 370" fill="none" stroke="#664553" stroke-width="5" stroke-linejoin="round"><path d="M76 302V12" stroke="#86553d" stroke-width="10"/><path d="M77 12L152 29L77 50Z" fill="'+accent+'"/><path d="M69 61Q26 122 9 228L69 218Z" fill="#fff7d9"/><path d="M84 67L199 216L84 219Z" fill="#ffe5bf"/><path d="M84 119L105 94L132 129L84 173" stroke="none" fill="'+accent+'"/><path fill="#ae6447" d="M11 290Q187 316 389 290L348 350Q204 373 54 350Z"/><path stroke="#ffcd84" stroke-width="12" d="M15 292Q178 319 385 292"/><g fill="#79d9ee" stroke="#ffcf83">'+[98,166,234,302].map(x=>'<circle cx="'+x+'" cy="333" r="11"/>').join('')+'</g></svg><b>'+routes[i][0]+'</b>'
}
function friends(){
 const w=s.world
 pageWorld('Mascotas','<p>'+s.coins+' '+coin+' · Toca a tu acompañante para jugar juntos y ganar alegría cada 15 minutos.</p>')
 pals.forEach(([name,icon,cost],i)=>{
  const owned=w.friends.includes(i)
  option(icon+' '+name+(w.pal===i?' · Descansar':owned?' · Llamar':' · '+cost+' '+coin),()=>{
   if(!owned){if(s.coins<cost)return;s.coins-=cost;w.friends.push(i)}
   w.pal=w.pal===i?-1:i
   if(!owned)remember('Conocí a '+name)
   render();panel.close()
  },!owned&&cost>s.coins)
 })
}
function playPal(){
 if(s.sleep)return say('Zzz…')
 const w=s.world,r=$('friend').getBoundingClientRect()
 burst(r.left,r.top,'✨')
 if(Date.now()-w.play<15*MINUTE)return say('¡Qué bien juntos!')
 w.play=Date.now();bond('juegos');care(2,8,'¡Qué bien juntos! +8 ♥')
}
function trips(msg=''){
 const w=s.world,t=w.trip
 pageWorld('Viajes','<p>'+msg+'</p><p>Puedes seguir cuidándome en ruta. En la tercera visita a cada destino encuentras un accesorio para la tienda.</p>')
 if(t){
  const done=Date.now()>=t.end
  panel.insertAdjacentHTML('beforeend','<h2>⛵ '+routes[t.i][0]+'</h2><p>Regreso · '+new Date(t.end).toLocaleString('es')+'</p>')
  option(done?'Recoger botín':'Actualizar',()=>{
   if(w.trip!==t||Date.now()<t.end)return trips()
   const i=t.i,cash=routes[i][2]
   w.trip=null;s.coins+=cash;w.visits[i]++;w.food[i+2]++
   const extra=w.visits[i]>=3?award(i):''
   if(w.visits[i]===1||extra)remember(routes[i][0])
   bond('viaje',5);render();trips('+'+cash+' '+coin+' y '+foods[i+2][1]+extra)
  })
 }else routes.forEach(([name,h,cash],i)=>option(name+' · '+h+' h · '+cash+' '+coin+'<br><small>'+prizes[i].join(' ')+' · '+Math.min(3,w.visits[i])+'/3</small>',()=>{
  if(w.trip)return
  w.home=false;w.trip={i,end:Date.now()+h*HOUR};render();panel.close()
 }))
}
function eventsPage(msg=''){
 pageWorld('Eventos','<p>'+msg+'</p><p>Abre cada regalo en sus fechas. Tu accesorio se queda para siempre en Tienda. Incluye 50 monedas.</p>')
 festivals().forEach(([title,when],i)=>option(prizes[5+i][1]+' '+title+' · '+when+(available(i)?' · Abrir':s.world.events.includes(eventId(i))?' ✓':''),()=>{
  if(!available(i))return
  s.world.events.push(eventId(i));s.coins+=50
  const item=award(5+i);remember(title);render();eventsPage('+50 '+coin+item)
 },!available(i)))
}
function album(){
 pageWorld('Álbum','<p>Los últimos 60 recuerdos · '+s.world.log.length+' guardados</p>')
 option('📸 Guardar este momento',()=>{remember('Un día especial');render();album()})
 for(const m of s.world.log){
  const card=document.createElement('div')
  card.className='memory'
  paint(card,sceneIndex(m.gear[3]))
  card.innerHTML='<svg viewBox="-15 -42 375 290"><use href="#model"/>'+clothes(m.gear)+'</svg><span></span>'
  card.querySelector('span').textContent=(m.home?'🏡 ':'')+(pals[m.pal]?.[1]||'')+m.label+' · '+m.name+' · '+stages[m.stage].label+' · '+new Date(m.at).toLocaleDateString('es')
  panel.append(card)
 }
}
