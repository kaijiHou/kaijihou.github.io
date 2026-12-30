<script setup>
import {ref,onBeforeUnmount} from 'vue'
import {PhX,PhArrowRight} from '@phosphor-icons/vue'
defineProps({time:String})
defineEmits(['go'])
const spot=ref(0),landmark=ref(),bird=ref(-1),taps=ref(0)
let hide,voice
onBeforeUnmount(()=>{clearTimeout(hide);voice?.close().catch(()=>{})})
function chirp(i){
  bird.value=i;taps.value++
  clearTimeout(hide);hide=setTimeout(()=>bird.value=-1,2300)
  try{
    voice??=new (window.AudioContext||window.webkitAudioContext)()
    voice.resume().catch(()=>{})
    const t=voice.currentTime
    for(let j=0;j<=i;j++){
      const tone=voice.createOscillator(),env=voice.createGain(),a=t+j*.125
      const f=1350+i*350+j*120
      tone.frequency.setValueAtTime(f,a);tone.frequency.exponentialRampToValueAtTime(f*1.53,a+.042);tone.frequency.exponentialRampToValueAtTime(f*.88,a+.1)
      env.gain.setValueAtTime(0,a);env.gain.linearRampToValueAtTime(.035,a+.014);env.gain.exponentialRampToValueAtTime(.0001,a+.11)
      tone.connect(env).connect(voice.destination);tone.start(a);tone.stop(a+.12)
    }
  }catch{/* The illustrated response remains available. */}
}
function city(i){spot.value=i;landmark.value.showModal()}
</script>
<template>
<div class="hot">
 <button class="zone drone" aria-label="无人机 · 探索论文" @click="$emit('go','publications')"></button>
 <button class="zone screen" aria-label="电脑 · 打开项目" @click="$emit('go','my-projects')"></button>
 <button class="zone shelf" aria-label="书架 · 小说创作" @click="$emit('go','novels')"></button>
 <button class="zone tower" aria-label="龟山电视塔 · 眺望江城" title="龟山电视塔" @click="city(0)"></button>
 <button class="zone bridge" aria-label="武汉长江大桥 · 眺望江城" title="武汉长江大桥" @click="city(1)"></button>
 <button v-for="(name,i) in ['蓝灰鹦鹉','白头鹦鹉','黄脸鹦鹉']" :key="name" class="zone bird" :class="'bird'+i" :aria-label="name+' · 打个招呼'" @click="chirp(i)">
  <span v-if="bird===i" :key="taps" class="greet" role="status"><svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
    <g class="nod"><path d="M4 42Q4 29 8 19C10 1 35 1 40 17L44 42" :fill="['#78afbe','#bee5f4','#94b3cd'][i]"/>
    <ellipse cx="24" cy="23" rx="16" ry="15" :fill="['#c3d3d3','#fff9ef','#ffe58a'][i]"/><g class="blink" fill="#252231"><circle cx="15" cy="21" r="2.6"/><circle cx="33" cy="21" r="2.6"/></g>
    <path d="M18 26Q23 20 30 26L25 35Z" fill="#f58546"/></g></svg>{{['你好，武汉！','咕？再点我一下。','江边的灯亮啦。'][i]}}</span>
 </button>
</div>
<dialog class="lookout" ref="landmark" @click.self="landmark.close()" aria-label="窗外的武汉">
 <div :key="spot" class="vista" :class="{wide:spot===1}"><button class="close-city" aria-label="关闭江景" @click="landmark.close()"><PhX :size="25"/></button>
  <div><small>WUHAN　 /　{{time}}</small><h2>{{spot?'武汉长江大桥':'龟山电视塔'}}</h2>
  <p>{{spot?'从武昌蛇山到汉阳龟山，列车与车流分层过江。':'望向汉阳的龟山山顶，循着塔灯就能找到江对岸。'}}</p>
  <button @click="spot=1-spot">{{spot?'看电视塔':'看长江大桥'}} <PhArrowRight/></button></div>
 </div>
