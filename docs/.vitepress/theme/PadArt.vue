<script setup>
defineProps({
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  width: { type: Number, required: true },
  tilt: { type: Number, default: 0 },
  cord: { type: Boolean, default: false }
})

const buttons = [[520, 132], [572, 184], [520, 236], [468, 184]]
const cross = (y) => `M144 ${y}h32v32h32v32h-32v32h-32v-32h-32v-32h32z`
</script>

<template>
  <g class="pad" :transform="`translate(${x} ${y}) rotate(${tilt}) scale(${width / 576}) translate(-340 -184)`">
    <ellipse class="ground" cx="340" cy="318" rx="270" ry="26" />
    <g v-if="cord" class="cord">
      <path d="M86 284C50 316 26 344 22 380" />
      <path d="M96 292C66 322 34 350 24 380" />
      <path class="strap" d="M22 386C18 420 22 448 34 474" />
    </g>
    <rect class="shoulder" x="202" y="52" width="70" height="24" rx="6" />
    <rect class="shoulder" x="408" y="52" width="70" height="24" rx="6" />
    <path class="trigger" d="M190 60H136A88 88 0 0 0 59.800 104" />
    <path class="trigger" d="M490 60H544A88 88 0 0 1 620.200 104" />
    <rect class="side" x="52" y="76" width="576" height="240" rx="84" />
    <rect class="body" x="52" y="64" width="576" height="240" rx="84" />
    <rect class="shine" x="55" y="67" width="570" height="234" rx="81" />
    <g class="small">
      <circle cx="295" cy="132" r="20" />
      <circle cx="385" cy="132" r="20" />
      <circle cx="306" cy="236" r="20" />
      <circle cx="374" cy="236" r="20" />
      <path d="M285 132h20M375 132h20M385 122v20" />
      <path class="home" d="M374 247l-10-10a5.500 5.500 0 0 1 7.800-7.800l2.200 2.200 2.200-2.200a5.500 5.500 0 0 1 7.800 7.800z" />
    </g>
    <path class="edge" :d="cross(142)" />
    <path class="face" :d="cross(136)" />
    <template v-for="[cx, cy] in buttons" :key="`${cx}-${cy}`">
      <circle class="under" :cx="cx" :cy="cy + 6" r="26" />
      <circle class="face round" :cx="cx" :cy="cy" r="26" />
    </template>
  </g>
</template>

<style scoped>
.pad {
  --body: #5f8ad6;
  --side: #3d62a8;
  --edge: #3a5b9c;
  --face: #f6f7fa;
  --shoulder: #a9b0c6;
}

.ground { fill: rgba(11, 17, 23, 0.28); filter: blur(14px); }
.dark .ground { fill: rgba(0, 0, 0, 0.6); }
.body { fill: var(--body); }
.side { fill: var(--side); }
.shine { fill: none; stroke: rgba(255, 255, 255, 0.2); stroke-width: 5; }
.shoulder { fill: var(--shoulder); }
.trigger { fill: none; stroke: var(--shoulder); stroke-width: 10; stroke-linecap: round; }
.small circle { fill: #6f98e0; stroke: #34548f; stroke-width: 3; }
.small path { fill: none; stroke: #16294d; stroke-width: 4; stroke-linecap: round; }
.small .home { fill: #16294d; stroke: none; }
.edge { fill: var(--edge); stroke: var(--edge); stroke-width: 10; stroke-linejoin: round; }
.under { fill: var(--edge); }
.face { fill: var(--face); stroke: var(--face); stroke-width: 10; stroke-linejoin: round; }
.face.round { stroke: none; }
.cord path { fill: none; stroke: #8fb0ea; stroke-width: 5; stroke-linecap: round; }
.cord .strap { stroke: #4d77c2; stroke-width: 17; }
</style>
