// Cada instalación recibe un objeto y un par VAPID independientes.
const origin='https://wvv2rf9tv5-sudo.github.io'
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS'}
const reply=(data,status=200)=>Response.json(data,{headers:cors,status})
const base64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)))
const url64=bytes=>base64(bytes).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
const encode=value=>new TextEncoder().encode(value)
const segment=obj=>url64(encode(JSON.stringify(obj)))
const alg={name:'ECDSA',namedCurve:'P-256'}
export default {
 async fetch(req,env){
  if(req.method==='GET')return new Response('Nubi · Servidor de avisos')
  if(req.headers.get('Origin')!==origin)return reply({},403)
  if(req.method==='OPTIONS')return new Response(null,{headers:cors})
  if(new URL(req.url).pathname==='/save'){
   if(req.method!=='POST'||req.headers.get('Content-Type')!=='application/json'||!(Number(req.headers.get('Content-Length'))<=95000))return reply({},400)
   const data=await req.json().catch(()=>null)
   if(!/^[a-zA-Z0-9+/]{43}=$/.test(data?.id)||!['read','write','delete'].includes(data.action)||!Number.isSafeInteger(data.rev))return reply({},400)
   if(data.action==='write'&&(!/^[a-zA-Z0-9+/]{16}$/.test(data.iv)||typeof data.blob!=='string'||data.blob.length>94000||!/^[a-zA-Z0-9+/]+=*$/.test(data.blob)))return reply({},400)
   return env.ALARMS.get(env.ALARMS.idFromName('save/'+data.id)).fetch('https://internal/save',{method:'POST',body:JSON.stringify(data)})
  }
  if(req.method!=='POST'||req.headers.get('Content-Type')!=='application/json'||Number(req.headers.get('Content-Length'))>4096)return reply({},400)
  const data=await req.json().catch(()=>null)
  if(!/^[a-f0-9-]{36}$/.test(data?.id||''))return reply({},400)
  return env.ALARMS.get(env.ALARMS.idFromName(data.id)).fetch('https://internal/',{method:'POST',body:JSON.stringify(data)})
 }
}
export class Care{
 constructor(ctx){this.ctx=ctx;this.db=ctx.storage}
 async fetch(req){
  const data=await req.json()
  return this.ctx.blockConcurrencyWhile(async()=>{
   if(req.url==='https://internal/save'){
    const old=await this.db.get('backup')
    if(data.action==='read')return old?reply(old):reply({},404)
    if(data.rev!==(old?.rev||0))return reply({},409)
    if(data.action==='delete'){await this.db.delete('backup');return reply({rev:0})}
    const rev=data.rev+1,at=Date.now()
    await this.db.put('backup',{rev,at,blob:data.blob,iv:data.iv})
    return reply({rev,at})
   }
   if(data.remove){await this.db.deleteAlarm();await this.db.deleteAll();return reply({ok:true})}
   let keys=await this.db.get('keys')
   if(data.init){
    if(!keys){
     const pair=await crypto.subtle.generateKey(alg,true,['sign','verify'])
     keys={priv:await crypto.subtle.exportKey('jwk',pair.privateKey),pub:await crypto.subtle.exportKey('raw',pair.publicKey)}
     await this.db.put('keys',keys)
     await this.db.setAlarm(Date.now()+3600000)
    }
    return reply({key:base64(keys.pub)})
   }
   const {endpoint,times}=data
   let url
   try{url=new URL(endpoint)}catch{return reply({},400)}
   if(!keys||url.protocol!=='https:'||url.port||url.username||url.password||!['web.push.apple.com','fcm.googleapis.com','updates.push.services.mozilla.com'].includes(url.hostname)||url.pathname.length<16||!Array.isArray(times)||times.length!==4||!times.every(t=>Number.isSafeInteger(t)&&t>=0&&t<Date.now()+14*86400000))return reply({},400)
   await this.save(endpoint,times.filter(Boolean).sort((a,b)=>a-b))
   return reply({ok:true})
  })
 }
 async save(endpoint,times,retry=0){
  if(!times.length){await this.db.delete('plan');await this.db.deleteAlarm();return}
  await this.db.put('plan',{endpoint,times,retry})
  await this.db.setAlarm(Math.max(Date.now()+(retry?60000:500),times[0]))
 }
 async alarm(){
  const plan=await this.db.get('plan')
  if(!plan){await this.db.deleteAll();return}
  const {endpoint,times,retry}=plan,now=Date.now()
  if(times[0]>now)return this.db.setAlarm(times[0])
  const keys=await this.db.get('keys')
  const jwt=segment({typ:'JWT',alg:'ES256'})+'.'+segment({aud:new URL(endpoint).origin,exp:Math.floor(now/1000)+3600,sub:origin+'/Nubi/'})
  const key=await crypto.subtle.importKey('jwk',keys.priv,alg,false,['sign'])
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,encode(jwt))
  const res=await fetch(endpoint,{method:'POST',redirect:'error',headers:{TTL:'1800',Authorization:'vapid t='+jwt+'.'+url64(sig)+', k='+url64(keys.pub)},body:new Uint8Array()}).catch(()=>null)
  if(JSON.stringify(plan)!==JSON.stringify(await this.db.get('plan')))return
  if([410,404].includes(res?.status)){await this.db.deleteAll();return}
  if(!res?.ok&&retry<3)return this.save(endpoint,times,retry+1)
  await this.save(endpoint,times.filter(t=>t>now))
 }
}
