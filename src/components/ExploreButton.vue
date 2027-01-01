<template>
  <button class="explore-trigger" type="button" aria-haspopup="dialog" title="打开全部互动功能">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="2" y="3" width="8" height="8" rx="2.2"/>
      <rect x="2" y="14" width="8" height="8" rx="2.2"/>
      <rect x="13" y="14" width="8" height="8" rx="2.2"/>
      <path d="M17 0 Q18 5 23 6 Q18 7 17 12 Q16 7 11 6 Q16 5 17 0Z"/>
    </svg>
    探索
  </button>
</template>
<style scoped>
.portfolio button.explore-trigger{
 display:inline-flex;align-items:center;justify-content:center;gap:5px;position:relative;
 color:#fff;background:linear-gradient(118deg,#be2a20,#991d1c);box-shadow:0 3px 11px #98271b29,inset 0 0 0 1px #fff3;
 font:650 clamp(13px,.9vw,15px)/1 var(--font);letter-spacing:.03em;
 border:0;padding:0 12px;height:34px;min-height:34px;white-space:nowrap;border-radius:30px;
 transition:transform .25s,box-shadow .25s
}
[data-theme=dark] button.explore-trigger{
 color:#241724;background:linear-gradient(115deg,#fff3bf,#ffc36c);
 box-shadow:0 0 12px #ffb66336,inset 0 0 0 1px #fff6
}
[data-appearance=dusk] button.explore-trigger{background:linear-gradient(110deg,#ffe2a7,#ff986f)}
.portfolio button.explore-trigger:hover{transform:translateY(-2px);box-shadow:0 6px 19px #ff945583}
[data-appearance=dusk] .cover .quick .explore-trigger:hover{color:#241724}
.explore-trigger::before{content:"";position:absolute;inset:-6px 0}
button path{transform-origin:17px 6px}
@media(prefers-reduced-motion:no-preference){
 button path{animation:twinkle 4s infinite}
 @keyframes twinkle{0%,65%,100%{transform:scale(1)}80%{transform:scale(.68) rotate(45deg)}94%{transform:scale(1.12) rotate(90deg)}}
}
@media(max-width:1170px){
 .portfolio button.explore-trigger{padding-inline:10px;font-size:13px;gap:4px;min-height:32px;height:32px}
}
@media(max-width:510px){
 .portfolio button.explore-trigger{padding-inline:9px;gap:3px}
 svg{width:14px}
}
</style>
