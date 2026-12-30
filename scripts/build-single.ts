/** Packs the whole game into one html file (dist-single/index.html) for hosts that take a single page. */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

const result = await build({
  configFile: false, logLevel: 'warn', base: './', plugins: [react()],
  build: { write: false, assetsInlineLimit: 1e8, cssCodeSplit: false, modulePreload: false, copyPublicDir: false },
})
if (!('output' in result)) throw new Error('unexpected build result')
let js = '', css = ''
for (const f of result.output) {
  if (f.type === 'chunk') js += f.code
  else if (f.fileName.endsWith('.css')) css += f.source
}
// Keep only the alphabets the game uses.
css = css.replace(/@font-face\s*\{[^}]*\}/g, (face) => {
  const range = (/unicode-range:([^;}]*)/i.exec(face)?.[1] ?? '').toUpperCase()
  const covers = (code: number) => range.split(',').some((part) => {
    const [from, to = from] = part.trim().replace('U+', '').split('-')
    return code >= parseInt(from.replaceAll('?', '0'), 16) && code <= parseInt(to.replaceAll('?', 'F'), 16)
  })
  const letters = /Rubik/.test(face) ? 'אA' : 'жїґA'
  return [...letters].some((c) => covers(c.charCodeAt(0))) ? face : ''
})
const recordings = Object.fromEntries(readdirSync('public/audio/he').map((f) => [f, readFileSync(`public/audio/he/${f}`, 'base64')]))
const html = `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<title>Ivrit Quest</title>
<meta name="claude:search" content="Дитяча мобільна гра для вивчення івриту українською мовою. Лисичка веде мапою рівнів, де дитина вчить назви кольорів і прості речення: слухає слова, лопає бульбашки, шукає пари, складає речення. Яскраві малюнки, зірочки, XP, нагороди. Hebrew learning game for kids, similar to Duolingo.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>globalThis.__ivritAudio = ${JSON.stringify(recordings)}</script>
<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>
`
mkdirSync('dist-single', { recursive: true })
writeFileSync('dist-single/index.html', html)
console.log(`dist-single/index.html ${(html.length / 1024).toFixed(0)} kB, ${(css.match(/@font-face/g) ?? []).length} font faces, ${(html.match(/data:/g) ?? []).length} data uris`)
