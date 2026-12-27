// Reads projects and experience from the API and cleans them for display.
// Runs both in the browser and in scripts/fetch-content.js.
import { RESUME_DATE, resumeJobs } from '../content/resumeJobs.js'

const API_URL = 'https://dalyadminapi.codelabx.work/api/v1'
const EARLIEST_YEAR = 1950

// Pictures in the API that do not show the project. This one is a portrait of Daly.
const WRONG_PICTURES = ['p6yx4me9vb8ua9x81vzj']

const cleanText = (value) => (typeof value === 'string' ? value.trim() : '')

// Entries sometimes hold several bullets in one string, so split on the bullet character.
const cleanList = (value) =>
  (Array.isArray(value) ? value : [])
    .flatMap((item) => cleanText(item).split(/[•●]/))
    .map((item) => item.trim())
    .filter(Boolean)

const cleanUrl = (value) => (/^https?:\/\//.test(cleanText(value)) ? cleanText(value) : '')

// A link to a GitHub profile is not a link to the project's code.
const cleanCodeUrl = (value) => {
  const url = cleanUrl(value)
  return /^https?:\/\/github\.com\/[^/]*\/?$/.test(url) ? '' : url
}

// Returns YYYY-MM, "present", or an empty string when the date cannot be trusted.
const cleanMonth = (value) => {
  const text = cleanText(value)
  if (text.toLowerCase() === 'present') return 'present'

  const iso = text.match(/^(\d{4})-(\d{2})/)
  const american = text.match(/^(\d{1,2})\/\d{1,2}\/(\d{4})$/)
  const [year, month] = iso
    ? [iso[1], iso[2]]
    : american
      ? [american[2], american[1].padStart(2, '0')]
      : []

  if (!year || Number(year) < EARLIEST_YEAR || Number(month) < 1 || Number(month) > 12) return ''
  return `${year}-${month}`
}

// Cloudinary resizes and picks the best format when asked in the URL.
const resizeImage = (url, width) =>
  cleanUrl(url).replace(/(res\.cloudinary\.com\/[^/]+\/image\/upload\/)/, `$1f_auto,q_auto,c_limit,w_${width}/`)

const toKey = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '')

const cleanProject = (project) => {
  const [summary = '', ...points] = cleanList(project.description)
  const picture = resizeImage(project.picture, 1200)
  return {
    id: project._id,
    title: cleanText(project.title),
    summary,
    points,
    picture: WRONG_PICTURES.some((name) => picture.includes(name)) ? '' : picture,
    codeUrl: cleanCodeUrl(project.githubLink),
    demoUrl: cleanUrl(project.demoLink),
    tags: cleanList(project.tags),
  }
}

const cleanJob = (job) => ({
  company: cleanText(job.companyName),
  title: cleanText(job.jobTitle),
  logo: resizeImage(job.companyLogo?.url, 128),
  tasks: cleanList(job.tasks),
  techStack: cleanList(job.techStack),
  start: cleanMonth(job.startDate),
  end: cleanMonth(job.endDate),
  updatedAt: cleanText(job.updatedAt),
})

// Combines the API's jobs with the resume, whichever is newer. See src/content/resumeJobs.js.
const mergeJobs = (apiJobs) => {
  const jobs = new Map(resumeJobs.map((job) => [toKey(job.company), job]))

  for (const { updatedAt, ...job } of apiJobs) {
    const key = toKey(job.company)
    const fromResume = jobs.get(key)
    const isNewer = updatedAt > RESUME_DATE
    const logo = job.logo || fromResume?.logo || ''
    jobs.set(key, fromResume && !isNewer ? { ...fromResume, company: job.company, logo } : { ...job, logo })
  }

  return [...jobs]
    .map(([id, job]) => ({ id, ...job }))
    .sort((a, b) => b.start.localeCompare(a.start))
}

const fetchList = async (path, timeout) => {
  const response = await fetch(`${API_URL}/${path}?display=true`, {
    signal: AbortSignal.timeout(timeout),
  })
  if (!response.ok) throw new Error(`${path} answered ${response.status}`)

  const list = await response.json()
  if (!Array.isArray(list) || list.length === 0) throw new Error(`${path} returned no entries`)
  return list
}

export const fetchContent = async (timeout = 5000) => {
  const [projects, experiences] = await Promise.all([
    fetchList('projects', timeout),
    fetchList('experiences', timeout),
  ])

  return {
    savedOn: new Date().toISOString().slice(0, 10),
    projects: projects.map(cleanProject).filter((project) => project.title),
    experiences: mergeJobs(experiences.map(cleanJob).filter((job) => job.company)),
  }
}
