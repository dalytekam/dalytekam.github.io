// Saves the API's projects and experience to src/data/content.json.
// If the API cannot be read, the existing copy is kept so the site still builds.
import { readFile, writeFile } from 'node:fs/promises'
import { fetchContent } from '../src/api/content.js'

const file = new URL('../src/data/content.json', import.meta.url)

try {
  const content = await fetchContent(20000)
  await writeFile(file, `${JSON.stringify(content, null, 2)}\n`)
  console.log(`Saved ${content.projects.length} projects and ${content.experiences.length} jobs`)
} catch (error) {
  await readFile(file)
  console.warn(`Kept the saved content, because the API could not be read: ${error.message}`)
}
