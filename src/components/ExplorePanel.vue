<script setup>
import {PhArrowUpRight,PhArrowRight,PhGraph,PhTreeStructure,PhImages,PhDownloadSimple,PhChatsCircle} from '@phosphor-icons/vue'
import Planet from './Planet.vue'
import {visits} from '../content/visits'
import {site} from '../content/site'
import {software} from '../content/software'

defineEmits(['go'])
const links=[
 ['evolution','研究演进图','从跨视角定位到图像生成',PhTreeStructure,'#99d7ff'],
 ['originals','论文原图',site.publications.length+' 篇论文 · 切换与缩放',PhImages,'#a6e7cb'],
 ['graph','三维技术图谱','旋转图谱，查看相关作品',PhGraph,'#cab6ff'],
 ['releases','下载与更新','获取源码，查看版本记录',PhDownloadSimple,'#ffcca1'],
]
</script>
<template>
 <nav aria-label="探索全部功能" class="hub">
  <button class="scene studio" @click="$emit('go','desk')">
   <PhArrowUpRight class="arrow"/>
   <span><b>模拟桌面</b><small>在工作室试用 {{software.length}} 款软件</small></span>
  </button>
  <button class="scene earth" @click="$emit('go','world')">
   <div aria-hidden="true" class="planet"><Planet preview :counts="visits?.counts"/></div>
   <PhArrowUpRight class="arrow"/>
   <span><b>访客地球</b><small>{{visits?'累计 '+visits.total.toLocaleString()+' 次访问':'看看大家从哪里来'}}</small></span>
  </button>
  <button v-for="[id,name,desc,icon,tone] in links" :key="id" :style="{'--tone':tone}" class="tool" @click="$emit('go',id)">
   <component :is="icon" weight="duotone" class="glyph"/>
   <span><b>{{name}}</b><small>{{desc}}</small></span>
   <PhArrowUpRight class="arrow"/>
  </button>
  <button class="tool chat" @click="$emit('go','ask')">
   <PhChatsCircle weight="duotone" class="glyph"/>
   <span><b>问问 Kai</b><small>想了解我的研究、软件或经历？</small></span>
   <PhArrowRight class="arrow" weight="bold"/>
  </button>
 </nav>
</template>
<style scoped>
.hub{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:20px 24px 26px;text-align:left}
.hub button{
 position:relative;isolation:isolate;display:flex;align-items:center;gap:14px;
 background:#ffffff06;border:1px solid #bddeff2b;color:#f6f8ff;
 border-radius:16px;text-align:left;padding:17px;overflow:hidden;
 transition:border-color .2s,transform .25s,background .2s
}
button:focus-visible{outline:2px solid #ffdb92;outline-offset:2px}
b,small{display:block}
b{font-size:17px;line-height:1.45;letter-spacing:.02em}
small{font-size:13px;line-height:1.45;color:#b0c2da;margin-top:4px}
.arrow{margin-left:auto;font-size:20px;color:#abc4da;transition:transform .25s;flex:none}
.glyph{color:var(--tone);font-size:45px;padding:9px;flex:none;border-radius:13px;background:color-mix(in srgb,var(--tone) 10%,transparent)}
.hub .scene{height:clamp(145px,24dvh,212px);align-items:flex-end;padding:19px 20px;--tone:#f3c38b}
.scene b{font-size:22px}
.scene small{color:#e5e9f2}
.scene .arrow{position:absolute;top:13px;right:13px;border:1px solid #ffffff45;color:#fff;border-radius:50%;background:#0b102791;font-size:33px;padding:6px}
.scene:after,.studio:before{position:absolute;inset:0;content:'';z-index:-1}
.scene:after{background:linear-gradient(0deg,#060e1ef5,transparent 66%),linear-gradient(55deg,#0a101d9c,transparent 55%)}
.studio:before{background:url('../assets/home/studio-art.webp') center 64%/cover;transition:transform .6s}
.hub .earth{background:radial-gradient(ellipse at 70% 40%,#15548d,#08152d 76%);--tone:#96dfff}
.earth:before{content:'';position:absolute;inset:0;z-index:-3;background:radial-gradient(#a3e1ff5e .7px,transparent 1px) 0 0/17px 17px}
.planet{position:absolute;width:76%;right:-1%;top:49%;transform:translateY(-50%);z-index:-2;pointer-events:none;transition:transform .6s}
.hub .chat{grid-column:1/-1;--tone:#ffe1a4;background:linear-gradient(108deg,#3e3243,#192c4c 64%,#1b304d);border-color:#ffd8a345}
.chat .arrow{background:var(--tone);color:#09203a;border-radius:50%;font-size:34px;padding:8px}
.chat span{display:flex;align-items:center;gap:22px}
.chat small{margin:0;color:#ece4ed}
@media(hover:hover){
 .hub button:hover{transform:translateY(-2px);border-color:var(--tone)}
 .tool:hover{background:color-mix(in srgb,var(--tone) 10%,transparent)}
 button:hover .arrow{transform:translate(2px,-2px)}
 .studio:hover:before{transform:scale(1.08)}
 .earth:hover .planet{transform:translateY(-50%) scale(1.08)}
}
@media(max-width:680px){
 .hub{padding:12px;gap:9px}
 .hub .scene{height:clamp(136px,22dvh,186px);padding:12px}
 .scene b{font-size:17px}
 .planet{width:105%;right:-11%;top:40%}
 .scene .arrow{font-size:26px;padding:4px;top:8px;right:8px}
 .hub .tool{grid-column:1/-1;padding:9px 12px;gap:12px}
 .chat span{display:block}
 b{font-size:15px}
 small,.chat small{font-size:12px;margin-top:1px}
 .glyph{font-size:38px;padding:8px;border-radius:11px}
 .hub button{border-radius:13px}
}
@media(max-width:365px),(max-height:670px){
 .hub{gap:6px;padding:9px}
 .hub .scene{height:117px;padding:9px}
 .hub .tool{padding:6px 10px}
 .scene small{font-size:11px}
 .chat .arrow{font-size:26px;padding:6px}
}
@media(prefers-reduced-motion:reduce){.hub *,.hub .studio:before{transition:none}}
</style>
