const vm=require('vm'),fs=require('fs'),assert=require('node:assert')
const els={}
class El{
 set id(value){this._id=value;els[value]=this}
 get id(){return this._id}
 constructor(){this.style={setProperty(){}};this.dataset={};this.children=[];this.hidden=true;this.classList={add(){},remove(){},toggle(){}}}
 get firstChild(){return this.children[0]??new El}
 get innerHTML(){return this.html}
 set innerHTML(t){this.html=t;this.children=[];if(t.includes('id="board"'))els.board=new El}
 replaceChildren(){this.children=[]}
 insertAdjacentHTML(){}showModal(){this.open=true}
 close(){this.open=false}
 removeAttribute(){}focus(){}
 setPointerCapture(){}setAttribute(){} addEventListener(){}querySelector(k){return get(k)}querySelectorAll(){return []}
 append(e){if(e.id)els[e.id]=e;this.children.push(e);e.isConnected=true}remove(){this.isConnected=false;delete els[this.id]}animate(){return {cancel(){}}}
 getBoundingClientRect(){return {left:100,top:100,width:30,height:30}}
}
function get(id){return els[id]??=new El}
const document={body:new El,getElementById:id=>id==='bite'?els[id]:get(id),querySelector:get,querySelectorAll:()=>[],createElement:()=>new El,addEventListener(){}}
const env={assert,console,window:new El,document,navigator:{},localStorage:{nubi1:JSON.stringify({name:'Luna',v:[10,13,16,19],time:Date.now(),item:2,coins:40,owned:[0,2]})},performance,innerWidth:390,innerHeight:840,cancelAnimationFrame(){},requestAnimationFrame(){},setTimeout,clearTimeout,setInterval(){},get}
let draw,now=0
env.performance={now:()=>now}
env.requestAnimationFrame=fn=>{draw=fn}
env.step=dt=>draw(now+=dt)
const source=['life.js','alerts.js','world.js','cloud.js','islands.js','extras.js','game.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
Object.assign(env,{btoa,atob,TextDecoder,TextEncoder})
vm.runInNewContext(source+`
panel.close();s.gender='f';s.coins=500;s.v.fill(80);render()
const a=island()
const legacy=JSON.parse(snapshot())
delete legacy.game.world.island;legacy.game.world.extraRooms.length=3;legacy.game.best.length=10
const old=readSave(JSON.stringify(legacy));initRooms(old.world)
assert.equal(old.best.length,16);assert.equal(old.world.extraRooms.length,7);assert(validIslands(old.world.island))
kitchen();panel.children[0].onclick()
assert.equal(a.cooked[0],1);assert.equal(a.bag[0],0);assert.equal(a.bag[13],0)
const money=s.coins;feed(plates[0]);assert.equal(a.cooked[0],0);assert.equal(s.coins,money);closeTray()
garden();panel.children[0].onclick();panel.children[0].onclick()
assert.equal(a.plots[0].water,false);panel.children[0].onclick();assert(a.plots[0].end>Date.now())
a.plots[0].end=Date.now()-1;panel.children[0].onclick();assert.equal(a.bag[8],3)
for(let i=0;i<8;i++){house(i);roomEditor(i);interior(i)}
for(const fn of [hub,quests,fishing,kitchen,mapPage,collections,skinShop,historyPage,rewards,neighbors,aquarium])fn()
hub()
const destinations=Array.from({length:5},(_,i)=>get('group'+i).children.slice(-4)).flat()
assert.equal(new Set(destinations.map(b=>b.innerHTML)).size,20)
panel.scrollTop=123
destinations[1].onclick()
assert(panel.innerHTML.includes('Premios'))
const opened=s.world.chests
panel.children[0].onclick()
assert.equal(s.world.chests,opened+1)
assert(panel.children[0].disabled)
get('backWorld').onclick({})
assert.equal(panel.scrollTop,123)
destinations[4].onclick()
get('activities').children.at(-1).onclick()
assert(panel.innerHTML.includes('Cocina'))
get('backWorld').onclick({})
assert(panel.innerHTML.includes('Mi mundo'))
a.tasks.fill(10)
for(let i=0;i<4;i++){quests();panel.children[i].onclick()}
assert.equal(a.claimed.length,4)
quests();assert(panel.children[3].disabled)
a.gems=80;skinShop();panel.children[2].onclick();assert.equal(a.skin,2)
collections();panel.children.find(b=>b.innerHTML.includes('Tiara del alba')).onclick()
assert.equal(s.gear[0],rareStart)
assert.equal(readSave(snapshot()).gear[0],rareStart)
const other='abcd1234abcd1234'
postcard(other,'gift')
const present=get('post').value
assert(!present.includes('nubiCloud'))
a.user=other;const count=s.world.food[3]
openPost(present);openPost(present);assert.equal(a.pals.length,1);assert.equal(s.world.food[3],count+1)
assert.equal(readSave(snapshot()).world.island.pals.length,1)
a.xp=10000;assert.equal(level(),100)
for(let i=10;i<16;i++){
 panel.close();startGame(i);const b=session.board
 b.clientWidth=340;b.clientHeight=500
 if([10,11,15].includes(i))step(16)
 if(i===12)assert.equal(b.children.length,9)
 if(i===13)assert.equal(b.children.length,36)
 if(i===14)assert.equal(get('kick').children.length,3)
 if(i===15)assert.equal(get('paddles').children.length,2)
 session.add(2);session.finish('Fin')
 assert.equal(s.best[i],2)
}
console.log('OK: v11 migration, meals, crops, rooms, quests, skins, hats, gift replay, backup and six games')
`,env)
