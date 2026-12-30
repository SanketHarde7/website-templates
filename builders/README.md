# Aarohan Urban Spaces — Client-Ready Real Estate & Builders Frontend

An architectural, editorial-grade frontend template reverse-engineered and elevated from luxury real-estate design patterns (`thepuneet.com`), engineered with zero build dependencies so you can preview locally or deploy directly to any static host.

## Quick Customization for Your Client

Open [`js/data.js`](js/data.js) and edit the top `window.BUILDER_DATA` object:

1. **Brand Identity (`brand`)**: Change `name`, `subName`, `phoneDisplay`, `whatsappNumber`, `email`, `address`, and `reraNote`.
2. **Metrics Bar (`metrics`)**: Update years of legacy, sq. ft. delivered, families housed, and societies redeveloped.
3. **Portfolio (`projects`)**: Swap project names, locations, MahaRERA IDs, carpet ranges, amenities, connectivity drive times, and image paths in `images/`.
4. **Colors & Typography (`css/styles.css`)**: All palette tokens (`--bg-ivory`, `--bg-stone`, `--terracotta`, `--brass`, `--bg-basalt`) and font variables (`--font-serif`, `--font-sans`, `--font-mono`) live inside `:root`.

## File Structure

- `index.html` — Semantic editorial layout, interactive residence configurator, case-study drawer, and concierge dock
- `css/styles.css` — Design system tokens, architectural framing motifs, responsive grids, and reveal transitions
- `js/data.js` — Single-source client content & project portfolio configuration
- `js/app.js` — Interactive filtering, residence EMI/carpet calculator, architectural SVG floor-plan viewer, modals, and form validation
- `images/` — Bespoke architectural photography assets

## Deployment / Preview

Works directly by opening `index.html` in any browser or serving with any static host (Vercel, Netlify, Cloudflare Pages, or `python -m http.server`).
