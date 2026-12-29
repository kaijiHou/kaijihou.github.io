<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { PhArrowUpRight, PhArrowLeft, PhTerminalWindow, PhPawPrint, PhPlugsConnected, PhQrCode, PhArrowsOutSimple } from '@phosphor-icons/vue'
import { software } from '../content/software'

defineEmits(['preview-image'])
const route = useRoute()
const icons = [PhTerminalWindow, PhPawPrint, PhPlugsConnected, PhQrCode]
const key = item => item.path.split('/').at(-1)
const current = computed(() => software.find(item => key(item) === route.query.app) || software[0])
onMounted(() => {
  document.title = '我的项目 — 软件与工具 | Kaiji Hou'
  window.scrollTo({ top: 0, behavior: 'instant' })
})
onUnmounted(() => { document.title = '侯开纪 — 个人主页 | Kaiji Hou' })
</script>

<template>
  <main id="my-projects-main" class="studio-lab" tabindex="-1">
    <div class="page-width">
      <header>
        <RouterLink to="/"><PhArrowLeft/>返回主页</RouterLink>
        <h1>我的项目</h1>
        <p>SOFTWARE　 /　 0{{ software.length }}</p>
      </header>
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
          <ul><li v-for="f in current.features" :key="f">{{f}}</li></ul>
          <RouterLink class="launch" :to="current.path">进入项目 <PhArrowUpRight/></RouterLink>
        </div>
        <button @click="$emit('preview-image', current.image, current.name)" :aria-label="'放大'+current.name+'预览'">
          <img :src="current.image" :alt="current.name+' 界面预览'">
          <span><PhArrowsOutSimple/> 放大界面</span>
        </button>
      </article>
    </div>
  </main>
</template>
<style scoped>
.studio-lab { overflow:clip; min-height:calc(100dvh - 72px); padding-bottom:50px; background:radial-gradient(ellipse 60% 40% at 62% 0%,var(--halo),transparent); }
header { position:relative; isolation:isolate; color:#fff; padding:clamp(30px,4vw,60px) 0; }
header:before { content:''; position:absolute; inset:0 -100vw; z-index:-2; background:#060614; }
header:after { content:''; position:absolute; z-index:-1; inset:0 -12% 0 10%; background:linear-gradient(90deg,#060614 3%,transparent 63%),url('../assets/scenes/cube.webp') 60% 48% /cover; mask-image:linear-gradient(90deg,transparent,#000 20% 83%,transparent); }
header a,article a,button span, nav a { display:inline-flex; gap:10px; align-items:center; }
header a { font-size:14px; color:#e1daff; }
h1 { font-size:clamp(42px,5vw,84px); line-height:1.25; margin:22px 0 10px; }
header p { font-size:12px; letter-spacing:.23em; color:#ecc496; }
nav { display:grid; grid-template-columns:repeat(4,1fr); border-bottom:1px solid var(--border); }
nav a { justify-content:center; padding:22px 6px; font-weight:600; font-size:clamp(15px,1.3vw,21px); color:var(--muted); border-bottom:3px solid transparent; }
nav a:hover, nav .chosen { color:var(--accent); border-color:currentColor; }
article { --glow:#819ffe; display:grid; grid-template-columns:minmax(0,.85fr) minmax(0,1.55fr); gap:6%; align-items:center; padding:clamp(32px,5vw,80px) 0; }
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
button { isolation:isolate; position:relative; border:none; background:none; padding:0; }
button:before { content:''; position:absolute; inset:-20% -16%; background:radial-gradient(ellipse,color-mix(in srgb,var(--glow) 54%,transparent),transparent 68%); z-index:-1; }
button img { width:100%; max-height:450px; object-fit:contain; border-radius:12px; border:4px solid #373645; background:#191a24; transform:perspective(1300px) rotateY(-9deg) rotateX(4deg); transition:transform .55s; box-shadow:0 24px 46px #03031b33; }
button:hover img { transform:none; }
button span { position:absolute; bottom:12px; right:10px; background:#151621dd; color:white; padding:7px 14px; border-radius:25px; font-size:12px; }
@media(max-width:760px) {
  header:after { inset:0 -25% 0 0; background-position:70% center; }
  nav a { flex-direction:column; font-size:12px; text-align:center; gap:5px; padding:15px 0; }
  article { grid-template-columns:1fr; gap:30px; }
  button { grid-row:1; }
  button img { transform:none; }
  article p { font-size:14px; }
}
</style>
