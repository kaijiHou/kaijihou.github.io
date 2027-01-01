<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { framing,river } from './river'
import day from '../assets/home/book-art.webp'
import nightArt from '../assets/home/studio-art.webp'
import dayPhone from '../assets/home/book-portrait.webp'
import nightPhone from '../assets/home/studio-portrait.webp'

const props = defineProps({ night: Boolean, chapter: Number })
const stage = ref(null)
const effects = ref(null)
const photo=ref(null)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const portrait = window.matchMedia('(max-aspect-ratio: 1/1)')
function move(event) {
  if (event.pointerType !== 'mouse' || reduced.matches) return
  const el = stage.value
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', ((.5 - (event.clientX - rect.left) / rect.width) * 1.2) + '%')
  el.style.setProperty('--my', ((.5 - (event.clientY - rect.top) / rect.height) * 1.2) + '%')
}
function center() {
  stage.value.style.removeProperty('--mx')
  stage.value.style.removeProperty('--my')
}
defineExpose({ move, center })

// Only paint while the cover is visible. The rain is confined to the window.
let observer, resize, frame, visible = false, lastTime = 0
const drops = Array.from({ length: 135 }, () => ({
  x: Math.random(), y: Math.random(), depth: Math.random(), phase: Math.random() * Math.PI * 2,
}))
// Use the same crop as the picture, including its contain-like frame on tablets.
function placeSun() {
  const container=stage.value, img=photo.value
  if(!container || !img || props.night)return
  const w=img.clientWidth,h=img.clientHeight
  const phone=portrait.matches
  const [iw,ih,cx,cy,d]=phone?[909,1731,114,765,151]:[1585,992,560,221,150]
  const scale=Math.max(w/iw,h/ih)
  const [px,py]=getComputedStyle(img).objectPosition.split(' ').map(p=>parseFloat(p)/100)
  const X=(container.clientWidth-w)+(w-iw*scale)*px+cx*scale
  const verticalAlign = phone ? (container.clientWidth/container.clientHeight < .57 ? .47 : 0) : .5
  const Y=(container.clientHeight-h)*verticalAlign+(h-ih*scale)*py+cy*scale
  const style=container.parentElement.style
  style.setProperty('--art-left',X-cx*scale+'px')
  style.setProperty('--art-top',Y-cy*scale+'px')
  style.setProperty('--art-width',iw*scale+'px')
  style.setProperty('--art-height',ih*scale+'px')
  style.setProperty('--sun-x',X+'px')
  style.setProperty('--sun-y',Y+'px')
  style.setProperty('--sun-size',d*scale+'px')
}
function size() {
  placeSun()
  const canvas = effects.value
  const ratio = Math.min(devicePixelRatio, 1.5)
  canvas.width = Math.round(canvas.clientWidth * ratio)
  canvas.height = Math.round(canvas.clientHeight * ratio)
  // The reduced-motion stylesheet hides the canvas, but the room is still interactive.
  if(!props.night)return
  const f=framing(stage.value.clientWidth,stage.value.clientHeight,portrait.matches)
  for(const k of ['width','height','left','top'])stage.value.parentElement.style.setProperty('--art-'+k,f[k]+'px')
}
function paint(t) {
  frame = requestAnimationFrame(paint)
  if (t - lastTime < 32) return
  const dt = Math.min(t - lastTime, 64) / 1000
  lastTime = t
  const canvas = effects.value
  const ctx = canvas.getContext('2d')
  const w = canvas.width, h = canvas.height
  const phone = portrait.matches
  ctx.clearRect(0, 0, w, h)
  const raining = props.night
  if(raining){
    const f=framing(w,h,phone)
    ctx.save();ctx.translate(f.left,f.top);ctx.scale(f.scale,f.scale)
    river(ctx,photo.value,phone,t/1000)
    ctx.restore()
  }
  const count = raining ? (phone ? 76 : 135) : (phone ? 12 : 25)
  for (let i = 0; i < count; i++) {
    const p = drops[i]
    const d = p.depth
    p.y = (p.y + dt * (raining ? .12 + .48 * d : .026 + .04 * d)) % 1
    const phase = p.phase + t * .0016
    const fade = Math.min(1, p.y * 8, (1 - p.y) * 8)
    if (raining) {
      const x = w * (phone ? .07 + .81 * p.x : .32 + .45 * p.x)
      const y = h * ((phone ? .04 : .14) + p.y * (phone ? .5 : .35))
      const len = (4 + d * 14) * h / 1100
      ctx.strokeStyle = 'rgba(211,208,255,' + (.05 + d * .28) * fade + ')'
      ctx.lineWidth = .55 + d * .8
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x - len * .07, y + len)
      ctx.stroke()
    } else {
      const x = w * ((phone ? .1 : .36) + p.x * (phone ? .92 : .67) - p.y * .11 + Math.sin(phase) * .026)
      const y = h * ((phone ? .38 : .17) + p.y * (phone ? .39 : .56))
      const radius = (.002 + d * .0038) * Math.min(w, h)
      ctx.fillStyle = 'rgba(221,73,93,' + (.22 + .46 * d) * fade + ')'
      ctx.beginPath()
      ctx.ellipse(x, y, radius, radius * (.18 + .4 * Math.abs(Math.sin(phase))), -phase, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}
function sync() {
  cancelAnimationFrame(frame)
  if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(paint)
  else {
    center()
    effects.value.getContext('2d').clearRect(0, 0, effects.value.width, effects.value.height)
  }
}
watch(() => props.night, ()=>{center();size()},{flush:'post'})
onMounted(() => {
  size()
  resize = new ResizeObserver(size)
  resize.observe(stage.value)
  observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
  observer.observe(stage.value)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
})
onBeforeUnmount(() => {
  observer.disconnect()
  resize.disconnect()
  document.removeEventListener('visibilitychange', sync)
  reduced.removeEventListener('change', sync)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="art" ref="stage" aria-hidden="true">
    <Transition name="reveal">
      <picture :key="night" :class="night ? 'window' : 'paper'" :data-chapter="night ? null : chapter">
        <source media="(max-aspect-ratio: 1/1)" :srcset="night ? nightPhone : dayPhone">
        <img ref="photo" @load="placeSun" :src="night ? nightArt : day" alt="" fetchpriority="high" draggable="false">
      </picture>
    </Transition>
    <canvas ref="effects"></canvas>
  </div>
</template>

<style scoped>
.art, picture, img, canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.art { overflow: hidden; z-index: -1; }
img { object-fit: cover; transform: translate(var(--mx, 0),var(--my, 0)) scale(1.014); transition: transform 1.1s cubic-bezier(.15,.69,.2,1); }
.paper img { object-position: 52% 23%; }
.window img { object-position: center 34%; }
.art canvas {transform:translate(var(--mx,0),var(--my,0)) scale(1.014);transition:transform 1.1s cubic-bezier(.15,.69,.2,1)}
.art { perspective:1000px }
.art::after {content:'';position:absolute;inset:-6%;background:radial-gradient(ellipse 40% 60% at 8% 95%,#ffa54019,transparent),radial-gradient(ellipse at 91% 8%,#94cfff17,transparent 42%);transform:translate(calc(var(--mx,0%) * -4),calc(var(--my,0%) * -3));transition:transform .8s;mix-blend-mode:screen}
picture { transition: transform 1.15s cubic-bezier(.24,.72,.16,1); }
.paper[data-chapter="0"] { transform-origin: 47% 40%; transform: scale(1.052); }
.paper[data-chapter="1"] { transform-origin: 76% 46%; transform: scale(1.037); }
.paper[data-chapter="2"] { transform-origin: 86% 32%; transform: scale(1.045); }
.reveal-enter-active, .reveal-leave-active { transition: opacity .55s ease, transform .68s ease; }
.reveal-enter-from { opacity: 0; transform: scale(1.06); }
.reveal-leave-to { opacity: 0; transform: scale(1.025); }
@media (max-aspect-ratio: 1/1) {
  .paper { height:min(100%,193vw);top:47%;translate:0 -47% }
  .paper img { object-position: center 38%;mask-image:linear-gradient(transparent,black 11%,black 89%,transparent) }
  .window img { object-position: center 47%; }
}
@media (orientation: landscape) and (max-aspect-ratio: 156/100) {
  .paper { height: min(100%, 66vw); top: 50%; translate: 0 -50%; }
  .paper img { object-position: 32% center; mask-image: linear-gradient(transparent, #000 6%, #000 94%, transparent); }
}
@media (orientation: portrait) and (min-aspect-ratio: 57/100) {
  .paper { height: 90%; top:0; translate:none; }
  .paper img { object-position: center 37%; mask-image: linear-gradient(#000 94%, transparent); }
}
@media (orientation: landscape) and (min-aspect-ratio: 19/10) and (max-height: 520px) {
  .paper { left: auto; width: min(100%, 176svh); }
  .paper img { mask-image: linear-gradient(to right, transparent, #000 14%); }
  .window img { object-position: center 28%; }
}
@media (prefers-reduced-motion: reduce) {
  picture, img { transform: none !important; transition: none !important; }
  canvas { display: none; }
}
</style>
