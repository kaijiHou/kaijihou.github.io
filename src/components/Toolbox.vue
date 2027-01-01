<script setup>
import {ref,onMounted,defineAsyncComponent} from 'vue'
import { PhX,PhCaretLeft,PhCaretRight,PhCrosshair,PhArrowUpRight, PhTerminalWindow, PhPawPrint, PhPlugsConnected, PhQrCode } from '@phosphor-icons/vue'
import {software} from '../content/software'
import {site} from '../content/site'
import {visits,failed,countVisit} from '../content/visits'
import {centers} from '../content/land'
import ExplorePanel from './ExplorePanel.vue'
import TechOrbit from './TechOrbit.vue'
import Planet from './Planet.vue'
import './demos/demo.css'
const SoftwareDemo=defineAsyncComponent(()=>import('./demos/SoftwareDemo.vue'))
const Ask=defineAsyncComponent(()=>import('./Ask.vue'))
const Releases=defineAsyncComponent(()=>import('./Releases.vue'))
const props=defineProps({mode:String})
const emit=defineEmits(['go','close'])
const titles={all:'探索 KaiPlay',graph:'三维技术图谱',desk:'模拟桌面',ask:'问问 Kai',world:'访客地球',evolution:'研究演进图',releases:'下载与更新'}
const panel=ref(),planet=ref(),app=ref(-1),mini=ref(false),big=ref(false)
const names=new Intl.DisplayNames(['zh-CN'],{type:'region'})
const selected=ref('')
function regionName(code){return !code?'武汉':code==='ZZ'?'未知地区':names.of(code)}
function selectRegion(code){
 selected.value=code
 planet.value?.focus(centers[code])
}
const icons=[PhTerminalWindow, PhPawPrint, PhPlugsConnected, PhQrCode]
const topics=['航向鲁棒定位','多尺度特征对齐','结构感知增强','多视角航拍生成']
function go(id){emit('go',id)}
onMounted(()=>{panel.value.showModal();if(props.mode==='world')countVisit()})
</script>
<template>
<dialog ref="panel" :aria-label="titles[mode]" :class="['toolbox',mode]" @cancel="emit('close')" @click.self="emit('close')">
 <div class="body">
  <header>
   <button v-if="mode!=='all'" class="return" @click="go('all')" aria-label="返回探索"><PhCaretLeft weight="bold"/>探索</button>
   <h2>{{titles[mode]}}</h2><button aria-label="关闭窗口" @click="emit('close')"><PhX :size="22"/></button></header>
  <ExplorePanel v-if="mode==='all'" @go="go"/>
  <TechOrbit v-if="mode==='graph'" @paper="go('paper:'+$event)"/>
  <Ask v-if="mode==='ask'" @go="go"/>
  <Releases v-if="mode==='releases'" @go="go"/>
  <div v-if="mode==='desk'" class="desktop">
   <div class="icons"><button v-for="(s,i) in software" :key="s.path" @click="app=i;mini=false"><component :is="icons[i]" :size="32"/>{{s.name.split(' ')[0]}}</button></div>
   <div class="win" v-show="!mini" v-if="app>=0" :class="{big}">
    <div class="title"><button @click="go(software[app].path)">{{software[app].name}} <PhArrowUpRight/></button><button aria-label="最小化" @click="mini=true">−</button><button aria-label="切换窗口大小" @click="big=!big">□</button><button aria-label="关闭应用" @click="app=-1">×</button></div>
    <div class="lab-frame"><div class="lab-demo"><SoftwareDemo :key="app" :app="software[app].path.split('/').pop()"/></div></div>
   </div>
   <div class="bar"><button @click="go('releases')">下载与更新</button><button v-if="app>=0" @click="mini=!mini">{{mini?'恢复':'收起'}} · {{software[app].name.split(' ')[0]}}</button><button @click="go('ask')">问问 Kai</button></div>
  </div>
  <div v-if="mode==='world'" class="world-view">
   <div class="orbit">
    <Planet ref="planet" :counts="visits?.counts" :selected="selected" :label="regionName(selected)" @select="selectRegion"/>
    <div class="controls">
     <button aria-label="向西旋转" @click="planet.rotate(-35)"><PhCaretLeft/></button>
     <button @click="selectRegion('')"><PhCrosshair/>回到武汉</button>
     <button aria-label="向东旋转" @click="planet.rotate(35)"><PhCaretRight/></button>
    </div>
   </div>
   <div class="stats">
    <div class="total"><span>累计访问次数</span><strong>{{visits?.total.toLocaleString()??'—'}}</strong></div>
    <p v-if="failed">暂时无法更新。<button @click="countVisit">重试</button></p>
    <p v-else-if="!visits">正在读取统计…</p>
    <p v-else-if="!visits.total">还没有访问记录。</p>
    <template v-if="visits?.total">
     <div class="region-heading"><span>访问来源</span><span>次数</span></div>
     <div class="counts">
      <button v-for="r in visits.counts" :key="r.region" :disabled="!centers[r.region]" :aria-pressed="r.region===selected" @click="selectRegion(r.region)">
       <span>{{regionName(r.region)}}</span>
       <i aria-hidden="true"><i :style="{width:r.visitors/visits.counts[0].visitors*100+'%'}"></i></i>
       <b>{{r.visitors.toLocaleString()}}</b>
      </button>
     </div>
    </template>
    <p class="notice">每次打开或刷新页面计一次。按出口 IP 估算国家或地区，仅保存汇总次数。</p>
   </div>
  </div>
  <div v-if="mode==='evolution'" class="tree">
   <div class="origin">跨视角视觉</div>
   <div class="branches">
    <section v-for="(branch,j) in [[1,2,0],[3]]" :key="j">
     <h3>{{j?'生成新视角':'识别同一地点'}}</h3>
     <button v-for="i in branch" :key="i" @click="go('paper:'+i)"><small>{{site.publications[i].year}} · {{site.publications[i].venue.split(' ')[0]}}</small>{{topics[i]}} <PhArrowUpRight/></button>
    </section>
   </div>
  </div>
 </div>
