# Contributing to simonepellegatta.com

Thank you for your interest in improving **simonepellegatta.com**! Whether you spotted a broken link, an accessibility gap, a visual glitch, or an idea for an even cooler interactive lab, contributions and feedback are always welcome.

## Ways to Contribute

- **Bug reports**: Visual regressions, mobile responsiveness issues, broken links, or browser quirks.
- **Accessibility & performance**: Keyboard navigation, screen-reader labels, color contrast, or bundle optimizations.
- **Interactive enhancements**: Improvements to the existing engineering labs, terminal commands, or animations.
- **Documentation & typos**: Fixes in copy, README, or metadata.

## Local Setup

1. Fork this repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/pellegattasimone.github.io.git
   cd pellegattasimone.github.io
   ```
2. Install dependencies (Node.js 20+ recommended):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Before submitting a pull request, ensure both checks succeed cleanly:
   ```bash
   npm run typecheck
   npm run build
   ```

## Guidelines

- **Respect personal content**: Keep personal biography details, academic credentials, and external profile links unchanged unless fixing an explicit typo.
- **Privacy first**: Do not introduce third-party tracking scripts, analytics cookies, or external API keys.
- **Accessibility**: Maintain semantic HTML, ARIA labels on interactive widgets, visible focus states, and `prefers-reduced-motion` support.
- **Commits**: Clear, concise commit messages (Conventional Commits such as `fix:`, `feat:`, `docs:`, `a11y:` are appreciated).

## Pull Request Process

1. Create a feature branch from `main` (e.g., `fix/mobile-map-padding`).
2. Keep PRs focused and include screenshots or a short recording for UI changes.
3. Verify CI passes on your PR.

All contributors agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md).
