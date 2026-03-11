# Creative Style Barbershop Website

Production website for Creative Style Barbershop (Big Wiss), built as a static HTML/CSS/JS site and deployed with GitHub Pages.

## Live Links
- Repository: https://github.com/elachkarhafez/creative-style-barbershop
- Live site: https://elachkarhafez.github.io/creative-style-barbershop/

## Stack
- Plain static frontend:
  - HTML (multi-page)
  - CSS
  - Vanilla JavaScript
- No framework build step required.

## Project Structure
- `index.html`: Homepage
- `services.html`: Services menu and descriptions
- `gallery.html`: Portfolio/gallery + filters
- `about.html`: About Big Wiss and standards
- `contact.html`: Contact details and map
- `styles.css`: Global design system, layout, animation, responsiveness
- `script.js`: Navigation, reveals, autoplay-on-view, gallery filters, parallax
- `public/assets/creative-style/`: Photos, videos, posters, thumbnails

## Local Run
No package manager is required.

Option 1:
- Open `index.html` directly in a browser.

Option 2 (recommended for full relative-path behavior):
- From project root, run a local static server (example):
  - `python -m http.server 8080`
- Open: `http://localhost:8080`

## Deployment Method
GitHub Pages is configured to deploy from:
- Branch: `main`
- Folder: `/ (root)`

Every push to `main` automatically updates the live site.

## Future Edit Workflow
1. Edit files in this codebase.
2. Verify key pages and assets load locally.
3. Commit changes.
4. Push to `main`.
5. Wait for GitHub Pages build completion.

## Production Notes
- All page/resource references are relative, so repo subpath deployment works.
- HTML asset/link audit completed with no missing local `href/src/poster` references.
- Core live pages and key assets return HTTP 200.

## Credentials / Services
- GitHub account access is required to push.
- GitHub Pages is the only hosting service currently configured.
