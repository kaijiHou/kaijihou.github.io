<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { PhDownloadSimple, PhArrowUpRight, PhArrowLeft, PhTerminalWindow, PhPawPrint, PhPlugsConnected, PhQrCode, PhArrowsOutSimple } from '@phosphor-icons/vue'
import { site } from '../content/site'
import agent from '../assets/scenes/agent.webp'
import pocket from '../assets/scenes/pocket.webp'
import server from '../assets/scenes/server.webp'
import transfer from '../assets/scenes/transfer.webp'
import air from '../assets/scenes/air.webp'
import detect from '../assets/scenes/detect.webp'
import gallery from '../assets/scenes/gallery.webp'
import fur from '../assets/scenes/fur.webp'
import cube from '../assets/scenes/cube.webp'
import RepoActivity from '../components/RepoActivity.vue'
import SoftwareDemo from '../components/demos/SoftwareDemo.vue'
import VisionDemo from '../components/demos/VisionDemo.vue'
import HandDemo from '../components/demos/HandDemo.vue'
import '../components/demos/demo.css'
import { software } from '../content/software'

defineEmits(['preview-image','jump'])
const route = useRoute()
const icons = [PhTerminalWindow, PhPawPrint, PhPlugsConnected, PhQrCode]
const key = item => item.path.split('/').at(-1)
const current = computed(() => software.find(item => key(item) === route.query.app) || software[0])
const art = { sky:agent, coral:pocket, mint:server, amber:transfer }
const previews = {
  hscode: [['任务工作台'], ['文件阅读','/hscode/file-viewer.png']],
  'desktop-assistant': [['桌面伙伴'],['文件口袋','/desktop-assistant/pocket.png'],['持续提醒','/desktop-assistant/reminders.png'],['气泡外观','/desktop-assistant/bubbles.png']],
  easyssh: [['文件与终端'],['GPU 与任务日志','/easyssh/monitoring.svg']],
  qrdrop: [['电脑端文件'],['文字互传','/qrdrop/desktop-text.webp'],['手机端','/qrdrop/mobile.webp']]
}
const catalog = [
  ['yqdet','YQDet', ['YOLOv11 粗筛','Qwen3-VL 分析','交互筛选','历史回溯'],detect],
  ['uav','无人机定位', ['跨视角检索','昇腾部署','论文成果'],air],
  ['cpp','图像检索',['并发接入','多层缓存','语义检索','图像压缩','内存管理'],gallery],
  ['qt','Qt 斗地主',['对局规则','发牌动画','机器人决策','出牌交互'],null],
  ['srgan','图像超分',['重建质量','推理服务','论文与结项'],fur]
].map(([slug,title,steps,cover],i)=>({slug,title,steps,cover,...site.projects[i]}))
const project=computed(()=> catalog.find(p=>p.slug===route.query.work))
const tabs=computed(()=>previews[key(current.value)] || [['界面预览']])
const selected=ref(0)
const workspace=ref(),offset=ref([0,0])
let drag
function openDesk(){
 offset.value=[0,0]
 workspace.value.style.width=''
 workspace.value.style.height=''
 workspace.value.showModal()
}
function press(e){
 if(e.target.closest('button')||e.pointerType==='touch')return
 drag=[e.clientX-offset.value[0],e.clientY-offset.value[1]]
 e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e){
 if(!drag)return
 const x=Math.max(0,(innerWidth-workspace.value.offsetWidth)/2),y=Math.max(0,(innerHeight-workspace.value.offsetHeight)/2)
 offset.value=[Math.min(x,Math.max(-x,e.clientX-drag[0])),Math.min(y,Math.max(-y,e.clientY-drag[1]))]
}
const github=computed(()=>project.value?project.value.links.github?.split('/').at(-1):({'desktop-assistant':'pet-desktop',easyssh:'kjsy'})[key(current.value)])
const showingExamples=ref(false)
const demos={hscode:'任务拆解','desktop-assistant':'文件口袋',easyssh:'训练回放',qrdrop:'文字互传'}
const titles={yqdet:'目标检测',uav:'跨视角定位',cpp:'图像检索',qt:'出牌规则',srgan:'图像超分'}
const glows={yqdet:'#7ee8f4',uav:'#ffd48c',cpp:'#b1bdff',qt:'#ffdb8b',srgan:'#ffa989'}
const photo=computed(()=>tabs.value[selected.value]?.[1]||current.value.image)
watch([current,project],()=>{selected.value=0;showingExamples.value=false})
onMounted(() => {
  document.title = '我的项目 — 软件与工程 | Kaiji Hou'
  window.scrollTo({ top: 0, behavior: 'instant' })
})
onUnmounted(() => { document.title = '侯开纪 — 个人主页 | Kaiji Hou' })
</script>

