# RisePiks — AI Search Visibility Report (AEO/GEO)

**Prepared by:** Chris Donnelly, Founder @ Searchable
**Date:** July 8, 2026
**Scope:** Full codebase audit of `src/app` (57 routes) — technical AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) readiness for ChatGPT, Perplexity, Gemini, Copilot, and Google AI Overviews.

---

## Implementation status (update: all fixes below have been applied to the repo)

Every item in this report has been implemented:

- **Metadata on all 57+ routes** — unique `title`/`description`/canonical/OpenGraph/Twitter on every static page and `generateMetadata` on every dynamic route (`blog/[slug]`, `presets/[slug]`, `industry/[slug]`, `examples/*/[slug]` ×9 categories), built through a shared `src/lib/seo.ts` helper so they can't drift out of sync.
- **Structured data** — `Organization`/`WebSite` schema site-wide (`src/app/layout.tsx`), `FAQPage` schema on the FAQ section and preset pages, `BlogPosting` schema on indexable blog posts, `BreadcrumbList` on deep routes. See `src/lib/schema.ts`.
- **`src/app/sitemap.ts`** — programmatically enumerates every indexable route from its actual data source (presets, blog, 9 example categories) on every build, and deliberately excludes anything marked `noindex`. **`src/app/robots.ts`** and **`public/llms.txt`** added.
- **FAQ content un-hidden** — `FAQSection.tsx` used to only mount the active tab's 6 questions in the DOM; all 30 now render at all times (CSS-toggled visibility, `aria-hidden` on inactive panels) so crawlers see all of it, not just the default tab.
- **Fixed the presets duplicate-`<h1>` false alarm** — on inspection, the two `<h1>`s live in mutually exclusive render branches (only one is ever on the page at once), so no fix was needed there; the file was still split into a server component (owns metadata) + client component (owns interactivity), since Next.js doesn't allow `metadata`/`generateMetadata` in a `'use client'` file. The same split was applied to every other client-component page that needed metadata (about, avatar, mockup, pricing, alternatives, blog index, examples index, presets index, presets detail).
- **Off-topic/duplicate content noindexed, not deleted** — the 26 `/comparison/*` pages (voice-AI/TTS competitors), `/alternatives`, and the 12 current `/blog` posts (generic filler) all now carry `robots: noindex`, stay live, and are excluded from the sitemap. The `/comparison/cartesia/amazon-polly` vs `/comparison/cartesia-vs-amazon-polly` duplicate-content pair now both canonicalize to the `-vs-` URL.

### New finding surfaced during implementation (not in the original audit): `/industry/*` content is lifted from competitors

Reading `src/app/industry/[slug]/page.tsx` while wiring up its metadata surfaced something worse than topical mismatch: the copy is **not original** in either the index page or the four detail pages.

- `src/app/industry/[slug]/data.ts` (4 slugs: retail-consumer-goods, healthcare, food-delivery, fashion-apparel) contains body copy that names **Photoroom** (a real competitor) directly — "With Photoroom's API...", "Photoroom preserves product accuracy..." — links to `docs.photoroom.com`, hotlinks Photoroom's own CDN (`storyblok-cdn.photoroom.com`) for every image and video asset, and reuses Photoroom's actual customer testimonials verbatim (Goodwill Baltimore, Decathlon) attributed to their real names and titles.
- `src/app/industry/page.tsx` (the index) is worse — it mixes that same Photoroom copy ("Photoroom's got the right photo-editing solution...") with an entirely unrelated video-AI tool's case study and testimonials (a "VIDEO AI ME" product, a "Deejo" case study, quotes attributed to founders of unrelated startups like Arcads, SiteGPT, Adeagle). None of it describes RisePiks.

This is a duplicate-content and brand/trademark risk, not just a relevance problem — a competitor's name and a stranger's testimonial should not appear on RisePiks' domain regardless of ranking impact. **All 5 of these pages have been noindexed** (with an inline code comment explaining why) as an immediate mitigation, consistent with how the comparison pages and blog were handled. The prose itself has **not** been rewritten — that's a content decision for the team, not something to do silently as part of an SEO pass. Recommend treating this as higher priority than the blog/comparison cleanup given the competitor-branding exposure.

### Two more wrong-brand-name bugs found and fixed outright (not just noindexed)

Unlike the comparison/blog/industry content, these two were trivial, unambiguous find-and-replace fixes with no content-strategy judgment call involved, so they were corrected directly rather than flagged for a decision:

