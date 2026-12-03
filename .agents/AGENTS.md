# Portfolio Website - Agent Instructions & Workspace Rules

Welcome! This workspace contains Cody Maness's personal portfolio website, built with Next.js 16 (App Router), React 19, TypeScript (TypeScript 7 native CLI via `@typescript/native` + TypeScript 6 for IDE `tsserver` / Next.js plugin), Tailwind CSS v4, and shadcn/ui (`base-nova` style using `@base-ui/react` primitives).

Please adhere to the following architecture, framework conventions, security/accessibility invariants, naming rules, documentation sync rules, and testing protocols.

---

## Directory Architecture & Aliases

We utilize a standard `src/` directory layout:

```text
├── __tests__/               # Centralized unit test suite (Jest & React Testing Library)
├── public/                  # Static assets (campus photos, badges, company logos, etc.)
└── src/
    ├── app/                 # Next.js App Router pages, static API routes, metadata & styles
    ├── components/          # Modular React UI components
    │   ├── layout/          # Page chrome & navigation (AppBar, BottomNav, Footer)
    │   ├── sections/        # Page section components
    │   │   ├── credentials/ # Education section, degree cards, coursework modal, cert badges, and cert modal
    │   │   ├── intro/       # Hero section and intro card
    │   │   ├── projects/    # Projects section, list, technology filter, tool chip, cards, and modal
    │   │   ├── resume/      # Printable resume controls (`PrintResumeButton`)
    │   │   ├── about.tsx    # About Me bento grid section
    │   │   └── experience.tsx # Work experience section
    │   ├── shared/          # Cross-section shared components (Accordion, BackLink, ContactMe, ExternalActionLink, PageSection, Pagination, PortfolioLinkProvider, SectionErrorAlert, StatusPageCard, WorkTimeline)
    │   └── ui/              # shadcn/ui & Base UI primitive components (Badge, Button, Card, Dialog, Skeleton)
    ├── config/              # Centralized site configuration, SEO metadata defaults, and schema data (`site.ts`)
    ├── data/                # Structured local data (about, cross-links, degrees, certs, experience, links, projects, tools)
    ├── lib/                 # Shared utilities (`utils.ts` for `cn`/`getSafeExternalUrl`, `navigation.ts` for scroll-spy, `tool-icons.ts` for `toolIconMap`/`ToolIconName`)
    └── types/               # Core TypeScript interfaces and enums
```

### Scoped Rules & Workspace Skills

- Directory-specific rules live in `__tests__/AGENTS.md` and `src/data/AGENTS.md`.
- Task runbooks live in `.agents/skills/` (`add-project`, `add-credential`, `add-ui-component`). Load the relevant `SKILL.md` when performing those tasks.

### Import Aliases

- Use `@/*` to map directly to `./src/*` (e.g., `import { cn } from '@/lib/utils'`).
- Use `@public/*` to map to `./public/*` (e.g., `import profilePic from '@public/intro/portfolio-picture.webp'`).
- **NEVER** use `@/shared/*` or relative paths reaching outside the `src/` directory where aliases are cleaner.

---

## Framework & Architecture Conventions

