# Ehsan Abid — Engineering Portfolio

Single-page interactive portfolio built with **React**, **TypeScript**, and **Vite**, structured directly from my CV and connected to my GitHub and LinkedIn profiles.

## Features

- **5-Color Design System**: Anchored in `#F4442E` (Vermilion), `#BC5F04` (Amber), `#874000` (Bronze), `#2B0504` (Oxblood), and `#010001` (Obsidian Void) with accessible WCAG AA contrast tokens (`--ink-ivory`, `--ink-sand`, `--ink-amber`).
- **Interactive System Architecture Core**: Switchable topology view covering **Distributed Backend**, **Native Android & AR**, and **Static Analysis & AI**.
- **Connected GitHub Sync**: Live hydration from `api.github.com` for public repositories, language breakdown, and upstream open-source pull requests/issues (`OpenUltron`, `solidtime`, `quarkus`), with verified snapshot fallback.
- **Native Top-Layer Resume Viewer & Download**: Accessible `<dialog>` modal toggling between an interactive printable CV sheet and the embedded PDF (`public/Ehsan-Abid-CV.pdf`), plus one-click PDF download.
- **Modern Web Animations**: CSS scroll-driven progress bar & card reveals (`animation-timeline`), `document.startViewTransition()` category filtering, native `scroll-target-group` scrollspy, and full `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
