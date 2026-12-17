# Portfolio

Personal engineering portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, and Framer Motion.

## Stack

- **Next.js 15** — App Router, RSC, metadata API
- **TypeScript** — strict typing across domains
- **Tailwind CSS v4** — CSS-first config via `globals.css`
- **shadcn/ui** — accessible primitives under `src/components/ui`
- **Framer Motion** — shared variants + motion primitives
- **next-themes** — dark-mode-first theming

## Design system

Visual direction: **Linear × Vercel** — dark-first, hairline borders, tight type, soft elevation.

| Layer | Path |
| --- | --- |
| Tokens | `src/styles/tokens.css` |
| Theme bridge | `src/styles/theme.css` |
| Utilities | `src/styles/utilities.css` |
| JS mirrors | `src/constants/design-system.ts` |

### Utility quick reference

```text
Type:       type-display | type-title | type-headline | type-subhead
            type-body-lg | type-body | type-body-sm | type-caption | type-label
Layout:     container-content | container-narrow | container-prose | section-y
            stack-* | cluster-* | grid-12 | grid-features | grid-split
Surface:    surface | panel | panel-interactive | glass | hairline | spotlight
```

## Architecture

```text
src/
├── app/                 # Routes only (thin). SEO: robots, sitemap, metadata
├── components/
│   ├── ui/              # shadcn primitives
│   ├── layout/          # Shell: Header, Footer, Container, Section
│   ├── shared/          # Cross-feature UI (Logo, ThemeToggle, ExternalLink)
│   ├── motion/          # Reusable motion wrappers
│   └── providers/       # Theme + Motion providers
├── features/            # Feature modules (hero, about, projects, …)
│   └── <feature>/
│       ├── components/
│       ├── hooks/
│       └── index.ts     # Public API barrel
├── constants/           # Site config, nav, routes
├── data/                # Typed content sources (swap for CMS later)
├── hooks/               # Shared React hooks
├── lib/                 # Framework helpers (cn, fonts, metadata)
├── types/               # Domain types
├── animations/          # Motion variants & transitions
└── utils/               # Pure helpers (format, JSON-LD)
```

### Design rules

- **Routes stay thin** — compose features in `app/`, implement UI in `features/`
- **Features own their UI** — export only through `features/<name>/index.ts`
- **Data is decoupled** — components consume `data/` + `types/`, not hard-coded content
- **Shared UI is generic** — layout/shared/motion never import feature modules

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Next steps

1. Fill `src/constants/site.ts` and `src/data/*`
2. Implement feature sections under `src/features/*`
3. Compose sections in `src/app/page.tsx`
