# SEO Meta & Social Preview

A live editor for a page's search and social metadata. Type your title, description, URL and
image, and watch the Google result, Facebook/LinkedIn card, and X/Twitter card update in real
time — then copy a ready-to-paste block of `<head>` meta tags.

Built with **React 18 + TypeScript + Vite**. Runs entirely in the browser; nothing is uploaded.

## Features

- Live **Google SERP** preview and **social card** preview as you type.
- Character-length guidance for title and description (with over/under hints).
- Generates **Open Graph** and **Twitter/X** tags plus `<title>`, description and canonical.
- Attribute values are HTML-escaped so the output is safe to paste.
- One-click copy, responsive layout, automatic dark mode.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & preview

```bash
npm run build      # type-checks (tsc) then bundles with Vite -> dist/
npm run preview    # serve the production build locally
```

## Deploy

Push to GitHub and **Import** the repo on [Vercel](https://vercel.com/new) (it auto-detects
Vite: build `npm run build`, output `dist`). Or run `npm run build` and host the static `dist/`
folder anywhere (GitHub Pages, Netlify, Cloudflare Pages).

## Project structure

```
src/
├── lib.ts      # pure, framework-free logic (easy to unit-test)
├── App.tsx     # the UI
├── styles.css  # design tokens + light/dark theme
└── main.tsx    # React entry point
```

## License

MIT — see [LICENSE](./LICENSE). Built by Carl · [fallrep.com](https://fallrep.com)

