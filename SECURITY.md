# Security Overview

This portfolio intentionally demonstrates security-first frontend and DevSecOps practices.

## Security Measures Implemented

- **Strict CSP** in both document metadata and hosting header configs:
  - `default-src 'self'`
  - `script-src 'self'`
  - `style-src 'self'`
  - restricted `img-src` and `connect-src` to required providers only
- **No inline JavaScript** and **no inline CSS**
- **XSS controls** through output escaping and input sanitization helpers in `script.js`
- **No secrets** or tokens in frontend code
- **Secure HTTP headers** provided for static hosting:
  - `Content-Security-Policy`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Strict-Transport-Security`
- **Supply chain checks** via GitHub Actions:
  - HTML linting
  - JavaScript syntax check
  - `npm audit --audit-level=high`

## Privacy and Data Handling

- Contact form is frontend-only.
- Submissions are validated and sanitized in the browser.
- No personal data is persisted, sent to a backend, or stored in cookies/local storage (except theme preference).

## Known Limitations

- GitHub activity cards are loaded from third-party image endpoints; availability depends on those services.
- Runtime GitHub API calls can be rate-limited for anonymous requests.
- This project has no backend, so advanced server-side protections (CSRF tokens, server-side validation logs, WAF controls) are out of scope.

## Recommended Best Practices

- Host only over HTTPS and enforce redirect from HTTP.
- Keep dependencies updated and run:
  - `npm audit`
  - `npm outdated`
- Rebuild CSS after style changes with `npm run build:css`.
- Extend CI with SAST tools (e.g., CodeQL) when integrating into a larger production repo.