- **Base UI (`@base-ui/react`), NOT Radix UI**: UI primitives in `src/components/ui/` use shadcn's `"base-nova"` style on top of `@base-ui/react`. Use Base UI's `render` prop for element composition rather than Radix's `asChild`, and do not install `@radix-ui/*` packages.
- **Tailwind CSS v4 (CSS-first config)**: Tailwind v4 is configured directly in `src/app/globals.css` via `@import "tailwindcss";`, `@theme inline`, and `@custom-variant dark (@media (prefers-color-scheme: dark));`. There is **no** `tailwind.config.js` or `tailwind.config.ts`.
- **Next.js 16 Config & Typed Routes**: `next.config.ts` uses native ESM TypeScript config, enables `typedRoutes: true` for compile-time `<Link>` validation, and restricts `next/image` `qualities` to `[25, 50, 75, 100]`. Any `<Image quality={...} />` prop must use one of those configured values.
- **Static Prerendering & API Routes**: Structured portfolio content lives in `src/data/` typed against interfaces in `src/types/`. Server Component pages (`src/app/page.tsx`, `src/app/extended/page.tsx`, `src/app/resume/page.tsx`) pass initial static data directly to interactive sections so prerendered HTML contains full SEO-indexable content with zero loading skeleton flash, while standalone components retain client `/api/*` fallback fetching. Route handlers under `src/app/api/` use `export const dynamic = 'force-static'` so they prerender statically at build time.
- **Fonts**: Inter and Roboto Mono variable fonts are bundled locally in `src/app/fonts/` via `next/font/local` so builds and CSP stay self-contained without network font requests.

---

## Security, Accessibility & Motion Invariants

- **External URL Sanitization**: Pass all external URLs rendered in `href` or `window.open` through `getSafeExternalUrl()` (`@/lib/utils`), which allows only `http:` and `https:` schemes.
- **JSON-LD Escaping**: Any inline `<script type="application/ld+json">` payload must escape `<` (use `serializeJsonLd` from `@/config/site`, i.e., `JSON.stringify(...).replace(/</g, '\\u003c')`).
- **Security Headers & CSP**: `next.config.ts` enforces CSP (`default-src 'self'`, `font-src 'self'`, `img-src 'self' blob: data:`, `frame-ancestors 'none'`), `Cross-Origin-Resource-Policy: same-origin`, `Cross-Origin-Opener-Policy: same-origin`, `X-Frame-Options: DENY`, and `poweredByHeader: false`. Do not add remote script/font/image origins without updating CSP intentionally.
- **Reduced Motion, Semantic Cards & Focus Preservation**: Gate animations and smooth scrolling behind `motion-reduce:` / `prefers-reduced-motion`, never blur interactive triggers programmatically on collapse or modal close, and use stretched-link `<button>` triggers (`after:absolute after:inset-0`) inside interactive cards (`DegreeCard`, `ProjectCard`) rather than putting `role="button"` on the outer `<Card>` so inner headings remain accessible.

---

## Naming & Formatting Conventions

- **Directories & Files**: All file and directory names must use **kebab-case** (lowercase separated by hyphens).
  - _Correct_: `src/components/sections/credentials/degree-card.tsx`
  - _Incorrect_: `src/components/Credentials/degreeCard.tsx`
- **React Components**: Use PascalCase for React component names internally, while keeping the file name in kebab-case.
- **Named Type Exports**: Use named `export interface` / `export enum` exports in `src/types/` for consistency across imports.
- **Oxfmt Formatting**: Configured in `.oxfmtrc.json` (`semi: false`, `singleQuote: true`, `tabWidth: 2`, `trailingComma: "es5"`, `printWidth: 80`). Run `npm run format` to format files across the repository.

---

## Styling, Shared Helpers & Icons

- **Tailwind & Semantic Design Tokens**: Use the semantic Tailwind v4 tokens defined in `@theme inline` (`src/app/globals.css`) rather than arbitrary CSS variable references or raw hex colors:
  - Raw palette tokens: `--primary-color` (`#007ab8`), `--primary-dark` (`#196db2`), `--primary-light` (`#5fb5f6`).
  - Adaptive brand tokens: `brand` (resolves to `--primary-color` in light mode, `--primary-light` in dark mode, `#005b8a` in print), `brand-strong` (`--primary-dark` light / `--primary-light` dark for AA contrast on tinted pills), `brand-dark`, and `brand-light`. Keep `--primary` (`bg-primary`) as `--primary-color` in both modes so filled buttons with `text-primary-foreground` maintain contrast.
  - Surface & layout tokens: `section`, `surface`, `toolbar`, `footer` (`#0b0f19`), alongside shadcn tokens (`background`, `foreground`, `card`, `muted`, `border`, `ring`) mapped via `@media (prefers-color-scheme: dark)`.
  - Typography & elevation tokens: `text-2xs` (`0.6875rem` / `1rem`), `shadow-surface`, `shadow-card-hover`, `shadow-brand-sm`, and `shadow-brand-glow` (registered with `extendTailwindMerge` in `src/lib/utils.ts`).
