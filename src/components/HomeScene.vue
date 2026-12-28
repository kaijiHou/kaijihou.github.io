<script setup>
import { computed, ref } from 'vue'
import { PhArrowLeft, PhArrowRight, PhArrowUpRight, PhCaretDown, PhList, PhMoonStars, PhRadioButton, PhSun } from '@phosphor-icons/vue'
import KaiBrand from './KaiBrand.vue'
import RainSound from './RainSound.vue'
import SceneArt from './SceneArt.vue'

const props = defineProps({
  night: Boolean, person: { type: Object, required: true },
  nav: { type: Array, required: true }, menuOpen: Boolean,
})
const emit = defineEmits(['navigate', 'open-menu', 'appearance'])
const links = computed(() => props.nav.filter(item => item.id !== 'honors'))
const chapters = [
  { title: '研究', id: 'publications', line: '不同视角，同一处风景。', action: '阅读论文' },
  { title: '软件', id: 'my-projects', line: '把常用的工具做得更顺手。', action: '探索软件' },
  { title: '小说', id: 'novels', line: '一个问题，一段故事。', action: '读《选择题》' },
]
const intro = { line: '我做视觉算法，也写故事。', action: '我的作品', id: 'my-projects' }
const selected = ref(null)
const page = computed(() => chapters[selected.value] || intro)
const marker = computed(() => selected.value ?? chapters.length - 1)
function turn(delta) {
  selected.value = (marker.value + delta + chapters.length) % chapters.length
}
function reset() {
  selected.value = null
  emit('navigate', 'top')
}
const art = ref(null)
</script>

<template>
  <section id="top" class="cover" :class="night ? 'studio' : 'book'" aria-labelledby="hero-title"
    tabindex="-1" @pointermove="art?.move($event)" @pointerleave="art?.center()">
    <SceneArt ref="art" :night="night" :chapter="selected" />
    <header class="cover-head">
      <KaiBrand @click="reset" />
      <nav v-if="!night" class="book-nav" aria-label="主导航">
        <button v-for="item in links" :key="item.id" @click="emit('navigate', item.id)">{{ item.label }}</button>
      </nav>
      <div class="quick">
        <RainSound v-if="night" />
        <a :href="person.links.github" target="_blank" rel="noopener noreferrer">GitHub <PhArrowUpRight /></a>
        <button class="open-nav" aria-label="打开导航" :aria-expanded="menuOpen" aria-controls="mobile-menu" @click="emit('open-menu')">
          <PhList :size="30" />
        </button>
      </div>
    </header>

    <div :key="night" class="intro">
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

    <nav v-if="night" class="pins" aria-label="工作室入口">
      <button v-for="link in chapters" :key="link.id" class="pin" :class="'pin-' + link.id" @click="emit('navigate', link.id)">
        <span>{{ nav.find(item => item.id === link.id).label }} <PhArrowUpRight /></span>
        <PhRadioButton class="pin-target" weight="bold" :size="24" />
      </button>
    </nav>

    <footer class="cover-footer">
      <div class="switch" role="group" aria-label="切换首页场景">
        <button :aria-pressed="!night" title="白昼 · 纸上江城" @click="emit('appearance', 'light')"><PhSun weight="bold" />白昼</button>
        <button :aria-pressed="night" title="夜晚 · 临江工作室" @click="emit('appearance', 'dark')"><PhMoonStars weight="fill" />夜晚</button>
      </div>
      <template v-if="night">
        <button class="experience-link" @click="emit('navigate', 'experience')"><PhCaretDown :size="25" weight="bold" />查看经历</button>
        <button class="contact-link" @click="emit('navigate', 'contact')">与我联系 <PhArrowUpRight /></button>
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
  </section>
</template>

<style scoped src="./home-scene.css"></style>
