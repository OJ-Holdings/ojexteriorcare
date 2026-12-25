# ojexteriorcare.com

The website for OJ Exterior Care: window cleaning and pressure washing around Kenosha, Wisconsin.

- `npm run dev` starts it for editing at http://localhost:8080.
- `npm run build`, then `npm run preview` shows the finished site at http://localhost:4173. The forms on it are real: sending one makes a real lead.
- `npm test` and `npm run lint` before you push.

## How it's put together

- `src/index.css` is the whole look: white window frames, colors, type and spacing.
- `src/components/site/` has the parts pages are made of. `Squeegee` is the window you wash, `Sash` the slide-up before and after, `Film` the silent clips, `Viewer` the tabs on the home page, `Quote` the form and what's beside it.
- `src/lib/quote-picks.ts` is the list of what a visitor picked. It follows them down the page and fills in the form.
- `src/lib/quote.ts` is what a form sends. `src/lib/quote.test.ts` locks its shape.
- Leave these alone unless the texting approval changes: `SmsConsentCheckbox.tsx`, the wording in `TextTerms`, and the Privacy and Terms pages.

## Deploying

The site deploys from `main` through Vercel (Oscar's Vercel account). Vercel only builds a commit if its Git author has access to the Vercel project. A commit authored by someone without access (for example a direct push from Jacob) shows "Deployment was blocked" and nothing goes live.

To ship such changes: open a pull request and have Oscar merge it with a merge commit (not squash), or have Oscar push a commit on top. A blocked deployment is not a code problem; the build itself passes.

## Pages and search

`npm run build` prerenders every public page, so its text, title, canonical, social tags and schema are in the HTML before any JavaScript runs.

- **Add a page:** add its route in `src/App.tsx`, its file in `src/pages/table.ts`, and its title and description in `src/seo/routes.ts`. The build writes the HTML file and the sitemap entry. `npm test` fails if one is missing.
- **Unknown URLs** get a real 404 page. `/admin` is kept out of the sitemap and marked noindex.
- **Anything that depends on the visitor** (today's date, session storage) must match the prerendered HTML on first render. Use `useClientValue` (see `src/hooks/use-client-value.ts`).
- **Business facts and profile links** live in `src/config/business.ts`.

## Changing what the site says

- `src/content/work.ts`: every before and after and every clip, with its town. Only real, unedited photos from our own jobs. Fill in a town only when the photo's own location confirms it.
- `src/content/services.ts`: prices, service pages and FAQs. Change a price in `PRICES` and the home page and service page both update. Some sentences repeat a price, so search the folder for the old number too.
- `src/content/cities.ts`: city pages. Say "serving" for any city but Kenosha. The tests fail if two cities share a sentence.
- `src/content/reviews.ts`: Google reviews, word for word, and the review count.
- `src/config/season.ts`: seasonal banner, spring offer and dates.

City and service links in the footer come from `src/config/business.ts`.

Before-and-after pairs also carry the two camera times (`when`). Take them from the photo files, never guess. Leave them out if a photo has none.

Photos go in `src/assets/photos` as `name-480.avif`, `name-800.avif`, `name-1280.avif` and `name-800.webp`, plus `name-after-168.webp` (a small square) for a pair. Check them for house numbers, license plates and faces first. Clips go in `src/assets/clips` as a silent `.mp4` with an `.avif` and `.webp` still. Strip location data first: this repo is public.
