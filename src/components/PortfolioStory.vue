<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { PhGlobeHemisphereEast, PhChatsCircle, PhTreeStructure, PhArrowUpRight, PhArrowLeft, PhArrowRight, PhArrowsOutSimple, PhArrowUp, PhGraph, PhCube, PhStack, PhChartScatter, PhCpu, PhMapPin, PhBookOpen } from '@phosphor-icons/vue'
import { useRoute, useRouter } from 'vue-router'
import { site } from '../content/site'
import { software } from '../content/software'
import TechOrbit from './TechOrbit.vue'
import Journey from './Journey.vue'
import ResearchScene from './ResearchScene.vue'
import air from '../assets/scenes/air.webp'
import orbit from '../assets/scenes/orbit.webp'
import structure from '../assets/scenes/structure.webp'
import view from '../assets/scenes/view.webp'

import {visits} from '../content/visits'
const emit=defineEmits(['navigate','preview-image','jump'])
const roles = ['武汉研发','北京旷视','北京研搜']
const duties = [
  site.experience[0].areas.map(area=>area.label),
  ['训练编排','自动标注','任务监控','语料治理','文档生成'],
  ['领域问答','语料构建','模型适配','检索增强'],
]
const explanations = [
  '无人机航向变化时，如何在卫星图中定位同一地点？SAAM 对齐跨视角空间特征，DAM 将方向特征排成环，通过门控机制融合相邻方向的信息。',
  '只看屋顶，还是连周围的广场一起看？MCFA 融合不同尺度的邻域特征，再动态调整航拍图与卫星图的对应关系。',
  '换个角度，还能认出同一处建筑细节吗？SPE 在 DINOv2 特征中挖掘有辨识度的局部区域，并通过样本再平衡改善训练。',
  '换个角度，原来被挡住的楼面怎么画？View-Diff 将已知区域投影到新视角，再用几何信息引导扩散模型补全缺失区域。'
]
const focus = ref(null)
const job = ref(0)
const employer = computed(() => site.experience[job.value])
const covers = [
  [air, '航向鲁棒定位'], [orbit, '多尺度特征对齐'],
  [structure, '结构感知增强'], [view, '多视角航拍生成'],
]
const route = useRoute()
const router = useRouter()
const dutyBar=ref(null)
const selectedArea=computed(()=>employer.value.areas?.[focus.value])
function setFocus(index, fromRow=false){
  focus.value=index
  if(employer.value.areas){
    const query={...route.query,section:'experience',duty:selectedArea.value?.id}
    delete query.paper
    delete query.place
    router.replace({query})
  }
  if(fromRow)nextTick(()=>{
    const bar=dutyBar.value
    if(bar?.getBoundingClientRect().top<92)bar.scrollIntoView({block:'start',behavior:'instant'})
    bar?.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
  })
}
function chooseJob(i){
  job.value=i
  focus.value=null
  if(route.query.duty)router.replace({query:{...route.query,duty:undefined}})
}
watch(()=>route.query.duty,id=>{
  const i=site.experience[0].areas.findIndex(a=>a.id===id)
  if(i>=0&&route.query.section==='experience'){
    job.value=0
    focus.value=i
  }else if(job.value===0)focus.value=null
},{immediate:true})
const initial = Number(route.query.paper) - 1
const active = ref(site.publications[initial] ? initial : 0)
function selectPaper(index) {
  active.value = index
  english.value=false;copied.value=''
  router.replace({query:{...route.query,section:'publications',paper:index+1}})
}
const paper = computed(() => site.publications[active.value])
const profile = ref(3), journey=ref(), english=ref(false), copied=ref('')
const summaries=[
 'UAV images of a single site can look very different as the aircraft changes direction. Spatial adaptive alignment brings the aerial and satellite features closer. Circular gating then combines neighboring directions while preserving directional cues. Mean UAV-to-satellite Recall@1 on University-1652 reached 94.63% across three runs.',
 'MCFA combines features from several spatial scales to capture a landmark and its surroundings. Adaptive weighting aligns these features across drone and satellite imagery, helping retrieval when the apparent layout changes.',
 'SPE extracts distinctive local regions from DINOv2 features and aligns them across views. A sample rebalancing strategy addresses the scarcity of satellite images relative to drone views during training.',
 'View-Diff separates viewpoint transformation from completion. One branch projects visible content into a new view. A second uses geometric cues to guide diffusion in unseen regions, while a structure-preserving perceptual loss keeps known content consistent.'
]
const bib=computed(()=>{
 const p=paper.value, article=active.value<2
 const fields={title:'{'+p.title.replace(' (View-Diff)','')+'}',author:p.authors.split(', ').join(' and '),year:p.published||p.year}
 if(article)fields.journal=p.venue.split(' ')[0]
 else fields.booktitle='Pattern Recognition and Computer Vision'
 if(active.value===1)Object.assign(fields,{volume:'25',number:'14'})
 if(p.pages)fields.pages=p.pages
 if(p.doi)fields.doi=p.doi
 if(p.status)fields.note='Accepted'
 return '@'+(article?'article':'inproceedings')+'{'+p.authors.split(',')[0].split(' ').at(-1)+(p.published||p.year)+['Direction','MCFA','SPE','ViewDiff'][active.value]+',\n  '+Object.entries(fields).map(([k,v])=>k+' = {'+v+'}').join(',\n  ')+'\n}'
})
function openAbstract(){copied.value='';english.value=false;abstractDialog.value.showModal()}
async function cite(){
 const data=bib.value
 try{await navigator.clipboard.writeText(data);copied.value='已复制 BibTeX'}
 catch{
   const url=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}))
   const link=document.createElement('a');link.href=url;link.download='paper.bib';link.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
   copied.value='已请求下载 .bib'
 }
}
function explore(id){if(id==='graph')profile.value=3;else journey.value.open(job.value)}
async function jumpPaper(i){await router.replace({query:{...route.query,section:'publications',paper:i+1}});active.value=i;emit('navigate','publications')}
function jumpJob(i){job.value=i;focus.value=null;emit('navigate','experience')}
defineExpose({explore,selectPaper,showCurrentJob:()=>chooseJob(0)})
const specialtyIcons = [PhGraph, PhCube, PhStack, PhChartScatter, PhCpu]
const abstractDialog = ref(null)
const num = n => String(n + 1).padStart(2, '0')
function next(step) {
  selectPaper((active.value + step + site.publications.length) % site.publications.length)
}
let start
function swipe(e) {
  const t=e.changedTouches[0]
  if (!start) return
  const dx=t.clientX-start.clientX
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(t.clientY-start.clientY)*1.6) next(dx<0?1:-1)
  start=null
}
</script>

