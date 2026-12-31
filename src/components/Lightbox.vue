<script setup>
import {ref,onMounted} from 'vue'
import {site} from '../content/site'
import {useRoute} from 'vue-router'
const props=defineProps({gallery:Boolean})
const emit=defineEmits(['close','back'])
const route=useRoute()
const names=['航向鲁棒定位','多尺度特征对齐','结构感知增强','多视角航拍生成']
const index=ref(0)
function select(i){
 index.value=(i+site.publications.length)%site.publications.length
 const item=site.publications[index.value]
 reset();src.value=item.image;alt.value=item.title
}
onMounted(()=>{
 if(!props.gallery)return
 const i=Number(route.query.paper)-1
 select(site.publications[i]?i:0)
 viewer.value.showModal()
})
const viewer=ref(),img=ref(),src=ref(''),alt=ref(''),scale=ref(1),x=ref(0),y=ref(0)
const pointers=new Map()
function zoom(n){scale.value=Math.max(1,Math.min(12,n));if(scale.value===1)x.value=y.value=0}
function reset(){zoom(1);pointers.clear()}
function open(url,title){reset();src.value=url;alt.value=title;viewer.value.showModal()}
function start(e){e.currentTarget.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)}
function dist(){const [a,b]=pointers.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
function move(e){
 const old=pointers.get(e.pointerId)
 if(!old)return
 const before=pointers.size===2?dist():0
 pointers.set(e.pointerId,e)
 if(before)zoom(scale.value*dist()/before)
 else if(scale.value>1){
  const r=img.value.getBoundingClientRect()
  x.value=Math.max(-r.width/2,Math.min(r.width/2,x.value+e.clientX-old.clientX))
  y.value=Math.max(-r.height/2,Math.min(r.height/2,y.value+e.clientY-old.clientY))
 }
}
defineExpose({open})
</script>
<template>
<dialog ref="viewer" :aria-label="gallery?'论文原图':'图片预览'" class="magnify" :class="{gallery}" @close="gallery&&emit('close')" @keydown.left.prevent="gallery&&select(index-1)" @keydown.right.prevent="gallery&&select(index+1)" @keydown.plus="zoom(scale*1.3)" @keydown.minus="zoom(scale/1.3)">
 <header v-if="gallery">
  <button @click="emit('back')" aria-label="返回探索">‹ 探索</button>
  <div><button aria-label="上一张" @click="select(index-1)">←</button>
   <b>{{names[index]}} <small>{{index+1}} / {{names.length}}</small></b>
   <button aria-label="下一张" @click="select(index+1)">→</button></div>
  <button aria-label="关闭原图" @click="viewer.close()">×</button>
 </header>
 <div class="sheet" @wheel.prevent="zoom(scale*Math.exp(-$event.deltaY*.002))" @dblclick="zoom(scale>1?1:2.5)" @pointerdown="start" @pointermove="move" @lostpointercapture="pointers.delete($event.pointerId)">
  <img ref="img" draggable="false" :src="src||undefined" :alt="alt" :style="{transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}"/>
 </div>
 <nav><button @click="zoom(scale/1.4)" aria-label="缩小">−</button><button @click="reset">{{Math.round(scale*100)}}% · 复位</button><button @click="zoom(scale*1.4)" aria-label="放大">＋</button><a :href="src" target="_blank" rel="noopener">原图 ↗</a><button v-if="!gallery" @click="viewer.close()" autofocus aria-label="关闭图片预览">关闭 ×</button></nav>
</dialog>
</template>
<style scoped>
.magnify{margin:0;padding:0;border:none;width:100vw;height:100dvh;max-width:none;max-height:none;color:white;background:#050b15f7;overflow:hidden}
.sheet{display:grid;place-items:center;width:100%;height:100%;cursor:grab;touch-action:none;user-select:none}
img{max-width:97vw;max-height:80dvh}
nav{position:absolute;bottom:max(18px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;align-items:center;border-radius:30px;background:#122039eb;padding:4px;border:1px solid #ffffff44}
nav :is(button,a){border:0;background:none;color:inherit;padding:10px min(2.3vw,18px);font-size:14px;white-space:nowrap;min-height:42px}
.magnify header{position:absolute;inset:0 0 auto;z-index:1;display:flex;align-items:center;justify-content:space-between;padding:8px 2vw;background:#101a2ced}
header div{display:flex;align-items:center;gap:8px}
header button{background:none;border:0;color:#ffdfab;min-height:42px;min-width:42px;font-size:16px}
header div button,header>button:last-child{font-size:22px;color:white}
header b{text-align:center}
header small{margin-left:12px;color:#afd8ff;font-weight:450}
.gallery img{max-height:calc(100dvh - 165px)}
@media(max-width:540px){header b{font-size:13px;line-height:1.45}header small{margin:0;display:block}header div{gap:0}header button{font-size:14px;padding:0}}
</style>
