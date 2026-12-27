// Puts the rendered page into dist/index.html, so it is complete before any script runs.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../.ssr/entry-server.js'

const page = new URL('../dist/index.html', import.meta.url)
const template = await readFile(page, 'utf8')

if (!template.includes('<!--app-->')) {
  throw new Error('dist/index.html has no <!--app--> placeholder')
}

await writeFile(page, template.replace('<!--app-->', () => render()))
await rm(new URL('../.ssr', import.meta.url), { recursive: true })
console.log('Rendered dist/index.html')
