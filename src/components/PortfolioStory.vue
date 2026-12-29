<script setup>
import { ref, computed, nextTick } from 'vue'
import { PhArrowUpRight, PhArrowLeft, PhArrowRight, PhArrowsOutSimple, PhArrowUp, PhPlus, PhMapPin, PhBookOpen } from '@phosphor-icons/vue'
import { useRoute, useRouter } from 'vue-router'
import { site } from '../content/site'
import { software } from '../content/software'
import ResearchScene from './ResearchScene.vue'
import air from '../assets/scenes/air.webp'
import orbit from '../assets/scenes/orbit.webp'
import structure from '../assets/scenes/structure.webp'
import view from '../assets/scenes/view.webp'

const emit = defineEmits(['navigate','preview-image'])
const roles = ['武汉研发','北京旷视','北京研搜']
const duties = [
  ['桌面应用','模型服务','智能体','工具集成'],
  ['车牌训练','自动标注','任务追踪','清洗语料','生成文档'],
  ['领域问答','新闻清洗','LoRA 微调','检索与编排'],
]
const explanations = [
  '无人机绕黄鹤楼飞行，如何在卫星图中认出它？SAAM 先对齐空间特征，DAM 再让相邻方向交换信息。',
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
const initial = Number(route.query.paper) - 1
const active = ref(site.publications[initial] ? initial : 0)
function selectPaper(index) {
  active.value = index
  router.replace({query:{...route.query,section:'publications',paper:index+1}})
}
const paper = computed(() => site.publications[active.value])
const profile = ref(2)
async function showJob(index) {
  job.value = index
  focus.value = null
  await nextTick()
  emit('navigate','experience')
}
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
    <div class="story-head"><div><small>01　/　EXPERIENCE</small><h2 id="experience-title">工作经历</h2></div><span class="route-line"><PhMapPin/> 北京　⟶　武汉</span></div>
    <div class="career">
      <div class="stops" :class="{beijing:job>0}" role="group" aria-label="工作时间线">
        <button v-for="(role,i) in site.experience" :key="role.company" :aria-pressed="job===i" @click="job=i;focus=null">
          <small>{{ role.period.split('（')[0] }}</small><strong>{{ roles[i] || role.company }} <PhArrowUpRight /></strong>
          <span>{{ role.title }}</span>
        </button>
      </div>
      <article class="job entry" :key="job" aria-live="polite">
        <div class="meta">{{ employer.period }} <span v-if="employer.current"> · 在职</span></div>
        <h3>{{ employer.company }}</h3>
        <b>{{ employer.title }} {{ employer.team }}</b>
        <p v-if="employer.summary">{{ employer.summary }}</p>
        <div class="duties" role="group" aria-label="按工作内容筛选">
          <button :aria-pressed="focus===null" @click="focus=null">全部</button>
          <button v-for="(item,i) in duties[job]" :key="item" :aria-pressed="focus===i" @click="focus=focus===i?null:i">{{item}}</button>
        </div>
        <ul :key="focus" class="entry"><li v-for="(point,i) in employer.bullets" :key="point" v-show="focus===null||focus===i">{{ point }}</li></ul>
        <div class="skills"><span v-for="tool in employer.stack" :key="tool">{{ tool }}</span></div>
      </article>
    </div>
  </section>

  <section id="publications" class="theater" tabindex="-1" aria-labelledby="publications-title" @keydown.left.prevent="next(-1)" @keydown.right.prevent="next(1)">
    <div class="page-width">
      <div class="story-head"><div><small>02　/　SELECTED RESEARCH</small><h2 id="publications-title">研究与论文</h2></div>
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
          <p class="by">{{ paper.authors }}</p>
          <p>{{ explanations[active] || paper.abstract }}</p>
          <strong>{{ paper.highlight }}</strong>
          <div class="actions">
            <button class="solid" @click="abstractDialog.showModal()"><PhBookOpen/>阅读摘要</button>
            <button @click="$emit('preview-image',paper.image,paper.title)"><PhArrowsOutSimple/>方法原图</button>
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
    <dialog ref="abstractDialog" class="abstract" aria-label="论文摘要" @click.self="abstractDialog.close()">
      <form method="dialog"><button autofocus aria-label="关闭摘要">×</button>
        <small>{{ paper.venue }}　/　{{ paper.year }}</small>
        <h3>{{ paper.title }}</h3><p>{{ paper.authors }}</p><p>{{ paper.abstract }}</p>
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
        <RouterLink to="/my-projects?work=yqdet"><b>{{site.projects.length}}</b>个工程项目</RouterLink>
        <RouterLink to="/my-projects"><b>{{software.length}}</b>款软件</RouterLink>
      </div>
      <a :href="site.person.links.github" target="_blank" rel="noopener">GitHub <PhArrowUpRight/></a>
    </div>
    <div class="profile">
      <div class="profile-tabs"><button v-for="(name,i) in ['常用技术','教育经历','个人能力']" :key="name" @click="profile=i" :aria-pressed="profile===i">{{ name }}</button></div>
      <div class="entry" :key="profile">
        <div v-if="profile===0" class="skill-groups">
          <div v-for="{name,items,label,path,section} in site.person.skills" :key="name">
            <h3>{{name}}<button v-if="section" @click="$emit('navigate',section)">{{label}} <PhArrowUpRight/></button><RouterLink v-else :to="path">{{label}} <PhArrowUpRight/></RouterLink></h3>
            <div class="skills"><span v-for="item in items" :key="item">{{item}}</span></div>
          </div>
        </div>
        <template v-else-if="profile===1"><article v-for="edu in site.education" :key="edu.school"><small>{{ edu.period }}</small><h3>{{ edu.school }}</h3><p>{{ edu.degree }}</p><p>{{ edu.notes.join(' · ') }}</p></article></template>
        <div v-else class="capabilities">
          <details v-for="(item,i) in site.person.strengths" :key="item.title" name="capability" :open="i===0">
            <summary><small>{{num(i)}}</small>{{item.title}}<PhPlus/></summary>
            <div class="evidence">
              <p>{{item.desc}}</p>
              <RouterLink v-if="item.path" :to="item.path">{{item.label}} <PhArrowUpRight/></RouterLink>
              <button v-else @click="showJob(item.job)">{{item.label}} <PhArrowUpRight/></button>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
  <section id="contact" tabindex="-1" aria-label="联系我">
    <div class="page-width"><small>05　/　CONTACT</small>
      <h2>来聊聊吧。</h2>
      <a :href="'mailto:'+site.person.email">{{ site.person.email }} <PhArrowUpRight/></a>
      <p>{{site.person.location}}　·　<a :href="'tel:'+site.person.phone">{{ site.person.phone }}</a></p>
      <button @click="$emit('navigate','novels')">读一篇故事 <PhArrowUpRight/></button>
    </div>
  </section>
  <footer class="page-width"><span>© {{new Date().getFullYear()}}　{{site.person.name}}　/　Kaiji Hou</span><button @click="$emit('navigate','top')">回到顶部 <PhArrowUp/></button></footer>
</div>
</template>
<style scoped src="./portfolio-story.css"></style>
