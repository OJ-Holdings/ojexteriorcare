# Site v3 handoff

**WORK IN PROGRESS. Not ready to merge or go live.** Last updated December 25, 2026.

Branch `feat/site-v3`, draft PR #9 "Site v3: dark rebuild". Phase 1 (home, house washing, Kenosha) is built and waiting on Jacob. **Do not start phase 2 until Jacob says "go".**

## Where it stands
- **Done:** the three phase 1 pages, both quote forms, the squeegee, the shared page parts, titles for every page, the tests. The full tests and the build passed on December 25.
- **Half done:** the site as a whole. 14 pages still show a "not rebuilt yet" note: 5 services, 6 towns, commercial, our work, about. No page is stuck partway.
- **Not checked yet:** a real phone (only a simulated one), Lighthouse on the Kenosha page, and a Vercel preview.
- **Exact next step:** once Jacob says "go", build `/services/driveway-pressure-washing` with `ServicePage.tsx`, the same way as `src/pages/services/HouseWashing.tsx`, and move it off `"Soon"` in `src/pages/table.ts`. Then follow "What's left" below in order.

## Waiting on Jacob or Oscar
1. Jacob: look at the three pages, then say "go" or what to change.
2. Jacob or Oscar: which towns are the `deck-crew` photo (first photo on home) and the `storefront-pole` photo from? They have no town until one of you says.
3. Jacob: Vercel has not posted anything to GitHub since October 15, 2026, so PR #9 has no preview link. The live site did update a minute after the December 22 merge. Vercel's Deployments page may have a preview for `feat/site-v3`. No Vercel setting was touched.
4. Jacob: when to close PR #8 (version 2), and when to merge. Neither happens without his word.

## How to look at it
In this folder run `npm run build`, then `npm run preview`, and open the address it prints. The forms there are real, so don't press send.

