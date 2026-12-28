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
vm.runInNewContext(source+`
panel.close();s.gender='f';s.v.fill(90);s.weight=12;s.sleep=false;render()
assert.equal(scenes.length,34);assert.equal(special.size,29)
assert.equal(catalog.length,118);assert.equal(prizeStart,70)
assert.equal(goals.length,54)
for(const entry of special.values())assert(goals.some(g=>g.id===entry.goal),entry.goal)
for(let i=0;i<scenes.length;i++){
 const id=catalog.indexOf(scenes[i]);assert.equal(sceneIndex(id),i)
 if(i<14)assert.equal(id,i+27)
 assert(!landscape(i).includes('undefined'))
 s.gear[3]=id;s.owned.push(id);render()
 assert.equal(readSave(snapshot()).gear[3],id)
}
const legacy=JSON.parse(snapshot())
legacy.game.best=[1,2,3,4,5,6,7,18]
assert.equal(readSave(JSON.stringify(legacy)).best.join(','),'1,2,3,4,5,6,7,18,0,0,0,0,0,0,0,0')
arcade();assert.equal(get('library').children.length,15)
assert(!get('library').children.some(b=>b.innerHTML.includes('Saltos')))
panel.close()
const before=s.coins
startGame(7)
const b=session.board
Object.assign(b,{clientWidth:360,clientHeight:545})
get('runner').offsetWidth=65
const jumpEvent={isPrimary:true,pointerId:1}
function jump(hold){
 b.onpointerdown(jumpEvent)
 let peak=0
 for(let i=0;i<52;i++){
  if(i===hold)b.onpointerup(jumpEvent)
  step(16)
  peak=Math.max(peak,parseFloat(get('runner').style.transform.split('(-')[1]))
 }
 return peak
}
const short=jump(0),medium=jump(7),high=jump(24)
assert(short>0&&medium>short&&high>medium)
assert(get('guide').textContent.includes('×1.1'))
session.add(4);session.finish('Fin')
assert.equal(s.coins,before);assert.equal(s.weight,8.6);assert(!s.counts.games)
panel.close();startGame(8)
for(let k=0;k<12;k++)step(45)
session.board.onpointerdown(jumpEvent)
assert.equal(session.score,3);session.finish('Fin')
panel.close();startGame(9)
assert.equal(session.board.children.length,16)
assert.equal(session.board.children.filter(t=>t.className==='lit').length,3)
session.finish('Fin',true)
assert.equal(s.best[8],3)
assert.equal(s.coins,before+3)
console.log('OK: 15 games, 3 jump heights, acceleration, weight, rewards, 34 scenes, 29 mythics and old saves')
`,env)
