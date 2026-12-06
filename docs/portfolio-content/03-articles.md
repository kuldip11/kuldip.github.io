# ARTICLES  ( /articles and /articles/[slug] )

## Index page
- H1: Articles
- Intro: "Short notes on frontend architecture, testing and product trade-offs, written from real products."
- Counter text: "5 articles"
- Each row: date, category, title, one-line summary, REAL read time, tags.

## The five articles: keep all, with these upgrades
1. What I Actually Share in a React Monorepo (Architecture)
   - Add: a small folder-tree code block showing which packages are shared and which stay local.
2. The POS UI Can Suggest. The Server Has to Decide. (Frontend + Backend)
   - Add: a 10-line snippet showing the client preview vs the server-validated result.
3. What Changes When the User Owns the Database (Product Architecture)
   - Add: a short TypeScript repository-interface snippet (keeps Google Sheets behind a contract).
4. I Stopped Doing Money Math in React Components (TypeScript)
   - Add: a short Decimal.js snippet showing the staged calculation (line value, discount, taxable amount, GST, total).
5. The Bugs I Care About Usually Live Between Layers (Testing)
   - Add: a tiny Playwright or Vitest example for a permission seam.

## Fix across all articles
- Read times: the labels say 7 to 9 minutes but the articles are roughly 350-450 words (about 2-3 minutes). Either expand each by about 400 words with the snippets above, or set the label to the real time. Do not leave inflated numbers.
- Show the "Working principle" callout once per article, not repeated.
- End every article with: "Next article" link, "Related project" link, then the shared CTA block.
- Add a short author line under the title: "By Kuldip Kumar Sah, Senior Frontend Engineer".
- Add Article JSON-LD (headline, datePublished, author) to every post.

## Optional next topics (only if you want to write more)
- "How I cut duplicate API calls by 40% with TanStack Query" (Assivo; you can share the approach without client detail)
- "Splitting a banking onboarding flow into modular Next.js apps" (high-level only)
