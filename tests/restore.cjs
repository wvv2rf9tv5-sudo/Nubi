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
;(async()=>{
 const {default:backend,Care}=await import('../avisos.mjs')
 const db=new Map();db.put=(k,v)=>db.set(k,v)
 const obj=new Care({storage:db,blockConcurrencyWhile:f=>f()})
 const envServer={ALARMS:{idFromName:s=>s,get:id=>({fetch:(u,opts)=>obj.fetch(new Request(u,opts))})}}
 const send=(url,options)=>backend.fetch(new Request(url,{...options,headers:{...options.headers,Origin:'https://wvv2rf9tv5-sudo.github.io'}}),envServer)
 Object.assign(env,{fetch:send,crypto,btoa,atob,TextEncoder,TextDecoder,AbortSignal})
 const events=[];document.addEventListener=(name,cb)=>{if(name==='visibilitychange')events.push(cb)};env.hide=()=>{document.hidden=true;events.forEach(cb=>cb());document.hidden=false};env.location={reload:env.hide}
await vm.runInNewContext(fs.readFileSync('life.js','utf8')+'\n'+fs.readFileSync('alerts.js','utf8')+'\n'+['world.js','cloud.js','islands.js','extras.js','game.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
;(async()=>{
 const disk=()=>JSON.parse(localStorage.nubi1)
 function loadPreview(){
  const button=panel.children.at(-1)
  assert.equal(button.innerHTML,'Recuperar esta partida')
  button.onclick()
 }
 s.gender='f';s.coins=777;s.name='Mar';s.world.bond=120
 s.world.currentRoom=2;s.world.extraRooms[1]=[1,0,3,0]
 render()
 const saved=snapshot()
 s.name='Luna';s.coins=30;s.world.bond=4;s.server='device';render()
 const previousGame=s
 previewSave(saved);loadPreview();hide()
 assert.equal(s.name,'Mar');assert.equal(disk().coins,777)
 assert.equal(s.server,'device');assert.equal(s.world.bond,120)
 assert.equal(s.world.extraRooms[1][2],3)
 assert.equal(readSave(localStorage.nubiUndo).name,'Luna')
 const restored=s
 s=previousGame;render();assert.equal(disk().name,'Mar')
 s=restored
 previewSave(localStorage.nubiUndo);loadPreview();hide()
 assert.equal(disk().name,'Luna');assert.equal(s.coins,30)
 const old=JSON.parse(saved)
 delete old.game.world.extraRooms;delete old.game.world.currentRoom
 delete s.gender
 previewSave(JSON.stringify(old));loadPreview();hide()
 assert.equal(disk().name,'Mar');assert.equal(s.world.extraRooms.length,7)
 console.log('OK: file restore, backgrounding, stale window, undo, welcome, v8')
 const c={url:'https://test.example.workers.dev',key:to64(crypto.getRandomValues(new Uint8Array(32))),rev:0}
 await uploadSave(c);assert.equal(c.rev,1)
 s.name='Luna';s.coins=22;render()
 await retrieve(c);hide()
 assert.equal(busy,false);assert.equal(c.rev,1)
 loadPreview();hide()
 assert.equal(s.name,'Mar');assert.equal(disk().coins,777)
 assert.equal(JSON.parse(localStorage.nubiCloud).rev,1)
 assert.equal(readSave((await remote(link,'read')).text).coins,777)
 s.coins=778;render();await uploadSave()
 assert.equal(link.rev,2);assert.equal(readSave((await remote(link,'read')).text).coins,778)
 console.log('OK: encrypted restore, preview protection, continued backup')
 const real=localStorage,oldUndo=real.nubiUndo,oldLink=real.nubiCloud
 localStorage=new Proxy(real,{set(t,k,v){if(k==='nubi1')throw Error('quota');t[k]=v;return true}})
 previewSave(oldUndo);loadPreview()
 assert.equal(s.coins,778);assert.equal(real.nubiUndo,oldUndo);assert.equal(real.nubiCloud,oldLink)
 localStorage=real
 previewSave(saved);loadPreview();hide()
 assert.equal(link,null);assert.equal(disk().coins,777)
 console.log('OK: storage failure rollback, local unlink')
})()
`,env)
 const reboot={...env,localStorage:env.localStorage}
 const source=['life.js','alerts.js','world.js','cloud.js','islands.js','extras.js','game.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
 vm.runInNewContext(source+"\nassert.equal(s.name,'Mar');assert.equal(s.coins,777);assert.equal(s.world.extraRooms[1][2],3)",reboot)
 console.log('OK: fresh startup after recovery')
})()
