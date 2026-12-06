# PROJECTS INDEX  ( /projects )

- H1: Projects
- Intro: "Client work and my own products, with what I did and what changed."
- Note under intro: use the client confidentiality line from 00-README.
- Order: Kotak 811 · Assivo · Servora (with Concierge) · HomeSharp & TerraSharp · TallyLite
- Each card: title, type (Client project / Own product), role, one-line outcome, stack pills, "Read the X case study".
- Filter chips are optional. With 5 projects they are not needed.

---------------------------------------------------------------
# CASE STUDY: KOTAK 811  ( /projects/kotak-811 )
Title: Kotak 811 digital onboarding: modular Next.js journeys
Meta: Frontend lead on Kotak 811's digital-banking onboarding: modular Next.js App Router apps for ACQI, NTB, ETB, KYC and VKYC journeys, with Lighthouse 90+.

Hero facts: Client project, Software Workshop · Role: Frontend lead · Stack: Next.js App Router, React, TypeScript, REST APIs, CMS · Result: Lighthouse 90+, 50+ reusable components

## The problem
Digital-banking onboarding has several customer journeys that look different but share most of their fields, validation rules and layout. Built separately, they drift apart and get slower to change. [CONFIRM: add one real sentence about what was painful before the re-architecture.]

## What I did
- Re-architected the platform into modular Next.js App Router applications for the ACQI, NTB, ETB, standalone, KYC and VKYC journeys.
- Built 50+ reusable, responsive components shared across multiple digital-banking onboarding applications.
- Integrated REST APIs, role-based access, field-level validation and CMS-driven workflows.
- Led the frontend team of three: architecture, conventions and code reviews.

## How it fits together (diagram, abstract, no client screens)
Journeys (ACQI · NTB · ETB · Standalone · KYC · VKYC) > Shared components and validation > REST APIs and CMS.

## Performance and quality
- SSR, asset optimization, memoization, route-level code splitting and dynamic loading
- Result: faster initial page load and Lighthouse 90+ across onboarding journeys
- Semantic HTML, keyboard navigation and ARIA on the shared components; automated tests on reusable components and workflows

## What I learned
[CONFIRM: 2 or 3 honest sentences, for example what you would share vs keep local between journeys.]

Footer note: confidentiality line. Next project link: Assivo.

---------------------------------------------------------------
# CASE STUDY: ASSIVO  ( /projects/assivo )
Title: Assivo: one frontend for six business modules
Meta: Frontend architecture for Assivo, an enterprise workflow platform: six modules, RBAC-driven interfaces and a TanStack Query layer that cut duplicate API calls by 40%.

Hero facts: Client project, Software Workshop · Role: Owned frontend architecture · Stack: React, TypeScript, Redux Toolkit, TanStack Router and Query, Tailwind, monorepo · Result: 40% fewer duplicate API calls

## The problem
Six business modules needed to feel like one product, share components and permissions, and stay fast as data grew. [CONFIRM: name 1 or 2 module types you can mention publicly.]

## What I did
- Defined the frontend architecture, coding conventions and development practices.
- Designed the server-state layer with TanStack Query: caching, background refetching and optimistic updates.
- Built shared component libraries and RBAC-driven workflow interfaces across the modules.
- Documented architecture, component conventions and implementation guidelines.

## Result
Unnecessary and duplicate API calls dropped by 40%, which also lowered server load.

## How it fits together (abstract diagram)
Six modules > Shared component library > TanStack Query cache (caching, background refetch, optimistic updates) > REST API.

## What I learned
[CONFIRM: 2 or 3 sentences, for example how you decided query keys and cache lifetimes.]

---------------------------------------------------------------
# CASE STUDY: SERVORA  ( /projects/servora )
Keep the existing deployed text (it is your strongest writing), with these changes:
1. Add under the hero: "Solo project · Pre-launch, deployed · Frontend, shared UI and product flows". Label demo numbers "Sample data".
2. Replace the wireframe hero with a real screenshot (Tables with the QR modal, or the Roles screen). Use the six screenshots from the Stitch design.
3. Add a new section after "Product surface", called **Servora Concierge**:
   - "A read-only AI menu assistant inside the customer QR app. Diners ask menu questions and get up to four live dish cards that open the existing customization flow."
   - "The chat sheet is lazy-loaded, accessible, session-scoped, and cancels in-flight requests when closed."
   - "It is read-only by design: the assistant suggests, and the existing ordering flow and the server decide." (links to the article)
   - Stack: Vercel AI SDK, LLM tool calling.
4. Lead the stats with frontend facts: 6 apps · 6 shared packages · 9 system roles · 12 workspaces. Move "78 SQL migrations" into the Quality section.
5. Keep the Stack section but order it: product surfaces, contracts and quality first, backend last.
6. Link the three related articles at the bottom.

---------------------------------------------------------------
# CASE STUDY: HOMESHARP & TERRASHARP  ( /projects/homesharp-terrasharp )
Short page (about 250 words).
- Client project, Software Workshop · Role: Frontend development · Stack: React/Next.js, Mapbox
- What I did: built SEO-friendly, server-rendered Mumbai property collections; shipped keyword-based collections; integrated 15+ interactive Mapbox layers with filters and hover tooltips.
- [CONFIRM: add one measurable outcome if you have it, for example indexed pages or load time. Otherwise leave it out.]

---------------------------------------------------------------
# CASE STUDY: TALLYLITE  ( /projects/tallylite )
Keep the existing text. Changes:
1. Replace the wireframe hero with a real screenshot.
2. Make the demo numbers consistent with the home page (use one set of sample numbers, labeled "Sample data").
3. Replace the stat "0 hidden production memory writes" with "58 test files".
4. Add one sentence at the top: "Solo project. I own the product, frontend, and domain rules."
5. Link the articles "I Stopped Doing Money Math in React Components" and "What Changes When the User Owns the Database".
