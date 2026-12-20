# SEO Change Log — 2026-12-20

Implements the Native Screens GSC SEO plan using Search Console data (last 3 months, via Windsor.ai). Branch `claude/clever-tesla-sbnyx5`.

## Title / H1 changes (before → after)

| URL | Title before | Title after | H1 before | H1 after | GSC reason |
|---|---|---|---|---|---|
| /screen-enclosure-cost.html | Pool Screen Enclosure Cost in Florida (2026) | Native Screens | Screen Enclosure Cost in South Florida | Pool Cages & Patios | How Much Does a Pool Screen Enclosure Cost in Florida? (2026) | How Much Does a Screen Enclosure or Pool Cage Cost in South Florida? | GSC: 695 impr, pos 66; "how much does a screen enclosure cost" 35 impr |
| /pool-enclosures-south-florida.html | Pool Enclosures & Pool Screen Installation | Native Screens | Pool Screen Installation & Enclosures | South Florida | Native Screens | Pool Enclosures & Pool Screen Installation in South Florida | (same) | GSC: "pool screen installation" 124 impr pos 19 (mapped to /blog.html); hub 265 impr pos 87 |
| /screen-enclosures-patio-south-florida.html | Screened Patios & Patio Screen Enclosures, South FL | Native Screens | (same) | Screen Enclosures & Patio Screen Rooms in South Florida | Screened Patio & Porch Enclosures in South Florida | GSC: "screened porch enclosure" pos 9; page 208 impr pos 88 |
| /service-areas.html | Screen Enclosure Company Near You | Native Screens | Service Areas: Broward, Miami-Dade & Palm Beach | Native Screens | Service Areas Across South Florida | (same) | GSC: 153 impr pos 8.6, 0 clicks; vague title |
| /services.html | Pool Cage Rescreens & Screen Repairs | Native Screens | Screen Enclosure Services: Pool Cages, Rescreens & Patios | Native Screens | Our Services | (same) | GSC: 115 impr pos 9.8, 0 clicks |
| /window-screen-repair-replacement.html | Window Screen Repair & Replacement, Broward | Native Screens | Window Screen Repair & Replacement | Broward County, FL | Window Screen Repair & Replacement in South Florida | (same) | GSC: 48 impr pos 12; "window screen replacement" 1 click |
| /blog-do-pool-screens-block-uv.html | Can You Tan Through a Pool Screen? Do Screens Block UV? | Do Pool Screens Block UV Rays? Can You Still Tan? | Can You Tan Through a Pool Screen? Do Screens Block UV? | Do Pool Screens Block UV Rays? Can You Still Tan? | GSC: 166 impr pos 12; many UV/tan variants |
| /blog-screen-material-fiberglass-vs-aluminum.html | Best Screen Material for Patios: Fiberglass vs Aluminum | Fiberglass vs Aluminum Screen: Which Is Better in Florida? | Best Screen Material for Patios: Fiberglass vs Aluminum | Fiberglass vs Aluminum Screen: Which Is Better in Florida? | GSC: ~100 impr across fiberglass/aluminum variants, pos ~50 |
| /blog-does-screened-patio-add-value.html | Does a Screened Patio Add Home Value? | Does a Screened-In Patio or Porch Add Value to Your Home? | Does a Screened Patio Add Home Value? | Does a Screened-In Patio or Porch Add Value to Your Home? | GSC: "does a screened in patio add value to your home" 15 impr pos 29; porch variants |

## Content added

- **/screen-enclosure-cost.html**: "What to check in any screen enclosure quote" checklist; links to the rescreen estimator and the 20x20 cost post.
- **/blog-do-pool-screens-block-uv.html**: answer-first meta; new sections on patio screens/screen doors and "Protect your skin anyway", citing CDC Sun Safety.
- **/blog-screen-material-fiberglass-vs-aluminum.html**: answer-first lead and comparison table; links to polyester and no-see-um posts.
- **/blog-does-screened-patio-add-value.html**: answer-first lead; "Does a screened-in porch count as square footage?" section. No ROI numbers.
- **/blog-screened-patio-ventilation.html**: "Which screen mesh breathes best?"; now linked from the patio hub and the covered-patio page.
- **/pool-cage-painting-restoration.html**: "Paint, rescreen, repair or replace?" decision list.
- **/window-screen-repair-replacement.html**: "Custom window screens: how it works".
- **/screen-enclosures-patio-south-florida.html**: airflow/value section.
- **/screen-for-covered-patio.html**: breeze section.
- **/screen-enclosures-hollywood-fl.html**: prominent link to the Hollywood repair page. The title was kept so it doesn't compete with that page.
- **Internal links**: Related-guide links added so every article has at least 2 inbound contextual links. Hallandale → Aventura/Miami; Boca → motorized, wind screens, Boynton.

## Structured data

- index.html: removed self-serving `aggregateRating` (stale 5.0/7) and `review` items from the LocalBusiness JSON-LD. Visible reviews are unchanged.

## Conversion tracking

- `phone_click` dataLayer event on every page (inline listener after GTM).
- `quote_submit` dataLayer event in `handleQuote` (main.js), after the GoHighLevel beacon. The form flow is unchanged.
- **Owner to do in GTM:** create Custom Event triggers `phone_click` and `quote_submit`, add GA4 Event tags, publish, then mark both as Key events in GA4.

## Other

- llms.txt: added UV, fiberglass vs aluminum, value and airflow Q&As.
- sitemap.xml: lastmod set to 2026-12-20 for 27 content-changed pages (plus the homepage).

## Tests

- Local Playwright crawl of all 96 pages: HTTP 200, exactly one H1, canonical present, all JSON-LD parses, tel link present, and clicking the tel link fires `phone_click`. No JS page errors.
- Only exceptions: gallery/index lightbox placeholders with an empty `src` (pre-existing).
- Internal-link count: every page has ≥2 contextual inbound links except contact/services, which are in the site nav on every page.
- sitemap.xml parses; 96 URLs match the 96 files.
- The live check is run after deploy (see the commit).

## Technical audit findings

- `http://nativescreens.com` → https apex → https www is a 2-hop 308 chain caused by Vercel's automatic HTTPS. This can't be fixed in code; it's harmless.
- All other variants redirect to www in one hop. No noindex, no duplicate titles or descriptions, no broken internal links.

## Gaps for the owner (not fabricated)

- 3–5 real anonymized estimate examples for the cost guide.
- Confirm which screen products (aluminum mesh, solar brands) are stocked.
- Weston before/after photos.
- Confirm license number for display.
- Whether gutter painting is offered.

## Rollback

`git revert <commit>` on this branch and push. Vercel redeploys automatically.

## Weekly measurement

Compare GSC clicks/impressions/position by page and query for 7/28/90 days vs the prior period: UV, fiberglass/aluminum, cost, pool screen installation, screened porch, service-areas and services. Also track GA4 `phone_click` and `quote_submit` counts.
