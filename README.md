# Welcome to your Lovable project

TODO: Document your project here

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

Photos go in `src/assets/photos` as `name-480.avif`, `name-800.avif`, `name-1280.avif` and `name-800.webp`. Clips go in `src/assets/clips` as a silent `.mp4` with an `.avif` and `.webp` still. Strip location data first: this repo is public.
