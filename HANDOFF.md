# Handoff: site v2 (branch feat/site-v2)

Not merged and not deployed. Jacob and Oscar look first.

## Decided
- Three home page directions were built and judged by three fresh judges. Winner: A, "From the inside" (you're indoors, we wash your window). Verdict: `Desktop/exterior-site-v2-review/JUDGING.md`. Study of 20 sites: `STUDY.md` in the same folder.
- Taken from B: real camera times as a clock, the office morning (7:43, 10:12 and 11:32 AM), one big review at a time, both owners in one photo. From C: a running list that fills in the quote form, "Mine looks like that", plain insurance and hours facts.
- Look: white window frames, wall #f3f7f2, ink #12201a, leaf #2f7d32, orange #cf440c. Gabarito for headings, Figtree for text.
- Quote form is two steps (tap photos, then name and phone). Business form is three, with building height. What they send is locked by `src/lib/quote.test.ts`.
- The three drafts open with a double click from `Desktop/exterior-site-v2-review/directions/`. Their source is in there too, not in this repo.

## Rules that don't change
- Text consent wording, Privacy and Terms, prices, offer dates in `src/config/season.ts`, what the forms send, prerendering, sitemap and real 404s.
- The spring offer says "No deposit for homeowners", not just "No deposit", because a big commercial job may need one (Jacob, Dec 24, 2026). Quotes come back "usually within the hour", never "same day".
- Towns only where the photo's own location proves it. Milwaukee city, Waukesha County and Zion have no proven jobs yet.

## How the pieces fit
- `src/content/work.ts` holds every before and after. `rest` is where the slider stops first, picked so the dirt shows. `sideBySide` is for pairs where the camera moved.
- What a visitor taps ("Mine looks like that", the photo tiles) is one list in `src/lib/quote-picks.ts`. It lasts from page to page in that tab, fills in the form, and shows in the phone bar.
- The form's styles load from `src/main.tsx` with the main stylesheet. If they load later, the page changes height and the Prices link lands in the wrong place.
- The phone menu adds a step to the browser history so Back closes it. The form steps do the same (`src/hooks/use-steps.ts`), and typed answers stay in the tab until the request is sent (`src/lib/draft.ts`). The text consent box is never kept.
- Photos: meter numbers, plates and house numbers are covered or cropped out, and so are people who aren't us. Check for them before adding one.

## Judged
- Round 1: homeowner and property manager picked it over today's site and most of the five best sites. The designer didn't yet. Everything broken or private that they found is fixed.
- Round 2: all three picked it over today's site. The designer still puts Apple ahead on finish and calls the Baumgartner site a tie. What they found is fixed, apart from the questions below and photos that wait for spring.

## Still open, for Jacob and Oscar
- Third-floor glass, written quotes by email, "truck" on the About page, and whether far towns like Waukesha ever cost extra.
- Can a building owner be named on the insurance certificate? What does the house wash cleaner do to plants? Does someone need to be home? People will ask, and the site doesn't say yet.
- Prices that look off are listed in the pull request. None were changed.
