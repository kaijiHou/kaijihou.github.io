<script setup>
import {ref,computed} from 'vue'
import { PhX,PhArrowUpRight } from '@phosphor-icons/vue'
const emit=defineEmits(['job','paper'])
const dialog=ref(),idx=ref(5)
const events=[
 ['武汉','本科 · 江汉大学','计算机科学与技术','2019 — 2023','work=srgan'],
 ['北京','硕士 · 北京信息科技大学','计算机技术','2023 — 2026','work=uav'],
 ['北京','研搜科技','领域问答与检索增强','2024.12','job',2],
 ['北京','跨视角定位','MCFA · Sensors','2025.07','paper',1],
 ['北京','旷视科技','视觉训练与数据工程','2025.10','job',1],
 ['武汉','AI 应用与系统研发','目标检测与终端部署','2026.07','job',0],
 ['武汉','航向鲁棒定位','Drones · 已录用','2026.11','paper',0],
]
const stop=computed(()=>events[idx.value])
function open(job){idx.value=[5,4,2][job]??5;dialog.value.showModal()}
function go(){dialog.value.close();emit(stop.value[4],stop.value[5])}
defineExpose({open})
</script>
<template>
<dialog ref="dialog" class="journey" aria-label="城市足迹" @click.self="dialog.close()">
 <div class="view" :class="{capital:stop[0]==='北京'}">
  <div class="land">
   <button aria-label="关闭足迹" class="x" @click="dialog.close()"><PhX :size="22"/></button><div :key="stop[0]" class="sky"></div>
   <svg aria-hidden="true" viewBox="0 0 360 270">
    <g fill="none" stroke="#c7eaff45">
     <circle cx="180" cy="149" r="115"/><ellipse v-for="n in 6" :key="n" cx="180" cy="149" :rx="n*18" ry="115" transform="rotate(20 180 149)"/>
     <ellipse v-for="n in 5" :key="'p'+n" cx="180" cy="149" rx="115" :ry="n*20" transform="rotate(20 180 149)"/>
    </g>
    <path d="M122 199 Q120 70 220 80" fill="none" stroke="#fff7db" stroke-dasharray="4 4"/>
    <g fill="#ffe4ab"><circle cx="122" cy="199" r="4"/><circle cx="220" cy="80" r="4"/>
    <circle :key="stop[0]" cx="0" cy="0" r="5" class="flight"/>
    <text x="230" y="84">北京</text><text x="134" y="205">武汉</text></g>
   </svg>
   <div class="loc" :key="idx"><small>{{stop[3]}}　/　{{stop[0]}}</small><h2>{{stop[1]}}</h2><p>{{stop[2]}}</p>
    <RouterLink v-if="stop[4].includes('=')" :to="'/my-projects?'+stop[4]" @click="dialog.close()">相关项目 <PhArrowUpRight/></RouterLink>
    <button v-else @click="go">{{stop[4]==='paper'?'查看论文':'查看经历'}}<PhArrowUpRight/></button>
   </div>
  </div>
  <div class="history"><h3>城市足迹</h3>
   <button v-for="([city,title,,date],i) in events" :key="date" :aria-pressed="idx===i" @click="idx=i">{{date.split(' ')[0]}}<b>{{title}}</b><span>{{city}}</span></button>
  </div>
 </div>
</dialog>
</template>
<style scoped>
.journey{padding:0;border:1px solid #ffffff44;border-radius:22px;width:min(920px,94vw);max-height:91dvh;color:white;background:#0e1423;overscroll-behavior:contain}
.journey :is(button,a){display:inline-flex;align-items:center;gap:7px;min-height:42px;border:0;padding:0;background:transparent}
.journey .view .x{background:#0d152994;border:1px solid #ffedbf4d;border-radius:50%;color:#fff}
.journey .view .x:hover,.journey .history button:hover{background:#fff2}
.journey .history button[aria-pressed=true]{background:linear-gradient(90deg,#ffc06712,transparent)}
.journey .loc button:hover,.journey .loc a:hover{text-decoration:underline}
.journey::backdrop{background:#020614ae;backdrop-filter:blur(14px)}
.view{display:grid;grid-template-columns:1fr 1fr;position:relative}
.view .x{position:absolute;right:10px;top:10px;width:44px;justify-content:center;z-index:3}
.land{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:space-between;padding:20px 30px;overflow:hidden}
.sky{position:absolute;inset:0;z-index:-1;background:linear-gradient(#081a3866,#060d21c9),url('../assets/scenes/bridge.webp') 74% center/cover;animation:arrive .8s}
.capital .sky{background-image:linear-gradient(#081a3866,#060d21c9),url('../assets/scenes/beijing.webp')}
@keyframes arrive{from{opacity:.2;transform:scale(1.25)}}
.land>svg{width:100%;height:260px;font-size:14px}
.flight{offset-path:path('M122 199 Q120 70 220 80');filter:drop-shadow(0 0 6px #ffbf60);animation:fly 1.4s ease-out reverse both}
.capital .flight{animation-direction:normal}
@keyframes fly{from{offset-distance:0}to{offset-distance:100%}}
.journey .land h2{font-size:25px;margin-top:8px}
.journey .land :is(a,button,small){color:#ffe2ab}.land p{color:white}
.history{padding:27px 24px}.history h3{margin-bottom:14px}
.journey .history button{width:100%;padding:14px 5px;justify-content:space-between;color:#a9b7cf;border-top:1px solid #ffffff22;font-size:13px}
.history b{font-size:14px;flex:1;text-align:left;padding-left:7px}.history button{font-variant-numeric:tabular-nums}.journey .history button:is(:hover,[aria-pressed=true]){color:#ffdda5}
@media(max-width:780px){.view{display:block}.view .land{position:sticky;top:0;display:grid;grid-template-columns:35% 1fr;padding:20px 12px;background:#0e1522}.land>svg{height:143px;font-size:25px}.journey .land h2{font-size:18px}.land p{font-size:12px}.history{padding:14px}.history b{font-size:13px}.journey .history button{font-size:12px}.journey .x{top:3px;right:3px;background:#08152c88;border-radius:50%}.loc{padding-top:13px}.loc small{display:block;padding-right:32px;font-size:11px}}
</style>
