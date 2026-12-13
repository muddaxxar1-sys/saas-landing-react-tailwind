# Meridian

A portfolio landing page for **Meridian**, a fictional product-analytics workspace. Designed and built by **Muddassar Raza** as a front-end sample. It has no accounts, no billing, and no real customers.

**Live demo:** https://muddaxxar1-sys.github.io/saas-landing-react-tailwind/

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)](https://eslint.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222)](https://muddaxxar1-sys.github.io/saas-landing-react-tailwind/)

## Preview

<img src="docs/preview.png" alt="Meridian landing page in light mode, with a serif headline, a sample analytics panel, feature cards, pricing, fictional quotes, and an FAQ" width="1200">

Light-mode capture of the full page. The live demo is the current version, including dark mode, the monthly/yearly pricing toggle, and the mobile menu.

## Features

- Sticky header with a desktop nav and a full-height mobile menu (focus trap, Escape to close, background marked inert)
- Hero with two calls to action and a sample analytics panel (figures are decorative)
- Logo row of generic geometric marks, labeled as layout placeholders
- Feature grid with small inline visuals
- Pricing with a monthly/yearly radio toggle, keyboard arrows, and a selection note that states nothing is billed
- Testimonial cards using fictional names, with no companies and no result claims
- FAQ accordion with one disclosure open at a time
- Dark mode toggle saved in `localStorage` and applied before paint
- Semantic landmarks, skip link, visible focus, and `prefers-reduced-motion` support

## Tech stack

| | |
| --- | --- |
| UI | React 19 |
| Build | Vite 8 |
| Styles | Tailwind CSS 4 |
| Type | Fraunces and Outfit, self-hosted |
| Lint | ESLint 10, flat config |
| Hosting | GitHub Pages via GitHub Actions |

## Run locally

Requires Node.js 20 or newer (22 is what CI uses).

```bash
npm install
npm run dev
```

Open [http://localhost:5173/saas-landing-react-tailwind/](http://localhost:5173/saas-landing-react-tailwind/). The Vite `base` is `/saas-landing-react-tailwind/` so the dev server uses that path too.

```bash
npm run lint
npm run build
npm run preview
```

`npm run preview` serves the production build at [http://localhost:4173/saas-landing-react-tailwind/](http://localhost:4173/saas-landing-react-tailwind/).

## Folder structure

```
.
├── .github/workflows/deploy.yml   # lint, build, deploy to GitHub Pages
├── docs/preview.png               # README screenshot
├── public/
│   ├── favicon.svg
│   └── 404.html
├── src/
│   ├── components/                # one section or control per file
│   ├── hooks/useTheme.js          # class on <html> + localStorage
│   ├── data.js                    # copy, prices, and links
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  # Tailwind theme tokens and motion
├── eslint.config.js
├── index.html                     # theme bootstrap (no flash)
├── vite.config.js                 # base: /saas-landing-react-tailwind/
├── LICENSE
└── README.md
```

## Deploy

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow lints, builds, and deploys the `dist` folder with GitHub’s Pages actions.

The Actions token cannot turn Pages on by itself. Before the first successful deploy:

1. Open **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions**.
3. Open the [Actions tab](https://github.com/muddaxxar1-sys/saas-landing-react-tailwind/actions) and re-run the latest **Deploy to GitHub Pages** workflow.
4. If the `github-pages` environment asks for approval, approve it.

The site is published at https://muddaxxar1-sys.github.io/saas-landing-react-tailwind/.

## About this page

Meridian does not offer accounts, analytics, or billing. Logo shapes are not clients. Quotes are fictional. Prices are illustrative USD figures so the toggle has something to change.

Built by Muddassar Raza, a front-end developer working with React, Tailwind CSS, WordPress, Shopify, and Webflow.

## License

[MIT](LICENSE) © 2026 Muddassar Raza
