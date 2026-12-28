<template>
  <button type="button" class="kai-brand" aria-label="侯开纪，返回首页">
    <img src="/kai.png" width="44" height="44" alt="">
    KAIPLAY
  </button>
</template>

<style scoped>
.kai-brand {
  display: inline-flex;
  align-items: center;
  gap: .52em;
  font: 800 clamp(19px, 1.67vw, 32px)/1 var(--font);
  letter-spacing: .045em;
  min-height: 44px;
  padding: 0;
  background: none;
  border: 0;
  color: inherit;
}
.kai-brand img { width: 1.64em; height: 1.64em; transition: transform .4s; }
.kai-brand:hover img { transform: translateX(.08em) rotate(-6deg); }
[data-theme="dark"] .kai-brand img { filter: brightness(0) invert(1); }
.topbar .kai-brand { font-size: 19px; }
@media (max-width: 600px) { .kai-brand { font-size: 17px; } }
</style>
