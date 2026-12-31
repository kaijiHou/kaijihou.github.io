<script setup>
import {ref} from 'vue'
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
<dialog ref="viewer" aria-label="图片预览" class="magnify" @keydown.plus="zoom(scale*1.3)" @keydown.minus="zoom(scale/1.3)">
 <div class="sheet" @wheel.prevent="zoom(scale*Math.exp(-$event.deltaY*.002))" @dblclick="zoom(scale>1?1:2.5)" @pointerdown="start" @pointermove="move" @lostpointercapture="pointers.delete($event.pointerId)">
  <img ref="img" draggable="false" :src="src||undefined" :alt="alt" :style="{transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}"/>
 </div>
 <nav><button @click="zoom(scale/1.4)" aria-label="缩小">−</button><button @click="reset">{{Math.round(scale*100)}}% · 复位</button><button @click="zoom(scale*1.4)" aria-label="放大">＋</button><a :href="src" target="_blank" rel="noopener">原图 ↗</a><button @click="viewer.close()" autofocus aria-label="关闭图片预览">关闭 ×</button></nav>
</dialog>
</template>
<style scoped>
.magnify{margin:0;padding:0;border:none;width:100vw;height:100dvh;max-width:none;max-height:none;color:white;background:#050b15f7;overflow:hidden}
.sheet{display:grid;place-items:center;width:100%;height:100%;cursor:grab;touch-action:none;user-select:none}
img{max-width:97vw;max-height:80dvh}
nav{position:absolute;bottom:max(18px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;align-items:center;border-radius:30px;background:#122039eb;padding:4px;border:1px solid #ffffff44}
nav :is(button,a){border:0;background:none;color:inherit;padding:10px min(2.3vw,18px);font-size:14px;white-space:nowrap;min-height:42px}
</style>
