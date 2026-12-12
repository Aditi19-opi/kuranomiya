# Kuranomiya (買取 蔵の宮)

Static multi-page website for **買取 蔵の宮（くらのみや）**, a Japanese buyback shop in Hiratsuka, Kanagawa specializing in gold, platinum, silver, luxury watches, jewelry, branded goods, and estate appraisals.

The project is built with **Vite 8**, **Tailwind CSS v4**, **Swiper 12**, and vanilla **HTML/CSS/ES Modules**, featuring a cohesive Wa-Modern design system, responsive multi-page navigation, accessible interactive controls, and motion-reduced-safe animations.

## Pages

- [index.html](index.html) (`/`) — Home page with hero & credentials strip, Kura/Miya philosophy, 5 reasons, customer stories, buyback categories & item tags, achievements preview, market rate highlights, column, interactive FAQ accordion, store access map, and contact CTA
- [about.html](about.html) (`/about.html`) — Owner greeting, philosophy points, shop gallery, and store information/map
- [gold.html](gold.html) (`/gold.html`) — Gold, platinum, and silver buyback guide, 4-step appraisal flow, FAQ accordion, and related achievements
- [price.html](price.html) (`/price.html`) — Daily 1g precious metal reference price guide (K24–K14WG gold table plus platinum and silver guidance)
- [achieve.html](achieve.html) (`/achieve.html`) — Purchase achievements page with interactive category filters, sort order switching, and pagination
- [contact.html](contact.html) (`/contact.html`) — Contact methods, FAQ link, item-selection chips, privacy policy, and validated inquiry form

## Tech Stack

- **Vite** (`^8.0.12`) — Multi-page bundler and dev server (`vite.config.js` configures all 6 HTML entry points)
- **Tailwind CSS v4** (`^4.3.1` + `@tailwindcss/vite`) — Utility styling and CSS `@theme` design tokens in `src/style.css`
- **Swiper** (`^12.2.0`) — Responsive mobile sliders (`.newsSwiper`, `.watchSwiper`, `.storySwiper`, `.categorySwiper`)
- **Google Fonts** — `Noto Sans JP`, `Noto Serif JP`, `EB Garamond`

## Project Structure

```text
.
├── index.html
├── about.html
├── achieve.html
├── contact.html
├── gold.html
├── price.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.js          # Swiper setup, mobile drawer, scroll progress, reveal/count animations, FAQ, filters, form UI
│   ├── style.css        # Tailwind v4 @theme tokens, editorial surfaces, FAQ/scroll animation styles, Swiper bullets
│   └── assets/          # Brand SVGs and raster photography
├── dist/                # Generated production build output (ignored by Git)
├── package.json
└── vite.config.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build all 6 pages for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Interactive & Accessibility Features

- **Unified Sticky Navigation & Mobile Drawer:** Sticky backdrop-blurred header, scroll progress bar (`#scrollProgress`), active route indicators (`aria-current="page"`), clickable `tel:0463716678` links, and accessible slide-over mobile drawer with backdrop & `Escape` support.
- **Scroll Animations & Motion Safety:** `IntersectionObserver`-driven `.fade-up` / `.fade-right` reveals with staggered delays and numeric count-up (`[data-count]`), automatically respecting `prefers-reduced-motion: reduce`.
- **Interactive UI Controls:** Expandable FAQ accordions (`index.html`, `gold.html`), category filtering/sorting/pagination (`achieve.html`), and interactive item-category chips with client-side validation (`contact.html`).

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to any static hosting provider. All 6 HTML pages are bundled via `build.rollupOptions.input` in `vite.config.js`.
