<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { PhFolderOpen, PhFileText, PhCheck, PhTerminalWindow, PhDeviceMobile, PhDesktop, PhPaperPlaneTilt, PhArrowRight, PhPause, PhPlay, PhArrowCounterClockwise, PhCode, PhTrash } from '@phosphor-icons/vue'
import desk from '../../assets/scenes/pocket.webp'
const props = defineProps({ app:String })
const task = ref(0)
const agentStep = ref(0)
const tasks = [
  ['把页面标题改成「江城薄暮」', ['打开 index.html','修改页面标题','核对修改'], ['<title>个人主页</title>', '<title>江城薄暮</title>', 'index.html　+1　−1\n✓ 页面标题已更新']],
  ['查找引用封面图的文件', ['读取项目目录','查找 cover.webp','整理引用位置'], ['index.html\nstyle.css\nimages/cover.webp','style.css　:　12\nurl("./images/cover.webp")','✓ 找到一处引用\nstyle.css　·　第 12 行']]
]
const files = ['设计稿.png','会议记录.md','演讲稿.pdf']
const pocket = ref([])
const dragging=ref(null)
function toggle(name) {
  if (!files.includes(name)) return
  pocket.value = pocket.value.includes(name) ? pocket.value.filter(v=>v!==name) : [...pocket.value,name]
}
function drop() {
  if(dragging.value && !pocket.value.includes(dragging.value))toggle(dragging.value)
  dragging.value=null
}
const tick=ref(8)
const playing=ref(false)
const gpu=ref(0)
const series=[[6,12,31,61,76,70,81,87,79,93,92,77,72,90,82,84,93,85,91,95,82,92,69,64,26,4],[4,6,4,5,5,8,4,5,7,4,6,3,5,6,5,8,3,6,4,2,6,4,5,4,3,2]]
const readings=computed(()=>series[gpu.value].slice(0,tick.value+1))
const path=computed(()=>readings.value.map((y,i)=>(i?'L':'M')+(i*20)+' '+(100-y)).join(' '))
let timer
function pause(){clearInterval(timer);playing.value=false}
function replay(){
  if(playing.value){pause();return}
  if(tick.value===25)tick.value=0
  playing.value=true
  timer=setInterval(()=>{ if(++tick.value===25)pause() },620)
}
onUnmounted(pause)
const reverse=ref(false)
const message=ref('武汉的晚霞，今天格外好看。')
const inbox=ref('')
const sent=ref(0)
function send(){
  if (!message.value.trim())return
  inbox.value=message.value.trim()
  sent.value++
  message.value=''
}
function flip(){reverse.value=!reverse.value;message.value=inbox.value||message.value;inbox.value=''}
</script>
<template>
<div v-if="app==='hscode'" class="agent">
  <div class="bar"><PhCode/> HSCode <span>示例工作区</span></div>
  <div class="pad">
    <div class="row">
      <button v-for="(taskName,i) in ['修改网页','查找文件']" :key="i" :aria-pressed="task===i" @click="task=i;agentStep=0">{{taskName}}</button>
    </div>
    <h3>{{tasks[task][0]}}</h3>
    <div class="pipeline">
      <button v-for="(stage,i) in ['文件','工具','结果']" :key="i" :aria-pressed="agentStep===i" @click="agentStep=i"><PhCheck v-if="agentStep>i"/><span v-else>0{{i+1}}</span>{{stage}}</button>
    </div>
    <div class="code" aria-live="polite"><small>{{tasks[task][1][agentStep]}}</small><pre :key="task+'-'+agentStep" class="entry">{{tasks[task][2][agentStep]}}</pre></div>
    <button class="primary" @click="agentStep=(agentStep+1)%3">{{agentStep===2?'重新查看':tasks[task][1][agentStep+1]}} <PhArrowRight/></button>
  </div>
</div>
<div v-else-if="app==='desktop-assistant'" class="pocket">
  <div class="bar"><PhFolderOpen/> 文件口袋 <span>示例文件 · {{pocket.length}} / 3</span></div>
  <div class="desk" :style="{backgroundImage:'url('+desk+')'}" @dragover.prevent @drop.prevent="drop">
    <button v-for="name in files" :key="name" :aria-pressed="pocket.includes(name)" :draggable="!pocket.includes(name)" @dragstart="dragging=name;$event.dataTransfer.setData('text/plain',name)" @dragend="dragging=null" @click="toggle(name)">
      <component :is="pocket.includes(name)?PhCheck:PhFileText"/>{{name}}
    </button>
  </div>
  <div class="pad" aria-live="polite">
    <p v-if="!pocket.length">点选左侧文件，或把它拖到小猫身边。</p>
    <div v-else class="row"><button v-for="file in pocket" :key="file" :aria-label="'移出口袋 '+file" @click="toggle(file)">{{file}} <PhTrash/></button></div>
    <small>只暂存路径，移出口袋不会删除原文件。</small>
  </div>
