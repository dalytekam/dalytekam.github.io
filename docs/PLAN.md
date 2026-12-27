# Plan: Daly's developer website

Written 2026-12-27. Status is tracked in [PROGRESS.md](PROGRESS.md).

## Goal

Replace the maintenance page at https://dalytekam.com with a portfolio that shows
who Daly is, where Daly has worked and what Daly has built. Daly can add or change
projects and experience in the existing admin app without touching this repo.

## What exists today

### `dalytekam.github.io` (this repo, public, GitHub)

- Served by GitHub Pages at `dalytekam.com`, with Cloudflare in front.
- `master` shows "Maintenance in progress". The old portfolio is still in its
  `index.html`, commented out. It is plain HTML and SCSS with 11 hardcoded projects, and
  nothing in it calls an API.
- Of those projects, four demo links return 404: Blog Post, Inventory Manager,
  Random Quotes and Fast Typing.
- The profile images are heavy: `daly.png` is 4.1 MB and `dalypic.png` is 2.6 MB.

### `dalywebsite` (private, GitLab)

A running application, not a folder of content files. It has two parts:

- **An Express API** backed by MongoDB, with images on Cloudinary. Reads are public
  and writes need a Clerk sign-in.
- **A React admin app** where Daly creates and edits projects and experience.

It is already deployed, so no new hosting is needed. The API answers over HTTPS at
`https://dalyadminapi.codelabx.work`, which GitHub Pages can use.

| Read | Endpoint |
|---|---|
| Visible projects | `GET /api/v1/projects?display=true` |
| Visible experience | `GET /api/v1/experiences?display=true` |

On 2026-12-27 it returned 1 project (Seed Management Web Application) and 3 jobs
(CaptureRx, Accenture, Willan Technologies).

### What stands in the way

1. **The browser cannot read the API from dalytekam.com yet.** The API does not
   send the CORS header for that address. It does for the admin app and for
   `http://localhost:5173`, so local development works today.
2. **Some experience data needs cleaning.** One start date is in the year 0020,
   end dates use a different format from start dates, and one job has all its
   tasks in a single block of text.
3. **The API sorts by when an entry was created**, so the oldest job comes first.
   The site has to sort by job dates itself.

## How content reaches the page

"Fetch dalywebsite" therefore means calling its API. The API runs on a self-hosted
server, so the site should not go blank when that server is off. The page uses two
layers:

1. **Snapshot at build time.** `npm run content` reads both endpoints and writes
   `src/data/content.json`, which is committed. The build renders it into the HTML,
   so the page is complete on first load and readable by search engines and link
   previews. If the API is down during a build, the last committed copy is used.
2. **Refresh in the browser.** After loading, the page calls the API with a
   5-second limit. If the answer is valid and different, it replaces the snapshot.
   If the call fails or returns nothing, the visitor keeps the snapshot and sees
   no error.

An edit in the admin app shows up on the next page load. After *hiding or deleting*
an entry, also run the deploy workflow, because the old snapshot would otherwise
show it until the refresh finishes.

| Content | Lives in | Edited by |
|---|---|---|
| Projects, experience | `dalywebsite` API | Admin app |
| Intro, about, skills, education, links | `src/content/profile.js` | Commit here |
| Resume | `public/resume.pdf` | Commit here |

### Jobs from the resume, for now

The API lacks the two newest jobs (Cognizant and POSSA) and has older text for the
other three. `src/content/resumeJobs.js` holds the resume's version, which is used
until each job is saved in the admin app. That file explains the rule and when to
delete it.

### Data shapes

- **Project:** `_id`, `title`, `description` (list; the first item is the summary,
  the rest are points), `picture`, `githubLink`, `demoLink`, `tags`.
- **Experience:** `_id`, `companyName`, `jobTitle`, `companyLogo.url`, `tasks`
  (list), `techStack` (list), `startDate`, `endDate` (a date or `present`).

One module, `src/api/content.js`, cleans these for both layers: it sorts jobs newest
first, removes leading bullet characters, and drops empty links. A date it cannot
read, or a year before 1950, is left off the page rather than shown wrong.

## Technology

React, Vite and Tailwind CSS, the same as the admin app and the stack fixed in the
`dalywebsite` constitution. A small build script renders the page to HTML with
React's own server renderer, so no extra framework is needed. The one extra dependency is
the font package, so that pages do not load fonts from Google. That constitution also
rules out automated tests, so each phase below has a manual check.

