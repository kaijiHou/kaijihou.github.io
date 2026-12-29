<script setup>
import { ref, watch, onMounted, onUnmounted, computed } from 'vue'
import { marked } from 'marked'
import { PhListBullets, PhArrowLeft, PhArrowRight, PhBookOpen, PhX } from '@phosphor-icons/vue'
import { novels } from '../content/novels.js'

const book = ref(novels[0])
const index = ref(0)
const chapter = computed(() => book.value.chapters[index.value])
const directory = ref(null)
const font = ref(18)
const content = ref('')
const loading = ref(false)
const saved = ref(0)
const failed = ref(false)
let request
function restore() {
  saved.value=0
  try {
    const last=Number(localStorage.getItem('kaiplay.read.' + book.value.id))
    if (last>0 && book.value.chapters[last]) saved.value=last
    const px=Number(localStorage.getItem('kaiplay.font'))
    if (px>=15 && px<=25) font.value=px
  } catch {}
}
function select(i) {
  directory.value?.close()
  index.value=i
  window.scrollTo({top:0,behavior:'instant'})
}
function resize(change) {
  font.value+=change
  try { localStorage.setItem('kaiplay.font',font.value) } catch {}
}
async function read(){
  request?.abort()
  const current = request = new AbortController()
  loading.value=true
  failed.value=false
  document.title = book.value.title+' · '+chapter.value.title+' | Kaiji Hou'
  try {
    const response=await fetch(chapter.value.file,{signal:current.signal})
    if (!response.ok) throw Error()
    const md=await response.text()
    if(request!==current)return
    content.value=marked.parse(md)
    if(index.value) {
      saved.value=index.value
      try { localStorage.setItem('kaiplay.read.'+book.value.id,index.value) } catch {}
    }
  } catch {
    if(request===current)failed.value=true
  } finally { if(request===current)loading.value=false }
}
watch(chapter,read)
onMounted(()=>{restore();read();window.scrollTo({top:0,behavior:'instant'})})
onUnmounted(()=>{request?.abort();document.title='侯开纪 — 个人主页 | Kaiji Hou'})
</script>
<template>
<main id="novel-main" tabindex="-1" class="library">
  <section v-if="!index" class="shelf">
    <div class="page-width entry">
      <RouterLink to="/"><PhArrowLeft/>返回主页</RouterLink>
      <small>小说创作　 /　 FICTION</small>
      <h1>{{ book.title }}</h1>
      <span>{{ book.author }}　著　　·　　全 {{ book.chapters.length - 1 }} 章</span>
      <p>{{ book.description }}</p>
      <div class="reader-actions">
        <button class="start" @click="select(saved || 1)"><PhBookOpen/>{{ saved ? '续读 · '+book.chapters[saved].title.split('：')[0] : '开始阅读' }}</button>
        <button @click="directory.showModal()"><PhListBullets/>目录</button>
      </div>
    </div>
  </section>
  <div v-else class="reader-tools">
    <button @click="directory.showModal()"><PhListBullets/>目录</button>
    <button @click="select(0)">《{{book.title}}》</button>
    <div><button @click="resize(-1)" :disabled="font<=15" aria-label="减小字号">A−</button><button @click="resize(1)" :disabled="font>=25" aria-label="增大字号">A＋</button></div>
  </div>
  <section class="reading" :style="{'--size': font+'px'}">
    <p v-if="loading">正在翻页…</p>
    <button v-else-if="failed" @click="read">暂时无法读取，点击重试</button>
    <article v-else :key="chapter.id" class="entry" v-html="content"></article>
    <footer>
      <button @click="select(index-1)" :disabled="!index"><PhArrowLeft/>上一章</button>
      <span>{{ index || '封面' }} / {{book.chapters.length-1}}</span>
      <button v-if="index<book.chapters.length-1" @click="select(index+1)">下一章<PhArrowRight/></button>
      <button v-else @click="select(0)">回到封面</button>
    </footer>
  </section>
  <dialog ref="directory" aria-label="小说目录" @click.self="directory.close()">
    <div><header><h2>目录</h2><button aria-label="关闭目录" @click="directory.close()"><PhX/></button></header>
      <select v-if="novels.length>1" v-model="book" @change="index=0;restore()"><option v-for="nv in novels" :key="nv.id" :value="nv">{{nv.title}}</option></select>
      <button v-for="(item,i) in book.chapters" :key="item.id" @click="select(i)" :aria-current="i===index?'page':undefined">{{item.title}}<span v-if="i===saved && i">书签</span></button>
    </div>
  </dialog>
