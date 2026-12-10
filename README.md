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

- **Interactive Hero & Editorial Focus Lens** — Live Milan (`CET/CEST`) & Espoo (`EET/EEST`) dual telemetry clock, pointer-reactive hexagonal constellation canvas, and a 5-lens editorial dossier framing an unobstructed studio portrait (*Overview*, *HPC*, *Quantum*, *Security*, *Beyond*).
- **9 Runnable Project Labs (with `#lab=` Deep-Links)** — Share direct links like `simonepellegatta.com/#lab=shor` or `#lab=talonis` that open straight into each live playground:
  1. **Talonis** *(Co-Founder · Early Stage)*: Non-destructive OT security guardrail & EU NIS2 / CRA / IEC 62443 validator.
  2. **PackrOn** *(Co-Creator · Live App)*: Road-trip route & fuel/toll cost preview linked to the live Next.js + Gemini + Supabase app.
  3. **Movhex**: Dynamic hexagonal grid Dijkstra pathfinder with editable terrain weights & directed air routes.
  4. **Shor's Algorithm**: Modular exponentiation, Quantum Fourier Transform (QFT) interference spectrum & live semiprime factorization.
  5. **Mesos**: Distributed MVC simulator with toggleable `TCP Socket :1235` / `Java RMI`, client drops, and crash-snapshot recovery.
  6. **ASL Sign Recognition**: 32-bit LabVIEW ↔ 64-bit PyTorch pipeline visualizer with real Web Speech synthesis.
  7. **typed.online**: Live XSS & SQLi sanitization shield tester with CSRF/one-time token checks.
  8. **NaoPoint**: Offline LAN 4-module museum robot orchestrator linked to the 5-repo [NaoPoint GitHub Organization](https://github.com/NaoPoint).
  9. **Nomenclatures**: Italian Traditional / IUPAC / Stock inorganic chemistry naming solver.
- **European Mobility & Passport Map** — Stylized vector map of Europe with chronological animated flight/rail arcs and clickable passport stamps across Italy, Luxembourg, the Netherlands, Greece, Spain, and Finland.
- **Built-In SimoneOS Terminal (`Ctrl+K` / `Cmd+K`)** — Keyboard-navigable shell supporting `neofetch`, `projects`, `open <lab>`, `factor <n>`, `traceroute aalto`, `bench` (latency reaction test), `matrix`, `theme light|dark`, `ctf`, `flag`, and hidden commands.
- **Cross-Linked Skill Matrix** — Click any technology to immediately inspect linked projects and launch their labs.
- **Beyond Code Studio** — Spoken languages intro switcher (`IT / EN / ES / DE / FR` with CEFR scale), a zero-asset **Web Audio API mini piano** (mouse + computer keyboard `A–K` / `W–U` with *Warm / Bell / Retro* voices), salsa clave beat tapper, and AVIS/ADMO volunteering spotlight.
- **6 Hidden Easter Eggs (+ Secret Bonus Mission)** — Fully solvable on both desktop and mobile: trophy tracker with non-spoiler hints, Konami Code secret **Quantum Overdrive** theme (keyboard, touch swipes, or tactile SP-80 Pocket Pad), HTML-source / shell CTF challenge, celebratory confetti, and a hidden Movhex optimization Bonus Mission revealed after finding all 6/6.
- **Original CV PDF Viewer & Download** — Embedded original compiled LaTeX CV ([`Simone_Pellegatta_CV.pdf`](./public/Simone_Pellegatta_CV.pdf)) with direct download and new-tab fallback.

---

## 🔍 SEO, Accessibility & Web Standards

- Semantic HTML5 landmarks, skip-to-content navigation, keyboard focus management, and `prefers-reduced-motion` compliance.
- Complete `<meta>`, Open Graph (`og:*`), Twitter/X Card, and canonical tags in [`index.html`](./index.html).
- Rich JSON-LD `@graph` structured data (`WebSite`, `ProfilePage`, `Person`, `SoftwareSourceCode`).
- Machine-readable discovery artifacts:
  - [`public/sitemap.xml`](./public/sitemap.xml)
  - [`public/robots.txt`](./public/robots.txt)
  - [`public/llms.txt`](./public/llms.txt)
  - Complete platform icon & social image suite: `favicon.ico` (16/32/48), `favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), `android-chrome-192x192.png`, `android-chrome-512x512.png`, `safari-pinned-tab.svg`, `mstile-150x150.png`, `browserconfig.xml`, `og-image.png` (1200×630), `og-image-square.png` (800×800), and `twitter-card.png` (1200×600).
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
│   │   ├── labs/ProjectLabs.tsx # 9 live runnable project sandboxes
│   │   ├── BeyondCodeSection.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── CvAndEggsModals.tsx
│   │   ├── EuropeJourneyMap.tsx
│   │   ├── Hero.tsx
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
