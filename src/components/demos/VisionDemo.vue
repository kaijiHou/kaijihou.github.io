<script setup>
import { computed, ref, shallowRef } from 'vue'
import { PhMagnifyingGlass, PhCheck, PhArrowsOutSimple, PhArrowsLeftRight } from '@phosphor-icons/vue'
import street from '../../assets/scenes/avenue.webp'
import tower from '../../assets/scenes/crane.webp'
import { places } from '../../content/wuhan'
import cat from '../../assets/scenes/fur.webp'
import sunset from '../../assets/scenes/air.webp'
import bridge from '../../assets/scenes/bridge.webp'
import capital from '../../assets/scenes/beijing.webp'
defineProps({ app:String })
defineEmits(['preview-image'])
// Boxes are annotations of the sample artwork, measured at 828 × 462.
const boxes = [
  [98,255,162,114,'车辆','黄色出租车，车头朝向镜头。'],
  [341,255,166,97,'车辆','蓝色两厢车，车尾朝向镜头。'],
  [583,222,38,87,'行人','黄色雨衣，位于沿街店铺前。'],
  [697,230,49,101,'行人','蓝色雨衣，靠近右侧行道树。']
]
const categories=ref(['车辆','行人'])
const visible=computed(()=>boxes.filter(b=>categories.value.includes(b[4])))
const picked=shallowRef(null)
function filterBy(type) {
  categories.value=categories.value.includes(type)?categories.value.filter(t=>t!==type):[...categories.value,type]
  if(!visible.value.includes(picked.value))picked.value=null
}

const round=ref(0)
const answer=ref(null)
const target=computed(()=>places[round.value])
const solved=computed(()=>answer.value===round.value)
const feedback=computed(()=>{
  if(answer.value===null)return '选出与上方航拍图对应的俯视图。'
  if(solved.value)return '匹配成功 · '+target.value.name+'。线索是'+target.value.feature+'。'
  return '这里是'+places[answer.value].name+'。再看看屋顶和周边的轮廓。'
})
function next(){answer.value=null;round.value=(round.value+1)%places.length}
const gallery=[
  [tower,'黄鹤楼与长江大桥','武汉 江城 夜景 江边 古建筑 城市 武汉长江大桥'],
  [street,'雨后樱花大道','武汉 车 汽车 出租车 蓝色 街景 夜景 行人 雨天 樱花'],
  [bridge,'江城暮色','武汉 武汉长江大桥 夜景 城市 桥 江边'],
  [sunset,'无人机与黄鹤楼','武汉 航拍 夕阳 黄昏 飞机 建筑 晚霞'],
  [capital,'北京国贸','北京 城市 夜景 高楼 建筑 CBD 写字楼'],
  [cat,'橘猫特写','小猫 动物 宠物 猫咪 毛发'],
  [places[0].photo,'黄鹤楼飞檐','武汉 古建筑 夜景 航拍'],
  [places[2].photo,'武汉站','武汉 动车 高铁 火车站 铁路 轨道 夜景 航拍'],
  [places[1].photo,'琴台馆','武汉 武汉美术馆 博物馆 艺术 月湖 建筑 夜景 航拍']
]
const query=ref('武汉')
const results=computed(()=>{
  const terms=query.value.trim().toLowerCase().split(/\s+/)
  return gallery.filter(([,title,tags])=>terms.every(term=>(title+' '+tags).toLowerCase().includes(term)))
})
const split=ref(47)
const zoom=ref(1)
const subject=ref(cat)
</script>
<template>
<div v-if="app==='yqdet'" class="detection">
  <div class="bar">类别筛选 <span>预标注示意 · {{visible.length}} 个目标</span></div>
  <div class="frame">
    <img :src="street" alt="雨后街道上的两辆汽车和两位行人">
    <button v-for="b in visible" :key="b[0]" class="bbox" :class="{person:b[4]==='行人'}" :style="{left:b[0]/8.28+'%',top:b[1]/4.62+'%',width:b[2]/8.28+'%',height:b[3]/4.62+'%'}" :aria-label="b[5]" :aria-pressed="picked===b" @click="picked=picked===b?null:b"><span>{{b[4]}}</span></button>
  </div>
  <div class="pad">
    <div class="row"><button v-for="name in ['车辆','行人']" :key="name" :aria-pressed="categories.includes(name)" @click="filterBy(name)"><PhCheck v-if="categories.includes(name)"/>{{name}}</button><button class="clear" @click="categories=visible.length?[]:['车辆','行人'];picked=null">{{visible.length?'清空':'全选'}}</button></div>
    <p aria-live="polite">{{!visible.length?'没有选中目标，跳过大模型分析。':picked?picked[5]:'点击画面中的目标框，查看示例描述。'}}</p>
  </div>