</dialog>
</template>
<style scoped>
.toolbox{margin:auto;padding:0;width:min(820px,94vw);max-width:none;max-height:92dvh;background:#0c1524;color:#f5f7ff;border:1px solid #ffffff30;border-radius:22px;overscroll-behavior:contain;box-shadow:0 25px 100px #0006;--accent:#ffd29d;--text:#fff;--bg-card:#1a2940;--muted:#b4c6db;--border:#ffffff24}
.toolbox::backdrop{background:#010512ad;backdrop-filter:blur(12px)}
.body{background:radial-gradient(ellipse at 10% 0%,#243c59,transparent 60%)}
.toolbox header,.title,.bar{display:flex;align-items:center;justify-content:space-between;background:#071124ce;padding:10px 22px;border-bottom:1px solid #ffffff20;backdrop-filter:blur(18px);position:sticky;top:0;z-index:4}
header h2{font-size:19px}
.toolbox button{background:none;border:0;color:inherit;font:inherit;min-height:40px;cursor:pointer}
.toolbox button:hover{color:#ffd29d}
header button,.title button{min-width:40px}
.world header button:focus-visible{outline:1px solid #99caff87;outline-offset:1px;border-radius:12px}
.toolbox.world{width:min(988px,95vw);background:#060f21}
.world .body{background:radial-gradient(ellipse at 20% 33%,#102e54 0,transparent 54%),linear-gradient(120deg,#071327,#050b19)}
.world-view{display:grid;grid-template-columns:58% 1fr;align-items:center;padding:10px 4% 26px 1%;gap:2%;isolation:isolate;position:relative}
.world-view:before{content:'';position:absolute;inset:0;pointer-events:none;z-index:-1;opacity:.58;background:radial-gradient(circle at 10% 71%,#fff .6px,transparent 1.1px) 0 0/133px 107px,radial-gradient(circle at 87% 46%,#87d9ff .5px,transparent 1.4px) 0 0/181px 131px,radial-gradient(circle at 37% 22%,#ecf9ff .5px,transparent 1px) 0 0/81px 63px;mask-image:linear-gradient(90deg,black 35%,transparent 75%)}
.orbit{min-width:0}
.orbit canvas{width:min(100%,62dvh)}
.controls{display:flex;justify-content:center;gap:6px}
.controls button{border:1px solid #a1caff36;background:#16284277;height:40px;display:flex;align-items:center;justify-content:center;width:40px;border-radius:30px;color:#d1eaff;font-size:17px}
.controls button:nth-child(2){gap:7px;width:auto;padding-inline:17px;font-size:13px}
.controls button:nth-child(2) svg{color:#6effec;font-size:18px}
.stats{min-width:0;padding:18px 0}
.total{border-bottom:1px solid #ffffff25;padding-bottom:18px;color:#bacee6;font-size:15px}
.total strong{display:block;font-size:clamp(40px,5vw,72px);letter-spacing:-.04em;color:white;font-weight:550;line-height:1.2;font-variant-numeric:tabular-nums}
.stats p{color:#a1b6d1;font-size:13px;line-height:1.8;margin-top:16px}
.region-heading,.counts button{display:flex;align-items:center;justify-content:space-between;gap:14px}
.region-heading{font-size:12px;color:#a6bbd7;margin:16px 0 4px}
.counts{max-height:min(236px,29dvh);overflow:auto;scrollbar-width:thin;scrollbar-color:#486480 transparent}
.counts button{width:100%;font-size:15px;min-height:46px;text-align:left;padding-inline:3px 6px;font-variant-numeric:tabular-nums}
.counts button span{min-width:6em;max-width:58%}
.counts button span:before{display:inline-block;content:'';width:7px;height:7px;background:#ffb865;border-radius:50%;box-shadow:0 0 10px #ffbb7799;margin-right:10px;vertical-align:2px}
.counts button>i{background:#b9dfff1c;flex:1}
.counts i{display:block;height:3px;border-radius:8px}
.counts i i{background:linear-gradient(90deg,#ed914b,#ffdd99)}
.counts button b{min-width:2em;text-align:right;color:#ffdaa3}
.counts button[aria-pressed=true]{background:linear-gradient(90deg,#ffb96c1f,transparent);color:#ffdea9}
.counts button:focus-visible{outline-offset:-3px}
.counts button:disabled{cursor:default;opacity:.8}
@media(max-width:710px){
 .world .world-view{display:block;padding:4px 20px 18px}
 .world-view:before{mask-image:linear-gradient(black 22%,transparent 65%)}
 .world-view .orbit canvas{width:min(100%,39dvh)}
 .world-view .stats{padding:16px 0 0}
 .total{display:flex;justify-content:space-between;align-items:center;padding-bottom:8px}
 .region-heading{margin:9px 0 0}
 .counts{max-height:164px}
 .counts button{min-height:41px;font-size:14px}
 .stats .notice{font-size:12px;margin-top:9px}
}
.desk{width:min(1100px,96vw)}
.desktop{height:min(690px,76dvh);background:linear-gradient(#060a1c40,#04071380),url(../assets/home/studio-art.webp) center/cover;position:relative}
.icons{display:grid;gap:13px;width:112px;padding:18px 10px}
.icons button{display:grid;justify-items:center;gap:5px;text-shadow:0 1px 6px #000;font-size:14px;padding:7px;background:#0910228a;border-radius:14px}
.bar{position:absolute;bottom:0;width:100%;padding:4px 14px;font-size:14px}
.win{position:absolute;inset:6% 5% 13% 125px;overflow:auto;border:1px solid #ffffff44;border-radius:14px;background:#111b30;box-shadow:0 20px 50px #0009}
.title{padding:3px 10px;font-size:14px}.title button:first-child{margin-right:auto}
.lab-frame{padding:12px}
.win.big{inset:0 0 50px}
.tree{text-align:center;padding:26px 6% 34px;background:radial-gradient(#abcfff20 1px,transparent 1px) 0 0/20px 20px}
.origin{color:#ffda9c;font-size:21px;font-weight:700}
.branches{display:grid;grid-template-columns:1fr 1fr;gap:6%;position:relative;padding-top:25px}
.branches:before{content:'';position:absolute;top:10px;left:23.5%;right:23.5%;height:18px;border:1px solid #76c6ff8a;border-bottom:none}
.tree h3{font-size:16px;margin:8px 0;color:#bde3ff}
.tree button{display:block;border:1px solid #a8d9ff52;background:#142640;border-radius:14px;padding:12px 6px;width:100%;position:relative;margin-top:19px}
.tree button:before{content:'';position:absolute;top:-20px;left:50%;height:19px;border-left:1px solid #76c6ff8a}
.tree button:hover{border-color:#ffd29d}
.tree small{display:block;margin-bottom:5px;color:#99b6d8}
@media(max-width:630px){.win{inset:14px 4px 58px}.icons{grid-template-columns:repeat(2,96px);width:220px}.bar,.tree button{font-size:12px}.tree{padding-inline:12px}.tree h3{font-size:14px}.toolbox header{padding:6px 14px}}
.all header button:focus-visible{outline:2px solid #ffe6b0;outline-offset:2px}
.toolbox .return{display:flex;align-items:center;gap:4px;color:#ffd9a5;font-size:14px}
.toolbox:not(.all) header h2{font-size:clamp(15px,4vw,19px);margin-right:12px}
.toolbox.all header{border:none;background:transparent;padding:16px 24px 0}
.all header h2{font-size:clamp(21px,3vw,27px);letter-spacing:-.02em}
.all header button{background:#ffffff0e;border:1px solid #ffffff21;border-radius:50%}
@media(max-width:680px){.toolbox.all header{padding:10px 12px 0}}
@media(prefers-reduced-motion:no-preference){
 .toolbox[open]{animation:enter .25s ease-out}
 @keyframes enter{from{opacity:0;transform:translateY(10px) scale(.98)}}
}
</style>
