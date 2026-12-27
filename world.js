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
function setupWorld(){
 prizeStart=catalog.length
 for(const [name,emoji] of prizes)catalog.push([name,emoji,0,'<g transform="rotate(-12 152 28)"><ellipse cx="153" cy="27" rx="43" ry="12" fill="#ffda75"/><text x="153" y="33" text-anchor="middle" stroke="none" font-size="61">'+emoji+'</text></g>'])
 s.world??=newWorld()
 $('hub').onclick=hub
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
 const w=s.world,phase=phaseAt(s,s.time)
 if(s.gender&&w.stage<phase){remember(w.stage<0?'¡Llegué a casa!':'Ya soy '+stages[phase].label);w.stage=phase}
 $('hub').classList.toggle('ready',w.day<today()||!!(w.trip&&w.trip.end<=Date.now())||festivals().some((_,i)=>available(i)))
 main.classList.toggle('indoors',w.home)
 const room=w.room.map((n,i)=>furniture[i][n])
 if(w.home){
  main.style.setProperty('--bed',room[0][3])
  $('room').innerHTML=room.map((item,i)=>'<span>'+(w.room[i]?item[1]:'')+'</span>').join('')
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
function pageWorld(title,html='',back=hub){
 panel.className='world'
 panel.innerHTML='<div class="line"><button id="backWorld">‹ Volver</button><strong>'+title+'</strong><button id="exitWorld" aria-label="Cerrar">×</button></div>'+html
 $('backWorld').hidden=!back
 $('backWorld').onclick=back
 $('exitWorld').onclick=()=>s.gender?panel.close():profile()
 panel.scrollTop=0
 if(!panel.open)panel.showModal()
}
function option(label,fn,disabled=false,parent=panel){
 const b=document.createElement('button')
 b.innerHTML=label;b.onclick=fn;b.disabled=disabled;parent.append(b)
 return b
}
function hub(){
 closeTray();tick()
 const w=s.world
 pageWorld('Mi mundo','<p>'+traits[w.trait][1]+' '+traits[w.trait][0]+' · '+levels[rank()]+' · '+w.bond+' ♥</p><div id="tiles"></div><small>'+performanceSky()+'</small>',null)
 ;[['🎁',w.day<today()?'Abrir cofre':'Cofre diario',chest],['💞','Vínculo',heart],['🏡','Mi casa',house],['🐾','Amigos',friends],['⛵',w.trip?(Date.now()>=w.trip.end?'Recoger botín':'En ruta'):'Expediciones',trips],['🎉',festivals().some((_,i)=>available(i))?'¡Hay regalo!':'Eventos',eventsPage],['📷','Álbum',album],['☁️','Guardado',cloudPage]].forEach(([emoji,name,fn])=>option('<span>'+emoji+'</span>'+name,()=>fn(),false,$('tiles')))
}
function performanceSky(){return (s.world.home?'Fuera · ':'')+$('sky').dataset.key}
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
function chest(msg=''){
 const w=s.world,next=w.chests+1
 pageWorld('Cofre diario','<div class="big">🎁</div><p>'+msg+'</p><p>'+w.chests+' cofres abiertos · Un premio especial cada 7 cofres. Puedes saltarte días.</p><progress value="'+(w.chests%7|| (w.chests?7:0))+'" max="7"></progress><p>'+w.food.map((n,i)=>n?foods[i][1]+' × '+n:'').join(' ')+'</p>')
 option(w.day>=today()?'Vuelve mañana':'Abrir cofre',()=>{
  if(w.day>=today())return
  const i=1+Math.floor(Math.random()*8),cash=10+next%7*3
  w.chests++;w.day=today();w.food[i]++;s.coins+=cash
  const extra=next%7?'':award(next===7?3:4)||' · Bonus de 50 monedas'
  if(next>14&&next%7===0)s.coins+=50;render();chest('+'+cash+' '+coin+' y '+foods[i][1]+' gratis en Comer'+extra)
 },w.day>=today())
}
function house(){
 const w=s.world
 pageWorld('Mi casa','<p>'+s.coins+' '+coin+' · Al decorar entras en casa.</p>')
 option(w.home?'🌊 Volver al mar':'🏡 Entrar en casa',()=>{w.home=!w.home;render();panel.close()})
 furniture.forEach(([title,...list],i)=>{
  panel.insertAdjacentHTML('beforeend','<h3>'+title+'</h3>')
  list.forEach(([name,icon,price],j)=>{
   const id=i*10+j+1,owned=w.bought.includes(id),on=w.room[i]===j+1
   option(icon+' '+name+(on?(i?' · Quitar':' ✓'):owned?' · Usar':' · '+price+' '+coin),()=>{
    if(!owned){if(s.coins<price)return;s.coins-=price;w.bought.push(id)}
    w.home=true;w.room[i]=on&&i?0:j+1;render();panel.close()
   },on&&!i||!owned&&s.coins<price)
  })
 })
}
function friends(){
 const w=s.world
 pageWorld('Amigos','<p>'+s.coins+' '+coin+' · Toca a tu acompañante para jugar juntos y ganar alegría cada 15 minutos.</p>')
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
 pageWorld('Expediciones','<p>'+msg+'</p><p>Puedes seguir cuidándome en ruta. En la tercera visita a cada destino encuentras un accesorio para la tienda.</p>')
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
  w.trip={i,end:Date.now()+h*HOUR};render();trips()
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
  paint(card,m.gear[3]-27)
  card.innerHTML='<svg viewBox="-15 -42 375 290"><use href="#model"/>'+clothes(m.gear)+'</svg><span></span>'
  card.querySelector('span').textContent=(m.home?'🏡 ':'')+(pals[m.pal]?.[1]||'')+m.label+' · '+m.name+' · '+stages[m.stage].label+' · '+new Date(m.at).toLocaleDateString('es')
  panel.append(card)
 }
}
