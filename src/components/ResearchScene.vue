<script setup>
import { computed, ref } from 'vue'
import air from '../assets/scenes/air.webp'
import { places } from '../content/wuhan'
import { useRoute } from 'vue-router'
import structure from '../assets/scenes/structure.webp'
import view from '../assets/scenes/view.webp'
const props = defineProps({ index: Number })
const route=useRoute()
const place=ref(places.find(p=>p.id===route.query.place)||places[0])
const orbit=computed(()=>props.index===2?place.value.plan:places[0].plan)
const scenes = [air,places[0].plan,structure,view]
const names = ['观测方向','特征尺度','局部对应','视角变换']
const modes = computed(()=>[['−20°','基准','+20°'],['广场','楼体','屋顶'],place.value.points.map(p=>p[0]),['源视角','对照','新视角']])
const step = ref([1,0,1,2][props.index] ?? 0)
const scene = computed(()=>props.index===2 ? place.value.photo : props.index===3 && step.value===0 ? structure : scenes[props.index] || air)
const pin=computed(()=>place.value.points[step.value].slice(1,3))
const mapPin=computed(()=>place.value.points[step.value].slice(3))
const angle=ref(0),zoom=ref(1),reveal=ref(100)
let drag=null
function choose(i) {
  step.value=i
  if(props.index===0)angle.value=(i-1)*20
  if(props.index===1)zoom.value=[1,1.23,2.18][i]
  if(props.index===3)reveal.value=[0,50,100][i]
}
function wheel(e){
  if(props.index!==1||e.ctrlKey)return
  const next=Math.max(1,Math.min(2.18,zoom.value-e.deltaY*.003))
  if(next===zoom.value)return
  e.preventDefault();zoom.value=next
  step.value=next<1.12?0:next<1.7?1:2
}
function press(e) {
  if(e.button!==0)return
  drag={x:e.clientX,zoom:zoom.value,angle:angle.value}
  e.currentTarget.setPointerCapture(e.pointerId)
  scrub(e)
}
function scrub(e){
  const rect=e.currentTarget.getBoundingClientRect()
  const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
  if(props.index===2){
    const distances=place.value.points.map(([,a,b])=>Math.hypot(a-x*828,b-y*462))
    if(Math.min(...distances)<145)step.value=distances.indexOf(Math.min(...distances))
    return
  }
  if(!drag)return
  const dx=(e.clientX-drag.x)/rect.width
  if(props.index===0){
    angle.value=Math.round(drag.angle+dx*360)
    step.value=angle.value<0?0:angle.value===0?1:2
  }else if(props.index===1){
    zoom.value=Math.min(2.18,Math.max(1,drag.zoom+dx*2.8))
    step.value=zoom.value<1.12?0:zoom.value<1.7?1:2
  }else{
    reveal.value=Math.min(100,Math.max(0,Math.round(x*100)))
    step.value=reveal.value===0?0:reveal.value===100?2:1
  }
}
const hints=computed(()=>['拖动航向 · '+((angle.value%360+360)%360)+'°','滚动或拖动 · '+zoom.value.toFixed(2)+'×','指向建筑结构','拖动对比 · '+reveal.value+'%'])
</script>

