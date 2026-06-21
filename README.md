# Kuranomiya

Static website for Kaitori Kuranomiya, a Japanese purchasing shop site focused on gold, precious metals, watches, brand goods, purchase results, price guidance, and contact information.

The project is built with Vite, Tailwind CSS, and Swiper. Most page content lives in plain HTML files, with shared styling in `src/style.css` and shared interactive behavior in `src/main.js`.

## Pages

- `index.html` - home page with hero, shop introduction, purchase categories, achievements, gold price section, process, FAQ, and contact area
- `about.html` - shop/about page
- `gold.html` - gold and precious metals page
- `price.html` - purchase price guide page
- `achieve.html` - purchase achievements page
- `contact.html` - contact page

## Tech Stack

- Vite
- Tailwind CSS 4
- Swiper
- Google Fonts: Noto Sans JP, Noto Serif JP, EB Garamond

## Project Structure

```text
.
|-- index.html
|-- about.html
|-- achieve.html
|-- contact.html
|-- gold.html
|-- price.html
|-- public/
|   |-- favicon.svg
|   `-- icons.svg
|-- src/
|   |-- main.js
|   |-- style.css
|   `-- assets/
|-- dist/
|-- package.json
`-- vite.config.js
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

Build the production files:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Development Notes

- All pages load the shared module at `/src/main.js`.
- Shared visual tokens, fonts, and Tailwind theme colors are defined in `src/style.css`.
- Image and SVG assets are stored in `src/assets/`.
- Static public files such as the favicon are stored in `public/`.
- The `dist/` directory contains generated build output and should be regenerated with `npm run build` after source changes.

## Interactive Features

`src/main.js` initializes Swiper sliders for news, watch, story, and category sections. It also controls the mobile menu open/close behavior.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to any static hosting provider.