</div>
<div v-else-if="app==='uav'" class="match">
  <div class="bar">武汉地标 · 跨视角配对<span>场景插画　{{round+1}} / 3</span></div>
  <button class="target" aria-label="放大航拍示意图" @click="$emit('preview-image',target.photo,target.name+' · 斜视示意图')">
    <img :src="target.photo" class="oblique entry" :key="round" :alt="target.name+'航拍插画'"><PhArrowsOutSimple/>
  </button>
  <div class="pad">
    <div class="candidates">
      <button v-for="(id,i) in target.order" :key="id" :aria-label="'候选 '+['A','B','C'][i]" :aria-pressed="answer===id" :class="{wrong:answer===id&&!solved}" @click="answer=id">
        <img :src="places[id].plan" alt=""><span>{{['A','B','C'][i]}}</span>
      </button>
    </div>
    <div class="result" aria-live="polite"><p>{{feedback}}</p><button v-if="solved" class="primary" @click="next">{{round===2?'再来一次':'下一栋'}}</button></div>
    <RouterLink v-if="solved" class="link" :to="{path:'/',query:{section:'publications',paper:3,place:target.id}}">查看{{target.short}}的结构对应 ↗</RouterLink>
  </div>
</div>
<div v-else-if="app==='cpp'" class="gallery">
  <div class="bar">相册检索<span>本地标签匹配 · {{results.length}} / {{gallery.length}}</span></div>
  <div class="pad">
    <div class="search"><PhMagnifyingGlass/><input v-model="query" type="search" aria-label="检索示例相册" placeholder="搜索地点或画面，用空格组合" maxlength="60"></div>
    <div class="row"><button v-for="term in ['武汉','夜景','航拍','猫','全部']" :key="term" :aria-pressed="term===(query||'全部')" @click="query=term==='全部'?'':term">{{term}}</button></div>
    <div class="photos" v-if="results.length">
      <button v-for="[image,label] in results" :key="image" @click="$emit('preview-image',image,label+' · 场景插画')"><img :src="image" :alt="label"><span>{{label}}</span><PhArrowsOutSimple/></button>
    </div>
    <p v-else>没有匹配图像。可以试试「武汉 夜景」。</p>
  </div>
</div>
<div v-else class="resolution">
  <div class="bar">细节对比 <span>模拟模糊与原图</span></div>
  <div class="frame" :style="{'--split':split+'%','--zoom':zoom}">
    <img :src="subject" alt="清晰度对比样例"><div class="low"><img :src="subject" alt=""></div>
    <div class="grip"><PhArrowsLeftRight/></div>
    <input v-model.number="split" type="range" min="0" max="100" aria-label="清晰度对比分界线">
    <b>模糊</b><b>原图</b>
  </div>
  <div class="pad">
    <div class="row"><button v-for="[url,label] in [[cat,'毛发'],[tower,'屋檐']]" :key="label" :aria-pressed="subject===url" @click="subject=url">{{label}}</button>
      <button class="clear" @click="zoom=zoom===1?2:1">{{zoom===1?'放大 2×':'还原 1×'}}</button></div>
    <p>左右拖动查看细节。项目界面见「查看原图」。</p>
  </div>
