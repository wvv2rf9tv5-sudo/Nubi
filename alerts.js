const rates=sleep=>[.32,.2,.26,sleep?-45:.24]
const reasons=['Tengo hambre. ¿Me das algo de comer?','Necesito un baño.','¡Echo de menos tus mimos!','Tengo sueño. ¿Me acuestas?']
const supported='serviceWorker' in navigator&&'Notification' in window
const registration='serviceWorker' in navigator?navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).catch(()=>null):Promise.resolve(null)
let previous='',syncQueue=Promise.resolve()
function upcoming(state){
 const future={...state,v:state.v.slice()}
 const times=future.v.map((v,i)=>i===3&&state.sleep?0:v<20?state.time:null)
 let at=state.time
 const horizon=at+14*DAY
 while(at<horizon&&times.includes(null)){
  const {end,drain}=careSegment(future,at,horizon)
  for(let i=0;i<4;i++){
   if(times[i]!==null)continue
   const left=future.v[i]-20
   if(left<0)times[i]=at
   else if(left<(end-at)*drain[i]/MINUTE)times[i]=Math.floor(at+left*MINUTE/drain[i])+1
   future.v[i]-=drain[i]*(end-at)/MINUTE
  }
  at=end
 }
 return times.map(t=>t??0)
}
function updateAlerts(state){
 const times=upcoming(state),now=Date.now(),mask=times.map((t,i)=>t&&state.v[i]<20?i:-1).filter(i=>i>=0)
 const fresh=mask.filter(i=>!state.notified?.includes(i))
 if(state.alerts&&(!state.server||state.syncError)&&supported&&Notification.permission==='granted'&&fresh.length){
  registration.then(reg=>reg?.showNotification('Nubi te necesita',{body:fresh.map(i=>reasons[i]).join(' '),tag:'nubi-care',icon:'./192.png'})).catch(()=>{})
 }
 state.notified=mask
 if(!state.alerts||!state.server||!supported)return
 const target=times.map(t=>t>now?t:0)
 const key=target.map(t=>Math.round(t/1000)).join()
 if(previous===key&&!state.syncError)return
 previous=key
 scheduleSync(target)
}
function scheduleSync(times){
 const server=s.server,token=s.device
 syncQueue=syncQueue.catch(()=>{}).then(async()=>{
  if(!s.alerts||!server)return
  try{
   const ready=await registration,sub=await ready.pushManager.getSubscription()
   if(!sub)throw Error()
   const cache=await caches.open('care-'+ready.scope)
   await cache.put('./next.json',new Response(JSON.stringify(times)))
   await call(server,token,{endpoint:sub.endpoint,times})
   s.syncError=false
  }catch{s.syncError=true}
  localStorage.nubi1=JSON.stringify(s)
 })
}
async function call(server,id,data){
 const r=await fetch(server,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,...data}),keepalive:true,referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error()
 return r.json()
}
async function enable(server){
 try{
  if(await Notification.requestPermission()!=='granted')throw Error()
  const reg=await registration
  if(!reg)throw Error()
  if(server){
   if(!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/?$/i.test(server))return alertsPanel('Revisa la URL del servidor.')
   s.device??=crypto.randomUUID()
   const {key}=await call(server,s.device,{init:true})
   await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(key),c=>c.charCodeAt(0))})
  }
  s.alerts=true;s.server=server;previous='';s.notified=[];render();await syncQueue
  alertsPanel(s.syncError?'No se pudo sincronizar. Revisa la conexión.':'Preferencias guardadas.')
 }catch{alertsPanel('No se pudo activar. Revisa los permisos y la conexión.')}
}
async function disable(){
 const server=s.server
 s.alerts=false;previous='';s.syncError=false;render()
 if(server){
  try{
   const sub=await (await registration).pushManager.getSubscription()
   await sub?.unsubscribe()
   await syncQueue
   await call(server,s.device,{remove:true})
  }catch{alertsPanel('Avisos desactivados aquí. Vuelve a intentar la baja del servidor con conexión.');return}
  delete s.server;delete s.device;render()
 }
 alertsPanel()
}
function alertsPanel(note=''){
 const list=s.v.map((v,i)=>v<20?reasons[i]:'').filter(Boolean)
 const enabled=s.alerts&&supported&&Notification.permission==='granted'
 const actions=[]
 if(supported&&!enabled)actions.push(['Activar con el juego abierto',()=>enable('')])
 if(supported&&'PushManager' in window&&!s.server)actions.push(['Configurar avisos con el juego cerrado',()=>{
  menu('Servidor de avisos',[['Vincular y activar',()=>enable($('server').value.trim())]])
  panel.querySelector('h2').insertAdjacentHTML('afterend','<p>Necesitas tu servidor de Nubi. Solo se envían el destino de las notificaciones, un identificador aleatorio y los horarios. Usa únicamente tu propio servidor.</p><input id="server" type="url" placeholder="https://…workers.dev" aria-label="URL del servidor"><p><a target="_blank" rel="noopener" href="https://github.com/wvv2rf9tv5-sudo/Nubi#avisos">Ver configuración</a></p>')
 }])
 if(s.alerts||s.server)actions.push(['Desactivar avisos',disable])
 if(s.syncError)actions.push(['Reintentar',async()=>{previous='';render();await syncQueue;alertsPanel()}])
 menu('Avisos de cuidado',actions)
 const status=!supported?'En iPhone, añade el juego a la pantalla de inicio y ábrelo desde su icono (iOS 16.4 o posterior).':!enabled?'Las notificaciones están desactivadas.':s.syncError?'Sin sincronizar. Los horarios podrían estar desactualizados.':s.server?'Avisos programados incluso con el juego cerrado.':'Solo con el juego abierto. Para recibir avisos al cerrarlo, vincula un servidor.'
 panel.querySelector('h2').insertAdjacentHTML('afterend','<p>'+(list.join('<br>')||'Todo en orden 💙')+'</p><p>Te aviso al bajar del 20 %.</p><p>'+status+'</p><p>'+note+'</p>')
}
window.addEventListener('online',()=>{previous='';tick()})
