<script setup>
import {ref,watch} from 'vue'
const props=defineProps({repo:String})
const metrics=ref(null),version=ref(null)
watch(()=>props.repo,async (repo,_,cleanup)=>{
  metrics.value=null;version.value=null
  if(!repo)return
  const abort=new AbortController()
  const timer=setTimeout(()=>abort.abort(),7000)
  cleanup(()=>{clearTimeout(timer);abort.abort()})
  const api='https://api.github.com/repos/kaijiHou/'+repo
  const get=async url=>{
    try{
      const r=await fetch(url,{signal:abort.signal,referrerPolicy:'no-referrer',credentials:'omit'})
      if(r.ok)return await r.json()
    }catch{/* public links stay usable offline */}
    return null
  }
  const data=await get(api)
  if(!data||abort.signal.aborted)return
  metrics.value=data
  const releases=await get(api+'/releases?per_page=1')
  if(!abort.signal.aborted)version.value=releases?.[0]?.tag_name
  clearTimeout(timer)
},{immediate:true})
</script>
<template>
<div class="repository" v-if="repo">
 <a :href="'https://github.com/kaijiHou/'+repo" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
 <span v-if="metrics">★ {{metrics.stargazers_count}}　更新于 {{metrics.pushed_at?.slice(0,10)}}</span>
 <a v-if="version" :href="'https://github.com/kaijiHou/'+repo+'/releases/tag/'+encodeURIComponent(version)" target="_blank" rel="noopener noreferrer">版本与下载 · {{version}} ↗</a>
</div>
</template>
<style scoped>
.repository{display:flex;gap:8px 15px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--text-secondary);margin:14px 0}
.repository a{color:var(--accent);padding:6px 0}
</style>
