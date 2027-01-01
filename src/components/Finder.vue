<script setup>
import { computed, ref, nextTick } from 'vue'
import { PhMagnifyingGlass, PhArrowUpRight, PhX } from '@phosphor-icons/vue'
import { site } from '../content/site'
import { software } from '../content/software'
const emit=defineEmits(['go'])
const dialog=ref(), field=ref(), query=ref(''), cursor=ref(0), feedback=ref('')
const links=[
 ['探索','探索 KaiPlay','all','全部功能 功能入口'],
 ['探索','论文原图','originals','图表 放大 缩放 配图 方法原图'],
 ['探索','问问 Kai','ask','个人问答 分身 AI'],
 ['探索','研究演进图','evolution','研究脉络 时间线'],
 ['探索','下载与更新','releases','日志 下载中心 版本'],
 ['探索','模拟桌面','desk','电脑 屏幕 操作系统 体验'],
 ['探索','访客地球','world','全球 访问 地区 统计 次数 浏览量'],
 ['场景','临江工作室','night','夜晚 鹦鹉 武汉 夜景'],['场景','纸上江城','day','白昼 书'],
 ['场景','光谷暮色','dusk','傍晚 黄昏 落日 光谷广场 星河 武汉 暮光 sunset'],
 ['场景','沉浸模式','immersive','全屏 江景'],['场景','跟随武汉时间','auto','自动 晨昏'],
 ['操作','切换飞翼光标 / 系统光标','cursor','鼠标 指针 尾迹 特效 关闭 开启'],
 ['探索','技术图谱','graph','技能 技术方向'],['探索','城市足迹','journey','教育 时间轴'],
 ...['工作经历','研究与论文','荣誉与认可','关于我','联系我'].map((label,i)=>['导航',label,['experience','publications','honors','about','contact'][i]]),
 ...site.experience[0].areas.map(a=>['武汉研发',a.label+' · '+a.title,'duty:'+a.id,[a.overview,...a.work.map(([task])=>task)].join(' ')]),
 ...site.publications.map((p,i)=>['论文',p.title,'paper:'+i,[p.venue,...p.tags,['无人机 航向 定位','多尺度 定位','结构 定位','多视角 生成 扩散'][i]].join(' ')]),
 ...software.map(s=>['软件',s.name,s.path,s.category+' '+s.features.join(' ')]),
 ...site.projects.map((p,i)=>['工程',p.name,'/my-projects?work='+['yqdet','uav','cpp','qt','srgan'][i],p.stack.join(' ')]),
 ['操作','复制 Gmail 地址','copy','邮箱 联系邮件'],['导航','返回首页','top']
]
const questions=[
 [/武汉研发|在武汉做|AI\s*应用与系统研发/i,'武汉研发',site.experience[0].summary,'duty:'],
 [/研究|论文|定位|发表|无人机/,'研究方向','跨视角地理定位与多视角图像生成。这里收录了四篇论文，含已录用论文。','publications'],
 [/软件|工具|开发|桌面/,'软件作品',software.map(s=>s.name).join('、')+'。可以在项目页直接试用互动示例。','my-projects'],
 [/项目|作品|做过/,'工程项目','包括多模态检测、无人机定位、图像检索、Qt 游戏和图像超分辨率。','/my-projects?work=uav'],
 [/技术|擅长|能力|方向/,'技术方向','计算机视觉、多模态推理、智能体、模型训练与终端部署。选择一个方向查看相关作品。','graph'],
 [/工作|经历|城市|武汉|北京/,'个人足迹','从武汉到北京，再回到武汉。目前在武汉从事 AI 算法研发。','journey'],
 [/邮箱|联系|合作/,'联系','可以通过 Gmail 或 QQ 邮箱联系侯开纪。','contact'],
 [/你是谁|介绍|侯开纪|kaiji/i,'关于我',site.person.about[0],'about']
]
const answer=computed(()=>questions.find(([re])=>re.test(query.value)))
const results=computed(()=>{
 if(/^(?:未来武汉|(?:wuhan\s*)?2077)$/i.test(query.value.trim()))return [['隐藏场景','未来武汉 · 2077','future']]
 const tokens=query.value.toLowerCase().trim().split(/\s+/)
 const list=links.filter(item=>tokens.every(t=>item.join(' ').toLowerCase().includes(t)))
 if(answer.value)list.unshift(['公开资料',answer.value[2],answer.value[3]])
 return list
})
function open(){
 if(dialog.value.open)return
 query.value='';cursor.value=0;feedback.value=''
 dialog.value.showModal();field.value.focus()
}
defineExpose({open})
function search(q){query.value=q;cursor.value=0;dialog.value.querySelector('.results').scrollTop=0}
function move(n){
 if(!results.value.length)return
 cursor.value=(cursor.value+n+results.value.length)%results.value.length
 nextTick(()=>dialog.value.querySelector('.current')?.scrollIntoView({block:'nearest'}))
}
async function choose(i){
 const id=results.value[i]?.[2]
 if(!id)return
 if(id==='copy'){
   try{await navigator.clipboard.writeText(site.person.gmail);feedback.value='已复制 '+site.person.gmail}
   catch{feedback.value=site.person.gmail}
   return
 }
 dialog.value.close()
 emit('go',id)
}
</script>
<template>
<dialog ref="dialog" class="finder" aria-label="全站搜索与快捷操作" @click.self="dialog.close()">
 <div class="sheet" @keydown.up.prevent="move(-1)" @keydown.down.prevent="move(1)">
  <div class="searchbox"><PhMagnifyingGlass :size="23"/>
   <input ref="field" autofocus type="search" aria-label="搜索或提问" placeholder="搜索作品，或问我研究什么…" maxlength="100" :value="query" @input="search($event.target.value)" @keydown.enter="!$event.isComposing && choose(cursor)">
   <button @click="dialog.close()" aria-label="关闭搜索"><PhX :size="20"/></button>
  </div>
  <div class="prompts"><button v-for="q in ['研究方向','做过哪些软件','项目','联系']" :key="q" @click="search(q);field.focus()">{{q}}</button></div>
  <div class="results">
   <button v-for="([group,name,id],i) in results" :key="group+id" :class="{current:i===cursor}" @pointermove="cursor=i" @click="choose(i)"><small>{{group}}</small><span>{{name}}</span><PhArrowUpRight/></button>
   <p v-if="!results.length">暂无匹配。试试「定位」「软件」或「技术方向」。</p>
  </div>
  <footer aria-live="polite">{{feedback||'站内资料检索 · 问题仅在本机处理'}}<span>↑ ↓ 选择　↵ 打开　Esc 关闭</span></footer>
 </div>
