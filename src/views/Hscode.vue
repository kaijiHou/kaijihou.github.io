<script setup>
import { nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { hscodeVersion, hscodeUpdates, hscodeGuides, hscodeFaqs } from '../content/hscode'

defineEmits(['preview-image'])
const route = useRoute()
const previousTitle = '侯开纪 — 个人主页 | Kaiji Hou'
const sections = [
  ['overview', '认识 HSCode'], ['updates', '更新记录'],
  ['guide', '操作指南'], ['faq', '常见问题'], ['documents', '文档入口'],
]
async function revealSection() {
  await nextTick()
  const id = typeof route.query.section === 'string' ? route.query.section : 'overview'
  if (sections.some(([key]) => key === id)) {
    document.getElementById('hs-' + id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
}
watch(() => route.query.section, revealSection)
onMounted(() => {
  document.title = 'HSCode — 更新与使用指南 | Kaiji Hou'
  if (route.query.section) revealSection()
  else window.scrollTo({ top: 0, behavior: 'instant' })
})
onUnmounted(() => { document.title = previousTitle })
</script>

<template>
  <main id="hscode-main" class="hs-page" tabindex="-1">
    <div class="page-width">
      <div class="hs-breadcrumb"><RouterLink to="/my-projects">← 我的项目</RouterLink><span>我的项目 / HSCode</span></div>

      <section id="hs-overview" class="hs-hero" aria-labelledby="hs-title">
        <div class="hs-hero-grid" aria-hidden="true"></div>
        <div class="hs-hero-copy">
          <p class="hs-eyebrow"><span class="hs-signal" aria-hidden="true"></span> HS-AI / DESKTOP AGENT</p>
          <h1 id="hs-title">HSCode<span>让想法进入工作现场。</span></h1>
          <p class="hs-lead">从一句任务，到文件、终端与浏览器里的实际操作。<br class="desktop-break" />在一个工作区里协作，也看清模型与工具做了什么。</p>
          <div class="hs-hero-actions"><a class="hs-primary" href="#/my-projects/hscode?section=guide">开始使用 <span aria-hidden="true">↗</span></a><a class="hs-secondary" href="#/my-projects/hscode?section=updates">看看更新了什么 <span aria-hidden="true">↓</span></a></div>
          <p class="hs-edition">本地工作区 <span>·</span> 自定义模型</p>
        </div>
        <aside class="hs-map" aria-label="HSCode 工作方式">
          <div class="hs-map-head"><span class="hs-mark" aria-hidden="true">H</span><span>一个任务，连接整个工作区<small>从意图到执行，再回到结果</small></span></div>
          <div class="hs-task"><span>你的任务</span><p>先阅读项目，找出问题，再给出修改。</p></div>
          <div class="hs-flow" aria-hidden="true"><span>模型理解与规划</span><span>↓</span></div>
          <div class="hs-tool-row"><span>文件</span><span>终端</span><span>浏览器</span><span>Git</span></div>
          <div class="hs-map-foot"><span class="hs-signal" aria-hidden="true"></span> 操作可见 <span>·</span> 结果可查 <span>·</span> 随时停止</div>
        </aside>
      </section>

      <div class="hs-intro-note"><strong>当前交付：{{ hscodeVersion.label }} · {{ hscodeVersion.deliveredOn }}</strong><span>核对至 {{ hscodeVersion.checkedOn }}；相同版本号请按交付日期区分。</span></div>

      <nav class="hs-toc" aria-label="HSCode 页面目录">
        <a v-for="[id, label] in sections" :key="id" :href="'#/my-projects/hscode?section=' + id" :aria-current="(route.query.section || 'overview') === id ? 'location' : undefined">{{ label }}</a>
      </nav>

      <section class="hs-capabilities" aria-label="核心能力">
        <article><span class="hs-cap-icon" aria-hidden="true">⌘</span><div><h2>在本机完成工作</h2><p>项目文件、终端、Git 与浏览器，让对话连接真实操作。</p></div></article>
        <article><span class="hs-cap-icon" aria-hidden="true">≋</span><div><h2>读懂模型的过程</h2><p>首次与最后一次完整请求、模型响应、本机返回分别阅读。</p></div></article>
        <article><span class="hs-cap-icon" aria-hidden="true">◷</span><div><h2>持续跟踪任务</h2><p>定时任务、会话协作和运行诊断，配合用量与磁盘状态。</p></div></article>
      </section>

      <figure class="hs-showcase">
        <div class="hs-figure-top"><span>历史界面示例 · 2026.11.25</span><span>首页 / 快捷操作 / 用量与健康</span></div>
        <button @click="$emit('preview-image', '/hscode/workspace.png', 'HSCode 首页：输入区、四个快捷入口与状态栏（隔离演示环境）')" aria-label="放大 HSCode 首页截图"><img src="/hscode/workspace.png" alt="HSCode 首页的输入框、继续对话、打开文件、搜索项目和最近文件入口" width="1440" height="850" fetchpriority="high" /></button>
        <figcaption>早期隔离演示截图，不含真实会话；最新主句、书签与编辑能力以 11.28 更新说明为准。<span>点击放大 ↗</span></figcaption>
      </figure>

      <section id="hs-updates" class="hs-block" aria-labelledby="hs-updates-title">
        <div class="hs-section-heading"><div><p class="hs-eyebrow">WHAT'S CHANGED</p><h2 id="hs-updates-title">每次改进，都有迹可循。</h2><p>按功能批次整理，每个变化用一句话说明。</p></div><a href="/hscode/updates.html" class="text-link">完整更新清单 ↗</a></div>
        <div class="hs-release-list">
          <article v-for="release in hscodeUpdates" :key="release.date" class="hs-release">
            <div class="hs-release-meta"><time :datetime="release.date">{{ release.date.replaceAll('-', '.') }}</time><span>{{ release.label }}</span><span class="hs-status" :class="{ 'hs-status--review': release.status.includes('待') }">{{ release.status }}</span></div>
            <div class="hs-release-body"><h3>{{ release.title }}</h3><p>{{ release.intro }}</p>
              <ul><li v-for="[title, text] in release.items" :key="title"><strong>{{ title }}</strong><span>{{ text }}</span></li></ul>
            </div>
          </article>
        </div>
      </section>

      <section id="hs-guide" class="hs-block hs-guide" aria-labelledby="hs-guide-title">
        <div class="hs-section-heading"><div><p class="hs-eyebrow">FIELD GUIDE</p><h2 id="hs-guide-title">找到入口，然后动手。</h2><p>从第一次使用，到理解模型记录与安排任务。</p></div><a href="/hscode/guide.html" class="text-link">产品文档网页版 ↗</a></div>
        <div class="hs-guide-list">
          <details v-for="(guide, index) in hscodeGuides" :key="guide.id" :open="index === 0">
            <summary><span class="hs-guide-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span><span><strong>{{ guide.title }}</strong><small>{{ guide.hint }}</small></span></summary>
            <div class="hs-guide-content"><ol><li v-for="step in guide.steps" :key="step">{{ step }}</li></ol><p class="hs-guide-note">{{ guide.note }}</p></div>
          </details>
        </div>
        <figure class="hs-document-figure"><button @click="$emit('preview-image', '/hscode/file-viewer.png', 'HSCode 独立文件查看器：文件树跟随文档目录，Markdown 显示中文路径下的相对图片（隔离演示环境）')" aria-label="放大独立文件查看器截图"><img src="/hscode/file-viewer.png" alt="右侧独立文件查看器展示 Markdown、中文路径图片和文档目录下的文件树" width="1440" height="900" loading="lazy" /></button><figcaption><strong>文件与工程，各归其位。</strong><span>右侧打开独立文档，文件树跟随它的目录。示例为合成文档，点击可放大。</span></figcaption></figure>
      </section>

      <section id="hs-faq" class="hs-block" aria-labelledby="hs-faq-title">
        <div class="hs-section-heading"><div><p class="hs-eyebrow">A LITTLE CLARITY</p><h2 id="hs-faq-title">把容易混淆的地方讲清楚。</h2><p>关于记录、上下文、数据迁移与隐私。</p></div></div>
        <div class="hs-faq"><details v-for="[question, answer] in hscodeFaqs" :key="question"><summary>{{ question }}</summary><p>{{ answer }}</p></details></div>
      </section>

      <section id="hs-documents" class="hs-block hs-documents" aria-labelledby="hs-documents-title">
        <div class="hs-section-heading"><div><p class="hs-eyebrow">KEEP THESE CLOSE</p><h2 id="hs-documents-title">文档，都放在这里。</h2><p>应用内两份 HTML 帮助文档的公开网页版，随时可以分享。</p></div></div>
        <div class="hs-doc-links"><a href="/hscode/guide.html"><span>使用前，从这里开始</span><strong>HSCode 产品文档 <span aria-hidden="true">↗</span></strong><p>快速上手、模型配置、核心功能与隐私说明。</p></a><a href="/hscode/updates.html"><span>了解每一项变化</span><strong>HSCode 更新内容 <span aria-hidden="true">↗</span></strong><p>一项功能一句话，按日期核对当前交付与历史改进。</p></a></div>
        <p class="hs-doc-note">文档基于应用内 HTML 与开发台账整理，不包含私人数据、内部路径或安装包。网页更新不代表客户端自动升级。</p>
      </section>

      <footer class="hs-footer"><RouterLink to="/my-projects">← 返回我的项目</RouterLink><span>HSCode / 桌面 Agent 工作台</span><a href="#/my-projects/hscode?section=overview">回到顶部 ↑</a></footer>
    </div>
  </main>
</template>

<style scoped>
.hs-page { --hs-blue: #1769aa; --hs-green: #157c68; --hs-edge: #b9d5e1; --hs-surface: #f8fcff; padding-block: 28px 0; background: radial-gradient(ellipse 65% 650px at 0 0, #d5edffb3, transparent), radial-gradient(ellipse 55% 500px at 100% 2%, #d6f3e9b3, transparent); }
.hs-page :where(section[id]) { scroll-margin-top: 50px; }
.hs-breadcrumb { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; font-size: .75rem; color: var(--muted); margin-bottom: 28px; }
.hs-breadcrumb a { color: var(--link); min-height: 32px; display: inline-flex; align-items: center; }
.hs-hero { position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; align-items: center; border: 1px solid var(--hs-edge); border-radius: 26px; padding: 52px 46px; background: linear-gradient(120deg, #f4fbff, #ebf7ff 55%, #e5f5ed); box-shadow: 0 18px 60px #247b9e0d, inset 0 1px 0 #fff; }
.hs-hero-grid { position: absolute; z-index: -1; inset: 0; background-image: linear-gradient(#1685ac0c 1px, transparent 1px), linear-gradient(90deg, #1685ac0c 1px, transparent 1px); background-size: 36px 36px; mask-image: linear-gradient(90deg, transparent 10%, black); }
.hs-eyebrow { display: flex; align-items: center; gap: 9px; color: var(--hs-blue); font: 500 .68rem/1.5 var(--font-mono); letter-spacing: .12em; }
.hs-signal { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #189b80; box-shadow: 0 0 0 4px #189b8014; flex-shrink: 0; }
.hs-hero h1 { margin-top: 20px; font-size: clamp(2.5rem, 1.6rem + 3vw, 4.75rem); letter-spacing: -.065em; line-height: 1.13; font-weight: 650; color: #174869; }
.hs-hero h1 > span { display: block; margin-top: 15px; font-size: clamp(1.25rem, 1rem + 1vw, 1.9rem); letter-spacing: -.04em; color: #293f50; line-height: 1.5; }
.hs-lead { margin-top: 20px; font-size: .88rem; line-height: 1.95; color: #4e6675; }
.hs-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 29px; }
.hs-hero-actions a { display: inline-flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 46px; padding: 10px 20px; border-radius: 9px; font-size: .8rem; }
.hs-primary { background: #1769aa; color: white; box-shadow: 0 6px 16px #1769aa20; }
.hs-primary:hover { background: #105488; }
.hs-secondary { border: 1px solid #b2ccdc; background: #ffffffb3; color: #285675; }
.hs-secondary:hover { background: white; border-color: #1769aa; }
.hs-edition { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; color: #5b7280; font-size: .65rem; }
.hs-map { min-width: 0; padding: 26px; border-radius: 18px; border: 1px solid #9fcaba; background: #ffffffc9; box-shadow: 0 12px 30px #22786e0b, inset 0 1px 0 #fff; transform: rotate(-1deg); }
.hs-map-head { display: flex; gap: 12px; align-items: center; font-size: .85rem; font-weight: 600; color: #255765; }
.hs-mark { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 12px; background: linear-gradient(145deg, #d8efff, #ddf5e8); border: 1px solid #9fcacb; color: #237e98; font: 700 1.9rem/1 var(--font-mono); flex-shrink: 0; }
.hs-map-head small { display: block; font-size: .65rem; color: #637b80; font-weight: 400; margin-top: 3px; }
.hs-task { margin-top: 24px; border: 1px solid #c6dce5; background: #eef7fc; border-radius: 10px; padding: 13px 16px; }
.hs-task > span { color: #446c81; font-size: .65rem; }
.hs-task p { font-size: .78rem; color: #294b60; margin-top: 4px; }
.hs-flow { display: flex; flex-direction: column; align-items: center; color: #4f7d81; font-size: .65rem; padding: 12px 0 8px; }
.hs-tool-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
.hs-tool-row > span { text-align: center; padding: 10px 1px; border: 1px solid #acd3c4; background: #edf8f2; border-radius: 7px; color: #386b5d; font-size: .7rem; }
.hs-map-foot { display: flex; justify-content: center; align-items: center; gap: 9px; margin-top: 24px; font-size: .6rem; color: #54776b; }
.hs-intro-note { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px 22px; padding: 18px 4px 24px; font-size: .7rem; color: var(--muted); }
.hs-intro-note strong { font-weight: 500; color: var(--text-secondary); }
.hs-toc { position: sticky; top: 94px; z-index: 10; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px; padding: 6px; background: #f8fcfff5; backdrop-filter: blur(12px); border: 1px solid var(--hs-edge); border-radius: 12px; box-shadow: 0 6px 20px #26698508; }
.hs-toc a { display: flex; align-items: center; justify-content: center; padding: 9px 17px; min-height: 44px; border-radius: 7px; font-size: .8rem; color: #506c7f; flex: 1 0 auto; }
.hs-toc a:hover, .hs-toc a[aria-current] { color: var(--hs-blue); background: #e6f2fc; }
.hs-capabilities { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-block: 30px; }
.hs-capabilities article { display: flex; align-items: start; gap: 13px; padding: 12px 8px; min-width: 0; }
.hs-cap-icon { color: var(--hs-blue); font: 1.6rem/1.4 var(--font-mono); }
.hs-capabilities h2 { font-size: .95rem; font-weight: 600; letter-spacing: -.02em; }
.hs-capabilities p { font-size: .75rem; margin-top: 6px; line-height: 1.9; }
.hs-showcase { padding: 12px 12px 0; border: 1px solid var(--hs-edge); background: #f6fbff; border-radius: 18px; box-shadow: 0 14px 40px #2a779014; }
.hs-figure-top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 4px 8px 14px; color: #517086; font-size: .65rem; }
.hs-showcase button, .hs-document-figure button { display: block; width: 100%; padding: 0; border: 1px solid #c6d7e4; border-radius: 10px; overflow: hidden; cursor: zoom-in; background: #e5eff5; }
.hs-showcase img, .hs-document-figure img { width: 100%; height: auto; aspect-ratio: 1440 / 850; object-fit: contain; }
.hs-showcase figcaption { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 12px; padding: 14px 8px; font-size: .65rem; color: var(--muted); }
.hs-showcase figcaption > span { color: var(--hs-blue); white-space: nowrap; }
.hs-block { margin-top: 62px; }
.hs-section-heading { display: flex; align-items: end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 26px; }
.hs-section-heading h2 { font-size: clamp(1.35rem, 1rem + 1.1vw, 2rem); line-height: 1.5; margin-top: 10px; letter-spacing: -.04em; }
.hs-section-heading > div > p:last-child { margin-top: 9px; font-size: .8rem; }
.hs-section-heading > a { font-size: .75rem; min-height: 44px; }
.hs-release-list { border-top: 1px solid var(--hs-edge); }
.hs-release { display: grid; grid-template-columns: 185px minmax(0, 1fr); gap: 35px; padding: 30px 0; border-bottom: 1px solid var(--hs-edge); }
.hs-release-meta { display: flex; flex-direction: column; align-items: start; gap: 8px; padding-top: 3px; }
.hs-release-meta time { color: var(--hs-blue); font: .85rem/1.8 var(--font-mono); }
.hs-release-meta > span:not(.hs-status) { color: var(--text-secondary); font-size: .7rem; }
.hs-status { border: 1px solid #aecdc1; border-radius: 5px; padding: 2px 7px; background: #e7f4ed; color: #386f59; font-size: .6rem; }
.hs-status--review { background: #fff2d9; border-color: #d9c39a; color: #795723; }
.hs-release-body { min-width: 0; }
.hs-release h3 { font-size: 1.05rem; font-weight: 600; letter-spacing: -.02em; }
.hs-release-body > p { font-size: .78rem; margin-top: 9px; }
.hs-release ul { list-style: none; padding: 0; margin-top: 18px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 24px; }
.hs-release li { padding-block: 12px; border-top: 1px solid #bbd1dd80; font-size: .85rem; }
.hs-release li strong { display: block; color: var(--text); font-weight: 550; margin-bottom: 3px; }
.hs-release li > span { color: var(--text-secondary); line-height: 1.9; }
.hs-guide { border: 1px solid var(--hs-edge); border-radius: 22px; padding: 34px; background: linear-gradient(120deg, #edf7ff, #f7fcff 55%, #edf8f2); }
.hs-guide-list { border-top: 1px solid #b7d1de; }
.hs-guide-list details { border-bottom: 1px solid #b7d1de; }
.hs-guide-list summary { position: relative; padding: 19px 0 19px 42px; color: var(--text); }
.hs-guide-list summary::marker { color: var(--hs-blue); }
.hs-guide-number { position: absolute; left: 0; top: 23px; font: .65rem/1.7 var(--font-mono); color: #6b8e9f; }
.hs-guide-list summary > span:last-child { display: inline; }
.hs-guide-list summary strong { font-size: .9rem; font-weight: 550; }
.hs-guide-list summary small { display: block; font-size: .65rem; margin-top: 4px; padding-left: 14px; color: var(--muted); }
.hs-guide-content { padding: 0 0 20px 42px; }
.hs-guide-content ol { padding-left: 20px; margin-block: 0; font-size: .875rem; color: var(--text-secondary); }
.hs-guide-content li { padding-left: 5px; margin-bottom: 12px; }
.hs-guide-content li::marker { color: var(--hs-blue); font-family: var(--font-mono); }
.hs-guide-note { border-left: 2px solid #64b39a; background: #e1f2e9; border-radius: 0 5px 5px 0; padding: 12px 16px; margin-top: 16px; font-size: .75rem; color: #335e50; }
.hs-document-figure { margin-top: 28px; display: grid; grid-template-columns: 1.45fr 1fr; gap: 24px; align-items: center; }
.hs-document-figure img { aspect-ratio: 1440 / 900; }
.hs-document-figure figcaption { font-size: .75rem; color: var(--muted); }
.hs-document-figure figcaption strong { display: block; font-size: 1rem; color: var(--text); font-weight: 550; margin-bottom: 8px; }
.hs-faq details { border-top: 1px solid var(--hs-edge); }
.hs-faq details:last-child { border-bottom: 1px solid var(--hs-edge); }
.hs-faq summary { padding: 20px 0; font-size: .87rem; color: var(--text); }
.hs-faq summary::marker { color: var(--hs-blue); }
.hs-faq p { max-width: 840px; padding: 0 0 22px 18px; font-size: .875rem; }
.hs-doc-links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.hs-doc-links > a { min-width: 0; border: 1px solid var(--hs-edge); border-radius: 14px; padding: 24px; background: linear-gradient(115deg, #f3faff, #eaf7f0); transition: border-color .2s, transform .2s; }
.hs-doc-links > a:hover { border-color: #4a9db1; transform: translateY(-3px); }
.hs-doc-links > a > span { font-size: .65rem; color: var(--hs-green); }
.hs-doc-links strong { display: flex; justify-content: space-between; gap: 12px; font-size: 1.2rem; font-weight: 550; margin-block: 10px; }
.hs-doc-links p { font-size: .75rem; }
.hs-doc-note { font-size: .68rem; color: var(--muted); margin-top: 18px; }
.hs-footer { margin-top: 50px; padding-block: 24px 32px; border-top: 1px solid var(--hs-edge); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px 22px; font-size: .7rem; color: var(--muted); }
.hs-footer a { color: var(--link); min-height: 32px; display: inline-flex; align-items: center; }
[data-theme='dark'] .hs-page { --hs-blue: #94cbed; --hs-green: #a2dbbd; --hs-edge: #46626d; background: #1b282d; }
[data-theme='dark'] .hs-hero, [data-theme='dark'] .hs-guide, [data-theme='dark'] .hs-doc-links > a { background: linear-gradient(120deg, #233744, #263e36); box-shadow: none; }
[data-theme='dark'] .hs-hero h1, [data-theme='dark'] .hs-hero h1 > span { color: #d1eafb; }
[data-theme='dark'] .hs-lead, [data-theme='dark'] .hs-edition { color: #b2c6cd; }
[data-theme='dark'] .hs-toc, [data-theme='dark'] .hs-showcase { background: #253740; }
[data-theme='dark'] .hs-toc a { color: #b1d2df; }
[data-theme='dark'] .hs-toc a[aria-current], [data-theme='dark'] .hs-toc a:hover { background: #334d5b; }
[data-theme='dark'] .hs-guide-note { background: #2a483b; color: #c0dfcf; }
[data-theme='dark'] .hs-secondary { background: #314954; color: #d2e7f3; }
[data-theme='dark'] .hs-figure-top { color: #afcbd9; }
@media (max-width: 1050px) {
  .hs-hero { padding: 34px; gap: 28px; }
  .hs-map { padding: 20px; }
  .hs-release { grid-template-columns: 150px minmax(0, 1fr); gap: 24px; }
  .hs-toc { top: 86px; }
}
@media (max-width: 760px) {
  .hs-page { padding-top: 16px; }
  .hs-hero { grid-template-columns: 1fr; padding: 28px 23px; gap: 30px; border-radius: 18px; }
  .hs-map { transform: none; }
  .hs-breadcrumb { margin-bottom: 18px; }
  .hs-toc { position: static; gap: 0; border-radius: 10px; }
  .hs-toc a { padding-inline: 12px; font-size: .75rem; }
  .hs-page :where(section[id]) { scroll-margin-top: 5px; }
  .hs-capabilities { grid-template-columns: 1fr; gap: 3px; margin-block: 20px; }
  .hs-capabilities article { padding: 13px 8px; border-bottom: 1px solid #b9d5e180; }
  .hs-capabilities article:last-child { border: 0; }
  .hs-showcase { padding: 8px 8px 0; border-radius: 13px; }
  .hs-figure-top { font-size: .6rem; }
  .hs-block { margin-top: 42px; }
  .hs-release { grid-template-columns: 1fr; gap: 14px; padding-block: 25px; }
  .hs-release-meta { flex-direction: row; flex-wrap: wrap; gap: 8px 12px; align-items: center; }
  .hs-release-meta time { font-size: .75rem; }
  .hs-release ul { grid-template-columns: 1fr; gap: 0; }
  .hs-release li { padding-block: 12px; }
  .hs-guide { padding: 24px 18px; border-radius: 16px; }
  .hs-guide-list summary { padding-left: 30px; }
  .hs-guide-list summary strong { font-size: .85rem; }
  .hs-guide-content { padding-left: 5px; }
  .hs-document-figure { grid-template-columns: 1fr; gap: 14px; }
  .hs-doc-links { grid-template-columns: 1fr; gap: 12px; }
  .hs-doc-links > a { padding: 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .hs-doc-links > a { transition: none; }
  .hs-doc-links > a:hover { transform: none; }
}
</style>