- **`src/app/presets/[slug]/data.ts`** — the live `/presets/christmas` page (RisePiks' only real, on-topic preset) had 17 hardcoded references to a different, competing product name, **"PhotoGPT"**, throughout its headline, body copy, and image alt text. All replaced with RisePiks. Entity consistency is a core AEO signal — a page can't build topical authority for "RisePiks" while its own copy repeatedly calls itself something else.
- **`src/components/PricingFAQ.tsx`** — two of its 6 FAQ answers referred to the product as **"Tagshop AI"** instead of RisePiks. Fixed, and `FAQPage` schema was added to this component (it was already rendering all of its Q&A in the DOM, unlike the main `FAQSection.tsx`, so no structural fix was needed there).

### Broken links found, not fixed (out of scope for an SEO pass)

- `src/app/presets/page.tsx` links to preset slugs (e.g. `professional`, `fantasy`) that have no corresponding entry in `PRESET_DATA` — those links 404. Only `christmas` currently has real content.
- `src/app/industry/page.tsx` links to 8 industry slugs (`marketplaces`, `tech-saas`, `automotive`, `home-furniture`, `beauty`, `jewelry-accessories`, `entertainment`, `non-profit`) with no matching entry in `industry/[slug]/data.ts` — those also 404. Only 3 of the 11 industry cards on that page currently resolve.

Both are product/content gaps (build the missing pages or remove the dead links) rather than metadata problems, so they were left as-is — flagging here so they don't get lost.

---

## TL;DR

RisePiks is invisible to AI search engines right now — not because the product is weak, but because the site gives crawlers and LLMs nothing to work with. Every one of the 57 pages ships the **same generic title and description**, there is **zero structured data**, **no sitemap or robots.txt**, and roughly half the site's "SEO content" (the comparison pages and the blog) is about **a completely different product category** than what RisePiks sells. Answer engines cite sources based on clear entity identity, extractable Q&A, and topical consistency — this site currently fails all three.

The good news: the actual product content (FAQ answers, feature copy, examples) is well-written and answer-shaped. This is a wiring problem, not a content-quality problem, for the on-topic pages. The comparison/blog problem is a content problem that needs a decision, not just a fix.

**Severity scale:** 🔴 Critical (blocks citation entirely) · 🟠 High (actively suppresses ranking/citation) · 🟡 Medium (limits upside)

---

## 🔴 Critical Issues

### 1. Every single page shares one generic `<title>` and `<meta description>`
**Finding:** `src/app/layout.tsx` sets the only metadata in the entire codebase:
```tsx
export const metadata: Metadata = {
  title: "RisePiks",
  description: "RisePiks platform landing page",
};
```
I checked all 57 `page.tsx` files — **not one** exports `metadata` or `generateMetadata`. Pricing, every comparison page, every blog post, every industry page, every preset, every example gallery — all render the title "RisePiks" and the description "RisePiks platform landing page" in search results and in any LLM tool-use fetch.

**Why this kills AEO/GEO:** Title + meta description are the primary signal engines use to understand *what a specific URL is about* before they ever read body content. When 57 URLs all declare themselves to be the same generic landing page, engines can't tell your pricing page from your Shopify integration blog post from your "Cartesia vs ElevenLabs" page. LLM answer engines that cite sources (Perplexity, AI Overviews, Copilot) pull the title/description directly into the citation card — right now every citation from this site would read "RisePiks — RisePiks platform landing page," which is not clickable, not trustworthy, and not distinguishable.

**Fix:** Add unique, intent-matched `metadata` (or `generateMetadata` for dynamic `[slug]` routes) to every route. Pattern:
```tsx
export const metadata: Metadata = {
  title: "AI Model Photoshoots for E-Commerce | RisePiks",
  description: "Turn flat-lay product photos into studio-quality AI model shoots in seconds. No photographer, no studio, 98% garment accuracy.",
  alternates: { canonical: "https://risepiks.com/..." },
  openGraph: { title, description, images: [...] },
};
```
For the 20+ dynamic routes (`blog/[slug]`, `presets/[slug]`, `industry/[slug]`, `examples/*/[slug]`), use `generateMetadata(props)` pulling from the same data source that renders the page body, so title/description can never drift out of sync with content.

---

### 2. No structured data (JSON-LD) anywhere in the codebase
**Finding:** `grep -r "application/ld+json"` returns zero matches across the entire `src` directory.

**Why this matters for GEO specifically:** Generative engines lean on structured data far more heavily than traditional search did, because it's the cheapest way for a model to extract a clean, unambiguous fact ("this page answers this question," "this is a product with this price," "this is an organization named X with this URL"). Without it, an LLM has to *infer* structure from prose, which it does worse and less confidently than parsing explicit markup — and low-confidence extraction means it just won't cite you.

Missing, in order of impact:
- **`Organization`/`SoftwareApplication`** schema on the homepage/layout — establishes the RisePiks entity (name, logo, URL, sameAs social links) that every answer engine needs to disambiguate "RisePiks" as a real company vs. a random string.
- **`FAQPage`** schema — you have 30 genuinely good Q&A pairs in `FAQSection.tsx` and more in `PricingFAQ.tsx` and none of it is marked up. This is the single highest-leverage fix in this report (see Issue #6 below — it's also currently hidden from crawlers entirely).
- **`Product`/`Offer`** schema on `/pricing` — plan names, prices, features.
- **`BreadcrumbList`** on the deep programmatic routes (`/comparison/*`, `/examples/*/[slug]`, `/industry/[slug]`, `/presets/[slug]`) — helps engines understand site hierarchy and category membership.
- **`Article`/`BlogPosting`** schema on blog posts — author, datePublished, dateModified.
- **`ComparisonPage`-style `Product` pairs** if the comparison pages are kept (see Issue #4).

**Fix:** Add a shared `<JsonLd>` helper component, and inject the appropriate schema per route/template. Start with `Organization` (layout) and `FAQPage` (FAQSection) — those two alone cover the two biggest gaps.

---

### 3. No `robots.txt`, no `sitemap.xml`
**Finding:** No `robots.ts`/`robots.txt` and no `sitemap.ts`/`sitemap.xml` exist anywhere in `src/app` or `public`.

**Why this matters:** Next.js App Router supports both as first-class file conventions (`src/app/robots.ts`, `src/app/sitemap.ts`) — there's no reason not to have them. Without a sitemap, crawlers (including AI crawlers like GPTBot, ClaudeBot, PerplexityBot, Google-Extended) have to discover all 57 routes purely by internal link crawling, with no signal about priority or last-modified dates. Without a `robots.txt`, you have no explicit statement of which bots are welcome — several AI crawlers now default to conservative behavior or skip sites with no `robots.txt` signal at all, and you also have no way to point them at the sitemap.

**Fix:**
```ts
// src/app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...blogPosts, ...presets, ...industries, ...examples]
    .map(route => ({ url: `https://risepiks.com${route.path}`, lastModified: route.updatedAt }));
}

// src/app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://risepiks.com/sitemap.xml',
  };
}
```
Also add a `public/llms.txt` — an emerging (not yet universal, but increasingly respected by Perplexity/ChatGPT crawlers) convention that gives LLMs a curated, plain-language map of the site's key pages and what they're for. Cheap to add, meaningful upside.

---

### 4. Thirty comparison pages are about the wrong product entirely
**Finding:** RisePiks is an AI product-photography/fashion-visuals platform (confirmed by the homepage hero: *"Stunning product photos generated in seconds," "studio-quality fashion & e-commerce visuals"*, and the FAQ content about garment mapping, model photoshoots, background removal).

But `src/app/comparison/*` contains **30 pages** comparing **voice AI / text-to-speech companies** — Cartesia vs. ElevenLabs, Cartesia vs. Deepgram, ElevenLabs vs. Amazon Polly, ElevenLabs vs. Speechify, etc. None of these companies (Cartesia, ElevenLabs, Deepgram, Hume, PlayHT, Murf, Resemble, Typecast...) compete with or relate to RisePiks in any way. The pages even have working "Try Cartesia" CTA buttons and placeholder circle-SVG "logos" — this reads as a bulk-generated template (`generate-all-comparison-pages.js` confirms it: a static array of TTS competitor pairs run through a page generator) that was never actually adapted to RisePiks' category.

**Why this is worse than just "unhelpful content":** GEO ranking depends heavily on **topical/entity consistency** — engines build a model of what your domain is "about," and every off-topic page dilutes that model. Thirty pages about text-to-speech competitors actively teach Google's Helpful Content system and every LLM's retrieval layer that risepiks.com is (partly) a voice-AI review site. Best case, this content never ranks (topically irrelevant, thin, template-detectable) and just wastes crawl budget. Worst case, it drags down topical authority on the pages that *do* matter, and reads as programmatic spam to quality classifiers that increasingly gate AI-citation eligibility.

**Fix — pick one:**
- **Option A (recommended):** `noindex` and eventually remove these 30 pages, or `301` redirect them to `/comparison` (once rebuilt) or `/`. Rebuild the comparison template around RisePiks' actual competitive set — e.g., "RisePiks vs. [traditional photoshoot], RisePiks vs. [Photoroom/Claid/Pebblely/other AI product-photo tools]." Same programmatic pattern, right category.
- **Option B:** If there's a real strategic reason to target TTS-adjacent traffic (there doesn't appear to be one from the codebase), these need to become genuinely useful, non-templated, clearly-labeled content — but I'd need business context to justify that.

---

### 5. The blog is 100% generic filler, unrelated to the product
**Finding:** `src/app/blog/data.ts` post titles: *"Leveraging Big Data for Intelligence Success," "Sustainability in Tech," "The Role of Blockchain in Modern Finance," "Embracing Remote Work Culture," "Advancements in Cybersecurity," "The Top Industries... Using AI for Fraud Prevention."* None of these mention fashion, product photography, e-commerce visuals, or anything RisePiks actually does. This reads as stock/placeholder SEO-blog content, not RisePiks editorial.

**Why this matters:** Same mechanism as Issue #4 — topical dilution — but blogs carry even more weight for GEO because answer engines specifically look to blog/editorial content for depth, freshness, and expertise signals (E-E-A-T). A blog with zero posts about your actual product category tells engines you have no demonstrated expertise in the thing you sell, while simultaneously signaling you *do* have (thin) expertise in eleven unrelated B2B-tech topics. It actively works against you being cited as an authority on "AI product photography," "e-commerce visuals," or "AI model photoshoots" — the exact queries you want to win.

**Fix:** Replace with content actually about the product space: "How to shoot e-commerce product photos without a studio," "AI model photoshoots vs. traditional photography: cost breakdown," "How Shopify brands are using AI for product imagery," etc. This is a content roadmap decision, not a code fix — flagging it because it's structurally identical to Issue #4 and just as damaging.

---

## 🟠 High Priority

### 6. Your best AEO content (30 FAQ answers) is hidden from crawlers
**Finding:** `src/components/FAQSection.tsx` renders FAQs from a 5-category, 30-question dataset, but only the **active category's 6 questions are ever in the DOM** (`activeFaqs.map(...)` where `activeFaqs = FAQ_DATA[activeCategory]`, default `'model'`). The other 24 questions across Pricing, Tools, Delivery, and Enterprise categories only enter the DOM after a client-side `onClick` state change. It's also a `'use client'` component with no `FAQPage` JSON-LD.

**Why this matters:** This is genuinely your strongest AEO asset — direct, well-scoped, natural-language Q&A pairs that are exactly the shape answer engines want to lift verbatim ("How does the credit system work?" → clean, complete answer). But 80% of it is functionally invisible to anything that doesn't execute JS and click through every tab, and 100% of it lacks the schema markup that tells engines "this is a canonical answer to this canonical question."

**Fix:**
1. Server-render all 30 Q&A pairs in the DOM (visually still grouped/tabbed via CSS or progressive enhancement — don't conditionally *mount* content that should be crawlable, just hide/show it).
2. Add `FAQPage` JSON-LD covering all 30 questions.
3. Do the same for `PricingFAQ.tsx` — same pattern likely applies.

### 7. No canonical URLs, no `metadataBase`, no Open Graph anywhere
**Finding:** No `metadataBase` is set in `layout.tsx`, no page defines `alternates.canonical`, and there is not a single `openGraph` or `og:image` reference in the codebase.

**Why this matters:** Without canonicals, engines have to guess the authoritative URL for near-duplicate content (e.g. the templated comparison pages are especially at risk of being treated as duplicate/thin). Without Open Graph data, every link preview and every LLM citation card that tries to render a preview (Perplexity and ChatGPT both do this) will show a blank or broken card — which measurably reduces click-through even when you do get cited.

**Fix:** Set `metadataBase: new URL('https://risepiks.com')` once in `layout.tsx`, add `openGraph`/`twitter` defaults there, and add per-page `alternates.canonical` alongside the `metadata` work in Issue #1.

### 8. Duplicate `<h1>` on the presets detail page
**Finding:** `src/app/presets/[slug]/page.tsx` has **two** `<h1>` elements (lines 359 and 882).

**Why this matters:** A single, clear `<h1>` is one of the strongest low-level signals for "what is this page's primary subject" — both for classic SEO and for how LLMs summarize page structure. Two H1s force the engine to guess which one is authoritative, and often it picks the wrong one.

**Fix:** Demote the second to `<h2>`, or restructure so only the top-level page title is an `<h1>`.

### 9. Client-component architecture blocks metadata on several key pages
**Finding:** 8 pages are `'use client'` at the top level, including `src/app/alternatives/page.tsx`. Next.js does not allow `export const metadata` in a Client Component — metadata must come from a Server Component (or `generateMetadata` in one).

**Why this matters:** This isn't just a missed opportunity — it's a structural blocker. Even after fixing Issue #1, these specific pages can't just get a `metadata` export bolted on; they need the interactive bits (state, handlers) extracted into a child Client Component while the `page.tsx` itself stays a Server Component that exports metadata and renders the client child.

**Fix:** For each of the 8 pages, split into `page.tsx` (Server Component, owns `metadata`) + `*.client.tsx` (the current interactive body).

---

## 🟡 Medium Priority

### 10. 86 of 88 images use raw `<img>` instead of `next/image`
**Finding:** Only 2 `next/image` usages found; the other 86 `<img>` tags (all correctly have `alt` text, which is good) skip Next's automatic responsive sizing, lazy-loading, and format optimization.

**Why this matters for AI search:** Indirect but real — Core Web Vitals (especially LCP) remain a Google ranking input, and slow/unoptimized pages are also more likely to be partially or slowly rendered when AI crawlers fetch them, which can affect what content gets captured within a crawler's timeout window.

**Fix:** Migrate to `next/image` incrementally, prioritizing hero images and above-the-fold content on the homepage and top landing pages.

### 11. No `manifest.json` / web app manifest
**Finding:** No manifest file; only a default `favicon.ico`.

**Why this matters:** Minor for AEO directly, but a manifest reinforces brand/entity identity (name, icons, theme color) that some engines fold into entity recognition. Low cost, add it.

### 12. Generic placeholder "logos" on comparison pages read as auto-generated
**Finding:** Competitor "logos" on comparison pages are literally `<circle>` + `<text>ElevenLabs</text>` SVGs, not real brand marks.

**Why this matters:** Beyond the topical-mismatch problem (Issue #4), this is a content-quality tell that both human reviewers and AI content-quality classifiers pick up on — it signals templated/low-effort generation, which suppresses trust and citation likelihood even for pages that are otherwise topically fine.

**Fix:** Moot if Issue #4's Option A is taken (remove/rebuild these pages). If any comparison pages are kept in RisePiks' actual category, use real (licensed/fair-use) logos.

### 13. No freshness/authorship signals beyond one hardcoded example
**Finding:** Only `alternatives/page.tsx` has a hardcoded "RisePiks Team · Last updated Jul 4, 2026" byline. No blog posts, comparison pages, or industry pages expose `datePublished`/`dateModified` in markup or schema.

**Why this matters:** Freshness and clear authorship are E-E-A-T signals that both Google and LLM answer engines use to break ties between competing sources on the same topic.

**Fix:** Once `Article`/`BlogPosting` schema is added (Issue #2), populate real `datePublished`/`dateModified` from actual content data rather than a hardcoded string.

---

## Prioritized Roadmap

| # | Fix | Effort | Impact |
|---|-----|--------|--------|
| 1 | Unique `metadata`/`generateMetadata` on all 57 routes | Medium | 🔴 Foundational — nothing else works without this |
| 2 | `Organization` + `FAQPage` JSON-LD | Small | 🔴 Highest leverage-per-hour on this list |
| 3 | `sitemap.ts` + `robots.ts` + `llms.txt` | Small | 🔴 Unlocks efficient discovery |
| 6 | Server-render all FAQ content, not just active tab | Small | 🟠 You already wrote this content — stop hiding it |
| 4 | Decide fate of 30 TTS comparison pages | Decision + Medium | 🔴 Actively harming topical authority today |
| 5 | Replace generic blog with product-relevant content | Decision + Large | 🔴 Same mechanism as #4, larger lift |
| 7 | `metadataBase` + canonical + OpenGraph defaults | Small | 🟠 Fixes citation-card rendering |
| 8 | Fix duplicate H1 on presets page | Tiny | 🟠 |
| 9 | Split client components so metadata can attach | Medium | 🟠 Structural unblock for 8 pages |
| 10–13 | Images, manifest, logos, freshness dates | Small–Medium | 🟡 Compounding polish |

**My honest read:** Items 1–3 are pure engineering and should ship first — they're unambiguous and unlock everything downstream. Items 4 and 5 are the ones that actually determine whether this site *can* rank in AI search for what RisePiks sells, and they need a content decision from the team before any code gets written, not just a fix.
