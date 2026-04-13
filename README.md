# David Angyu Portfolio Website

Security-first static portfolio for DevOps, DevSecOps, and DevSecAI showcasing live GitHub repositories from `David-Ops25`.

## Project Structure

```text
MyWebsite/
├── .github/workflows/security-ci.yml
├── assets/
│   ├── input.css
│   └── styles.css
├── index.html
├── script.js
├── SECURITY.md
├── _headers
├── vercel.json
├── package.json
└── README.md
```

## Features

- Futuristic dark-mode-first UI (neon accents, glassmorphism, subtle motion)
- Sticky navbar, smooth scrolling, responsive layouts
- Live GitHub project fetch with repo ranking for DevOps/DevSecOps relevance
- Case studies generated from real repository metadata
- Terminal-style interactive section and CI/CD security pipeline visualization
- Accessibility-focused markup and SEO metadata
- Security controls aligned with DevSecOps portfolio standards

## Security Highlights

- Strict CSP with restricted script/style/connect/image sources
- No inline JavaScript or inline CSS
- Escaped dynamic rendering + sanitized contact form inputs
- Frontend-only contact form with no persistence
- Static hosting header configs for Netlify and Vercel
- CI workflow with linting + dependency vulnerability scanning

See `SECURITY.md` for full details and limitations.

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Build CSS bundle:

```bash
npm run build:css
```

3. Serve locally:

```bash
npx serve .
```

Then open the local URL from the terminal.

## Deployment Guide

### Netlify

1. Push this project to GitHub.
2. In Netlify, import the repository.
3. Build settings:
   - Build command: `npm run build:css`
   - Publish directory: `.`
4. Ensure `_headers` is present at repository root.
5. Deploy.

### Vercel

1. Push this project to GitHub.
2. Import repository in Vercel.
3. Build command: `npm run build:css`
4. Output directory: `.`
5. Keep `vercel.json` in root to enforce security headers.
6. Deploy.

### GitHub Pages

1. Push repository to GitHub.
2. Enable Pages from `main` branch root.
3. If you want prebuilt CSS in Pages without Actions, commit `assets/styles.css`.

## DevSecOps Checks

Run checks locally:

```bash
npm run lint:html
npm run lint:js
npm run security:audit
```

`npm audit` should be run regularly to catch vulnerable dependencies.
