<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { PhArrowLeft, PhArrowRight } from '@phosphor-icons/vue'
import { software } from '../content/software'
const route=useRoute()
const index=computed(()=>software.findIndex(app=>app.path===route.path))
const next=computed(()=>software[(index.value+1)%software.length])
</script>
<template>
  <nav class="rail" aria-label="切换项目">
    <RouterLink :to="{path:'/my-projects',query:{app:route.path.split('/').at(-1)}}"><PhArrowLeft/>我的项目</RouterLink>
    <span><i v-for="(app,i) in software" :key="app.path" :class="{on:index===i}"></i></span>
    <RouterLink :to="next.path">{{ next.name }}<PhArrowRight/></RouterLink>
  </nav>
</template>
<style scoped>
.rail,.rail a,.rail span { display:flex; align-items:center; gap:10px; }
.rail { justify-content:space-between; margin:0 0 22px; position:relative; }
.rail a { min-height:44px; font-size:14px; color:var(--text-secondary); }
.rail a:hover { color:var(--accent); }
.rail span { position:absolute; left:50%; translate:-50%; gap:5px; }
.rail i { width:16px; height:3px; border-radius:2px; background:var(--border); }
.rail i.on { width:32px; background:var(--accent); }
@media(max-width:510px){ .rail span{display:none} }
</style>
