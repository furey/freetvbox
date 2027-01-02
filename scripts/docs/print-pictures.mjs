import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { delay, withChromePage } from './chrome-page.mjs'

const baseUrl = process.argv[2] ?? 'http://localhost:4173/freetvbox/'
const outFolder = process.argv[3] ?? fileURLToPath(new URL('../../docs/public/diagrams', import.meta.url))
const icons = JSON.parse(readFileSync(new URL('../diagrams/lucide-icons.json', import.meta.url), 'utf8'))

const main = () => withChromePage(async (page) => {
  await openForPrint({ page, path: 'service-mode' })
  await page.evaluate(`(${layOutKeys})(${JSON.stringify({ icons, remotes: REMOTES })})`)
  await savePicture({ page, name: 'service-mode-keys-print' })
  await openForPrint({ page, path: 'games' })
  await page.evaluate(`(${layOutGamePad})()`)
  await savePicture({ page, name: 'game-pad-print' })
  await openForPrint({ page, path: 'games' })
  await page.evaluate(`(${layOutTwoPlayers})()`)
  await savePicture({ page, name: 'two-players-print' })
})

const ARROWS = ['up', 'down', 'left', 'right'].map((arrow) => ({ arrow }))
const NUMBERS = ['6', '9', '1', '5'].map((label) => ({ label }))
const COVERED = { label: '123', note: 'with your hand over the top end' }
const RED = { isRed: true }
const REMOTES = [
  { title: 'Number keys', rows: [ARROWS, NUMBERS, [RED]] },
  { title: '123 button', rows: [ARROWS, [COVERED], NUMBERS, [COVERED], [RED]] }
]

const openForPrint = async ({ page, path }) => {
  await page.send('Emulation.setDeviceMetricsOverride',
    { width: 1360, height: 1000, deviceScaleFactor: 1, mobile: false })
  await page.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
  })
  await page.send('Page.navigate', { url: new URL(path, baseUrl).href })
  await delay(2000)
  await page.evaluate('document.fonts.ready.then(() => document.documentElement.classList.remove("dark"))')
}

const savePicture = async ({ page, name }) => {
  await delay(300)
  const clip = await page.evaluate(`(() => {
    const { x, y, width, height } = document.querySelector('.print-picture').getBoundingClientRect()
    return { x, y, width, height, scale: 1.5 }
  })()`)
  const { data } = await page.send('Page.captureScreenshot',
    { format: 'png', clip, captureBeyondViewport: true })
  writeFileSync(`${outFolder}/${name}.png`, Buffer.from(data, 'base64'))
  console.log(`${name}.png`)
}

const layOutGamePad = () => {
  const picture = document.querySelector('.controller')
  document.body.replaceChildren(picture)
  document.body.style.background = '#fff'
  picture.classList.add('print-picture')
  picture.style.cssText = 'width: 680px; margin: 0'
}

const layOutTwoPlayers = () => {
  const picture = document.querySelector('.two-players')
  document.body.replaceChildren(picture)
  document.body.style.background = '#fff'
  picture.classList.add('print-picture')
  picture.style.cssText = 'width: 680px; margin: 0'
}

const layOutKeys = ({ icons, remotes }) => {
  const drawings = [...document.querySelectorAll('.service-keys .remote')]
  let step = 0
  const face = ({ arrow, label, isRed }) => {
    if (arrow) return `<svg viewBox="0 0 24 24">${icons[`arrow-${arrow}`]}</svg>`
    return isRed ? '<i></i>' : label
  }
  const key = ({ note, ...rest }) => `<li class="${note ? 'is-covered' : ''}">
    <b>${++step}</b><span>${face(rest)}</span>${note ? `<em>${note}</em>` : ''}</li>`
  const card = ({ title, rows }) => {
    step = 0
    return `<section><div class="drawing"></div><div><h2>${title}</h2>
      ${rows.map((row) => `<ol>${row.map(key).join('')}</ol>`).join('')}</div></section>`
  }
  const style = `<style>
    .print-picture { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; width: 1360px;
      padding: 4px; background: #fff; color: #111820; font-family: Figtree }
    .print-picture section { display: grid; grid-template-columns: 230px 1fr; gap: 30px;
      padding: 22px; border: 2px solid #c9d1d9; border-radius: 18px }
    .drawing svg { width: 230px; height: auto }
    .print-picture h2 { margin: 0 0 24px; padding: 0; border: 0; font-size: 32px; line-height: 38px; font-weight: 700 }
    .print-picture ol { display: flex; gap: 18px; margin: 0 0 24px; padding: 0; list-style: none }
    .print-picture li { position: relative; display: flex; gap: 14px; align-items: center; margin: 0 }
    .print-picture li span { display: grid; place-items: center; width: 72px; height: 72px;
      border: 2px solid #9aa6b2; border-radius: 14px; background: #f1f4f7; font-size: 34px; font-weight: 700 }
    .print-picture li svg { width: 38px; height: 38px; fill: none; stroke: #111820; stroke-width: 2;
      stroke-linecap: round; stroke-linejoin: round }
    .print-picture li b { position: absolute; top: -11px; left: -11px; display: grid; place-items: center;
      width: 31px; height: 31px; border-radius: 50%; background: #0d6b58; color: #fff; font-size: 18px }
    .print-picture li i { width: 34px; height: 34px; border-radius: 50%; background: #c62828 }
    .print-picture li.is-covered span { width: 90px; border-color: #b45309; background: #fff4e5; font-size: 30px }
    .print-picture li em { max-width: 200px; color: #8a4300; font-size: 24px; font-style: normal;
      font-weight: 600; line-height: 29px; text-wrap: balance }
  </style>`
  document.body.innerHTML = `${style}<div class="print-picture">${remotes.map(card).join('')}</div>`
  document.querySelectorAll('.drawing').forEach((place, index) => {
    drawings[index].setAttribute('viewBox', '-4 -4 208 556')
    place.append(drawings[index])
  })
}

await main()
