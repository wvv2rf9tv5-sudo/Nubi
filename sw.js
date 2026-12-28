const root=self.registration.scope, prefix='nubi-'+root, cacheName=prefix+'v13'
const files=['./','index.html','game.js','world.js','cloud.js','life.js','alerts.js','look.css','manifest.webmanifest','180.png','192.png','512.png','bahia.mp3','arcade.mp3','foca.mp3','extras.js','islands.js'].map(path=>new URL(path,root).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'}))).then(()=>self.skipWaiting()))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix+'v')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 if(event.request.method!=='GET'||!files.includes(url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const response=await fetch(event.request)
   if(response.ok){await cache.put(url.href,response.clone());return response}
   return (await cache.match(url.href))||response
  }catch{return (await cache.match(url.href))||Response.error()}
 })())
})
self.addEventListener('push',event=>event.waitUntil((async()=>{
 const labels=['Tengo hambre.','Necesito un baño.','¡Necesito mimos!','Tengo sueño.']
 let body='¿Vienes a verme?'
 try{
  const cache=await caches.open('care-'+root)
  const times=await (await cache.match(new URL('next.json',root))).json()
  const due=times.map((t,i)=>t&&t<=Date.now()+1000?labels[i]:'').filter(Boolean)
  if(due.length)body=due.join(' ')
  await cache.put(new URL('next.json',root),new Response(JSON.stringify(times.map(t=>t<=Date.now()+1000?0:t))))
 }catch{}
 await self.registration.showNotification('Nubi te necesita',{body,icon:new URL('192.png',root).href,tag:'nubi-care'})
})()))
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  for(const client of await self.clients.matchAll({type:'window'}))if(client.url.startsWith(root))return client.focus()
  return self.clients.openWindow(root)
 })())
})
