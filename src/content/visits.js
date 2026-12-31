import {ref} from 'vue'
export const visits=ref(null), failed=ref(false)
const url='https://kaiplay-counter.funnymacaron128.chatgpt.site/visits'
const key='kaiplay.visited.v1'
let inFlight
async function refresh(){
 let first=false
 try{first=location.origin==='https://kaiplay.me'&&!localStorage.getItem(key)
   if(first)localStorage.setItem(key,'1')
 }catch{first=false}
 const res=await fetch(url,{method:first?'POST':'GET',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
 if(!res.ok){if(first)localStorage.removeItem(key);throw Error('Unavailable')}
 const {total,counts}=await res.json()
 if(!Number.isSafeInteger(total)||!Array.isArray(counts))throw Error('Unavailable')
 visits.value={total,counts}
}
export function countVisit(){
 failed.value=false
 return inFlight??=(navigator.locks?.request?navigator.locks.request(key,refresh):refresh()).catch(()=>{failed.value=true}).finally(()=>{inFlight=null})
}
