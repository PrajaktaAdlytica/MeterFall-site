# MeterFall Website

A complete responsive marketing website built around the approved Folio monogram, brand identity, startup brief and website master guide.

## Run locally

Requires Node.js 22.12+ and npm. Dependencies are locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

Vite prints the local address, normally `http://127.0.0.1:5173`.

```sh
npm run build
npm run preview
```

The production output is in `dist/`. Preview normally uses `http://127.0.0.1:4173`. Open the HTTP address; the source `index.html` is not a standalone file preview.

## Included

- 23 page routes plus an unknown-route page.
- Homepage with a layered Folio introduction and a three-chapter, scroll-driven decision story.
- All five products: Action Desk, Review, Proof, Signal and Report.
- Platform, problem, solutions, evidence, pricing, company, trust and resources pages.
- Three complete resource articles, contact and review inquiry forms, a sign-in presentation, privacy and terms previews.
- GSAP ScrollTrigger, Lenis smooth scrolling, section reveals, sequential card borders and tactile hover treatments.
- Working sample interactions: task-source selection, a budget slider, candidate quality evaluation, shadow comparison, invoice filters, source cost charts, evidence dialogs and a CSV download.
- Diagram assets, a clickable platform responsibility map, data tables, editorial imagery and distinct Paper, Lilac, Sage, Peach, Butter and Night sections.
- Self-hosted fonts and licenses, approved logo variants, favicon set, app icons and a 1200×630 social image.
- Mobile navigation, keyboard focus states, native input validation and reduced-motion support.
- Full source brand identity kit in `brand-identity/`, including logo directions in SVG and PNG, fonts and licenses, social icons, backgrounds, diagrams, tokens, and interaction specifications.
- A self-contained animated intro at `public/intro.html`; it is loaded by the first-visit overlay on the home route and does not require a third-party asset host.

## Content and implementation

| File                   | Responsibility                                                           |
| ---------------------- | ------------------------------------------------------------------------ |
| `src/data.ts`          | Product definitions, articles, page metadata and synthetic sample data   |
| `src/pages.tsx`        | Page content and inquiry/access flows                                    |
| `src/ui.tsx`           | Shared navigation, footer, product demos and GSAP/Lenis lifecycle        |
| `src/visuals.tsx`      | Process illustrations and accessible cost chart/table                    |
| `src/styles.css`       | Brand tokens, typography, component states and responsive layouts        |
| `src/main.tsx`         | Routing, page titles and descriptions, route focus and motion preference |
| `public/assets/`       | Local identity, fonts, diagrams, imagery, share image and sample CSV     |
| `docs/build-plan.json` | Approved inputs, page scope, motion behavior and technical references    |
| `docs/qa.json`         | Checks performed and launch dependencies                                 |

## Motion behavior

The story pins only at widths of at least 1000px and heights of at least 820px. It falls back to direct chapter controls on smaller screens. The header motion control and the operating system's reduced-motion preference remove smooth scrolling, pins and animated reveals. Content remains usable in either mode. Pin cleanup runs before route DOM removal.

## Demonstration boundary

MeterFall is presented as a research-stage concept. All interactive records are synthetic and run locally in the browser. The fictional task `ticket-318` has five attempts, including two retries, totaling $0.42 USD. The invoice batch is $1.80, of which $1.38 remains unallocated. The economy candidate costs $0.26 and fails one of three outcome criteria. The sample size is one; the site makes no generalized savings claim.

Inquiry forms validate and prepare a downloadable text inquiry. They do not send it. Access fields validate locally; there is no authentication or password storage. No live model calls, enforcement, provider connections, uploads, payments or customer data are connected. The $3,500 study and $1,800 monthly workflow figures are clearly identified as test price hypotheses from the brief.

## Hosting and launch

`vercel.json` includes SPA rewrites and a cache policy for local assets. For Vercel, use the Vite preset, `npm run build` and output directory `dist`. A deployment has not been created.

### Manual Vercel publish

1. Sign in to [Vercel](https://vercel.com) and choose **Add New → Project**.
2. Import `PrajaktaAdlytica/MeterFall-site` from GitHub.
3. Keep the repository root as the project root and select the **Vite** framework preset.
4. Use `npm install` as the install command, `npm run build` as the build command, and `dist` as the output directory.
5. Deploy. The included `vercel.json` keeps client-side routes working on refresh and applies the asset cache policy.
6. For a custom domain, open **Project → Settings → Domains**, add the domain, then copy Vercel's DNS records into the domain registrar. After verification, set it as the production primary domain.
7. Check `/`, `/platform`, `/solutions`, `/pricing`, `/resources`, `/request-demo`, `/contact`, and one `/products/...` route directly on the production URL. The forms currently prepare a local downloadable inquiry; connect a real form endpoint before collecting submissions.

Before public launch, connect the chosen form delivery service and real authentication if required; add approved company LinkedIn and Crunchbase URLs; replace draft legal text with company-approved terms; verify the actual offer and any product claims; and set the production origin, canonical URLs, absolute Open Graph image URL and sitemap. Current route titles and descriptions update in the client; prerendering or SSR should be added if search-engine landing pages are required. No customer logos, security certifications, profile URLs, legal entity details or domain have been invented.

The source archive excludes dependencies and generated build output. Install with `npm ci`. The separate static build archive can be deployed to a host supporting the supplied SPA fallback.
