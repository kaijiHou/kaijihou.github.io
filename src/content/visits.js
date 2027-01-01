import {ref} from 'vue'
export const visits=ref(null), failed=ref(false)
const url='https://kaiplay-counter.funnymacaron128.chatgpt.site/visits'
// The document lifetime is the counting boundary. A failed response may still
// have committed, so subsequent opens and retries only read the latest totals.
let attempted=false, inFlight
async function request(write){
 const res=await fetch(url,{
  method:write?'POST':'GET', keepalive:write, credentials:'omit',
  referrerPolicy:'no-referrer', signal:AbortSignal.timeout(10000)
 })
 if(!res.ok)throw Error('Unavailable')
 const {total,counts}=await res.json()
 if(!Number.isSafeInteger(total)||!Array.isArray(counts))throw Error('Unavailable')
 visits.value={total,counts}
}
export function countVisit(){
 if(inFlight)return inFlight
 const write=!attempted && location.origin==='https://kaiplay.me'
 attempted=true
 failed.value=false
 return inFlight=request(write).catch(()=>{failed.value=true}).finally(()=>{inFlight=null})
}
