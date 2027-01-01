<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import wide from '../assets/home/dusk.webp'
import tall from '../assets/home/dusk-mobile.webp'

defineProps({light:Number})
defineEmits(['relight'])
const root=ref(),portrait=ref(innerWidth<=innerHeight*.92),playing=ref(false)
const calm=matchMedia('(prefers-reduced-motion:reduce)')
let observer,resize,visible=false
function sync(){
  playing.value=visible&&!document.hidden&&!calm.matches
  if(!playing.value)center()
}
function move(e){
  if(e.pointerType!=='mouse'||!playing.value)return
  const el=root.value, r=el.getBoundingClientRect()
  el.style.setProperty('--x',((.5-(e.clientX-r.left)/r.width)*1.25)+'%')
  el.style.setProperty('--y',((.5-(e.clientY-r.top)/r.height)*1.25)+'%')
}
function center(){
  root.value?.style.removeProperty('--x')
  root.value?.style.removeProperty('--y')
}
defineExpose({move,center})
onMounted(()=>{
  const node=root.value
  resize=new ResizeObserver(([entry])=>{
    const {width,height}=entry.contentRect
    portrait.value=width<=height*.92
    // Match the painting's cover scale, alignment and transform origin.
    const tall=portrait.value
    const [iw,ih,ax,ay]=tall?[862,1825,.5,.55]:[1672,941,.59,.5]
    const scale=Math.max(width/iw,height/ih)
    const [sx,sy]=art.value.sun
    const style=node.parentElement.style
    style.setProperty('--art-left',(width-iw*scale)*ax+'px')
    style.setProperty('--art-top',(height-ih*scale)*ay+'px')
    style.setProperty('--art-width',iw*scale+'px')
    style.setProperty('--art-height',ih*scale+'px')
    style.setProperty('--sun-x',((width-iw*scale)*ax+(sx+(sx-iw/2)*.016)*scale)+'px')
    style.setProperty('--sun-y',((height-ih*scale)*ay+(sy+(sy-ih/2)*.016)*scale)+'px')
    style.setProperty('--sun-size',scale*52+'px')
  })
  resize.observe(node)
  observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(node)
  calm.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
})
onBeforeUnmount(()=>{
  resize.disconnect();observer.disconnect()
  calm.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
})

// Coordinates follow the two paintings, including the front and back of the ribbon.
const art=computed(()=>portrait.value?{
  image:tall,box:'0 0 862 1825',sun:[590,882],tower:[502,814],
  ring:[442,1244,310,100],
  lanes:['M420 1825 Q354 1400 420 1362 Q450 1339 658 1357 Q797 1371 862 1430',
    'M0 1260 Q200 1216 112 1302 Q67 1351 0 1358',
    'M422 1148 C469 1127 321 1100 478 1017','M862 1126 L696 1168'],
  back:'M279 1204 C346 996 348 1180 441 1160 S493 1199 549 1157 Q591 1129 614 1208',
  front:'M279 1204 C350 1294 364 1233 404 1231 S447 1300 544 1233 Q583 1203 614 1208',
  mask:'M258 1214 Q309 1075 346 1094 C380 1109 384 1156 439 1148 S488 1181 543 1145 Q605 1117 632 1215 Q554 1234 498 1267 C428 1280 439 1216 373 1263 Q320 1280 258 1214 Z M310 1185 C341 1070 365 1176 424 1176 S499 1209 535 1180 Q584 1151 596 1194 C527 1214 483 1268 426 1226 S381 1260 340 1240 Z',
  target:[52,65,44,10]
}:{
  image:wide,box:'0 0 1672 941',sun:[1015,311],tower:[1196,162],
  ring:[1143,682,366,108],
  lanes:['M1001 941 Q1086 801 913 780 C629 762 743 721 510 819',
    'M1672 781 Q1570 747 1516 674 Q1466 615 1672 586',
    'M1079 560 Q995 480 1152 423','M1672 928 Q1466 783 1204 799'],
  back:'M949 636 C1021 395 1028 608 1131 586 S1183 640 1260 582 Q1306 551 1336 642',
  front:'M949 636 C1052 764 1053 637 1103 662 S1150 724 1253 665 Q1315 628 1336 642',
  mask:'M916 656 C978 509 997 460 1056 520 S1103 565 1152 565 S1201 605 1251 562 Q1323 522 1366 654 C1278 669 1211 750 1120 699 C1098 677 1090 725 993 708 Z M1001 619 C1038 491 1034 628 1146 608 S1189 649 1263 605 Q1287 591 1303 622 C1228 632 1190 705 1119 650 S1072 742 1001 619 Z',
  target:[68,65,24,21]
})
</script>
<template>
<div class="art valley" ref="root" :class="['tone-'+light,{portrait,playing}]">
  <div class="painting">
    <img :src="art.image" fetchpriority="high" alt="晚霞下的武汉光谷广场，车流环绕亮起的星河雕塑" draggable="false">
    <svg :viewBox="art.box" aria-hidden="true" class="glints">
      <defs>
        <!-- Restrict recoloring to blue LEDs. Keep the orange streets visible through the lattice. -->
        <filter id="cool-leds" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -6 0 6 0 -0.16"/>
        </filter>
        <clipPath id="optics-wave"><path :d="art.mask" clip-rule="evenodd"/></clipPath>
        <radialGradient id="optics-sun"><stop stop-color="#ffe9a4" stop-opacity=".58"/><stop offset="1" stop-color="#ff6547" stop-opacity="0"/></radialGradient>
      </defs>
      <circle class="afterglow" :cx="art.sun[0]" :cy="art.sun[1]" r="130" fill="url(#optics-sun)"/>
      <circle class="beacon" :cx="art.tower[0]" :cy="art.tower[1]" r="2" fill="#ff785b"/>
      <g fill="none" stroke-linecap="round" class="traffic">
        <path v-for="(d,i) in art.lanes" :key="i" :d="d" pathLength="1" :style="{'--delay':(-2*i)+'s'}" />
        <ellipse v-for="i in [0,1,2]" :key="'lane'+i" :cx="art.ring[0]" :cy="art.ring[1]" :rx="art.ring[2]+i*8" :ry="art.ring[3]+i*4" pathLength="1" :style="{'--delay':(-3*i)+'s'}" />
      </g>
      <g clip-path="url(#optics-wave)">
        <g class="spectrum">
          <image :href="art.image" width="100%" height="100%" filter="url(#cool-leds)"/>
        </g>
        <g fill="none" stroke-linecap="round" :key="light">
          <path class="spark" :d="art.back" pathLength="1"/>
          <path class="spark front" :d="art.front" pathLength="1"/>
          <path class="shine" :d="art.front" pathLength="1"/>
        </g>
      </g>
    </svg>
    <button class="ribbon" title="点亮星河" aria-label="光谷广场 · 切换星河灯色" @click="$emit('relight')"
      :style="{left:art.target[0]+'%',top:art.target[1]+'%',width:art.target[2]+'%',height:art.target[3]+'%'}"></button>
  </div>