</div>
</template>
<style scoped>
.frame { position:relative; overflow:hidden; aspect-ratio:828/462; }
.frame img { width:100%; height:100%; object-fit:cover; }
.frame button.bbox { position:absolute; min-height:0; padding:0; border:2px solid currentColor; background:#0ae2fc13; color:#70f7ff; border-radius:2px; box-shadow:0 0 10px #03c4ff45; }
.frame button.person { color:#ffcb64; background:#ffb72412; }
.frame button.bbox span { position:absolute; left:-2px; bottom:100%; padding:1px 5px; font-size:10px; white-space:nowrap; color:#0b1121; background:#70f7ff; }
.frame button.person span { background:#ffcb64; }
.frame button.bbox:after { content:''; position:absolute; inset:-7px; }
.frame button.bbox:is([aria-pressed=true],:hover) { background:#fff4; box-shadow:0 0 18px currentColor; }
.pad p { margin:10px 0 0; }
.target { padding:0; border:none; width:100%; position:relative; display:block; cursor:zoom-in; }
.target svg { position:absolute; right:14px; top:14px; filter:drop-shadow(0 1px 2px black); color:white; }
.oblique { width:100%; aspect-ratio:828/462; object-fit:cover; }
.candidates button.wrong[aria-pressed=true] { border-color:#ff8866; }
.candidates button[aria-pressed=true] span { background:var(--lit); color:#111326; }
.match .pad { padding:clamp(12px,3cqw,20px); }
.candidates,.photos { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
.candidates button,.photos button { display:block; position:relative; padding:0; overflow:hidden; border:2px solid transparent; }
.candidates button[aria-pressed=true] { border-color:var(--lit); }
.candidates img,.photos img { width:100%; aspect-ratio:1.35; object-fit:cover; }
.candidates span { position:absolute; bottom:0; left:0; padding:0 7px; font-size:12px; background:#060919ca; color:white; }
.result { display:flex; justify-content:space-between; align-items:center; gap:6px; margin-top:12px; }
.result p { margin:0; }
.link { display:inline-flex; align-items:center; min-height:41px; font-size:13px; color:var(--lit); }
.result button { flex:none; }
.search { display:flex; align-items:center; gap:8px; margin-bottom:12px; }
.search input { flex:1; min-width:0; }
.gallery .row { gap:5px; }
.gallery .row button { padding:6px 9px; font-size:12px; }
.photos { margin-top:16px; }
.photos button { color:#fff; text-align:left; }
.photos button:only-child { grid-column:span 3; }
.photos button:only-child img { aspect-ratio:2; }
.photos img { transition:transform .4s; }
.photos button:hover img { transform:scale(1.12); }
.photos span { position:absolute; padding:22px 6px 6px; inset:auto 0 0; white-space:normal; line-height:1.4; background:linear-gradient(transparent,#040817e8); font-size:12px; }
.photos svg { position:absolute; right:5px; top:5px; filter:drop-shadow(0 0 2px black); }
.resolution .frame img { transform:scale(var(--zoom)); transition:transform .4s; }
.resolution .low { position:absolute; inset:0; clip-path:inset(0 calc(100% - var(--split)) 0 0); }
.low img { filter:blur(4px); }
.resolution .frame input { position:absolute; margin:0; inset:0; width:100%; height:100%; opacity:0; cursor:ew-resize; touch-action:pan-y; }
.frame:focus-within .grip svg { outline:3px solid #ffd685; }
.grip { position:absolute; top:0; bottom:0; left:var(--split); width:2px; background:white; }
.grip svg { position:absolute; top:50%; transform:translate(-50%,-50%); border-radius:50%; color:#070918; background:white; width:36px; height:36px; padding:7px; }
.frame b { position:absolute; top:12px; left:12px; background:#060819a6; font-size:11px; padding:3px 9px; border-radius:4px; pointer-events:none; }
.frame b+b { right:12px; left:auto; }
.resolution img:last-child { object-position:50% 50%; }
</style>