</main>
</template>

<style scoped>
.library { min-height:100dvh; }
.library button,.library a { display:inline-flex; align-items:center; gap:9px; padding:0; background:none; border:none; min-height:44px; }
.library svg { font-size:20px; }
.shelf { color:#fff8ef; background:linear-gradient(90deg,#090b12 4%,#0a0e18ee 30%,#090b1222 72%),url('../assets/scenes/desk.webp') right center/auto 100% no-repeat,#090b12; }
.shelf>div { min-height:calc(100svh - 72px); display:flex; flex-direction:column; justify-content:center; align-items:flex-start; padding:90px 0; position:relative; }
.shelf a { position:absolute; top:20px; font-size:14px; }
small { color:#ffd9a1; letter-spacing:.24em; }
h1 { font:700 clamp(66px,7vw,128px)/1.4 'Songti SC',SimSun,serif; letter-spacing:.12em; margin:18px 0; }
.shelf span { font-size:14px; }
.shelf p { color:#fff3df; margin:28px 0; width:min(46%,490px); font:17px/2.1 'Songti SC',SimSun,serif; }
.reader-actions { display:flex; gap:26px; }
.reader-actions .start { padding:0 24px; min-height:48px; font-weight:600; border-radius:30px; background:#ffdb9e; color:#2b1b12; }
.reader-tools,footer,dialog header { display:flex; justify-content:space-between; align-items:center; }
.reader-tools { position:sticky; top:72px; width:min(780px,100%); z-index:1; margin:auto; padding:6px 18px; border-bottom:1px solid var(--border); background:var(--bg); }
.reader-tools div button { width:44px; justify-content:center; }
.reading { padding:44px 0 70px; width:min(90%,700px); margin:auto; }
.reading article { font:var(--size)/2.15 'Songti SC','Noto Serif CJK SC',STSong,SimSun,serif; letter-spacing:.035em; overflow-wrap:anywhere; }
.reading :deep(p) { color:var(--text); margin:1.25em 0; }
.reading :deep(h1) { font-size:1.65em; line-height:1.5; text-align:center; }
.reading :deep(img) { max-height:420px; margin:0 auto 36px; border-radius:6px; box-shadow:0 16px 36px #0003; }
.reading :deep(hr) { width:48px; border:0; border-top:1px solid var(--accent); margin:38px auto; }
.reading :deep(blockquote) { margin:1em; }
footer { border-top:1px solid var(--border); padding-top:24px; margin-top:40px; }
dialog { width:min(380px,94vw); max-height:85dvh; background:var(--bg-card); color:var(--text); border:none; padding:0; border-radius:16px; }
dialog::backdrop { background:#070915aa; backdrop-filter:blur(8px); }
dialog>div { padding:26px; }
dialog div>button { width:100%; justify-content:space-between; border-top:1px solid var(--border); padding:10px 0; }
dialog header { margin-bottom:12px; }
dialog header button { width:44px; justify-content:center; }
dialog span,dialog button:hover,dialog button[aria-current],.reader-tools button:hover { color:var(--accent); }
@media(max-width:880px){
  .reader-tools { top:62px; font-size:14px; padding:3px 10px; }
  .shelf { background:linear-gradient(0deg,#080a11 2%,#080a11ee 45%,#080a110d 90%,#080a1188),url('../assets/scenes/desk.webp') 85% top/auto 62% no-repeat,#080a11; }
  .shelf>div { min-height:calc(100svh - 62px); justify-content:flex-end; padding:210px 0 56px; }
  .shelf p { width:100%; font-size:16px; margin:22px 0; }
  h1 { margin:12px 0; }
  .reading { padding-top:28px; }
}
</style>
