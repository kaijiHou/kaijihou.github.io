<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { site } from './content/site'
import { PhList, PhMoonStars, PhSun } from '@phosphor-icons/vue'
import HomeScene from './components/HomeScene.vue'
import KaiBrand from './components/KaiBrand.vue'

const route = useRoute()
const router = useRouter()
const isNovelPage = computed(() => route.path === '/novels')
const isProjectsPage = computed(() => route.path.startsWith('/my-projects'))
const isHomePage = computed(() => route.path === '/')
const contentId = computed(() => route.meta.contentId || (isHomePage.value ? 'main-content' : isNovelPage.value ? 'novel-main' : route.path === '/my-projects' ? 'my-projects-main' : 'hscode-main'))
const menuOpen = ref(false)
// Shareable scene URLs override the saved preference only for this visit.
const scenes = { day: 'light', night: 'dark' }
function initialTheme() {
  try {
    const chosen = localStorage.getItem('kaiplay.appearance')
    if (chosen === 'light' || chosen === 'dark') return chosen
  } catch { /* The switch also works when storage is disabled. */ }
  const hour = (new Date().getUTCHours() + 8) % 24
  return hour >= 6 && hour < 18 ? 'light' : 'dark'
}
const theme = ref(initialTheme())
const pastCover = ref(false)
watch(() => route.query.scene, scene => {
  if (scene === 'day' || scene === 'night') theme.value = scenes[scene]
}, { immediate: true })
function chooseTheme(value) {
  theme.value = value
  try { localStorage.setItem('kaiplay.appearance', value) } catch { /* private browsing */ }
  if (route.query.scene) {
    router.replace({ query: { ...route.query, scene: value === 'dark' ? 'night' : 'day' }, hash: route.hash })
  }
}
const activeSection = ref('')
const showBackTop = ref(false)
const imageDialog = ref(null)
const menuDialog = ref(null)
const selectedImage = ref({ src: '', alt: '' })
const nav = [
  { id: 'experience', label: '工作经历', en: 'Experience' },
  { id: 'publications', label: '论文研究', en: 'Publications' },
  { id: 'my-projects', label: '我的项目', en: 'My Projects' },
  { id: 'honors', label: '荣誉奖项', en: 'Honors' },
  { id: 'novels', label: '小说创作', en: 'Writing' },
  { id: 'about', label: '关于我', en: 'About' },
]
const linkLabel = { github: 'GitHub', scholar: 'Scholar', cv: '简历', paper: '阅读论文', code: '代码', project: '项目链接', arxiv: 'arXiv', demo: 'Demo', repo: '仓库' }
const links = obj => Object.entries(obj ?? {}).filter(([, value]) => typeof value === 'string' && value.trim()).map(([key, href]) => ({ key, href }))
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

