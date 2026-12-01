<script setup>
import { nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { qrdrop } from '../content/qrdrop'

defineEmits(['preview-image'])
const route = useRoute()
const sections = [['overview', '认识闪传盒'], ['features', '主要功能'], ['showcase', '界面展示'], ['updates', '更新与进展'], ['guide', '操作指南'], ['faq', '常见问题']]
async function revealSection() {
  await nextTick()
  const section = typeof route.query.section === 'string' ? route.query.section : 'overview'
  if (sections.some(([id]) => id === section)) {
    document.getElementById('qr-' + section)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
}
watch(() => route.query.section, revealSection)
onMounted(() => {
  document.title = 'QRDrop 闪传盒 — 文件互传与使用指南'
  if (route.query.section) revealSection()
  else window.scrollTo({ top: 0, behavior: 'instant' })
})
onUnmounted(() => { document.title = '侯开纪 — 个人主页 | Kaiji Hou' })
</script>

<template>
  <main id="qrdrop-main" class="qr-page" tabindex="-1">
    <div class="page-width">
      <div class="qr-breadcrumb"><RouterLink to="/my-projects">返回我的项目</RouterLink><span>我的项目 / QRDrop 闪传盒</span></div>
      <section id="qr-overview" class="qr-hero" aria-labelledby="qr-title">
        <div class="qr-hero-copy">
          <p class="qr-eyebrow">QRDROP / LOCAL TRANSFER</p>
          <h1 id="qr-title">QRDrop<span>闪传盒</span></h1>
          <p class="qr-tagline">扫码，把文件<br />送到另一端。</p>
          <p class="qr-lead">手机与电脑，文件和文字。<br />连上同一局域网，打开浏览器，就能来回传。</p>
          <div class="qr-actions"><RouterLink class="qr-primary" to="/my-projects/qrdrop?section=guide">查看操作指南</RouterLink><RouterLink class="qr-secondary" to="/my-projects/qrdrop?section=showcase">看看界面</RouterLink></div>
          <p class="qr-edition">Windows 桌面端 · 手机浏览器</p>
        </div>
        <figure class="qr-hero-figure">
          <div class="qr-connection" aria-label="手机与电脑在局域网内互传"><span>电脑</span><span class="qr-connection-line" aria-hidden="true"></span><span>同一局域网</span><span class="qr-connection-line" aria-hidden="true"></span><span>手机</span></div>
          <button class="qr-image-button" aria-label="放大电脑文件共享演示截图" @click="$emit('preview-image', '/qrdrop/desktop-files.webp', 'QRDrop 文件共享界面 · 虚构文件与展示配色 · 连接码已替换为演示占位')"><img src="/qrdrop/desktop-files.webp" width="1120" height="740" fetchpriority="high" alt="QRDrop 桌面文件共享界面，包含项目说明、灵感清单和使用指南三个虚构条目" /></button>
          <figcaption>原生界面隔离演示 · 点击放大</figcaption>
        </figure>
      </section>
      <div class="qr-note"><strong>{{ qrdrop.edition }}</strong><span>功能核对至 {{ qrdrop.checkedOn }} · 真实手机扫码验证待完成</span></div>
      <nav class="qr-toc" aria-label="QRDrop 页面目录"><RouterLink v-for="[id, label] in sections" :key="id" :to="{ path: '/my-projects/qrdrop', query: { section: id } }" :aria-current="(route.query.section || 'overview') === id ? 'location' : undefined">{{ label }}</RouterLink></nav>

      <section id="qr-features" class="qr-block" aria-labelledby="qr-features-title">
        <header class="qr-heading"><p class="qr-eyebrow">A SHORTER WAY TO SHARE</p><h2 id="qr-features-title">小文件，大文件，还有那一句话。</h2><p>把两端连起来，让临时传递少几步。</p></header>
        <div class="qr-feature-grid"><article v-for="feature in qrdrop.features" :key="feature.tag"><span>{{ feature.tag }}</span><h3>{{ feature.title }}</h3><p>{{ feature.text }}</p></article></div>
      </section>

      <section id="qr-showcase" class="qr-block" aria-labelledby="qr-showcase-title">
        <header class="qr-heading"><p class="qr-eyebrow">TWO SCREENS, ONE CONNECTION</p><h2 id="qr-showcase-title">一端在桌面，一端在手里。</h2><p>基于实际界面运行的隔离演示。文件、消息与传输状态均为虚构，使用蓝绿展示配色，不代表新增软件主题；不含真实地址、路径或连接凭据。</p></header>
        <div class="qr-gallery"><figure v-for="shot in qrdrop.screenshots" :key="shot.src"><button class="qr-image-button" :aria-label="'放大' + shot.title + '截图'" @click="$emit('preview-image', shot.src, shot.alt)"><img :src="shot.src" :alt="shot.alt" :width="shot.width" :height="shot.height" loading="lazy" /></button><figcaption><h3>{{ shot.title }}</h3><p>{{ shot.text }}</p><span>点击图片放大</span></figcaption></figure></div>
      </section>

      <section id="qr-updates" class="qr-block" aria-labelledby="qr-updates-title">
        <header class="qr-heading"><p class="qr-eyebrow">BUILT & STILL BUILDING</p><h2 id="qr-updates-title">已实现的，和接下来要补齐的。</h2><p>按已有代码与候选版说明整理，不把待验证的能力写成已完成。</p></header>
        <div class="qr-updates"><article v-for="update in qrdrop.updates" :key="update.version"><span>{{ update.version }}</span><div><h3>{{ update.title }}</h3><ul><li v-for="item in update.items" :key="item">{{ item }}</li></ul></div></article></div>
        <aside class="qr-pending" aria-labelledby="qr-pending-title"><h3 id="qr-pending-title">待完成 / 已知限制</h3><dl><div v-for="[title, text] in qrdrop.pending" :key="title"><dt>{{ title }}</dt><dd>{{ text }}</dd></div></dl></aside>
      </section>

      <section id="qr-guide" class="qr-block qr-guide" aria-labelledby="qr-guide-title">
        <header class="qr-heading"><p class="qr-eyebrow">START WITH A SCAN</p><h2 id="qr-guide-title">从连接开始，传完就收好。</h2><p>以下操作在本机 QRDrop 程序与扫码打开的手机页面中完成。</p></header>
        <div class="qr-guide-list"><details v-for="(guide, index) in qrdrop.guides" :key="guide.title" :open="index === 0"><summary><strong>{{ guide.title }}</strong><small>{{ guide.hint }}</small></summary><div class="qr-guide-body"><ol><li v-for="step in guide.steps" :key="step">{{ step }}</li></ol><p class="qr-guide-note">{{ guide.note }}</p></div></details></div>
      </section>

      <section id="qr-faq" class="qr-block" aria-labelledby="qr-faq-title"><header class="qr-heading"><p class="qr-eyebrow">BEFORE YOU CONNECT</p><h2 id="qr-faq-title">连接前，先讲清楚。</h2></header><div class="qr-faq"><details v-for="[question, answer] in qrdrop.faqs" :key="question"><summary>{{ question }}</summary><p>{{ answer }}</p></details></div></section>
      <footer class="qr-footer"><RouterLink to="/my-projects">返回我的项目</RouterLink><span>QRDrop 闪传盒 · 项目介绍</span><RouterLink to="/my-projects/qrdrop?section=overview">回到顶部</RouterLink></footer>
    </div>
  </main>
</template>

<style scoped>
.qr-page { --qr-blue:#1769aa; --qr-green:#157c68; --qr-ink:#214861; --qr-copy:#476373; --qr-edge:#b5d2df; color:var(--qr-ink); padding-block:28px 0; background:radial-gradient(ellipse 60% 650px at 0 0,#d6eeffb3,transparent),radial-gradient(ellipse 50% 500px at 100% 2%,#d5f1e7b3,transparent),#f5f9fc; }
.qr-page section[id] { scroll-margin-top:18px; }
.qr-page p { color:var(--qr-copy); }
.qr-breadcrumb { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; align-items:center; margin-block-end:24px; color:var(--qr-copy); font-size:.8rem; }
.qr-breadcrumb a { display:inline-flex; align-items:center; min-block-size:44px; color:var(--qr-blue); }
.qr-hero { display:grid; grid-template-columns:minmax(0,.85fr) minmax(0,1.25fr); align-items:center; gap:32px; padding:42px 34px; border:1px solid var(--qr-edge); border-radius:24px; background:linear-gradient(120deg,#f4fbff,#edf7ff 52%,#e5f5ed); box-shadow:0 18px 60px #247b9e0d,inset 0 1px 0 #fff; }
.qr-hero-copy,.qr-hero-figure { min-inline-size:0; }
.qr-eyebrow { color:var(--qr-blue) !important; font:500 .75rem/1.7 var(--font-mono); letter-spacing:.08em; }
.qr-hero h1 { display:flex; flex-wrap:wrap; align-items:baseline; gap:12px; margin-block-start:18px; font-size:clamp(2.5rem,1.6rem + 2vw,4rem); line-height:1.2; letter-spacing:-.055em; font-weight:650; }
.qr-hero h1 span { font-size:1.15rem; letter-spacing:0; font-weight:500; color:var(--qr-green); }
.qr-tagline { margin-block-start:20px; color:var(--qr-ink) !important; font-size:clamp(1.5rem,1rem + 1.2vw,2.1rem); line-height:1.5; font-weight:550; letter-spacing:-.035em; }
.qr-lead { margin-block-start:18px; font-size:1rem; line-height:1.9; }
.qr-actions { display:flex; flex-wrap:wrap; gap:12px; margin-block-start:25px; }
.qr-actions a { display:inline-flex; align-items:center; justify-content:center; min-block-size:46px; padding:10px 16px; border-radius:8px; font-size:.875rem; }
.qr-primary { background:var(--qr-blue); color:#fff; border:1px solid var(--qr-blue); }
.qr-primary:hover { background:#12588e; }
.qr-secondary { color:var(--qr-blue); background:#ffffffc9; border:1px solid var(--qr-edge); }
.qr-secondary:hover { border-color:var(--qr-blue); background:#fff; }
.qr-edition { margin-block-start:22px; font-size:.8rem; }
.qr-hero-figure { padding:14px; border:1px solid #a8caca; border-radius:18px; background:#ffffffc9; box-shadow:0 14px 35px #31858c13; }
.qr-connection { display:flex; gap:9px; align-items:center; justify-content:center; padding-block:4px 16px; font-size:.8rem; color:var(--qr-green); }
.qr-connection-line { flex:1; max-inline-size:48px; block-size:1px; background:#96c1c6; }
.qr-hero-figure figcaption { padding-block-start:12px; color:var(--qr-copy); font-size:.8rem; text-align:center; }
.qr-image-button { display:block; inline-size:100%; padding:0; border:0; border-radius:10px; background:transparent; cursor:zoom-in; }
.qr-image-button img { display:block; inline-size:100%; block-size:auto; border-radius:10px; }
.qr-note { display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px 24px; padding-block:22px; border-bottom:1px solid var(--qr-edge); color:var(--qr-copy); font-size:.85rem; }
.qr-note strong { color:var(--qr-green); font-weight:550; }
.qr-toc { display:flex; flex-wrap:wrap; flex-wrap:balance; gap:8px; padding-block:20px; }
.qr-toc a { display:inline-flex; align-items:center; min-block-size:44px; padding:8px 14px; border:1px solid var(--qr-edge); border-radius:7px; color:#365d74; background:#ffffffb3; font-size:.875rem; }
.qr-toc a:hover,.qr-toc a[aria-current] { background:#e0effa; border-color:#8ab4cc; color:var(--qr-blue); }
.qr-block { margin-block-start:62px; }
.qr-heading { margin-block-end:26px; max-inline-size:850px; }
.qr-heading h2 { font-size:clamp(1.5rem,1.1rem + 1vw,2rem); line-height:1.5; letter-spacing:-.035em; margin-block-start:10px; }
.qr-heading > p:last-child { margin-block-start:10px; font-size:1rem; line-height:1.85; }
.qr-feature-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }
.qr-feature-grid article { min-inline-size:0; padding:26px; border:1px solid var(--qr-edge); border-radius:16px; background:linear-gradient(130deg,#fff,#edf7ffb3); }
.qr-feature-grid article:nth-child(even) { background:linear-gradient(130deg,#fff,#edf8f2cc); }
.qr-feature-grid article > span { color:var(--qr-green); font:.75rem/1.7 var(--font-mono); letter-spacing:.04em; }
.qr-feature-grid h3 { margin-block-start:10px; font-size:1.125rem; }
.qr-feature-grid p { margin-block-start:10px; font-size:1rem; line-height:1.9; }
.qr-gallery { display:grid; grid-template-columns:minmax(0,1.35fr) minmax(0,.75fr); gap:24px; align-items:start; }
.qr-gallery figure { min-inline-size:0; padding:18px; border:1px solid var(--qr-edge); border-radius:18px; background:#ffffffd9; }
.qr-gallery .qr-image-button { display:grid; place-items:center; padding:12px; border:1px solid #d0e3e9; background:linear-gradient(145deg,#eff7fd,#edf8f1); }
.qr-gallery figure:nth-child(2) img { max-inline-size:290px; }
.qr-gallery figcaption { padding:20px 4px 4px; }
.qr-gallery h3 { font-size:1.125rem; }
.qr-gallery p { margin-block-start:10px; font-size:1rem; line-height:1.9; }
.qr-gallery figcaption > span { display:block; color:var(--qr-blue); font-size:.85rem; margin-block-start:12px; }
.qr-updates { border-top:1px solid var(--qr-edge); }
.qr-updates article { display:grid; grid-template-columns:145px minmax(0,1fr); gap:28px; padding-block:28px; border-bottom:1px solid var(--qr-edge); }
.qr-updates article > span { font:.95rem/1.8 var(--font-mono); color:var(--qr-blue); }
.qr-updates h3 { font-size:1.125rem; }
.qr-updates ul { padding-inline-start:20px; margin-block-start:12px; color:var(--qr-copy); font-size:1rem; line-height:1.9; }
.qr-updates li + li { margin-block-start:8px; }
.qr-pending { margin-block-start:26px; padding:25px; background:#eef7f2; border:1px solid #b5d4c9; border-radius:16px; }
.qr-pending h3 { color:var(--qr-green); font-size:1.125rem; }
.qr-pending dl { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:22px 28px; margin-block-start:18px; }
.qr-pending dt { font-weight:550; font-size:1rem; }.qr-pending dd { margin:8px 0 0; color:var(--qr-copy); font-size:.95rem; line-height:1.85; }
.qr-guide { padding:34px; border:1px solid var(--qr-edge); border-radius:22px; background:linear-gradient(120deg,#edf7ff,#f7fcff 55%,#edf8f2); }
.qr-guide-list,.qr-faq { border-top:1px solid var(--qr-edge); }
.qr-guide-list details,.qr-faq details { border-bottom:1px solid var(--qr-edge); }
.qr-guide summary,.qr-faq summary { cursor:pointer; min-block-size:56px; padding-block:20px; font-size:1rem; }
.qr-guide summary::marker,.qr-faq summary::marker { color:var(--qr-blue); }
.qr-guide summary strong { font-weight:550; }
.qr-guide summary small { display:block; color:var(--qr-copy); font-size:.875rem; margin-block-start:6px; }
.qr-guide-body { padding:0 12px 22px; color:var(--qr-copy); font-size:1rem; line-height:1.9; }
.qr-guide-body ol { padding-inline-start:20px; margin:0; }
.qr-guide-body li + li { margin-block-start:10px; }
.qr-guide-note { margin-block-start:18px; padding:14px 16px; border:1px solid #b7d4c9; border-radius:9px; background:#e5f2ed; color:#315e4d !important; font-size:.95rem; }
.qr-faq p { padding:0 20px 22px; font-size:1rem; line-height:1.9; }
.qr-footer { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px 24px; padding-block:36px; margin-block-start:40px; color:var(--qr-copy); font-size:.85rem; }
.qr-footer a { display:inline-flex; align-items:center; min-block-size:44px; color:var(--qr-blue); }
.qr-page a:focus-visible,.qr-page button:focus-visible,.qr-page summary:focus-visible { outline:3px solid #2087b1; outline-offset:4px; }
@media (max-width:1050px) { .qr-hero { grid-template-columns:1fr; }.qr-tagline br { display:none; }.qr-hero-figure { max-inline-size:780px; } }
@media (max-width:760px) { .qr-page { padding-block-start:18px; }.qr-hero { padding:26px 20px; gap:26px; border-radius:18px; }.qr-hero h1 { font-size:2.7rem; }.qr-tagline { font-size:1.55rem; }.qr-hero-figure { padding:9px; }.qr-feature-grid,.qr-gallery,.qr-pending dl { grid-template-columns:1fr; }.qr-block { margin-block-start:42px; }.qr-feature-grid article { padding:22px; }.qr-gallery figure { padding:14px; }.qr-updates article { grid-template-columns:1fr; gap:10px; }.qr-guide { padding:24px 18px; }.qr-guide-body { padding-inline:0; }.qr-pending { padding:22px; }.qr-toc a { padding-inline:12px; }.qr-note { font-size:.85rem; } }
[data-theme='dark'] .qr-page { --qr-blue:#9ad9fa; --qr-green:#9de2cc; --qr-ink:#deeff8; --qr-copy:#b8d1dc; --qr-edge:#527b8b; background:linear-gradient(120deg,#203443,#223d36); }
[data-theme='dark'] .qr-hero,[data-theme='dark'] .qr-feature-grid article,[data-theme='dark'] .qr-gallery figure,[data-theme='dark'] .qr-guide { background:linear-gradient(120deg,#29414f,#29483f); }
[data-theme='dark'] .qr-hero-figure { background:#2b4652; border-color:#527b8b; }
[data-theme='dark'] .qr-secondary,[data-theme='dark'] .qr-toc a { background:#2d4858; color:#c5e6f5; }
[data-theme='dark'] .qr-toc a[aria-current],[data-theme='dark'] .qr-toc a:hover { background:#385a6b; }
[data-theme='dark'] .qr-primary { background:#206a9a; color:#fff; border-color:#6397b5; }
[data-theme='dark'] .qr-pending,[data-theme='dark'] .qr-guide-note { background:#294b40; }
[data-theme='dark'] .qr-guide-note { color:#c4e6d8 !important; }
</style>
