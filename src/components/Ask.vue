<script setup>
import {ref,nextTick,onBeforeUnmount} from 'vue'
import {site} from '../content/site'
import {software} from '../content/software'
defineEmits(['go'])
const query=ref(''),log=ref([]),thread=ref(),field=ref()
const samples=['你做过哪些研究？','哪个工具能传文件？','在武汉做什么？','怎么联系你？']
const docs=[
 ['个人简介','关于我 介绍 自我介绍 你是谁 名字 侯开纪 houkaiji',site.person.about.join(''),'about'],
 ['论文研究','研究方向 研究论文 论文 研究 科研 成果 发表 无人机定位','我研究跨视角地理定位和可控图像生成。站内收录了四篇论文，点开演进图可以按方向阅读。','evolution'],
 ['工程项目','做过什么 项目 工程 作品 开发','我做过多模态检测、无人机定位、图像检索、Qt 斗地主和图像超分辨率。','/my-projects?work=uav'],
 ['武汉研发','在武汉做什么 武汉研发 AI应用与系统研发 现在的工作',site.experience[0].summary,'duty:'],
 ...site.experience[0].areas.map(a=>['武汉研发 · '+a.label,[a.title,...a.work.map(([task])=>task)].join(' '),a.overview,'duty:'+a.id]),
 ['工作经历','经历 工作 实习 公司 北京','我在北京参与了领域问答、检索增强和视觉数据工程，现在在武汉做目标检测、终端部署与智能体系统研发。','experience'],
 ['城市足迹','学校 学历 教育 大学 本科 硕士','我在江汉大学读计算机科学与技术，后来到北京信息科技大学读计算机技术。','journey'],
 ['联系我','找你 联系 邮箱 邮件 合作 gmail','可以发邮件到 '+site.person.gmail+'。','contact'],
 ['小说创作','写作 故事 小说 选择题','我也写小说，你可以从《选择题》开始读。','novels'],
 ['软件工具','软件 桌面工具 做了哪些工具',software.map(s=>s.name).join('、')+' 都可以在模拟桌面里试用。','desk'],
 ['下载与更新','下载 安装 更新 版本','我把公开的下载入口和更新日志放在了一起。','releases'],
 ...software.map((s,i)=>[s.name,[s.name,s.category,...s.features,['智能体 编程','桌宠 提醒','远程 服务器','传文件 文件传输 手机扫码'][i]].join(' '),s.summary,s.path]),
 ...site.publications.map((p,i)=>[p.venue,['航向鲁棒 方向变化 Drones','多尺度 对齐 MCFA','结构增强 SPE','View-Diff 生成 扩散'][i]+' '+p.title,p.abstract.split('。')[0]+'。','paper:'+i]),
 ...site.projects.map((p,i)=>[p.name,p.name+' '+p.stack.join(' '),p.summary.split('。')[0]+'。','/my-projects?work='+['yqdet','uav','cpp','qt','srgan'][i]])
]
// Rank only the public extracts. Neither prompts nor transcripts leave this tab.
function terms(s){
 return new Set([...(s.toLowerCase().match(/[a-z0-9]+/g)||[]),...[...s.matchAll(/(?=([一-鿿]{2}))/g)].map(m=>m[1])])
}
const pending=ref(false),localModel=ref(false)
let session,dead=false
onBeforeUnmount(()=>{dead=true;session?.destroy()})
async function classify(q){
 const api=globalThis.LanguageModel
 if(!api)return
 const options={expectedInputs:[{type:'text',languages:['zh']}],expectedOutputs:[{type:'text',languages:['en']}]}
 try{
  if(await api.availability(options)!=='available'||dead)return
  session=await api.create(options)
  if(dead)return
  const result=await session.prompt('Select the best single source for the question, or -1 if unrelated. Return the integer only. Sources: '+docs.map(([title,keys],i)=>i+' '+title+' '+keys).join(' | ')+' Question: '+q,{signal:AbortSignal.timeout(4000)})
  localModel.value=true
  if(/^\d+$/.test(result.trim()))return docs[Number(result)]
 }catch{}finally{session?.destroy();session=null}
}
const index=docs.map(([name,keys])=>terms(name+' '+keys))
let last
async function ask(value){
 const q=value.trim()
 if(!q||pending.value)return
 pending.value=true
 const tokens=terms(q)
 let pick,best=0
 index.forEach((set,i)=>{
  let score=0
  for(const t of tokens)if(set.has(t))score+=Math.log(1+docs.length/index.filter(v=>v.has(t)).length)
  if(score>best){best=score;pick=docs[i]}
 })
 if(/怎么用|更多|详细|哪里看|在哪看|展开/.test(q)&&!pick&&last)pick=[last[0],'','点下面的链接，可以直接查看「'+last[0]+'」的完整内容。',last[3]]
 const modelPick=await classify(q)
 pending.value=false
 if(dead)return
 if(modelPick)pick=modelPick
 last=pick
 log.value.push({q,answer:pick?.[2]||'公开资料里没有找到对应内容。可以换个关键词，或直接邮件联系我。',to:pick?.[3]||'contact',label:pick?.[0]||'联系我'})
 query.value='';await nextTick();thread.value.scrollTop=thread.value.scrollHeight;field.value.focus({preventScroll:true})
}
</script>
<template>
<div class="chat">
 <small>{{localModel?'本机 AI 匹配公开资料':'站内公开资料检索'}} · 对话仅在当前窗口保留</small>
 <div class="thread" ref="thread" aria-live="polite">
  <p v-if="!log.length">你好，我是侯开纪。想从哪件作品聊起？</p>
  <section v-for="(item,i) in log" :key="i"><div>{{item.q}}</div><p>{{item.answer}}</p><button @click="$emit('go',item.to)">{{item.label}} ↗</button></section>
 </div>
 <nav><button v-for="s in samples" :key="s" @click="ask(s)">{{s}}</button></nav>
 <form @submit.prevent="ask(query)"><input ref="field" v-model="query" placeholder="问我的研究、软件或经历…" aria-label="问题" maxlength="180" autocomplete="off"/><button :disabled="pending">{{pending?'匹配中…':'发送 ↑'}}</button></form>
</div>
</template>
<style scoped>
.chat{padding:16px 5% 24px;line-height:1.75}
small{color:#b6ccdf}
.thread{height:min(36dvh,330px);overflow:auto;margin-block:14px;overflow-wrap:anywhere}
section div{margin:18px 0 12px auto;background:#2d4664;border-radius:15px 15px 0 15px;padding:8px 15px;width:fit-content;max-width:84%}
button,input{border:0;color:#ffdc9f;background:none;min-height:40px;padding:6px}
nav{display:flex;gap:5px;flex-wrap:wrap}
nav button{font-size:13px;color:#bfddff;border:1px solid #ffffff29;border-radius:18px;padding-inline:10px}
form{display:flex;align-items:center;gap:6px;background:#061123;border:1px solid #9ac8ff5c;border-radius:16px;padding:6px 10px;margin-top:12px}
input{flex:1;min-width:0;color:white;font-size:16px}
</style>
