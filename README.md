<!-- ABOUT THE PROJECT -->

# Cody Maness — Personal Portfolio

This repository contains the source code for my personal portfolio website, built with [Next.js](https://nextjs.org) (App Router), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), and [shadcn/ui](https://ui.shadcn.com/) ([Base UI](https://base-ui.com/) primitives).

Visit the live site at **[codymaness.com](https://codymaness.com)**.

---

## Built With

[![Next.js][Next.js]][Next-url]
[![React][React.js]][React-url]
[![TypeScript][TypeScript]][TypeScript-url]
[![Tailwind CSS][TailwindCSS]][Tailwind-url]
[![shadcn/ui][ShadcnUI]][Shadcn-url]
[![Jest][Jest]][Jest-url]

### Deployed With

[![Firebase][Firebase]][Firebase-url]
[![Google Cloud][Google Cloud]][GCP-url]

[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript]: https://img.shields.io/badge/typescript-20232A?style=for-the-badge&logo=typescript&logoColor=3178C6
[TypeScript-url]: https://www.typescriptlang.org/
[TailwindCSS]: https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8
[Tailwind-url]: https://tailwindcss.com/
[ShadcnUI]: https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white
[Shadcn-url]: https://ui.shadcn.com/
[Jest]: https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white
[Jest-url]: https://jestjs.io/
[Firebase]: https://img.shields.io/badge/firebase-20232A?style=for-the-badge&logo=firebase&logoColor=DD2C00
[Firebase-url]: https://firebase.google.com/
[Google Cloud]: https://img.shields.io/badge/google_cloud-20232A?style=for-the-badge&logo=googlecloud&logoColor=4285F4
[GCP-url]: https://cloud.google.com/

---

## Features & Highlights

- **Hero & SEO Metadata**: Responsive intro card with preloaded profile imagery, JSON-LD `Person` structured data, statically generated OpenGraph, app & Apple touch icons (`next/og`), web app `manifest.webmanifest`, `viewport` theme colors, `sitemap.xml`, `robots.txt`, and HTTP security headers.
- **About Me (Flippable Bento Grid)**: Interactive 3D-flippable bento section switching between a **Professional** view (core mission statement, tech interests, and categorized Technical Skills matrix whose project-linked skills filter `#projects`) and a **Personal** view (background story, personal interests, and external cultural shelf links for Letterboxd, Goodreads, Backloggd, and YouTube Music).
- **Work Experience & Extended Timeline**: Interactive timeline on the home page (`/#experience`) and dedicated extended work history route (`/extended`) powered by accessible, CSS-grid animated accordions with cross-links to related projects.
- **Education & Certifications**: Degree cards surfacing academic honors directly on the card alongside keyboard-accessible coursework modals (category tabs for Core Requirements, Concentration, and Supporting Courses, plus program links) and interactive certification badges that open detail modals with overviews, key skills, metadata, and external links.
- **Filterable & Paginated Projects**: Project showcase with technology filter chips (including per-tool project counts), client-side pagination, keyboard-accessible cards, and detail modals featuring photo showcase galleries, tech stacks, key contributions, and cross-links back to associated work roles.
- **Printable Resume View (`/resume`)**: Dedicated, single-source-of-truth resume route with `@media print` styling, automatic light-ink print overrides, hidden navigation chrome when printing, and one-click `Print / Save PDF` support.
- **Responsive Navigation & Theme Support**: Auto-hiding desktop app bar, mobile bottom navigation bar with safe-area support, and automatic light/dark mode theming via CSS custom properties.

---

## Getting Started

### Prerequisites

- **Node.js** `>=24.0.0` (Node 26 LTS pinned in [.tool-versions](.tool-versions) for local dev/CI; Firebase App Hosting currently builds on Node 24 LTS)
- **npm** (or a compatible package manager)

### Installation & Local Development

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/CodyManess/portfolio-website.git
   cd portfolio-website
   npm install
   ```

2. Start the Next.js development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command                 | Description                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `npm run dev`           | Starts the local Next.js development server.                                               |
| `npm run build`         | Creates an optimized production build (`next build`).                                      |
| `npm start`             | Starts the production server (`next start`).                                               |
| `npm run lint`          | Runs strict Oxlint checks across the project (`oxlint` with `typeAware: true`).            |
| `npm run lint:fix`      | Auto-fixes Oxlint issues across the repository (`oxlint --fix`).                           |
| `npm run typegen`       | Generates Next.js route and `next-env.d.ts` global image/route types.                      |
| `npm run typecheck`     | Generates Next.js types and runs TypeScript 7 native type checking (`@typescript/native`). |
| `npm test`              | Runs the Jest unit test suite in `__tests__/`.                                             |
| `npm run test:coverage` | Runs the Jest unit test suite with coverage reporting and threshold enforcement.           |
| `npm run format`        | Formats files across the repository with Oxfmt (`oxfmt`).                                  |
| `npm run format:check`  | Checks repository formatting without modifying files (`oxfmt --check`).                    |
| `npm run check`         | Runs `format:check`, `typecheck`, `lint`, and `test:coverage`.                             |

---

## Project Architecture

All source code and test files follow standard Next.js App Router conventions with **kebab-case** file and directory naming:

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
    ├── config/              # Centralized site configuration, SEO metadata defaults, and JSON-LD schema data
    ├── data/                # Structured local data (about, cross-links, degrees, certs, experience, links, projects, tools)
    ├── lib/                 # Shared utilities (`cn`, `getSafeExternalUrl`, scroll-spy navigation, and technology icon mappings)
    └── types/               # Core TypeScript interfaces and enums
```

### Import Aliases

- `@/*` maps to `./src/*` (e.g., `import { cn } from '@/lib/utils'`)
- `@public/*` maps to `./public/*` (e.g., `import profilePic from '@public/intro/portfolio-picture.webp'`)

---

## Roadmap

- [x] Add an About Me Section
- [x] Move Const Data into a proper API
- [x] Add Technology Filtering & Pagination to Projects
- [x] Migrate UI to Tailwind CSS v4 & shadcn/ui (Base UI)
- [x] Next.js 16 Static Prerendering & Image Optimizations
- [x] Improve Keyboard & Screen Reader Accessibility
- [x] Active Section Scroll-Spy Navigation
- [ ] Theme Switcher (Light / Dark / System)
- [ ] Command Palette (`Ctrl+K` / `⌘K`)
- [ ] Shareable URL State for Project Filters & Modals
- [ ] Project Previews & Architecture Diagrams
- [ ] Lighthouse CI & Playwright E2E Checks
- [ ] Further Visual & Micro-Interaction Enhancements

---

## Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) & [Base UI](https://base-ui.com/)
- [React Icons](https://react-icons.github.io/react-icons/) & [Lucide](https://lucide.dev/)
- [Img Shields](https://shields.io)
- [Best README Template](https://github.com/othneildrew/Best-README-Template)
