# SEO AND METADATA

## Title template
Use "%s | Kuldip Kumar Sah". Pages must NOT repeat the name inside their own title (right now home, about and résumé show the name twice).

| Page | Title | Meta description (max 160 chars) |
|---|---|---|
| Home | Senior Frontend Engineer, React and Next.js (use full title: "Kuldip Kumar Sah | Senior Frontend Engineer, React & Next.js") | Senior Frontend Engineer in Pune with 5+ years in React, Next.js and TypeScript. Banking onboarding, enterprise workflows, multi-tenant SaaS. Available immediately. |
| Projects | Projects | Case studies from Kotak 811, Assivo, Servora and more: frontend architecture, performance and role-based interfaces in React and Next.js. |
| Kotak 811 | Kotak 811 Onboarding: Modular Next.js Case Study | Frontend lead on a digital-banking onboarding platform: modular Next.js App Router apps, 50+ components and Lighthouse 90+. |
| Assivo | Assivo: Frontend Architecture for Six Modules | Owning frontend architecture for an enterprise workflow platform: shared components, RBAC and a TanStack Query layer that cut duplicate API calls by 40%. |
| Servora | Servora: Multi-App Restaurant POS Case Study | A multi-tenant restaurant SaaS with six apps, shared packages, 9 roles and an AI menu assistant, built solo. |
| TallyLite | TallyLite: Business App on a User-Owned Google Sheet | GST invoicing, inventory and ledgers on top of a Google Sheet, with domain rules kept testable and separate from persistence. |
| Articles | Articles | Notes on React monorepos, server-authoritative rules, domain modeling and testing between layers. |
| About | About | Senior Frontend Engineer in Pune: how I work, where I've worked and what I'm looking for. |

## Remove
- The meta keywords tag (Google ignores it; the current list includes "Full Stack Developer", Node.js, PostgreSQL, Redis and Bun, which works against your frontend positioning).

## Add
- Open Graph and Twitter tags on every page, with a real og image per case study and article
- Canonical URL on every page
- JSON-LD:
  - Home: Person (name, jobTitle "Senior Frontend Engineer", url, sameAs [LinkedIn, GitHub], knowsAbout [React, Next.js, TypeScript, Frontend architecture, Web performance, Accessibility], address locality "Pune", country "IN") and WebSite
  - Articles: Article (headline, datePublished, author, mainEntityOfPage)
- sitemap.xml and robots.txt listing every page, case study and article
- Redirect /resume to /resume.pdf (permanent)
- Descriptive alt text on every image; descriptive link names ("Read the Kotak 811 case study", not "Read case study")
- A styled 404 page
- Heading rules: one H1 per page, one H2 per section, H3 for cards
