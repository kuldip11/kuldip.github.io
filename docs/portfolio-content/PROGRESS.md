# Portfolio refresh progress

- Router · Next.js App Router under `app/`.
- Content source · This Markdown pack supplies editorial copy. The site renders typed TypeScript data and React components.
- Reusable components · ActionLink, TextLink, SurfaceCard, ArticleCard, Header, Footer, ThemeToggle and JsonLd.
- Résumé TODO · Supply `public/resume.pdf` if a static file at that exact path is needed. The existing `/resume.pdf` route serves the configured blob or redirects to `public/Kuldip_Kumar_Sah.pdf`.

## Run 1

- [x] Section 0 · Preflight and Servora asset import
- [x] Section 1 · Shared navigation, footer, CTA and résumé redirect
- [x] Section 2 · Home
  - Kotak 811 and Assivo cards link to `/projects` until the corresponding case studies exist. Servora links directly.
- [x] Section 3 · SEO, metadata and verification

## Run 2

- [ ] Projects and case studies
- [ ] Articles

## Run 3

- [ ] About
- [ ] Launch QA

## Run 1 verification

- TypeScript and ESLint passed. Stale generated route types were refreshed during preflight.
- The production build passed with the fallback site URL.
- Vitest passed 68 tests. Playwright passed 64 tests against the production build.
- Hero chips passed layout checks at 13 widths from 320px through 1920px.
- The content and color checks passed.

## Items to confirm for later runs

- Kotak 811 · What was painful before the re-architecture
- Kotak 811 · What should be shared across journeys and what should stay local
- Assivo · Which one or two module types may be named publicly
- Assivo · How query keys and cache lifetimes were chosen
- HomeSharp & TerraSharp · A measurable outcome, if available
- About · Languages spoken, if included

## Assets for later runs

- TallyLite hero screenshot
- Servora Concierge screenshot with the chat open
- Refreshed Servora kitchen display and waiter screenshots with recent demo timestamps

## Run 1 decisions

- Home uses the supplied 164-character meta description verbatim. The source table also gives a 160-character target.
- The six Servora PNGs in `public/images/projects/servora/` match the archive byte for byte. Home uses the Admin/POS QR screenshot. Applying the rest to the Servora case study belongs to Run 2.
- Home estimates featured article read times from the existing article text at 225 words per minute. Article-page copy and reading labels are scheduled for Run 2.
- The installed Next.js version and the resolved `bun.lock` entry are 16.1.6. The project manifest declares 16.3.4. Run 1 used the installed version.