<template>
  <main id="my-projects-main" class="studio-lab" tabindex="-1">
    <div class="page-width">
      <header>
        <div class="banner" :class="project?.slug" :key="project?.slug||current.path" :style="{'--pic':'url('+(project ? project.cover : art[current.tone] || cube)+')'}" aria-hidden="true">
          <div v-if="project?.slug==='qt'" class="hand">
            <span v-for="(card,i) in ['10♠','J♥','Q♣','K♦','A♠']" :key="card" :style="{'--i':i-2}">{{card}}</span>
          </div>
        </div>
        <RouterLink to="/"><PhArrowLeft/>返回主页</RouterLink>
        <h1>我的项目</h1>
        <button class="versions" @click="$emit('jump','releases')"><PhDownloadSimple weight="bold"/>下载与更新 <PhArrowUpRight/></button>
        <div class="switch">
          <RouterLink :to="{query:{app:key(current)}}" :class="{active:!project}" replace>软件工具 <small>0{{software.length}}</small></RouterLink>
          <RouterLink :to="{query:{work:catalog[0].slug,app:key(current)}}" :class="{active:project}" replace>工程项目 <small>0{{catalog.length}}</small></RouterLink>
        </div>
      </header>
      <template v-if="!project">
      <nav aria-label="选择软件">
        <RouterLink v-for="(app,i) in software" :key="app.path" :to="{query:{app:key(app)}}" replace :class="{chosen:app===current}">
          <component :is="icons[i] || PhTerminalWindow" :size="25" weight="duotone" />
          <span>{{ app.name }}</span>
        </RouterLink>
      </nav>
      <article :key="current.path" class="entry" :data-tone="current.tone">
        <div>
          <span>{{ current.category }}</span>
          <h2>{{ current.name }}</h2>
          <p>{{ current.summary }}</p>
          <ul><li v-for="feature in current.features" :key="feature">{{feature}}</li></ul>
          <RepoActivity :repo="github"/>
          <button class="focus-demo" @click="openDesk"><PhArrowsOutSimple/> 放大体验</button>
          <RouterLink class="launch" :to="current.path">进入项目 <PhArrowUpRight/></RouterLink>
        </div>
        <div class="lab-frame">
          <div class="lab-top">
            <b>{{showingExamples?'界面预览':(demos[key(current)]+' · 互动示例')}}</b>
            <button @click="showingExamples=!showingExamples"><PhArrowsOutSimple/>{{showingExamples?'返回互动':'查看界面'}}</button>
          </div>
          <div v-if="showingExamples" class="examples entry">
            <button class="shot" @click="$emit('preview-image', photo, current.name+' · '+tabs[selected][0])" :aria-label="'放大'+current.name+'预览'">
              <img class="entry" :key="photo" :src="photo" :alt="current.name+tabs[selected][0]">
              <span><PhArrowsOutSimple/> 放大界面</span>
            </button>
            <div class="steps" role="group" aria-label="切换界面预览">
              <button v-for="([label],i) in tabs" :key="label" :aria-pressed="selected===i" @click="selected=i">{{label}}</button>
            </div>
          </div>
          <div v-else class="lab-demo entry"><SoftwareDemo :app="key(current)"/></div>
        </div>
      </article>
      <section class="tour" aria-label="软件界面速览">
        <button v-for="app in software" :key="app.path" @click="$emit('preview-image',app.image,app.name)">
          <img loading="lazy" :src="app.image" :alt="app.name+' 界面'">
          <span>{{app.name}} <PhArrowsOutSimple/></span>
        </button>
      </section>
      </template>
      <template v-else>
        <nav class="projects" aria-label="选择工程项目">
          <RouterLink v-for="item in catalog" :key="item.slug" :to="{query:{...route.query,work:item.slug}}" replace :aria-current="item===project?'page':null" :class="{chosen:item===project}">{{item.title}}</RouterLink>
        </nav>
        <article :key="project.slug" class="entry engineering">
          <div>
            <span>{{ project.period }}　·　{{ project.role }}</span>
            <h2>{{ project.name.split('（')[0] }}<small v-if="project.name.includes('（')">{{project.name.split('（')[1].replace('）','')}}</small></h2>
            <p>{{ project.summary }}</p>
            <div class="steps" role="group" aria-label="技术细节">
              <button v-for="(label,i) in project.steps" :key="label" :aria-pressed="selected===i" @click="selected=i">{{label}}</button>
            </div>
            <p class="note entry" :key="selected" aria-live="polite">{{project.bullets[selected]}}</p>
            <ul><li v-for="tech in project.stack" :key="tech">{{tech}}</li></ul>
            <RepoActivity :repo="github"/>
            <button class="focus-demo" @click="openDesk"><PhArrowsOutSimple/> 放大体验</button>
            <a v-for="(url,label) in project.links" v-show="label!=='github'" :key="label" :href="url" target="_blank" rel="noopener" class="launch">{{label==='github'?'GitHub':'项目资料'}} <PhArrowUpRight/></a>
            <RouterLink v-if="project.slug==='uav'" class="launch" to="/?section=publications&paper=3">相关论文 <PhArrowUpRight/></RouterLink>
          </div>
          <div class="lab-frame" :style="{'--glow':glows[project.slug]}">
            <div class="lab-top">
              <b>{{titles[project.slug]}} · 互动示例</b>
              <button @click="$emit('preview-image',project.image,project.name)" :aria-label="'查看'+project.title+'原图'"><PhArrowsOutSimple/> 查看原图</button>
            </div>
            <div class="lab-demo">
              <HandDemo v-if="project.slug==='qt'"/>
              <VisionDemo v-else :app="project.slug" @preview-image="(src,title)=>$emit('preview-image',src,title)"/>
            </div>
          </div>
        </article>
      </template>
    </div>
    <dialog ref="workspace" class="floating-demo" aria-label="独立体验窗口" :style="{translate:offset[0]+'px '+offset[1]+'px'}" @click.self="workspace.close()">
      <div class="handle" @pointerdown="press" @pointermove="move" @pointerup="drag=null" @lostpointercapture="drag=null">
       <span>{{project?.title||current.name}}　·　互动示例</span>
       <button @click="workspace.close()" aria-label="关闭体验窗口">关闭 ×</button>
      </div>
      <div class="lab-frame" :style="{'--glow':glows[project?.slug]||'#abdcff'}">
        <div class="lab-demo">
          <SoftwareDemo v-if="!project" :key="current.path" :app="key(current)"/>
          <HandDemo v-else-if="project.slug==='qt'"/>
          <VisionDemo v-else :key="project.slug" :app="project.slug" @preview-image="(src,title)=>$emit('preview-image',src,title)"/>
        </div>
      </div>
    </dialog>
  </main>