## Only on Jacob's laptop (not on GitHub)
Everything the site needs is on GitHub. These are extras in a temp folder that Windows may clear, and all can be made again:
- Six full-size screenshots: `C:\Users\jacob\AppData\Local\Temp\claude\s\441898526572\scratchpad\shots\send\`
- Browser check scripts (`act.cjs` for forms, squeegee and sliders with the network mocked, `shots.cjs`, `more.cjs`, `lib.cjs`, `serve.cjs`, `lh\run.mjs` for Lighthouse): `C:\Users\jacob\AppData\Local\Temp\claude\s\441898526572\scratchpad\`
- Working copies of the gray deck originals (also in Drive, IMG_7066 and IMG_7071): `C:\Users\jacob\AppData\Local\Temp\claude\s\441898526572\scratchpad\orig\`
- The pre-push hook that refuses main: `C:\Users\jacob\Desktop\oj-exterior-v2\.git\hooks\pre-push`. A fresh copy of the repo on another computer won't have it.

## Rules from Jacob that still hold
- Never push to or merge into main (that puts it live), never merge any PR, only ever push `feat/site-v3`. A pre-push hook refuses main (it is in the shared git folder, so it covers the v2 folder too).
- Don't change the live Supabase database, its functions, or any Vercel setting. If something needs one, stop and ask.
- Leave `oj-exterior-v2`, its branch and PR #8 alone. Pull single files with `git checkout origin/feat/site-v2 -- PATH`.
- Work alone: no subagents, review agents, judging rounds or alternate directions.
- Never make anything up. If it isn't in Jacob's message or the repo files, leave it out and list it for Jacob.
- No em dashes anywhere: site, comments, commits, messages.
- Never submit the real quote forms. Mock the network.
- Full tests and build once at the end of a phase. In between, rerun only what failed.
- Privacy, Terms, the SMS consent words and unticked box, `/admin`, what both forms send, and the offer dates in `season.ts` stay exactly as they are. `quote.test.ts` expectations are never edited.

## What's done
- Look: carbon, bone and orange only; Archivo headings and Instrument Sans text, self-hosted. Styles live in `src/index.css` and `src/components/quote/quote.css`. Tailwind is only for Privacy, Terms and Admin.
- Pages: `src/pages/Index.tsx`, `services/HouseWashing.tsx`, `locations/Kenosha.tsx`, `NotFound.tsx`. Shared: `components/ServicePage.tsx`, `components/TownPage.tsx`, `components/site/*`.
- Squeegee: `Squeegee.tsx`, `SqueegeeGlass.tsx` (loaded near the screen), `soap.ts` (drawing and pane positions).
- Titles, headlines and descriptions for all 19 public pages: `src/seo/routes.ts`. Unbuilt pages are `"Soon"` in `src/pages/table.ts` and show a holding note. `scripts/prerender.mjs` refuses a production build while any are left.
- `src/seo/words.test.ts` scans every page, in all three seasons, for wording and photos Jacob never wants.
- Checked: sliders, squeegee, both forms (mocked), phone bar, menu, winter, last call and `?season=off`. Lighthouse mobile: home 99, house washing 98.

## Choices made
- The gray deck photos were lined up again from the Drive originals.
- `deck-crew` and `storefront-pole` name no town, because `work.ts` doesn't.
- One Google review isn't used because it mentions age.
- The deposit and payment questions are one question.
- Only packages the site uses are left. `bun.lock` and `bun.lockb` are old and were not touched.

## What's left (phase 2, after "go")
Build these the same way, then move each off `"Soon"`:
1. **Services**: driveway (oil and rust stay as sections there), walkway, patio, deck, windows. Each has: H1, a one-sentence answer with the price in the first screen, its own best before and after, what's included, how and why, prices, a review about that service, its own questions, links to towns, the form with the service picked. Walkway uses `curve`, `walk-brick`, `walk-ac`, `walk-side` and the front steps photos (`Desktop/oj-video-ads-page/src/assets/photos/exterior-steps-before.jpg` and `-after.jpg`: side by side, small, no town).
2. **Towns**: Racine, Milwaukee, Waukesha, Pleasant Prairie, Antioch, Zion. Real jobs, what the houses are like, neighborhoods, town-only questions, no paragraph shared between two towns. Milwaukee, Waukesha and Zion show the closest real jobs labeled with their real town, never implying they were done there. Pleasant Prairie has `window-high`, `driveway-oil`, `shed-prairie`. Antioch has `front`, `townhome`, `patio-antioch`; Zion gets its own text plus one or two labeled jobs. The Milwaukee note "Upper flats too, washed from the ground." has to go. No other towns.
3. **Commercial**: for a shop owner or property manager. Storefront and office glass, entryways, sidewalks, one time or on a schedule, before open or after close, written quote by email, $1M general liability, can be named on the certificate. Storefront photos and the Union Grove office (don't name the company). The 3-step form is there already.
4. **Our work**: every before and after, filtered by type, best first. The test for this turns on by itself.
5. **About**: both owners, how we work, intro video, insurance, guarantee, reviews. Nothing about age, school or how long we've been open.
6. A social preview photo for each new page in `public/og/`, then remove photos and clips nothing uses, then the full tests, the build, and a look at 375 and 1440.

## Wording limits
- Never: travel cost or distance, any floor or height limit, an owner being on every job, "same day" about quotes, "1 to 2 hours" for driveways, washer numbers, military discount, street address, only serving Kenosha, filler words.
- Always "No deposit for homeowners", never just "No deposit".
- Height, commercial only: "Taller commercial buildings are quoted one at a time, with the right coverage in place before we start."
- Prices only as they are in `services.ts`. Don't put "from $75" in a title or headline.
- Never show or describe pressure washing windows.
- Name a town on a photo only where `work.ts` does.
- `rig` and `round-lake-sign` show the old vehicle: never caption them as our truck.
- No AI, stock or recolored photos, and nothing named `wash-*` from the video ads folder. New photos: cover house numbers, plates and other people's faces, and strip location data.
- Don't add any business job that isn't already in this repo without asking Jacob first.
