# Security Guidelines

This file lists immediate steps and recommendations to reduce security risk for this static website project.

Reporting
- If you find a vulnerability, please email: security@yourdomain.com (replace with real address).

Do not commit secrets
- Never commit `.env` files, private keys, certificates, or API secrets. Use environment variables and CI secrets.
- Add any secret files/folders to `.gitignore`.

Dependences & CI
- Regularly run dependency checks (Dependabot, Snyk, GitHub Advanced Security).
- Pin major dependencies where appropriate.

Content & Client-side security
- Avoid inline scripts/styles where possible. Use external JS/CSS and add Subresource Integrity (SRI) for third-party assets.
- Add a Content Security Policy (CSP) header when deploying.

Transport & Hosting
- Use HTTPS only. Enable HSTS if possible.

Build & Deployment
- Do not expose build logs containing secrets. Use GitHub Actions secrets or provider equivalents.

Access
- Protect main branches with branch protection and required reviews.
- Use least-privilege for service accounts and deploy keys.

Further reading
- https://owasp.org/Top10/
- https://developers.google.com/web/fundamentals/security/
