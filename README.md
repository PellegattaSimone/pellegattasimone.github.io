<div align="center">

# simonepellegatta.com

**Interactive personal website & engineering portfolio of Simone Pellegatta**  
Cloud & Network Infrastructures · High-Performance Computing · Quantum Computing

[![Live Website](https://img.shields.io/badge/Live-simonepellegatta.com-1D4ED8?style=for-the-badge&logo=googlechrome&logoColor=white)](https://simonepellegatta.com)
[![Deploy to GitHub Pages](https://github.com/PellegattaSimone/pellegattasimone.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/PellegattaSimone/pellegattasimone.github.io/actions/workflows/deploy.yml)
[![CI](https://github.com/PellegattaSimone/pellegattasimone.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/PellegattaSimone/pellegattasimone.github.io/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-0891B2?style=for-the-badge)](./LICENSE)

</div>

---

## ✨ Highlights & Interactive Features

Rather than a static online résumé, **simonepellegatta.com** turns real engineering work and personal interests into hands-on browser experiences:

- **Interactive Hero & Multiverse Portrait** — Live Milan (`CET/CEST`) & Espoo (`EET/EEST`) dual telemetry clock, pointer-reactive hexagonal constellation canvas, 3D tilt portrait with 5 clickable engineering/hobby persona overlays.
- **7 Runnable Project Labs** — Launch interactive playgrounds directly inside project deep-dive modals:
  1. **Movhex**: Dynamic hexagonal grid Dijkstra pathfinder with editable terrain weights & directed air routes.
  2. **Shor's Algorithm**: Modular exponentiation, Quantum Fourier Transform (QFT) interference spectrum & live semiprime factorization.
  3. **Mesos**: Distributed MVC simulator with toggleable `TCP Socket :1235` / `Java RMI`, client drops, and crash-snapshot recovery.
  4. **ASL Sign Recognition**: 32-bit LabVIEW ↔ 64-bit PyTorch pipeline visualizer with real Web Speech synthesis.
  5. **typed.online**: Live XSS & SQLi sanitization shield tester with CSRF/one-time token checks.
  6. **NaoPoint**: Offline LAN 4-module museum robot orchestrator (`Controller`, `TvScreen`, `FlaskRequest`, `Hologram`).
  7. **Nomenclatures**: Italian Traditional / IUPAC / Stock inorganic chemistry naming solver.
- **European Mobility & Passport Map** — Stylized vector map of Europe with chronological animated flight/rail arcs and clickable passport stamps across Italy, Luxembourg, the Netherlands, Greece, Spain, and Finland.
- **Built-In SimoneOS Terminal (`Ctrl+K` / `Cmd+K`)** — Full keyboard-navigable shell supporting `neofetch`, `projects`, `open <lab>`, `factor <n>`, `theme light|dark|quantum`, `ctf`, `flag`, and `sudo hire simone`.
- **Cross-Linked Skill Matrix** — Click any technology to immediately inspect linked projects and launch their labs.
- **Beyond Code Studio** — 5-language interactive intro switcher (`IT / EN / ES / DE / FR`), a zero-asset **Web Audio API mini piano**, salsa clave beat tapper, and AVIS/ADMO volunteering spotlight.
- **Offline Local Portfolio Guide** — Instant client-side Q&A assistant requiring zero API keys and zero external tracking.
- **6 Hidden Easter Eggs** — Trophy tracker with non-spoiler hints, Konami Code secret **Quantum Overdrive** theme, DevTools/HTML-source CTF challenge, and celebratory confetti.
- **Print-Ready CV Modal** — Dedicated `@media print` stylesheet for one-click PDF export.

---

## 🔍 SEO, Accessibility & Web Standards

- Semantic HTML5 landmarks, skip-to-content navigation, keyboard focus management, and `prefers-reduced-motion` compliance.
- Complete `<meta>`, Open Graph (`og:*`), Twitter/X Card, and canonical tags in [`index.html`](./index.html).
- Rich JSON-LD `@graph` structured data (`WebSite`, `ProfilePage`, `Person`, `SoftwareSourceCode`).
- Machine-readable discovery artifacts:
  - [`public/sitemap.xml`](./public/sitemap.xml)
  - [`public/robots.txt`](./public/robots.txt)
  - [`public/llms.txt`](./public/llms.txt)
  - [`public/manifest.webmanifest`](./public/manifest.webmanifest)
  - [`public/404.html`](./public/404.html) (custom interactive packet-lost 404 page)
  - [`public/CNAME`](./public/CNAME) (`simonepellegatta.com`)

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | React 19 + TypeScript 7 |
| Bundler | Vite 8 |
| Styling | Tailwind CSS v4 + CSS Custom Properties (`light`, `dark`, `quantum`) |
| Motion | Framer Motion 15 (respecting `reducedMotion="user"`) |
| Icons | Lucide React + inline SVG brand marks |
| Audio / Graphics | Native Web Audio API, HTML5 Canvas, inline SVG |
| Deployment | GitHub Pages via GitHub Actions (`simonepellegatta.com`) |

---

## 📁 Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/          # Bug report & feature request forms
│   ├── workflows/
│   │   ├── ci.yml               # Typecheck, production build & SEO artifact checks
│   │   └── deploy.yml           # Automated GitHub Pages deployment
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml
├── public/
│   ├── 404.html                 # Custom packet-lost 404 page
│   ├── CNAME                    # Custom domain binding (simonepellegatta.com)
│   ├── favicon.svg              # Architectural hexagonal SP emblem
│   ├── llms.txt                 # Structured summary for AI assistants/crawlers
│   ├── manifest.webmanifest     # Web app manifest
│   ├── og-image.png / .svg      # Social preview card (1200×630)
│   ├── robots.txt               # Crawler rules & sitemap pointer
│   ├── simone.jpg               # Portrait photo
│   └── sitemap.xml              # Canonical XML sitemap
├── src/
│   ├── components/
│   │   ├── labs/ProjectLabs.tsx # 7 live runnable project sandboxes
│   │   ├── BeyondCodeSection.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── CvAndEggsModals.tsx
│   │   ├── EuropeJourneyMap.tsx
│   │   ├── Hero.tsx
│   │   ├── LocalGuideWidget.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── TerminalModal.tsx
│   │   └── TimelineAndAwards.tsx
│   ├── context/SiteContext.tsx  # Theme, Easter eggs, toasts, hotkeys, modals
│   ├── data/profile.ts          # Typed portfolio content source of truth
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

---

## 🚀 Local Development

**Prerequisites:** Node.js `>= 20` and `npm`.

```bash
# 1. Clone the repository
git clone https://github.com/PellegattaSimone/pellegattasimone.github.io.git
cd pellegattasimone.github.io

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev

# 4. Typecheck & build for production
npm run typecheck
npm run build
npm run preview
```

---

## 🌐 Deployment (GitHub Pages + Custom Domain)

This repository deploys automatically via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) on every push to `main`:

1. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Set **Custom domain** to `simonepellegatta.com` (backed by [`public/CNAME`](./public/CNAME)) and enable **Enforce HTTPS**.
3. Configure DNS apex `A` records (`185.199.108.153` – `185.199.111.153`) and/or `CNAME` (`www` → `pellegattasimone.github.io`).

---

## 🤝 Contributing & Security

- Found a typo, accessibility issue, or bug? Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) or open an issue.
- Security concern? Please follow [`SECURITY.md`](./SECURITY.md).
- Community expectations are documented in [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md).

---

## 📄 License

Released under the [MIT License](./LICENSE) © 2026 Simone Pellegatta.
