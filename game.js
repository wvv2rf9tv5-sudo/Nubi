const $=id=>document.getElementById(id),pet=$('pet'),panel=$('panel'),arena=$('arena')
let s={name:'Nubi',v:[72,86,61,80],coins:25,time:Date.now(),sleep:false,owned:[0],item:0}
try{Object.assign(s,JSON.parse(localStorage.nubi1))}catch{}
initLife(s,Date.now())
$('life').onclick=healthPanel
$('mess0').onclick=()=>removeMess(0)
$('mess1').onclick=()=>removeMess(1)
const art=[
'<path fill="#66cff9" d="M37 24L48 13V38L37 29Q17 46 3 26Q16 4 37 24Z"/><path fill="#299bd1" d="M19 15Q31 3 32 19M18 36Q30 46 31 34"/><path fill="none" d="M19 16Q26 26 19 36"/><circle cx="13" cy="24" r="1.5"/>',
'<rect x="4" y="18" width="40" height="23" rx="9" fill="#ff91b5" transform="rotate(-12 24 30)"/><path d="M13 29l18 -4" stroke="white"/><g fill="#d6fcff"><circle cx="15" cy="13" r="7"/><circle cx="29" cy="7" r="4"/><circle cx="40" cy="13" r="3"/></g>',
'<circle cx="25" cy="25" r="21" fill="white"/><path fill="#ff748c" d="M7 14Q23 3 38 9Q29 20 24 24Q10 19 7 14M5 32L24 24Q26 39 35 43Q14 52 5 32"/><path fill="#49c6fd" d="M24 24L45 18Q50 30 40 39Z"/><circle cx="24" cy="24" r="5" fill="#ffdf60"/>',
'<path fill="#ffda59" d="M30 4A21 21 0 1 0 46 33Q17 35 30 4Z"/><path fill="#fffbca" d="M39 6L42 13 48 16 42 19 39 26 36 19 30 16 36 13Z"/>',
'<path fill="#ff6686" d="M25 44C-19 18 13 -4 25 14C37 -4 69 18 25 44Z"/>',
'<path fill="#ffdb4f" d="M28 2L8 29H23L20 48 43 20H29Z"/>',
'<circle cx="25" cy="25" r="22" fill="#ffc33b" stroke="#d58323"/><circle cx="25" cy="25" r="17" fill="#ffdf61" stroke="#fff499"/><path fill="#efa022" stroke="none" d="M25 9L30 19 41 21 33 29 35 40 25 34 15 40 17 29 9 21 20 19Z"/>']
const icon=n=>'<svg viewBox="0 0 50 50" stroke="#294969" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">'+art[n]+'</svg>'
const coin=icon(6).replace('<svg ','<svg class="coin" role="img" aria-label="monedas" ')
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
 if(scenes[n][10])html+=scenery(scenes[n][10],scenes[n][6],!!scenes[n][11])
 html+='</svg>'
 if(edge)html+='<span style="left:-6%;top:36%;font-size:min(21vw,13dvh)">'+edge+'</span><span style="right:-4%;top:39%;font-size:min(15vw,9dvh)">'+edge+'</span>'
 for(let i=0;i<12;i++)html+='<span style="left:'+((i*37+3)%97)+'%;top:'+((n===1||n===4?66:21)+i*13%(n===1||n===4?15:night?23:46))+'%;font-size:'+(10+i%4*3)+'px;color:white;opacity:.76;animation-delay:-'+i*.43+'s">'+flake+'</span>'
 return html
}
const stamp=(symbol,x,y,size,angle=0)=>'<text text-anchor="middle" transform="translate('+x+' '+y+') rotate('+angle+')" font-size="'+size+'" stroke="none">'+symbol+'</text>'
function headband(sym,color,side){
 if(['🎩','👒','⛵','🥳','🐸'].includes(sym))return hat(sym,color)
 return '<g'+(side?' transform="translate(314 0) scale(-1 1)"':'')+'><path fill="'+color+'" d="M57 99Q74 14 150 14Q230 13 258 92Q220 29 153 30Q92 32 57 99Z"/><path d="M85 54Q123 10 186 25" stroke="#fff9" stroke-width="4" fill="none"/><circle cx="219" cy="44" r="22" fill="'+color+'"/><circle cx="219" cy="44" r="18" fill="#fffa" stroke="none"/>'+stamp(sym,219,55,31,17)+'</g>'
}
const catalog=[
 ['Nada','—',0,''],['Lazo','🎀',15,outfits[1]],['Corona','👑',50,outfits[2]],['Gorro','🧢',30,hat('❄️','#54bfaa')],
 ...[['Margarita','🌼',12],['Hechicera','🎩',45],['Fresita','🍓',22],['Capitana','⛵',36],['Fiesta','🥳',32],['Ranita','🐸',27],['Helado','🍦',28],['Mariposa','🦋',38],['Exploradora','👒',42],['Estrella','⭐',25],['Unicornio','🦄',75]].map(([name,sym,p],i)=>[name,sym,p,headband(sym,['#ed9e33','#7752b3','#e5516a','#398bc4','#f89359','#5aba91','#ed91bb','#a889e6','#e3b362','#e9a834','#b385dc'][i],i%2)]),
 ['Sin gafas','—',0,''],
 ...[['Rosa','🩷',16,'#ea5993'],['Sol','🕶️',24,'#243047'],['Océano','💎',34,'#247ddd'],['Oro','✨',45,'#daa52d']].map(([name,sym,p,color],i)=>[name,sym,p,'<g stroke="'+color+'" stroke-width="5" fill="'+color+'" fill-opacity="'+(i===1?.83:.15)+'"><path d="M74 105L49 96M240 105L265 96M135 107Q157 96 179 107" fill="none"/><circle cx="105" cy="111" r="30"/><circle cx="209" cy="111" r="30"/></g>']),
 ['Sin collar','—',0,''],
 ...[['Perla','🫧',15],['Corazón','💗',24],['Concha','🐚',28],['Pajarita','🎀',30],['Medalla','🥇',50],['Cristal','💎',60]].map(([name,sym,p],i)=>[name,sym,p,'<path d="M52 155Q157 215 263 155" fill="none" stroke="'+['#a7def0','#fa819b','#f4be90','#9864bc','#e6b148','#6599db'][i]+'" stroke-width="7"/>'+'<circle cx="157" cy="191" r="16" stroke="#c28c42" fill="#ffdf84"/>'+stamp(sym,157,200,24)]),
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
function hat(symbol,color,royal=false){
 const crown={
  '🎩':'M76 53Q110 33 122 1Q133 -28 196 -15L169 -3L229 49Z',
  '☠️':'M75 54Q40 -1 102 20Q159 -44 211 20Q273 -1 237 54Z',
  '👒':'M43 69Q46 45 100 31L112 3Q157 -6 201 3L215 31Q269 44 271 69Q155 31 43 69Z',
  '🥳':'M92 44L162 -28L221 44Z',
  '⚓':'M76 52L57 21Q157 -22 257 21L238 52Z',
  '⛵':'M72 54L56 25Q160 -19 258 25L241 54Z'
 }[symbol]||'M66 54C84 -23 230 -23 248 54Q158 17 66 54Z'
 const accents={
  '🐝':'<path d="M130 9L111 -9M181 9L200 -9" fill="none"/><circle cx="109" cy="-10" r="8" fill="#624655"/><circle cx="202" cy="-10" r="8" fill="#624655"/>',
  '🍄':'<g fill="white" stroke="none"><ellipse cx="106" cy="24" rx="13" ry="7"/><ellipse cx="202" cy="19" rx="9" ry="6"/><circle cx="221" cy="33" r="5"/></g>',
  '❄️':'<circle cx="158" cy="0" r="14" fill="#fffdf3"/>',
  '🥳':'<circle cx="162" cy="-26" r="9" fill="#ffdf4c"/>',
  '🎩':'<path d="M130 4L136 12L146 7L139 16L142 24L130 19L122 24L125 15L118 10L128 11Z" fill="#ffde77" stroke="none"/>'
 }[symbol]||''
 const ears=['🐨','🐧','🐾','🐸'].includes(symbol)
 const trim=royal?'#ffe195':'#fff7e2'
 const brim='<path d="M62 67Q154 18 252 67L246 49Q157 0 68 49Z" fill="'+trim+'"/><path d="M74 54Q157 14 240 54" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-dasharray="5 6"/>'
 return '<g stroke-linejoin="round">'+
 (ears?'<g fill="'+color+'"><circle cx="96" cy="24" r="23"/><circle cx="218" cy="24" r="23"/></g>':'')+
 '<path d="M61 68Q155 24 253 68" fill="none" stroke="#42436230" stroke-width="9"/>'+
 '<path d="'+crown+'" fill="'+color+'"/>'+
 accents+(!['🎩','🥳','☠️'].includes(symbol)?'<path d="M98 32Q135 5 192 17" fill="none" stroke="#fff5" stroke-width="5"/>':'')+
 (royal?'<path d="M99 35L89 1L128 18L157 -10L186 18L225 1L215 35Q157 11 99 35Z" fill="#ffbd51"/>':'')+
 brim+'<circle cx="157" cy="28" r="18" fill="'+trim+'"/>'+stamp(symbol,157,37,25)+'</g>'
}
for(const [name,icon,price,color] of [['Marinero','⚓',85,'#89b9fa'],['Pirata','☠️',115,'#453f62'],['Abeja','🐝',140,'#ffcb41'],['Sandía','🍉',160,'#71dcb1'],['Café','☕',185,'#c38d74']])addItem(0,[name,icon,price,hat(icon,color)])
const shades=(color,accent)=>'<g stroke="'+color+'" stroke-width="6"><path fill="none" d="M46 97L72 106M139 105Q157 95 175 105M242 106L268 97"/>'+[105,209].map(x=>'<g transform="translate('+x+' 110)"><rect x="-33" y="-25" width="66" height="50" rx="14" fill="'+accent+'" fill-opacity=".36"/><path d="M-21 -10l6 -6m1 14 12 -12" stroke="white" stroke-width="4"/></g>').join('')+'</g>'
for(const [name,sym,p,a,b] of [['Menta','🌱',90,'#1c9a8d','#bbfedd'],['Lila','🔮',125,'#8353ae','#ce93ff'],['Fuego','🔥',170,'#df4425','#ff8e1c']])addItem(1,[name,sym,p,shades(a,b)])
const scarf=(a,b)=>'<path d="M205 179l47 28 -21 19 -38 -40" fill="'+a+'"/><path d="M52 149Q156 198 263 149L257 175Q156 227 57 175Z" fill="'+a+'"/><path d="M57 163Q157 212 258 163" fill="none" stroke="'+b+'" stroke-width="8" stroke-dasharray="14 9"/>'
for(const [name,sym,p,a,b] of [['Caramelo','🧣',75,'#e85066','#fff3ed'],['Limón','🍋',110,'#ffca35','#6cb775'],['Lavanda','🪻',125,'#ae7df0','#ffe2fc'],['Atlántico','⚓',185,'#375aa5','#76e5fa']])addItem(2,[name,sym,p,scarf(a,b)])
const glow=svg=>'<g class="magic">'+svg+'</g>'
addItem(0,['Reina del mar','🧜‍♀️',650,glow('<path d="M108 43L98 3 133 23 157 -7 181 23 215 3 205 43Z" fill="#58e1d7" stroke="#766cc7"/>'+stamp('🐚',157,39,42)+stamp('✨',220,25,32))],'bath50')
addItem(1,['Supernova','🌠',900,glow(shades('#49349c','#ce8bff')+stamp('⭐',74,97,32)+stamp('⭐',239,97,32)+stamp('✨',258,81,22))],'surf')
addItem(2,['Fénix','🐦‍🔥',1200,glow(scarf('#e44835','#ffdb5c')+stamp('🔥',157,207,48)+stamp('🔥',75,182,32)+stamp('🔥',239,182,32))],'wins')
addItem(0,['Dragón astral','🐉',2400,glow('<path fill="#bc99ff" d="M86 51Q46 21 75 -12Q79 19 124 22L151 36ZM228 51Q268 21 239 -12Q235 19 190 22L163 36Z"/><path fill="#503891" d="M85 44Q155 -8 230 44L157 60Z"/>'+stamp('💎',157,57,51)+stamp('✦',85,23,30)+stamp('✦',227,23,30))],'legend')
// Nuevos diseños añadidos al final para mantener los identificadores de compra.
for(const [name,emoji,p,color] of [['Koala','🐨',60,'#a8b7cc'],['Setita','🍄',130,'#ff746d'],['Pingüino','🐧',215,'#495573'],['Nube','🌈',245,'#fff6df']])addItem(0,[name,emoji,p,hat(emoji,color)])
for(const [name,emoji,p,color] of [['Mandarina','🍊',110,'#ef7a2d'],['Burbuja','🫧',180,'#329bb4'],['Cereza','🍒',220,'#e84166']])addItem(1,[name,emoji,p,shades(color,'#ffebdc')+stamp(emoji,233,99,29)])
for(const [name,emoji,p,a,b] of [['Bosque','🍀',150,'#219879','#a4ec91'],['Espacio','🚀',240,'#343c84','#a7b5ff'],['Miel','🍯',190,'#ffae43','#fff9b0']])addItem(2,[name,emoji,p,scarf(a,b)+stamp(emoji,157,205,36)])
addItem(0,['Ángel polar','😇',850,glow('<ellipse cx="157" cy="12" rx="66" ry="12" fill="none" stroke="#ffd049" stroke-width="8"/>'+stamp('🪽',63,66,54,-32)+stamp('🪽',247,64,54,30))],'guardian')
addItem(1,['Visor de neón','⚡',1050,glow('<rect x="61" y="82" width="192" height="57" rx="24" fill="#192350" fill-opacity=".72" stroke="#49fff2" stroke-width="6"/><path d="M75 100H122L105 121H146M180 98H231L211 119H239" fill="none" stroke="#fa73ff" stroke-width="6"/>')],'athlete')
addItem(2,['Sol eterno','☀️',2800,glow(scarf('#852ebb','#ffe789')+stamp('☀️',157,213,55)+stamp('✨',80,194,30)+stamp('✨',228,194,30))],'adult')
groups[4].sort((a,b)=>catalog[a][2]-catalog[b][2])
s.counts??={}
s.claimed??=[]
s.flavors??=[]
s.best??=[]
while(s.best.length<16)s.best.push(0)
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
goal('first','🎮','Rompehielos','Puntúa en 4 juegos distintos',4,25,()=>s.best.filter((v,i)=>i!==7&&v>0).length)
goal('fish','🎣','Red de plata','Consigue 20 puntos en una pesca',20,35,()=>s.best[0])
goal('pairs','🐚','Memoria de delfín','Encuentra las 6 parejas en una partida',6,30,()=>s.best[1]/3)
goal('echo','🎵','Oído polar','Supera 6 rondas de Eco polar seguidas',6,45,()=>s.best[2]/4)
goal('surf','🏄','Estrella del surf','Atrapa 200 estrellas en Surf',200,80,'stars')
goal('plays','🕹️','Una más','Termina 25 partidas con puntos',25,50,'games')
goal('wins','🏅','Sin rival','Termina 50 partidas con 12 puntos o más',50,100,'wins')
goal('legend','🏆','Leyenda del hielo','Termina 150 partidas con puntos',150,200,'games')
goal('wealth',coin,'Tesoro hundido','Gana 2000 monedas jugando',2000,150,'earned')
goal('closet','🎀','Mi armario','Compra 10 artículos',10,40,()=>s.owned.length-4)
goal('travel','🌍','Trotamundos','Compra 7 paisajes',7,70,()=>s.owned.filter(i=>sceneIndex(i)>0).length)
goal('rare','💎','Colección real','Compra 3 piezas míticas',3,175,()=>s.owned.filter(i=>special.has(i)).length)
const complete=g=>g.read()>=g.target
const earnedTotal=()=>goals.slice(0,23).filter(complete).length
goal('master','🌌','Hasta las estrellas','Completa 21 de los 23 logros originales',21,250,earnedTotal)
goal('tidy','🧹','Roca impecable','Limpia 5 cacas',5,20,'cleanups')
goal('guardian','🫧','Guardián de la bahía','Limpia 50 cacas',50,110,'cleanups')
goal('nurse','💊','En buenas manos','Cura una enfermedad',1,20,'cures')
goal('baby','🐣','Primeros pasos','Llega a los 7 días',7,70,'age')
goal('youth','🐾','Aventura juvenil','Llega a los 15 días',15,150,'age')
goal('adult','🌞','Un mes juntos','Alcanza la adultez a los 30 días',30,350,'age')
goal('embrace','🫂','Abrazo de oso','Da 20 abrazos largos',20,30,'hugs')
goal('gestures','💓','Lenguaje del cariño','Descubre los 9 tipos de mimo',9,55,()=>s.gestures.length)
goal('bubbles','🫧','Ráfaga azul','Consigue 20 puntos en Burbujas',20,55,()=>s.best[4])
goal('aim','🎯','Puntería de oro','Suma 18 puntos en Diana',18,60,()=>s.best[5])
goal('math','🧮','Cálculo polar','Logra 16 puntos en Sumas del mar',16,40,()=>s.best[6])
goal('athlete','🏃','Salto olímpico','Supera 150 obstáculos en Saltos',150,130,'jumps')
goal('all8','🎖️','Ocho aventuras','Puntúa en ocho juegos distintos',8,60,()=>s.best.filter((v,i)=>i!==7&&v>0).length)
goal('collection','🛍️','Gran colección','Compra 35 artículos',35,220,()=>s.owned.length-4)
goal('captain','⛵','Primera travesía','Recoge tu primer botín',1,20,()=>s.world.visits.reduce((a,b)=>a+b,0))
goal('navigator','🗺️','Cartógrafa polar','Visita los tres destinos',3,65,()=>s.world.visits.filter(Boolean).length)
goal('sailor','⚓','Lobo de mar','Completa 25 expediciones',25,240,()=>s.world.visits.reduce((a,b)=>a+b,0))
goal('loot','💎','Buscatesoros','Consigue los tres tesoros de viaje',3,125,()=>s.world.visits.filter(n=>n>=3).length)
goal('presents','🎁','Una semana de regalos','Abre 7 cofres',7,70,()=>s.world.chests)
goal('regular','📅','Calendario lleno','Abre 30 cofres',30,300,()=>s.world.chests)
goal('friendship','💞','Mi mejor amiga','Alcanza 100 puntos de vínculo',100,65,()=>s.world.bond)
goal('soul','💖','Un corazón compartido','Alcanza 750 puntos de vínculo',750,250,()=>s.world.bond)
goal('gang','🐾','Pandilla al completo','Adopta a los tres amigos',3,100,()=>s.world.friends.length)
goal('journal','📸','Una vida de aventuras','Guarda 30 recuerdos',30,75,()=>s.world.log.length)
goal('festival','🎉','Días de fiesta','Abre 3 regalos de eventos',3,200,()=>s.world.events.length)
goal('interiors','🪴','Interiorista','Compra 10 artículos de casa',10,95,()=>s.world.bought.length-1)
goal('mansion','🏠','Hogar dulce hogar','Equipa las cuatro categorías en cada estancia',4,180,()=>[0,1,2,3].filter(i=>layout(i).every(Boolean)).length)
goal('antique','🪞','Colección de lujo','Compra los 35 objetos de casa',35,500,()=>s.world.bought.length-1)
goal('tower','🧊','Rascacielos','Gana 15 puntos en Torre de hielo',15,80,()=>s.best[8])
goal('route','👣','Sin perder el norte','Suma 22 puntos en Huellas',22,90,()=>s.best[9])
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
function achievements(fromWorld=false){
 closeTray()
 panel.className='achievements'
 panel.innerHTML='<div class="line">'+(fromWorld?'<button id="goalsBack">‹ Volver</button>':'')+'<strong>🏆 Logros</strong><button id="leaveGoals">Cerrar</button></div><div class="line summary"><span id="totals"></span><button id="claimAll"></button></div><div id="tasks"></div>'
 panel.scrollTop=0; if(fromWorld)$('goalsBack').onclick=backToWorld
 $('leaveGoals').onclick=()=>panel.close()
 function draw(){
  const list=$('tasks'),scroll=list.scrollTop
  const total=goals.filter(ready).reduce((a,g)=>a+g.prize,0)
  $('totals').innerHTML=goals.filter(complete).length+' / '+goals.length+' · '+s.coins+' '+coin
  $('claimAll').disabled=!total
  $('claimAll').innerHTML=total?'Cobrar '+total+' '+coin:'Al día ✓'
  list.replaceChildren()
  const rank=g=>ready(g)?0:complete(g)?2:1
  for(const g of goals.slice().sort((a,b)=>rank(a)-rank(b))){
   const row=document.createElement('div'),count=Math.min(g.target,g.read())
   row.className='task'+(complete(g)?' done':'')
   const prize=[...special].find(([id,item])=>item.goal===g.id)
   row.innerHTML='<span>'+g.icon+'</span><div><strong>'+g.name+'</strong><small>'+g.task+'</small><progress max="'+g.target+'" value="'+count+'"></progress><small>'+count+' / '+g.target+(prize?' · 💎 '+catalog[prize[0]][0]:'')+'</small></div><button></button>'
   let b=row.querySelector('button')
   b.disabled=!ready(g);b.innerHTML=s.claimed.includes(g.id)?'✓':(ready(g)?'Cobrar ':'')+g.prize+' '+coin
   b.onclick=()=>{claim(g);draw()}
   list.append(row)
  }
  list.scrollTop=scroll
 }
 $('claimAll').onclick=()=>{goals.forEach(claim);draw()}
 draw();if(!panel.open)panel.showModal()
}
$('trophies').onclick=()=>achievements()
s.gear??=[s.item,15,20,27]
s.owned=[...new Set([...s.owned,0,15,20,27])]
function clothes(gear){
 const [head,eyes,neck]=gear,scale=1+s.weight*.0065
 const fit=(n,body)=>'<g transform="translate(157 0) scale('+n+' 1) translate(-157 0)">'+body+'</g>'
 return '<g stroke="#355671" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'+catalog[head][3]+catalog[eyes][3]+fit(scale,catalog[neck][3])+'</g>'
}
let scene=-1
function render(){
 if(!panel.open||!$('gender'))coat(s.gender||'f')
 if(s.v.every(v=>v>=90))s.counts.perfect=1
 worldView();healthView()
 badges()
 document.body.classList.toggle('sleep',s.sleep)
 $('name').textContent=s.name;main.classList.toggle('longName',s.name.length>8);pet.setAttribute('aria-label','Acariciar a '+s.name)
 $('shop').innerHTML=icon(6)+s.coins+'<span aria-hidden="true">🏪</span>'
 $('wear').innerHTML=clothes(s.gear)
 main.dataset.mood=mood()[0]
 const n=island().active>=0?islandData[island().active][3]:sceneIndex(s.gear[3])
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
 if(persistGame()){queueBackup();updateAlerts(s)}
}
function tick(){
 evolve(s,Date.now())
 render()
}
let timeout
const needs=['¡Tengo hambre!','¿Me das un baño?','Necesito mimos…','¡Qué sueño!']
function say(msg){
 clearTimeout(timeout)
 $('msg').innerHTML=msg||(s.sick?'¡Necesito medicina!':s.sleep?'💤 💭 '+['🐟','🎂','🌌','⚽'][Math.floor(Math.random()*4)]:Math.min(...s.v)<20?needs[s.v.indexOf(Math.min(...s.v))]:traits[s.world.trait][2])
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
cuddles.push(
 ['¡Un abrazo enorme!','🫂','scale(1.13,.91)','scale(1.06,.96)'],
 ['¡Choca la aleta!','🖐️','rotate(14deg) translateY(-10%)','rotate(-8deg)'],
 ['¡Hasta las nubes!','🌈','translateY(-28%) rotate(-12deg)','translateY(-14%) rotate(9deg)'],
 ['¡Doble besito!','💞','scale(1.16) rotate(-6deg)','scale(1.12) rotate(6deg)']
)
let previousTap=0,holdTimer
function cuddle(n,x,y){
 if(s.sleep)return say('Zzz…')
 const [phrase,sym,a,b]=cuddles[n]
 if(!s.gestures.includes(n))s.gestures.push(n)
 if(n===5)tally('hugs')
 tally('pets');earn(2,0);chirp(0);bond('mimos',1);care(2,n>=4?10:5,mood()[0]==='Cariñosa'?'¡Quédate conmigo! 💗':phrase);burst(x,y,sym,n>=5?9:5)
 if(n>=5){
  const ring=document.createElement('div')
  ring.className='ripple';ring.style.left=x+'px';ring.style.top=y+'px';main.append(ring)
  ring.animate([{transform:'scale(.25)',opacity:1},{transform:'scale(3)',opacity:0}],610).onfinish=()=>ring.remove()
  burst(x,y-30,n===7?'⭐':'💗',4)
 }
 pose?.cancel();pose=$('seal').animate(['none',a,b,a,'none'].map(transform=>({transform})),{duration:n===5?1250:730,easing:'ease-in-out'})
}
pet.onpointerdown=e=>{
 if(wash?.selected)return beginWash(e)
 if(!tray.hidden||!e.isPrimary)return
 pet.setPointerCapture(e.pointerId)
 stroke={x:e.clientX,y:e.clientY,startY:e.clientY,d:0,id:e.pointerId}
 clearTimeout(holdTimer)
 holdTimer=setTimeout(()=>{
  if(!stroke||stroke.d>20||!tray.hidden)return
  stroke.held=true;previousTap=0;cuddle(5,stroke.x,stroke.y)
 },630)
}
pet.onpointermove=e=>{
 if(wash)return dragWash(e)
 if(stroke?.id!==e.pointerId||stroke.held)return
 const d=Math.hypot(stroke.x-e.clientX,stroke.y-e.clientY)
 if(d>22){stroke.d+=d;stroke.x=e.clientX;stroke.y=e.clientY;if(!s.sleep)burst(e.clientX,e.clientY,'💗',1)}
}
pet.onpointercancel=pet.onlostpointercapture=()=>{releaseBath();clearTimeout(holdTimer);stroke=null}
pet.onpointerup=e=>{
 if(wash)return finishWash(e)
 if(stroke?.id!==e.pointerId)return
 clearTimeout(holdTimer)
 const st=stroke;stroke=null
 if(st.held)return
 const r=pet.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 const now=Date.now(),twice=now-previousTap<330
 const n=st.startY-e.clientY>r.height*.38?7:st.d>45?4:twice?8:y<.34?1:x>.76?2:y>.65&&x<.25?6:y>.68?0:3
 previousTap=n===8||st.d>45?0:now
 cuddle(n,e.clientX,e.clientY)
}
pet.onclick=e=>{if(!e.detail&&tray.hidden){let r=pet.getBoundingClientRect();cuddle(2,r.left+r.width/2,r.top+60)}}
function menu(title,items){
 panel.innerHTML='<h2>'+title+'</h2>'
 for(let [label,action] of [...items,['Cerrar',()=>{}]]){
 let b=document.createElement('button');b.innerHTML=label;b.onclick=()=>{panel.close();action()};panel.append(b)}
 panel.showModal()
}
$('name').onclick=profile
function shop(tab=0,fromWorld=false){
 let pick=tab===4?groups[4][0]:s.gear[tab]
 const slot=()=>special.get(pick)?.slot??tab
 panel.className='store'
 panel.innerHTML='<div class="line">'+(fromWorld?'<button id="shopBack">‹ Volver</button>':'')+'<strong>Tienda</strong><span id="bank"></span><button id="exit">Cerrar</button></div><div id="preview"><div class="backdrop"></div><svg viewBox="0 0 360 245"><use href="#model"/><g id="test"></g></svg></div><nav></nav><div class="grid"></div><div id="requirement"></div><button id="buy"></button>'
 $('exit').onclick=()=>panel.close()
 panel.scrollTop=0; if(fromWorld)$('shopBack').onclick=backToWorld
 const grid=panel.querySelector('.grid')
 slots.forEach((v,i)=>{
  let b=document.createElement('button');b.textContent=v;b.classList.toggle('chosen',tab===i);b.onclick=()=>shop(i,fromWorld);panel.querySelector('nav').append(b)
 })
 function preview(){
  const gear=s.gear.slice();gear[slot()]=pick
  const scene=sceneIndex(gear[3]),owned=s.owned.includes(pick),price=catalog[pick][2],using=pick===s.gear[slot()]
  $('bank').innerHTML=coin+' '+s.coins
  $('test').innerHTML=clothes(gear)
  paint($('preview'),scene);panel.querySelector('.backdrop').innerHTML=landscape(scene)
  for(const b of grid.children){
   const id=Number(b.dataset.id)
   b.classList.toggle('pick',id===pick)
   b.querySelector('small').innerHTML=s.gear.includes(id)?'En uso':s.owned.includes(id)?'En propiedad':(unlocked(id)?'':'🔒 ')+catalog[id][2]+' '+coin
  }
  const locked=!owned&&!unlocked(pick)
  if(tab===4){
   const g=goals.find(g=>g.id===special.get(pick).goal)
   $('requirement').textContent=locked?'🔒 '+g.task+' · '+g.read()+'/'+g.target:'✓ '+g.name+' · '+slots[slot()]
  }
  $('buy').innerHTML=using?'En uso ✓':locked?'Ver logros':owned?'Usar':price>s.coins?'Faltan '+(price-s.coins)+' monedas':'Comprar y usar · '+price+' '+coin
  $('buy').disabled=using||(!locked&&!owned&&price>s.coins)
 }
 for(const i of groups[tab].concat(tab===0?s.owned.filter(i=>i>=prizeStart&&i<prizeStart+prizes.length||i>=rareStart):[])){
  const [name,symbol]=catalog[i],b=document.createElement('button')
  b.dataset.id=i;b.innerHTML='<span>'+symbol+'</span>'+name+'<small></small>'
  b.onclick=()=>{pick=i;preview()};grid.append(b)
 }
 $('buy').onclick=()=>{
  if(!s.owned.includes(pick)){
   if(!unlocked(pick)){panel.close();achievements(fromWorld);return}
   if(s.coins<catalog[pick][2])return
   s.coins-=catalog[pick][2];s.owned.push(pick)
  }
  if(slot()===3)island().active=-1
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
 const menuFoods=foods.concat(plates.filter((v,i)=>island().cooked[i]>0))
 const pages=Math.ceil(menuFoods.length/3)
 page=Math.min(page,pages-1)
 main.classList.add('feeding');tray.hidden=false
 tray.innerHTML='<div class="line"><button aria-label="Anterior">‹</button><strong>Menú '+(page+1)+'/'+pages+' · '+s.coins+' '+coin+'</strong><button aria-label="Siguiente">›</button><button>Cerrar</button></div><p id="hint">Mantén pulsado y arrastra hasta mi boca</p><div class="foods"></div>'
 tray.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{cancelDrag();if(i===2)return closeTray();page=(page+(i?1:pages-1))%pages;serve()})
 menuFoods.slice(page*3,page*3+3).forEach(food=>{
  const [name,sym,f,j,e,price]=food,free=plates.includes(food)?island().cooked[plates.indexOf(food)]:s.world.food[foods.indexOf(food)],c=free?0:price,b=document.createElement('button')
  b.innerHTML='<span>'+sym+'</span>'+name+(favorite()===foods.indexOf(food)?' ♥':'')+'<small>🐟+'+f+' ♥+'+j+' ⚡+'+e+'</small><b>'+(c?c+' '+coin:free?'Gratis × '+free:'Gratis')+'</b>'
  b.onpointerdown=ev=>{
   if(!ev.isPrimary||drag)return
   if(c>s.coins){$('hint').textContent='Faltan monedas. ¡Pesca o elige la sardina!';return}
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
   feed(food);burst(ev.clientX,ev.clientY,'✨')
   $('seal').animate([{transform:'scale(1)'},{transform:'scale(1.05,.94)'},{transform:'scale(1)'}],{iterations:3,duration:280})
  }
  b.onpointercancel=b.onlostpointercapture=ev=>{if(drag?.id===ev.pointerId)cancelDrag()}
  b.onclick=ev=>{if(ev.detail===0&&!ev.pointerType)menu('¿Dar '+name+'?',[['Sí',()=>feed(food)]])}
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
  else if(s.v[3]-s.napStart>=30){tally('naps');bond('siestas',6)}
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
 let palette=coats[kind]||['#fffefa','#fffdf8','#c5dded','#ffb5bc','']
 const skin=island()?.skin
 if(skin)palette=[...skins[skin].slice(1),palette[3],skin===4?'<g fill="#203044"><ellipse cx="105" cy="111" rx="29" ry="33"/><ellipse cx="209" cy="111" rx="29" ry="33"/></g>':skin===2?'<path d="M125 49l4 10 11 3-11 4-4 9-4-9-10-4 10-3ZM204 63l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff"/>':palette[4]]
 document.querySelectorAll('#fur stop').forEach((el,i)=>el.setAttribute('stop-color',palette[i]))
 $('cheeks').setAttribute('fill',palette[3])
 $('coatDetail').innerHTML=palette[4]
}
function profile(){
 closeTray()
 const first=!coats[s.gender]
 let kind=first?null:s.gender
 panel.className='profile'
 panel.innerHTML='<h2>'+(first?'¡Hola! ¿Cómo me llamo?':'Mi foquita')+'</h2><label>Nombre · hasta 15 caracteres<input id="nick" placeholder="Escribe un nombre" maxlength="15" autocomplete="off" required></label><svg class="portrait" viewBox="0 0 360 245"><use href="#model"/></svg><strong>Género</strong><div id="gender"><button data-kind="f">♀ Hembra</button><button data-kind="m">♂ Macho</button></div><p id="description" aria-live="polite"></p><button id="cancel">Cancelar</button><button class="primary" id="save">'+(first?'Empezar a jugar':'Guardar')+'</button>'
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
  const name=$('nick').value.trim().slice(0,15)
  if(!kind||!name)return
  if(first&&!s.gender&&s.time-s.born<MINUTE){s.born=s.time=Date.now()}
  s.gender=kind;s.name=name
  panel.close();render();say(first?'¡Vamos a jugar! ♥':'¡Así me gusta! ♥')
 }
 $('cancel').onclick=()=>panel.close()
 panel.oncancel=e=>{if(first)e.preventDefault()}
 panel.addEventListener('close',()=>{panel.oncancel=null;coat(s.gender)},{once:true})
 if(first)option('☁️ Recuperar partida',()=>{panel.oncancel=null;cloudPage()})
 draw();if(!panel.open)panel.showModal()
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
 tool.onpointerdown=beginWash
 tool.onpointermove=dragWash
 tool.onpointerup=finishWash
 tool.onpointercancel=tool.onlostpointercapture=e=>{if(wash?.id===e.pointerId)releaseBath()}
 tool.onclick=e=>{
  if(!wash||e.detail||e.pointerType)return
  if(!wash.selected)return selectWash()
  cleanSpot(patches.findIndex((_,i)=>!wash.done.has(i)))
 }
}
function selectWash(){
 wash.selected=true
 $('tool').setAttribute('aria-pressed','true')
 $('hint').textContent=wash.phase?'Desliza el dedo para aclarar la espuma':'Frota los círculos con el dedo'
}
function beginWash(e){
 if(!wash||!e.isPrimary||wash.id!==null)return
 selectWash()
 e.currentTarget.setPointerCapture(e.pointerId)
 wash.id=e.pointerId
 const obj=document.createElement('div')
 obj.id='washTool';obj.textContent=wash.phase?'🚿':'🧽'
 main.append(obj);wash.obj=obj;dragWash(e)
}
function dragWash(e){
 if(wash?.id!==e.pointerId)return
 wash.x=e.clientX;wash.y=e.clientY;moveBath()
}
function finishWash(e){
 if(wash?.id!==e.pointerId)return
 dragWash(e);releaseBath()
}
function bathStep(){
 const rinse=wash.phase===1
 wash.selected=false
 $('step').textContent=rinse?'2 de 2 · Aclarar':'1 de 2 · Enjabonar'
 $('tool').setAttribute('aria-pressed','false')
 $('tool').innerHTML=rinse?'🚿 <b>Ducha</b>':'🧽 <b>Esponja</b>'
 $('hint').textContent=rinse?'Toca la ducha y desliza sobre la espuma':'Toca la esponja y desliza sobre la foca'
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
  closeTray();tick();tally("baths");earn(12,2);chirp(2);bond("baños",5);care(1,55,s.gender==='m'?'¡Qué fresquito!':'¡Qué fresquita!')
  burst(innerWidth/2,innerHeight*.6,'✨',10)
 }
}

// Recreativos. Cada partida gestiona sus temporizadores y las monedas se pagan al terminar.
const games=[
 ['🐟','Pesca rápida','Toca todos los peces que puedas antes de que escapen.',15],
 ['🐚','Parejas del mar','Destapa dos cartas cada vez y encuentra las seis parejas.',30],
 ['🎵','Eco polar','Mira qué animales se iluminan y repite la secuencia en orden. Cada ronda añade un paso.',0],
 ['🌊','Surf entre hielos','Arrastra a Nubi de lado a lado. Recoge estrellas y evita los témpanos. Tienes tres vidas.',30],
 ['🫧','Burbujas','Busca el animal que aparece en la pista de abajo. Cada acierto suma dos puntos y cada fallo resta uno.',22],
 ['🎯','Diana','Pulsa Lanzar justo cuando la aguja pase por la zona verde. La diana se estrecha al acertar.',25],
 ['🧮','Sumas del mar','Resuelve sumas y restas contrarreloj. Cada error cuesta un punto.',30],
 ['🏃','Saltos','Toca para saltar un cangrejo. Mantén pulsado para superar el hielo. La velocidad aumenta. Tienes tres vidas y 45 segundos para reducir el exceso de peso.',45],
 ['🧊','Torre de hielo','Toca para colocar un bloque. La parte que sobresale se rompe. Un encaje perfecto suma 3 puntos. Si el bloque cae al agua, termina la partida.',40],
 ['👣','Huellas','Memoriza las islas numeradas. Cuando se oculten, tócalas en orden. Cada ruta completa vale tantos puntos como islas. Tienes tres vidas.',45],...extraGames
]
let session=null
function arcade(){
 panel.className='arcade'
 panel.innerHTML='<h2>¡A jugar!</h2><p>Gana monedas y supera tus récords</p><div id="library"></div><button id="leaveGames">Cerrar</button>'
 games.forEach(([sym,name,,seconds],i)=>{
  if(i===7)return
  let b=document.createElement('button')
  b.innerHTML='<span>'+sym+'</span><div>'+name+'<small>'+(seconds?seconds+' s':'Por rondas')+' · Récord '+s.best[i]+'</small></div><b>›</b>'
  b.onclick=()=>{panel.close();instructions(i)}
  $('library').append(b)
 })
 $('leaveGames').onclick=()=>panel.close();panel.showModal()
}
function startGame(i){
 if(session)return
 tick()
 if(i===7&&(s.weight<=0||s.sleep))return healthPanel()
 const [,name,,seconds]=games[i]
 arena.hidden=false;arena.className='mode'+i
 arena.innerHTML='<div class="gamebar"><button id="quit">Salir</button><button id="gameMusic"></button><strong>'+name+'</strong><span id="time"></span></div><div class="scoreline"><span id="points"></span><span id="record">🏆 '+s.best[i]+'</span></div><div id="board"></div><div id="guide"></div>'
 const g=session={i,score:0,board:$('board'),timers:new Set(),end:performance.now()+seconds*1000}
 musicButton($('gameMusic'));playMusic()
 function later(fn,ms){
  const t=setTimeout(()=>{g.timers.delete(t);if(session===g)fn()},ms);g.timers.add(t);return t
 }
 g.later=later
 g.add=n=>{g.score=Math.max(0,g.score+n);$('points').textContent='⭐ '+g.score}
 g.add(0)
 g.finish=(result,quit=false)=>{
  if(session!==g)return
  session=null;g.timers.forEach(clearTimeout);cancelAnimationFrame(g.frame)
  arena.hidden=true;arena.replaceChildren()
  playMusic()
  if(quit){if(i===7)healthPanel();else arcade();return}
  tick()
  const record=g.score>s.best[i]
  s.best[i]=Math.max(s.best[i],g.score)
  if(i===7){
   const loss=Math.min(Math.max(0,s.weight),g.score*.85)
   tally('jumps',g.score)
   s.weight-=loss;s.v[3]=Math.max(0,s.v[3]-6)
   render();say(loss?'¡Buen entrenamiento!':'¡A por el siguiente!')
   menu(result,[...(s.weight>0?[['Otra serie',()=>startGame(7)]]:[]),['Volver a Salud',healthPanel]])
   panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+g.score+' obstáculos · Récord '+s.best[7]+'</p><p>Exceso reducido en '+loss.toFixed(1)+' puntos · '+weightName(s.weight)+'</p>')
   return
  }
  let coins=Math.min(45,g.score+(i===1&&g.score===18?6:0))
  const bonus=g.score>0?weekendBonus():''
  if(g.score>0){earn(8+Math.min(22,g.score),3);chirp(2);tally('games');bond('juegos',3)}
  if(g.score>=12)tally('wins')
  if(i===3)tally('stars',g.score)
  tally('earned',coins)
  s.coins+=coins;s.v[3]=Math.max(0,s.v[3]-6)
  care(2,Math.min(35,6+g.score),'¡Otra partida!')
  menu(result,[['Volver a jugar',()=>startGame(i)],['Más juegos',arcade]])
  panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+(record?'🏆 ¡Nuevo récord!<br>':'')+g.score+' puntos · +'+coins+' '+coin+bonus+'</p>')
 }
 $('quit').onclick=()=>g.finish('',true)
 function clock(){
  const left=Math.ceil((g.end-performance.now())/1000)
  if(left<=0)return g.finish('¡Tiempo!')
  $('time').textContent=left+' s'
  later(clock,150)
 }
 if(seconds)clock()
 ;[fishGame,pairsGame,echoGame,surfGame,bubbleGame,aimGame,sumsGame,jumpGame,towerGame,trailGame,downhill,hunt,puzzle,burstGame,penalties,race][i](g)
}
function fishGame(g){
 $('guide').textContent='Toca los peces · Los dorados valen 3'
 function spawn(){
  const b=document.createElement('button'),gold=Math.random()<.16
  b.className='fish';b.setAttribute('aria-label',gold?'Pez dorado':'Pez')
  b.innerHTML=icon(0);if(gold)b.classList.add('gold')
  b.style.left=Math.random()*(g.board.clientWidth-65)+'px'
  g.board.append(b)
  const motion=b.animate([{transform:'translateY('+g.board.clientHeight+'px)'},{transform:'translateY(-76px)'}],gold?1380:Math.max(1550,2650-g.score*47))
  motion.onfinish=()=>b.remove()
  b.onclick=()=>{if(!b.isConnected)return;g.add(gold?3:1);b.remove()}
  g.later(spawn,435)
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
  g.later(()=>b.classList.remove('lit'),235)
 }
 function round(){
  input=false;cursor=0
  sequence.push(Math.floor(Math.random()*4))
  $('time').textContent='Ronda '+sequence.length
  $('guide').textContent='Mira la secuencia…'
  const pace=Math.max(330,565-sequence.length*28)
  sequence.forEach((v,i)=>g.later(()=>blink(pads[v]),520+i*pace))
  g.later(()=>{input=true;$('guide').textContent='Tu turno · 0 de '+sequence.length},520+sequence.length*pace)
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
   const el=document.createElement('span'),ice=Math.random()<.48
   el.textContent=ice?'🧊':'⭐';el.className='drop';board.append(el)
   drops.push({x:.1+.8*Math.random(),y:-.08,el,ice})
   next=now+620-325*progress
  }
  for(const d of drops){
   d.y+=dt*(.38+.35*progress)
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
function instructions(i){
 panel.className=''
 if(i===7){
  menu('Ejercicio · Saltos',[...(s.weight>0?[['▶ Entrenar',()=>startGame(7)]]:[]),['Volver a Salud',healthPanel]])
  panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+(s.weight>0?'Exceso de peso · '+s.weight.toFixed(1)+' puntos':'Peso sin exceso. No necesitas adelgazar.')+'</p><p>Récord · '+s.best[7]+' saltos</p>')
 }else menu(games[i][1],[['▶ Empezar',()=>startGame(i)],['Más juegos',arcade]])
 panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+games[i][2]+'</p>')
}
function bubbleGame(g){
 const symbols=['🐠','🦀','🐢','🐙','🐚','🐬']
 let goal=-1
 function round(){
  const target=(goal+1+Math.floor(Math.random()*5))%6
  goal=target
  const answer=Math.floor(Math.random()*12)
  g.board.replaceChildren()
  $('guide').textContent='¡Encuentra '+symbols[target]+'!  +2 / −1'
  for(let i=0;i<12;i++){
   const b=document.createElement('button')
   b.textContent=symbols[i===answer?target:(target+1+Math.floor(Math.random()*5))%6]
   b.onclick=()=>{
    if(i===answer){g.add(2);round()}
    else {b.disabled=true;b.textContent='✕';g.add(-1)}
   }
   g.board.append(b)
  }
 }
 round()
}
function aimGame(g){
 g.board.innerHTML='<div class="scope"><div id="track"><div id="zone"></div><div id="needle"></div></div><strong id="hit">Apunta a la zona verde</strong><button id="throw">🎯 Lanzar</button></div>'
 let width=27,center=50,position=0,last=performance.now(),angle=0,lock=0
 function target(){
  width=Math.max(11,27-g.score*.55);center=17+Math.random()*66
  $('zone').style.left=center-width/2+'%';$('zone').style.width=width+'%'
 }
 function frame(now){
  if(session!==g)return
  angle+=Math.min(50,now-last)*(.0025+Math.min(g.score,25)*.00007);last=now
  position=50+48*Math.sin(angle);$('needle').style.left=position+'%'
  g.frame=requestAnimationFrame(frame)
 }
 $('throw').onclick=()=>{
  const now=performance.now()
  if(now<lock)return
  lock=now+400
  const dist=Math.abs(position-center)
  const points=dist<width*.15?3:dist<=width/2?2:-1
  $('hit').textContent=points===3?'¡En el centro! +3':points===2?'¡Diana! +2':'¡Casi! −1'
  g.add(points);target()
 }
 $('guide').textContent='Lanza cuando la aguja entre en el verde'
 target();g.frame=requestAnimationFrame(frame)
}
function sumsGame(g){
 const rand=n=>Math.floor(Math.random()*n)
 let streak=0
 function round(){
  const n=6+Math.min(28,g.score),minus=Math.random()<.45
  let a=rand(n)+1,b=rand(n)+1
  if(minus&&a<b)[a,b]=[b,a]
  const answer=minus?a-b:a+b
  const options=new Set([answer])
  while(options.size<4)options.add(Math.abs(answer+rand(11)-5))
  g.board.innerHTML='<div class="quiz"><strong>'+a+(minus?' − ':' + ')+b+' = ?</strong><div id="options"></div></div>'
  const numbers=[...options]
  while(numbers.length){
   const value=numbers.splice(rand(numbers.length),1)[0],btn=document.createElement('button')
   btn.textContent=value
   btn.onclick=()=>{
    if(value===answer){g.add(2);streak++;$('guide').textContent='¡Muy bien! Racha de '+streak;round()}
    else{streak=0;g.add(-1);btn.disabled=true;$('guide').textContent='Prueba otra vez · −1'}
   }
   $('options').append(btn)
  }
 }
 $('guide').textContent='Toca el resultado correcto'
 round()
}
// Pulsar inicia el salto. Al soltar antes del vértice se corta el impulso ascendente.
function jumpGame(g){
 const board=g.board
 board.innerHTML='<div id="runner"><svg viewBox="0 0 360 245"><use href="#model"/>'+clothes(s.gear)+'</svg></div><div id="ridge"></div><div id="jumpHelp">Toca para saltar · Mantén para subir más</div>'
 const runner=$('runner'),obstacles=[]
 let last=performance.now(),elapsed=0,lives=3,next=0,y=0,v=0,held=null
 function leap(id){
  if(held!==null||y>0||v>0)return
  held=id;v=5.1;$('jumpHelp').hidden=true
 }
 function release(id){
  if(held!==id)return
  held=null
  if(v>0)v*=.5
 }
 board.tabIndex=0;board.focus()
 board.onpointerdown=e=>{
  if(!e.isPrimary)return
  board.setPointerCapture(e.pointerId);leap(e.pointerId)
 }
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>release(e.pointerId)
 board.onkeydown=e=>{if(['Space','ArrowUp'].includes(e.code)&&!e.repeat){e.preventDefault();leap('key')}}
 board.onkeyup=()=>release('key')
 function frame(now){
  if(session!==g)return
  const dt=limit((now-last)/1000,0,.045)
  last=now;elapsed+=dt
  const speed=.59+elapsed*.017,width=board.clientWidth,height=board.clientHeight,unit=Math.min(185,height*.48)
  y=Math.max(0,y+v*dt-6.5*dt*dt)
  v=y>0?v-13*dt:0
  runner.style.transform='translateY(-'+y*unit+'px) rotate('+(-v*5)+'deg)'
  $('ridge').style.animationDuration=(.42/speed)+'s'
  $('guide').textContent='❤️'.repeat(lives)+' · '+g.score+' saltos · ×'+(speed/.59).toFixed(1)
  if(elapsed>=next){
   const block=document.createElement('span'),high=elapsed>3&&Math.random()<.48
   block.className='block';block.textContent=high?'🧊':'🦀'
   block.style.fontSize=Math.min(unit*(high?.68:.21),width*(high?.23:.103))+'px'
   board.append(block);obstacles.push({block,x:1.04})
   next=elapsed+Math.max(.82,1.52-elapsed*.017)+Math.random()*.23
  }
  for(const ob of obstacles){
   ob.x-=dt*speed;ob.block.style.left=ob.x*100+'%'
   const gap=(ob.x-.14)*width+(ob.block.offsetWidth-runner.offsetWidth)/2
   const reach=runner.offsetWidth*.28+ob.block.offsetWidth*.28
   if(ob.passed)continue
   if(Math.abs(gap)<reach&&y*unit<ob.block.offsetHeight*.68){
    ob.passed=true;lives--;ob.block.style.opacity='.32'
    runner.animate([{opacity:.25},{opacity:1}],{duration:140,iterations:3})
    if(!lives)return g.finish('Fin del entrenamiento')
   }else if(gap< -reach){
    ob.passed=true;g.add(1)
    if(g.score*.85>=s.weight)return g.finish('¡Peso equilibrado!')
   }
  }
  if(obstacles[0]?.x< -.32)obstacles.shift().block.remove()
  g.frame=requestAnimationFrame(frame)
 }
 g.frame=requestAnimationFrame(frame)
}
// Torre. El siguiente bloque solo conserva el tramo apoyado sobre el anterior.
function towerGame(g){
 const b=g.board
 let x=0,base=22,width=56,direction=1,last=performance.now(),floor=1
 const stack=[]
 function brick(left,level,w){
  const el=document.createElement('div')
  el.className='iceBrick';el.style.left=left+'%';el.style.width=w+'%';el.style.bottom=level*8+'%'
  b.append(el);return el
 }
 stack.push(brick(base,0,width))
 let moving=brick(x,floor,width)
 function drop(){
  if(session!==g)return
  const perfect=Math.abs(base-x)<2.2
  if(!perfect){width-=Math.abs(base-x);base=Math.max(x,base)}
  if(width<2.5)return g.finish('¡Al agua!')
  moving.style.left=base+'%';moving.style.width=width+'%'
  if(perfect)moving.classList.add('exact')
  stack.push(moving);g.add(perfect?3:1)
  $('guide').textContent=perfect?'¡Perfecto! +3':'¡Sigue apilando! +1'
  if(floor===9){
   stack.shift().remove()
   stack.forEach((el,k)=>el.style.bottom=k*8+'%')
  }else floor++
  direction*=-1;x=direction>0?0:100-width
  moving=brick(x,floor,width)
 }
 function frame(now){
  if(session!==g)return
  x+=direction*(41+Math.min(70,g.score*2.7))*limit(now-last,0,45)/1000;last=now
  if(x<=0||x>=100-width){x=limit(x,0,100-width);direction=x===0?1:-1}
  moving.style.left=x+'%';g.frame=requestAnimationFrame(frame)
 }
 b.tabIndex=0;b.focus();b.onpointerdown=e=>{if(e.isPrimary)drop()}
 b.onkeydown=e=>{if(!e.repeat&&e.code==='Space')drop()}
 $('guide').textContent='Toca para colocar el bloque'
 g.frame=requestAnimationFrame(frame)
}
// Encuentra el camino de baldosas contiguas antes de que desaparezca.
function trailGame(g){
 const b=g.board,tiles=[],guide=$('guide')
 let round=0,lives=3,path=[],cursor=0,showing=false
 for(let i=0;i<16;i++){
  const tile=document.createElement('button')
  tile.setAttribute('aria-label','Isla '+(i+1));tile.onclick=()=>choose(i)
  b.append(tile);tiles.push(tile)
 }
 function route(){
  const target=Math.min(10,3+Math.floor(round/2))
  function extend(arr){
   if(arr.length===target)return arr
   const n=arr.at(-1),options=[n-4,n+4,n-1,n+1].filter(k=>k>=0&&k<16&&!arr.includes(k)&&(Math.abs(k-n)===4||Math.floor(k/4)===Math.floor(n/4)))
   while(options.length){
    const result=extend(arr.concat(options.splice(Math.floor(Math.random()*options.length),1)))
    if(result)return result
   }
  }
  return extend([Math.floor(Math.random()*16)])
 }
 function reveal(){
  path=route();cursor=0;showing=true
  guide.textContent='Memoriza la ruta · '+'❤️'.repeat(lives)
  tiles.forEach(t=>{t.textContent='';t.className=''})
  path.forEach((id,j)=>{tiles[id].textContent=j+1;tiles[id].className='lit'})
  g.later(()=>{
   path.forEach(id=>{tiles[id].textContent='';tiles[id].className=''})
   showing=false;guide.textContent='Toca del 1 al '+path.length+' · '+'❤️'.repeat(lives)
  },1300+path.length*100)
 }
 function choose(i){
  if(showing||session!==g||path.slice(0,cursor).includes(i))return
  const tile=tiles[i]
  if(path[cursor]!==i){
   showing=true;tile.textContent='✕';tile.className='miss'
   if(!--lives)return g.finish('Fin de la ruta')
   guide.textContent='¡Cuidado! · '+'❤️'.repeat(lives)
   return g.later(reveal,500)
  }
  tile.className='solved';tile.textContent=++cursor
  if(cursor===path.length){
   showing=true;g.add(path.length);round++
   guide.textContent='¡Ruta completa! +'+path.length;g.later(reveal,450)
  }
 }
 reveal()
}
// Los dos bucles se decodifican una sola vez, después del primer gesto.
let musicOn=true,context,player,musicGain,track='',musicRequest=0
const buffers=new Map()
try{musicOn=localStorage.nubiMusic!=='off'}catch{}
function musicButton(b){
 b.className='music'
 b.textContent=musicOn?'🔊':'🔇'
 b.setAttribute('aria-label',musicOn?'Silenciar música':'Activar música')
 b.onclick=()=>{
  musicOn=!musicOn
  try{localStorage.nubiMusic=musicOn?'on':'off'}catch{}
  document.querySelectorAll('button.music').forEach(musicButton)
  playMusic()
 }
}
async function playMusic(){
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 if(!AudioEngine)return
 const name=session?'arcade':'bahia'
 if(!musicOn||document.hidden||s.sleep&&!session){
  ++musicRequest;track=''
  player?.stop();player=null
  return
 }
 try{
  if(!context){
   context=new AudioEngine()
   musicGain=context.createGain();musicGain.gain.value=.35;musicGain.connect(context.destination)
  }
  if(context.state!=='running')context.resume().catch(()=>{})
  if(track===name)return
  const id=++musicRequest
  track=name
  if(!buffers.has(name))buffers.set(name,fetch('./'+name+'.mp3').then(r=>{
   if(!r.ok)throw Error()
   return r.arrayBuffer()
  }).then(data=>context.decodeAudioData(data)))
  const buffer=await buffers.get(name)
  if(id!==musicRequest)return
  player?.stop()
  player=context.createBufferSource();player.buffer=buffer;player.loop=true;player.connect(musicGain);player.start()
 }catch{
  buffers.delete(name)
  if(track===name)track=''
 }
}
musicButton($('music'))
document.addEventListener('click',()=>playMusic())
document.addEventListener('visibilitychange',()=>{if(context)playMusic()})

