# Progress

What each task means is in [PLAN.md](PLAN.md). Update this file in the same commit
as the work.

**Next up:** B1 in `dalywebsite`, then F12 when Daly approves the page.

## Tasks

### Phase 0: Backend (in `dalywebsite`)
- [ ] B1 Allow dalytekam.com in CORS
- [ ] B2 Fix task lists and correct existing entries
- [ ] B3 Remaining API fixes

### Phase 1: Set up
- [x] F1 Create the project
- [x] F2 Content script, cleaning module, first snapshot
- [x] F3 Prerendering

### Phase 2: Build
- [x] F4 Visual direction shown to Daly
- [x] F5 All sections
- [x] F6 Browser refresh

### Phase 3: Material
- [ ] F7 Resume content (on the page; Daly has not confirmed it yet)
- [ ] F8 Projects
- [ ] F9 Resume PDF and photo (photo done)

### Phase 4: Launch
- [ ] F10 Deploy workflow and Pages setting (workflow written but not on GitHub yet: the
  access token on Daly's machine lacks the `workflow` scope. It is the last local commit
  on `docs/site-plan`. Do not merge without it.)
- [x] F11 Metadata, share image, sitemap, 404
- [ ] F12 Merge and check the live site

## Waiting on Daly

- Approval of the page and its text, and the Pages setting in F10
- New projects, with material
- A real screenshot of the Seed Management app. The API has a portrait of Daly instead,
  which the site leaves out (`WRONG_PICTURES` in `src/api/content.js`).
- Resume as a PDF, with or without the phone number
- Cognizant and POSSA added in the admin app, and the other jobs brought up to date

## Decisions

Record only what Daly decided. Defaults that Daly has not confirmed are in the plan.

- 2026-12-27: The site is hosted on GitHub Pages and gets projects and experience
  from `dalywebsite`.
- 2026-12-27: None of the 11 old projects are kept. Daly will send new ones.
- 2026-12-27: The Cognizant job is the P2P Softtek one.
- 2026-12-27: Use the logos from cognizant.com and possa.com on those jobs. Cognizant's
  replaces the P2P Softtek logo.
- 2026-12-27: Do not mention Austin.
- 2026-12-27: The profile photo shows Daly in a white dress shirt. The shirt was added with
  an image tool at Daly's request; the head is from the original photo, which is
  `images/Daly picture.jpg` in commit 27cdadd.
- 2026-12-27: The resume is the source for experience, technologies and skills.

## Log

- 2026-12-27: Analyzed both repos. Wrote the plan and the working rules. No site
  code yet; the live site still shows the maintenance page.
- 2026-12-27: Built the page from the resume and the API. Checked at 320, 768 and
  1440 px, with the API blocked, with an offline build, and with an API edit showing up
  after a reload. Not yet checked: Lighthouse, and the refresh from dalytekam.com,
  which needs B1.
