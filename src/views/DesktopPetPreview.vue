<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const directions = [
  { id: 'front', label: '向前', arrow: '↓' },
  { id: 'back', label: '向后', arrow: '↑' },
  { id: 'left', label: '向左', arrow: '←' },
  { id: 'right', label: '向右', arrow: '→' },
]
const direction = ref('front')
const playing = ref(true)
const visible = ref(true)
const reduced = ref(false)
const root = ref(null)
const video = ref(null)
const selected = computed(() => directions.find(item => item.id === direction.value))
const running = computed(() => playing.value && visible.value && !reduced.value)
let observer, motion
function updateMotion() { reduced.value = motion.matches }
function syncPlayback() {
  if (!video.value) return
  if (running.value) video.value.play().catch(() => {})
  else video.value.pause()
}
watch([running, direction], async () => { await nextTick(); syncPlayback() })
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotion(); motion.addEventListener('change', updateMotion)
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting })
  observer.observe(root.value)
})
onUnmounted(() => { observer?.disconnect(); motion?.removeEventListener('change', updateMotion) })
</script>

<template>
  <div ref="root" class="duo-demo" :data-direction="direction" :data-running="running">
    <div class="duo-heading"><span>经典奶龙</span><span>自定义动态形象</span></div>
    <div class="duo-stage">
      <video :key="direction" ref="video" class="duo-video" :src="'/desktop-assistant/preview-classic-' + direction + '.mp4?v=20261202-direction'" :poster="'/desktop-assistant/preview-classic-' + direction + '.jpg?v=20261202-direction'" :aria-label="'经典奶龙' + selected.label + '移动演示短片'" width="320" height="240" preload="metadata" muted loop playsinline @loadeddata="syncPlayback">你的浏览器不支持视频预览。</video>
    </div>
    <div class="duo-controls" aria-label="角色移动方向"><button v-for="item in directions" :key="item.id" type="button" :aria-pressed="direction === item.id" @click="direction = item.id"><span aria-hidden="true">{{ item.arrow }}</span>{{ item.label }}</button></div>
    <div class="duo-footer"><p aria-live="polite">{{ selected.label }}移动 · 网页演示短片</p><button type="button" :disabled="reduced" :aria-pressed="!playing" @click="playing = !playing">{{ reduced ? '已减少动态效果' : playing ? '暂停动画' : '播放动画' }}</button></div>
  </div>
</template>

<style scoped>
.duo-demo { color:#244d64; }
.duo-heading,.duo-footer { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; }
.duo-heading { padding:5px 6px 12px; font-size:.76rem; font-weight:550; }
.duo-heading > span:last-child { font-size:.63rem; color:#577b87; font-weight:400; }
.duo-stage { display:grid; place-items:center; aspect-ratio:4/3; border:1px solid #bedadf; border-radius:14px; background:#eaf6f7; }
.duo-video { display:block; inline-size:100%; block-size:auto; aspect-ratio:4/3; border-radius:14px; }
.duo-controls { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:7px; margin-top:13px; }
.duo-controls button { display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:5px; border:1px solid #b5cfdc; border-radius:8px; min-block-size:43px; padding:7px 3px; background:#f8fcff; color:#355f75; font-size:.72rem; }
.duo-controls button[aria-pressed='true'] { background:#deeee9; color:#17694f; border-color:#6faf9b; }
.duo-controls button:hover { border-color:#377e9e; }
.duo-footer { margin-top:9px; }
.duo-footer p { color:#547685; font-size:.62rem; }
.duo-footer button { padding:7px; min-block-size:36px; border:0; background:transparent; color:#1769aa; font-size:.65rem; }
@media (max-width:400px) { .duo-controls { gap:5px; }.duo-controls button { font-size:.67rem; } }
</style>