async function navigate(id) {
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
  if (returning) await router.push('/')
  await nextTick()
  const target = document.getElementById(id)
  if (!target) return
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: reducedMotion() || returning ? 'instant' : 'smooth', block: 'start' })
  activeSection.value = id
}
function skipContent() { document.getElementById(contentId.value)?.focus() }
function focusSoftwareContent() {
  if (isProjectsPage.value) document.getElementById(contentId.value)?.focus({ preventScroll: true })
}
function openImage(src, alt) {
  selectedImage.value = { src, alt }
  imageDialog.value.showModal()
}
function closeMenu() {
  menuDialog.value?.close()
  menuOpen.value = false
}
function openMenu() {
  menuOpen.value = true
  menuDialog.value.showModal()
}
let observer
function observeSections() {
  observer?.disconnect()
  if (!isHomePage.value) return
  observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
    if (visible.length) activeSection.value = visible[0].target.id
  }, { rootMargin: '-20% 0px -65% 0px' })
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
}
function onScroll() {
  const coverHeight = isHomePage.value ? document.getElementById('top')?.offsetHeight : 0
  pastCover.value = window.scrollY > (coverHeight || 0) - 84
  showBackTop.value = window.scrollY > Math.max(700, coverHeight || 0)
}
function onResize() {
  onScroll()
  if (!isHomePage.value && window.innerWidth > 760 && menuOpen.value) closeMenu()
}
watch(() => route.path, async () => {
  menuOpen.value = false
  activeSection.value = ''
  await nextTick()
  observeSections()
  onScroll()
})
onMounted(() => {
  observeSections()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div class="portfolio" :data-theme="theme">
  <a class="skip-link" :href="'#' + contentId" @click.prevent="skipContent">跳到正文</a>
  <header v-if="!isHomePage || pastCover" class="topbar" :class="{ 'topbar--floating': isHomePage }">
    <div class="topbar__inner">
      <KaiBrand @click="navigate('top')" />
      <nav id="site-nav" class="nav" aria-label="主导航">
        <button v-for="item in nav" :key="item.id" :class="{ 'is-active': isProjectsPage ? item.id === 'my-projects' : isNovelPage ? item.id === 'novels' : activeSection === item.id }" :aria-current="(isProjectsPage ? item.id === 'my-projects' : isNovelPage ? item.id === 'novels' : activeSection === item.id) ? 'page' : undefined" @click="navigate(item.id)">{{ item.label }}</button>
        <button class="nav-contact" @click="navigate('contact')">联系我</button>
      </nav>
      <div class="header-tools">
        <button class="theme-toggle" @click="chooseTheme(theme === 'dark' ? 'light' : 'dark')"
          :aria-label="theme === 'dark' ? '切换浅色外观' : '切换深色外观'">
          <component :is="theme === 'dark' ? PhSun : PhMoonStars" :size="20" />
        </button>
        <button class="menu-toggle" :aria-expanded="menuOpen" aria-controls="mobile-menu" @click="openMenu">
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
      <component :is="Component" :key="route.path" @preview-image="openImage" />
    </Transition>
  </router-view>

  <main v-else id="main-content" tabindex="-1">
    <HomeScene :night="theme === 'dark'" :person="site.person" :nav="nav" :menu-open="menuOpen"
      @navigate="navigate" @open-menu="openMenu" @appearance="chooseTheme" />

    <div class="page-width main-sections">
      <section tabindex="-1" id="experience" class="section" aria-labelledby="experience-title">
        <div class="section-heading"><div><h2 id="experience-title">工作与经历</h2><p>算法开发、软件工程与实际业务的连接。</p></div></div>
        <div class="experience-list"><article v-for="experience in site.experience" :key="experience.company" class="experience" :class="{ 'experience--current': experience.current }"><div class="experience-period">{{ experience.period }}<span v-if="experience.current" class="current-badge">当前任职</span></div><div><h3>{{ experience.company }}</h3><p v-if="experience.companyAlias" class="company-alias">（{{ experience.companyAlias }}）</p><p class="experience-role">{{ experience.title }}<span v-if="experience.team"> / {{ experience.team }}</span></p><p v-if="experience.summary" class="experience-summary">{{ experience.summary }}</p><ul class="bullets"><li v-for="bullet in experience.bullets" :key="bullet">{{ bullet }}</li></ul><div v-if="experience.stack" class="tags"><span v-for="skill in experience.stack" :key="skill" class="tag">{{ skill }}</span></div><figure v-if="experience.image" class="experience-showcase"><button @click="openImage(experience.image, experience.imageAlt)" :aria-label="'放大界面图：' + experience.imageAlt"><img :src="experience.image" :alt="experience.imageAlt" loading="lazy" width="1920" height="1032" /></button><figcaption>{{ experience.imageAlt }}<span>点击查看完整界面 ↗</span></figcaption></figure></div></article></div>
      </section>

      <section tabindex="-1" id="publications" class="section" aria-labelledby="publications-title">
        <div class="section-heading"><div><h2 id="publications-title">研究与论文</h2><p>关于视觉、空间与生成的探索。</p></div><span class="section-note">{{ site.publications.length }} 篇代表工作</span></div>
        <div class="publication-list">
          <article v-for="(paper, index) in site.publications" :key="paper.title" class="publication" :aria-labelledby="'paper-title-' + index">
            <header class="paper-heading">
              <div class="paper-meta"><span>{{ paper.venue }}</span><time>{{ paper.year }}</time><span v-if="paper.status" class="paper-status">{{ paper.status }}</span></div>
              <h3 :id="'paper-title-' + index"><a v-if="paper.links?.paper" :href="paper.links.paper" target="_blank" rel="noopener noreferrer">{{ paper.title }}</a><template v-else>{{ paper.title }}</template></h3>
              <p class="paper-authors">{{ paper.authors }}</p>
            </header>
            <button class="paper-image" @click="openImage(paper.image, paper.title)" :aria-label="'放大论文配图：' + paper.title"><img :src="paper.image" :alt="paper.title + '方法图'" loading="lazy" width="280" height="190" /><span>查看配图 <span aria-hidden="true">↗</span></span></button>
            <div class="paper-body">
              <p class="paper-intro">{{ paper.abstract.split('。')[0] }}。</p>
              <p class="paper-highlight">{{ paper.highlight }}</p>
              <div v-if="links(paper.links).length" class="paper-actions"><a v-for="link in links(paper.links)" :key="link.key" class="text-link" :href="link.href" target="_blank" rel="noopener noreferrer">{{ linkLabel[link.key] ?? link.key }} <span aria-hidden="true">↗</span></a></div>
              <details class="paper-abstract"><summary>阅读摘要</summary><p>{{ paper.abstract }}</p></details>
            </div>
          </article>
        </div>
      </section>



      <section tabindex="-1" id="honors" class="section" aria-labelledby="honors-title"><div class="section-heading"><h2 id="honors-title">荣誉与认可</h2></div><ul class="honors-list"><li v-for="honor in site.honors" :key="honor">{{ honor }}</li></ul></section>

      <section tabindex="-1" id="about" class="section about-section" aria-labelledby="about-title">
        <div class="about-copy"><h2 id="about-title">关于我</h2><p>{{ site.person.about }}</p><div class="about-links"><a v-for="link in links(site.person.links)" :key="link.key" class="text-link" :href="link.href" target="_blank" rel="noopener noreferrer">{{ linkLabel[link.key] ?? link.key }} ↗</a></div></div>
        <div class="about-skills"><h3>常用技术</h3><div class="tags"><span v-for="skill in site.person.skills" :key="skill" class="tag">{{ skill }}</span></div><details v-for="strength in site.person.strengths" :key="strength.title" class="strength"><summary>{{ strength.title }}</summary><p>{{ strength.desc }}</p></details></div>
      </section>

      <section tabindex="-1" id="contact" class="contact-section" aria-labelledby="contact-title"><div><h2 id="contact-title">交流，让想法走得更远。</h2><p>关于研究、项目，或是一个有趣的想法。</p><a class="contact-email" :href="'mailto:' + site.person.email">{{ site.person.email }} <span aria-hidden="true">↗</span></a></div><div class="contact-other"><span>{{ site.person.location }}</span><a :href="'tel:' + site.person.phone">{{ site.person.phone }}</a><button class="text-link" @click="navigate('novels')">工作之外，读点故事 ↗</button></div></section>
      <footer class="footer"><span>© {{ new Date().getFullYear() }} {{ site.person.name }}</span><span>保持好奇，持续创造。</span><button @click="navigate('top')">回到顶部 ↑</button></footer>
    </div>
    <button v-if="showBackTop" class="back-to-top" @click="navigate('top')" aria-label="回到顶部">↑</button>
  </main>

  <dialog ref="imageDialog" class="image-dialog" aria-label="图片预览" @click="event => { if (event.target === imageDialog) imageDialog.close() }"><button class="image-dialog-close" @click="imageDialog.close()" aria-label="关闭图片预览" autofocus>关闭 ×</button><img :src="selectedImage.src || undefined" :alt="selectedImage.alt" /><p>{{ selectedImage.alt }}</p></dialog>
  </div>
</template>

<style>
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
</style>