<template>
<div class="story">
  <section id="experience" class="spread page-width" tabindex="-1" aria-labelledby="experience-title">
    <div class="story-head"><div><small>01　/　EXPERIENCE</small><h2 id="experience-title">工作经历</h2></div><button class="route-line atlas-open" @click="explore('journey')"><PhMapPin/> 城市足迹 <PhArrowUpRight/></button></div>
    <Journey ref="journey" @job="jumpJob" @paper="jumpPaper"/>
    <div class="career">
      <div class="stops" :class="{beijing:job>0}" role="group" aria-label="工作时间线">
        <button v-for="(role,i) in site.experience" :key="role.company" :aria-pressed="job===i" @click="chooseJob(i)">
          <small>{{ role.period.split('（')[0] }}</small><strong>{{ roles[i] || role.company }} <PhArrowUpRight /></strong>
          <span>{{ role.title }}</span>
        </button>
      </div>
      <article class="job entry" :key="job" aria-live="polite">
        <div class="meta">{{ employer.period }} <span v-if="employer.current"> · 在职</span></div>
        <h3>{{ employer.company }}</h3>
        <b>{{ employer.title }} {{ employer.team }}</b>
        <p v-if="employer.summary" class="job-summary">{{ employer.summary }}</p>
        <div ref="dutyBar" class="duties" role="group" aria-label="按工作内容筛选">
          <button :aria-pressed="focus===null" @click="setFocus(null)">全部</button>
          <button v-for="(item,i) in duties[job]" :key="item" :aria-pressed="focus===i" @click="setFocus(focus===i?null:i)"><component :is="[PhChartScatter,PhCpu,PhStack,PhGraph,PhCube][i]" class="tech-icon"/>{{item}}</button>
        </div>
        <div v-if="employer.areas" :key="focus" class="work-areas entry">
          <template v-if="selectedArea">
            <h4>{{selectedArea.title}}</h4>
            <dl>
              <div v-for="([task,description],i) in selectedArea.work" :key="task">
                <dt><small>{{num(i)}}</small>{{task}}</dt>
                <dd>{{description}}</dd>
              </div>
            </dl>
            <button class="all-areas" @click="setFocus(null,true)"><PhArrowLeft/>全部工作内容</button>
          </template>
          <template v-else>
            <button v-for="(area,i) in employer.areas" :key="area.id" class="area-row" @click="setFocus(i,true)">
              <small>{{num(i)}}</small>
              <span><strong>{{area.label}}</strong>{{area.overview}}</span>
              <PhArrowRight aria-hidden="true"/>
            </button>
          </template>
        </div>
        <ul v-else :key="focus" class="entry"><li v-for="(point,i) in employer.bullets" :key="point" v-show="focus===null||focus===i">{{ point }}</li></ul>
        <div class="skills"><span v-for="tool in employer.stack" :key="tool">{{ tool }}</span></div>
      </article>
    </div>
  </section>

  <section id="publications" class="theater" tabindex="-1" aria-labelledby="publications-title" @keydown.left.prevent="!abstractDialog.open && next(-1)" @keydown.right.prevent="!abstractDialog.open && next(1)">
    <div class="page-width">
      <div class="story-head"><div><small>02　/　SELECTED RESEARCH</small><h2 id="publications-title">研究与论文</h2></div>
        <button class="atlas-open evolution" @click="emit('jump','evolution')"><PhTreeStructure weight="duotone"/>研究演进图 <PhArrowUpRight/></button>
        <div class="arrows"><span>{{ num(active) }}　/　{{ num(site.publications.length-1) }}</span>
          <button aria-label="上一篇论文" @click="next(-1)"><PhArrowLeft/></button>
          <button aria-label="下一篇论文" @click="next(1)"><PhArrowRight/></button>
        </div>
      </div>
      <div class="spotlight" @touchstart.passive="start=$event.touches[0]" @touchend.passive="swipe">
        <ResearchScene v-if="active<4" :key="paper.title" :index="active" />
        <article class="paper-copy entry" :key="active" aria-live="polite">
          <div class="meta">{{ paper.venue }}　/　{{ paper.year }}　{{ paper.status }}</div>
          <h3 lang="en">{{ paper.title }}</h3>
          <p class="by">houkaiji</p>
          <p>{{ explanations[active] || paper.abstract }}</p>
          <strong>{{ paper.highlight }}</strong>
          <div class="actions">
            <button class="solid" @click="openAbstract"><PhBookOpen/>阅读摘要</button>
            <button class="paper-image" @click="emit('jump','originals')"><PhArrowsOutSimple/>论文原图</button>
            <a v-if="paper.links.paper" :href="paper.links.paper" target="_blank" rel="noopener">论文 <PhArrowUpRight/></a>
            <a v-if="paper.links.code" :href="paper.links.code" target="_blank" rel="noopener">代码 ↗</a>
          </div>
        </article>
      </div>
      <div class="reel" role="group" aria-label="选择论文">
        <button v-for="(p,i) in site.publications" :key="p.title" :aria-pressed="active===i" @click="selectPaper(i)">
          <img :src="covers[i]?.[0] || air" alt="" loading="lazy">
          <span><small>{{ num(i) }}　/　{{ p.venue.split(' ')[0] }}</small>{{ covers[i]?.[1] || p.title }}</span>
        </button>
      </div>
    </div>
    <dialog ref="abstractDialog" class="abstract" @keydown.stop aria-label="论文摘要" @click.self="abstractDialog.close()">
      <form method="dialog"><button autofocus aria-label="关闭摘要">×</button>
        <small>{{ paper.venue }}　/　{{ paper.year }}</small>
        <h3>{{ paper.title }}</h3><p>houkaiji</p>
        <div class="reading">
          <button type="button" :aria-pressed="!english" @click="english=false">中文</button>
          <button type="button" :aria-pressed="english" @click="english=true">English</button>
          <button type="button" @click="cite" title="引用使用论文完整署名" aria-live="polite">{{copied||'复制 BibTeX'}}</button>
        </div>
        <p :lang="english?'en':'zh-CN'">{{ english?summaries[active]:paper.abstract }}</p>
        <div class="skills"><span v-for="tag in paper.tags" :key="tag">{{ tag }}</span></div>
      </form>
    </dialog>
  </section>
  <section id="honors" class="spread page-width" tabindex="-1" aria-labelledby="honors-title">
    <div class="awards">
      <div><small>03　/　DISTINCTIONS</small><h2 id="honors-title">荣誉与认可</h2>
        <ol><li v-for="(honor,i) in site.honors" :key="honor">
          <span>{{['全国前十','全国三等奖','中南一等奖','证书'][i]}}</span>
          {{honor.replace(/ 全国前十| 全国三等奖| 中南赛区 一等奖/,'')}}
        </li></ol>
      </div>
    </div>
  </section>
  <section id="about" class="page-width bio" tabindex="-1" aria-labelledby="about-title">
    <div>
      <small>04　/　PROFILE</small><h2 id="about-title">关于我</h2>
      <h3 class="position">{{site.person.tagline}}</h3>
      <p v-for="paragraph in site.person.about" :key="paragraph">{{paragraph}}</p>
      <div class="outputs" role="group" aria-label="探索成果">
        <button @click="$emit('navigate','publications')"><b>{{site.publications.length}}</b>篇论文<span>含已录用</span></button>
        <RouterLink to="/my-projects?work=yqdet"><b>{{site.projects.length}}<span class="unit">个</span></b>工程项目</RouterLink>
        <RouterLink to="/my-projects"><b>{{software.length}}</b>款软件</RouterLink>
      </div>
      <a :href="site.person.links.github" target="_blank" rel="noopener">GitHub <PhArrowUpRight/></a>
    </div>
    <div class="profile">
      <div class="profile-tabs"><button v-for="(name,i) in ['技术方向','教育经历','研发实践','技术图谱']" :key="name" @click="profile=i" :aria-pressed="profile===i">{{ name }}</button></div>
      <div class="entry" :key="profile">
        <div v-if="profile===0" class="skill-groups">
          <div v-for="{name,items} in site.person.skills" :key="name">
            <h3>{{name}}</h3>
            <div class="skills"><span v-for="item in items" :key="item">{{item}}</span></div>
          </div>
        </div>
        <template v-else-if="profile===1"><article v-for="edu in site.education" :key="edu.school"><small>{{ edu.period }}</small><h3>{{ edu.school }}</h3><p>{{ edu.degree }}</p><p>{{ edu.notes.join(' · ') }}</p></article></template>
        <TechOrbit v-else-if="profile===3" @paper="jumpPaper"/>
        <ol v-else class="capabilities" aria-label="研发实践">
          <li v-for="(item,i) in site.person.strengths" :key="item.title">
            <component :is="specialtyIcons[i]" weight="duotone" aria-hidden="true" />
            <div><h3>{{item.title}}</h3><p>{{item.desc}}</p></div>
          </li>
        </ol>
      </div>
    </div>
  </section>
  <section id="contact" tabindex="-1" aria-label="联系我">
    <div class="page-width"><small>05　/　CONTACT</small>
      <h2>来聊聊吧。</h2>
      <div class="mailboxes">
        <a v-for="email in [site.person.email, site.person.gmail]" :key="email" :href="'mailto:'+email">{{ email }} <PhArrowUpRight/></a>
      </div>
      <p>{{site.person.location}}　·　<a :href="'tel:'+site.person.phone">{{ site.person.phone }}</a></p>
      <div class="contact-actions">
      <button @click="emit('jump','ask')"><PhChatsCircle weight="duotone"/> 问问 Kai <PhArrowUpRight/></button>
      <button class="globe-link" @click="emit('jump','world')"><PhGlobeHemisphereEast weight="duotone"/> 访客地球 {{visits ? ' · '+visits.total.toLocaleString()+' 位访客':''}} <PhArrowUpRight/></button>
      <button @click="$emit('navigate','novels')">读一篇故事 <PhArrowUpRight/></button>
      </div>
    </div>
  </section>
  <footer class="page-width"><span>© {{new Date().getFullYear()}}　{{site.person.name}}　/　Kaiji Hou</span><button @click="$emit('navigate','top')">回到顶部 <PhArrowUp/></button></footer>
