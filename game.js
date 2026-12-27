const $=id=>document.getElementById(id),pet=$('pet'),panel=$('panel'),arena=$('arena')
let s={name:'Nubi',v:[72,86,61,80],coins:25,time:Date.now(),sleep:false,owned:[0],item:0}
try{Object.assign(s,JSON.parse(localStorage.nubi1))}catch{}
const art=[
'<path fill="#66cff9" d="M37 24L48 13V38L37 29Q17 46 3 26Q16 4 37 24Z"/><path fill="#299bd1" d="M19 15Q31 3 32 19M18 36Q30 46 31 34"/><path fill="none" d="M19 16Q26 26 19 36"/><circle cx="13" cy="24" r="1.5"/>',
'<rect x="4" y="18" width="40" height="23" rx="9" fill="#ff91b5" transform="rotate(-12 24 30)"/><path d="M13 29l18 -4" stroke="white"/><g fill="#d6fcff"><circle cx="15" cy="13" r="7"/><circle cx="29" cy="7" r="4"/><circle cx="40" cy="13" r="3"/></g>',
'<circle cx="25" cy="25" r="21" fill="white"/><path fill="#ff748c" d="M7 14Q23 3 38 9Q29 20 24 24Q10 19 7 14M5 32L24 24Q26 39 35 43Q14 52 5 32"/><path fill="#49c6fd" d="M24 24L45 18Q50 30 40 39Z"/><circle cx="24" cy="24" r="5" fill="#ffdf60"/>',
'<path fill="#ffda59" d="M30 4A21 21 0 1 0 46 33Q17 35 30 4Z"/><path fill="#fffbca" d="M39 6L42 13 48 16 42 19 39 26 36 19 30 16 36 13Z"/>',
'<path fill="#ff6686" d="M25 44C-19 18 13 -4 25 14C37 -4 69 18 25 44Z"/>',
'<path fill="#ffdb4f" d="M28 2L8 29H23L20 48 43 20H29Z"/>',
'<circle cx="25" cy="25" r="22" fill="#ffc33b" stroke="#d58323"/><circle cx="25" cy="25" r="17" fill="#ffdf61" stroke="#fff499"/><path fill="#efa022" stroke="none" d="M25 9L30 19 41 21 33 29 35 40 25 34 15 40 17 29 9 21 20 19Z"/>']
const icon=n=>'<svg viewBox="0 0 50 50" stroke="#294969" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">'+art[n]+'</svg>'
const colors=['#ffad49','#42c1ed','#ff668c','#9973ee'],labels=['Comida','Higiene','Alegría','Energía']
$('stats').innerHTML=labels.map((v,i)=>'<article>'+icon([0,1,4,5][i])+v+'<i><em style="background:'+colors[i]+'"></em></i></article>').join('')
const outfits=['','<path fill="#ff728f" d="M214 45Q184 5 184 45T214 45Q251 16 245 54T214 45"/><circle cx="214" cy="45" r="10" fill="#ffacbc"/>','<path fill="#ffce46" d="M120 45L108 8 140 26 158 2 178 26 208 8 198 45Z"/><circle cx="158" cy="29" r="7" fill="#ff7895"/>','<path fill="#76e0bc" d="M65 70Q100 -15 205 26L199 44Q133 31 65 70Z"/><circle cx="120" cy="14" r="13" fill="white"/>']
const main=document.querySelector('main'),tray=$('tray'),footer=document.querySelector('footer')
const scenes=[
 ['Bahía polar','❄️',0,'#65ccfa','#d5faff','#50cde6','#88e4fa','#defaff','❄️',''],
 ['Playa coral','🏝️',25,'#4fc8fc','#fffac7','#19bdbc','#77f5d6','#ffe2a3','🐚','🌴'],
 ['Atardecer','🌅',40,'#ce85da','#ffd68a','#ed907d','#bf82bb','#ffd4b6','✨','🌺'],
 ['Aurora','🌌',65,'#304588','#62e7cc','#255b99','#74b1de','#bfdcff','✦','🌲'],
 ['Lago de loto','🪷',45,'#9bdece','#fffbcf','#38aea3','#9ddc88','#cef0c2','🪷','🎋'],
 ['Noche lunar','🌙',60,'#192956','#706bba','#365692','#927ecf','#dedafb','⭐','🌲'],
 ['Sakura','🌸',55,'#eeadce','#ffebdb','#7c9bd8','#f6bfd7','#fff2f5','🌸','🌳'],
 ['Volcán','🌋',80,'#eb704e','#ffbe65','#744f73','#b78384','#f6c493','🔥','🌋']
]
function paint(el,n){
 const [,,,a,b,c,d,ground]=scenes[n]
 el.style.background='linear-gradient('+a+','+b+' 49%,'+c+' 49%,'+d+' 69%,'+ground+' 69%)'
}
function landscape(n){
 const [,,,,,,,ground,flake,edge]=scenes[n]
 const moon=n===5,night=moon||n===3
 let html='<svg viewBox="0 0 400 800" preserveAspectRatio="none">'
 if(n===3)html+='<path d="M-20 240 Q100 320 180 220 T430 193" stroke="#90ffaf" stroke-width="46" opacity=".42" fill="none"/>'
 if(n)html+='<circle cx="308" cy="'+(n===2?365:240)+'" r="37" fill="#fff4b1"/>'+(moon?'<circle cx="296" cy="228" r="34" fill="#4d508c"/>':'')+
 '<path fill="#355781" opacity=".45" d="M0 400V325L78 376 119 364 203 403 290 383 342 342 400 326V405Z"/>'+
 '<path d="M0 425h92m220 10h70M35 458h77m224 35h72M0 512h78" stroke="#ffffff85" stroke-linecap="round" stroke-width="5"/>'+
 '<path fill="'+ground+'" d="M0 523Q200 575 400 523V800H0Z"/>'
 if(n===12)html+='<g class="magic" fill="#93fbff" stroke="#fff" stroke-width="2"><path d="M0 400L14 275 43 314 63 233 90 340 117 313 139 400Z M400 400L383 264 352 315 337 212 310 329 287 304 268 400Z"/></g>'
 if(n===13)html+='<g class="magic"><ellipse cx="308" cy="240" rx="76" ry="15" fill="none" stroke="#ffc2ef" stroke-width="7" transform="rotate(-25 308 240)"/><path d="M25 180L147 295M56 157L133 224M5 234L79 297" stroke="#abffff" stroke-width="3" stroke-linecap="round"/></g>'
 html+='</svg>'
 if(edge)html+='<span style="left:-6%;top:36%;font-size:min(21vw,13dvh)">'+edge+'</span><span style="right:-4%;top:39%;font-size:min(15vw,9dvh)">'+edge+'</span>'
 for(let i=0;i<12;i++)html+='<span style="left:'+((i*37+3)%97)+'%;top:'+((n===1||n===4?66:21)+i*13%(n===1||n===4?15:night?23:46))+'%;font-size:'+(10+i%4*3)+'px;color:white;opacity:.76;animation-delay:-'+i*.43+'s">'+flake+'</span>'
 return html
}
const stamp=(symbol,x,y,size,angle=0)=>'<text text-anchor="middle" transform="translate('+x+' '+y+') rotate('+angle+')" font-size="'+size+'" stroke="none">'+symbol+'</text>'
const catalog=[
 ['Nada','—',0,''],['Lazo','🎀',15,outfits[1]],['Corona','👑',50,outfits[2]],['Gorro','🧢',30,outfits[3]],
 ...[['Margarita','🌼',12],['Hechicera','🎩',45],['Fresita','🍓',22],['Capitana','⛵',36],['Fiesta','🥳',32],['Ranita','🐸',27],['Helado','🍦',28],['Mariposa','🦋',38],['Exploradora','👒',42],['Estrella','⭐',25],['Unicornio','🦄',75]].map(([name,sym,p],i)=>[name,sym,p,stamp(sym,i%2?158:217,i%2?42:66,i%2?72:51,i%2?0:20)]),
 ['Sin gafas','—',0,''],
 ...[['Rosa','🩷',16,'#ea5993'],['Sol','🕶️',24,'#243047'],['Océano','💎',34,'#247ddd'],['Oro','✨',45,'#daa52d']].map(([name,sym,p,color],i)=>[name,sym,p,'<g stroke="'+color+'" stroke-width="5" fill="'+color+'" fill-opacity="'+(i===1?.83:.15)+'"><path d="M74 105L49 96M240 105L265 96M135 107Q157 96 179 107" fill="none"/><circle cx="105" cy="111" r="30"/><circle cx="209" cy="111" r="30"/></g>']),
 ['Sin collar','—',0,''],
 ...[['Perla','🫧',15],['Corazón','💗',24],['Concha','🐚',28],['Pajarita','🎀',30],['Medalla','🥇',50],['Cristal','💎',60]].map(([name,sym,p],i)=>[name,sym,p,'<path d="M81 167Q157 205 234 167" fill="none" stroke="'+['#a7def0','#fa819b','#f4be90','#9864bc','#e6b148','#6599db'][i]+'" stroke-width="7"/>'+stamp(sym,157,203,39)]),
 ...scenes
]
// Las primeras 35 referencias son las de la tienda original.
const slots=['Cabeza','Gafas','Cuello','Paisajes','Míticas']
const groups=[[...Array(15).keys()],[15,16,17,18,19],[20,21,22,23,24,25,26],[27,28,29,30,31,32,33,34],[]]
const special=new Map()
function addItem(slot,item,goal){
 const id=catalog.push(item)-1
 groups[goal?4:slot].push(id)
 if(goal)special.set(id,{slot,goal})
}
for(const [scene,goal] of [
 [['Arrecife','🐠',95,'#49d7f0','#188fbc','#1278a7','#184577','#f4e0b0','🫧','🪸']],
 [['Dulcelandia','🍭',130,'#a78dff','#ffdbef','#ff9ac4','#ffc489','#fff0e1','🍬','🍭']],
 [['Bambusal','🐼',155,'#97dec6','#f6f7cb','#1ab9a8','#8cd47b','#deefaa','🍃','🎍']],
 [['Fiordos','🏔️',190,'#396ab1','#ffbe95','#736bc2','#458db6','#e8eefc','❄️','🏔️']],
 [['Palacio de cristal','🏰',1800,'#26215b','#6d79e7','#82ecfa','#7b8ade','#b4e8ff','💎','🏰'],'wealth'],
 [['Vía Láctea','🪐',3500,'#130d38','#643398','#34376c','#592595','#a690dd','✦','🪐'],'master']
]){
 scenes.push(scene);addItem(3,scene,goal)
}
const hat=(symbol,color)=>'<path d="M75 48Q94 -5 167 4T239 49Q161 26 75 48Z" fill="'+color+'"/><path d="M75 49Q156 24 239 49" stroke="white" stroke-width="8" fill="none"/>'+stamp(symbol,158,36,33)
for(const [name,icon,price,color] of [['Marinero','⚓',85,'#89b9fa'],['Pirata','☠️',115,'#453f62'],['Abeja','🐝',140,'#ffcb41'],['Sandía','🍉',160,'#71dcb1'],['Café','☕',185,'#c38d74']])addItem(0,[name,icon,price,hat(icon,color)])
const shades=(color,accent)=>'<g stroke="'+color+'" stroke-width="6"><path fill="none" d="M46 97L72 106M139 105Q157 95 175 105M242 106L268 97"/>'+[105,209].map(x=>'<g transform="translate('+x+' 110)"><rect x="-33" y="-25" width="66" height="50" rx="14" fill="'+accent+'" fill-opacity=".36"/><path d="M-21 -10l6 -6m1 14 12 -12" stroke="white" stroke-width="4"/></g>').join('')+'</g>'
for(const [name,sym,p,a,b] of [['Menta','🌱',90,'#1c9a8d','#bbfedd'],['Lila','🔮',125,'#8353ae','#ce93ff'],['Fuego','🔥',170,'#df4425','#ff8e1c']])addItem(1,[name,sym,p,shades(a,b)])
const scarf=(a,b)=>'<path d="M205 179l47 28 -21 19 -38 -40" fill="'+a+'"/><path d="M76 155Q156 192 239 155L236 181Q156 221 78 181Z" fill="'+a+'"/><path d="M82 170Q157 206 233 170" fill="none" stroke="'+b+'" stroke-width="8" stroke-dasharray="14 9"/>'
for(const [name,sym,p,a,b] of [['Caramelo','🧣',75,'#e85066','#fff3ed'],['Limón','🍋',110,'#ffca35','#6cb775'],['Lavanda','🪻',125,'#ae7df0','#ffe2fc'],['Atlántico','⚓',185,'#375aa5','#76e5fa']])addItem(2,[name,sym,p,scarf(a,b)])
const glow=svg=>'<g class="magic">'+svg+'</g>'
addItem(0,['Reina del mar','🧜‍♀️',650,glow('<path d="M108 43L98 3 133 23 157 -7 181 23 215 3 205 43Z" fill="#58e1d7" stroke="#766cc7"/>'+stamp('🐚',157,39,42)+stamp('✨',220,25,32))],'bath50')
addItem(1,['Supernova','🌠',900,glow(shades('#49349c','#ce8bff')+stamp('⭐',74,97,32)+stamp('⭐',239,97,32)+stamp('✨',258,81,22))],'surf')
addItem(2,['Fénix','🐦‍🔥',1200,glow(scarf('#e44835','#ffdb5c')+stamp('🔥',157,207,48)+stamp('🔥',75,182,32)+stamp('🔥',239,182,32))],'wins')
addItem(0,['Dragón astral','🐉',2400,glow('<path fill="#bc99ff" d="M86 51Q46 21 75 -12Q79 19 124 22L151 36ZM228 51Q268 21 239 -12Q235 19 190 22L163 36Z"/><path fill="#503891" d="M85 44Q155 -8 230 44L157 60Z"/>'+stamp('💎',157,57,51)+stamp('✦',85,23,30)+stamp('✦',227,23,30))],'legend')
groups[4].sort((a,b)=>catalog[a][2]-catalog[b][2])
s.counts??={}
s.claimed??=[]
s.flavors??=[]
s.best??=[0,0,0,0]
const tally=(key,n=1)=>s.counts[key]=(s.counts[key]||0)+n
const goals=[]
function goal(id,icon,name,task,target,prize,read){
 goals.push({id,icon,name,task,target,prize,read:typeof read==='function'?read:()=>s.counts[read]||0})
}
goal('bath1','🫧','Primer chapuzón','Completa un baño',1,5,'baths')
goal('bath10','🧽','Como una patena','Completa 10 baños',10,20,'baths')
goal('bath50','🚿','Espuma de mar','Completa 50 baños',50,75,'baths')
goal('bath100','💦','Brillo polar','Completa 100 baños',100,125,'baths')
goal('snack','🐟','Buen provecho','Da de comer 10 veces',10,15,'meals')
goal('meals','🍽️','Chef de la bahía','Da de comer 75 veces',75,100,'meals')
goal('taste','🍱','Menú completo','Prueba los 9 alimentos',9,35,()=>s.flavors.length)
goal('pets','💗','Muchos mimos','Da 25 mimos',25,15,'pets')
goal('hugs','💕','Amistad polar','Da 250 mimos',250,65,'pets')
goal('sleep','🌙','Dulces sueños','Duerme hasta recuperar 30 de energía en 10 siestas',10,40,'naps')
goal('all','🌟','Día perfecto','Lleva las cuatro barras al 90 % a la vez',1,35,'perfect')
goal('first','🎮','Rompehielos','Puntúa en los 4 juegos',4,25,()=>s.best.filter(v=>v>0).length)
goal('fish','🎣','Red de plata','Consigue 20 puntos en una pesca',20,35,()=>s.best[0])
goal('pairs','🐚','Memoria de delfín','Encuentra las 6 parejas en una partida',6,30,()=>s.best[1]/3)
goal('echo','🎵','Oído polar','Supera 6 rondas de Eco polar seguidas',6,45,()=>s.best[2]/4)
goal('surf','🏄','Estrella del surf','Atrapa 200 estrellas en Surf',200,80,'stars')
goal('plays','🕹️','Una más','Termina 25 partidas con puntos',25,50,'games')
goal('wins','🏅','Sin rival','Termina 50 partidas con 12 puntos o más',50,100,'wins')
goal('legend','🏆','Leyenda del hielo','Termina 150 partidas con puntos',150,200,'games')
goal('wealth','🪙','Tesoro hundido','Gana 2000 monedas jugando',2000,150,'earned')
goal('closet','🎀','Mi armario','Compra 10 artículos',10,40,()=>s.owned.length-4)
goal('travel','🌍','Trotamundos','Compra 7 paisajes',7,70,()=>s.owned.filter(i=>i>27&&i<27+scenes.length).length)
goal('rare','💎','Colección real','Compra 3 piezas míticas',3,175,()=>s.owned.filter(i=>special.has(i)).length)
const complete=g=>g.read()>=g.target
const earnedTotal=()=>goals.slice(0,-1).filter(complete).length
goal('master','🌌','Hasta las estrellas','Completa 21 de los otros 23 logros',21,250,earnedTotal)
const unlocked=id=>!special.has(id)||complete(goals.find(g=>g.id===special.get(id).goal))
const ready=g=>complete(g)&&!s.claimed.includes(g.id)
function claim(g){
 if(!ready(g))return
 s.claimed.push(g.id);s.coins+=g.prize;render()
}
function badges(){
 const pending=goals.filter(ready).length
 $('trophies').classList.toggle('ready',pending>0)
 $('trophies').setAttribute('aria-label','Logros'+(pending?', '+pending+' premios disponibles':''))
}
function achievements(){
 closeTray()
 panel.className='achievements'
 panel.innerHTML='<div class="line"><strong>🏆 Logros</strong><button id="leaveGoals">Cerrar</button></div><div class="line summary"><span id="totals"></span><button id="claimAll"></button></div><div id="tasks"></div>'
 $('leaveGoals').onclick=()=>panel.close()
 function draw(){
  const list=$('tasks'),scroll=list.scrollTop
  const total=goals.filter(ready).reduce((a,g)=>a+g.prize,0)
  $('totals').textContent=goals.filter(complete).length+' / '+goals.length+' · '+s.coins+' 🪙'
  $('claimAll').disabled=!total
  $('claimAll').textContent=total?'Cobrar '+total+' 🪙':'Al día ✓'
  list.replaceChildren()
  const rank=g=>ready(g)?0:complete(g)?2:1
  for(const g of goals.slice().sort((a,b)=>rank(a)-rank(b))){
   const row=document.createElement('div'),count=Math.min(g.target,g.read())
   row.className='task'+(complete(g)?' done':'')
   const prize=[...special].find(([id,item])=>item.goal===g.id)
   row.innerHTML='<span>'+g.icon+'</span><div><strong>'+g.name+'</strong><small>'+g.task+'</small><progress max="'+g.target+'" value="'+count+'"></progress><small>'+count+' / '+g.target+(prize?' · 💎 '+catalog[prize[0]][0]:'')+'</small></div><button></button>'
   let b=row.querySelector('button')
   b.disabled=!ready(g);b.textContent=s.claimed.includes(g.id)?'✓':(ready(g)?'Cobrar ':'')+g.prize+' 🪙'
   b.onclick=()=>{claim(g);draw()}
   list.append(row)
  }
  list.scrollTop=scroll
 }
 $('claimAll').onclick=()=>{goals.forEach(claim);draw()}
 draw();panel.showModal()
}
$('trophies').onclick=achievements
s.gear??=[s.item,15,20,27]
s.owned=[...new Set([...s.owned,0,15,20,27])]
function clothes(gear){return '<g stroke="#355671" stroke-width="3.5" stroke-linejoin="round">'+gear.slice(0,3).map(i=>catalog[i][3]).join('')+'</g>'}
let scene=-1
function render(){
 if(!panel.open||!$('gender'))coat(s.gender||'f')
 if(s.v.every(v=>v>=90))s.counts.perfect=1
 badges()
 document.body.classList.toggle('sleep',s.sleep)
 $('name').textContent=s.name;pet.setAttribute('aria-label','Acariciar a '+s.name)
 $('shop').innerHTML=icon(6)+s.coins+'<b>+</b>'
 $('wear').innerHTML=clothes(s.gear)
 const n=s.gear[3]-27
 if(scene!==n){
  scene=n;paint(main,n);$('weather').innerHTML=landscape(n)
  for(const id of ['ice','land','cloud'])$(id).style.display=n?'none':''
 }
 document.querySelectorAll('#stats em').forEach((el,i)=>{
  let card=el.closest('article'),low=s.v[i]<20
  card.classList.toggle('low',low);main.classList.toggle('low'+i,low)
  el.style.width=s.v[i]+'%'
  if(!card.querySelector('small'))el.parentNode.insertAdjacentHTML('beforebegin','<small></small>')
  card.querySelector('small').textContent=' '+Math.floor(s.v[i])+'%'
 })
 $('bell').classList.toggle('warn',s.v.some(x=>x<20)||!!s.syncError)
 if(footer.dataset.sleep!==String(s.sleep)){
  footer.dataset.sleep=s.sleep
  footer.innerHTML=['Comer','Baño','Jugar',s.sleep?'Despertar':'Dormir'].map((a,i)=>'<button style="background:'+['#ffda82','#93edff','#ffacc0','#ccbcff'][i]+'">'+icon(i)+a+'</button>').join('')
 }
 try{localStorage.nubi1=JSON.stringify(s)}catch{}
 updateAlerts(s)
}
function tick(){
 let t=Math.max(0,Date.now()-s.time)/60000;s.time=Date.now()
 s.v=s.v.map((v,i)=>Math.min(100,Math.max(0,v-t*rates(s.sleep)[i])))
 render()
}
let timeout
const needs=['¡Tengo hambre!','¿Me das un baño?','Necesito mimos…','¡Qué sueño!']
function say(msg){
 clearTimeout(timeout)
 $('msg').innerHTML=msg||(s.sleep?'Zzz… ☾':Math.min(...s.v)<20?needs[s.v.indexOf(Math.min(...s.v))]:'¡Hola! <b>♥</b>')
 if(msg)timeout=setTimeout(()=>say(),2600)
}
let reaction
function care(i,n,msg){
 s.v[i]=Math.min(100,s.v[i]+n);render();say(msg)
 clearTimeout(reaction);pet.classList.add('happy');reaction=setTimeout(()=>pet.classList.remove('happy'),800)
}
function burst(x,y,symbol,count=6){
 for(let i=0;i<count;i++){
  const el=document.createElement('span')
  el.className='spark';el.textContent=symbol
  el.style.left=x-16+'px';el.style.top=y-20+'px';main.append(el)
  const dx=(Math.random()-.5)*155,dy=50+Math.random()*90
  el.animate([{transform:'scale(.3)'},{transform:'translate('+dx/2+'px,-'+dy/2+'px) scale(1)',opacity:1},{transform:'translate('+dx+'px,-'+dy+'px) scale(.7)',opacity:0}],{duration:900,delay:55*i,fill:'both'}).onfinish=()=>el.remove()
 }
}
const cuddles=[
 ['¡Otra cosquilla!','💗','rotate(-8deg)','rotate(8deg)'],
 ['¡Qué gustito!','✨','scale(1.09,.86)','scale(.97,1.05)'],
 ['¡Te quiero!','💕','translateY(-13%) rotate(5deg)','translateY(-4%) rotate(-5deg)'],
 ['¡Besito!','💋','scale(1.12)','scale(1.06)'],
 ['¡Qué suave!','🌸','skewX(7deg)','skewX(-7deg)']
]
let stroke,pose
function cuddle(n,x,y){
 if(s.sleep)return say('Zzz…')
 const [phrase,sym,a,b]=cuddles[n]
 tally('pets');care(2,n===4?10:5,phrase);burst(x,y,sym)
 pose?.cancel();pose=$('seal').animate(['none',a,b,a,'none'].map(transform=>({transform})),{duration:730,easing:'ease-in-out'})
}
pet.onpointerdown=e=>{
 if(!tray.hidden||!e.isPrimary)return
 pet.setPointerCapture(e.pointerId);stroke={x:e.clientX,y:e.clientY,d:0,id:e.pointerId}
}
pet.onpointermove=e=>{
 if(stroke?.id!==e.pointerId)return
 const d=Math.hypot(stroke.x-e.clientX,stroke.y-e.clientY)
 if(d>22){stroke.d+=d;stroke.x=e.clientX;stroke.y=e.clientY;if(!s.sleep)burst(e.clientX,e.clientY,'💗',1)}
}
pet.onpointercancel=()=>stroke=null
pet.onpointerup=e=>{
 if(stroke?.id!==e.pointerId)return
 let r=pet.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 cuddle(stroke.d>45?4:y<.34?1:x>.76?2:y>.68?0:3,e.clientX,e.clientY);stroke=null
}
pet.onclick=e=>{if(!e.detail&&tray.hidden){let r=pet.getBoundingClientRect();cuddle(2,r.left+r.width/2,r.top+60)}}
function menu(title,items){
 panel.innerHTML='<h2>'+title+'</h2>'
 for(let [label,action] of [...items,['Cerrar',()=>{}]]){
 let b=document.createElement('button');b.innerHTML=label;b.onclick=()=>{panel.close();action()};panel.append(b)}
 panel.showModal()
}
$('name').onclick=profile
function shop(tab=0){
 let pick=tab===4?groups[4][0]:s.gear[tab]
 const slot=()=>special.get(pick)?.slot??tab
 panel.className='store'
 panel.innerHTML='<div class="line"><strong>Tienda</strong><span id="bank"></span><button id="exit">Cerrar</button></div><div id="preview"><div class="backdrop"></div><svg viewBox="0 0 360 245"><use href="#model"/><g id="test"></g></svg></div><nav></nav><div class="grid"></div><div id="requirement"></div><button id="buy"></button>'
 $('exit').onclick=()=>panel.close()
 const grid=panel.querySelector('.grid')
 slots.forEach((v,i)=>{
  let b=document.createElement('button');b.textContent=v;b.classList.toggle('chosen',tab===i);b.onclick=()=>shop(i);panel.querySelector('nav').append(b)
 })
 function preview(){
  const gear=s.gear.slice();gear[slot()]=pick
  const scene=gear[3]-27,owned=s.owned.includes(pick),price=catalog[pick][2],using=pick===s.gear[slot()]
  $('bank').textContent='🪙 '+s.coins
  $('test').innerHTML=clothes(gear)
  paint($('preview'),scene);panel.querySelector('.backdrop').innerHTML=landscape(scene)
  for(const b of grid.children){
   const id=Number(b.dataset.id)
   b.classList.toggle('pick',id===pick)
   b.querySelector('small').textContent=s.gear.includes(id)?'En uso':s.owned.includes(id)?'En propiedad':(unlocked(id)?'':'🔒 ')+catalog[id][2]+' 🪙'
  }
  const locked=!owned&&!unlocked(pick)
  if(tab===4){
   const g=goals.find(g=>g.id===special.get(pick).goal)
   $('requirement').textContent=locked?'🔒 '+g.task+' · '+g.read()+'/'+g.target:'✓ '+g.name+' · '+slots[slot()]
  }
  $('buy').textContent=using?'En uso ✓':locked?'Ver logros':owned?'Usar':price>s.coins?'Faltan '+(price-s.coins)+' monedas':'Comprar y usar · '+price+' 🪙'
  $('buy').disabled=using||(!locked&&!owned&&price>s.coins)
 }
 for(const i of groups[tab]){
  const [name,symbol]=catalog[i],b=document.createElement('button')
  b.dataset.id=i;b.innerHTML='<span>'+symbol+'</span>'+name+'<small></small>'
  b.onclick=()=>{pick=i;preview()};grid.append(b)
 }
 $('buy').onclick=()=>{
  if(!s.owned.includes(pick)){
   if(!unlocked(pick)){panel.close();achievements();return}
   if(s.coins<catalog[pick][2])return
   s.coins-=catalog[pick][2];s.owned.push(pick)
  }
  s.gear[slot()]=pick;s.item=s.gear[0];render();preview();say('¡Me encanta!')
 }
 preview();if(!panel.open)panel.showModal()
}
panel.addEventListener('close',()=>{if(!panel.open)panel.className=''})
$('shop').onclick=()=>{closeTray();shop()}
const foods=[
 ['Sardina','🐟',10,0,0,0],['Gambita','🦐',15,3,0,2],['Calamar','🦑',20,0,6,4],
 ['Sushi','🍣',25,8,2,6],['Cangrejo','🦀',30,4,10,8],['Salmón','🍱',38,6,13,11],
 ['Langosta','🦞',44,16,6,14],['Paella','🥘',55,12,17,18],['Festín','🍲',70,20,25,25]
]
let page=0,drag
function closeTray(){
 endBath()
 cancelDrag();tray.hidden=true;main.classList.remove('feeding')
}
function serve(){
 main.classList.add('feeding');tray.hidden=false
 tray.innerHTML='<div class="line"><button aria-label="Anterior">‹</button><strong>Menú '+(page+1)+'/3 · '+s.coins+' 🪙</strong><button aria-label="Siguiente">›</button><button>Cerrar</button></div><p id="hint">Mantén pulsado y arrastra hasta mi boca</p><div class="foods"></div>'
 tray.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{cancelDrag();if(i===2)return closeTray();page=(page+(i?1:2))%3;serve()})
 foods.slice(page*3,page*3+3).forEach(food=>{
  const [name,sym,f,j,e,c]=food,b=document.createElement('button')
  b.innerHTML='<span>'+sym+'</span>'+name+'<small>🐟+'+f+' ♥+'+j+' ⚡+'+e+'</small><b>'+(c?c+' 🪙':'Gratis')+'</b>'
  b.onpointerdown=ev=>{
   if(!ev.isPrimary||drag)return
   if(c>s.coins){$('hint').textContent='Faltan monedas. ¡Pesca o elige la sardina!';return}
   if(s.v[0]>=99.9&&(!j||s.v[2]>=99.9)&&(!e||s.v[3]>=99.9)){$('hint').textContent=s.gender==='m'?'¡Ya estoy lleno!':'¡Ya estoy llena!';return}
   b.setPointerCapture(ev.pointerId)
   drag={id:ev.pointerId,b,food,x:ev.clientX,y:ev.clientY}
   b.classList.add('held')
   drag.timer=setTimeout(()=>{
    const bite=document.createElement('div');bite.id='bite';bite.textContent=sym;main.append(bite)
    main.classList.add('target');$('hint').textContent='¡Suelta en la boca!';moveFood()
   },180)
  }
  b.onpointermove=ev=>{if(drag?.id===ev.pointerId){drag.x=ev.clientX;drag.y=ev.clientY;moveFood()}}
  b.onpointerup=ev=>{
   if(drag?.id!==ev.pointerId)return
   drag.x=ev.clientX;drag.y=ev.clientY
   const ok=moveFood();cancelDrag()
   if(!ok){$('hint').textContent='Mantén pulsado y suelta en la boca';return}
   tick();if(s.coins<c)return
   tally('meals');if(!s.flavors.includes(name))s.flavors.push(name);s.coins-=c;s.v[2]=Math.min(100,s.v[2]+j);s.v[3]=Math.min(100,s.v[3]+e)
   closeTray();care(0,f,'¡Ñam! +'+f+' de comida');burst(ev.clientX,ev.clientY,'✨')
   $('seal').animate([{transform:'scale(1)'},{transform:'scale(1.05,.94)'},{transform:'scale(1)'}],{iterations:3,duration:280})
  }
  b.onpointercancel=b.onlostpointercapture=ev=>{if(drag?.id===ev.pointerId)cancelDrag()}
  b.onclick=ev=>{if(ev.detail===0&&ev.pointerType!=='touch'&&ev.pointerType!=='mouse')menu('¿Dar '+name+'?',[['Sí',()=>{if(c<=s.coins){tally('meals');if(!s.flavors.includes(name))s.flavors.push(name);s.coins-=c;s.v[2]=Math.min(100,s.v[2]+j);s.v[3]=Math.min(100,s.v[3]+e);closeTray();care(0,f,'¡Ñam!')}}]])}
  tray.querySelector('.foods').append(b)
 })
}
function moveFood(){
 if(!drag||!$('bite'))return false
 let {x,y}=drag,r=$('mouth').getBoundingClientRect()
 const near=Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)<Math.max(38,r.width*1.6)
 $('bite').style.left=x+'px';$('bite').style.top=y+'px';$('mouth').style.stroke=near?'#7affb8':'white'
 return near
}
function cancelDrag(){
 clearTimeout(drag?.timer);drag?.b.classList.remove('held');drag=null
 $('bite')?.remove();main.classList.remove('target')
}
window.addEventListener('blur',cancelDrag)
$('bell').onclick=()=>{closeTray();tick();alertsPanel()}
document.querySelector('footer').onclick=e=>{
 let i=[...e.currentTarget.children].indexOf(e.target.closest('button'));if(i<0)return
 tick()
 if(i===3){
  if(!s.sleep)s.napStart=s.v[3]
  else if(s.v[3]-s.napStart>=30)tally('naps')
  s.sleep=!s.sleep;render();say(s.sleep?'Zzz… ☾':'¡Buenos días!');return}
 if(s.sleep)return say('¡Despiértame primero!')
 if(i===0)serve()
 if(i===1)bath()
 if(i===2)arcade()
}
// Perfil. Se conserva el pelaje original hasta la primera elección.
const coats={
 f:['#fffbf6','#ffe2df','#dbabc8','#ff96ac','<path fill="#ed8399" d="M75 81C51 65 74 56 77 67C83 54 100 69 75 81Z"/><circle cx="238" cy="69" r="6" fill="#ef97af"/>'],
 m:['#f5feff','#cde9f9','#81adcf','#f3b4b1','<path d="M126 26Q156 10 191 26L168 29 153 43 149 28Z"/><ellipse cx="227" cy="65" rx="11" ry="7"/><circle cx="242" cy="77" r="5"/>']
}
let currentCoat=null
function coat(kind){
 if(currentCoat===kind)return
 currentCoat=kind
 const palette=coats[kind]||['#fffefa','#fffdf8','#c5dded','#ffb5bc','']
 document.querySelectorAll('#fur stop').forEach((el,i)=>el.setAttribute('stop-color',palette[i]))
 $('cheeks').setAttribute('fill',palette[3])
 $('coatDetail').innerHTML=palette[4]
}
function profile(){
 closeTray()
 const first=!coats[s.gender]
 let kind=first?null:s.gender
 panel.className='profile'
 panel.innerHTML='<h2>'+(first?'¡Hola! ¿Cómo me llamo?':'Mi foquita')+'</h2><label>Nombre<input id="nick" placeholder="Escribe un nombre" maxlength="10" autocomplete="off" required></label><svg class="portrait" viewBox="0 0 360 245"><use href="#model"/></svg><strong>Género</strong><div id="gender"><button data-kind="f">♀ Hembra</button><button data-kind="m">♂ Macho</button></div><p id="description" aria-live="polite"></p><button id="cancel">Cancelar</button><button class="primary" id="save">'+(first?'Empezar a jugar':'Guardar')+'</button>'
 $('nick').value=first&&s.name==='Nubi'?'':s.name
 $('cancel').hidden=first
 function draw(){
  coat(kind||'f')
  $('description').textContent=kind==='m'?'Pelaje azul glaciar con motas':kind==='f'?'Pelaje rosa perla con un corazón':'Elige hembra o macho para empezar'
  for(const b of $('gender').children)b.setAttribute('aria-pressed',String(kind===b.dataset.kind))
  $('save').disabled=!kind||!$('nick').value.trim()
 }
 $('nick').oninput=draw
 for(const b of $('gender').children)b.onclick=()=>{kind=b.dataset.kind;draw()}
 $('save').onclick=()=>{
  const name=$('nick').value.trim()
  if(!kind||!name)return
  s.gender=kind;s.name=name
  panel.close();render();say(first?'¡Vamos a jugar! ♥':'¡Así me gusta! ♥')
 }
 $('cancel').onclick=()=>panel.close()
 panel.oncancel=e=>{if(first)e.preventDefault()}
 panel.addEventListener('close',()=>{panel.oncancel=null;coat(s.gender)},{once:true})
 draw();panel.showModal()
}
// Baño por zonas, en coordenadas relativas al cuerpo.
const patches=[[24,36],[44,23],[62,36],[34,75],[58,75]]
let wash=null
function bath(){
 closeTray();tray.hidden=false;main.classList.add('feeding','bathing')
 const layer=document.createElement('div')
 layer.id='foam';pet.append(layer)
 patches.forEach(([x,y])=>{
  const spot=document.createElement('span')
  spot.style.left=x+'%';spot.style.top=y+'%';layer.append(spot)
 })
 wash={layer,phase:0,done:new Set(),id:null}
 tray.innerHTML='<div class="line"><strong id="step"></strong><button id="leave">Cerrar</button></div><p id="hint"></p><div id="progress"><div></div></div><button id="tool"></button>'
 $('leave').onclick=closeTray
 const tool=$('tool')
 bathStep()
 tool.onpointerdown=e=>{
  if(!e.isPrimary||wash.id!==null)return
  tool.setPointerCapture(e.pointerId)
  wash.id=e.pointerId;wash.x=e.clientX;wash.y=e.clientY
   const obj=document.createElement('div')
   obj.id='washTool';obj.textContent=wash.phase?'🚿':'🧽'
   main.append(obj);wash.obj=obj;moveBath()
 }
 tool.onpointermove=e=>{
  if(wash?.id!==e.pointerId)return
  wash.x=e.clientX;wash.y=e.clientY;moveBath()
 }
 tool.onpointerup=tool.onpointercancel=tool.onlostpointercapture=e=>{
  if(wash?.id!==e.pointerId)return
  if(e.type==="pointerup"){wash.x=e.clientX;wash.y=e.clientY;moveBath()}
  releaseBath()
 }
 tool.onclick=e=>{
  if(e.detail===0&&!e.pointerType&&wash){
   const next=patches.findIndex((_,i)=>!wash.done.has(i))
   cleanSpot(next)
  }
 }
}
function bathStep(){
 const rinse=wash.phase===1
 $('step').textContent=rinse?'2 de 2 · Aclarar':'1 de 2 · Enjabonar'
 $('tool').innerHTML=rinse?'🚿 <b>Ducha</b>':'🧽 <b>Esponja</b>'
 $('hint').textContent=rinse?'Arrastra la ducha sobre toda la espuma':'Mantén pulsada la esponja y frota los círculos'
 $('progress').firstChild.style.width=(rinse?50:0)+'%'
}
function releaseBath(){
 if(!wash)return
 wash.obj?.remove();wash.obj=null;wash.id=null
}
function endBath(){
 if(!wash)return
 releaseBath();wash.layer.remove();wash=null;main.classList.remove('bathing')
}
window.addEventListener('blur',releaseBath)
function moveBath(){
 if(!wash?.obj)return
 const {x,y,obj,phase}=wash
 obj.style.left=x+'px';obj.style.top=y+'px'
 const r=pet.getBoundingClientRect()
 for(const [i,[px,py]] of patches.entries()){
  if(!wash||phase!==wash.phase)return
  if(Math.hypot(x-r.left-r.width*px/100,y-r.top-r.height*py/100)<Math.max(33,r.width*.14))cleanSpot(i)
 }
}
function cleanSpot(i){
 if(i<0||wash.done.has(i))return
 const spot=wash.layer.children[i],r=spot.getBoundingClientRect()
 wash.done.add(i)
 spot.className=wash.phase?'clean':'soapy'
 burst(r.x+r.width/2,r.y+r.height/2,wash.phase?'💧':'🫧',3)
 $('progress').firstChild.style.width=(wash.phase*50+wash.done.size*10)+'%'
 if(wash.done.size<patches.length)return
 releaseBath()
 if(!wash.phase){
  wash.phase=1;wash.done.clear();bathStep()
 }else{
  closeTray();tick();tally("baths");care(1,55,s.gender==='m'?'¡Qué fresquito!':'¡Qué fresquita!')
  burst(innerWidth/2,innerHeight*.6,'✨',10)
 }
}

