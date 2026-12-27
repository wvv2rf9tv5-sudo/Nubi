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
function render(){
 document.body.classList.toggle('sleep',s.sleep)
 $('name').textContent=s.name;pet.setAttribute('aria-label','Acariciar a '+s.name)
 $('shop').innerHTML=icon(6)+s.coins+'<b>+</b>'
 $('wear').innerHTML='<g stroke="#355671" stroke-width="3.5" stroke-linejoin="round">'+outfits[s.item]+'</g>'
 document.querySelectorAll('em').forEach((el,i)=>{el.style.width=s.v[i]+'%';el.parentNode.parentNode.title=labels[i]+' '+Math.round(s.v[i])+'%'})
 document.querySelector('footer').innerHTML=['Comer','Baño','Jugar',s.sleep?'Despertar':'Dormir'].map((a,i)=>'<button style="background:'+['#ffda82','#93edff','#ffacc0','#ccbcff'][i]+'">'+icon(i)+a+'</button>').join('')
 try{localStorage.nubi1=JSON.stringify(s)}catch{}
}
function tick(){
 let t=Math.max(0,Date.now()-s.time)/60000;s.time=Date.now()
 s.v=s.v.map((v,i)=>Math.min(100,Math.max(0,v-t*[.32,.2,.26,s.sleep?-45:.24][i])))
 render()
}
let timeout
function say(msg){
 clearTimeout(timeout)
 $('msg').innerHTML=msg|| (s.sleep?'Zzz… ☾':Math.min(...s.v)<30?['¡Tengo hambre!','¿Un bañito?','¿Jugamos?','Tengo sueño…'][s.v.indexOf(Math.min(...s.v))]:'¡Hola! <b>♥</b>')
 if(msg)timeout=setTimeout(()=>say(),3000)
}
function care(i,n,msg){
 s.v[i]=Math.min(100,s.v[i]+n);render();say(msg)
 pet.classList.add('happy');setTimeout(()=>pet.classList.remove('happy'),550)
}
pet.onclick=()=>s.sleep?say('Zzz…'):care(2,5,'¡Más mimos! <b>♥</b>')
function menu(title,items){
 panel.innerHTML='<h2>'+title+'</h2>'
 for(let [label,action] of [...items,['Cerrar',()=>{}]]){
 let b=document.createElement('button');b.innerHTML=label;b.onclick=()=>{panel.close();action()};panel.append(b)}
 panel.showModal()
}
$('name').onclick=()=>{
 menu('¿Cómo se llama?', [['Guardar',()=>{s.name=$('nick').value.trim()||s.name;render()}]])
 let input=document.createElement('input');input.id='nick';input.maxLength=10;input.value=s.name;panel.children[0].after(input);input.select()
}
$('shop').onclick=()=>menu('Tienda · '+s.coins+' monedas',['Sin accesorio','Lazo','Corona','Gorro'].map((v,i)=>{
 let price=[0,15,50,30][i]
 return [v+(s.item===i?' ✓':s.owned.includes(i)?' · Poner':' · '+price+' 🪙'),()=>{
 if(!s.owned.includes(i)){if(s.coins<price)return say('¡Pesca para ganar monedas!');s.coins-=price;s.owned.push(i)}
 s.item=i;care(2,5,'¿Qué tal me queda?')
 }]
}))
document.querySelector('footer').onclick=e=>{
 let i=[...e.currentTarget.children].indexOf(e.target.closest('button'));if(i<0)return
 tick()
 if(i===3){s.sleep=!s.sleep;render();say(s.sleep?'Zzz… ☾':'¡Buenos días!');return}
 if(s.sleep)return say('¡Despiértame primero!')
 if(i===0)menu('Hora de comer',[['🐟 Sardina',()=>care(0,20,'¡Ñam, ñam!')],['🦐 Gambita',()=>care(0,15,'¡Qué rica!')],['🦑 Calamar',()=>care(0,25,'¡Mi favorito!')]])
 if(i===1){care(1,35,'¡Qué fresquita!');for(let j=0;j<20;j++){
 let el=document.createElement('span');el.style='position:absolute;pointer-events:none;border:2px solid white;background:#9beaff88;border-radius:100%;width:'+ (12+Math.random()*34)+'px;aspect-ratio:1;left:'+Math.random()*90+'%;bottom:10%';pet.append(el);el.animate([{opacity:1},{transform:'translateY(-36vh)',opacity:0}],1000+Math.random()*1300).onfinish=()=>el.remove()}}
 if(i===2)menu('Pesca rápida',[['Toca los peces durante 15 segundos para ganar monedas.<br><br>▶ Empezar',play]])
}
function play(){
 arena.hidden=false;let score=0,end=Date.now()+15000
 arena.innerHTML='<strong></strong><p>¡Toca los peces!</p>'
 let hud=arena.firstChild
 function spawn(){
 let f=document.createElement('button');f.innerHTML=icon(0);f.style.left=Math.random()*(arena.clientWidth-75)+'px';f.style.top=0;arena.append(f)
 let motion=f.animate([{transform:'translateY('+arena.clientHeight+'px)'},{transform:'translateY(100px)'}],3000)
 motion.onfinish=()=>f.remove()
 f.onpointerdown=()=>{score++;f.remove()}
 }
 spawn();let id=setInterval(spawn,550)
 let clock=setInterval(()=>{
 let left=Math.ceil((end-Date.now())/1000);hud.textContent=left+' s　🐟 '+score
 if(left<=0){clearInterval(clock);clearInterval(id);arena.hidden=true;arena.replaceChildren();s.coins+=score;s.v[3]=Math.max(0,s.v[3]-6);care(2,10+score,'¡Otra vez!');menu('¡Fin de la pesca!<br>+'+score+' monedas',[['Volver a jugar',play]])}
 },100)
}
tick();say();setInterval(()=>{tick();say()},30000);document.addEventListener('visibilitychange',tick)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>say('Sin conexión aún no disponible'))
