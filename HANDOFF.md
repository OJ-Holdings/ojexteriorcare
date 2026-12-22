# Handoff: site overhaul (Dec 22, 2026)

## Done
- Live: PR #5 (each page has its own tags and prerendered text, sitemap, real 404s, schema) and PR #6 (quote forms keep what people type before the page finishes loading).
- On `feat/site-overhaul`, not merged: new design, real 2026 photos and clips, filterable gallery, Milwaukee, Waukesha, house washing and deck pages, rewritten Racine, Kenosha and Zion pages, commercial height question.

## Decisions
- Building height is saved at the front of the existing description field as `[BUILDING HEIGHT: 2 stories]`. No database change.
- Height wording: second-story glass from the ground, houses up to three stories, not a high-rise company.
- Photo towns come only from the photo's own location. There is no confirmed job inside Milwaukee city or in Waukesha County, so those pages show nearby work labeled with its real town.
- Removed because nothing backs it up: "100+ jobs", the unnamed commercial client quote, and named-neighborhood job claims in Kenosha and Racine.
- Videos load after the page, only on screen, and never with reduced motion or data saver on.

## Left
- Owner looks over the branch, then merges.
- Redeploy around March 1, 2027. The site switches off winter content in the browser by itself, but the saved HTML that search engines read needs a new build.
- In spring, shoot a home window before and after, and a rust stain before and after, from the same spot.
