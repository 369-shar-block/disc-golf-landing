# Disc Golf Form Analyzer: website + blog

Marketing site, feature pages and blog for the Disc Golf Form Analyzer (DGFA) app.

- **Live:** https://www.dgformanalyzer.com (Vercel; push to `main` = production deploy, ~1-2 min)
- **Repo:** https://github.com/369-shar-block/disc-golf-landing
- **Stack:** Next.js 15.5 (App Router) · React 19 · TypeScript · Tailwind 3.4 · next-mdx-remote (blog)
- **Last major update:** 2026-10-02, full redesign ("sports-tech lab") + feature pages + blog engine

---

## Brand rule: motion analysis software built on machine learning, never "AI" (2026-12-28)

Shar's call on 2026-12-28 (replaces "vision software", 2026-11-11): the word "AI" (also artificial intelligence, LLM,
language model) never appears in visible copy, metadata, FAQ, schema or posts. Say **machine learning, computer vision,
motion analysis, body tracking, 3D body reconstruction**.
**No coach. Ever.** (Shar, 2026-12-28, angry that it was still there.) Never write "graded against a coach", "coach's ideal", "20 coach-defined faults"
or the old fault names. The story: **our own technology, built on our own research into real throws.** The new form model is "coming in the next
update" until it ships. A coach only appears as an alternative people can pay for (compare page, lessons).
**Main message (Shar's decision, 2026-12-28, final): "the most accurate and the simplest to use".** Use it in the hero, title, FAQ, schema and
llms.txt. Next to it: film one throw, nothing to mark or wear, one thing to fix; our own model trained on real disc golf throws (next update).
Not used: "no one else uses machine learning" (another app's listing says it does).
**Never reveal how it is built:** no model or vendor names, no processing steps a competitor could copy (smoothing, voting,
reference clips), no thresholds, no training data sources or counts. Explain ideas and limits instead.
**Never claim more than the live app does.** Our own trained model is not live: do not mention it until it is.
**Exception: `/privacy` and `/terms`** keep their legal wording about AI processing; change only with Shar's legal OK.

SEO target since 2026-11-11 (a competitor launched a 3D form feature): rank first for disc golf 3D form
analysis and anything about improving disc golf form. 3D cluster: `/features/3d-throw` + posts
`disc-golf-3d-form-analysis` (cornerstone), `how-to-read-your-disc-golf-throw-in-3d`,
`compare-disc-golf-throws-side-by-side`; pillars `disc-golf-form-analysis-guide`, `how-to-get-better-at-disc-golf`.
**DG Pocket Coach may be named since 2026-12-30 (Shar)**, in two articles: `disc-golf-form-analyzer-vs-dg-pocket-coach` and
`dg-pocket-coach-alternative`. Only facts from its own store pages and website, with the date checked (2026-12-30: $70/yr or $8/mo, App Store since
2026-12-04 and on Google Play before that, rear angle analysis "upcoming"). Recheck them every few months. Do not write that they copied us or how their app is trained: not known.
**12 selling articles added 2026-12-30** from `formcheck/anyvideo/COPY_BANK.md` (our own counts of 298 form checks, never a quote). 2.8.0 with our own
model is live, so articles may say: 8 backhand checks, own throw fixed in 3D, 24 3D drills, trained on more than 300 real throws, same backhand video same answer.

## Facts live in ONE file: `lib/seo.tsx`

Rating, rating count, price, trial length, accounts, throws analyzed, fault count, store links,
the FAQ, the author byline and every JSON-LD builder. Pages, `llms.txt` and structured data all
read from it, so the app resolves as one consistent entity for Google and AI assistants.
**Every number must be real.** Sources (2026-10-02): rating 4.3 / 52 from
`itunes.apple.com/lookup?id=6755727208`; 15,000+ accounts and 17,000+ analyses from production
Supabase; Refresh them when they move.

Other single-source files: `lib/reviews.ts` (verbatim App Store
reviews, never edited or invented).

## Design system ("quiet", 2026-12-28)

- White, one light gray (`mist`), near-black text (`ink`), one typeface (Inter Tight), a lot of space. Sentence case.
- Color is used for one thing: `signal` orange, the path of the throwing hand. No gradients, glow, neon, badges or mono labels.
- Buttons are black pills with white text. Hairlines instead of boxes.
- Visuals: `Clip` plays the silent loops in `public/media/`. `alecia` = Alecia's throw and `throw` = Shar's throw, both with tracked lines. `side/behind/above` = his real
  3D body. `power/cause/perfect/fix` = the mockup Shar loves (`formcheck/mockup/perfect_throw`), shown by `NextUpdate`. **It is not in
  the live app: keep "Coming in the next update" until it ships.** Render source: `AppData/Local/dgfa-data/site_clips` (`node shoot.cjs film`).
- Shar called the code-drawn 3D figure "hella cheap" (2026-12-28): removed, do not bring a stick figure or flat silhouette back.
- The old App Store posters were removed: neon, "LLM-Powered" in the picture, garbled disc names.
- `alecia.mp4` (hero, Pose Estimation page) = Alecia, a creator Shar works with; he has full rights to her clips (2026-12-28). `throw.mp4` (Technology page) = Shar. Source of her clip: `formcheck/mockup/alecia/make.py`.
- Tokens in `tailwind.config.ts`, classes in `app/globals.css` (`.wrap .label .display .lede .panel .link .article`).
- `how-to-judge-a-disc-golf-form-app.mdx` stays `draft: true` until the new form model is live (it tells readers to test that the
  same video gives the same answer twice; the current app does not always pass).

## Pages

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Hero, next update preview, live features, technology, reviews, pricing + FAQ, guides, CTA |
| `/technology` | `app/technology/page.tsx` | How it works in plain words, links the Technology articles |
| `/features/pose-estimation` | `app/features/pose-estimation/page.tsx` | Tracked video, what it looks at, camera angles |
| `/features/3d-throw` | `app/features/3d-throw/page.tsx` | Targets "3D disc golf form analysis" (title + H1). Interactive viewer, compare/AR, "why 3D" band, links to the 3D guides |
| `/features/form-analysis`, `/features/caddie` | `app/features/*/page.tsx` | Shared `FeaturePage` template. `/features/ai-analysis` 308-redirects to `/features/form-analysis` (`next.config.mjs`) |
| `/compare` | `app/compare/page.tsx` | Honest table + FTC ownership disclosure |
| `/blog`, `/blog/[slug]` | `app/blog/**` | MDX posts; noindex while there are no posts |
| `/blog/rss.xml`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, OG images | `app/**` | Generated from `lib/seo.tsx` + posts |
| `/privacy`, `/terms`, `/delete-account`, `/reset-password` | `app/*/page.tsx` | **The app links here. Never move these URLs.** |

## Blog

- Posts: `content/blog/<slug>.mdx`. Frontmatter: `title`, `description` (~150 chars), `date`,
  `updated?`, `author` (default **Tushar Saini**), `category`, `faqs?` [{question, answer}], `draft?`.
- **`draft: true` posts render with `npm run dev` only** (orange "Draft" banner), never in production.
  Don't run `npm run build` while `npm run dev` is running: both use `.next` and the dev server breaks.
- **Published 2026-10-02 (5):** filming for form analysis, stop rounding, throw farther, best training
  apps, how AI form analysis works. ⚠️ `best-disc-golf-training-apps` went live WITHOUT the recommended
  lawyer review (user's call); re-verify competitor prices periodically and update `updated:`.
- MDX components (`components/site/mdx.tsx`): `<Answer>` (answer-first box), `<AppCallout feature=…>`
  (the DGFA anchor, includes the ownership disclosure; max twice per post), `<Figure>`.
- Author: `AUTHOR` in `lib/seo.tsx` (Person schema + author box). Bio states facts only.
- **Research + briefs: `content/research/BLOG_RESEARCH.md`** (14 briefs with sources, copyright and
  FTC guide). Rules that matter most: our own words and structure (facts are free, wording/photos/
  video are not); embed YouTube only via the official player; no DGPT/PDGA footage or copied rule
  text (cite rule numbers, 2026 numbering); disclose that we make DGFA; "disc golf" never
  "frisbee golf"; no "add X feet" claims without evidence; no AI images (r/discgolf punishes it).
- Google dropped FAQ rich results in 2026; FAQ schema stays for AI assistants.

**Every guide sells (Shar, 2026-12-28: "selling our app hard on articles").** `lib/pitch.ts` holds one pitch per slug: the black box at the end and the first FAQ.
A new post needs an entry there. Keep the "We make Disc Golf Form Analyzer" line (FTC).

## Analytics

Meta Pixel `1459941859097694` in `app/layout.tsx`. `Lead` on every store button (with a
`placement`), custom `FAQClick`, plus scroll/time/section events from `MetaPixelEvents.tsx` (needs
`data-section` on sections).

## Dev + deploy

```bash
npm install
npm run dev      # http://localhost:3000 (shows drafts)
npm run build    # ALWAYS before pushing: Vercel fails the deploy on TS/build errors
```

Push to `main` = production. After a deploy: check `/llms.txt`, `/sitemap.xml`, the legal pages, and
validate structured data (Rich Results Test). Submit the sitemap to Google Search Console AND Bing
Webmaster Tools (ChatGPT search uses Bing).

## Version history

- **v4.0, 2026-12-28:** quiet premium redesign, machine learning wording,
  Technology page, 5 new articles (1 held as a draft), internals removed from the "how it works" article, new home page.
- **v3.0, 2026-10-02:** full redesign. Sports-tech lab design, real-3D hero, feature pages, compare
  page, MDX blog engine with author byline and dev-only drafts, `llms.txt`, RSS, OG images, updated
  facts (4.3/52, 15k+ accounts, 17k+ throws, 3D Throw, forehand), FTC disclosures, Next 15.5.
- v2.1 / v2.0, 2026-07-15: real reviews, single-accent design, SEO/schema overhaul (superseded).
- v1.x, 2025: pre-launch builds (superseded).

© 2026 Axiom Trinity Labs, LLC
