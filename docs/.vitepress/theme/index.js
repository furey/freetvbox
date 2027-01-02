import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import { h, onMounted, watch } from 'vue'
import Diagram from './Diagram.vue'
import FilmPlayer from './FilmPlayer.vue'
import FreetvarrDemo from './FreetvarrDemo.vue'
import GameController from './GameController.vue'
import HeroGlow from './HeroGlow.vue'
import NavWordmark from './NavWordmark.vue'
import ServiceModeKeys from './ServiceModeKeys.vue'
import SourceCard from './SourceCard.vue'
import TvFrame from './TvFrame.vue'
import TwoPlayers from './TwoPlayers.vue'
import { realignHashAfterReflow } from './hashRealign.js'
import './custom.css'

const themeColours = { dark: '#0b1117', light: '#ffffff' }

const syncThemeColour = (isDark) => {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', isDark ? themeColours.dark : themeColours.light)
}

const preparePageForPrint = () => {
  const { classList } = document.documentElement
  let wasDark = false
  let closedDetails = []
  addEventListener('beforeprint', () => {
    wasDark = classList.contains('dark')
    classList.remove('dark')
    closedDetails = [...document.querySelectorAll('.vp-doc details:not([open])')]
    closedDetails.forEach((details) => { details.open = true })
  })
  addEventListener('afterprint', () => {
    classList.toggle('dark', wasDark)
    closedDetails.forEach((details) => { details.open = false })
  })
}

export default {
  extends: DefaultTheme,
  enhanceApp: ({ app }) => {
    app.component('Diagram', Diagram)
    app.component('FilmPlayer', FilmPlayer)
    app.component('FreetvarrDemo', FreetvarrDemo)
    app.component('GameController', GameController)
    app.component('ServiceModeKeys', ServiceModeKeys)
    app.component('SourceCard', SourceCard)
    app.component('TvFrame', TvFrame)
    app.component('TwoPlayers', TwoPlayers)
  },
  setup: () => {
    const { isDark } = useData()
    const route = useRoute()
    onMounted(() => {
      preparePageForPrint()
      watch(isDark, syncThemeColour, { immediate: true })
      watch(() => route.path, () => realignHashAfterReflow(location.hash))
      realignHashAfterReflow(location.hash)
    })
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () => h('div', { class: 'ftv-bar-ruler', 'aria-hidden': 'true' }),
      'nav-bar-title-after': () => h(NavWordmark),
      'home-hero-before': () => h(HeroGlow),
      'home-hero-image': () => h(TvFrame)
    })
}
