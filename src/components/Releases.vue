<script setup>
import {computed,ref,watch} from 'vue'
import {software} from '../content/software'
import {site} from '../content/site'
import {hscodeUpdates} from '../content/hscode'
import {desktopAssistant} from '../content/desktopAssistant'
import {easyssh} from '../content/easyssh'
import {qrdrop} from '../content/qrdrop'
import {useRoute} from 'vue-router'
defineEmits(['go'])
const route=useRoute()
const all=[...software,...site.projects.slice(0,2).map((p,i)=>({name:['YQDet','无人机定位'][i],path:'/my-projects?work='+['yqdet','uav'][i],summary:p.name}))]
const idx=ref(Math.max(0,all.findIndex(s=>s.path.endsWith(route.query.work||route.query.app||'hscode'))))
const changes=[hscodeUpdates,desktopAssistant.updates,[...easyssh.updates].reverse(),qrdrop.updates]
const repos=[null,desktopAssistant.github,easyssh.github,null,...site.projects.slice(0,2).map(p=>p.links.github)]
const repo=computed(()=>repos[idx.value]),latest=ref(),state=ref('')
watch(repo,async(url,old,cleanup)=>{
 latest.value=null;state.value=''
 if(!url)return
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),6500)
 cleanup(()=>{ctl.abort();clearTimeout(timer)})
 state.value='正在读取 GitHub 发布记录…'
 try{
  const r=await fetch(url.replace('github.com','api.github.com/repos')+'/releases/latest',{signal:ctl.signal,credentials:'omit'})
  if(repo.value!==url)return
  if(r.ok){const v=await r.json();if(repo.value===url){latest.value=v;state.value=''}}
  else state.value=r.status===404?'暂未发布正式版本':'请前往 GitHub 查看发布记录'
 }catch{if(repo.value===url)state.value='请前往 GitHub 查看发布记录'}finally{clearTimeout(timer)}
},{immediate:true})
</script>
<template>
<div class="releases-view">
 <nav><button v-for="(s,i) in all" :key="s.path" :aria-pressed="idx===i" @click="idx=i">{{s.name}}</button></nav>
 <article :key="idx">
  <button @click="$emit('go',all[idx].path)">{{all[idx].name}} ↗</button>
  <p>{{all[idx].summary}}</p>
  <div v-if="repo">
   <a :href="repo+'/archive/HEAD.zip'">源码 ZIP ↓</a>
   <a :href="repo+'/releases'" target="_blank" rel="noopener">GitHub Releases ↗</a>
   <a v-for="asset in latest?.assets" :key="asset.id" :href="asset.browser_download_url">{{asset.name}} ↓</a>
   <p>{{state||latest?.tag_name}}</p>
  </div>
  <p v-else>当前未提供公开下载，可在项目页体验。</p>
  <details v-for="(u,i) in changes[idx]" :key="i" :open="i===0">
   <summary><small>{{u.date||u.version||u.label}}</small>　{{u.title}}</summary>
   <p>{{u.text||u.intro}}</p>
   <p v-for="(item,j) in u.items" :key="j">{{Array.isArray(item)?item.join(' · '):item}}</p>
  </details>
 </article>
</div>
</template>
<style scoped>
.releases-view{padding:20px 5%;height:min(68dvh,640px);overflow:auto}
nav{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:22px}
button,a{display:inline-block;color:#f9d79d;border:0;background:none;padding:9px 0;min-height:40px;overflow-wrap:anywhere}
nav button{border-radius:24px;padding:8px 12px;border:1px solid #ffffff37;font-size:14px;color:#fff}
nav button[aria-pressed=true]{background:#f9d79d;color:#07121d}
article>button{font-size:22px;font-weight:700}
article a{margin-right:22px}
p{font-size:14px;line-height:1.8;color:#c2d3e7;margin:4px 0 12px}
details{border-top:1px solid #ffffff30;padding:14px 0}summary{cursor:pointer;line-height:1.7}small{color:#a3deff}
</style>