- **Standardized Z-Index Scale**: `z-30` for navigation chrome (`AppBar`, `BottomNav`), `z-40` for modal overlays (`DialogOverlay`), `z-50` for modal popups (`DialogContent`), and `z-60` for the skip-to-content link.
- **Shared Section & Card Helpers**: Use `PageSection`, `SectionHeading`, `Overline`, `BackLink`, `ExternalActionLink`, `SectionErrorAlert`, and `StatusPageCard` under `src/components/shared/`, and `<Card variant="interactive">` (or `interactiveCardVariants` from `@/components/ui/card` for non-`Card` wrappers like `Accordion`) to keep borders, gradients, shadows, and smooth hover animations (`transition-all duration-300 ease-out hover:-translate-y-1.5 motion-reduce:hover:translate-y-0`) consistent.
- **Icons**:
  - **Technology & Brand Logos**: Utilize `react-icons` (`react-icons/si` or `react-icons/fa6`) and register new tool icons centrally in `toolIconMap` (`@/lib/tool-icons`) whenever adding a tool to `src/data/tools.ts`.
  - **General UI Icons**: Utilize `lucide-react` for UI controls (close buttons, chevrons, external links, etc.).

---

## Documentation Synchronization

- **Recheck Docs After Changes**: Before finishing a task that adds, removes, or renames directories under `src/`, modifies path aliases in `tsconfig.json`, updates scripts in `package.json`, or changes core features/architecture, recheck and update **both** `README.md` and `.agents/AGENTS.md` so they remain in sync.
- **Root `AGENTS.md` & `CLAUDE.md`**: The `<!-- BEGIN:nextjs-agent-rules -->` block in root `AGENTS.md` is maintained automatically by `next dev`. Do not remove that block; place all custom workspace instructions in `.agents/AGENTS.md`. `CLAUDE.md` references both `@AGENTS.md` and `@.agents/AGENTS.md`.

---

## Testing & Validation

- Runtime supports Node `>=24.0.0` (Node 24 LTS on Firebase App Hosting; Node 26 LTS pinned in `.tool-versions` for local `mise` / CI).
- All unit tests live in `__tests__/`. `jest.setup.ts` resets `global.fetch` before each test to reject unmocked network calls, and `jest.config.mjs` enables `clearMocks: true` and `restoreMocks: true`.
- Before completing any task, verify docs are synced and run:
  - Combined check: `npm run check` (runs `format:check`, `typecheck`, `lint`, and `test:coverage`)
  - Or individually:
    - `npm run typegen` (generates `next-env.d.ts` and `.next/types/` on fresh checkouts before `lint` / `typecheck`)
    - `npm run format:check` (and `npm run format` when needed)
    - `npm run lint` (`oxlint` configured in `.oxlintrc.json` with `typeAware: true`, `denyWarnings: true`, `jsx-a11y`, `nextjs`, `react`, `import`, `better-tailwindcss`, `testing-library`, and `jest-dom` rules)
    - `npm run typecheck` (`next typegen && node node_modules/@typescript/native/bin/tsc --noEmit` using TypeScript 7 native CLI alongside `typescript@^6.0.3` for IDE `tsserver`, with `verbatimModuleSyntax`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, and `noUncheckedSideEffectImports`)
    - `npm test` (or `npm run test:coverage` to enforce Jest coverage thresholds)
  - Production build: `npm run build` (note: in restricted Windows sandboxes where Turbopack cannot spawn PostCSS subprocesses, validate compilation with `npx next build --webpack` or run `npm run build` locally)