</div>
</template>
<style scoped src="./portfolio-story.css"></style>

<style scoped>
.tech-icon{margin-right:5px;vertical-align:-.15em}
@media(prefers-reduced-motion:no-preference){.duties button:is(:hover,[aria-pressed=true]) .tech-icon{animation:trace 1.6s ease-in-out infinite alternate}@keyframes trace{to{transform:translateY(-2px) rotateY(45deg)}}}
.story .atlas-open{border:1px solid var(--border);border-radius:40px;padding:0 16px;color:var(--accent);font-size:14px}
.story .atlas-open:hover{background:var(--accent-soft)}
.story .theater .story-head{align-items:center;flex-wrap:wrap}
.story .theater .evolution{margin-left:auto;border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);background:var(--bg-card);font-weight:650}
.story .evolution svg:first-child,.story .contact-actions button svg:first-child{font-size:21px}
.story .evolution:hover{background:var(--accent-soft);transform:translateY(-2px)}
.story .actions .paper-image{border:1px solid #ffdf9fa1;border-radius:40px;padding-inline:15px;color:#ffe0a2;background:#ffdba510}
.contact-actions{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:24px}
.story .contact-actions button{padding:0 17px;border-radius:40px;border:1px solid #ffffff60;background:#080f219c;backdrop-filter:blur(12px)}
.story .contact-actions button:first-child{background:#ffdfaa;color:#211421}
.story #contact .contact-actions button:hover{color:#110f1c;background:white}
@media(max-width:780px){
 .story .theater .evolution{order:3;margin:0}
 .story .theater .story-head{gap:10px}
 .story .contact-actions button{font-size:13px;gap:5px;padding-inline:10px}
 .story .contact-actions{gap:7px}
}
@media(max-width:560px){.story .theater .arrows{margin-left:auto}.story .theater .evolution{flex-basis:100%;justify-content:center}}
.story .profile-tabs{justify-content:space-between;gap:5px}
@media(max-width:400px){.story .profile-tabs button{font-size:13px}}
.reading{display:flex;gap:5px;flex-wrap:wrap}
.abstract .reading button{float:none;font:600 13px var(--font);padding:7px 12px;width:auto;border-radius:40px;border:1px solid var(--border);background:transparent;color:var(--text)}
.abstract .reading button:is(:hover,[aria-pressed=true]){background:var(--text);color:var(--bg)}
.abstract .reading button:last-child{margin-left:auto}
</style>
