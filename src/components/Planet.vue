<script setup>
import {onMounted,ref,onBeforeUnmount,watch} from 'vue'
import {land,centers} from '../content/land'
const props=defineProps({counts:Array,capital:Boolean,journey:Boolean})
const canvas=ref()
const rad=Math.PI/180
const dots=[]
for(let i=0;i<land.length;i+=4)dots.push([parseInt(land.slice(i,i+2),36)/3-180,parseInt(land.slice(i+2,i+4),36)/3-90])
const home=[114.3,30.6], bj=[116.4,39.9]
let lon=111,lat=26,x=111,y=26,drag,frame,started=0
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function focus([a,b]=home){
 x=lon+((a-lon)%360+540)%360-180;y=b;started=performance.now()
 redraw()
}
function route(){if(props.journey)focus(props.capital?[118,40]:[112,29])}
watch(()=>props.capital,route)
watch(()=>props.counts,redraw)
function redraw(){if(!frame)frame=requestAnimationFrame(draw)}
function draw(now){
 frame=0
 const c=canvas.value
 if(!c)return
 const ctx=c.getContext('2d'),ease=reduced?1:.105
 lon+=(x-lon)*ease;lat+=(y-lat)*ease
 const a=lat*rad, si=Math.sin(a),co=Math.cos(a)
 const project=([l,b],r=225)=>{
  const t=(l-lon)*rad,u=Math.sin(b*rad),v=Math.cos(b*rad),w=v*Math.cos(t)
  return [260+r*v*Math.sin(t),260-r*(co*u-si*w),si*u+co*w]
 }
 ctx.clearRect(0,0,520,520)
 function circle(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
 const g=ctx.createRadialGradient(171,137,5,260,260,226)
 g.addColorStop(0,'#1c4563');g.addColorStop(.86,'#081729');g.addColorStop(1,'#32819e')
 circle(260,260,225,g)
 for(const p of dots){const [u,v,z]=project(p);if(z>0)circle(u,v,1+z*1.7,'#90e4fbba')}
 function marker(p,label,color){
  const [u,v,z]=project(p)
  if(z<0)return
  ctx.shadowColor=color;ctx.shadowBlur=18;circle(u,v,7,color);ctx.shadowBlur=0
  if(label){ctx.fillStyle=color;ctx.font='bold 25px sans-serif';ctx.textAlign=u>384?'right':'left';ctx.fillText(label,u+(u>384?-14:14),v+8)}
 }
 const t=reduced?1:Math.min(1,(now-started)/1300)
 if(props.journey){
  const [u,v]=project(home),[l,b]=project(bj),q=props.capital?t:1-t
  ctx.beginPath();ctx.moveTo(u,v);ctx.quadraticCurveTo(u-108,v-57,l,b);ctx.strokeStyle='#ffdc9b';ctx.lineWidth=3;ctx.stroke()
  circle(u*(1-q)**2+2*(u-108)*q*(1-q)+l*q*q,v*(1-q)**2+2*(v-57)*q*(1-q)+b*q*q,6,'#fff')
  marker(bj,'北京','#ffdf96')
 }else for(const r of props.counts||[])if(centers[r.region])marker(centers[r.region],'','#ffb563')
 marker(home,'武汉','#a6ffee')
 if(Math.abs(x-lon)+Math.abs(y-lat)>.02||props.journey&&t<1)redraw()
}
function start(e){if(props.journey)return;drag=[e.clientX,e.clientY,lon,lat];canvas.value.setPointerCapture(e.pointerId)}
function move(e){if(!drag)return;x=drag[2]-(e.clientX-drag[0])*.45;y=Math.min(85,Math.max(-85,drag[3]+(e.clientY-drag[1])*.45));redraw()}
defineExpose({focus})
onMounted(()=>{route();redraw()})
onBeforeUnmount(()=>cancelAnimationFrame(frame))
</script>
<template><canvas width="520" height="520" ref="canvas" :class="{interactive:!journey}" @pointerdown="start" @pointermove="move" @lostpointercapture="drag=null" :aria-label="journey?'北京与武汉':'拖动旋转访客地球'"/></template>
<style scoped>
canvas{display:block;max-width:100%;height:auto;margin:auto;filter:drop-shadow(0 0 14px #56dfff33)}
.interactive{cursor:grab;touch-action:none;width:100%}
</style>