</div>
</template>
<style scoped>
.valley{position:absolute;inset:0;isolation:isolate;overflow:hidden;container-type:size;--hue:0deg;--light:#acfeff;background:#151426}
.tone-1{--hue:112deg;--light:#ff9de4}
.tone-2{--hue:188deg;--light:#ffe992}
.painting{position:absolute;width:max(100cqw,177.6833cqh);aspect-ratio:1672/941;left:59%;top:50%;translate:-59% -50%;transform:translate(var(--x,0%),var(--y,0%)) scale(1.016);transition:transform .9s ease-out}
.portrait .painting{width:max(100cqw,47.233cqh);aspect-ratio:862/1825;left:50%;top:55%;translate:-50% -55%}
.painting>img,.glints{pointer-events:none;position:absolute;inset:0;width:100%;height:100%;user-select:none}
.valley::after{content:'';pointer-events:none;position:absolute;inset:0;background:linear-gradient(#070c2394,transparent 19%,transparent 78%,#080a1bcc),linear-gradient(90deg,#05091db0,transparent 53%)}
.portrait::after{background:linear-gradient(#060b20a6,transparent 45%,transparent 77%,#050617d6)}
.valley .ribbon{position:absolute;translate:-50% -50%;border:0;padding:0;background:none;border-radius:50%;transition:box-shadow .6s}
.ribbon:hover{box-shadow:inset 0 -22px 55px -26px var(--light)}
.spectrum{filter:hue-rotate(var(--hue)) saturate(1.18);transition:filter .85s,opacity .55s}
.tone-0 .spectrum{opacity:0}
.traffic>*{stroke:#fffae5;stroke-width:2;stroke-dasharray:.02 .23 .012 .17 .026 .542;animation:travel 5s linear infinite;animation-delay:var(--delay)}
.traffic ellipse{animation-duration:13s;animation-direction:reverse}
.traffic>*:nth-child(even){stroke:#ffb287;stroke-width:3;animation-duration:8s}
.traffic{mix-blend-mode:screen}
.spark,.shine{stroke:var(--light);stroke-width:5;stroke-dasharray:.125 .875;filter:drop-shadow(0 0 6px var(--light));animation:travel 3.7s linear infinite}
.front{animation-direction:reverse;animation-delay:-1.1s}
.shine{stroke-width:22;stroke-dasharray:.05 .95;filter:blur(7px);animation-duration:2.8s}
.beacon{filter:drop-shadow(0 0 5px red);animation:breathe 1.6s ease-in-out infinite}
.afterglow{mix-blend-mode:screen;animation:breathe 7s ease-in-out infinite}
@keyframes travel{to{stroke-dashoffset:-1}}
@keyframes breathe{50%{opacity:.15}}
.valley:not(.playing) .glints *{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.glints *{animation:none!important;transition:none!important}.valley .painting{transform:none}}
</style>