</dialog>
</template>
<style scoped>
.finder{border:1px solid var(--border);border-radius:21px;background:var(--bg-card);color:var(--text);width:min(620px,94vw);max-height:92dvh;padding:0;box-shadow:0 28px 110px #03051660}
.finder::backdrop{background:#05091899;backdrop-filter:blur(14px)}
.sheet{padding:14px;display:flex;flex-direction:column;max-height:86dvh}
.searchbox,button,.prompts,footer{display:flex;align-items:center;gap:10px}
.searchbox{padding-left:10px}
input{flex:1;width:0;font:inherit;font-size:17px;padding:10px 0;color:inherit;outline:none;background:none;border:0}
button{border:0;background:none;font-size:14px;text-align:left;padding:10px;min-height:40px;border-radius:10px}
.prompts{gap:5px;flex-wrap:wrap;padding:9px 0 12px}
.prompts button{border-radius:30px;padding:5px 11px;border:1px solid var(--border);font-size:12px;min-height:34px}
.results{overflow:auto;overscroll-behavior:contain;max-height:46dvh;border-block:1px solid var(--border);padding:7px 0}
.results button{width:100%;min-height:46px;line-height:1.55}
.results span{flex:1;overflow-wrap:anywhere}
.results small{min-width:53px;color:var(--accent)}
button.current,button:hover{background:var(--accent-soft)}
footer{justify-content:space-between;color:var(--text-secondary);font-size:12px;padding:11px 5px 0;user-select:text}
@media(max-width:600px){footer span{display:none}.finder{margin:5svh auto auto}.prompts button{padding-inline:7px}}
</style>
