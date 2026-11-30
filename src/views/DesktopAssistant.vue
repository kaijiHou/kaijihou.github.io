<script setup>
import { nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { desktopAssistant as pet } from '../content/desktopAssistant'
import DesktopPetPreview from './DesktopPetPreview.vue'

defineEmits(['preview-image'])
const route = useRoute()
const sections = [['overview', '认识桌面助手'], ['features', '功能清单'], ['showcase', '界面展示'], ['updates', '更新记录'], ['guide', '操作指南'], ['faq', '常见问题']]
async function revealSection() {
  await nextTick()
  const section = typeof route.query.section === 'string' ? route.query.section : 'overview'
  if (sections.some(([id]) => id === section)) {
    document.getElementById('pet-' + section)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
}
watch(() => route.query.section, revealSection)
onMounted(() => {
  document.title = '桌面助手 — 功能、更新与使用指南 | Kaiji Hou'
  if (route.query.section) revealSection()
  else window.scrollTo({ top: 0, behavior: 'instant' })
})
onUnmounted(() => { document.title = '侯开纪 — 个人主页 | Kaiji Hou' })
</script>

<template>
  <main id="desktop-assistant-main" class="pet-page" tabindex="-1">
    <div class="page-width">
      <div class="pet-breadcrumb"><RouterLink to="/my-projects">← 我的项目</RouterLink><span>我的项目 / 桌面助手</span></div>

      <section id="pet-overview" class="pet-hero" aria-labelledby="pet-title">
        <div class="pet-hero-copy">
          <p class="pet-eyebrow"><span aria-hidden="true"></span> DESKTOP PET / WINDOWS</p>
          <h1 id="pet-title">桌面助手<span>小伙伴在身边，<br />琐事有处安放。</span></h1>
          <p class="pet-lead">接住临时文件，记住重要待办，再给日常操作一点回应。<br />一个可以换形象、调气泡，也能认真帮忙的桌面伙伴。</p>
          <div class="pet-actions"><RouterLink class="pet-primary" to="/my-projects/desktop-assistant?section=guide">开始使用 ↗</RouterLink><a class="pet-secondary pet-github" :href="pet.github" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a></div>
          <p class="pet-edition">Windows 桌面程序 <span>·</span> Python / PyQt5 <span>·</span> 本地文件与提醒</p>
        </div>
        <figure class="pet-hero-figure">
          <DesktopPetPreview />
          <figcaption><span>双人牵手形象 · 点击切换移动方向</span></figcaption>
        </figure>
      </section>

      <div class="pet-note"><strong>文件、提醒与个性化，在一个桌面伙伴里。</strong><span>功能核对至 {{ pet.checkedOn }}；版本与获取方式以 GitHub 仓库说明为准。</span></div>
      <nav class="pet-toc" aria-label="桌面助手页面目录"><RouterLink v-for="[id, label] in sections" :key="id" :to="{ path: '/my-projects/desktop-assistant', query: { section: id } }" :aria-current="(route.query.section || 'overview') === id ? 'location' : undefined">{{ label }}</RouterLink></nav>

      <section id="pet-features" class="pet-block" aria-labelledby="pet-features-title">
        <header class="pet-heading"><p class="pet-eyebrow">EVERYDAY COMPANION</p><h2 id="pet-features-title">可爱之外，也把事情办好。</h2><p>从文件流转、到点提醒，到角色、气泡与工作日历。</p></header>
        <div class="pet-feature-grid"><article v-for="feature in pet.features" :key="feature.tag" class="pet-feature"><span>{{ feature.tag }}</span><h3>{{ feature.title }}</h3><p>{{ feature.text }}</p></article></div>
      </section>

      <section id="pet-showcase" class="pet-block" aria-labelledby="pet-showcase-title">
        <header class="pet-heading"><p class="pet-eyebrow">A CLOSER LOOK</p><h2 id="pet-showcase-title">看得见的功能，摸得着的细节。</h2><p>以下截图仅展示软件外观，使用演示文件与合成事项，不展示私人数据。</p></header>
        <div class="pet-gallery"><figure v-for="shot in pet.screenshots" :key="shot.src">
          <button class="pet-image-button" @click="$emit('preview-image', shot.src, shot.alt)" :aria-label="'放大' + shot.title + '截图'"><img :src="shot.src" :alt="shot.alt" :width="shot.width" :height="shot.height" loading="lazy" /></button>
          <figcaption><h3>{{ shot.title }}</h3><p>{{ shot.text }}</p><span>点击图片放大 ↗</span></figcaption>
        </figure></div>
      </section>

      <section id="pet-updates" class="pet-block" aria-labelledby="pet-updates-title">
        <header class="pet-heading"><p class="pet-eyebrow">WHAT'S CHANGED</p><h2 id="pet-updates-title">把日常的小别扭，一点点改顺。</h2><p>按功能批次整理已实现的改进，具体版本以仓库说明为准。</p></header>
        <div class="pet-updates"><article v-for="release in pet.updates" :key="release.date"><time :datetime="release.date">{{ release.date.replaceAll('-', '.') }}</time><div><h3>{{ release.title }}</h3><ul><li v-for="item in release.items" :key="item">{{ item }}</li></ul></div></article></div>
      </section>

      <section id="pet-guide" class="pet-block pet-guide" aria-labelledby="pet-guide-title">
        <header class="pet-heading"><p class="pet-eyebrow">FIELD GUIDE</p><h2 id="pet-guide-title">先从拖进一个文件开始。</h2><p>找到入口，再按自己的习惯调整。</p></header>
        <div class="pet-guide-list"><details v-for="(guide, index) in pet.guides" :key="guide.id" :open="index === 0"><summary><span class="pet-step" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span><span><strong>{{ guide.title }}</strong><small>{{ guide.hint }}</small></span></summary><div class="pet-guide-body"><ol><li v-for="step in guide.steps" :key="step">{{ step }}</li></ol><p class="pet-guide-note">{{ guide.note }}</p></div></details></div>
      </section>

      <section id="pet-faq" class="pet-block" aria-labelledby="pet-faq-title">
        <header class="pet-heading"><p class="pet-eyebrow">A LITTLE CLARITY</p><h2 id="pet-faq-title">使用前，先讲清楚这几件事。</h2></header>
        <div class="pet-faq"><details v-for="[question, answer] in pet.faqs" :key="question"><summary>{{ question }}</summary><p>{{ answer }}</p></details></div>
      </section>

      <section class="pet-source" aria-labelledby="pet-source-title"><div><p class="pet-eyebrow">BUILD & EXPLORE</p><h2 id="pet-source-title">去 GitHub，继续了解桌面助手。</h2><p>查看项目源码、运行方式与仓库中的发布说明。</p></div><a class="pet-primary pet-github" :href="pet.github" target="_blank" rel="noopener noreferrer">kaijiHou / pet-desktop ↗</a></section>
      <footer class="pet-footer"><RouterLink to="/my-projects">← 返回我的项目</RouterLink><span>桌面助手 / Desktop Pet</span><RouterLink to="/my-projects/desktop-assistant?section=overview">回到顶部 ↑</RouterLink></footer>
    </div>
  </main>
</template>

<style scoped>
.pet-page { --pet-blue:#1769aa; --pet-green:#157c68; --pet-ink:#214861; --pet-copy:#506978; --pet-edge:#b9d5e1; color:var(--pet-ink); padding-block:28px 0; background:radial-gradient(ellipse 65% 650px at 0 0,#d5edffb3,transparent),radial-gradient(ellipse 55% 500px at 100% 2%,#d6f3e9b3,transparent),#f5f9fc; }
.pet-page section[id] { scroll-margin-top:12px; }
.pet-page p { color:var(--pet-copy); }
.pet-breadcrumb { display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; margin-bottom:28px; color:#607585; font-size:.75rem; }
.pet-breadcrumb a { display:inline-flex; align-items:center; min-block-size:32px; color:var(--pet-blue); }
.pet-hero { position:relative; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.1fr); align-items:center; gap:38px; padding:44px 36px; border:1px solid var(--pet-edge); border-radius:26px; background:linear-gradient(120deg,#f4fbff,#ebf7ff 55%,#e5f5ed); box-shadow:0 18px 60px #247b9e0d,inset 0 1px 0 #fff; }
.pet-hero-copy,.pet-hero-figure { min-inline-size:0; }
.pet-eyebrow { display:flex; align-items:center; gap:9px; color:var(--pet-blue) !important; font:500 .68rem/1.5 var(--font-mono); letter-spacing:.12em; }
.pet-eyebrow > span { inline-size:7px; block-size:7px; border-radius:50%; background:#189b80; box-shadow:0 0 0 4px #189b8014; }
.pet-hero h1 { margin-top:20px; font-size:clamp(2.5rem,1.6rem + 3vw,4.5rem); letter-spacing:-.06em; line-height:1.13; font-weight:650; }
.pet-hero h1 > span { display:block; margin-top:15px; font-size:clamp(1.25rem,1rem + 1vw,1.9rem); letter-spacing:-.035em; line-height:1.5; }
.pet-lead { margin-top:20px; font-size:.88rem; line-height:1.95; }
.pet-actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:26px; }
.pet-actions a,.pet-source > a { display:inline-flex; justify-content:center; align-items:center; min-block-size:46px; padding:10px 20px; border-radius:9px; font-size:.8rem; }
.pet-primary { color:#fff; background:var(--pet-blue); box-shadow:0 6px 16px #1769aa20; }
.pet-primary:hover { background:#105488; }
.pet-secondary { color:#285675; border:1px solid #b2ccdc; background:#ffffffb3; }
.pet-secondary:hover { background:#fff; border-color:var(--pet-blue); }
.pet-edition { display:flex; flex-wrap:wrap; gap:8px; font-size:.65rem; margin-top:22px; }
.pet-image-button { display:block; inline-size:100%; padding:0; border:0; background:transparent; cursor:zoom-in; border-radius:14px; }
.pet-image-button img { inline-size:100%; block-size:auto; border-radius:14px; }
.pet-hero-figure { padding:12px; background:#ffffffd9; border:1px solid #a9cfc9; border-radius:20px; box-shadow:0 12px 35px #31858c13; }
.pet-hero-figure figcaption { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; padding:12px 2px 0; color:#506f7b; font-size:.65rem; }
.pet-note { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 25px; padding-block:22px; border-bottom:1px solid var(--pet-edge); font-size:.72rem; color:var(--pet-copy); }
.pet-note strong { font-weight:550; color:var(--pet-green); }
.pet-toc { display:flex; flex-wrap:wrap; gap:8px; padding-block:20px; }
.pet-toc a { display:inline-flex; align-items:center; min-block-size:40px; padding:7px 14px; border:1px solid var(--pet-edge); border-radius:7px; color:#42647a; font-size:.74rem; background:#ffffffb3; }
.pet-toc a:hover,.pet-toc a[aria-current] { color:var(--pet-blue); background:#dfedfa; border-color:#8db8d5; }
.pet-block { margin-top:60px; }
.pet-heading { margin-bottom:25px; }
.pet-heading h2 { margin-top:10px; font-size:clamp(1.4rem,1.05rem + 1.1vw,2rem); line-height:1.5; letter-spacing:-.04em; }
.pet-heading > p:last-child { margin-top:9px; font-size:.8rem; }
.pet-feature-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }
.pet-feature { min-inline-size:0; padding:25px; border:1px solid var(--pet-edge); border-radius:16px; background:linear-gradient(135deg,#ffffffed,#edf7ffb3); }
.pet-feature:nth-child(even) { background:linear-gradient(135deg,#ffffffed,#edf8f2cc); }
.pet-feature > span { font:500 .6rem/1.5 var(--font-mono); letter-spacing:.1em; color:var(--pet-green); }
.pet-feature h3 { font-size:1.03rem; margin-top:9px; }
.pet-feature p { margin-top:10px; font-size:.8rem; line-height:1.95; }
.pet-gallery { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px; }
.pet-gallery figure { min-inline-size:0; padding:18px; border:1px solid var(--pet-edge); border-radius:18px; background:#ffffffd9; }
.pet-gallery .pet-image-button { display:grid; place-items:center; padding:14px; aspect-ratio:1.1; border:1px solid #d3e5e9; background:linear-gradient(145deg,#eff7fd,#edf8f1); }
.pet-gallery img { max-block-size:100%; inline-size:auto; max-inline-size:100%; object-fit:contain; }
.pet-gallery figcaption { padding:20px 4px 4px; }
.pet-gallery h3 { font-size:1.05rem; }
.pet-gallery p { font-size:.8rem; margin-top:8px; line-height:1.95; }
.pet-gallery figcaption > span { display:block; margin-top:12px; color:var(--pet-blue); font-size:.7rem; }
.pet-updates { border-top:1px solid var(--pet-edge); }
.pet-updates article { display:grid; grid-template-columns:160px minmax(0,1fr); gap:32px; padding-block:28px; border-bottom:1px solid var(--pet-edge); }
.pet-updates time { color:var(--pet-blue); font:.85rem/1.8 var(--font-mono); }
.pet-updates h3 { font-size:1.05rem; }
.pet-updates ul { padding-inline-start:20px; margin-top:14px; color:var(--pet-copy); font-size:.82rem; line-height:2; }
.pet-updates li + li { margin-top:5px; }
.pet-guide { padding:34px; border:1px solid var(--pet-edge); border-radius:22px; background:linear-gradient(120deg,#edf7ff,#f7fcff 55%,#edf8f2); }
.pet-guide-list { border-top:1px solid var(--pet-edge); }
.pet-guide-list details { border-bottom:1px solid var(--pet-edge); }
.pet-guide summary { position:relative; min-block-size:66px; padding:18px 0 18px 42px; cursor:pointer; font-size:.87rem; }
.pet-guide summary::marker,.pet-faq summary::marker { color:var(--pet-blue); }
.pet-guide summary strong { font-weight:550; }
.pet-guide small { display:block; font-size:.7rem; font-weight:400; margin-top:4px; color:var(--pet-copy); }
.pet-step { position:absolute; inset-inline-start:0; top:19px; color:var(--pet-green); font:.76rem/1.8 var(--font-mono); }
.pet-guide-body { padding:0 0 24px 42px; font-size:.82rem; color:var(--pet-copy); line-height:2; }
.pet-guide-body ol { padding-inline-start:20px; margin:0; }
.pet-guide-body li + li { margin-top:9px; }
.pet-guide-note { padding:14px 16px; margin-top:16px; border:1px solid #b9d8cf; border-radius:9px; background:#e5f2ed; color:#386753 !important; font-size:.76rem; }
.pet-faq { border-top:1px solid var(--pet-edge); }
.pet-faq details { border-bottom:1px solid var(--pet-edge); }
.pet-faq summary { cursor:pointer; padding-block:20px; font-size:.9rem; font-weight:550; }
.pet-faq p { padding:0 25px 22px; font-size:.82rem; line-height:2; }
.pet-source { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:24px; margin-top:60px; border:1px solid var(--pet-edge); border-radius:20px; padding:32px; background:linear-gradient(120deg,#e3f1fc,#e4f6eb); }
.pet-source h2 { margin-top:10px; font-size:1.3rem; }
.pet-source p:last-child { margin-top:10px; font-size:.8rem; }
.pet-source a { overflow-wrap:anywhere; }
.pet-footer { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px 24px; padding-block:32px; color:var(--pet-copy); font-size:.72rem; }
.pet-footer a { color:var(--pet-blue); min-block-size:44px; display:inline-flex; align-items:center; }
.pet-footer > span { display:inline-flex; align-items:center; }
@media (max-width:960px) { .pet-hero { grid-template-columns:1fr; gap:30px; }.pet-hero-figure { max-inline-size:760px; }.pet-hero h1 > span br { display:none; } }
@media (max-width:760px) { .pet-page { padding-top:18px; }.pet-hero { padding:28px 22px; border-radius:20px; }.pet-hero h1 { font-size:2.6rem; }.pet-hero h1 > span { font-size:1.35rem; }.pet-hero-figure { padding:8px; border-radius:14px; }.pet-feature-grid,.pet-gallery { grid-template-columns:1fr; }.pet-feature { padding:22px; }.pet-gallery figure { padding:14px; }.pet-block { margin-top:40px; }.pet-updates article { grid-template-columns:1fr; gap:8px; }.pet-guide { padding:24px 18px; }.pet-guide-body { padding-inline-start:8px; }.pet-source { padding:24px; }.pet-source > a { max-inline-size:100%; }.pet-heading h2 { font-size:1.45rem; } }
</style>
