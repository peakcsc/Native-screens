# Local Business SEO / GEO / AEO Playbook
### Everything done for Native Screens (nativescreens.com) — written so another Claude chat can replicate it for a different local service business

> **How to use this file (for Claude):** This is a record of a complete local-SEO build-out for a South Florida contractor, done over ~5 weeks (Nov–Dec 2026). Use it as a checklist and template for the new business. Swap in the new business's name, phone, address, services, cities, prices and photos. **Never invent facts** (prices, years in business, licenses, reviews, product approvals) — ask the owner. Work preview-first: show screenshots of design changes before pushing.

---

## 0. Results / starting point (for context)

| Metric | Before | Notes |
|---|---|---|
| Google Search Console | 27 clicks / 3,204 impressions in 3 months, avg position 43 | Impressions tripled after new pages went live |
| Ranked #1 for | brand name, "screen repair" (Hollywood map pack) | Everything else page 3–9 |
| BrightLocal Location Score | 41/100 | GBP 48, Website 76, Citations 73, Visibility 17 |
| Local AI visibility (ChatGPT / Google AI) | 19/100, 25% mention rate | 0% for "screen enclosure", "patio screen" |
| Google reviews | 13 (5.0★) | Top competitors: 150–227 — **the #1 gap** |
| Citations | 17 of 38 key directories, 0 claimed | |
| PageSpeed | 98 desktop / 80 mobile | |

**Biggest lesson:** content and technical SEO get you indexed and relevant; **reviews, Google Business Profile categories, and directory citations** are what move the map pack and AI answers. Do both.

---

## 1. Tech stack & workflow

- **Site:** static HTML/CSS/JS (no framework, no CMS). One shared `assets/css/style.css`, `assets/js/main.js`.
- **Hosting:** Vercel, deployed from a GitHub branch (auto-deploys to production). DNS at Squarespace (custom records added there).
- **Images:** real job photos converted with Python Pillow → WebP (1600px full + 640px thumbnail). Never AI/stock photos on the site.
- **Testing:** Playwright screenshots at iPhone size (390×844) and desktop (1280×800) before every push.
- **Workflow rule:** design changes = preview screenshots first → owner approves → push. Content/SEO fixes can be pushed and then reviewed.

**Folder layout**
```
/index.html             homepage
/<service>.html         one page per service
/screen-enclosures-<city>.html   one page per city
/blog-<topic>.html      ~50 Q&A blog posts
/gallery.html  /contact.html  /services.html  /service-areas.html  /blog.html
/sitemap.xml  /robots.txt  /llms.txt
/assets/images/projects/job-NN.webp + job-NN-t.webp
```

---

## 2. Site architecture (what pages to build)

Build a hub-and-spoke structure. Every page links to related pages ("More from <Business>" list at the bottom).

1. **Homepage** — hero with keyword line + headline + trust line + quote form visible on first phone screen; services grid; price strip; gallery slider; about/owner story; reviews; service-area accordion; FAQ; estimate form; footer with NAP.
2. **One page per service** (pool enclosures, rescreens, patio screens, aluminum roofs, gutters, screen doors, window screens, hurricane screens, motorized screens, solid-roof enclosures, pet screens, cage painting…).
3. **"Money keyword" pages** that match exact searches: e.g. `rescreen-pool-enclosure.html`, `screen-for-covered-patio.html`, `pool-cage-rescreen-cost.html`, `screen-enclosure-cost.html`.
4. **City pages** (~20) — `screen-enclosures-<city>.html`. Each must be genuinely unique: named neighborhoods, local weather/housing context, local permits/HOA notes, prices, process, 4 real project photos, FAQ. Target 700+ words. (Thin city pages <500 words were flagged by BrightLocal.)
5. **County hub** (`screen-enclosures-broward-county.html`) and **service-areas.html**.
6. **Blog (~50 posts)** — each answers ONE real question people search ("Can you tan through a pool screen?", "Does a screened patio add value?", "Fiberglass vs polyester screen"). Mine questions from Search Console + "People also ask".
7. **Gallery** — all real job photos (142), lazy-loaded grid + swipe lightbox.
8. **Contact page** — phone, full address, hours, service area, map embed, quote buttons. (BrightLocal checks for one.)
9. **Services hub** listing everything.