</div>
<div v-else-if="app==='easyssh'" class="server">
  <div class="bar"><PhTerminalWindow/> EasySSH <span>模拟监看 · {{playing?'回放中':tick===25?'已完成':'暂停'}}</span></div>
  <div class="pad">
    <div class="row"><button v-for="i in [0,1]" :key="i" @click="gpu=i" :aria-pressed="gpu===i">GPU {{i}}</button><span class="reading">{{readings.at(-1)}}% <small>利用率</small></span></div>
    <svg viewBox="0 0 500 108" class="plot" role="img" :aria-label="'GPU '+gpu+' 利用率 '+readings.at(-1)+'%'">
      <defs><linearGradient id="curve" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".44"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
      <path v-for="y in [0,25,50,75,100]" :key="y" :d="'M0 '+y+'H500'" stroke="#c4ffff22" stroke-dasharray="4 4"/>
      <path :d="path+' L'+(20*tick)+' 105H0Z'" fill="url(#curve)"/>
      <path :d="path" fill="none" stroke="currentColor" stroke-width="3"/>
      <circle :cx="tick*20" :cy="100-readings.at(-1)" r="5" fill="currentColor"/>
    </svg>
    <pre>{{ gpu===1?'GPU 1 · 暂无训练进程':tick===25?'✓ 模型已保存　exit 0':tick===0?'初始化训练环境…':'GPU 0 · train.py　epoch '+tick+' / 24' }}</pre>
    <div class="row">
      <button class="primary" @click="replay"><component :is="playing?PhPause:PhPlay"/>{{playing?'暂停':tick===25?'重新播放':'播放日志'}}</button>
      <button aria-label="回到开头" @click="pause();tick=0"><PhArrowCounterClockwise/></button>
      <input type="range" aria-label="回放进度" min="0" max="25" v-model.number="tick" @input="pause()">
    </div>
  </div>
</div>
<div v-else class="relay">
  <div class="bar"><PhPaperPlaneTilt/> QRDrop <span>本页模拟 · 不联网传输</span></div>
  <div class="pad">
    <div class="devices">
      <component :is="reverse?PhDeviceMobile:PhDesktop"/>
      <div class="wire"><i v-if="sent" :key="sent"></i></div>
      <component :is="reverse?PhDesktop:PhDeviceMobile"/>
    </div>
    <div class="row"><b>{{reverse?'手机 → 电脑':'电脑 → 手机'}}</b><button @click="flip">切换方向</button></div>
    <form @submit.prevent="send" class="row">
      <input v-model="message" maxlength="80" aria-label="示例文字" placeholder="写一句话试试" autocomplete="off">
      <button class="primary" :disabled="!message.trim()"><PhPaperPlaneTilt/> 发送</button>
    </form>
    <div class="received" aria-live="polite"><small>{{reverse?'电脑':'手机'}}收件箱</small><p class="entry" :key="sent">{{inbox||'等待文字…'}}</p></div>
  </div>
</div>
</template>
<style scoped>
h3 { margin:20px 0; font-size:clamp(16px,1.4vw,22px); }
.pipeline { display:flex; gap:12px; }
.pipeline button { flex:1; justify-content:center; border-radius:5px; border:0; border-bottom:2px solid #fff2; }
.pipeline button span { opacity:.65; font-size:11px; }
.pipeline button[aria-pressed=true] { border-bottom-color:currentColor; }
.code,.received { background:#06081999; border-radius:10px; padding:15px; margin:16px 0; }
.code pre { min-height:3.3em; margin:8px 0 0; }
pre { color:var(--lit); font:14px/1.65 var(--font-mono); white-space:pre-wrap; overflow-wrap:anywhere; }
.desk { background-size:cover; background-position:center; padding:18px; display:grid; gap:9px; justify-content:start; align-content:center; min-height:clamp(190px,18vw,296px); }
.desk button { background:#1e1019d9; cursor:grab; }
.desk button[aria-pressed=true] { background:#452d2fde; }
.plot { width:100%; margin:25px auto 0; overflow:visible; color:var(--lit); }
.reading { margin-left:auto; font-size:22px; font-variant-numeric:tabular-nums; }
.server input { flex:1; min-width:40px; accent-color:var(--lit); }
.devices { display:flex; align-items:center; justify-content:center; gap:4%; margin-bottom:20px; color:var(--lit); }
.devices svg { width:17%; height:auto; filter:drop-shadow(0 0 16px #ffbc5785); }
.wire { width:40%; height:2px; position:relative; background:linear-gradient(90deg,#ad8851,#fff0b4,#ad8851); }
.wire i { height:11px; width:11px; display:block; background:#ffe09b; box-shadow:0 0 14px orange; border-radius:50%; position:absolute; top:-4px; animation:deliver .65s both; }
@keyframes deliver { from {left:0} to{left:100%;opacity:0} }
.relay b { margin-right:auto; }
.relay form { flex-wrap:nowrap; margin-top:18px; }
.relay input { flex:1; width:0; }
.received { margin-bottom:0; overflow-wrap:anywhere; }
.received p { margin-top:5px; }
</style>
