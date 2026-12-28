// Progreso del archipiélago. Todo se guarda en la misma partida.
const catchList=[
 ['Sardina','🐟','Común'],['Gamba','🦐','Común'],['Salmón','🍣','Frecuente'],['Calamar','🦑','Frecuente'],
 ['Pulpo','🐙','Raro'],['Langosta','🦞','Raro'],['Pez globo','🐡','Épico'],['Pez sol','🐠','Legendario']
]
const seeds=[['Arroz','🌾',1],['Tomate','🍅',2],['Zanahoria','🥕',3],['Maíz','🌽',4],['Fresa','🍓',5],['Limón','🍋',6]]
const dishes=[['Sardinas al limón',0,5,0],['Gambas a la plancha',1,1,1],['Sushi de salmón',2,0,3],['Calamares con arroz',3,0,2],['Guiso marinero',4,2,7],['Langosta con maíz',5,3,6],['Tarta de fresa',-1,4,8]]
const plates=dishes.map(([name,fish],i)=>[name,['🐟','🍤','🍣','🍚','🍲','🦞','🍰'][i],18+i*5,10+i,5+i,0])
const islandData=[
 ['Muelle','⚓',1,14],['Isla del arroz','🌾',2,17],['Cumbre coral','🪸',4,8],['Isla del viento','🎈',7,23],['Bosque lunar','🍄',12,25],['Bahía estelar','🌌',20,13],['Mar de jade','🪷',35,28],['Templo perdido','🏛️',50,27],['Cabo boreal','💎',75,31],['Isla infinita','🌠',100,33]
]
const tasks=[['Mima a tu foca',4],['Pesca en el muelle',2],['Completa un baño',1],['Juega y puntúa',2],['Da de comer',2],['Riega un cultivo',1]]
const skins=[['Natural',''],['Albino','#ffffff','#fffefc','#d5edff'],['Galaxia','#c8bcff','#9862cd','#493d90'],['Oro','#fff9b8','#ffdb62','#d99333'],['Panda','#fff','#f8f6f7','#999eaa']]
const treasures=[
 ['Tiara del alba','🌞',12,'Legendario','#e78147'],['Diadema del cosmos','🌌',24,'Divino','#6640ca'],['Capucha fantasma','👻',0,'Secreto','#88b2d8'],
 ['Sombrero del viajero','🧭',7,'Legendario','#13858d'],['Corona de perlas','🦪',0,'Divino','#cc80cd'],['Rey del arrecife','🪸',0,'Secreto','#f76f77']
]
const areaNames=['Muelle','Huerto','Cocina','Mapa','Misiones','Premios','Colecciones','Pelajes','Historial','Vecinos','Acuario','Casa']
const emptySlots=n=>Array(n).fill(0)
function islandState(){
 return {xp:0,gems:0,rod:0,bait:0,bag:[1,0,0,0,0,0,0,0,0,0,0,0,1,1],caught:emptySlots(8),plots:[null,null,null],recipes:emptySlots(7),cooked:emptySlots(7),likes:emptySlots(9),skin:0,skins:[0],wheel:0,week:0,month:0,day:0,tasks:emptySlots(6),claimed:[],islands:[],collections:[],boxes:[1,0,0],trader:0,marketDay:0,active:-1,styles:[],decor:[],user:Array.from({length:16},()=>Math.floor(Math.random()*16).toString(16)).join(''),pals:[],received:[],sent:[],rally:0}
}
const island=()=>s.world.island
function validIslands(a){
 const count=x=>Number.isSafeInteger(x)&&x>=0
 const list=(arr,n)=>Array.isArray(arr)&&arr.length<=n&&arr.every(count)
 return a&&['xp','gems','bait','wheel','week','month','day','trader','marketDay','rally'].every(k=>count(a[k]))&&idx(a.rod,3)&&idx(a.skin,5)&&idx(a.active+1,islandData.length+1)&&
 [['bag',14],['caught',8],['recipes',7],['cooked',7],['likes',9],['tasks',6],['boxes',3]].every(([key,n])=>vector(a[key],n,count))&&
 vector(a.plots,3,p=>p===null||idx(p.seed,6)&&count(p.end)&&typeof p.water==='boolean')&&
 ['claimed','islands','collections','skins','styles'].every(k=>list(a[k],100))&&Array.isArray(a.decor)&&a.decor.length<=8&&a.decor.every(d=>!d||validDecor(d))&&
 /^[0-9a-f]{16}$/.test(a.user)&&Array.isArray(a.pals)&&a.pals.length<=12&&a.pals.every(validCard)&&['received','sent'].every(k=>Array.isArray(a[k])&&a[k].length<=100&&a[k].every(v=>typeof v==='string'&&v.length<48))
}
const level=()=>Math.min(100,1+Math.floor(island().xp/100))
const weekend=()=>[0,6].includes(new Date().getDay())
const currentMonth=()=>Math.max(0,Math.floor((Date.now()-s.born)/(30*DAY)))
function resetDay(){
 const a=island()
 if(a.day<today()){
  a.day=today();a.tasks=emptySlots(6);a.claimed=[]
  a.trader=Math.random()<.35?Date.now()+6*HOUR:0
 }
}
function earn(points,task=-1){
 resetDay()
 const a=island(),old=level()
 a.xp+=points
 if(task>=0)a.tasks[task]++
 if(level()>old){
  a.gems+=level()-old;a.boxes[level()%10===0?2:level()%5===0?1:0]++
  remember('Nivel '+level())
 }
}
function dailyTasks(){return [0,2,4].map((n,i)=>n+Math.floor(island().day/(i+1))%2)}
const baseInfo=()=>'<div class="xpLine">Nivel '+level()+' · '+island().gems+' 💎 · '+s.coins+' '+coin+'<progress max="100" value="'+(level()===100?100:island().xp%100)+'"></progress><small>'+(level()===100?'Nivel máximo':island().xp%100+' / 100 XP')+'</small></div>'
function islandPage(title,help='',msg=''){
 pageWorld(title,baseInfo()+(msg?'<p class="notice" role="status">'+msg+'</p>':'')+'<p>'+help+'</p>',explore)
}
function explore(){
 closeTray();tick()
 pageWorld('Archipiélago',baseInfo()+'<div id="atlas"></div>',hub)
 const sections=[fishing,garden,kitchen,mapPage,quests,rewards,collections,skinShop,historyPage,neighbors,aquarium,house]
 ;['🎣','🌱','🥘','🗺️','📋','🎡','🏺','🎨','📊','💌','🐠','🏡'].forEach((sym,i)=>option('<strong>'+sym+'</strong>'+areaNames[i],()=>sections[i](),false,$('atlas')))
}
function quests(msg=''){
 resetDay()
 const a=island(),ids=dailyTasks()
 islandPage('Misiones','Tres encargos diarios. Sube de nivel cada 100 XP para ganar una gema y un cofre.',msg)
 for(const i of ids){
  const [name,n]=tasks[i]
  option(name+' · '+Math.min(n,a.tasks[i])+'/'+n+'<br>'+(a.claimed.includes(i)?'✓':'20 XP · 10 '+coin),()=>{
   if(a.tasks[i]<n||a.claimed.includes(i)||a.day!==today())return quests()
   a.claimed.push(i);s.coins+=10;earn(20);render();quests('¡Encargo completado!')
  },a.tasks[i]<n||a.claimed.includes(i))
 }
 option('Premio del día · 3 💎 + cofre raro',()=>{
  if(a.claimed.length!==3||a.day!==today())return quests()
  a.gems+=3;a.boxes[1]++;a.claimed.push(9);render();quests('¡Día perfecto!')
 },a.claimed.length!==3)
}
function fishing(msg=''){
 const a=island(),price=[50,150][a.rod]
 islandPage('Muelle','Lanza y toca cuando el flotador se hunda. El cebo se usa automáticamente. Mejora la caña para encontrar peces raros.',msg)
 panel.insertAdjacentHTML('beforeend','<div class="lagoon" id="pool">⛵<span>🎣</span></div>')
 let bite=0,cast=0
 const hook=option('Lanzar · '+['Bambú','Coral','Titanio'][a.rod],()=>{
  const now=Date.now()
  if(!bite){
   if(s.sleep)return fishing('Despierta a tu foca para pescar.')
   cast=a.bait>0?1:0;a.bait-=cast;render()
   bite=now+900+Math.random()*2400
   hook.textContent='Espera…'
   trade.disabled=buy.disabled=true
   setTimeout(()=>{
    if(!hook.isConnected||!bite)return
    hook.textContent='¡Tira ahora!';$('pool').classList.add('bite')
    setTimeout(()=>{if(hook.isConnected&&bite)fishing('Se escapó. ¡Prueba otra vez!')},1450)
   },bite-now)
   return
  }
  const elapsed=now-bite;bite=0
  if(elapsed<0||elapsed>1450)return fishing('El pez se escapó.')
  const roll=Math.random()**(1/(1+a.rod*.45+cast*.4))
  const id=[.24,.46,.64,.78,.88,.95,.99,1].findIndex(x=>roll<x)
  a.caught[id]++;a.bag[id]++;earn(12,1);render()
  fishing('¡'+catchList[id].join(' · ')+'! +12 XP')
 })
 const trade=option(price?'Mejorar caña · '+price+' '+coin:'Caña al máximo',()=>{s.coins-=price;a.rod++;render();fishing()},!price||s.coins<price)
 const buy=option('Cebo × '+a.bait+' · Comprar 3 por 6 '+coin,()=>{s.coins-=6;a.bait+=3;render();fishing()},s.coins<6)
 option('Ver acuario',()=>aquarium())
}
function aquarium(){
 const a=island()
 islandPage('Acuario','Tu acuario conserva las ocho especies que descubras, incluso después de cocinar.')
 panel.insertAdjacentHTML('beforeend','<div class="tank">'+catchList.map((v,i)=>a.caught[i]?'<span style="top:'+(i*11+2)+'%;animation-delay:-'+i*1.3+'s">'+v[1]+'</span>':'').join('')+'</div><p>'+catchList.map((v,i)=>a.caught[i]?v.join(' · ')+' × '+a.caught[i]:'❔ '+v[2]).join('<br>')+'</p>')
 option('Ir a pescar',()=>fishing())
}
function garden(msg=''){
 const a=island()
 islandPage('Huerto','Planta gratis en tres parcelas. Riega una vez para iniciar el crecimiento. Las plantas crecen con el juego cerrado.',msg)
 a.plots.forEach((p,i)=>{
  const left=p?Math.ceil((p.end-Date.now())/MINUTE):0
  option((i+1)+' · '+(!p?'🟫 Plantar':seeds[p.seed][1]+' '+(!p.water?'💧 Regar':left>0?'Actualizar · '+left+' min':'Cosechar')),()=>{
   if(!p){
    pageWorld('Semillas','<p>Elige tu cultivo</p>',()=>garden())
    seeds.forEach(([name,emoji,h],seed)=>option(emoji+' '+name+' · '+h+' h',()=>{a.plots[i]={seed,end:0,water:false};render();garden()}))
    return
   }
   if(!p.water){p.water=true;p.end=Date.now()+seeds[p.seed][2]*HOUR;earn(5,5)}
   else if(p.end<=Date.now()){a.bag[8+p.seed]+=3;a.plots[i]=null;tally('harvest');earn(20);render();return garden('+3 '+seeds[p.seed][1]+' · +20 XP')}
   render();garden()
  })
 })
 option('Ir a la cocina',()=>kitchen())
}
function kitchen(msg=''){
 const a=island()
 islandPage('Cocina','Cada plato consume los ingredientes indicados. Se guarda como ración gratis en Comer. Descubre las siete recetas.',msg)
 dishes.forEach(([title,fish,crop,mealId],i)=>{
  const needed=fish<0?[8+crop]:[fish,8+crop],ok=needed.every(j=>a.bag[j])
  const label=needed.map(j=>[...catchList,...seeds][j][1]+' × '+a.bag[j]).join(' + ')
  option((a.recipes[i]||ok?title:'Receta secreta')+'<br>'+label+' → '+plates[i][1],()=>{
   if(!needed.every(j=>a.bag[j]))return
   needed.forEach(j=>a.bag[j]--);a.recipes[i]++;a.cooked[i]++;earn(25);render();kitchen(title+' · Disponible en Comer')
  },!ok)
 })
 if(a.cooked.some(Boolean)&&!s.sleep)option('Servir mis platos',()=>{panel.close();page=3;serve()})
 option('🎣 Pescar',()=>fishing());option('🌱 Cultivar',()=>garden())
}
function mapPage(msg=''){
 const a=island()
 islandPage('Mapa','Visita cada isla al alcanzar su nivel. La primera visita revela un tesoro. Vuelve al paisaje de la tienda cuando quieras.',msg)
 panel.insertAdjacentHTML('beforeend','<div id="map12"></div>')
 islandData.forEach(([name,sym,min],i)=>option(sym+' '+name+'<br><small>'+(level()<min?'🔒 Nivel '+min:a.active===i?'Aquí':a.islands.includes(i)?'Visitar':'Descubrir')+'</small>',()=>{
  if(!a.islands.includes(i)){
   return dig(i)
  }
  a.active=i;s.world.home=false;scene=-1;render();panel.close()
 },level()<min,$('map12')))
 option('Volver a mi paisaje',()=>{a.active=-1;scene=-1;render();panel.close()})
}
function dig(i){
 const a=island(),[name]=islandData[i],spot=Math.floor(Math.random()*9)
 pageWorld(name,'<p>Busca el tesoro escondido. Sigue explorando hasta encontrar la estrella.</p><div id="beach12"></div>',()=>mapPage())
 for(let j=0;j<9;j++){
  const b=option('🐚',()=>{
   if(j!==spot){b.textContent='🕳️';b.disabled=true;return}
   if(a.islands.includes(i))return
   a.active=i;s.world.home=false;scene=-1;a.islands.push(i);a.boxes[i%3]++;a.gems+=2;earn(15);remember(name);render()
   mapPage('⭐ '+name+' · +2 💎 y un cofre en Premios')
  },false,$('beach12'))
 }
}
function rewards(msg=''){
 const a=island(),month=currentMonth()
 islandPage('Premios','Un giro gratis al día. Los fines de semana, juega una partida con puntos para ganar un cofre épico.',msg)
 const prizes=['10 monedas','1 💎','Sushi','30 monedas','Cofre raro','2 💎']
 panel.insertAdjacentHTML('beforeend','<div id="spin12">🎡</div>')
 const spin=option(a.wheel>=today()?'Vuelve mañana':'Girar gratis',()=>{
  if(a.wheel>=today())return
  const i=Math.floor(Math.random()*6)
  a.wheel=today();[()=>s.coins+=10,()=>a.gems++,()=>s.world.food[3]++,()=>s.coins+=30,()=>a.boxes[1]++,()=>a.gems+=2][i]()
  render();spin.disabled=true;spin.textContent='¡'+prizes[i]+'!'
  $('spin12').animate([{transform:'rotate(0)'},{transform:'rotate('+(1080+i*60)+'deg)'}],{duration:930,easing:'ease-out'}).onfinish=()=>{if(spin.isConnected)rewards('Has ganado '+prizes[i])}
 },a.wheel>=today())
 ;['Común','Raro','Épico'].forEach((v,i)=>option('🎁 '+v+' × '+a.boxes[i],()=>{
  if(!a.boxes[i])return
  a.boxes[i]--;const n=[10,30,75][i];s.coins+=n;a.gems+=i;s.world.food[2+i*3]++;render();rewards('+'+n+' '+coin+' · +'+i+' 💎 · '+foods[2+i*3][1])
 },!a.boxes[i]))
 option('🎂 Cumplemes '+(a.month+1)+' · día '+(a.month+1)*30,()=>{
  if(month<=a.month)return
  a.month++;a.boxes[2]++;a.cooked[6]++;remember('Mi cumplemes '+a.month);render();rewards('🎂 ¡Felicidades! Una tarta y un cofre épico')
 },month<=a.month)
 option('Ver colecciones y tienda',()=>collections())
}
function weekendBonus(){
 const a=island(),date=new Date()
 date.setDate(date.getDate()-(date.getDay()===0?1:0))
 if(weekend()&&a.week<dateKey(date)){a.week=dateKey(date);a.boxes[2]++;return '<br>¡Fin de semana! +1 cofre épico'}
 return ''
}
function collections(msg=''){
 const a=island()
 islandPage('Colecciones','Los objetos especiales se equipan desde aquí. El mercader aparece algunos días durante seis horas.',msg)
 ;[['Peces',a.caught.filter(Boolean).length,8,5],['Recetas',a.recipes.filter(Boolean).length,7,4],['Islas',a.islands.length,10,2]].forEach(([name,n,total,reward],i)=>{
  option(name+' · '+n+'/'+total+' · '+treasures[reward][1],()=>{if(a.collections.includes(i)||n<total)return;a.collections.push(i);s.owned.push(rareStart+reward);render();collections('¡Colección completa! +'+treasures[reward][0])},n<total||a.collections.includes(i))
 })
 if(a.trader>Date.now()&&a.marketDay<today())option('🛒 Mercader · 3 💎 por 60 '+coin,()=>{
  if(a.trader<=Date.now()||a.marketDay>=today()||s.coins<60)return
  a.marketDay=today();s.coins-=60;a.gems+=3;render();collections('¡Intercambio completado!')
 },s.coins<60)
 if(a.trader>Date.now())panel.insertAdjacentHTML('beforeend','<p>🛒 Mercader presente hasta '+new Date(a.trader).toLocaleTimeString('es')+'</p>')
 treasures.forEach(([name,sym,cost,rarity],i)=>{
  const id=rareStart+i,owned=s.owned.includes(id),away=i===3&&a.trader<=Date.now()
  option(sym+' '+name+' · '+rarity+'<br>'+(owned?'Equipar':away?'Mercader ausente':cost?cost+' 💎':'Completa una colección'),()=>{
   if(!owned){if(a.gems<cost||!cost||away)return;a.gems-=cost;s.owned.push(id)}
   s.gear[0]=s.item=id;render();panel.close()
  },!owned&&(away||!cost||a.gems<cost))
 })
}
function skinShop(){
 const a=island()
 islandPage('Pelajes','Desbloquea un pelaje permanente con gemas. Puedes volver al natural en cualquier momento.')
 skins.forEach(([name,color],i)=>{
  const owned=a.skins.includes(i),cost=i*4
  option('<span style="color:'+(color||'#85b6c4')+';text-shadow:0 0 3px #425678">⬤</span> '+name+(owned?' · Usar':' · '+cost+' 💎'),()=>{
   if(!owned){if(a.gems<cost)return;a.gems-=cost;a.skins.push(i)}
   a.skin=i;currentCoat=null;render();panel.close()
  },a.skin===i||!owned&&a.gems<cost)
 })
}
function historyPage(){
 const a=island()
 islandPage('Historial','Días juntos · '+Math.max(0,Math.floor((Date.now()-s.born)/DAY))+'<br>Actividad favorita · '+traits[s.world.trait][3]+'<br>Plato favorito · '+foods[favorite()][0]+'<br>Ánimo · '+mood()[0])
 panel.insertAdjacentHTML('beforeend','<p>'+[['Mimos','pets'],['Baños','baths'],['Comidas','meals'],['Partidas','games'],['Monedas ganadas','earned'],['Saltos','jumps'],['Cosechas','harvest']].map(([label,key])=>label+' · '+(s.counts[key]||0)).join('<br>')+'<br>Peces · '+a.caught.reduce((n,v)=>n+v,0)+'<br>XP · '+a.xp+'</p>')
}
const finishes=[
 ['Pared',['Original',''],['Menta','#b5fae0'],['Lavanda','#d7cbff'],['Melocotón','#ffc4ac']],
 ['Suelo',['Original',''],['Madera','#a87c59'],['Mármol','#daebfc'],['Rosa','#f8a7bb']],
 ['Ventana',['Original',''],['Mar','🌊'],['Bosque','🌲'],['Estrellas','🌠']]
]
function makeDecor(){return {pos:[[14,81],[15,56],[84,78],[85,36]],theme:[0,0,0],dark:false}}
function validDecor(d){
 return d&&vector(d.pos,4,p=>vector(p,2,x=>numberIn(x,0,100)))&&vector(d.theme,3,x=>idx(x,4))&&typeof d.dark==='boolean'
}
function decor(i){return island().decor[i]??=makeDecor()}
function roomBody(el,i,chosen,d,mini=false){
 const [title,,top,wall,floor,symbol]=rooms[i],skin=d.theme.map((j,k)=>finishes[k][j+1][1])
 el.style.setProperty('--wall',skin[0]||wall);el.style.setProperty('--trim',top);el.style.setProperty('--floor',skin[1]||floor)
 el.classList.toggle('dark12',d.dark)
 el.innerHTML=chosen.map((n,k)=>'<span class="piece" style="left:'+d.pos[k][0]+'%;top:'+d.pos[k][1]+'%">'+(n?furniture[k][n][1]:'')+'</span>').join('')+
 '<div class="port">'+(skin[2]||symbol)+'</div><div class="roomTitle">'+title+'</div>'
 if(!mini)main.style.setProperty('--bed',furniture[0][chosen[0]][3])
}
function roomEditor(i,k=0){
 const a=island(),d=decor(i)
 pageWorld(rooms[i][0],'<p>Arrastra los objetos en la maqueta. Los cambios se guardan al soltar.</p><div id="dollhouse" class="miniRoom"></div><p>'+s.coins+' '+coin+'</p><div id="roomTools"></div>',()=>house(i))
 const el=$('dollhouse')
 roomBody(el,i,layout(i),d,true)
 el.querySelectorAll('.piece').forEach((piece,j)=>{
  let pointer
  piece.onpointerdown=e=>{if(e.isPrimary){pointer=e.pointerId;piece.setPointerCapture(pointer)}}
  piece.onpointermove=e=>{
   if(pointer!==e.pointerId)return
   const r=el.getBoundingClientRect()
   d.pos[j]=[limit(Math.round((e.clientX-r.left)*100/r.width),8,92),limit(Math.round((e.clientY-r.top)*100/r.height),10,90)]
   piece.style.left=d.pos[j][0]+'%';piece.style.top=d.pos[j][1]+'%'
  }
  piece.onlostpointercapture=()=>{pointer=null;render()}
 })
 finishes.forEach(([name],j)=>option(name,()=>roomEditor(i,j),j===k,$('roomTools')))
 finishes[k].slice(1).forEach(([name],j)=>{
  const id=k*10+j,owned=!j||a.styles.includes(id),price=j*30
  option(name+(owned?'':' · '+price+' '+coin),()=>{
   if(!owned){s.coins-=price;a.styles.push(id)}
   d.theme[k]=j;render();roomEditor(i,k)
  },d.theme[k]===j||!owned&&s.coins<price)
 })
 option(d.dark?'💡 Encender':'🌙 Apagar',()=>{d.dark=!d.dark;render();roomEditor(i,k)})
 option('Restablecer posiciones',()=>{d.pos=makeDecor().pos;render();roomEditor(i,k)})
}
function useRoom(i){
 const chosen=layout(i)
 if(s.sleep)return say('Zzz…')
 if(!chosen[1]&&!chosen[2]){
  $('seal').animate([{transform:'none'},{transform:'scale(1.08,.77)'},{transform:'none'}],{duration:1200})
  return say('¡Me acurruco!')
 }
 const n=chosen[2]&&(!chosen[1]||Math.random()<.5)?2:1,el=$('room').children[n],r=el.getBoundingClientRect(),p=pet.getBoundingClientRect()
 const dx=(r.left+r.width/2-p.left-p.width/2)*.55,dy=(r.top-p.top)*.5
 $('seal').animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) rotate(10deg)'},{transform:'none'}],{duration:1200})
 el.animate([{scale:1},{scale:1.55,rotate:'30deg'},{scale:1}],{duration:1100})
 burst(r.left,r.top,'⭐');say('¡Me encanta '+furniture[n][chosen[n]][0]+'!')
}
function favorite(){
 const likes=island().likes
 return Math.max(...likes)?likes.indexOf(Math.max(...likes)):s.world.trait%9
}
function mood(){
 if(s.sleep)return ['Soñando','💤']
 if(s.sick)return ['Asustada','🥺']
 if(s.v[0]<20)return ['Enfadada','😤']
 if(s.v[2]<35)return ['Aburrida','🥱']
 if(s.v[2]>85)return ['Emocionada','🤩']
 if(s.world.bond>=25)return ['Cariñosa','🥰']
 return ['Curiosa','👀']
}
let lastCall=-1000
async function chirp(i){
 if(!musicOn||!window.AudioContext&&!window.webkitAudioContext||performance.now()-lastCall<550)return
 lastCall=performance.now()
 try{
  playMusic()
  if(!buffers.has('seal'))buffers.set('seal',fetch('./foca.mp3').then(r=>r.arrayBuffer()).then(b=>context.decodeAudioData(b)))
  const data=await buffers.get('seal')
  if(!musicOn||document.hidden)return
  const node=context.createBufferSource();node.buffer=data;node.connect(musicGain)
  node.start(0,[.02,.7,1.12][i],[.55,.25,.75][i])
 }catch{buffers.delete('seal')}
}
function idle(){
 if(panel.open||session||!tray.hidden||!s.gender||stroke||document.hidden)return
 if(s.sleep){say('💭 '+['🐟','🎂','🌌','⚽','🧸'][Math.floor(Math.random()*5)]);return}
 if(s.world.home&&Math.random()<.28)return useRoom(s.world.currentRoom)
 const n=Math.floor(Math.random()*5)
 const poses=['scale(1.05,.86)','rotate(-8deg) translateY(-4%)','rotate(5deg)','translateX(5%) rotate(4deg)','translateY(-12%)']
 const seal=$('seal')
 seal.animate([{transform:'none'},{transform:poses[n]},{transform:'none'}],{duration:n===1?290:840,iterations:n===2?3:1})
 if(n===0||n===1){
  main.classList.add('yawn')
  setTimeout(()=>main.classList.remove('yawn'),n===0?810:280)
 }
 if(n===2)$('flippers').animate([{transform:'none'},{transform:'translateY(-26px)'},{transform:'none'}],{duration:310,iterations:5})
 if(n===3)lookAt(Math.random()<.5?-6:6,1)
 if(n===1)chirp(1)
 if(n===4)burst(innerWidth/2,innerHeight*.6,'⚽',2)
 say(['¡Buaaa! 🥱','¡Achís!','¡Qué cosquillas!','¿Qué hay ahí?','¡A jugar!'][n])
}
let glance
function lookAt(x,y){
 $('open').setAttribute('transform','translate('+x+' '+y+')')
 clearTimeout(glance);glance=setTimeout(()=>$('open').removeAttribute('transform'),950)
}
function followFinger(e){
 if(panel.open||session||s.sleep)return
 const r=pet.getBoundingClientRect()
 lookAt(limit((e.clientX-r.left-r.width/2)/25,-6,6),limit((e.clientY-r.top-r.height/2)/35,-4,4))
}
let rareStart
function archipelagoSetup(){
 rareStart=catalog.length
 treasures.forEach(([title,sym,,type,color])=>catalog.push([title,sym,0,'<g class="sparkHat">'+glow(hat(sym,color,true))+'</g>']))
 document.addEventListener('pointermove',followFinger,{passive:true})
 document.addEventListener('pointerdown',followFinger,{passive:true})
 setInterval(idle,12800)
}
function validCard(c){
 return c&&typeof c.id==='string'&&/^[a-f0-9]{16}$/.test(c.id)&&typeof c.name==='string'&&c.name.length<=30&&idx(c.room,8)&&validDecor(c.decor)&&vector(c.items,4,(n,i)=>idx(n,10)&&(i||n>0))&&vector(c.best,16,n=>Number.isSafeInteger(n)&&n>=0)&&idx(c.level-1,100)&&idx(c.skin,5)&&['m','f'].includes(c.gender)
}
function myCard(){
 const i=s.world.currentRoom
 return {id:island().user,name:s.name,room:i,decor:decor(i),items:layout(i),best:s.best,level:level(),skin:island().skin,gender:s.gender}
}
function neighbors(msg=''){
 const a=island()
 islandPage('Vecinos','Intercambia postales para visitar la última habitación compartida, comparar récords y jugar por turnos. Solo incluyen nombre, aspecto, nivel, habitación, récords y código de jugador.',msg)
 option('💌 Crear postal',()=>postcard())
 panel.insertAdjacentHTML('beforeend','<textarea id="post" placeholder="Pega aquí el código de la postal" aria-label="Código de postal"></textarea>')
 option('Abrir postal',()=>openPost($('post').value.trim()))
 a.pals.forEach(c=>{const b=option('',()=>visit(c));b.textContent='🏡 '+c.name+' · Nivel '+c.level})
}
function postcard(to='',kind='',value=0){
 const data=JSON.stringify({card:myCard(),to,kind,value,day:today()})
 const code='NUBI12-'+to64(new TextEncoder().encode(data))
 pageWorld('Mi postal','<p>Envíala por tu cuenta. Para actualizar la visita, comparte una postal nueva. La postal no contiene tu partida ni claves.</p><textarea id="post" readonly aria-label="Postal"></textarea>',()=>neighbors())
 $('post').value=code
 option('Copiar',async()=>{try{await navigator.clipboard.writeText(code);$('post').value='¡Copiado!';setTimeout(()=>{if($('post'))$('post').value=code},750)}catch{$('post').select()}})
 if(navigator.share)option('Compartir',()=>navigator.share({text:code}).catch(()=>{}))
}
function openPost(code){
 const a=island()
 try{
  if(!code.startsWith('NUBI12-')||code.length>4500)throw Error()
  const {card,to,kind,value,day}=JSON.parse(new TextDecoder().decode(un64(code.slice(7))))
  if(!validCard(card)||card.id===a.user||to&&to!==a.user||!Number.isInteger(day)||!idx(value,10000)||!['','gift','ball'].includes(kind))throw Error()
  const clean={id:card.id,name:card.name,room:card.room,items:card.items,level:card.level,skin:card.skin,gender:card.gender,best:card.best,decor:{pos:card.decor.pos,theme:card.decor.theme,dark:card.decor.dark}}
  const key=card.id+'-'+day
  let msg='Visita actualizada'
  if(kind==='gift'&&to===a.user&&day===today()&&!a.received.includes(key)){
   s.world.food[3]++;a.received.push(key);a.received=a.received.slice(-60);msg='¡Un sushi de regalo en Comer!'
  }else if(kind==='gift')msg='Regalo ya recogido o caducado'
  a.pals=[clean,...a.pals.filter(c=>c.id!==card.id)].slice(0,12)
  render();visit(clean,msg,kind==='ball'?value:0)
 }catch{neighbors('Comprueba el código y el destinatario. Usa una postal de otra foca.')}
}
function visit(c,msg='',passes=0){
 const a=island(),key=c.id+'-'+today()
 pageWorld('Visita','<h3 id="guest"></h3><div class="miniRoom" id="dollhouse"></div><p>'+msg+'</p>',()=>neighbors())
 $('guest').textContent=c.name+' · Nivel '+c.level
 const el=$('dollhouse');roomBody(el,c.room,c.items,c.decor,true)
 el.insertAdjacentHTML('beforeend','<div class="duo"><svg viewBox="0 0 360 245"><use href="#model"/></svg><i>🏐</i><svg viewBox="0 0 360 245" style="filter:hue-rotate('+((c.skin*44)+(c.gender==='m'?110:0))+'deg)"><use href="#model"/></svg></div>')
 option('🏐 Devolver pase · '+passes,()=>{
  const ball=el.querySelector('i')
  ball.animate([{transform:'translate(-75px,15px)'},{transform:'translate(0,-50px)'},{transform:'translate(75px,15px)'}],{duration:800})
  a.rally=Math.max(a.rally,passes+1);render();setTimeout(()=>{if(el.isConnected)postcard(c.id,'ball',Math.min(9999,passes+1))},850)
 })
 option(a.sent.includes(key)?'Reenviar regalo':'🎁 Regalar sushi · 3 '+coin,()=>{
  if(!a.sent.includes(key)){s.coins-=3;a.sent.push(key);a.sent=a.sent.slice(-60);render()}
  postcard(c.id,'gift')
 },!a.sent.includes(key)&&s.coins<3)
 panel.insertAdjacentHTML('beforeend','<p>Devuelve la pelota enviando la nueva postal. El regalo se puede recoger hoy una vez. Puedes reenviarlo gratis.</p><h3>Récords · tú / visita</h3>'+games.map((v,i)=>'<p>'+v[1]+' · '+s.best[i]+' / '+c.best[i]+'</p>').join(''))
 option('Olvidar visita',()=>{a.pals=a.pals.filter(p=>p.id!==c.id);render();neighbors()})
}
