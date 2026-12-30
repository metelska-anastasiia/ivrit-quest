/**
 * Records every Hebrew word and sentence with Google Cloud Text-to-Speech.
 *
 *   npm run audio            only what is missing
 *   npm run audio -- --all   record everything again
 *
 * The key is never written to the project. Either set GOOGLE_TTS_API_KEY for this command,
 * or let the network proxy add the X-Goog-Api-Key header (Claude Code "Network secrets").
 *
 * Your own recordings work too: put the files in public/audio/he and name them in
 * src/audio/manifest.json as "<text>": { "normal": "file.mp3", "slow": "file-slow.mp3" }.
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { collectSpeech, extraSpeech } from '../src/content/speech.ts'
import type { Topic } from '../src/content/types.ts'

const root = join(import.meta.dirname, '..')
const out = join(root, 'public/audio/he')
const manifestPath = join(root, 'src/audio/manifest.json')
const voice = process.env.GOOGLE_TTS_VOICE ?? 'he-IL-Wavenet-C'
// Only these two families are allowed; Gemini, Chirp and the others are priced differently.
if (!/^he-IL-(Standard|Wavenet)-[A-Z]$/.test(voice)) throw new Error(`Voice "${voice}" is not allowed: use he-IL-Standard-* or he-IL-Wavenet-*`)
const key = process.env.GOOGLE_TTS_API_KEY?.trim()
const all = process.argv.includes('--all')

type Manifest = Record<string, { normal: string; slow?: string }>
const manifest: Manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
mkdirSync(out, { recursive: true })

async function record(text: string, speakingRate: number): Promise<Buffer> {
  const res = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(key ? { 'X-Goog-Api-Key': key } : {}) },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: 'he-IL', name: voice },
      audioConfig: { audioEncoding: 'MP3', speakingRate, sampleRateHertz: 24000 },
    }),
  })
  if (!res.ok) throw new Error(`Google TTS answered ${res.status}: ${(await res.text()).slice(0, 400)}`)
  return Buffer.from(((await res.json()) as { audioContent: string }).audioContent, 'base64')
}

const texts = new Set<string>(extraSpeech.map((t) => t.he))
for (const dir of readdirSync(join(root, 'src/content/topics'))) {
  const file = join(root, 'src/content/topics', dir, 'topic.ts')
  if (existsSync(file)) collectSpeech(((await import(file)) as { default: Topic }).default).forEach((t) => texts.add(t))
}

let made = 0
for (const text of texts) {
  const old = manifest[text]
  if (old && !all && existsSync(join(out, old.normal))) continue
  const name = createHash('sha1').update(text).digest('hex').slice(0, 12)
  writeFileSync(join(out, `${name}.mp3`), await record(text, 0.92))
  writeFileSync(join(out, `${name}-slow.mp3`), await record(text, 0.8))
  manifest[text] = { normal: `${name}.mp3`, slow: `${name}-slow.mp3` }
  // Saved after every phrase, so an interrupted run continues where it stopped.
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  made++
}
console.log(`${made} recorded, ${texts.size} phrases in total`)