</dialog>
</template>
<style scoped>
.hot{position:absolute;pointer-events:none;left:var(--art-left);top:var(--art-top);width:var(--art-width);height:var(--art-height)}
.hot .zone{position:absolute;pointer-events:auto;border:0;background:transparent;border-radius:16px;min-height:36px;color:white}
.zone:hover,.zone:focus-visible{background:#fff1bd0b;box-shadow:0 0 23px #fff1bd42,inset 0 0 24px #fff1bd29}
.drone{left:4%;top:30%;width:13%;height:10%}.screen{left:29%;top:52%;width:31%;height:15%}.shelf{left:81%;top:29%;width:16%;height:29%}
.tower{left:60%;top:22%;width:7%;height:15%}.bridge{left:32%;top:36%;width:22%;height:8%}
.bird{top:54%;width:5%;height:13%}.bird0{left:60%;width:6.5%}.bird1{left:66.5%}.bird2{left:71.5%}
.bird:before,.tower:before{content:'';width:6px;height:6px;background:#fff8df;border-radius:50%;box-shadow:0 0 0 5px #ffcf843d,0 0 10px 3px #ffb658;position:absolute;top:-5%;animation:shine 3s infinite}
.bird0:before,.bird2:before{display:none}
.greet{pointer-events:none;position:absolute;z-index:2;bottom:106%;display:flex;align-items:center;gap:6px;white-space:nowrap;padding:6px 13px 6px 6px;background:#fff6dd;color:#211829;border-radius:20px 20px 20px 3px;font-size:13px;animation:pop .32s ease-out;box-shadow:0 10px 40px #0005}
.nod,.blink{transform-origin:24px 21px;animation:nod .8s ease-in-out 2}.blink{animation:blink .8s .3s 2}
@keyframes shine{50%{opacity:.42}}
@keyframes pop{from{transform:translateY(16px) scale(.7);opacity:0}}
@keyframes nod{45%{transform:rotate(-14deg) translateY(-3px)}}
@keyframes blink{10%{transform:scaleY(.12)}}
.lookout{width:min(92vw,1050px);border:1px solid #ffffff4a;border-radius:22px;padding:0;background:#091321;color:white}
.lookout::backdrop{background:#04091aaf;backdrop-filter:blur(16px)}
.vista{position:relative;display:flex;align-items:end;overflow:hidden;isolation:isolate;min-height:min(65dvh,590px);padding:4%}
.vista:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent 38%,#070a19e6),url('../assets/home/studio-art.webp') 70% 30% /210% auto no-repeat;animation:approach .9s}
.vista.wide:before{background:linear-gradient(transparent 38%,#070a19e6),url('../assets/scenes/bridge.webp') center/cover}
@keyframes approach{from{transform:scale(1.15);opacity:.5}}
.vista p{margin:10px 0;color:#ebeff7;font-size:15px}.vista small,.vista div button{color:#ffe19e}
.vista button{display:inline-flex;align-items:center;gap:12px;min-height:44px;background:none;border:none}
.vista .close-city{position:absolute;top:18px;right:18px;color:white;padding:10px;border-radius:50%;background:#06091699}
@media(max-aspect-ratio:1/1){
 .tower{top:34%;left:60%;width:13%;height:10%}.bridge{left:4%;top:43%;width:42%;height:6%}
 .drone{left:2%;top:58%;width:24%;height:7%}.screen{left:28%;top:57%;width:34%;height:8%}.shelf{left:88%;top:53%;width:12%;height:13%}
 .bird{top:61%;width:9%;height:7%}.bird0{left:62%;width:11%}.bird1{left:73%}.bird2{left:82%}.greet{right:0;border-radius:18px 18px 3px 18px}
 .vista:before{background-size:cover,auto 173%;background-position:center,65% 12%}.vista{padding:7%}
}
</style>
