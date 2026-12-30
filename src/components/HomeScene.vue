<script setup>
import { computed, ref, onBeforeUnmount, onMounted, nextTick } from 'vue'
import { PhSunHorizon, PhMapPin, PhArrowLeft, PhArrowRight, PhArrowUpRight, PhCaretDown, PhList, PhMoonStars, PhRadioButton, PhSun } from '@phosphor-icons/vue'
import { PhMagnifyingGlass, PhCornersOut, PhX, PhClock } from '@phosphor-icons/vue'
import RoomObjects from './RoomObjects.vue'
import KaiBrand from './KaiBrand.vue'
import RainSound from './RainSound.vue'
import DuskScene from './DuskScene.vue'
import SceneArt from './SceneArt.vue'

const props = defineProps({
  clock:Date,period:String,dusk:Boolean,night: Boolean, person: { type: Object, required: true },
  nav: { type: Array, required: true }, menuOpen: Boolean,
})
const emit = defineEmits(['navigate', 'open-menu', 'appearance','search','jump'])
const links = computed(() => props.nav.filter(item => item.id !== 'honors'))
const chapters = [
  { title: '研究', id: 'publications', line: '不同视角，同一处风景。', action: '阅读论文' },
  { title: '软件', id: 'my-projects', line: '把常用的工具做得更顺手。', action: '探索软件' },
  { title: '小说', id: 'novels', line: '一个问题，一段故事。', action: '读《选择题》' },
]
const intro = { line: '我做视觉算法，也写故事。', action: '我的作品', id: 'my-projects' }
const selected = ref(null)
const page = computed(() => chapters[selected.value] || intro)
const marker = computed(() => selected.value ?? -1)
function turn(delta) {
  selected.value = (marker.value + delta + chapters.length) % chapters.length
}
const immersed=ref(false), cover=ref(),secret=ref(false), idle=ref(false)
let recent=[],quiet
const time=computed(()=>props.clock.toLocaleTimeString('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}))
function immerse(){
  immersed.value=!immersed.value
  if(immersed.value){
    window.scrollTo({top:0,behavior:'instant'})
    nextTick(()=>cover.value.querySelector('.exit-view')?.focus({preventScroll:true}))
    wake()
  }else nextTick(()=>cover.value.querySelector('.immersive')?.focus({preventScroll:true}))
}
function wake(){
  if(!immersed.value)return
  idle.value=false;clearTimeout(quiet);quiet=setTimeout(()=>idle.value=true,2400)
}
function keys(e){
  if(e.key==='Escape' && immersed.value)immerse()
}
defineExpose({immerse})
onMounted(()=>window.addEventListener('keydown',keys))
onBeforeUnmount(()=>{clearTimeout(quiet);window.removeEventListener('keydown',keys)})
function reset() {
  const now=performance.now();recent=recent.filter(t=>now-t<1700);recent.push(now)
  if(recent.length===3){secret.value=!secret.value;recent=[]}
  selected.value = null
  emit('navigate', 'top')
}
const art = ref(null)
const lights=['冰蓝','绯樱','流金']
const light=ref(0)
function relight(){light.value=(light.value+1)%lights.length}
</script>

<template>
  <section id="top" ref="cover" class="cover" :class="[dusk?'dusk':night?'studio':'book',{immersed,secret}]" :data-period="period" @pointerdown="wake" @mousemove="wake" aria-labelledby="hero-title"
    tabindex="-1" @pointermove="art?.move($event)" @pointerleave="art?.center()">
    <DuskScene v-if="dusk" ref="art" :light="light" @relight="relight"/>
    <SceneArt v-else ref="art" :night="night" :chapter="selected" />
    <button v-if="immersed" class="exit-view" :class="{idle}" aria-label="退出沉浸模式" @click="immerse"><PhX :size="21"/> 退出</button>
    <header class="cover-head" :inert="immersed">
      <KaiBrand @click="reset" />
      <nav v-if="!night" class="book-nav" aria-label="主导航">
        <button v-for="item in links" :key="item.id" @click="emit('navigate', item.id)">{{ item.label }}</button>
      </nav>
      <div class="quick">
        <button class="glass-tool" @click="emit('search')" title="全站搜索 · Ctrl K" aria-label="搜索与快捷操作"><PhMagnifyingGlass :size="23" weight="bold"/></button>
        <button class="glass-tool immersive" @click="immerse" aria-label="沉浸模式" title="沉浸模式"><PhCornersOut :size="23" weight="bold"/></button>
        <RainSound v-if="night" />
        <a :href="person.links.github" target="_blank" rel="noopener noreferrer">GitHub <PhArrowUpRight /></a>
        <button class="open-nav" aria-label="打开导航" :aria-expanded="menuOpen" aria-controls="mobile-menu" @click="emit('open-menu')">
          <PhList :size="30" />
        </button>
      </div>
    </header>

    <RoomObjects v-if="night&&!immersed" :time="time" @go="emit('navigate',$event)"/>
    <div v-if="dusk" :inert="immersed" class="evening-copy">
      <div class="place"><PhMapPin weight="fill"/> 武汉 · 光谷广场 <i/> OPTICS VALLEY</div>
      <h1 id="hero-title">{{person.name}}<span lang="en">{{person.nameEn}}</span></h1>
      <p>研究计算机视觉，开发智能体，也写小说。</p>
      <div class="evening-links">
        <button @click="emit('navigate','my-projects')">我的项目 <PhArrowUpRight weight="bold"/></button>
        <button @click="emit('navigate','publications')">论文研究 <PhArrowUpRight/></button>
      </div>
    </div>
    <div v-else :key="night" class="intro" :inert="immersed">
      <div v-if="!night" class="city">{{ person.location }} <span>/</span> WUHAN</div>
      <h1 id="hero-title">{{ person.name }}<span lang="en">{{ person.nameEn }}</span></h1>
      <p v-if="night" class="role">算法工程师，也写小说。</p>
      <div v-else :key="page.action" class="book-links" aria-live="polite">
        <p class="role">{{ page.line }}</p>
        <div class="book-actions">
          <button class="work" @click="emit('navigate', page.id)">{{ page.action }} <PhArrowUpRight /></button>
          <button class="get-in-touch" @click="emit('navigate', 'contact')">与我联系</button>
        </div>
      </div>
    </div>

    <nav v-if="night" :inert="immersed" class="pins" aria-label="工作室入口">
      <button v-for="link in chapters" :key="link.id" class="pin" :class="'pin-' + link.id" @click="emit('navigate', link.id)">
        <span>{{ nav.find(item => item.id === link.id).label }} <PhArrowUpRight /></span>
        <PhRadioButton class="pin-target" weight="bold" :size="24" />
      </button>
    </nav>

    <footer class="cover-footer" :inert="immersed">
      <div class="switch" role="group" aria-label="切换首页场景">
        <button :aria-pressed="!night&&!dusk" title="白昼 · 纸上江城" @click="emit('appearance', 'light')"><PhSun weight="bold" />白昼</button>
        <button :aria-pressed="dusk" title="傍晚 · 光谷暮色" @click="emit('appearance', 'dusk')"><PhSunHorizon weight="fill"/>傍晚</button>
        <button :aria-pressed="night" title="夜晚 · 临江工作室" @click="emit('appearance', 'dark')"><PhMoonStars weight="fill" />夜晚</button>
      </div>
      <template v-if="night||dusk">
        <button class="experience-link" @click="emit('navigate', 'experience')"><PhCaretDown :size="25" weight="bold" />查看经历</button>
        <button v-if="dusk" class="lights" :class="'tone-'+light" @click="relight" title="点击切换星河灯光" aria-label="切换星河灯光">
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true"><path v-for="n in 4" :key="n" :d="'M1 '+(11+n)+' Q6 '+(-7+n*2)+' 12 '+(9+n)+' T25 8'" stroke="currentColor" stroke-linecap="round"/></svg>
          <span aria-live="polite">星河 · {{lights[light]}}</span><PhArrowRight/>
        </button>
        <button v-else class="contact-link" @click="emit('navigate', 'contact')">与我联系 <PhArrowUpRight /></button>
      </template>
      <template v-else>
        <nav class="chapters" aria-label="作品分类" @keydown.left.prevent="turn(-1)" @keydown.right.prevent="turn(1)">
          <button v-for="(item, i) in chapters" :key="item.id" :aria-pressed="selected === i" :class="{ marked: marker === i }"
            @click="selected === i ? emit('navigate', item.id) : selected = i">{{ item.title }}</button>
        </nav>
        <div class="turn">
          <button aria-label="上一类作品" @click="turn(-1)"><PhArrowLeft /></button>
          <button aria-label="下一类作品" @click="turn(1)"><PhArrowRight /></button>
        </div>
      </template>
    </footer>
    <button class="local-clock" v-if="!immersed" @click="emit('jump','auto')" :title="period?'跟随武汉时间':'恢复自动切换'" aria-label="跟随武汉时间"><PhClock/> 武汉 {{time}} {{period}}</button>
  </section>
</template>

<style scoped src="./home-scene.css"></style>
