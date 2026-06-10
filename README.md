# The Men's Hub — Website

Premium menswear clothing store website.

## Files

```
mens-hub/
├── index.html   — Main HTML page
├── style.css    — All styles (responsive, mobile-first)
├── script.js    — Interactivity (cart, menu, newsletter, toast)
└── README.md    — This file
```

## How to run

Just open `index.html` in any browser — no build step needed.

Or serve locally with:
```bash
npx serve .
# or
python3 -m http.server 8080
```

## What's included

- Sticky navigation with cart badge and mobile hamburger menu
- Hero section with headline and CTA buttons
- Trust strip (free delivery, returns, quality, support)
- 8-product new arrivals grid with add-to-cart
- Shop by category (3 categories)
- Lookbook banner section
- Newsletter signup with validation
- Responsive footer with social links
- Toast notifications for cart actions
- Fully responsive down to 360px

## Customisation tips

**Products** — Edit the `.product-card` blocks in `index.html`. Replace the `<svg>` illustrations with real `<img>` tags pointing to product photos.

**Colors** — All palette values are in the `:root` block at the top of `style.css`. Change `--color-black`, `--color-stone-*` values to retheme the entire site.

**Fonts** — Change `--font-serif` and `--font-sans` in `:root`. Update the Google Fonts `<link>` in the `<head>` to match.

**Cart logic** — Replace the `cartCount` variable in `script.js` with real cart state from your backend or localStorage.

## External dependencies (CDN — no install needed)

- Google Fonts: Cormorant Garamond + Inter
- Tabler Icons webfont (outline icon set)
