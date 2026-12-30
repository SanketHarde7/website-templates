# Website Showcase Hub

A mobile-first, editorial off-white portfolio and demo showcase combining all 14 templates and live client builds in one shareable link.

## Quick Customization (10 Seconds)

Open [`showcase-assets/showcase-data.js`](showcase-assets/showcase-data.js) and edit `window.STUDIO_CONFIG`:

1. **`brandName` & `brandMonogram`**: Set your personal or agency name and 2-letter mark.
2. **`whatsappNumber`**: Enter your WhatsApp number with country code (digits only, e.g. `"919876543210"`). Once set, every **"Start Project"**, **"Request Website"**, and **"Choose Style"** button opens a pre-filled WhatsApp message mentioning the exact demo the client selected.
3. **`SHOWCASE_DEMOS`**: Add new websites anytime by appending an entry to `window.SHOWCASE_DEMOS`.

## Shareable Client Links

- **All Demos**: `https://your-domain.com/`
- **Event & Décor Only (7 styles)**: `https://your-domain.com/?category=events`
- **Clinics · Skin, Dental & Ortho Only (4 styles)**: `https://your-domain.com/?category=clinics`
- **Builders & Real Estate Only (2 flagships)**: `https://your-domain.com/?category=builders`
- **E-Commerce & Live Apps**: `https://your-domain.com/?category=ecommerce`
- **Open a Specific Demo Directly**: `https://your-domain.com/?demo=lumiere-skin`

## Included Projects (14 Total)

- **Event & Celebration Décor**: `AV Creation`, `Noir Atelier Décor`, `Aurora 3D Celebration`, `Enrich Decoration · Minimal`, `Enrich Decoration · Glow`, `Pratibha Event & Decoration`, `Ahilyanagar Decorators`
- **Clinics · Skin Care, Dental & Ortho**: `Kinetra Spine, Sports & Ortho Lab`, `Lumière Dermatology & Skin`, `Aura Dental & Smile Studio`, `Céleste Aesthetic Lounge`
- **Builders & Real Estate**: `Aarohan Urban Spaces`, `Vardhan Urban Spaces`
- **E-Commerce & Live Apps**: `PALASSH Flowers` (linked to live production `https://palassh.com` with interactive gallery showcase)

## Local Preview & Deployment

- **Local Preview**: Run `python -m http.server 4173` inside this directory and open `http://127.0.0.1:4173/`.
- **Static Deployment**: Upload or connect this root folder to Vercel, Netlify, or Cloudflare Pages. A `.vercelignore` file is included to protect `palassh-flowers/.env*`, `node_modules`, and `.next` caches.