---

## 3. On-page SEO checklist (apply to EVERY page)

- `<title>`: primary keyword + city/region + brand, ≤ ~60 chars. Homepage includes the city ("…in Hollywood, FL | Native Screens").
- **Meta description:** answer the query directly with a number (price/time) + trust signal + phone. Rewrite "storytelling" descriptions ("I get asked this a lot…") into direct answers — those had 0 clicks at position 8–13.
- One `<h1>` matching the target search; H2s phrased as the questions people ask.
- **"Quick answer / Quick facts" box** at the top of money pages: cost range, time, key fact, company, phone. (This is the AEO/GEO hook — AI answers quote it.)
- **Price ranges published** (e.g. rescreen $1,200–$4,500, patio $2,000–$9,000, new enclosure $5,000–$20,000+, single panel $35–$250). BrightLocal's AI report and ChatGPT both reward visible pricing.
- FAQ section (`<details>`) on every page + matching **FAQPage JSON-LD**.
- "Last updated: <Month Year>" line.
- 4 real project photos with descriptive alt text on service/city pages.
- Internal links: related services, cost guides, nearby cities.
- Canonical tag, Open Graph + Twitter Card tags (title, description, og-image 1200×630 from a real photo).
- Full address + phone + hours in the footer of **every** page (was only on 2/87 — flagged).
- Use the words customers actually use, including slang synonyms (e.g. "bird cage" = pool cage in Florida) and "repair" variants ("Screen Enclosures & Repair in <City>").
- Fix empty `alt=""` and any missing/empty meta descriptions.

---

## 4. Structured data (JSON-LD)

On the homepage:
- `WebSite`
- `HomeAndConstructionBusiness` (or the right LocalBusiness subtype): name, telephone, url, logo, image, **full PostalAddress (street, city, zip)**, geo, areaServed (counties), description, foundingYear, priceRange, **openingHours** (must match GBP exactly).
- `FAQPage`

On other pages: `FAQPage`, `BreadcrumbList`, `Article` (blog), `Service` where relevant.

Keep NAP and hours in schema **identical** to Google Business Profile, Yelp, Bing, Facebook, BBB, Nextdoor.

---

## 5. GEO / AEO (getting into ChatGPT, Google AI Overviews, Perplexity, Copilot)

- **`/llms.txt`** at the root: business facts (name, founded, owner, phone, hours, address, rating, licensed/insured, area served, cities), services with one-line descriptions + URLs, typical pricing, what makes them different, and a **"Common questions (short answers)"** section where every answer includes the business name + phone.
- Quick-answer boxes + direct first sentences on every page (answer in sentence one, then explain).
- Publish prices, timelines, guarantees, process steps.
- **Bing matters for ChatGPT** (ChatGPT search leans on Bing): verify Bing Webmaster Tools (meta tag `msvalidate.01` on homepage), submit sitemap, submit all URLs, run Site Scan, enable IndexNow, claim **Bing Places** (import from GBP).
- **Claim the business with OpenAI** (DNS TXT `openai-business-claim=…`; for a www site the host may be `openai-business-claim.www`).
- **Apple Business Connect** (DNS TXT `apple-domain-verification=…`) — Apple Maps + Siri.
- Track AI visibility with BrightLocal "Local AI Visibility" prompts (e.g. "screen repair near me", "screen enclosure", "patio screen repair").
- Reviews + citations are heavily weighted by AI recommenders — not just content.

---

## 6. Technical SEO

- `sitemap.xml` listing every page (update lastmod + add every new page); `robots.txt` pointing to it.
- HTTPS everywhere; http→https redirect (Vercel does it).
- No 404s / broken links; canonical URLs; no dynamic URLs.
- Images: WebP/AVIF, width/height set, `loading="lazy"`, preload the hero image for mobile.
- Fonts: 2 Google Fonts max (heading + body), `display=swap`.
- Videos: tap-to-play "lite" embed (thumbnail + play button; load YouTube iframe only on click).
- Target PageSpeed 90+ mobile.

