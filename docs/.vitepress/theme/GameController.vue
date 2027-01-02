<script setup>
import { withBase } from 'vitepress'

defineProps({
  href: { type: String, required: true },
  alt: { type: String, required: true }
})

const faceButtons = [
  { name: 'X', x: 520, y: 132 },
  { name: 'A', x: 572, y: 184 },
  { name: 'B', x: 520, y: 236 },
  { name: 'Y', x: 468, y: 184 }
]

const padArms = [
  { name: 'up', x: 139, y: 131, width: 42, height: 32 },
  { name: 'down', x: 139, y: 205, width: 42, height: 32 },
  { name: 'left', x: 107, y: 163, width: 32, height: 42 },
  { name: 'right', x: 181, y: 163, width: 32, height: 42 }
]

const crossPoints = (y) => [
  [144, y], [176, y], [176, y + 32], [208, y + 32], [208, y + 64], [176, y + 64],
  [176, y + 96], [144, y + 96], [144, y + 64], [112, y + 64], [112, y + 32], [144, y + 32]
].map((point) => point.join()).join(' ')
</script>

<template>
  <a class="controller screen-only" :href="href" target="_blank" rel="noreferrer">
    <svg viewBox="0 0 680 340" role="img" :aria-label="alt">
      <defs>
        <linearGradient id="controller-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" class="shade-top" />
          <stop offset="0.5" stop-color="#5f8ad6" />
          <stop offset="1" class="shade-bottom" />
        </linearGradient>
      </defs>
      <g class="key">
        <rect class="hit" x="202" y="46" width="70" height="18" />
        <rect class="cap shoulder" x="202" y="52" width="70" height="24" rx="6" />
      </g>
      <g class="key">
        <rect class="hit" x="408" y="46" width="70" height="18" />
        <rect class="cap shoulder" x="408" y="52" width="70" height="24" rx="6" />
      </g>
      <g class="key">
        <path class="hit trigger" d="M190 60H136A88 88 0 0 0 59.800 104" />
        <path class="cap shoulder trigger" d="M190 60H136A88 88 0 0 0 59.800 104" />
      </g>
      <g class="key">
        <path class="hit trigger" d="M490 60H544A88 88 0 0 1 620.200 104" />
        <path class="cap shoulder trigger" d="M490 60H544A88 88 0 0 1 620.200 104" />
      </g>
      <rect x="52" y="64" width="576" height="240" rx="84" fill="url(#controller-shade)" />
      <g class="key">
        <circle class="hit" cx="295" cy="132" r="22" />
        <g class="cap small">
          <circle cx="295" cy="132" r="20" />
          <rect x="285" y="130" width="20" height="4" rx="2" />
        </g>
      </g>
      <g class="key">
        <circle class="hit" cx="385" cy="132" r="22" />
        <g class="cap small">
          <circle cx="385" cy="132" r="20" />
          <rect x="375" y="130" width="20" height="4" rx="2" />
          <rect x="383" y="122" width="4" height="20" rx="2" />
        </g>
      </g>
      <circle class="light" cx="340" cy="132" r="4" />
      <g class="key">
        <circle class="hit" cx="306" cy="236" r="22" />
        <g class="cap small">
          <circle cx="306" cy="236" r="20" />
          <path d="M306 224l3.500 7.200 7.900 1.100-5.700 5.600 1.400 7.900-7.100-3.800-7.100 3.800 1.400-7.900-5.700-5.600 7.900-1.100z" />
        </g>
      </g>
      <g class="key">
        <circle class="hit" cx="374" cy="236" r="22" />
        <g class="cap small">
          <circle cx="374" cy="236" r="20" />
          <path d="M374 247l-10-10a5.500 5.500 0 0 1 7.800-7.800l2.200 2.200 2.200-2.200a5.500 5.500 0 0 1 7.800 7.800z" />
        </g>
      </g>
      <g class="key cross">
        <polygon class="edge" :points="crossPoints(141)" />
        <polygon class="cap face" :points="crossPoints(136)" />
        <rect v-for="{ name, ...area } in padArms" :key="name" :class="['arm', name]" v-bind="area" />
      </g>
      <g v-for="{ name, x, y } in faceButtons" :key="name" class="key button">
        <circle class="edge" :cx="x" :cy="y + 4" r="25" />
        <g class="cap face">
          <circle :cx="x" :cy="y" r="25" />
          <text :x="x" :y="y + 8">{{ name }}</text>
        </g>
      </g>
    </svg>
  </a>
  <p class="print-only"><img :src="withBase('/diagrams/game-pad-print.png')" :alt="alt" /></p>
</template>

<style scoped>
.controller {
  --shade-top: #7aa1e6;
  --shade-bottom: #4b76c3;
  --shoulder: #a9b0c6;
  --edge: #34548f;
  --face: #f6f7fa;
  display: block;
  max-width: 680px;
  margin: 24px auto;
}

.dark .controller {
  --shade-top: #7299df;
  --shade-bottom: #466fb9;
  --shoulder: #aeb3c4;
  --edge: #1f3358;
  --face: #eceef4;
}

svg {
  display: block;
  width: 100%;
  height: auto;
}

.shade-top { stop-color: var(--shade-top); }
.shade-bottom { stop-color: var(--shade-bottom); }
.shoulder { fill: var(--shoulder); }

.trigger.trigger {
  fill: none;
  stroke-width: 10;
  stroke-linecap: round;
}

.shoulder.trigger { stroke: var(--shoulder); }
.hit { fill: transparent; }

.hit.trigger {
  stroke: transparent;
  stroke-width: 18;
}

.light,
.small rect,
.small path {
  fill: #16294d;
}

.small circle {
  fill: #6f98e0;
  stroke: #34548f;
  stroke-width: 2.5;
}

.edge {
  fill: var(--edge);
  stroke: var(--edge);
  opacity: 0.7;
}

.cross polygon {
  stroke-width: 10;
  stroke-linejoin: round;
}

.cross .face {
  fill: var(--face);
  stroke: var(--face);
}

.button .edge { stroke: none; }
.button .face circle { fill: var(--face); }

.button text {
  fill: #33456b;
  font-size: 22px;
  font-weight: 600;
  text-anchor: middle;
}

.arm { fill: transparent; }

.cap {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 90ms ease-out;
}

@media (hover: hover) {
  .key:hover .shoulder { transform: translateY(5px); }
  .key:hover .small { transform: translateY(1px) scale(0.9); }
  .button:hover .face { transform: translateY(4px); }
  .cross:hover .face { transform: translateY(3px); }
  .cross:has(.up:hover) .face { transform: translateY(1px) scaleY(0.96); }
  .cross:has(.down:hover) .face { transform: translateY(5px) scaleY(0.98); }
  .cross:has(.left:hover) .face { transform: translate(-2px, 3px); }
  .cross:has(.right:hover) .face { transform: translate(2px, 3px); }
}

@media (prefers-reduced-motion: reduce) {
  .cap {
    transition: none;
  }
}
</style>