// Recreativos. Cada partida gestiona sus temporizadores y las monedas se pagan al terminar.
const games=[
 ['🐟','Pesca rápida','Toca todos los peces que puedas antes de que escapen.',15],
 ['🐚','Parejas del mar','Destapa dos cartas cada vez y encuentra las seis parejas.',45],
 ['🎵','Eco polar','Mira qué animales se iluminan y repite la secuencia en orden. Cada ronda añade un paso.',0],
 ['🌊','Surf entre hielos','Arrastra a Nubi de lado a lado. Recoge estrellas y evita los témpanos. Tienes tres vidas.',30]
]
let session=null
function arcade(){
 panel.className='arcade'
 panel.innerHTML='<h2>¡A jugar!</h2><p>Gana monedas y supera tus récords</p><div id="library"></div><button id="leaveGames">Cerrar</button>'
 games.forEach(([sym,name,,seconds],i)=>{
  let b=document.createElement('button')
  b.innerHTML='<span>'+sym+'</span><div>'+name+'<small>'+(seconds?seconds+' s':'Por rondas')+' · Récord '+s.best[i]+'</small></div><b>›</b>'
  b.onclick=()=>{panel.close();panel.className='';menu(name,[['▶ Empezar',()=>startGame(i)],['Más juegos',arcade]])
   panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+games[i][2]+'</p>')
  }
  $('library').append(b)
 })
 $('leaveGames').onclick=()=>panel.close();panel.showModal()
}
function startGame(i){
 if(session)return
 tick()
 const [,name,,seconds]=games[i]
 arena.hidden=false;arena.className='mode'+i
 arena.innerHTML='<div class="gamebar"><button id="quit">Salir</button><strong>'+name+'</strong><span id="time"></span></div><div class="scoreline"><span id="points"></span><span id="record">🏆 '+s.best[i]+'</span></div><div id="board"></div><div id="guide"></div>'
 const g=session={i,score:0,board:$('board'),timers:new Set(),end:performance.now()+seconds*1000}
 function later(fn,ms){
  const t=setTimeout(()=>{g.timers.delete(t);if(session===g)fn()},ms);g.timers.add(t)
 }
 g.later=later
 g.add=n=>{g.score+=n;$('points').textContent='⭐ '+g.score}
 g.add(0)
 g.finish=(result,quit=false)=>{
  if(session!==g)return
  session=null;g.timers.forEach(clearTimeout);cancelAnimationFrame(g.frame)
  arena.hidden=true;arena.replaceChildren()
  if(quit){arcade();return}
  tick()
  const record=g.score>s.best[i]
  s.best[i]=Math.max(s.best[i],g.score)
  let coins=Math.min(45,g.score+(i===1&&g.score===18?6:0))
  if(g.score>0)tally('games')
  if(g.score>=12)tally('wins')
  if(i===3)tally('stars',g.score)
  tally('earned',coins)
  s.coins+=coins;s.v[3]=Math.max(0,s.v[3]-6)
  care(2,Math.min(35,6+g.score),'¡Otra partida!')
  menu(result,[['Volver a jugar',()=>startGame(i)],['Más juegos',arcade]])
  panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+(record?'🏆 ¡Nuevo récord!<br>':'')+g.score+' puntos · +'+coins+' 🪙</p>')
 }
 $('quit').onclick=()=>g.finish('',true)
 function clock(){
  const left=Math.ceil((g.end-performance.now())/1000)
  if(left<=0)return g.finish('¡Tiempo!')
  $('time').textContent=left+' s'
  later(clock,150)
 }
 if(seconds)clock()
 ;[fishGame,pairsGame,echoGame,surfGame][i](g)
}
function fishGame(g){
 $('guide').textContent='Toca los peces · Los dorados valen 3'
 function spawn(){
  const b=document.createElement('button'),gold=Math.random()<.16
  b.className='fish';b.setAttribute('aria-label',gold?'Pez dorado':'Pez')
  b.innerHTML=icon(0);if(gold)b.classList.add('gold')
  b.style.left=Math.random()*(g.board.clientWidth-65)+'px'
  g.board.append(b)
  const motion=b.animate([{transform:'translateY('+g.board.clientHeight+'px)'},{transform:'translateY(-76px)'}],gold?2000:3200)
  motion.onfinish=()=>b.remove()
  b.onclick=()=>{if(!b.isConnected)return;g.add(gold?3:1);b.remove()}
  g.later(spawn,490)
 }
 spawn()
}
function pairsGame(g){
 const cards=Array.from('🐠🐬🐙🐢🦀🐡'.repeat(2))
 for(let i=cards.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[cards[i],cards[j]]=[cards[j],cards[i]]
 }
 let first=null,busy=false
 $('guide').textContent='Encuentra las seis parejas'
 for(const symbol of cards){
  const b=document.createElement('button')
  const cover=el=>{el.textContent='🐚';el.className=''}
  cover(b)
  b.onclick=()=>{
   if(busy||b===first||b.disabled)return
   b.textContent=symbol;b.className='reveal'
   if(!first){first=b;return}
   const a=first;first=null
   if(a.textContent===symbol){
    a.disabled=b.disabled=true;g.add(3)
    $('guide').textContent='¡Pareja! '+g.score/3+' de 6'
    if(g.score===18){busy=true;g.finish('¡Seis parejas!')}
   }else{
    busy=true;g.later(()=>{cover(a);cover(b);busy=false},670)
   }
  }
  g.board.append(b)
 }
}
function echoGame(g){
 const sequence=[],pads=[]
 let input=false,cursor=0
 function blink(b){
  b.classList.remove('lit');void b.offsetWidth;b.classList.add('lit')
  g.later(()=>b.classList.remove('lit'),320)
 }
 function round(){
  input=false;cursor=0
  sequence.push(Math.floor(Math.random()*4))
  $('time').textContent='Ronda '+sequence.length
  $('guide').textContent='Mira la secuencia…'
  sequence.forEach((v,i)=>g.later(()=>blink(pads[v]),520+i*580))
  g.later(()=>{input=true;$('guide').textContent='Tu turno · 0 de '+sequence.length},520+sequence.length*580)
 }
 for(const symbol of ['🐳','🐧','🦭','🐡']){
  const b=document.createElement('button'),idx=pads.length
  b.textContent=symbol;pads.push(b);g.board.append(b)
  b.onclick=()=>{
   if(!input)return
   blink(b)
   if(idx!==sequence[cursor]){input=false;g.finish('¡Fin de la secuencia!');return}
   cursor++;$('guide').textContent='Tu turno · '+cursor+' de '+sequence.length
   if(cursor===sequence.length){
    input=false;g.add(4);$('guide').textContent='¡Así se hace!'
    if(cursor===10)g.finish('¡Memoria perfecta!')
    else g.later(round,750)
   }
  }
 }
 round()
}
function surfGame(g){
 const board=g.board,seal=document.createElement('div')
 seal.id='surfer';seal.innerHTML='<svg viewBox="0 0 360 245"><use href="#model"/>'+clothes(s.gear)+'</svg>'
 board.append(seal)
 let x=.5,lives=3,last=performance.now(),next=0,hits=0
 let drops=[]
 function steer(e){
  const r=board.getBoundingClientRect()
  x=Math.max(.1,Math.min(.9,(e.clientX-r.left)/r.width))
 }
 board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);steer(e)}
 board.onpointermove=e=>{if(board.hasPointerCapture(e.pointerId))steer(e)}
 board.tabIndex=0;board.focus()
 board.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')x=Math.max(.1,Math.min(.9,x+(e.key==='ArrowLeft'?-.09:.09)))}
 function frame(now){
  if(session!==g)return
  const w=board.clientWidth,h=board.clientHeight,dt=Math.min(.06,(now-last)/1000)
  last=now
  const progress=1-(g.end-now)/30000
  seal.style.left=x*100+'%'
  if(now>=next){
   const el=document.createElement('span'),ice=Math.random()<.43
   el.textContent=ice?'🧊':'⭐';el.className='drop';board.append(el)
   drops.push({x:.1+.8*Math.random(),y:-.08,el,ice})
   next=now+700-310*progress
  }
  for(const d of drops){
   d.y+=dt*(.31+.25*progress)
   d.el.style.left=d.x*100+'%';d.el.style.top=d.y*100+'%'
   if(Math.abs(d.x-x)*w<seal.offsetWidth*.44+11&&Math.abs(d.y-.85)*h<seal.offsetHeight*.38+12){
    if(d.ice&&now>=hits){
     hits=now+1100;lives--;seal.animate([{opacity:.25},{opacity:1}],{duration:260,iterations:4})
     if(!lives)return g.finish('¡Al agua!')
    }else if(!d.ice){g.add(1);seal.animate([{scale:'1.22'},{scale:'1'}],250)}
    d.y=2
   }
   if(d.y>1.1)d.el.remove()
  }
  drops=drops.filter(d=>d.y<=1.1)
  $('guide').textContent='❤️'.repeat(lives)+' · Atrapa ⭐ y evita 🧊'
  g.frame=requestAnimationFrame(frame)
 }
 g.frame=requestAnimationFrame(frame)
}
tick();say()
if(!coats[s.gender])profile()
setInterval(()=>{tick();if(!pet.classList.contains('happy'))say()},15000)
document.addEventListener('visibilitychange',()=>{tick();say()})