</template>
<style scoped>
.focus-demo{display:inline-flex;align-items:center;gap:8px;background:none;border:1px solid var(--border);border-radius:24px;padding:10px 16px;margin:7px 10px 7px 0;font-size:14px}
.focus-demo:hover{color:var(--accent);border-color:var(--accent)}
.floating-demo{width:min(720px,93vw);min-width:min(320px,93vw);min-height:250px;max-height:88dvh;max-width:94vw;padding:0 12px 12px;border:1px solid #ffffff40;background:#0b1023;border-radius:21px;color:white;resize:both;box-shadow:0 24px 100px #02061677}
.floating-demo::backdrop{background:#030510ad;backdrop-filter:blur(13px)}
.handle{position:sticky;top:0;background:#0b1023;display:flex;align-items:center;justify-content:space-between;z-index:5;padding:4px 9px;font-size:14px;cursor:move;user-select:none}
.handle button{border:0;background:transparent;min-height:44px}
.floating-demo .lab-frame{max-width:860px;margin:auto}
@media(pointer:coarse){.floating-demo{resize:none}}
@media(prefers-reduced-motion:no-preference){
 .studio-lab .entry .lab-frame{animation:floatin .72s cubic-bezier(.15,.69,.2,1)}
 @keyframes floatin{from{opacity:.4;transform:perspective(1000px) rotateY(-14deg) translateY(24px)}}
}
.studio-lab { overflow:clip; min-height:calc(100dvh - 72px); padding-bottom:50px; background:radial-gradient(ellipse 60% 40% at 62% 0%,var(--halo),transparent); }
header { position:relative; isolation:isolate; color:#fff; padding:clamp(19px,2.6vw,41px) 0; }
header:before { content:''; position:absolute; inset:0 -100vw; z-index:-2; background:#060614; }
.tour{display:grid;grid-auto-flow:column;grid-auto-columns:max(24%,238px);gap:1.33%;overflow:auto;scroll-snap-type:x mandatory;padding:0 0 18px}
.tour button{scroll-snap-align:start;background:var(--bg-card);color:var(--text);border-radius:14px;border:1px solid var(--border);overflow:hidden;text-align:left;padding:0}
.tour img{width:100%;aspect-ratio:1.7;object-fit:cover;object-position:top;transition:transform .35s}
.tour button:hover img{transform:scale(1.04)}
.tour button span{display:flex;justify-content:space-between;padding:12px 14px;font-size:14px}
.versions{display:flex;align-items:center;gap:9px;border:1px solid #ffdbad70;background:#261c26d1;color:#ffe5b5;padding:0 16px;border-radius:28px;font-size:15px;min-height:44px;margin-bottom:18px;font-weight:600}
.versions svg{font-size:18px}.versions:hover{background:#ffe5b5;color:#191521}
.banner { pointer-events:none;position:absolute; z-index:-1; inset:0 auto 0 66%; translate:-50% 0; aspect-ratio:828/462; background:var(--pic) center/cover no-repeat; mask-image:linear-gradient(90deg,transparent,#000 21% 84%,transparent); animation:light .6s ease-out; }
@keyframes light { from { opacity:.32; transform:translateX(18px) } }
.yqdet:after { content:''; position:absolute; left:25%; top:0; bottom:0; width:2px; background:linear-gradient(transparent,#a5f4ff 20% 80%,transparent); box-shadow:0 0 14px #39acff; }
.yqdet:after { animation:scan 4s ease-in-out infinite alternate; }
@keyframes scan { from { left:24% } to { left:76% } }
.switch { display:inline-flex; gap:4px; padding:4px; border-radius:32px; border:1px solid #ffffff30; background:#0a0b1ccc; }
.switch a { font-size:14px; border-radius:25px; padding:8px 18px; color:#d1d4e5; }
.switch a.active { background:#fff1d8; color:#16111d; }
.switch small { opacity:.75; }
nav.projects { grid-template-columns:repeat(5,1fr); }
article.engineering { grid-template-columns:minmax(0,.93fr) minmax(0,1.07fr); align-items:start; }
.engineering h2 { font-size:clamp(24px,2.5vw,43px); line-height:1.36; }
.engineering h2 small { display:block; margin-top:8px; color:var(--text-secondary); font-size:.55em; letter-spacing:.02em; font-weight:500; }
.engineering a { margin:4px 8px 0 0; padding:9px 16px; }
.note { border-left:2px solid var(--accent); padding-left:16px; color:var(--text); }
.steps { display:flex; flex-wrap:wrap; gap:8px; margin:22px 0; }
.steps button { border:1px solid var(--border); border-radius:10px; background:transparent; padding:8px 13px; font-size:13px; }
.steps button:is([aria-pressed=true],:hover) { color:var(--accent); border-color:var(--accent); background:var(--accent-soft); }
.hand { display:flex; position:absolute; inset:0; align-items:center; justify-content:center; background:radial-gradient(ellipse closest-side,#26206e,transparent); }
.hand span { font:bold clamp(20px,2vw,34px) Georgia; background:#f5ecda; border:2px solid #fff; padding:9px; box-shadow:-8px 6px 26px #02031066; color:#1d1b29; height:57%; aspect-ratio:.7; border-radius:10px; margin-inline:-3%; transform-origin:50% 140%; transform:rotate(calc(var(--i)*13deg)); animation:deal .55s ease-out; }
.hand span:nth-child(even){color:#bc3434}
@keyframes deal { from{transform:translateY(30%) rotate(0)} }
header a,article a,button span, nav a { display:inline-flex; gap:10px; align-items:center; }
header a { font-size:13px; color:#e1daff; }
h1 { font-size:clamp(35px,4.2vw,66px); line-height:1.25; margin:12px 0 13px; }
header p { font-size:12px; letter-spacing:.23em; color:#ecc496; }
nav { position:relative;z-index:3;display:grid; grid-template-columns:repeat(4,1fr); border-bottom:1px solid var(--border); }
nav a { justify-content:center; padding:17px 6px; font-weight:600; font-size:clamp(15px,1.3vw,21px); color:var(--muted); border-bottom:3px solid transparent; }
nav a:hover { color:var(--accent);background:color-mix(in srgb,currentColor 6%,transparent) }
nav .chosen { color:var(--accent); border-color:currentColor; }
article { --glow:#b4b3ff; display:grid; grid-template-columns:minmax(0,.92fr) minmax(0,1.22fr); gap:6%; align-items:center; padding:clamp(26px,3vw,52px) 0; }
article[data-tone=coral] { --glow:#f0947e; }
article[data-tone=mint] { --glow:#52c8b8; }
article[data-tone=amber] { --glow:#dbad49; }
article div>span { color:var(--accent); font-size:14px; }
h2 { font-size:clamp(32px,3.7vw,60px); line-height:1.2; margin:12px 0 18px; }
ul { list-style:none; padding:0; margin:22px 0; display:flex; flex-wrap:wrap; gap:7px 17px; }
li { font-size:13px; color:var(--muted); }
li:before { content:'✦'; margin-right:7px; color:var(--accent); }
.launch { border-radius:32px; color:var(--bg); background:var(--text); padding:10px 24px; gap:20px; font-weight:600; }
.launch svg { font-size:20px; }
.shot { width:100%; isolation:isolate; position:relative; border:none; background:none; padding:0; }
.shot img { width:100%; max-height:450px; object-fit:contain; border-radius:12px; border:4px solid #373645; background:#191a24;  transition:transform .55s; box-shadow:0 24px 46px #03031b33; }
.shot:hover img { transform:none; }
.shot span { position:absolute; bottom:12px; right:10px; background:#151621dd; color:white; padding:7px 14px; border-radius:25px; font-size:12px; }
@media(max-width:760px) {
  .banner { inset:0 -13% 24px 13%; translate:0; aspect-ratio:auto; background-position:75% center; mask-image:linear-gradient(90deg,transparent 4%,#000 50% 90%,transparent); }
  .switch a { font-size:13px; padding:8px 12px; }
  .hand { padding-left:27%; }
  .hand span { margin-inline:-7%; height:49%; font-size:15px; padding:5px; }
  nav.projects { grid-template-columns:repeat(5,auto); }
  nav.projects a { font-size:clamp(10px,2.8vw,13px); padding-inline:1px; }
  article.engineering { grid-template-columns:1fr; }
  .shot img { max-height:260px; }
  .shot { width:100%; }
  h1 { text-shadow:0 2px 15px #020314; }
  nav a { flex-direction:column; font-size:12px; text-align:center; gap:5px; padding:15px 0; }
  article { grid-template-columns:1fr; gap:30px; }
  .lab-frame { grid-row:1; }
  .shot img { transform:none; }
  article p { font-size:14px; }
}
</style>