<template>
<div class="research-art" :class="{direction:index===0}" :style="{'--photo':'url('+scene+')'}">
  <div class="frame" @pointerdown="press" @pointermove="scrub" @lostpointercapture="drag=null" @pointerup="drag=null" @pointercancel="drag=null" @wheel="wheel" @touchstart.stop @touchend.stop>
    <svg viewBox="0 0 828 462" aria-hidden="true">
      <g v-if="index===1" :style="{transform:'scale('+zoom+')',transformOrigin:'424px 195px',transition:'transform .65s'}">
        <image :href="orbit" width="828" height="462"/>
        <rect v-for="(w,i) in [378,300,146]" :key="w" :x="424-w/2" :y="195-w/2" :width="w" :height="w" rx="5"
            fill="none" :stroke="i===step?'#ffdf8b':'#9bf9ff'" :stroke-dasharray="i===step?'none':'6 7'" :opacity="i===step?1:.62" :stroke-width="i===step?3:1.5"/>
      </g>
      <template v-else>
        <image :href="scene" width="828" height="462" :key="scene"/>
        <g v-if="index===0" transform="translate(601 326) scale(1 .34)" fill="none" stroke="#bffbff">
          <circle r="151" stroke-dasharray="5 6"/>
          <circle r="129" stroke-width="2"/>
          <path v-for="n in 18" :key="n" d="M0 -126V-143" stroke-width="3" :transform="'rotate('+20*n+')'"/>
          <g :style="{transform:'rotate('+(208+angle)+'deg)',transition:'transform .13s'}" class="signal">
            <path d="M0 0L-22 -127Q0 -131 22 -127Z" fill="#ffdc8e60" stroke="#ffdd88" stroke-width="2"/>
            <path d="M0 -128L-12 -162L0 -156L12 -162Z" fill="#ffe4a2"/>
          </g>
        </g>
        <g v-if="index===0" :transform="'translate('+(601+151*Math.sin((208+angle)*Math.PI/180))+' '+(326-51*Math.cos((208+angle)*Math.PI/180))+')'" stroke="#fff7d4" stroke-width="3" fill="#162641" class="signal">
          <path d="M-14 -3L14 4M-14 4L14 -3M-7 -2H7V5H-7Z"/>
          <ellipse v-for="x in [-14,14]" :key="x" :cx="x" cy="-5" rx="9" ry="2"/>
        </g>
        <g v-if="index===2">
          <circle v-for="([,x,y],i) in place.points" :key="i" :cx="x" :cy="y" r="9" stroke="white" stroke-width="2" fill="#ffbb51"/>
          <rect x="560" y="286" width="248" height="142" rx="10" fill="#0a152d" stroke="#c6f7ff" stroke-width="2"/>
          <image x="564" y="290" width="240" height="134" :href="orbit"/>
          <path :d="'M'+pin.join(' ')+' Q'+pin[0]+' 368 '+(564+mapPin[0]*.29)+' '+(290+mapPin[1]*.29)" fill="none" stroke="#ffe9a7" stroke-dasharray="7 5" stroke-width="2.5" class="track"/>
          <g v-for="([x,y],i) in [pin,[564+mapPin[0]*.29,290+mapPin[1]*.29]]" :key="i" class="signal">
            <circle :cx="x" :cy="y" :r="i?14:34" fill="#ffdf7938" stroke="#ffec97" stroke-width="3"/>
            <circle :cx="x" :cy="y" r="5" fill="white"/>
          </g>
        </g>
        <g v-if="index===3 && reveal<100">
          <defs><clipPath id="beforeView"><rect :x="reveal*8.28" width="828" height="462"/></clipPath></defs>
          <image :href="structure" width="828" height="462" clip-path="url(#beforeView)"/>
          <g v-if="reveal>0" :transform="'translate('+(reveal*8.28)+' 0)'">
            <path d="M0 0V462" stroke="white" stroke-width="3"/>
            <circle cy="231" r="24" stroke="white" stroke-width="2" fill="#0a1739"/>
            <path d="M-6 224L-13 231L-6 238M6 224L13 231L6 238" fill="none" stroke="white" stroke-width="3"/>
          </g>
        </g>
      </template>
    </svg>
  </div>
  <div v-if="index===2" class="caption choices" role="group" aria-label="切换武汉地标" @touchstart.stop @touchend.stop><span>示意</span><button v-for="item in places" :key="item.id" :aria-pressed="place.id===item.id" @click="place=item">{{item.short}}</button></div>
  <span v-else class="caption">{{ index===0 ? '航拍示意' : '黄鹤楼 · 示意' }}　/　{{ hints[index] }}</span>
  <div class="controls" role="group" :aria-label="names[index]" @touchstart.stop @touchend.stop>
    <button v-for="(mode,i) in modes[index]" :key="mode" @click="choose(i)" :aria-pressed="step===i">{{mode}}</button>
  </div>
</div>
</template>
<style scoped>
.research-art { position:absolute; isolation:isolate; inset:0 0 0 41%; overflow:hidden; display:grid; place-items:center; background:#070e1c; }
.research-art:before { content:''; position:absolute; inset:-15%; background:var(--photo) center/cover; filter:blur(26px); opacity:.62; z-index:-1; }
.research-art:after { content:''; position:absolute; inset:0; background:linear-gradient(90deg,#070e1c 0%,#070e1cc9 10%,transparent 36%); pointer-events:none; }
.frame { cursor:ew-resize; touch-action:pan-y; user-select:none; overflow:hidden; width:100%; aspect-ratio:828/462; mask-image:linear-gradient(transparent,#000 4% 94%,transparent); }
.frame svg { display:block; width:100%; }
.signal,.track,.reveal { filter:drop-shadow(0 0 6px #ffd078); }
.track { animation:travel 1s linear infinite; }
.reveal { animation:develop 1.3s ease-out both; }
@keyframes travel { to { stroke-dashoffset:-24; } }
@keyframes develop { from { transform:translateX(440px) } to {transform:translateX(825px);opacity:0} }
.caption,.controls { position:absolute; z-index:1; right:4%; display:flex; align-items:center; border:1px solid #efffff3d; background:#060e20b8; backdrop-filter:blur(16px); border-radius:30px; }
.caption { top:3%; padding:4px 12px; color:#fff; font-size:11px; letter-spacing:.1em; }
.controls { bottom:3%; padding:3px; }
.research-art .controls button { border:0; background:transparent; min-height:41px; padding:0 clamp(11px,1.4vw,25px); justify-content:center; border-radius:28px; font-size:13px; color:white; }
.research-art .controls button:is([aria-pressed=true],:hover) { background:#ffe3ac; color:#191624; }
@media(min-width:961px){.direction:after { background:linear-gradient(90deg,#070e1c,#070e1c88 11%,transparent 21%); }}
@media(min-width:761px) and (max-width:960px){.research-art{left:46%}.frame{width:112%;margin-left:-10%}}
@media(max-width:760px) {
 .research-art { position:relative; inset:auto; padding-bottom:48px; margin-bottom:15px; }
 .research-art:after { background:linear-gradient(0deg,#070e1c,transparent 33%); }
 .caption { top:6px; left:8px;right:auto; font-size:10px; padding:2px 8px; }
 .controls { bottom:1px; right:auto; }
 .research-art .controls button { font-size:12px; min-width:63px; }
}
.caption.choices { padding:2px 3px 2px 12px; gap:4px; letter-spacing:0; }
.caption.choices button { border:0; border-radius:29px; color:#fff; background:none; min-height:34px; padding:0 10px; font-size:12px; }
.caption.choices button[aria-pressed=true] { background:#dddffc35; color:#ffdc97; }
@media(max-width:760px){
 .research-art:has(.choices) { padding-top:42px; }
 .caption.choices { left:50%; translate:-50%; white-space:nowrap; top:2px; }
}
</style>
