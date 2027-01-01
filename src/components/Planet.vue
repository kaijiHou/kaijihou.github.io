<script setup>
import {onMounted,ref,onBeforeUnmount,watch} from 'vue'
import {centers} from '../content/land'
import {loadMaps,createRenderer} from './earthRenderer'
const props=defineProps({counts:Array,capital:Boolean,journey:Boolean,preview:Boolean,selected:String,label:String})
const emit=defineEmits(['select'])
const canvas=ref()
const home=[114.3,30.6],bj=[116.4,39.9],rad=Math.PI/180
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const interactive=!props.journey&&!props.preview
let lon=107,lat=22,x=lon,y=lat,frame=0,drag,started=0,renderer,observer,loading=false,marks=[]
let width=0,alive=true,last=0
function focus([a,b]=home){
 x=lon+((a-lon)%360+540)%360-180
 y=b
 started=performance.now()
 redraw()
}
function route(){if(props.journey)focus(props.capital?[118,40]:[112,29])}
watch(()=>props.capital,route)
watch(()=>[props.counts,props.selected,props.label],redraw)
function redraw(){
 if(alive&&width&&!frame)frame=requestAnimationFrame(draw)
}
function draw(now){
 frame=0
 const c=canvas.value
 if(!c||!width)return
 const ctx=c.getContext('2d')
 const ease=reduced?1:1-Math.exp(-Math.min(36,now-last)/(drag?38:118))
 last=now
 lon+=(x-lon)*ease;lat+=(y-lat)*ease
 const moving=Math.abs(x-lon)+Math.abs(y-lat)>.04
 if(!moving){lon=x;lat=y}
 const a=lat*rad,si=Math.sin(a),co=Math.cos(a)
 function project([l,b]){
  const t=(l-lon)*rad,u=Math.sin(b*rad),v=Math.cos(b*rad),w=v*Math.cos(t)
  return [300+264*v*Math.sin(t),300-264*(co*u-si*w),si*u+co*w]
 }
 const size=Math.min(1350,Math.ceil(width*Math.min(3,Math.max(2,devicePixelRatio))))
 if(c.width!==size)c.width=c.height=size
 ctx.setTransform(size/600,0,0,size/600,0,0)
 ctx.clearRect(0,0,600,600)
 function circle(x,y,r,color){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
 }
 if(renderer)ctx.drawImage(renderer.draw(lon*rad,a,size,moving),0,0,600,600)
 else{
  const gradient=ctx.createRadialGradient(155,115,8,300,300,266)
  gradient.addColorStop(0,'#246998');gradient.addColorStop(.94,'#061328');gradient.addColorStop(1,'#4ea4dd')
  circle(300,300,264,gradient)
 }
 marks=[]
 const origin=project(home)
 const points=(props.counts||[]).filter(r=>r.visitors>0&&centers[r.region]).map(r=>({...r,p:project(centers[r.region])}))
 function line(p,journey,active){
  const [u,v,z]=origin,[l,b,d]=p
  if(z<0||d<0)return
  const mx=(u+l)/2+(b-v)*.33,my=(v+b)/2-(l-u)*.33
  const grad=ctx.createLinearGradient(u,v,l,b)
  grad.addColorStop(0,'#61f6ff');grad.addColorStop(1,'#ffc075')
  ctx.save()
  ctx.globalAlpha=(active||journey) ? .96 : .68
  ctx.beginPath();ctx.moveTo(u,v);ctx.quadraticCurveTo(mx,my,l,b)
  ctx.lineWidth=active||journey?2.4:1.6;ctx.strokeStyle=grad
  ctx.shadowColor='#52bdfc';ctx.shadowBlur=6;ctx.stroke()
  if(journey){
   const t=reduced?1:Math.min(1,(now-started)/1050),q=props.capital?t:1-t
   circle(u*(1-q)**2+2*mx*q*(1-q)+l*q*q,v*(1-q)**2+2*my*q*(1-q)+b*q*q,5,'white')
   if(t<1)redraw()
  }
  ctx.restore()
 }
 function marker(p,color,label,active=false,region=''){
  const [u,v,z]=p
  if(z<0)return
  const r=active?8:6
  if(interactive)marks.push({u,v,region})
  ctx.save()
  ctx.shadowColor=color;ctx.shadowBlur=12
  circle(u,v,r+7,color+'39')
  ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.stroke()
  circle(u,v,r,color)
  circle(u,v,r*.50,'#fff')
  ctx.restore()
  if(!label||props.preview)return
  ctx.save()
  const h=props.journey?36:width<360?26:20
  ctx.font='600 '+h+'px sans-serif'
  const w=Math.min(330,ctx.measureText(label).width+24)
  const left=u-19-w,right=u+19,top=v-h/2-7
  const boxes=[[right,top],[left,top],[u-w/2,v-h-35],[u-w/2,v+21]]
  if(!region&&label==='武汉')boxes.unshift(boxes.splice(1,1)[0])
  const nearby=[origin,...points.map(r=>r.p)]
  const [bx,by]=boxes.find(([x,y])=>x>4&&x+w<596&&y>4&&y+h<582&&
   nearby.every(([a,b,z])=>z<0||a<x-15||a>x+w+15||b<y-15||b>y+h+29)
  )??[right+w<596?right:left,top]
  ctx.fillStyle='#041122e8'
  ctx.beginPath();ctx.roundRect(bx,by,w,h+14,9);ctx.fill()
  ctx.strokeStyle=color+'88';ctx.lineWidth=1;ctx.stroke()
  ctx.fillStyle=color;ctx.textBaseline='middle'
  ctx.fillText(label,bx+12,by+h/2+8,w-24)
  ctx.restore()
 }
 if(props.journey){
  line(project(bj),true)
  marker(project(bj),'#ffcf84','北京')
 }else{
  for(const [i,r] of points.entries()){
   if(i<10||r.region===props.selected)line(r.p,false,r.region===props.selected)
  }
  for(const r of points)if(r.region!==props.selected)marker(r.p,'#ffaf53','',false,r.region)
 }
 marker(origin,'#69fff1',props.selected?'':'武汉',!props.selected)
 const selected=points.find(r=>r.region===props.selected)
 if(selected)marker(selected.p,'#ffc061',props.label+' · '+selected.visitors+' 次',true,selected.region)
 if(moving)redraw()
}
function start(e){
 if(!interactive||!e.isPrimary||e.button!==0)return
 drag=[e.clientX,e.clientY,lon,lat];canvas.value.setPointerCapture(e.pointerId)
}
function move(e){
 if(!drag||!e.isPrimary)return
 x=drag[2]-(e.clientX-drag[0])*160/width
 y=Math.min(89,Math.max(-89,drag[3]+(e.clientY-drag[1])*160/width))
 redraw()
}
function end(e){
 if(!drag||!e.isPrimary)return
 if(Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
  const rect=canvas.value.getBoundingClientRect()
  const u=(e.clientX-rect.left)*600/rect.width,v=(e.clientY-rect.top)*600/rect.height
  const dist=m=>Math.hypot(u-m.u,v-m.v)
  const hit=marks.sort((a,b)=>dist(a)-dist(b))[0]
  if(hit&&dist(hit)<Math.max(21,11000/width))emit('select',hit.region)
 }
 drag=null
}
function rotate(delta){focus([x+delta,y])}
defineExpose({focus,rotate})
onMounted(()=>{
 observer=new ResizeObserver(async ([entry])=>{
  width=entry.contentRect.width
  if(!width)return
  redraw()
  if(!renderer&&!loading){
   loading=true
   try{
    const maps=await loadMaps()
    if(!alive||!width)return
    renderer=createRenderer(maps)
    redraw()
   }catch{canvas.value?.setAttribute('aria-label','地球影像未加载，地区统计可通过列表查看')}
   finally{loading=false}
  }
 })
 observer.observe(canvas.value)
 route()
})
onBeforeUnmount(()=>{alive=false;observer?.disconnect();cancelAnimationFrame(frame);renderer?.dispose()})
</script>
<template>
 <canvas ref="canvas" width="600" height="600" :class="{interactive}" @pointerdown="start" @pointermove="move" @pointerup="end" @lostpointercapture="drag=null"
  :aria-label="journey?'北京与武汉':'拖动旋转地球，点击标记查看访问次数'"/>
</template>
<style scoped>
canvas{display:block;width:100%;max-width:100%;height:auto;aspect-ratio:1;margin:auto;filter:drop-shadow(-6px -6px 22px #378dff49);user-select:none}
.interactive{cursor:grab;touch-action:none}
.interactive:active{cursor:grabbing}
</style>
