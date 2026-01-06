# Startup — Project Structure

This repository contains a simple static MVP website. The following structure is recommended for future development and secure operations.

Recommended layout

- `src/` — source files for development (pages, components, styles, scripts)
  - `src/pages/` — page templates (Home, Products, About, Contact, Buy)
  - `src/styles/` — SCSS/CSS source files
  - `src/scripts/` — JS source files
  - `src/assets/` — images, fonts, icons
- `public/` — built static site ready for hosting
- `tests/` — tests and QA checks
- `.github/workflows/` — CI/CD and automation
- `docs/` — design and security docs

Quick local preview

Use a simple static server to preview the site locally. From repository root:

```powershell
python -m http.server 5500
# or with Node (if you add a package.json):
npx http-server -c-1 . -p 5500
```

Deployment

- GitHub Pages: push `public/` or root to `gh-pages` branch or use GitHub Actions to publish.
- Vercel / Netlify: connect the repo and point to `public/` or the build output.

Security basics

- Never commit secrets or private keys. Use environment variables and `secrets` in CI.
- Use dependency scanning and keep packages updated.
- Serve the site via HTTPS and enable security headers (CSP, HSTS, X-Frame-Options).

If you want, I can move current root pages into `src/pages/` and add a build step next.
