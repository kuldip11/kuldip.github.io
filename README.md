# Kuldip Kumar Sah — Senior Frontend Engineer

Evidence-first portfolio for React, Next.js and TypeScript roles. The homepage is a complete pitch: positioning, measured results, selected work, experience, shipped tools, writing and contact.

## Routes and content

- `/`: Work, Experience and Contact anchor navigation, plus résumé download.
- `/work/[slug]`: five case studies rendered by `components/work/CaseStudy.tsx`.
- `/articles` and `/articles/[slug]`: existing writing, available when there are at least two articles and `NEXT_PUBLIC_ARTICLES_ENABLED` is enabled.
- `/resume.pdf`: the reviewed local, phone-free PDF served as an attachment.
- `/about` → `/`, `/projects` → `/#work`, `/projects/[slug]` → `/work/[slug]`, `/resume` → `/resume.pdf` (permanent redirects).

Edit `content/site.ts`, `content/experience.ts` and `content/projects.ts` for the portfolio. Article content remains in `constants/data/articles.constants.ts`. Legacy presentation components remain available for reuse; public pages use the new content and shared case-study template.

Missing facts are explicit `[FILL: ...]` fields in source. `content/visibility.ts` hides these fields in rendered pages and strips them from assistant context. `bun run check:placeholders` lists them; the production build also runs this check. Keep unknown metrics hidden until verified. Client studies intentionally omit confidential screens, client URLs and internal implementation details.

## Local development

Use Node.js 24 LTS and Bun 1.3.14. The system Node.js 21 does not support the installed lint/test tooling.

```bash
bun install --frozen-lockfile
cp .env.example .env.local
bun run dev
```

The canonical origin defaults to the portfolio URL in the supplied résumé, `https://kuldip-portfolio-alpha.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` to override it for another deployment. Existing values in `.env` are also supported.

```bash
bun run typecheck
bun run lint
bun run test
bun run build
bun run start
```

Production UI uses server components, system fonts, CSS theme variables and a small client header for navigation/theme behavior. There are no new runtime dependencies or tracking scripts. The optional assistant API is retained, with updated professional context; its launcher is not mounted in the portfolio layout.

## Public résumé

`public/Kuldip_Kumar_Sah.pdf` is a sanitized copy of the supplied updated résumé. The original private PDF is never changed. `/resume.pdf` always serves this reviewed file; `RESUME_BLOB_URL` is intentionally unused so an unreviewed remote file cannot reintroduce a phone number.

To refresh from a new private source, install PyMuPDF in a temporary Python environment, then run:

```bash
python scripts/prepare-public-resume.py /absolute/path/private-resume.pdf public/Kuldip_Kumar_Sah.pdf
```

The helper redacts the original contact row, reconstructs public links, removes telephone links, rewrites the document and renders both pages to `/tmp` for inspection. Review those previews and extracted text before committing a replacement.

## Browser checks

```bash
bun run test:e2e
```

Playwright covers all five studies, homepage positioning, placeholder privacy, permanent redirects, the PDF response, anchor navigation, keyboard access, light/dark themes, metadata, and horizontal overflow at 360px, 768px and 1280px. Test the production build with `PLAYWRIGHT_WEB_SERVER_COMMAND='bun run start'` when desired.

Use `NEXT_PUBLIC_ARTICLES_ENABLED=false` and rebuild to omit writing links, related posts, article sitemap entries and article routes.

## Deployment

The existing Vercel / Next.js setup is retained. `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ARTICLES_ENABLED` are build-time settings. The PDF is explicitly included in output tracing. The multi-stage Docker build copies public assets and runs the standalone Next.js server as a non-root user.

```bash
docker compose up --build
```

No deployment is performed as part of local repository edits.

## Visual design and motion

The existing routes and section order are retained. `app/portfolio-visuals.css` adds the refined emerald scale, portrait layout, diagram surfaces, larger type, timeline, chips, browser frames, responsive spacing and print rules. Local Latin variable fonts (Geist and Manrope) are bundled through `next/font/local`; their OFL notices are under `public/fonts/`.

Motion is the only added dependency. `components/motion/PortfolioMotion.tsx` uses `LazyMotion`, `domAnimation`, `m` and the user’s reduced-motion preference. Initial server content stays visible; headline words contain real spaces, statistics retain their full accessible values, and floating chips stop after a short sequence. Only transform/opacity are used for UI animation, with SVG path drawing for diagrams.

`content/visuals.ts` drives the public abstract diagrams. Their SVG nodes render on the server, with one scoped Motion observer per diagram; animation features load in a separate chunk. The portrait stays static on first paint, and headline word spacing is preserved without a Motion component for every word. Client visuals contain no screenshots, client URLs, confidential details or invented Mapbox figures. `content/screenshots.ts` describes four WebP captures from the authorized Servora demo (POS orders, Kitchen, Waiter and Customer QR Ordering). Every published capture is labeled “Servora demo data”; no credentials, session state or table-QR tokens are stored in the application.

Playwright visual-polish checks cover heading spaces, one link per project card, focus-only skip navigation, anchor clearance, reduced motion, print rules and console/hydration errors. Responsive checks include 360px, 375px, 768px, 1024px and 1440px in both themes.

The motion pass is isolated in `app/portfolio-motion.css`: masked 290ms headline choreography, pointer-only spring depth, finite proof-chip float, preview zoom and button fill interactions, topology-ordered SVG signals, a progressive CSS scroll-linked career line, and staggered chips/menu links. `HeroVisual` updates Motion values directly without React renders on pointer movement. Decorative movement settles, diagrams run once, and switching reduced motion on during a sequence restores the static final state. The career line falls back to a static line without scroll-timeline support. No additional dependency is introduced.
