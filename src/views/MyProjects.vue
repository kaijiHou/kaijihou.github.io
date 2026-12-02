<script setup>
import { onMounted, onUnmounted } from 'vue'
import { software } from '../content/software'

onMounted(() => {
  document.title = '我的项目 — 软件与工具 | Kaiji Hou'
  window.scrollTo({ top: 0, behavior: 'instant' })
})
onUnmounted(() => { document.title = '侯开纪 — 个人主页 | Kaiji Hou' })
</script>

<template>
  <main id="my-projects-main" class="lab" tabindex="-1">
    <div class="lab-atmosphere" aria-hidden="true"><div class="lab-grid"></div><div class="lab-beam"></div><div class="lab-orbit lab-orbit--one"></div><div class="lab-orbit lab-orbit--two"></div><div class="lab-cross lab-cross--one">+</div><div class="lab-cross lab-cross--two">+</div></div>
    <div class="page-width lab-inner">
      <div class="lab-breadcrumb"><RouterLink to="/">← 返回主页</RouterLink><span>KAIPLAY / SOFTWARE LAB</span></div>
      <header class="lab-heading">
        <div><p class="lab-kicker"><span aria-hidden="true"></span> IDEAS INTO REALITY</p><h1>我的项目<span>想法不止于想法。</span></h1><p class="lab-intro">写成代码，做成工具。<br />这里是我持续构建的软件，以及它们如何工作的记录。</p></div>
        <div class="lab-sculpture" aria-hidden="true">
          <svg viewBox="0 0 420 340" fill="none">
            <defs><linearGradient id="lab-ring"><stop stop-color="#1984bf"/><stop offset=".5" stop-color="#45d7c1"/><stop offset="1" stop-color="#1984bf"/></linearGradient><linearGradient id="lab-metal" x1="130" y1="85" x2="280" y2="230" gradientUnits="userSpaceOnUse"><stop stop-color="#fff"/><stop offset=".3" stop-color="#b8edff"/><stop offset=".55" stop-color="#269ed3"/><stop offset=".8" stop-color="#b0f5df"/><stop offset="1" stop-color="#3382b1"/></linearGradient></defs>
            <ellipse cx="210" cy="276" rx="128" ry="19" fill="#38aecd" opacity=".08"/>
            <g stroke="url(#lab-ring)"><ellipse cx="210" cy="168" rx="183" ry="97" transform="rotate(-24 210 168)" opacity=".3"/><ellipse cx="210" cy="168" rx="164" ry="126" transform="rotate(37 210 168)" stroke-dasharray="3 10" opacity=".5"/><ellipse class="lab-ring-flow" cx="210" cy="168" rx="183" ry="97" transform="rotate(-24 210 168)" stroke-dasharray="90 820" stroke-width="3"/><path d="M36 168h48m252 0h48M210 24v35m0 216v35" opacity=".4"/></g>
            <g class="lab-hologram"><path d="M146 91h35v62h58V91h35v151h-35v-61h-58v61h-35Z" transform="translate(7 8)" fill="#137eac" opacity=".2"/><path d="M146 91h35v62h58V91h35v151h-35v-61h-58v61h-35Z" fill="url(#lab-metal)" stroke="#6ab8d1" stroke-width="1.2"/><path d="M150 95h26v61m67-61h26v144" stroke="#fff" opacity=".9"/></g>
            <g fill="#eafbff" stroke="#1b9eae"><circle cx="51" cy="202" r="5"/><circle cx="367" cy="132" r="5"/><circle cx="290" cy="52" r="4"/></g>
          </svg>
          <span class="lab-float-tag lab-float-tag--one">BUILD</span><span class="lab-float-tag lab-float-tag--two">EXPLORE</span><span class="lab-sculpture-caption">从想法，到可以使用的软件</span>
        </div>
      </header>

      <div class="lab-index"><span><i aria-hidden="true"></i> 软件展台</span><span>{{ String(software.length).padStart(2, '0') }} 个项目 · 点击进入介绍</span></div>

      <div class="lab-projects" aria-label="软件项目列表">
        <RouterLink v-for="(item, index) in software" :key="item.path" :to="item.path" :data-tone="item.tone" class="lab-project-link">
          <article class="lab-project">
            <div class="lab-project-visual" aria-hidden="true"><div class="lab-refraction"></div><span class="lab-visual-code">{{ item.visualLabel || 'H / WORKSPACE' }}</span><div class="lab-screen"><div class="lab-screen-bar"><span></span><span></span><span></span><small>{{ item.name }} / DESKTOP</small></div><img :src="item.image" alt="" width="1440" height="850" :loading="index === 0 ? undefined : 'lazy'" /></div><span class="lab-visual-chip">{{ item.visualTag || 'AGENT × TOOLS' }}</span></div>
            <header><p class="lab-project-category">{{ item.category }}</p><h2>{{ item.name }}<span aria-hidden="true">↗</span></h2></header>
            <div class="lab-project-description"><p>{{ item.summary }}</p><ul aria-label="项目功能"><li v-for="feature in item.features" :key="feature">{{ feature }}</li></ul></div>
            <footer><span>查看介绍与使用指南</span><span class="lab-entry-arrow" aria-hidden="true">→</span></footer>
          </article>
        </RouterLink>
      </div>
      <div class="lab-bottom"><span>持续构建，持续打磨。</span><span>每个软件，都有自己的入口与故事。</span><span aria-hidden="true">BUILD · LEARN · REPEAT</span></div>
    </div>
  </main>
