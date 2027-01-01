<script setup>
import { defineAsyncComponent, computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { site } from './content/site'
import { PhList, PhMoonStars, PhSun, PhSunHorizon } from '@phosphor-icons/vue'
import PortfolioStory from './components/PortfolioStory.vue'
import FlightCursor from './components/FlightCursor.vue'
import Finder from './components/Finder.vue'
import { PhMagnifyingGlass } from '@phosphor-icons/vue'
import HomeScene from './components/HomeScene.vue'
import ExploreButton from './components/ExploreButton.vue'
import KaiBrand from './components/KaiBrand.vue'

import { countVisit } from './content/visits'
const Toolbox=defineAsyncComponent(()=>import('./components/Toolbox.vue'))
const tools=['all','desk','releases','ask','world','evolution','graph','originals']
const route = useRoute()
const router = useRouter()
const utility=computed(()=>tools.includes(route.query.explore)?route.query.explore:'')
function openTool(id){
  const query={...route.query,explore:id}
  // One history entry per visit to Explore, regardless of how many tools are tried.
  if(utility.value)return router.replace({query})
  return router.push({query,state:{exploreParent:route.fullPath}})
}
async function closeTool(){
  const query={...route.query}
  delete query.explore
  const parent=router.resolve({query}).fullPath
  if(history.state?.exploreParent===parent && history.state.back===parent){
    return new Promise(resolve=>{
      const stop=router.afterEach(()=>{stop();resolve()})
      router.back()
    })
  }
  // Direct links have no in-site parent to go back to.
  await router.replace({query})
}
let opener
watch(utility,(next,old)=>{
  if(!old&&next)opener=document.activeElement
  if(old&&!next)nextTick(()=>opener?.focus({preventScroll:true}))
})
async function leaveTool(id){
  if(tools.includes(id))return openTool(id)
  await closeTool()
  return jump(id)
}
const isNovelPage = computed(() => route.path === '/novels')
const isProjectsPage = computed(() => route.path.startsWith('/my-projects'))
const destinations = ['experience', 'publications', 'honors', 'about', 'contact']
const isHomePage = computed(() => route.path === '/')
const contentId = computed(() => route.meta.contentId || (isHomePage.value ? 'main-content' : isNovelPage.value ? 'novel-main' : route.path === '/my-projects' ? 'my-projects-main' : 'hscode-main'))
const menuOpen = ref(false)
// Shareable scene URLs override the saved preference only for this visit.
const scenes = { day: 'light', dusk: 'dusk', night: 'dark' }
const cycle = {
  light: ['dusk','傍晚',PhSunHorizon],
  dusk: ['dark','夜晚',PhMoonStars],
  dark: ['light','白昼',PhSun],
}
const cursorFX=ref(), finder=ref(), home=ref(), story=ref()
const clock=ref(new Date())
let timer
const hour=computed(()=>(clock.value.getUTCHours()+8)%24)
const period=computed(()=>hour.value<6||hour.value>=19?'深夜':hour.value<9?'清晨':hour.value<17?'白昼':'傍晚')
const automatic=ref(true)
function timed(){
  const h=hour.value
  if(h<6||h>=19)return 'dark'
  return h<17?'light':'dusk'
}
function initialTheme() {
  try {
    const chosen = localStorage.getItem('kaiplay.appearance')
    if (Object.values(scenes).includes(chosen)) {automatic.value=false;return chosen}
  } catch { /* The switch also works when storage is disabled. */ }
  return timed()
}
const theme = ref(initialTheme())
const pastCover = ref(false)
watch(() => route.query.scene, scene => {
  if (typeof scene==='string' && Object.hasOwn(scenes,scene)) { automatic.value=false;theme.value = scenes[scene] }
}, { immediate: true })
async function chooseTheme(value) {
  automatic.value=false
  theme.value = value
  try { localStorage.setItem('kaiplay.appearance', value) } catch { /* private browsing */ }
  if (route.query.scene) {
    await router.replace({ query: { ...route.query, scene: Object.keys(scenes).find(id=>scenes[id]===value) }, hash: route.hash })
  }
}
const activeSection = ref('')
const showBackTop = ref(false)
const imageDialog = ref(null)
const menuDialog = ref(null)
import Lightbox from './components/Lightbox.vue'
const nav = computed(() => [
  { id: 'experience', label: '工作经历', en: 'Experience' },
  { id: 'publications', label: '论文研究', en: 'Publications' },
  { id: 'my-projects', label: '我的项目', en: 'My Projects' },
  { id: 'honors', label: '荣誉奖项', en: 'Honors' },
  { id: 'novels', label: '小说创作', en: 'Writing' },
  { id: 'about', label: '关于我', en: 'About' },
].filter(item => !isHomePage.value || item.id !== 'novels'))
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

async function navigate(id, duty) {
  closeMenu()
  if (id === 'my-projects') {
    await router.push('/my-projects')
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }
  if (id === 'novels') {
    await router.push('/novels')
    window.scrollTo(0, 0)
    return
  }
  const returning = !isHomePage.value
  const query = { ...route.query }
  if (id === 'top') delete query.section
  else query.section = id
  if (id !== 'publications') { delete query.paper; delete query.place }
  if(id==='experience' && duty)query.duty=duty
  else delete query.duty
  delete query.app
  delete query.work
  if (returning) await router.push({ path:'/', query })
  else await router.replace({ path:'/', query })
  await nextTick()
  const target = document.getElementById(id)
  if (!target) return
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: reducedMotion() || returning ? 'instant' : 'smooth', block: 'start' })
  activeSection.value = id
}
async function jump(id) {
  if(tools.includes(id))return openTool(id)
  if(id==='future'){
    await navigate('top')
    await chooseTheme('dark')
    home.value?.future()
    return
  }
  if(id.startsWith('duty:')){
    await navigate('experience',id.slice(5))
    if(id==='duty:')story.value?.showCurrentJob()
    return
  }
  if(id==='cursor')return cursorFX.value.toggle()
  if(id.startsWith('/'))return router.push(id)
  if([...Object.keys(scenes),'auto','immersive'].includes(id)){
    if(id==='auto'){
      try{localStorage.removeItem('kaiplay.appearance')}catch{}
      const query={...route.query};delete query.scene
      await router.replace({query});automatic.value=true;theme.value=timed()
    }else if(id!=='immersive')await chooseTheme(scenes[id])
    await navigate('top')
    if(id==='immersive')home.value?.immerse()
  }else if(id.startsWith('paper:')){
    await navigate('publications');story.value?.selectPaper(Number(id.slice(6)))
  }else if(id==='journey'){
    await navigate('experience');story.value?.explore(id)
  }else await navigate(id)
}
function shortcuts(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(!document.querySelector('dialog[open],.immersed'))finder.value.open()
  }
}
function skipContent() { document.getElementById(contentId.value)?.focus() }
function focusSoftwareContent() {
  if (isProjectsPage.value) document.getElementById(contentId.value)?.focus({ preventScroll: true })
}
function openImage(src, alt) {
  imageDialog.value.open(src,alt)
}
function closeMenu() {
  menuDialog.value?.close()
  menuOpen.value = false
}
function openMenu() {
  menuOpen.value = true
  menuDialog.value.showModal()
}
function onScroll() {
  if (isHomePage.value) {
    const cursor = Math.max(115, innerHeight * .28)
    const focused = destinations.filter(id => {
      const node = document.getElementById(id)
      return node && node.getBoundingClientRect().top <= cursor
    })
    activeSection.value = focused.at(-1) || ''
  }
  const length = document.documentElement.scrollHeight - innerHeight
  document.documentElement.style.setProperty('--read', length > 0 ? Math.min(1,window.scrollY / length) : 0)
  const coverHeight = isHomePage.value ? document.getElementById('top')?.offsetHeight : 0
  pastCover.value = window.scrollY > (coverHeight || 0) - 84
  showBackTop.value = window.scrollY > Math.max(700, coverHeight || 0)
}
function onResize() {
  onScroll()
  if (!isHomePage.value && window.innerWidth > 880 && menuOpen.value) closeMenu()
}
watch(() => route.path, async () => {
  menuOpen.value = false
  activeSection.value = ''
  await nextTick()
  if (isHomePage.value) {
    const id = destinations.includes(route.query.section) ? route.query.section : "top"
    document.getElementById(id)?.scrollIntoView({behavior:"instant"})
  }
  onScroll()
})
onMounted(() => {
  countVisit()
  if (isHomePage.value && destinations.includes(route.query.section)) {
    document.getElementById(route.query.section)?.scrollIntoView({behavior:'instant'})
  }
  onScroll()
  window.addEventListener('keydown',shortcuts)
  timer=setInterval(()=>{clock.value=new Date();if(automatic.value)theme.value=timed()},30000)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  clearInterval(timer)
  window.removeEventListener('keydown',shortcuts)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div class="portfolio" :data-theme="theme==='dusk'?'dark':theme" :data-appearance="theme">
  <Lightbox v-if="utility==='originals'" gallery @close="closeTool" @back="openTool('all')"/>
  <Toolbox v-else-if="utility" :key="utility" :mode="utility" @close="closeTool" @go="leaveTool"/>
  <FlightCursor ref="cursorFX"/>
  <Finder ref="finder" @go="jump"/>
  <a class="skip-link" :href="'#' + contentId" @click.prevent="skipContent">跳到正文</a>
  <header v-if="!isHomePage || pastCover" class="topbar" :class="{ 'topbar--floating': isHomePage }">
    <div class="topbar__inner">
      <KaiBrand @click="navigate('top')" />
      <nav id="site-nav" class="nav" aria-label="主导航">
        <button v-for="item in nav" :key="item.id" :class="{ 'is-active': isProjectsPage ? item.id === 'my-projects' : isNovelPage ? item.id === 'novels' : activeSection === item.id }" :aria-current="(isProjectsPage ? item.id === 'my-projects' : isNovelPage ? item.id === 'novels' : activeSection === item.id) ? 'page' : undefined" @click="navigate(item.id)">{{ item.label }}</button>
        <button class="nav-contact" @click="navigate('contact')">联系我</button>
      </nav>
      <div class="header-tools">
        <ExploreButton @click="openTool('all')"/>
        <button class="theme-toggle locate" @click="finder.open()" aria-label="全站搜索" title="搜索与快捷操作 (Ctrl K)"><PhMagnifyingGlass :size="20"/></button>
        <button class="theme-toggle" @click="chooseTheme(cycle[theme][0])"
          :aria-label="'切换到'+cycle[theme][1]">
          <component :is="cycle[theme][2]" :size="20" />
        </button>
        <button class="menu-toggle" aria-label="导航" :aria-expanded="menuOpen" aria-controls="mobile-menu" @click="openMenu">
          导航 <PhList :size="20" />
        </button>
      </div>
    </div>
  </header>

  <dialog id="mobile-menu" ref="menuDialog" class="menu-dialog" aria-label="网站目录" @close="menuOpen = false" @click="event => { if (event.target === menuDialog) closeMenu() }">
    <div class="menu-panel">
      <div class="menu-heading"><span>我的主页</span><button @click="closeMenu" autofocus aria-label="关闭导航">关闭 ×</button></div>
      <nav class="menu-links" aria-label="手机主导航"><button v-for="item in nav" :key="item.id" :aria-current="(isProjectsPage ? item.id === 'my-projects' : isNovelPage ? item.id === 'novels' : activeSection === item.id) ? 'page' : undefined" @click="navigate(item.id)"><span>{{ item.label }}</span><small>{{ item.en }}</small></button></nav>
      <div class="menu-footer"><a :href="site.person.links.github" target="_blank" rel="noopener noreferrer">GitHub</a><button @click="navigate('contact')">联系我</button></div>
    </div>
  </dialog>

  <router-view v-if="!isHomePage" v-slot="{ Component }">
    <Transition :name="isProjectsPage ? (route.path === '/my-projects' ? 'software-back' : 'software-forward') : ''" mode="out-in" @after-enter="focusSoftwareContent">
      <component :is="Component" :key="route.path" @jump="jump" @preview-image="openImage" />
    </Transition>
  </router-view>

  <main v-else id="main-content" tabindex="-1">
    <HomeScene ref="home" :clock="clock" :period="automatic?period:''" @search="finder.open()" @jump="jump" :night="theme === 'dark'" :dusk="theme==='dusk'" :person="site.person" :nav="nav" :menu-open="menuOpen"
      @navigate="navigate" @open-menu="openMenu" @appearance="chooseTheme" />

    <PortfolioStory @jump="jump" ref="story" @navigate="navigate" @preview-image="openImage" />
    <button v-if="showBackTop" class="back-to-top" @click="navigate('top')" aria-label="回到顶部">↑</button>
  </main>

  <Lightbox ref="imageDialog"/>
  </div>
</template>

<style>
.portfolio[data-theme=dark][data-appearance=dusk]{
  --bg:#141320;--bg-card:#211e31;--text:#fff7ed;--text-secondary:#e2d8de;--muted:#bcb0bc;
  --border:#423747;--accent:#ffaf7b;--accent-soft:#372635;--halo:#e251423a;--stage:#191728
}
body:has(.portfolio[data-appearance=dusk]){background:#141320}
html:has(dialog[open],.immersed){overflow:hidden}
@media(min-width:881px) and (max-width:1130px){.portfolio .topbar__inner{gap:8px;width:96%}.portfolio .nav button{padding-inline:6px;font-size:12px}.portfolio .header-tools{gap:1px}.portfolio .nav{gap:2px}}
@media(max-width:390px){.portfolio .header-tools{gap:4px}.portfolio .theme-toggle{width:36px;height:36px}.portfolio .topbar__inner{gap:4px}}
.software-forward-enter-active, .software-back-enter-active { transition: opacity .3s ease, transform .36s cubic-bezier(.2,.75,.25,1); }
.software-forward-leave-active, .software-back-leave-active { transition: opacity .15s ease, transform .15s ease; }
.software-forward-enter-from { opacity: 0; transform: translateY(16px); }
.software-forward-leave-to { opacity: 0; transform: translateY(-8px); }
.software-back-enter-from { opacity: 0; transform: translateY(-16px); }
.software-back-leave-to { opacity: 0; transform: translateY(8px); }
@media (prefers-reduced-motion: reduce) {
  .software-forward-enter-active, .software-back-enter-active, .software-forward-leave-active, .software-back-leave-active { transition: none; }
  .software-forward-enter-from, .software-forward-leave-to, .software-back-enter-from, .software-back-leave-to { transform: none; opacity: 1; }
}
@media(min-width:881px) and (max-width:1190px){
 .portfolio .topbar__inner{width:96%;gap:8px}
 .portfolio .nav{gap:0}
 .portfolio .nav button{padding-inline:6px;font-size:12px}
 .portfolio .header-tools{gap:3px}
}
@media(max-width:465px){
 .portfolio .header-tools{gap:5px}
 .portfolio .topbar__inner{width:94%;gap:4px}
 .portfolio .topbar .kai-brand{font-size:15px}
 .portfolio .header-tools .theme-toggle{width:34px;height:36px}
 .portfolio .menu-toggle{font-size:0;gap:0;justify-content:center;width:32px}
}
@media(max-width:360px){
 .portfolio .topbar .kai-brand{font-size:0}
 .portfolio .topbar .kai-brand img{width:29px;height:29px}
}
</style>
