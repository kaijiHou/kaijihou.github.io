<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvas=ref()
const fine=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)')
const calm=matchMedia('(prefers-reduced-motion:reduce)')
const key='kaiplay.flight'
let enabled=true
try {enabled=localStorage.getItem(key)!=='off'} catch {}
let root,ctx,frame,previous,mode
const points=[]
const bursts=[]
const radius=140
// Native SVG hotspots stay accurate even when the page is rendering a heavy scene.
function icon(body,x,y,fallback){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">'+body+'</svg>'
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'") '+x+' '+y+', '+fallback
}
function wing(dark,active,dusk=false){
  const fold=dusk?'#ff715e':dark?'#68e0ff':'#cb4524', paper=dusk?'#ffdf95':dark?'#ffdf94':'#fff9df'
  const edge=dark?'#15152c':'#48251e'
  return icon(`<g stroke-linejoin="round">
    <path d="M2 2L26 13L15 15L10 26Z" stroke="#fff" stroke-width="3.2"/>
    <path d="M2 2L26 13L15 15L10 26Z" fill="${active?fold:paper}" stroke="${edge}" stroke-width="1.6"/>
    <path d="M4 4L15 15L10 24Z" fill="${active?paper:fold}"/>
    <path d="M4 4L15 15L10 25" stroke="${edge}" fill="none"/>
    ${active?'<path d="M23 17Q23 23 29 23Q23 23 23 29Q23 23 17 23Q23 23 23 17" fill="'+paper+'" stroke="'+edge+'" stroke-width="1.3"/>':''}
    </g>`,2,2,active?'pointer':'default')
}
const heart=icon('<path d="M16 26C-10 10 9 0 16 10C23 0 42 10 16 26Z" fill="#ff8d91" stroke="#422437" stroke-width="3"/><path d="M16 26C-10 10 9 0 16 10C23 0 42 10 16 26Z" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M8 13Q8 10 11 10" stroke="white" stroke-width="2" fill="none"/>',16,16,'pointer')
const arrows='M7 11L2 16L7 21M25 11L30 16L25 21M11 16A5 5 0 1 1 21 16A5 5 0 1 1 11 16'
const drag=icon(`<g fill="none" stroke-linecap="round"><path d="${arrows}" stroke="#132337" stroke-width="4"/><path d="${arrows}" stroke="#ffeaaf" stroke-width="2"/></g>`,16,16,'ew-resize')
function reset(){
  cancelAnimationFrame(frame);frame=0;previous=null
  points.length=bursts.length=0
  if(canvas.value)canvas.value.hidden=true
}
function toggle(){
  enabled=!enabled
  try{localStorage.setItem(key,enabled?'on':'off')}catch{}
  sync()
}
defineExpose({toggle})
function sync(){
  reset()
  root.classList.toggle('flight-on',enabled&&fine.matches)
  for(const event of ['pointermove','pointerdown']){
    if(enabled&&fine.matches&&!calm.matches)window.addEventListener(event,track,{passive:true,capture:true})
    else window.removeEventListener(event,track,true)
  }
}
function track(e){
  if(!ctx||e.pointerType!=='mouse'||e.target.closest('input,textarea,select,[contenteditable],dialog,iframe,video,pre,code,p:not(button p,a p),h1,h2,h3:not(button h3),h4')||!root.contains(e.target)){
    if(previous)reset()
    return
  }
  const x=e.clientX,y=e.clientY,t=performance.now()
  const down=e.type==='pointerdown'
  if(!down&&e.buttons){reset();return}
  if(previous&&Math.hypot(x-previous.x,y-previous.y)>125)reset()
  const bird=e.target.closest('.bird')
  mode=bird?'bird':e.target.closest('button:enabled,a[href],summary')?'link':e.target.closest('.research-art .frame,.orbit')?'drag':'fly'
  if(down&&e.button===0){
    bursts.push({x,y,t,mode})
    if(bursts.length>4)bursts.shift()
  }
  previous={x,y,t}
  if(points.length===0||t-points.at(-1).t>6)points.push(previous)
  if(points.length>24)points.shift()
  if(!frame)frame=requestAnimationFrame(draw)
}
function draw(now){
  const {x,y}=previous,night=root.dataset.theme==='dark'
  const dusk=root.dataset.appearance==='dusk'
  const gold=dusk?'#ffc180':night?'#ffe1a1':'#c54921',blue=dusk?'#ff726a':night?'#92edff':'#423b47'
  const c=canvas.value
  c.hidden=false
  c.style.transform='translate3d('+(x-radius)+'px,'+(y-radius)+'px,0)'
  ctx.setTransform(2,0,0,2,2*(radius-x),2*(radius-y))
  ctx.clearRect(x-radius,y-radius,2*radius,2*radius)
  while(points.length&&now-points[0].t>150)points.shift()
  while(bursts.length&&now-bursts[0].t>440)bursts.shift()
  ctx.lineCap='round'
  for(let i=1;i<points.length;i++){
    const p=points[i-1],q=points[i],life=Math.min(1,1-(now-p.t)/150)
    if(Math.hypot(x-p.x,y-p.y)>116)continue
    for(let edge=0;edge<2;edge++){
      const d=edge?3:-1
      ctx.globalAlpha=life*life*(edge ? .48 : .8)
      ctx.strokeStyle=edge?blue:gold
      ctx.lineWidth=(edge?1:2.6)*life+.15
      ctx.beginPath();ctx.moveTo(p.x-d,p.y+d);ctx.lineTo(q.x-d,q.y+d);ctx.stroke()
    }
  }
  const age=Math.max(0,now-previous.t)
  if(mode==='link'&&age<360){
    ctx.globalAlpha=.85*(1-age/360)
    ctx.strokeStyle=gold;ctx.lineWidth=1.6
    const r=13+8*Math.exp(-age/70)
    for(let i=0;i<4;i++){
      const a=age*.003+i*Math.PI/2
      ctx.beginPath();ctx.arc(x,y,r,a,a+.56);ctx.stroke()
    }
  }
  for(const p of bursts){
    const f=Math.max(0,(now-p.t)/440),r=6+33*(1-(1-f)**3)
    ctx.globalAlpha=1-f;ctx.lineWidth=1.6-f;ctx.strokeStyle=gold
    ctx.beginPath();ctx.arc(p.x,p.y,r*.78,0,Math.PI*2);ctx.stroke()
    for(let i=0;i<7;i++){
      const a=i*2*Math.PI/7+.2
      ctx.save()
      ctx.translate(p.x+r*Math.cos(a),p.y+r*Math.sin(a)-(p.mode==='bird'?f*20:0))
      ctx.fillStyle=p.mode==='bird'?'#ff96a5':i%2?gold:blue
      ctx.scale(1-f*.75,1-f*.75)
      ctx.beginPath()
      if(p.mode==='bird'){
        ctx.moveTo(0,5);ctx.bezierCurveTo(-10,-2,-3,-7,0,-3);ctx.bezierCurveTo(3,-7,10,-2,0,5)
      }else{
        ctx.rotate(a);ctx.moveTo(-4,0);ctx.lineTo(0,-1.6);ctx.lineTo(4,0);ctx.lineTo(0,1.6)
      }
      ctx.fill();ctx.restore()
    }
  }
  if(points.length>1||bursts.length||(mode==='link'&&age<360))frame=requestAnimationFrame(draw)
  else reset()
}
onMounted(()=>{
  root=canvas.value.closest('.portfolio')
  ctx=canvas.value.getContext('2d')
  for(const dark of [true,false]){
    const suffix=dark?'night':'day'
    root.style.setProperty('--wing-'+suffix,wing(dark,false))
    root.style.setProperty('--link-'+suffix,wing(dark,true))
  }
  root.style.setProperty('--wing-dusk',wing(true,false,true))
  root.style.setProperty('--link-dusk',wing(true,true,true))
  root.style.setProperty('--wing-heart',heart)
  root.style.setProperty('--wing-drag',drag)
  sync()
  fine.addEventListener('change',sync);calm.addEventListener('change',sync)
  document.addEventListener('pointerleave',reset)
  window.addEventListener('blur',reset)
})
onBeforeUnmount(()=>{
  enabled=false;sync()
  fine.removeEventListener('change',sync);calm.removeEventListener('change',sync)
  document.removeEventListener('pointerleave',reset)
  window.removeEventListener('blur',reset)
})
</script>
<template><canvas class="wing-trail" ref="canvas" width="560" height="560" aria-hidden="true" hidden></canvas></template>
<style>
.wing-trail{pointer-events:none;position:fixed;left:0;top:0;width:280px;height:280px;z-index:10000}
.flight-on[data-theme=light]{--wing:var(--wing-day);--wing-link:var(--link-day)}
.flight-on[data-theme=dark]{--wing:var(--wing-night);--wing-link:var(--link-night)}
.flight-on[data-appearance=dusk]{--wing:var(--wing-dusk);--wing-link:var(--link-dusk)}
.flight-on{cursor:var(--wing)}
.flight-on :where(p,pre,code,blockquote,article li,h1,h2,h3,h4,[contenteditable=true]){cursor:text}
.flight-on :where(a[href],button:enabled,summary),.flight-on :is(a[href],button:enabled,summary) :is(p,h3,h4){cursor:var(--wing-link)}
.flight-on .hot .zone.bird{cursor:var(--wing-heart)}
.flight-on .research-art .frame,.flight-on .atlas .orbit{cursor:var(--wing-drag)}
.flight-on :where(textarea,input,select,video,iframe){cursor:auto}
.flight-on .atlas .orbit:active,.flight-on .research-art .frame:active{cursor:grabbing}
</style>
