# Security Policy

## Supported Versions

This repository powers the live production site at `https://simonepellegatta.com`. Only the latest commit on the `main` branch is actively maintained and deployed.

| Branch / Version | Supported |
| :--- | :--- |
| `main` (latest) | :white_check_mark: |
| Older commits | :x: |

## Security & Privacy Architecture

- **Static-only delivery**: The site is compiled to static assets and served over HTTPS via GitHub Pages with no server-side database or authentication backend.
- **Zero tracking**: No third-party analytics, cookies, or tracking beacons are loaded. Only non-sensitive UI preferences (selected theme and unlocked Easter egg IDs) are stored locally in `localStorage`.
- **Safe client-side sandboxes**: Interactive demos (such as the `typed.online` XSS/SQLi visualizer and SimoneOS shell) execute purely in React state without `eval`, `dangerouslySetInnerHTML`, or live network queries.
- **Dependency hygiene**: Automated dependency updates are configured via GitHub Dependabot.

## Reporting a Vulnerability

If you discover a security vulnerability (for example, a DOM XSS vector, supply-chain issue, subdomain takeover risk, or unintended sensitive data exposure), please report it responsibly:

1. **Do not** open a public GitHub issue with exploit details.
2. Email **pellegattasimone@outlook.com** with the subject `[SECURITY] simonepellegatta.com — <short summary>`, or use GitHub's **Private Vulnerability Reporting** feature under the repository's **Security** tab.
3. Include clear reproduction steps, affected files/URLs, and any suggested remediation.

You can expect an initial acknowledgment within **72 hours** and timely updates as a fix is validated and deployed. Thank you for helping keep the web safe!
