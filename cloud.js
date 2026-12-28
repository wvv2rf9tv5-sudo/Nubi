// El archivo portátil excluye identificadores, avisos y credenciales del dispositivo.
const portableFields='name gender born time coins v sleep owned item gear counts claimed flavors best weight low sick messes messRoll nextMess nextCold safeUntil gestures napStart world'.split(' ')
const portable=p=>Object.fromEntries(portableFields.filter(k=>Object.hasOwn(p,k)).map(k=>[k,p[k]]))
const snapshot=()=>JSON.stringify({version:1,game:portable(s)})
const vector=(v,n,fn)=>Array.isArray(v)&&v.length===n&&v.every(fn)
const numberIn=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b
const idx=(x,n)=>Number.isInteger(x)&&x>=0&&x<n
function readSave(text){
 const raw=JSON.parse(text),p=portable(raw.game),w=p.world
 const requireOK=ok=>{if(!ok)throw Error('Archivo de Nubi no válido')}
 const validGear=g=>vector(g,4,(v,i)=>groups[i].includes(v)||special.get(v)?.slot===i||(i===0&&(idx(v-prizeStart,prizes.length)||idx(v-rareStart,treasures.length))))
 const num=n=>numberIn(n,0,1e15),list=(a,fn)=>Array.isArray(a)&&a.every(fn)
 requireOK(raw.version===1&&typeof p.name==='string'&&p.name.length<=30&&['f','m'].includes(p.gender))
 requireOK(['born','time','nextCold','nextMess','safeUntil','coins'].every(k=>num(p[k]))&&p.born>0&&p.time>=p.born&&p.time<Date.now()+DAY&&typeof p.sleep==='boolean')
 requireOK(vector(p.v,4,x=>numberIn(x,0,100))&&vector(p.low,4,num)&&idx(p.messes,3)&&numberIn(p.messRoll,0,1)&&numberIn(p.weight,-40,40))
 requireOK(['','hambre','falta de higiene','tristeza','cansancio','resfriado'].includes(p.sick)&&(!p.sleep||num(p.napStart)))
 requireOK(validGear(p.gear)&&list(p.owned,v=>idx(v,catalog.length))&&p.gear.every(v=>p.owned.includes(v))&&(vector(p.best,8,num)||vector(p.best,10,num)||vector(p.best,16,num)))
 while(p.best.length<16)p.best.push(0)
 requireOK(list(p.gestures,i=>idx(i,9))&&list(p.flavors,x=>foods.some(f=>f[0]===x))&&list(p.claimed,x=>goals.some(g=>g.id===x))&&p.counts&&Object.entries(p.counts).every(([k,v])=>/^[a-zA-Z0-9]+$/.test(k)&&num(v)))
 const validRoom=room=>vector(room,4,(n,i)=>idx(n,furniture[i].length)&&(i||n>0))
 requireOK((w.extraRooms===undefined||vector(w.extraRooms,3,validRoom)||vector(w.extraRooms,7,validRoom))&&idx(w.currentRoom??0,8))
 requireOK(idx(w.trait,5)&&idx(w.stage,5)&&[w.bond,w.day,w.chests,w.play].every(num)&&vector(w.food,9,num)&&validRoom(w.room)&&typeof w.home==='boolean')
 requireOK(list(w.friends,n=>idx(n,3))&&idx(w.pal+1,4)&&list(w.bought,num)&&list(w.events,x=>typeof x==='string')&&vector(w.visits,3,num)&&(w.trip===null||idx(w.trip.i,3)&&num(w.trip.end)))
 requireOK(list(w.log,m=>validGear(m.gear)&&typeof m.label==='string'&&typeof m.name==='string'&&num(m.at)&&idx(m.stage,5)&&idx(m.pal+1,4))&&w.log.length<=60)
 requireOK(w.island===undefined||validIslands(w.island))
 return p
}
let link=null,busy=false,pending,conflict=false,lastChange='',statusText=''
try{link=JSON.parse(localStorage.nubiCloud||'null')}catch{}
function setLink(value){
 localStorage.nubiCloud=JSON.stringify(value);link=value;conflict=false;lastChange='';statusText=''
}
function statusCloud(msg){
 statusText=msg
 if($('cloudStatus'))$('cloudStatus').textContent=msg
}
// Cada restauración invalida las escrituras pendientes de otras pestañas.
function currentGame(){
 const disk=JSON.parse(localStorage.nubi1||'null')
 return !disk||disk.restoreId===s.restoreId
}
function persistGame(){
 try{
  if(!currentGame()){clearTimeout(pending);return false}
  localStorage.nubi1=JSON.stringify(s)
  return true
 }catch{return false}
}
const previewOpen=()=>panel.open&&!!$('restoreNow')?.isConnected
function previewSave(text,connection=null){
 const p=readSave(text)
 clearTimeout(pending)
 pageWorld('Recuperar','<p id="details"></p><p>Se sustituirá la partida de este dispositivo. '+(s.gender?'Podrás volver a la anterior desde Guardado. ':'')+(connection?'Se vinculará esta copia automática.':link?'Se desvinculará la copia automática. Conserva antes la clave de recuperación.':'')+'</p><p id="restoreStatus" role="status"></p>',cloudPage)
 $('details').textContent=p.name+' · '+p.coins+' monedas · '+new Date(p.time).toLocaleString('es')
 const button=option('Recuperar esta partida',()=>{
  const message=$('restoreStatus')
  if(busy){message.textContent='Hay un envío en curso. Espera unos segundos y vuelve a pulsar.';return}
  button.disabled=true
  clearTimeout(pending)
  const before=s,changes=[]
  function storeChecked(k,value){
   const old=localStorage[k]
   localStorage[k]=value
   changes.push([k,old])
   if(localStorage[k]!==value)throw Error('storage')
  }
  try{
   if(!currentGame()){
    message.textContent='Otra ventana ha recuperado una partida. Abre Nubi de nuevo para verla.'
    return
   }
   const result={...before}
   for(const k of portableFields)delete result[k]
   Object.assign(result,p,{restoreId:crypto.randomUUID()})
   initRooms(result.world)
   evolve(result,Date.now())
   if(before.gender)storeChecked('nubiUndo',snapshot())
   storeChecked('nubiCloud',JSON.stringify(connection))
   storeChecked('nubi1',JSON.stringify(result))
   // El siguiente guardado, incluso al pasar a segundo plano, ya usa la copia elegida.
   s=result
  }catch{
   for(const [key,old] of changes.reverse()){
    try{if(old===undefined)delete localStorage[key];else localStorage[key]=old}catch{}
   }
   button.disabled=false
   message.textContent='No se pudo guardar en este dispositivo. Comprueba el espacio disponible y los permisos de almacenamiento.'
   return
  }
  link=connection;conflict=false;lastChange=changeKey()
  statusText=connection?'Última copia · '+new Date(connection.at).toLocaleString('es'):''
  button.remove();panel.oncancel=null;panel.close()
  previous='';scene=-1;currentCoat=null
  render()
  say('¡Partida recuperada! ✓')
  pageWorld('Partida recuperada','<p id="loadedGame" role="status"></p><p>Las necesidades se han actualizado según el tiempo transcurrido.</p>',null)
  $('loadedGame').textContent=s.name+' · '+s.coins+' monedas · '+stages[phaseAt(s,s.time)].label
  option('Continuar jugando',()=>panel.close())
 })
 button.id='restoreNow'
}
async function exportSave(share){
 const file=new File([snapshot()],'Nubi-'+today()+'.json',{type:'application/json'})
 if(share&&navigator.canShare?.({files:[file]})){
  try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function cloudPage(note=''){
 pageWorld('Guardado','<small>Guardado · v13</small><p id="cloudStatus" role="status"></p><h3>Archivos · iCloud Drive</h3><p>Elige Compartir → Guardar en Archivos → iCloud Drive. Guarda el archivo en privado. La copia manual contiene tu partida sin cifrar.</p>',s.gender?backToWorld:profile)
 if(!s.gender){$('exitWorld').onclick=profile;panel.oncancel=e=>{e.preventDefault();profile()}}
 $('cloudStatus').textContent=note||statusText||(link?'Última copia · '+new Date(link.at).toLocaleString('es'):'Guardado automático solo en este dispositivo.')
 if(s.gender){
  option('Compartir copia',()=>exportSave(true))
  option('Descargar archivo',()=>exportSave(false))
 }
 const input=document.createElement('input');input.type='file';input.hidden=true;input.accept='.json,application/json';panel.append(input)
 input.onchange=async()=>{
  try{const file=input.files[0];if(file.size>70000)throw Error();previewSave(await file.text())}
  catch{cloudPage('El archivo no es una partida válida de Nubi.')}
 }
 option('Abrir desde Archivos',()=>input.click())
 if(localStorage.nubiUndo)option('Ver partida anterior',()=>{try{previewSave(localStorage.nubiUndo)}catch{cloudPage('Copia anterior no disponible.')}})
 panel.insertAdjacentHTML('beforeend','<h3>Nube automática</h3>')
 if(link){
  option('Guardar ahora',()=>uploadSave(),conflict)
  option('Ver copia remota',()=>retrieve(link))
  option('Ver clave de recuperación',()=>showKey(link))
  option('Desvincular este móvil',()=>{clearTimeout(pending);setLink(null);cloudPage()},busy)
  option('Eliminar copia remota',()=>{
   pageWorld('Borrar de la nube','<p>Tu partida local se conserva. La copia del servidor se eliminará permanentemente.</p>',cloudPage)
   option('Confirmar borrado',async()=>{
    if(busy||!link)return
    busy=true;clearTimeout(pending)
    try{await remote(link,'delete');setLink(null);cloudPage('Copia eliminada.')}catch{cloudPage('No se pudo borrar. Consulta la versión remota.')}finally{busy=false}
   })
  },busy)
 }else{
  panel.insertAdjacentHTML('beforeend','<p>Usa tu propio <a href="https://github.com/wvv2rf9tv5-sudo/Nubi#nube" target="_blank" rel="noopener">servidor de Nubi</a>. La partida se cifra en tu móvil. Conserva la dirección y la clave fuera del juego.</p><input id="hostSave" aria-label="Servidor" placeholder="https://…workers.dev" type="url">')
  $('hostSave').value=s.server||''
  const config=key=>{
   const url=$('hostSave').value.trim().replace(/\/$/,'')
   if(!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/i.test(url)){statusCloud('Comprueba la dirección del servidor.');return}
   return {url,key,rev:0}
  }
  if(s.gender)option('Activar copia automática',async()=>{
   const value=config(to64(crypto.getRandomValues(new Uint8Array(32))))
   if(value&&!busy){await uploadSave(value);if(link===value)showKey(link)}
  })
  panel.insertAdjacentHTML('beforeend','<input id="recovery" aria-label="Clave de recuperación" placeholder="Clave de recuperación" autocapitalize="off" autocomplete="off">')
  option('Buscar mi partida',()=>{const value=config($('recovery').value.trim());if(value)retrieve(value)})
 }
}
function showKey(c){
 pageWorld('Recuperación','<p>Guarda ambos datos en un lugar privado. Quien tenga la clave podrá leer o borrar la partida. No podemos recuperarla si la pierdes.</p><code id="hostKey"></code><code id="saveKey"></code>',cloudPage)
 $('hostKey').textContent=c.url;$('saveKey').textContent=c.key
 option('Copiar clave',async()=>{try{await navigator.clipboard.writeText(c.key);$('saveKey').textContent='Copiada ✓'}catch{}})
}
const to64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)))
const un64=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0))
async function remote(c,action,text){
 const bytes=un64(c.key),api=crypto.subtle
 if(bytes.length!==32)throw Error()
 const key=await api.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
 const body={action,id:to64(await api.digest('SHA-256',bytes)),rev:c.rev}
 if(action==='write'){
  const iv=crypto.getRandomValues(new Uint8Array(12))
  body.iv=to64(iv);body.blob=to64(await api.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(text)))
 }
 const res=await fetch(c.url+'/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
 if(res.status===409)throw Error('conflict')
 if(!res.ok)throw Error()
 const data=await res.json()
 if(!Number.isSafeInteger(data.rev)||action!=='delete'&&!Number.isSafeInteger(data.at))throw Error()
 if(action==='read')data.text=new TextDecoder().decode(await api.decrypt({name:'AES-GCM',iv:un64(data.iv)},key,un64(data.blob)))
 return data
}
async function retrieve(c){
 if(busy)return statusCloud('Espera a que termine el envío y vuelve a pulsar.')
 clearTimeout(pending);busy=true;statusCloud('Buscando partida…')
 try{
  const data=await remote(c,'read')
  if($('cloudStatus'))previewSave(data.text,{...c,rev:data.rev,at:data.at})
 }catch{statusCloud('No se pudo recuperar. Comprueba la clave, el servidor y la conexión.')}
 finally{busy=false}
}
function changeKey(){return JSON.stringify({...portable(s),time:0,v:[],low:[],weight:0})}
async function uploadSave(c=link){
 if(busy)return statusCloud('Hay una operación en curso. Espera unos segundos.')
 if(!c||conflict||previewOpen())return
 if(!currentGame())return statusCloud('Otra ventana recuperó una partida. Vuelve a abrir Nubi.')
 busy=true;clearTimeout(pending);statusCloud('Guardando…')
 try{
  const mark=changeKey(),text=snapshot()
  readSave(text)
  const data=await remote(c,'write',text)
  if(!currentGame())return
  c.rev=data.rev;c.at=data.at;setLink(c);lastChange=mark
  statusCloud('Guardado en la nube · '+new Date(c.at).toLocaleString('es'))
 }catch(e){
  conflict=e.message==='conflict'
  statusCloud(conflict?'Otra copia cambió. Descarga tu partida local y revisa la remota antes de continuar.':'Copia pendiente. Comprueba el servidor y la conexión.')
 }finally{busy=false}
}
function queueBackup(){
 if(!link||busy||conflict||!s.gender||previewOpen())return
 if(lastChange===changeKey()&&Date.now()-link.at<300000)return
 clearTimeout(pending);pending=setTimeout(()=>uploadSave(),1800)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&link&&lastChange!==changeKey())uploadSave()})
