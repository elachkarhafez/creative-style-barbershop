# Maintenance Workflow (Creative Style)

This document defines the exact workflow for ongoing client revisions.

## Standard Update Process
1. Receive requested changes (text, media, sections, styling, animation, layout, etc.).
2. Edit the relevant source files in this project.
3. Run quick QA checks:
   - no broken links/paths
   - no missing media references
   - key pages load
   - responsive sanity check
4. Commit with a clear message.
5. Push to `main`.
6. Confirm GitHub Pages build is successful.
7. Verify live URL reflects changes.

## Where To Edit Common Items
- Homepage copy/sections: `index.html`
- Services content/cards: `services.html`
- About content: `about.html`
- Gallery items/layout: `gallery.html`
- Contact info/map/hours: `contact.html`
- Shared visual styling/colors/spacing/animations: `styles.css`
- Interactions (menu, reveals, parallax, filters, video observer): `script.js`
- Images/videos/posters/thumbs: `public/assets/creative-style/...`

## Fast Client Revision Map
- Business name/location/phone (top strips + hero/contact blocks):
  - `index.html`, `services.html`, `about.html`, `gallery.html`, `contact.html`
- Hero messaging and CTA:
  - `index.html`
- Service names/descriptions:
  - `services.html`
- Gallery media ordering/captions:
  - `gallery.html`
- Branding phrases and mural text:
  - page HTML + `styles.css`
- Pole/stripe animation tuning:
  - `styles.css` (`body::before/::after`, `.pole-motion::before`, `.ambient-pole`, `.stripe-divider`)

## Deployment Target
- GitHub Pages
- Repo: `elachkarhafez/creative-style-barbershop`
- Live URL: `https://elachkarhafez.github.io/creative-style-barbershop/`
- Auto-updates: push to `main`

## Quality Guardrails
- Preserve visual parity with approved local look.
- Do not break relative paths.
- Keep assets organized under `public/assets/creative-style/`.
- Avoid introducing framework/build complexity unless explicitly requested.