```text
index.html                 page shell and metadata
public/                    CNAME, resume.pdf, favicon, share image
scripts/fetch-content.js   writes src/data/content.json
scripts/prerender.js       renders the built page to HTML
src/api/content.js         fetch and clean API data
src/content/profile.js     intro, about, skills, education, links
src/content/resumeJobs.js  resume jobs, until the API has them
src/data/content.json      generated snapshot
src/components/            Hero, About, Experience, Projects, Skills, Contact
.github/workflows/deploy.yml
```

## The page

A single page with a sticky menu, in this order:

1. **Intro:** name, role, one sentence, and buttons for projects and resume.
2. **About:** a short text based on the resume.
3. **Experience:** timeline from the API. Long task lists show the first few with
   a control to expand.
4. **Projects:** cards from the API with picture, summary, tags, demo and code links.
5. **Skills:** grouped by type, limited to what the resume supports.
6. **Education:** only if the resume includes it.
7. **Contact:** email, LinkedIn, GitHub and resume.

## Phases

### Phase 0: Prepare the backend (in `dalywebsite`)

- **B1.** Allow `https://dalytekam.com` in the API's CORS setting.
- **B2.** Fix how the admin app saves task lists, and correct the existing entries.
- **B3.** Do the remaining API fixes in that repo's `docs/PORTFOLIO.md`.

*Done when* a request carrying `Origin: https://dalytekam.com` gets that address back
in `access-control-allow-origin`, and all three jobs show correct dates and tasks.
Phases 1 and 2 do not depend on this.

### Phase 1: Set up the project

- **F1.** Create the Vite, React and Tailwind project here. Remove the old HTML and
  SCSS; git history keeps them.
- **F2.** Write the content script, the cleaning module and the first snapshot.
- **F3.** Add prerendering.

*Done when* `npm run build` succeeds with the API reachable and with it blocked, and
the HTML in `dist/` contains the project and company names in both cases.

### Phase 2: Build the page

- **F4.** Choose the visual direction and show Daly one version before building the rest.
- **F5.** Build all sections with the real API data. Leave out any section whose
  material has not arrived.
- **F6.** Add the browser refresh.

*Done when* the page works at 320, 768 and 1440 px, can be used by keyboard alone,
and still shows all content with the API blocked in the browser.

### Phase 3: Add Daly's material

- **F7.** Resume: write `profile.js`, and compare the jobs in the API with it. List
  any differences for Daly instead of picking one.
- **F8.** Projects: add each one through the admin app with a title of 5 to 50
  characters, a summary, points, a picture, tags and working links.
- **F9.** Add the resume PDF and a compressed profile photo.

*Done when* Daly has read every section and confirmed it is accurate.

### Phase 4: Launch

- **F10.** The deploy workflow. It runs on a push to `master`, by hand, and once a
  day to renew the snapshot. **Before merging**, set Pages to deploy from GitHub
  Actions in the repo settings and check that the custom domain is still set. If this
  is skipped, Pages serves the unbuilt source and the site is blank.
- **F11.** Add the title, description, share image, favicon, sitemap and 404 page.
- **F12.** Merge to `master` once Daly approves, which replaces the maintenance page.

*Done when* https://dalytekam.com shows the new site, the live refresh works there,
every link opens, https://dalytekam.com/Weather_App/ still loads, and Lighthouse
scores at least 90 in all categories on mobile.

GitHub pauses daily runs in a public repo after 60 days without activity. The browser
refresh keeps content current if that happens, and the workflow can be turned back on
in the Actions tab.

### Later, if wanted

A page per project, a contact form, a blog, privacy-friendly visitor statistics.

## What Daly needs to provide

| Material | Used in | Needed for |
|---|---|---|
| Resume | About, Skills, Education, check of Experience | Phase 3 |
| For each project: what it does, Daly's part, technologies, screenshot, links | Projects | Phase 3 |
| Profile photo, if not one already in `images/` | Intro | Phase 3 |

## Choices made, open to change

| Choice | Default | Reason |
|---|---|---|
| Phone number | Left off the page | Public pages get scraped; email and LinkedIn are enough |
| Resume | PDF in this repo | The old link opened a Google Doc |
