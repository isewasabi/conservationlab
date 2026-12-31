# Conservation Laboratory

**conservationlab.jp** — A personal lab exploring biodiversity conservation through geospatial data, interactive maps, and open spatial standards.

## About

This site documents my ongoing work at the intersection of conservation science and geospatial technology — including historical research on species habitat models, cloud-native geospatial data catalogs, and interactive maps built on open standards.

Built with [Astro](https://astro.build) and deployed on [Cloudflare Pages](https://pages.cloudflare.com).

## Stack

- **Framework**: Astro 7 (static output)
- **Hosting**: Cloudflare Pages
- **Content**: Markdown via Astro Content Collections
- **Maps**: CARTO (embedded), MapLibre GL JS (planned)
- **i18n**: Japanese (default) / English (`/en/`)

## Structure

```
src/
├── content/
│   ├── ja/
│   │   ├── notes/       # Blog posts and paper reviews (Japanese)
│   │   └── projects/    # Map and data projects (Japanese)
│   └── en/
│       ├── notes/       # Blog posts and paper reviews (English)
│       └── projects/    # Map and data projects (English)
├── pages/
│   ├── index.astro      # Home (Japanese)
│   ├── notes/           # Notes listing and detail pages
│   ├── projects/        # Project listing and detail pages
│   └── en/              # English equivalents
├── components/
│   └── Nav.astro        # Navigation with language switcher
└── layouts/
    └── Layout.astro     # Base HTML layout
public/
└── thumbnails/          # Project card thumbnail images
```

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # Build to ./dist
```

## License

Content © Hajime Ise. Code MIT.