---

## 7. Mobile conversion design (most local searches are on phones)

- **First screen on a phone** shows: keyword line, headline, trust line (★ 5.0 on Google · Family-owned since 19XX), small logo, and the first step of the quote form (service chips). No video or big logo in the hero.
- **Sticky bottom bar:** "Call" + "Get Instant Quote →".
- Quote form = service chips ("Rescreen / Repair", "New Enclosure"…) + name + phone. Short.
- Price strip ("Rescreen from $1,200 · …") right after services.
- Reviews as a horizontal swipe row (3–6 cards, clamped text) + "Read all Google reviews".
- Service-area cities in tap-to-open accordions per county (links stay in HTML for Google).
- Compact mobile footer: phone, address, hours, BBB, one row of links, Google rating.
- Result: homepage went from ~14 phone screens to ~10 with the form above the fold.
- Headline that converted best (ad-style, owner-led): "South Florida's **Trusted** Screen Pros" / "Owner-led for 50+ years · Fast response · Free estimates".

---

## 8. Analytics & tracking

- **Google Tag Manager** on every page (head snippet + noscript after `<body>`). Only **one** container per site.
- **Google Analytics 4** added *inside* GTM (Google Tag, trigger All Pages) — never also hard-coded (double counting).
- **Microsoft Clarity** on every page (recordings, heatmaps, rage clicks).
- **Search Console:** submit sitemap; request indexing only for brand-new pages; link Search Console to GA4.
- To add next: GTM events for `tel:` link clicks and quote-form submits (the real leads).
- Monthly routine: organic clicks trend → top pages & their leads → pages with traffic but no calls → high-impression/low-CTR queries → rewrite titles/descriptions.

---

## 9. Search Console analysis method (repeatable)

1. Export Performance → Queries + Pages (3–6 months).
2. **Almost-there queries** (position 8–30 with impressions): retitle/re-H1 the matching page with the exact phrase; add a section answering it.
3. **0-click pages on page 1:** rewrite title + meta description as a direct answer with a number.
4. **Content gaps:** for every query, check if any page's title/H1/H2/FAQ covers its words. If not → new page or new section. (Found: bird cage, solid-roof enclosures, motorized/retractable screens, hurricane/wind screens, fiberglass vs polyester, energy savings, lanai hurricane prep, aluminum roofs Miami.)
5. **Ignore** out-of-area towns and off-topic queries.
6. Don't re-optimize the same page for 4–6 weeks; re-export and compare.

---

## 10. Google Business Profile (GBP)

- Primary category = the main service; **add every relevant secondary category** (e.g. Patio enclosure supplier, Contractor, Swimming pool contractor, Sunroom contractor, Roofing contractor, Gutter service, Awning supplier). One category = poor rankings for other services.
- Services list with price ranges; description mentioning city + services + years in business.
- Hours **identical** to website schema and every directory. (Owner chose 24/7; if so, make sure after-hours calls get voicemail/auto-text. Google requires hours you actually answer.)
- Upload real job photos (2048px JPG, in batches of 10–15/day, not all at once).
- Weekly GBP posts/offers. Offers work best with a real deal + end date.
- Messaging on; "Online estimates" attribute on.

---

## 11. Citations / directories (NAP consistency)

Exact same **Name, Address, Phone, Website, Hours** everywhere.
- Claim: Yelp, Facebook, BBB, Yellow Pages, Superpages, Neustar Localeze, Data Axle, Bing Places, Apple Business Connect, Nextdoor.
- Create missing: MapQuest, Foursquare, Brown Book, DexKnows, YellowBot, Hotfrog.
- Reply politely to any bad review (e.g. 1★ on Yellow Pages dragging average down).
- BrightLocal Citation Builder is worth the small fee for the missing ones.

---

## 12. Reviews (the #1 ranking lever)

