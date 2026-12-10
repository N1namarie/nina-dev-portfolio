# N/DEV: Nina's developer portfolio

**Live:** https://code.marketingoverthemoon.com

The projects I've designed, built and run: SaaS platforms, client sites and products in development. Each project has a case study, and the live ones show the real site inside an interactive window.

## Projects on the site

| Project | What it is | Status |
| --- | --- | --- |
| CO Print Press | Custom print ordering and production management | Live |
| RunThe (RunTheJob, RunTheBiz, RunTheAgency) | One multi-tenant SaaS engine, three products, plus Flutter phone apps | Live |
| FRAP / coaching | Membership and business growth platform | In development |
| Isolated Bodywork | Client website and business management app | Client project |
| NLCS | Roofing contractor website, SEO and lead capture (rebuild off WordPress) | Client project |
| USA Pool Madness | Pool tournament platform | Live, in development |
| LingoVenture | Gamified, conversation-first language learning | In development |
| Orbit Your Marketing | Marketing platform for service businesses | In development |
| Elevated Financial | My accounting and CFO practice's website | My business |
| Marketing Over The Moon | My web design, development and hosting studio | My business |
| Midnight Orchid TC | Brand and website launch for a transaction coordination business | In progress |

Most of these codebases are private (client work and products with paying customers). I'm happy to walk through any of them live.

## How this site is built

- React, TypeScript and Vite, hand-written CSS, no UI framework.
- One case-study template fed by `src/data/caseStudies.ts`: adding a project is one entry there and one card in `src/components/ProjectGallery.tsx`.
- Live previews: real sites rendered at desktop width and scaled into each card (only sites that allow being framed by this domain).
- Deploys: every push to `main` builds in GitHub Actions and saves only the built files to the `production` branch; the server pulls that branch. No server keys live in this public repo, and the server never needs Node.

## Run it

```
npm ci
npm run dev
```

---
N/DEV · a Marketing Over The Moon studio
