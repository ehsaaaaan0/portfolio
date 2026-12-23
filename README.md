# Ehsan Abid — Engineering Portfolio

Live Site: **[https://ehsaaaaan0.github.io/portfolio/](https://ehsaaaaan0.github.io/portfolio/)**

Single-page interactive portfolio built with **React**, **TypeScript**, and **Vite**, structured directly from my CV and connected to my GitHub and LinkedIn profiles.

## Current Focus

Based in Vienna, Austria, I build backend and mobile systems with **Java**, **Spring Boot**, **Kotlin**, **Android**, **Kafka**, and **PostgreSQL**. Explore my projects and experience on the [live portfolio](https://ehsaaaaan0.github.io/portfolio/).

## Highlights

- **Palette & Contrast System**: Anchored in `#F4442E` (Vermilion), `#BC5F04` (Amber), `#874000` (Bronze), `#2B0504` (Oxblood), and `#010001` (Obsidian Void) with accessible WCAG AA contrast tokens (`--ink-ivory`, `--ink-sand`, `--ink-amber`).
- **Interactive System Architecture Core**: Switchable topology view covering **Distributed Backend**, **Native Android & AR**, and **Static Analysis & AI**.
- **Connected GitHub & LinkedIn Integration**: Live hydration from `api.github.com` for public repositories, language breakdown, and upstream open-source PRs/issues (`OpenUltron`, `solidtime`, `quarkus`), paired with direct LinkedIn connectivity.
- **Native Top-Layer Resume Viewer & Download**: Accessible `<dialog>` modal toggling between a formatted printable CV sheet and the embedded PDF (`public/Ehsan-Abid-CV.pdf`), plus one-click PDF download.
- **Modern Web Animations**: CSS scroll-driven progress bar & card reveals (`animation-timeline`), `document.startViewTransition()` category filtering, native `scroll-target-group` scrollspy, and full `prefers-reduced-motion` compliance.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages

```bash
npm run build
npm run preview
```

Pushes to `main` automatically build with `GITHUB_PAGES=true` and deploy to GitHub Pages via `.github/workflows/deploy.yml`.