- Goal: 2–3 new Google reviews per week.
- Ask every finished customer the same day by text with the direct Google review link.
- Show real reviews on site (name initial, quote) — never fabricate.

---

## 13. Social & content

- Instagram via **Metricool** (MCP): photos hosted publicly (website or Cloudinary), carousels grouped by job, 3 posts/day at best times (10 AM / 1 PM / 6 PM ET for this account), captions = hook + service benefit + "Family-owned since 19XX · Owner on every job" + phone + local hashtags.
- Don't claim before/after unless photos are the same job.
- Skip AI-rendered "marketing" images on the website; OK for ads (Instagram labels them "AI content").
- Social accounts don't directly help rankings. Worth it: Nextdoor (free business page), Apple Business Connect. Optional: TikTok (reuse Reels). Skip: Pinterest, X, LinkedIn (except a basic company page as a citation).
- 3D Three.js promo videos (1080×1920, rendered with Playwright frame capture + ffmpeg) for Reels; real logo on intro/corner/end card; voiceover script timed to scenes; phone number spelled out for AI voices.

---

## 14. What only the owner can do (hand them this list)

1. Promote/verify deploys if not auto.
2. GBP: categories, hours, services, description, photos, weekly posts.
3. Claim/correct directory listings; match NAP + hours.
4. Ask for reviews after every job.
5. Add DNS TXT records (Apple, OpenAI, etc.) at the DNS host.
6. Bing Places import; Bing Webmaster verify + sitemap.
7. Monthly: export Search Console + GA4 + BrightLocal and send for analysis.
8. Confirm all prices, timelines, product approvals, and business facts on the site.

---

## 15. Step-by-step order to replicate on a new business

1. Collect facts: legal name, phone, full address, hours, services, cities served, price ranges, years in business, owner name, license/insurance, logo, 50–150 real job photos, Google review link, GBP/Yelp/Facebook URLs.
2. Build/clean the site structure (section 2) with on-page checklist (section 3) and schema (section 4).
3. Homepage mobile layout (section 7) — preview, approve, push.
4. Gallery from real photos; 4 photos on each service/city page.
5. Cost guide + "money keyword" pages + ~20 unique city pages + 20–50 Q&A blog posts.
6. `llms.txt`, sitemap, robots, OG image, contact page, NAP + hours in every footer.
7. GTM + GA4 (inside GTM) + Clarity; Search Console + Bing Webmaster; sitemap submitted.
8. GBP overhaul + citations + Apple/Bing/OpenAI claims + Nextdoor.
9. Review-request system.
10. After 4–6 weeks: Search Console + BrightLocal re-audit → almost-there fixes → content gaps → repeat monthly.

---

## 16. Templates

**Page title:** `<Primary Keyword> in <City>, <ST> | <Brand>`
**Meta description:** `<Direct answer with number>. <Trust signal>. Free estimate: <phone>.`
**Quick answer box:**
```html
<div class="quick-facts"><h2>Quick answer</h2><ul>
<li><strong>Cost:</strong> about $X–$Y</li>
<li><strong>Time:</strong> usually N days</li>
<li><strong>Key fact:</strong> …</li>
<li><strong>Company:</strong> <Brand>, family-owned since <Year>, licensed &amp; insured</li>
<li><strong>Phone:</strong> <a href="tel:+1XXXXXXXXXX">(XXX) XXX-XXXX</a></li>
</ul></div>
```
**FAQ (HTML + schema):** each `<details class="faq-item"><summary>Question?</summary><p>Answer with number + brand + phone.</p></details>`, mirrored in `FAQPage` JSON-LD.
**llms.txt skeleton:**
```
# <Brand>
> One-paragraph summary: what, where, since when, owner, phone.
## Business facts
- Name / Founded / Owner / Phone / Hours / Address / Website / Rating / Licensed / Area served / Cities / Services / Typical pricing / Differentiators
## Services
- [Service](URL): one line
## Common questions (short answers)
- Question? Answer. <Brand>, <phone>.
```
