## Security Guidelines (detailed)

- Use Content Security Policy (CSP) to restrict sources for scripts and styles.
- Enable HSTS and always serve over HTTPS.
- Use Subresource Integrity (SRI) for third-party scripts/styles.
- Use secret scanning in your Git provider.
- Rotate API keys regularly and use short-lived tokens where possible.
- Validate and sanitize any user input on the server-side (if/when you add a backend).
- Keep third-party libraries up to date and monitor advisories.
