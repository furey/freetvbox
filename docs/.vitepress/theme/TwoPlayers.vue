<script setup>
import { withBase } from 'vitepress'
import PadArt from './PadArt.vue'

defineProps({ alt: { type: String, required: true } })

const drawings = {
  wide: {
    box: [680, 480], tv: [46, 8, 588, 331], padWidth: 236, cord: true, textSize: 16,
    players: [{ x: 172, y: 341, tilt: -6, labelY: 440 }, { x: 508, y: 341, tilt: 6, labelY: 440 }]
  },
  phone: {
    box: [360, 342], tv: [30, 22, 300, 169], padWidth: 152, halves: [198, 162], textSize: 15,
    players: [{ x: 90, y: 242, tilt: 0, labelY: 316 }, { x: 270, y: 242, tilt: 0, labelY: 316 }]
  }
}

const picture = (name) => withBase(`/diagrams/two-players-${name}`)
const balls = [picture('ball-white.png'), picture('ball-blue.png')]
const firstHalf = ({ halves: [top, bottom], box: [, height] }) => `M0 0H${top}L${bottom} ${height}H0z`
</script>

<template>
  <figure class="two-players screen-only">
    <svg
      v-for="({ box, tv, halves, players, padWidth, cord, textSize }, size) in drawings" :key="size"
      :class="size" :viewBox="`0 0 ${box.join(' ')}`" role="img" :aria-label="alt"
    >
      <defs>
        <clipPath :id="`two-players-screen-${size}`">
          <rect :x="tv[0]" :y="tv[1]" :width="tv[2]" :height="tv[3]" rx="6" />
        </clipPath>
        <clipPath v-if="halves" :id="`two-players-halves-${size}`">
          <rect :width="box[0]" :height="box[1]" rx="18" />
        </clipPath>
      </defs>
      <g v-if="halves" :clip-path="`url(#two-players-halves-${size})`">
        <rect class="half-two" :width="box[0]" :height="box[1]" />
        <path class="half-one" :d="firstHalf({ halves, box })" />
      </g>
      <rect class="rim" :x="tv[0] - 7" :y="tv[1] - 7" :width="tv[2] + 14" :height="tv[3] + 14" rx="13" />
      <rect class="bezel" :x="tv[0] - 6" :y="tv[1] - 6" :width="tv[2] + 12" :height="tv[3] + 12" rx="12" />
      <image
        :href="picture('golf.webp')" :x="tv[0]" :y="tv[1]" :width="tv[2]" :height="tv[3]"
        preserveAspectRatio="xMidYMid slice" :clip-path="`url(#two-players-screen-${size})`"
      />
      <PadArt
        v-for="{ x, y, tilt } in players" :key="`pad-${x}`"
        :x="x" :y="y" :tilt="tilt" :width="padWidth" :cord="cord"
      />
      <g v-for="({ x, labelY }, index) in players" :key="`label-${x}`">
        <image
          :href="balls[index]" :x="x - textSize * 2.9" :y="labelY - textSize * 1.02"
          :width="textSize * 1.3" :height="textSize * 1.3"
        />
        <text :x="x - textSize * 1.2" :y="labelY" :font-size="textSize">Player {{ index + 1 }}</text>
      </g>
    </svg>
  </figure>
  <p class="print-only"><img :src="picture('print.png')" :alt="alt" /></p>
</template>

<style scoped>
.two-players {
  max-width: 680px;
  margin: 24px auto;
}

svg {
  display: block;
  width: 100%;
  height: auto;
}

.phone {
  max-width: 400px;
  margin: 0 auto;
}

.bezel { fill: #141a21; }
.rim { fill: var(--ftv-field-edge); }
.half-one { fill: #e6ebf0; }
.half-two { fill: #cbe5ff; }
.dark .half-one { fill: #26323e; }
.dark .half-two { fill: #123a5e; }

text {
  fill: var(--vp-c-text-1);
  font-weight: 600;
}

@media (min-width: 640px) {
  .phone {
    display: none;
  }
}

@media (max-width: 639px) {
  .wide {
    display: none;
  }
}
</style>
