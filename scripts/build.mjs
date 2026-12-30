// Builds the Cyanide source into dist/: copies public/, and writes source.json
// (what Cyanide reads) and the landing page from tweaks.json. It needs only
// Node 24 or later. The build fails on an entry Cyanide would skip.
import { access, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { base, landingPage, name } from './page.mjs'

const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)
const tweaks = JSON.parse(await readFile(new URL('tweaks.json', root), 'utf8'))

// Cyanide's own limit for one script (kRepoTweaksMaxScriptBytes).
const maxScriptBytes = 524288

const ids = new Set()
for (const tweak of tweaks) {
  const label = tweak.id ?? tweak.name ?? 'An entry'
  for (const field of ['id', 'name', 'version', 'script'])
    if (typeof tweak[field] !== 'string' || !tweak[field].trim())
      throw new Error(`${label} has no ${field}`)
  if (ids.has(tweak.id)) throw new Error(`${tweak.id} is listed twice`)
  ids.add(tweak.id)
  const script = await readFile(new URL(`public/tweaks/${tweak.script}`, root))
  if (script.length === 0 || script.length > maxScriptBytes)
    throw new Error(`${tweak.script} is empty or over Cyanide's ${maxScriptBytes} byte limit`)
  for (const { file } of tweak.screenshots ?? []) await access(new URL(`public/${file}`, root))
}
if (ids.size === 0) throw new Error('tweaks.json lists no tweaks')

await rm(dist, { recursive: true, force: true })
await mkdir(dist, { recursive: true })
await cp(new URL('public/', root), dist, { recursive: true })

const source = {
  repoName: name,
  author: 'Ben Weaver',
  tweaks: tweaks.map(({ script, source: _source, screenshots: _screenshots, ...tweak }) => ({
    ...tweak,
    scriptURL: `${base}/tweaks/${script}`,
  })),
}
await writeFile(new URL('source.json', dist), `${JSON.stringify(source, null, 2)}\n`)
await writeFile(new URL('index.html', dist), landingPage(tweaks))
console.log(`Wrote ${tweaks.length} tweak(s) to dist/`)