</template>

<style scoped>
.lab { position: relative; isolation: isolate; overflow: clip; min-height: calc(100dvh - 82px); background: linear-gradient(130deg, #e9f5ff, #e5eff8 48%, #e6f7ef); padding-block: 28px 50px; --lab-ink: #1b5274; --lab-line: #99c8d9; --gradient-space: ; }
.lab-atmosphere { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; }
.lab-grid { position: absolute; inset: 0; background-image: linear-gradient(#278fb010 1px, transparent 1px), linear-gradient(90deg,#278fb010 1px,transparent 1px); background-size: 48px 48px; mask-image: linear-gradient(120deg,#000,transparent 50%,#000); animation: lab-grid-drift 28s linear infinite; }
.lab-beam { position: absolute; left: -15%; top: -30%; width: 130%; height: 90%; background: conic-gradient(from 30deg at 70% 30%, transparent, #51dcd21c, transparent 25%); filter: blur(12px); animation: lab-beam-turn 22s linear infinite; }
.lab-orbit { position: absolute; width: 1300px; height: 700px; border: 1px solid #57b2ce25; border-radius: 50%; transform: rotate(-28deg); }
.lab-orbit--one { top: -500px; left: 25%; box-shadow: 0 0 0 45px #57b2ce07, 0 0 0 90px #57b2ce05; }
.lab-orbit--two { top: 400px; right: 50%; border-style: dashed; }
.lab-cross { position: absolute; color: #218eae; opacity: .5; font: 2rem var(--font-mono); }
.lab-cross--one { top: 130px; left: 4%; }.lab-cross--two { top: 690px; right: 4%; }
.lab-breadcrumb { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; color: var(--muted); font: .65rem/2 var(--font-mono); }
.lab-breadcrumb a { color: var(--link); font-family: var(--font); padding-block: 5px; }
.lab-heading { display: grid; grid-template-columns: 1.15fr 1fr; gap: 30px; align-items: center; padding-block: 38px 40px; }
.lab-kicker { display: flex; align-items: center; gap: 10px; color: #218b9e; font: .65rem/1.8 var(--font-mono); letter-spacing: .18em; }
.lab-kicker > span { width: 6px; height: 6px; background: #1eae90; border-radius: 50%; box-shadow: 0 0 0 5px #1eae9012; }
.lab-heading h1 { font-size: clamp(2.5rem, 1.5rem + 3.5vw, 4.5rem); line-height: 1.3; margin-top: 16px; font-weight: 650; letter-spacing: -.055em; color: var(--lab-ink); }
.lab-heading h1 > span { display: block; font-size: clamp(1.35rem, 1rem + 1.2vw, 2.1rem); margin-top: 15px; background: linear-gradient(100deg,#2676ab,#178d7d,#2676ab); background-size: 200% 100%; background-clip: text; color: transparent; animation: lab-title-shift 8s ease-in-out infinite alternate; }
.lab-intro { margin-top: 24px; line-height: 2; font-size: .88rem; max-width: 490px; }
.lab-sculpture { position: relative; width: min(100%,420px); justify-self: end; }
.lab-sculpture svg { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 28px #248fb32b); }
.lab-hologram { animation: lab-hover 6s ease-in-out infinite; }
.lab-ring-flow { animation: lab-ring-trace 9s linear infinite; }
.lab-float-tag { position: absolute; border: 1px solid #91becd; background: #f6ffffc9; backdrop-filter: blur(8px); border-radius: 5px; padding: 5px 10px; color: #307c95; font: .6rem/1.8 var(--font-mono); letter-spacing: .15em; box-shadow: 0 6px 16px #24789512; }
.lab-float-tag--one { left: 1%; top: 25%; animation: lab-hover 7s ease-in-out infinite; }.lab-float-tag--two { right: 0; top: 63%; animation: lab-hover 7s -3s ease-in-out infinite; }
.lab-sculpture-caption { display: block; text-align: center; color: #537b8e; font-size: .65rem; letter-spacing: .12em; margin-top: -12px; }
.lab-index { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; border-top: 1px solid var(--lab-line); padding-block: 18px 22px; color: #466b80; font-size: .75rem; }
.lab-index > span:first-child { display: flex; align-items: center; gap: 9px; font-weight: 550; color: var(--lab-ink); }.lab-index i { width: 6px; height: 6px; border: 1px solid #299caa; transform: rotate(45deg); }
.lab-projects { display: grid; gap: 28px; }
.lab-project-link { display: block; border-radius: 22px; container-type: inline-size; transition: transform .4s ease, filter .4s ease; }

@supports (background: linear-gradient(135deg in oklab, white, black)) { .lab { --gradient-space: in oklab; } }
/* A pale glass surface keeps copy readable; chromatic light stays behind the preview. */
.lab-project-link { --project-base: #f9fbff; --project-wash: #eaf1ff; --project-stage: #e6efff; --project-glow: #5897ff; --project-flare: #65eed0; --project-accent: #244c7b; --project-heading: #233b57; --project-line: #b2c8e2; --project-copy: #43536a; --flow-offset: 0s; }
.lab-project-link[data-tone='coral'] { --project-base: #fffcfa; --project-wash: #fbefec; --project-stage: #f9efec; --project-glow: #ff9b80; --project-flare: #9ce6dd; --project-accent: #705044; --project-heading: #523f39; --project-line: #d9bfb4; --flow-offset: -5s; }
.lab-project-link[data-tone='mint'] { --project-base: #f7fcfb; --project-wash: #e8f5f2; --project-stage: #e6f4ef; --project-glow: #4edbbb; --project-flare: #a9ceff; --project-accent: #2b6058; --project-heading: #284c46; --project-line: #adcec6; --flow-offset: -9s; }
.lab-project-link[data-tone='amber'] { --project-base: #fffdf6; --project-wash: #f6f2e7; --project-stage: #f7f1e4; --project-glow: #f6ce72; --project-flare: #a2cfff; --project-accent: #6c5531; --project-heading: #51452e; --project-line: #d3c6a6; --flow-offset: -13s; }
.lab-project { position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: minmax(0,1.25fr) minmax(0,1fr); grid-template-rows: auto 1fr auto; border: 1px solid transparent; border-radius: 22px; background: linear-gradient(118deg var(--gradient-space),var(--project-base),var(--project-wash)) padding-box, linear-gradient(125deg var(--gradient-space),#fff,var(--project-glow) 24%,#fff 48%,var(--project-flare) 76%,#fff) border-box; box-shadow: 0 20px 48px #314e6e12, 0 3px 8px #314e6e07, inset 0 1px 0 #fff; }
.lab-project::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(ellipse at 100% 100% var(--gradient-space),color-mix(in oklab,var(--project-flare),transparent 82%),transparent 55%); }
.lab-project::after { content: ''; position: absolute; z-index: -1; inset: 0; background: linear-gradient(115deg var(--gradient-space),transparent 25%,#ffffff85 49%,transparent 66%); transform: translateX(-140%); transition: transform .9s ease; pointer-events: none; }
.lab-project-visual { position: relative; isolation: isolate; overflow: hidden; grid-column: 1; grid-row: 1 / 4; min-width: 0; min-height: 345px; display: grid; align-content: center; padding: 58px 38px; border-right: 1px solid color-mix(in oklab,var(--project-line),transparent 45%); background: var(--project-stage); }
.lab-project-visual::after { content: ''; position: absolute; z-index: -1; inset: -40%; pointer-events: none; background: linear-gradient(128deg var(--gradient-space),transparent 37%,#ffffff80 38%,#ffffff18 43%,transparent 44%,transparent 57%,#ffffffa6 57.3%,transparent 57.8%); transform: rotate(-8deg); }
.lab-refraction { position: absolute; inset: -28%; z-index: -2; pointer-events: none; background: radial-gradient(ellipse at 15% 25% var(--gradient-space),var(--project-glow),transparent 55%),radial-gradient(ellipse at 85% 75% var(--gradient-space),var(--project-flare),transparent 52%),radial-gradient(ellipse at 80% 5% var(--gradient-space),#ffffffc9,transparent 50%); opacity: .82; animation: lab-refraction-flow 18s var(--flow-offset) ease-in-out infinite alternate; }
.lab-visual-code { position: absolute; left: 25px; top: 22px; font: .6rem/1.8 var(--font-mono); letter-spacing: .16em; color: var(--project-accent); padding: 3px 8px; border-radius: 5px; background: color-mix(in oklab,var(--project-base),transparent 14%); }
.lab-screen { position: relative; border: 1px solid var(--project-line); border-radius: 10px; overflow: hidden; background: var(--project-base); box-shadow: 0 24px 45px #23364b2b, 0 5px 12px #23364b16, inset 0 1px 0 #ffffffd9; transform: perspective(800px) rotateY(9deg) rotateX(4deg) rotateZ(-3deg); transition: transform .5s ease; }
.lab-screen-bar { display: flex; align-items: center; gap: 4px; height: 23px; padding-inline: 10px; background: color-mix(in oklab,var(--project-base),transparent 10%); }.lab-screen-bar > span { width: 4px; height: 4px; border-radius: 50%; background: var(--project-line); }.lab-screen-bar small { margin-left: auto; font: .45rem var(--font-mono); color: var(--project-accent); }
.lab-screen img { width: 100%; height: auto; aspect-ratio: 1440/850; }
.lab-visual-chip { position: absolute; right: 24px; bottom: 21px; font: .55rem/1.8 var(--font-mono); letter-spacing: .15em; padding: 5px 10px; border: 1px solid var(--project-line); border-radius: 8px; color: var(--project-accent); background: color-mix(in oklab,var(--project-base),transparent 12%); backdrop-filter: blur(10px); box-shadow: 0 3px 12px #223b5310, inset 0 1px 0 #ffffffb3; }
.lab-project header { padding: 32px 32px 0; }.lab-project-category { color: var(--project-accent); font-size: .7rem; }.lab-project h2 { display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: clamp(1.8rem,1.5rem + 1vw,2.6rem); color: var(--project-heading); font-weight: 600; margin-top: 4px; }.lab-project h2 > span { font-size: 1.6rem; color: var(--project-accent); transition: transform .35s; }
.lab-project-description { padding: 12px 32px 20px; }.lab-project-description > p { color: var(--project-copy); font-size: .87rem; line-height: 1.95; }.lab-project-description ul { display: flex; flex-wrap: wrap; gap: 7px; list-style: none; padding: 0; margin-top: 18px; }.lab-project-description li { font-size: .62rem; color: var(--project-accent); border: 1px solid var(--project-line); border-radius: 7px; padding: 4px 8px; background: color-mix(in oklab,var(--project-base),transparent 16%); box-shadow: inset 0 1px 0 #ffffff80; }
.lab-project footer { margin: 0 32px 26px; padding-top: 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid var(--project-line); color: var(--project-accent); font-size: .78rem; }.lab-entry-arrow { display: grid; place-items: center; height: 34px; width: 34px; border-radius: 50%; background: linear-gradient(135deg var(--gradient-space),var(--project-base),color-mix(in oklab,var(--project-flare),var(--project-base) 80%)); border: 1px solid var(--project-line); transition: transform .35s,background .35s; }
.lab-project-link:focus-visible { outline: 3px solid var(--project-accent); outline-offset: 6px; }
.lab-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 24px; margin-top: 35px; font-size: .7rem; color: #587d8f; }.lab-bottom > span:last-child { font: .6rem/2 var(--font-mono); letter-spacing: .12em; }
@container (max-width: 700px) {
  .lab-project { grid-template-columns: 1fr; }
  .lab-project-visual { grid-row: auto; grid-column: auto; min-height: 0; padding: 48px 28px; border-right: 0; border-bottom: 1px solid var(--project-line); }
  .lab-project header { padding: 24px 24px 0; }.lab-project-description { padding: 12px 24px 20px; }.lab-project footer { margin-inline: 24px; }
}
@media (hover: hover) {
  .lab-project-link:hover { transform: translateY(-5px); filter: drop-shadow(0 12px 20px #3b92ab1a); }
  .lab-project-link:hover .lab-project::after { transform: translateX(140%); }.lab-project-link:hover .lab-screen { transform: perspective(800px) rotateY(0) rotateX(0) rotateZ(-1deg); }.lab-project-link:hover h2 > span { transform: translate(3px,-3px); }.lab-project-link:hover .lab-entry-arrow { transform: translateX(4px); background: var(--project-stage); }
}
[data-theme='dark'] .lab { --lab-ink: #c3e7f8; --lab-line: #4c7587; background: linear-gradient(120deg,#203342,#223a34); }
[data-theme='dark'] .lab-project-link { --project-base: #24384d; --project-wash: #203044; --project-stage: #263d58; --project-glow: #3579d4; --project-flare: #3ac9b0; --project-accent: #aad2ff; --project-heading: #e0eeff; --project-line: #6688ac; --project-copy: #d4dce6; }
[data-theme='dark'] .lab-project-link[data-tone='coral'] { --project-base: #45312e; --project-wash: #382928; --project-stage: #433330; --project-glow: #c97d64; --project-flare: #67b6ae; --project-accent: #ffc3aa; --project-heading: #ffe6db; --project-line: #ac7c6b; }
[data-theme='dark'] .lab-project-link[data-tone='mint'] { --project-base: #263e34; --project-wash: #20352e; --project-stage: #273f38; --project-glow: #32a58a; --project-flare: #548ec4; --project-accent: #a2e7c5; --project-heading: #dbf5e9; --project-line: #6b9c86; }
[data-theme='dark'] .lab-project-link[data-tone='amber'] { --project-base: #443b29; --project-wash: #362e23; --project-stage: #443c2c; --project-glow: #b69954; --project-flare: #598fb8; --project-accent: #f6d38b; --project-heading: #fff0cd; --project-line: #ac935e; }
[data-theme='dark'] .lab-intro, [data-theme='dark'] .lab-bottom, [data-theme='dark'] .lab-index { color: #adcad3; }
[data-theme='dark'] .lab-heading h1 > span { background-image: linear-gradient(100deg,#94d8f6,#95dec5,#94d8f6); }
[data-theme='dark'] .lab-kicker { color: #8cdac9; }
@media (forced-colors: active) { .lab .lab-project-link[data-tone] { --project-accent: LinkText; --project-heading: CanvasText; --project-copy: CanvasText; --project-line: CanvasText; --project-base: Canvas; --project-wash: Canvas; --project-stage: Canvas; }.lab-project, .lab-project-visual { background: Canvas; border-color: CanvasText; }.lab-refraction, .lab-project::before, .lab-project::after, .lab-project-visual::after { display: none; } }
@media (max-width:760px) { .lab { padding-top: 18px; }.lab-heading { grid-template-columns: 1fr; gap: 10px; padding-block: 28px; }.lab-sculpture { width: min(100%,310px); justify-self: center; }.lab-intro { font-size: .85rem; }.lab-sculpture-caption { font-size: .6rem; }.lab-heading h1 { font-size: 2.7rem; }.lab-heading h1 > span { font-size: 1.5rem; }.lab-project, .lab-project-link { border-radius: 17px; }.lab-index { font-size: .7rem; } }
@keyframes lab-refraction-flow { from { transform: translate(-5%,-3%) rotate(-12deg) scale(1.05); } to { transform: translate(6%,4%) rotate(18deg) scale(1.13); } }
@keyframes lab-grid-drift { to { background-position: 48px 48px; } }
@keyframes lab-beam-turn { to { transform: rotate(360deg); } }
@keyframes lab-hover { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
@keyframes lab-ring-trace { to { stroke-dashoffset: -910; } }
@keyframes lab-title-shift { to { background-position: 100% 50%; } }
@media (prefers-reduced-motion:reduce) { .lab *, .lab *::before, .lab *::after { animation: none !important; transition: none !important; }.lab-project-link:hover { transform: none; } }
</style>
