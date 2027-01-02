<script setup>
import { withBase } from 'vitepress'
import { ref, onMounted, onUnmounted } from 'vue'

const DEMO = '/freetvarr/demo.mp4'
const SMALL_DEMO = '/freetvarr/demo-1x.mp4'
const SHARP_SCREEN = '(min-resolution: 2dppx) and (min-width: 768px)'
const NEAR_VIEW = '200px'

const video = ref(null)
let stopWatching = () => {}

const play = (el) => el.play?.().catch(() => {})

const playWhileNearView = (el) => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) return play(el)
    el.pause()
  }, { rootMargin: NEAR_VIEW })
  observer.observe(el)
  return () => observer.disconnect()
}

const showControlsInFullScreen = () => {
  if (video.value) video.value.controls = document.fullscreenElement === video.value
}

const playFullScreen = () => {
  const el = video.value
  if (!el) return
  play(el)
  if (el.requestFullscreen) return el.requestFullscreen().catch(() => {})
  el.webkitEnterFullscreen?.()
}

onMounted(() => {
  const el = video.value
  if (!el) return
  el.muted = true
  document.addEventListener('fullscreenchange', showControlsInFullScreen)
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return
  stopWatching = playWhileNearView(el)
})

onUnmounted(() => {
  stopWatching()
  document.removeEventListener('fullscreenchange', showControlsInFullScreen)
})
</script>

<template>
  <div class="browser">
    <div class="browser__bar screen-only">
      <span class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="browser__address" aria-hidden="true">http://freetvarr.lan</span>
      <button
        type="button"
        class="browser__full-screen"
        aria-label="Play the video full screen"
        title="Full screen"
        @click="playFullScreen"
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>
    <video
      ref="video"
      :poster="withBase('/diagrams/freetvarr-demo.jpg')"
      loop
      muted
      playsinline
      preload="none"
      aria-label="Freetvarr in a browser: Home, live TV, recording from the TV guide, Recordings and a show page"
      @dblclick="playFullScreen"
    >
      <source :src="DEMO" :media="SHARP_SCREEN" type="video/mp4" />
      <source :src="SMALL_DEMO" type="video/mp4" />
    </video>
  </div>
</template>

<style scoped>
.browser {
  margin: 24px 0;
  overflow: hidden;
  border: 1px solid var(--ftv-hairline);
  border-radius: 12px;
  background: var(--ftv-surface-1);
}

:root:not(.dark) .browser { border-color: rgba(11, 17, 23, 0.165); }

.browser__bar {
  position: relative;
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--ftv-hairline);
}

.browser__dots {
  display: flex;
  gap: 8px;
}

.browser__dots i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  opacity: 0.45;
}

.browser__address {
  position: absolute;
  left: 50%;
  max-width: 60%;
  overflow: hidden;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  white-space: nowrap;
  text-overflow: ellipsis;
  transform: translateX(-50%);
}

.browser__full-screen {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-left: auto;
  border-radius: 6px;
  color: var(--vp-c-text-3);
}

.browser__full-screen:hover {
  color: var(--vp-c-text-1);
  background: var(--ftv-hairline);
}

video {
  display: block;
  width: 100%;
  aspect-ratio: 1280 / 800;
  background: #0b1117;
  object-fit: cover;
}

video:fullscreen {
  background: #000;
  object-fit: contain;
}

@media print {
  .browser__full-screen { display: none; }
}
</style>
