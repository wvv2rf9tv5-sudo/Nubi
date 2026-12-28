// Tiempo real, incluidas las horas que la aplicación ha estado cerrada.
const MINUTE=60000, HOUR=60*MINUTE, DAY=24*HOUR
const stages=[
 {day:0,label:'Bebé',rate:1.55,scale:.60,poo:24},
 {day:7,label:'Cría',rate:1.32,scale:.71,poo:44},
 {day:15,label:'Juvenil',rate:1.17,scale:.82,poo:70},
 {day:23,label:'Joven',rate:1.07,scale:.92,poo:100},
 {day:30,label:'Adultez',rate:1,scale:1,poo:135}
]
const limit=(v,min,max)=>Math.min(max,Math.max(min,v))
function phaseAt(state,time){
 return stages.reduce((n,stage,i)=>time-state.born>=stage.day*DAY?i:n,0)
}
const intervalPoo=stage=>stage.poo*MINUTE*(.75+Math.random()*.5)
const illnessDelay=()=>DAY*(3+Math.random()*5)
function initLife(state,now){
 state.messRoll??=Math.random()
 if(state.born!=null)return
 state.born=now
 state.weight=0
 state.low=[0,0,0,0]
 state.sick=''
 state.messes=0
 state.nextMess=now+intervalPoo(stages[0])
 state.nextCold=now+illnessDelay()
 state.safeUntil=now+HOUR*3
 state.gestures=[]
}
// Los límites se calculan en hora local para respetar los cambios de hora.
function restFactor(state,time){
 const hour=new Date(time).getHours()
 const night=hour>=23||hour<8
 if(state.sleep&&night)return .02
 return (state.sleep||night) ? .05 : 1
}
function nextPeriod(time){
 const date=new Date(time),h=date.getHours()
 date.setHours(h<8?8:h<23?23:32,0,0,0)
 return date.getTime()
}
function careRates(state,time){
 const mult=stages[phaseAt(state,time)].rate*restFactor(state,time)
 return rates(state.sleep).map((r,i)=>r<0?r:r*mult*(i===1?1+.35*state.messes:1))
}
// El avance real y la previsión de avisos recorren los mismos tramos.
function careSegment(state,at,until){
 const phase=phaseAt(state,at)
 if(state.messes<2&&state.nextMess<=at){
  state.messes++
  state.v[1]=Math.max(0,state.v[1]-7*restFactor(state,at))
  state.nextMess=at+stages[phase].poo*MINUTE*(.75+.5*state.messRoll)
 }
 const boundary=phase<4?state.born+stages[phase+1].day*DAY:Infinity
 const end=Math.min(until,nextPeriod(at),boundary,state.messes<2?state.nextMess:Infinity)
 return {end,drain:careRates(state,at)}
}
function evolve(state,now){
 let at=state.time
 if(now<=at)return
 // No se imputan enfermedades ni pérdida de peso a una partida anterior a esta versión.
 if(at<state.born){
  const until=Math.min(now,state.born)
  state.v=state.v.map((v,i)=>limit(v-(until-at)/MINUTE*rates(state.sleep)[i],0,100))
  at=until
 }
 while(at<now){
  const {end,drain}=careSegment(state,at,now)
  const dt=end-at
  state.v=state.v.map((v,i)=>{
   const rate=drain[i],value=limit(v-rate*dt/MINUTE,0,100)
   const below=rate>0?Math.max(0,dt-Math.max(0,v-20)*MINUTE/rate):Math.min(dt,Math.max(0,20-v)*MINUTE/-rate)
   const duration=(v<20?state.low[i]:0)+below
   if(!state.sick&&duration>=3*HOUR&&end>=state.safeUntil)state.sick=['hambre','falta de higiene','tristeza','cansancio'][i]
   state.low[i]=value<20?duration:0
   if(i===0&&below>0)state.weight=Math.max(-40,state.weight-below/HOUR*4)
   return value
  })
  at=end
 }
 if(!state.sick&&now>=state.nextCold&&now>=state.safeUntil)state.sick='resfriado'
 state.time=now
}
function weightName(w){
 return w<=-23?'Muy delgada':w< -5?'Delgada':w>23?'Muy redondita':w>5?'Redondita':'Equilibrada'
}
function healthView(){
 const stage=phaseAt(s,s.time),age=limit((s.time-s.born)/DAY,0,30)
 s.counts.age=Math.floor(age)
 s.v.forEach((v,i)=>{if(v>=20)s.low[i]=0})
 if(s.sleep&&s.v[3]>=20)s.low[3]=0
 $('age').textContent=stages[stage].label+' · '+Math.floor(age)+'/30 días'
 $('ageBar').value=age
 $('vitals').textContent=s.sick?'🤒 Curar':'❤️ Salud'
 $('vitals').classList.toggle('ill',!!s.sick)
 main.classList.toggle('unwell',!!s.sick)
 main.style.setProperty('--size',stages[stage].scale)
 // La cabeza mantiene las mismas referencias para ojos, boca y sombreros.
 const w=s.weight/40,left=46-31*w,right=275+31*w,bottom=224+9*w
 $('bodyFur').setAttribute('d','M'+left+' 151C'+(43-14*w)+' 86 67 21 146 21Q129 0 162 16Q185 -7 179 20C255 22 '+(278+14*w)+' 86 '+right+' 151C'+(right+8)+' 201 '+(right+6)+' '+bottom+' 184 '+bottom+'C94 '+bottom+' '+(left-6)+' 217 '+left+' 151Z')
 $('flippers').setAttribute('d','M'+(left+15)+' 167c-32 6 -51 60 -14 48q23 -6 37 -25M'+(right-27)+' 167c45 6 62 61 19 49q-23 -7 -36 -25')
 $('grime').setAttribute('opacity',limit((80-s.v[1])/50,0,.78))
 $('smudges').setAttribute('opacity',limit((60-s.v[1])/25,0,1))
 $('eye').setAttribute('transform','scale('+(1.22-stage*.055)+')')
 $('babyCurl').style.display=stage<2?'':'none'
 $('weightTag').textContent=Math.abs(s.weight)>5?weightName(s.weight):''
 for(let i=0;i<2;i++)$('mess'+i).hidden=i>=s.messes
}
function removeMess(i){
 tick()
 if(i>=s.messes)return
 const r=$('mess'+i).getBoundingClientRect()
 s.messes--;s.messRoll=Math.random();s.nextMess=s.time+intervalPoo(stages[phaseAt(s,s.time)])
 tally('cleanups');bond('limpieza')
 s.v[1]=Math.min(100,s.v[1]+4)
 render();burst(r.left+20,r.top,'🫧',7);say('¡Todo limpio!')
}
function medicate(){
 tick()
 if(!s.sick)return
 s.sick='';s.low.fill(0);s.safeUntil=s.time+3*HOUR;s.nextCold=s.time+illnessDelay()
 tally('cures');bond('cura',5);render();say('¡Ya estoy mejor!')
 burst(innerWidth/2,innerHeight*.55,'💗',10)
}
function healthPanel(){
 closeTray();tick()
 const phase=phaseAt(s,s.time)
 const actions=[]
 if(s.sick)actions.push(['💊 Dar medicina · Gratis',medicate])
 actions.push(['🏃 Ejercicio · Saltos',()=>{if(s.sleep)return say('Despiértame para saltar');instructions(7)}])
 menu('Cuidados',actions)
 panel.querySelector('h2').insertAdjacentHTML('afterend',
  '<div class="phases">'+stages.map((v,i)=>'<div class="'+(i===phase?'now':'')+'">'+v.label+'<small>Día '+v.day+'</small></div>').join('')+'</div>'+
  '<p>'+(s.sick?'🤒 Malestar por '+s.sick+'. Dale la medicina y revisa sus barras.':'💚 Buena salud')+'</p>'+
  '<b>Constitución · '+weightName(s.weight)+'</b><div class="balance"><i style="left:'+limit(50+s.weight*1.16,3,97)+'%"></i></div>'+
  '<p>De 23:00 a 08:00 o al dormir, las barras bajan un 95 % más despacio. Si coinciden ambos, un 98 %.</p>'+
  '<p>La comida que pasa del 100 % aumenta el peso. Con hambre por debajo del 20 % irá adelgazando. Alimenta a tu foca si está delgada o entrena en Saltos para gastar el exceso.</p>'+
  '<p>Si una barra pasa 3 horas seguidas bajo el 20 %, puede enfermar. También puede resfriarse al azar. Toca cada 💩 para limpiar.</p>'+
  '<p>Prueba a mantener pulsado para abrazar, dar dos toques o deslizar hacia arriba.</p>')
}
function meal(state,amount){
 const extra=Math.max(0,state.v[0]+amount-100)
 const used=amount-extra
 if(state.weight<0)state.weight=Math.min(0,state.weight+used*.24)
 state.weight=Math.min(40,state.weight+extra*.45)
 return extra
}
function feed(food){
 tick()
 const [name,,f,j,e,price]=food,i=foods.indexOf(food),c=s.world.food[i]?0:price
 if(s.coins<c)return
 const dish=plates.indexOf(food)
 if(i<0&&(dish<0||island().cooked[dish]<1))return
 const loved=i===favorite()||dish>=0
 if(dish>=0)island().cooked[dish]--;else island().likes[i]++
 earn(6,4);chirp(1)
 const excess=meal(s,f)
 if(s.world.food[i])s.world.food[i]--;tally('meals');bond('comidas')
 if(i>=0&&!s.flavors.includes(name))s.flavors.push(name)
 s.coins-=c;s.v[2]=Math.min(100,s.v[2]+j+(loved?6:0));s.v[3]=Math.min(100,s.v[3]+e)
 care(0,f,excess>.1?'¡Qué comilona! Peso ↑':'¡Ñam! +'+f+' de comida')
 serve()
 $('hint').textContent=(loved?'¡Mi favorito! ♥ +6':name)+' · Comida '+Math.floor(s.v[0])+' % · Arrastra otro alimento'
}
