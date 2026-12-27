const root=self.registration.scope, prefix='nubi-'+root, cacheName=prefix+'v1'
const files=['./','index.html','game.js','manifest.webmanifest','180.png','192.png','512.png'].map(path=>new URL(path,root).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files))))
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
