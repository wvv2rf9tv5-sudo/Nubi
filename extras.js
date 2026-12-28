const extraGames=[
 ['🏂','Snowboard','Desliza a izquierda y derecha para esquivar los pinos y pasar entre las banderas. Tienes tres vidas.',35],
 ['🐟','Cazapeces','Arrastra por el agua para perseguir peces. Evita las mandíbulas de los tiburones.',35],
 ['🧩','Rompecabezas','Toca dos piezas para intercambiar su sitio. Reconstruye la foto de tu foca. Las piezas bien colocadas se iluminan.',55],
 ['🫧','Explosión de colores','Toca grupos de tres o más burbujas iguales conectadas por los lados. Los grupos grandes dan más puntos.',40],
 ['⚽','Penaltis','En ataque elige un lado para chutar. En defensa toca el lado que señala la flecha antes de que llegue el balón.',0],
 ['🏁','Carrera de focas','Alterna las aletas izquierda y derecha para nadar. Repetir lado frena el avance. ¡Llega antes que las otras dos focas!',25]
]
function sprite(g,text,x,y,size){
 const el=document.createElement('span')
 el.className='moving';el.textContent=text;el.style.fontSize=size+'px';g.board.append(el)
 const o={el,x,y}
 place(o);return o
}
function place(o){o.el.style.left=o.x+'%';o.el.style.top=o.y+'%'}
function runFrames(g,step){
 let last=performance.now(),elapsed=0
 function frame(now){
  if(g!==session)return
  const dt=limit((now-last)/1000,0,.05)
  last=now;elapsed+=dt;step(dt,elapsed)
  if(session===g)g.frame=requestAnimationFrame(frame)
 }
 g.frame=requestAnimationFrame(frame)
}
function steer(g,fn){
 const move=e=>{
  const r=g.board.getBoundingClientRect()
  fn(limit((e.clientX-r.left)*100/r.width,6,94),limit((e.clientY-r.top)*100/r.height,6,94))
 }
 g.board.onpointerdown=e=>{g.board.setPointerCapture(e.pointerId);move(e)}
 g.board.onpointermove=e=>{if(e.buttons)move(e)}
}
function downhill(g){
 const hero=sprite(g,'🏂',50,78,42),gates=[]
 let lives=3,next=0,target=50
 steer(g,x=>target=x)
 runFrames(g,(dt,t)=>{
  hero.x+=limit(target-hero.x,-125*dt,125*dt);place(hero)
  if(t>next){
   const lane=18+Math.random()*64
   gates.push({lane,items:[sprite(g,'🌲',lane<50?lane+31:lane-31,-7,34),sprite(g,'🚩',lane-12,-7,27),sprite(g,'🚩',lane+12,-7,27)]})
   next=t+1.25-t*.016
  }
  for(const gate of gates){
   for(const item of gate.items){item.y+=dt*(34+t*1.35);place(item)}
   const tree=gate.items[0]
   if(!gate.done&&tree.y>=76){
    gate.done=true
    if(Math.abs(hero.x-tree.x)<10){lives--;hero.el.animate([{opacity:0},{opacity:1}],300)}
    else if(Math.abs(hero.x-gate.lane)<12)g.add(2)
   }
  }
  if(gates[0]?.items[0].y>110)gates.shift().items.forEach(o=>o.el.remove())
  $('guide').textContent='❤️'.repeat(lives)+' · Pasa entre las banderas'
  if(!lives)g.finish('Fin del descenso')
 })
}
function hunt(g){
 const seal=sprite(g,'🦭',50,50,45),swimmers=[]
 let lives=3,toX=50,toY=50,safe=0,next=0
 steer(g,(x,y)=>{toX=x;toY=y})
 runFrames(g,(dt,t)=>{
  seal.x+=limit(toX-seal.x,-100*dt,100*dt);seal.y+=limit(toY-seal.y,-85*dt,85*dt);place(seal)
  if(t>next){
   const bad=Math.random()<.28,left=Math.random()<.5
   const o=sprite(g,bad?'🦈':'🐟',left?-6:106,8+Math.random()*84,bad?49:29)
   o.dx=(left?1:-1)*(bad?38+t:22+Math.random()*14);o.bad=bad
   o.el.style.scale=left?'-1 1':'1';swimmers.push(o);next=t+.42
  }
  for(let i=swimmers.length-1;i>=0;i--){
   const o=swimmers[i]
   o.x+=dt*o.dx;o.y+=dt*9*Math.sin(t*4+i);place(o)
   const hit=Math.hypot((o.x-seal.x)*g.board.clientWidth/100,(o.y-seal.y)*g.board.clientHeight/100)<(o.bad?38:34)
   if(hit||o.x< -10||o.x>110){
    swimmers.splice(i,1);o.el.remove()
    if(hit&&!o.bad)g.add(1)
    if(hit&&o.bad&&t>safe){lives--;safe=t+1;seal.el.animate([{opacity:.1},{opacity:1}],600)}
   }
  }
  $('guide').textContent='❤️'.repeat(lives)+' · Sigue a los peces'
  if(!lives)g.finish('¡A la orilla!')
 })
}
function puzzle(g){
 const tiles=Array.from({length:9},(_,i)=>i)
 for(let i=8;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}
 if(tiles.every((n,i)=>n===i))tiles.reverse()
 let from=-1,moves=0
 function draw(){
  g.board.replaceChildren()
  tiles.forEach((v,i)=>{
   const b=option('<svg viewBox="'+(v%3*120)+' '+(Math.floor(v/3)*90-20)+' 120 90"><use href="#model"/>'+clothes(s.gear)+'</svg>',()=>{
    if(from<0)from=i
    else{
     if(from!==i){[tiles[i],tiles[from]]=[tiles[from],tiles[i]];moves++}
     from=-1
    }
    if(tiles.every((n,k)=>n===k)){g.add(Math.max(8,32-moves));return g.finish('¡Foto completa!')}
    draw()
   },false,g.board)
   b.className=from===i?'focus12':v===i?'fit12':''
   b.setAttribute('aria-label','Pieza '+(v+1))
  })
  $('guide').textContent='Movimientos · '+moves
 }
 draw()
}
function burstGame(g){
 const colors=['🔴','🟢','🟡','🔵','🟣']
 const roll=()=>Math.floor(Math.random()*colors.length)
 let cells=Array.from({length:36},roll)
 function groupOf(n){
  const found=new Set([n])
  for(const k of found)for(const j of [k-6,k+6,k-1,k+1]){
   if(cells[j]===cells[n]&&(Math.abs(j-k)===6||Math.floor(k/6)===Math.floor(j/6)))found.add(j)
  }
  return found
 }
 function draw(){
  if(!cells.some((v,i)=>groupOf(i).size>=3))cells[0]=cells[1]=cells[2]
  g.board.replaceChildren()
  cells.forEach((color,i)=>option(colors[color],()=>{
   const batch=groupOf(i)
   if(batch.size<3){$('guide').textContent='Busca tres del mismo color';return}
   g.add(batch.size-2)
   for(let x=0;x<6;x++){
    let y=5
    for(let k=30+x;k>=0;k-=6)if(!batch.has(k))cells[y--*6+x]=cells[k]
    while(y>=0)cells[y--*6+x]=roll()
   }
   $('guide').textContent='¡Grupo de '+batch.size+'!';draw()
  },false,g.board))
 }
 $('guide').textContent='Toca grupos de 3 o más';draw()
}
function penalties(g){
 let turn=0,aim=-1,ready=false,timeoutId
 const b=g.board
 b.innerHTML='<div class="net">🥅</div><div id="football">⚽</div><div id="kick"></div>'
 const ball=$('football'),kick=$('kick')
 ;['⬅️','⬆️','➡️'].forEach((arrow,i)=>option(arrow,()=>shoot(i),false,kick))
 function next(){
  ready=true;aim=Math.floor(Math.random()*3)
  ball.style.left='50%';ball.style.top=turn%2?'25%':'64%'
  $('guide').textContent=turn%2?'¡Para el balón! '+['⬅️','⬆️','➡️'][aim]:'Elige dónde chutar · '+(turn/2+1)+'/5'
  timeoutId=g.later(()=>shoot(-1),turn%2?1350-turn*50:4500)
 }
 function shoot(i){
  if(!ready)return
  ready=false;clearTimeout(timeoutId)
  const save=turn%2,ok=i>=0&&(save?i===aim:i!==aim)
  if(ok)g.add(3)
  ball.style.left=(20+30*(save?aim:Math.max(i,0)))+'%';ball.style.top=save?'64%':'25%'
  $('guide').textContent=ok?(save?'¡Parada!':'¡Gol!'):'¡Se escapó!'
  turn++;g.later(()=>turn===10?g.finish('Final del partido'):next(),880)
 }
 $('time').textContent='5 rondas';next()
}
function race(g){
 const racers=['🦭','🦭','🦭'].map((sym,i)=>sprite(g,sym,10,19+i*21,43))
 racers.forEach((o,i)=>o.el.style.filter='hue-rotate('+i*80+'deg) drop-shadow(0 3px '+['#fdcd24','#ba8fff','#7ee5ff'][i]+')')
 let prev=-1,last=0
 const buttons=document.createElement('div');buttons.id='paddles';g.board.append(buttons)
 ;['Izquierda','Derecha'].forEach((text,i)=>option(text,()=>{
  const now=performance.now()
  if(now-last<75)return
  last=now;racers[0].x=Math.max(10,racers[0].x+(prev===i?-1:2.7));prev=i
 },false,buttons))
 $('guide').textContent='Eres la de arriba · Alterna las aletas'
 runFrames(g,(dt,t)=>{
  racers[1].x+=dt*(6.4+Math.sin(t*3));racers[2].x+=dt*(5.6+Math.cos(t*2))
  racers.forEach(place)
  if(racers.some(o=>o.x>=90)){
   const win=racers[0].x>=90;g.add(win?30:Math.floor((racers[0].x-10)/6))
   g.finish(win?'¡Primera posición!':'¡Fin de carrera!')
  }
 })
}