// Cada paisaje conserva su identificador de tienda aunque se intercalen accesorios.
function sceneIndex(id){return scenes.indexOf(catalog[id])}
const newViews=[
 ['Cabo del faro','⚓',85,'88c9ef ffd6ac 2487ac 065a81 f5dfbe','🕊️','lighthouse'],
 ['Dunas de miel','🐪',120,'f19b75 fff0ac d89362 b56758 f8d291','☀','dunes'],
 ['Bosque de abetos','🌲',145,'45889c c5ebce 3a9c92 145e74 c5e8bc','🍃','pine'],
 ['Colinas de lavanda','🪻',175,'a58cef ffd9db 8970cd 625ebc e3cbff','🦋','hills'],
 ['Puerto de papel','⛵',200,'72bcdb fff1c0 3abbbd 3278ae f8e1c4','☁','sails'],
 ['Ciudad de neón','🌃',240,'272460 a85ec1 503c86 192a63 8586ce','✦','city'],
 ['Puentes de otoño','🍁',265,'ef9577 ffe2ac 458896 19527a ffc997','🍂','bridge'],
 ['Arcoíris','🌈',305,'69bbf3 ffeacf 51cbd2 669ce1 ffd9ea','☁','rainbow'],
 ['Cumbres nevadas','🏔️',330,'6584bb f4c8c0 87ccea 256192 cfeeff','❄','peaks'],
 ['Valle de globos','🎈',385,'da91b0 ffda8a 46b0ca 5784b4 f7ddb5','✧','balloon'],
 ['Noche en el puerto','🛟',410,'111544 8862b6 2c4b96 212051 b2a8eb','✨','lighthouse'],
 ['Selva de hongos','🍄',475,'216f77 c8f9b5 3ca98a 12647b a5dfbd','🍃','mushroom'],
 ['Atlántida','🔱',950,'0b6088 2bd2c8 2d9eb7 123e71 87e1d4','🫧','temple','navigator'],
 ['Templo del sol','☀️',1200,'cb4864 ffcd6a a85963 674377 ffd69a','✦','temple','regular'],
 ['Luna de jade','🌙',1450,'122847 4fcfa7 126778 173858 97e6ba','✧','bridge','friendship'],
 ['Órbita violeta','🪐',1700,'110f3d 8a66d3 343471 261455 d7b7ff','✦','orbit','tower'],
 ['Reino de las nubes','☁️',2200,'387ee0 ffbdce 737dda b4cbfa ffeefa','✨','balloon','route'],
 ['Glaciar de zafiro','💠',2700,'112f68 68f7fa 147cb6 182977 b0eaff','💎','peaks','loot'],
 ['Bosque espectral','🦉',3200,'161436 5567a8 423979 171e55 9788cf','✦','mushroom','sailor'],
 ['Horizonte infinito','🌠',4800,'110b27 f071a0 572669 211334 edacdf','✧','orbit','soul']
]
function scenery(kind,ink,enchanted){
 const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
 const group=(x,y,k,body)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+body+'</g>'
 const path=(d,c=ink)=>'<path d="'+d+'" fill="'+c+'"/>'
 let art=''
 switch(kind){
 case 'lighthouse':
  art=path('M0 400L45 340L128 400Z')+path('M59 256L375 201L375 284Z','#fff7a85c')+
  group(55,356,1,'<path fill="#fff3d4" d="M-21 0L-10 -98H10L21 0Z"/><path fill="#d95257" d="M-18 -23L-16 -42H16L18 -23ZM-14 -64L-12 -81H12L14 -64ZM-20 -110L0 -130L20 -110Z"/><rect x="-11" y="-110" width="22" height="14" fill="#ffdb75" stroke="#424e78" stroke-width="4"/>')
  break
 case 'dunes':
 case 'hills':
  art=path('M0 390V290Q100 337 184 315T400 285V390Z','#fff4')+path('M0 397V316Q155 293 268 351T400 330V397Z',ink+'99')+path('M0 400Q230 304 400 347V400Z')
  break
 case 'pine':
  art=repeat(17,i=>group(i*25,400,.5+(i*19%9)/10,path('M-29 0L-12 -32H-25L-9 -69H-16L0 -118L19 -69H10L27 -32H13L29 0Z',i%2?ink:'#295a65')))
  break
 case 'sails':
  art=repeat(4,i=>group(46+i*102,409+(i%2)*37,.45+i*.14,path('M-46 0H46L30 15H-30Z')+path('M-5 -6H-39L-5 -82ZM2 -6V-92L40 -6Z','#fff8e4')))
  break
 case 'city':
  art=repeat(14,i=>group(i*30,280+i*37%88,1,'<rect width="28" height="120" fill="'+ink+'"/>'+repeat(6,j=>'<path d="M5 '+(7+j*14)+'h6m5 0h6" stroke="'+(j%2?'#ff9fc6':'#81ecff')+'" stroke-width="5"/>')))
  break
 case 'bridge':
  art='<g fill="none" stroke="'+ink+'"><path stroke-width="12" d="M-10 387Q200 223 410 387"/><path stroke-width="4" d="M-10 363Q200 199 410 363"/>'+repeat(11,i=>'<path d="M'+i*40+' '+(226+(i-5)**2*3)+'v103" stroke-width="6"/>')+'</g>'
  break
 case 'rainbow':
  art=repeat(6,i=>'<circle cx="200" cy="413" r="'+(186-10*i)+'" stroke="'+['#ff7992','#ffae62','#ffed74','#7ee9ac','#63c3fa','#b89af7'][i]+'" stroke-width="11" fill="none" stroke-dasharray="0 50 600 800" transform="rotate(160 200 413)"/>')
  break
 case 'peaks':
  art=repeat(6,i=>group(i*78,393,.62+(i*3%5)/6,path('M-82 0L0 -127L82 0Z')+path('M-33 -76L0 -127L31 -79L10 -93L1 -82L-9 -95Z','#f1fdff')))
  break
 case 'balloon':
  art=repeat(4,i=>group(51+95*i,250+(i*57%103),.5+i*.14,'<path d="M-9 37L-6 55H6L9 37" stroke="#854e43" fill="#bb7650" stroke-width="4"/><path d="M0 42C-115 -68 115 -68 0 42" fill="'+['#ff726d','#58def5','#ffbf44','#9762db'][i]+'"/><path d="M0 42C-42 -68 42 -68 0 42" fill="#fff5da"/>'))
  break
 case 'mushroom':
  art=repeat(7,i=>group(20+i*61,398,.55+(i*13%9)/9,path('M-10 0Q-3 -31 -7 -50H9L11 0Z','#ffe3c3')+path('M-35 -41Q-5 -134 35 -41Q0 -30 -35 -41',enchanted?'#b195ff':'#fa746a')+'<circle cx="-11" cy="-57" r="6" fill="white"/><circle cx="11" cy="-50" r="5" fill="white"/>'))
  break
 case 'temple':
  art=repeat(2,i=>group(57+286*i,397,1,path('M-52 -100L0 -136L52 -100ZM-49 -96H49V-86H-49ZM-50 -9H50V0H-50Z','#ffde97')+repeat(4,j=>'<rect x="'+(j*26-44)+'" y="-85" width="11" height="76" rx="3" fill="#fff0bd"/>')))
  break
 case 'orbit':
  art=repeat(2,i=>group(66+i*246,286-i*35,i?1.15:.72,'<circle r="49" fill="'+(i?'#fb93a8':'#87edfd')+'"/><ellipse rx="79" ry="15" transform="rotate(-24)" stroke="#ffedb9" stroke-width="6" fill="none"/>'))
  break
 }
 return '<g'+(enchanted?' class="magic"':'')+'>'+art+'</g>'
}
function extendStore(){
 for(const [name,emoji,cost,palette,particle,kind,goalId] of newViews){
  const scene=[name,emoji,cost,...palette.split(' ').map(c=>'#'+c),particle,'',kind,goalId]
  scenes.push(scene);addItem(3,scene,goalId)
 }
 for(const [label,sym,price,color,task] of [
  ['Guardián lunar','🌙',710,'#6853bc','sleep'],['Almirante','⚓',900,'#22578c','captain'],
  ['Lince boreal','🐾',1340,'#548693','gang'],['Trébol real','🍀',1550,'#179577','regular'],
  ['Estrella de rubí','⭐',2200,'#c73d64','tower'],['Casco celeste','🪽',3600,'#51acdc','soul']
 ])addItem(0,[label,sym,price,glow(hat(sym,color,true))],task)
 for(const [label,sym,price,color,task] of [
  ['Prisma','💠',880,'#0e9397','route'],['Centella','🌟',1400,'#db9240','aim'],['Eclipse','🌘',2600,'#534496','journal']
 ])addItem(1,[label,sym,price,glow(shades(color,'#77f9ff')+stamp(sym,157,113,23))],task)
 for(const [label,sym,price,color,task] of [
  ['Manto de invierno','❄️',820,'#4381c8','bath100'],['Rosa imperial','🌹',1900,'#ad3257','interiors'],['Oro de las islas','⚜️',3100,'#7845ac','sailor']
 ])addItem(2,[label,sym,price,glow(scarf(color,'#ffde81')+stamp(sym,158,204,29))],task)
 groups[4].sort((a,b)=>catalog[a][2]-catalog[b][2])
}

setupWorld();extendStore();archipelagoSetup();tick();say()
if(!coats[s.gender])profile()
setInterval(()=>{tick();if(!pet.classList.contains('happy'))say()},15000)
document.addEventListener('visibilitychange',()=>{tick();say()})
