<script setup>
import {computed, ref} from 'vue'
import { PhArrowUpRight,PhArrowLeft,PhArrowRight } from '@phosphor-icons/vue'
const emit=defineEmits(['paper'])
const topics=[
 ['智能体','工具调用 · 任务编排 · 上下文管理','HSCode','app=hscode'],
 ['计算机视觉','跨视角地理定位 · 目标检测','航向鲁棒定位',0],
 ['生成模型','跨视角合成 · 几何一致性','View-Diff',3],
 ['多模态','视觉语言理解 · 检索增强','YQDet','work=yqdet'],
 ['端侧部署','框架迁移 · 推理优化 · 系统集成','无人机定位','work=uav'],
 ['软件工程','桌面交互 · 远程开发 · 训练监控','EasySSH','app=easyssh']
]
const selected=ref(0),turn=ref(0),current=computed(()=>topics[selected.value])
const pitch=ref(18)
const rad=Math.PI/180
function point(i,r=1){
 const a=(turn.value+i*60-90)*rad
 const t=pitch.value*rad,z=Math.sin(a)*Math.sin(t), depth=r/(1-.23*z)
 return {x:50+Math.cos(a)*34*depth,y:50+Math.sin(a)*Math.cos(t)*33*depth,z}
}
let drag
function down(e){
 if(e.target.closest('button'))return
 drag=[e.clientX,turn.value,e.clientY,pitch.value]
 e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e){if(drag){turn.value=drag[1]+(e.clientX-drag[0])*.52;pitch.value=Math.max(-48,Math.min(48,drag[3]+(e.clientY-drag[2])*.45))}}
function rotate(n){turn.value+=60*n;selected.value=(selected.value-n+6)%6}
</script>
<template>
<div class="atlas">
 <div class="orbit" @pointerdown="down" @pointermove="move" @lostpointercapture="drag=null" @pointercancel="drag=null" @pointerup="drag=null">
  <svg viewBox="0 0 500 310" preserveAspectRatio="none" aria-hidden="true">
   <defs><radialGradient id="mist"><stop stop-color="#8bddff" stop-opacity=".33"/><stop offset="1" stop-color="#687cff" stop-opacity="0"/></radialGradient></defs>
   <ellipse cx="250" cy="155" rx="210" ry="146" fill="url(#mist)"/>
   <g stroke="#8abaf9" fill="none" stroke-width=".8">
    <ellipse v-for="n in 8" :key="n" cx="250" cy="155" rx="177" :ry="n*14" stroke-opacity=".23" :transform="'rotate('+ (n%2?10:-10)+' 250 155)'"/>
    <ellipse cx="250" cy="155" rx="194" ry="125" stroke-dasharray="2 6" stroke-opacity=".7"/>
    <g v-for="(_,i) in topics" :key="i">
     <path :d="'M250 155 L'+point(i).x*5+' '+point(i).y*3.1" :stroke="i===selected?'#ffe0a2':'#8bc8ff66'" :stroke-width="i===selected?2:1" :class="{flow:i===selected}"/>
     <circle :cx="point(i,.73).x*5" :cy="point(i,.73).y*3.1" r="3" fill="#d3f3ff"/>
    </g>
   </g>
  </svg>
  <button class="core" @click="turn=0;pitch=18;selected=0" title="重置图谱" aria-label="重置图谱"><img src="/kai.png" alt="" width="37" height="37"/></button>
  <button v-for="(item,i) in topics" :key="item[0]" class="node" :style="{left:point(i).x+'%',top:point(i).y+'%',transform:'scale('+(1+.19*point(i).z)+')'}" :aria-pressed="i===selected" @click="selected=i">{{item[0]}}</button>
  <div class="spin"><button aria-label="向左旋转" @click="rotate(-1)"><PhArrowLeft/></button>拖动旋转<button aria-label="向右旋转" @click="rotate(1)"><PhArrowRight/></button></div>
 </div>
 <div class="details" :key="selected" aria-live="polite"><div><b>{{current[0]}}</b><p>{{current[1]}}</p></div>
 <button v-if="typeof current[3]==='number'" @click="emit('paper',current[3])">{{current[2]}} <PhArrowUpRight/></button>
 <RouterLink v-else :to="'/my-projects?'+current[3]">{{current[2]}} <PhArrowUpRight/></RouterLink></div>
</div>
</template>
<style scoped>
.atlas :is(button,a){display:inline-flex;align-items:center;border:0;background:none;padding:0;min-height:42px;gap:6px}
.atlas .spin button{border-radius:50%;min-height:34px;width:34px;margin:4px;border:1px solid #abc9f43b;color:#e1edff}
.atlas .spin button:hover,.atlas .core:hover{background:#306192}
.atlas .details :is(a,button):hover{text-decoration:underline}
.atlas{border-radius:20px;overflow:hidden;background:linear-gradient(135deg,#101d38,#080f20 83%);color:white}
.orbit{position:relative;isolation:isolate;height:clamp(286px,24vw,358px);margin-bottom:21px;cursor:grab;touch-action:none;user-select:none;background:radial-gradient(#97b0e336 .7px,transparent 1px) 0 0/19px 19px}
.orbit>svg{position:absolute;width:100%;height:100%;inset:0;z-index:-1}
.orbit .node,.orbit .core{position:absolute;translate:-50% -50%;justify-content:center;border:1px solid #9ecfff5c;border-radius:40px;padding:6px 14px;min-height:37px;font-size:14px;color:#def2ff;background:#121f39;white-space:nowrap;box-shadow:0 3px 18px #02071860}
.orbit .node:is(:hover,[aria-pressed=true]){background:#ffe0a2;color:#242138;box-shadow:0 0 24px #ffd17845}
.orbit .core{left:50%;top:50%;width:64px;height:64px;background:radial-gradient(circle at 20% 20%,#7299c9,#133764 52%,#081025);box-shadow:0 0 24px #6bc7ff55,inset 0 -1px 5px #abecff7f}
.core img{filter:brightness(0) invert(1)}
.flow{stroke-dasharray:10 4;animation:flow 2s linear infinite}
@keyframes flow{to{stroke-dashoffset:-42}}
.spin{position:absolute;bottom:-20px;right:6px;display:flex;align-items:center;font-size:11px;color:#adc4e5}
.spin button{justify-content:center;width:37px}
.details{border-top:1px solid #ffffff25;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.atlas .details p{margin:0;color:#c0cfe7;font-size:13px}
.atlas .details :is(a,button){color:#ffe0a2;font-size:14px}
@media(max-width:1150px){.orbit .node{font-size:12px;padding:5px 8px}.orbit .core{width:52px;height:52px}.core img{width:29px;height:29px}.orbit{margin-bottom:23px}.spin{bottom:-26px}}
</style>
