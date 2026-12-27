# Working on dalytekam.github.io

This repo is the public site at https://dalytekam.com, Daly's developer portfolio.
Its projects and experience come from the API in the separate `dalywebsite` repo.

## Start of every session

1. Read `docs/PROGRESS.md` to see what is done and what is next.
2. Read the matching phase in `docs/PLAN.md`.
3. Run `git status` and confirm which branch you are on.

## End of every session

Update `docs/PROGRESS.md` in the same commit as the work: tick what is finished,
add a dated line to the log, and record any decision Daly made. Tick a task only
when its "done when" check in the plan has been run. If the plan turns out to be
wrong, correct the plan too.

## Rules

- **This repo is public.** Never commit secrets, private network addresses,
  Daly's home address, or notes on weaknesses in the backend. Those notes go in
  `docs/PORTFOLIO.md` in the private `dalywebsite` repo.
- **Do not invent facts about Daly.** Job history, dates, skills, project details
  and numbers come from the resume, the API or Daly. If something is missing,
  list it in `docs/PROGRESS.md` under "Waiting on Daly" and leave it off the page.
- **`master` is production.** Work on a branch. Merge only when Daly says so.
- **Keep the custom domain** `dalytekam.com`. Other project sites (such as
  `/Weather_App/`) are served under it, so do not create routes that clash with them.
- **The site must work when the API is down.** See "How content reaches the page"
  in the plan.
- **Projects and experience are edited in the admin app**, not in this repo.
  `src/data/content.json` is generated; do not edit it by hand.

## Commands

- `npm run dev`: local site at http://localhost:5173, the local address the API accepts
- `npm run content`: renew `src/data/content.json` from the API
- `npm run build`: build and prerender to `dist/`
- `npm run lint`: must pass before a commit

## Stack and style

These follow the rules Daly set in `dalywebsite/.specify/memory/constitution.md`.

- React, Vite and Tailwind CSS, in JavaScript with ES modules. Use npm.
- Justify any other dependency before adding it.
- No automated tests or test libraries. Check by hand, using the plan's checks.
- 2-space indentation. Components in `src/components/` (PascalCase), API calls in
  `src/api/` (camelCase).
- Responsive from 320 px up, touch targets at least 44 by 44 px, no sideways scroll.
- Commit messages are short and imperative, for example `Add experience timeline`.
