<div align="center">

# Anup Kumar — Software Engineer Portfolio

**Architectural Black & White engineering dossier showcasing distributed backends, HL7 healthcare integrations, AWS microservices, and full-stack platforms.**

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-anupkr11.github.io-050505?style=for-the-badge&logo=githubpages&logoColor=white)](https://anupkr11.github.io/Anup_Portfolio/)
[![Interactive Resume](https://img.shields.io/badge/Resume_Sheet-%2Fresume-171717?style=for-the-badge&logo=readthedocs&logoColor=white)](https://anupkr11.github.io/Anup_Portfolio/resume)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/anupkr11/Anup_Portfolio/deploy.yml?branch=main&style=for-the-badge&label=Pages_CI&color=10b981)](https://github.com/anupkr11/Anup_Portfolio/actions)

![React 18](https://img.shields.io/badge/React-18.3-111111?style=flat-square&logo=react&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6.0-111111?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-111111?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-111111?style=flat-square&logo=framer&logoColor=white)

</div>

---

## Preview

| Architectural Hero & Impact Dossier | Synced Resume Sheet (`/resume`) |
| :---: | :---: |
| ![Portfolio Hero Preview](docs/hero-preview.png) | ![Resume Sheet Preview](docs/resume-preview.png) |

---

## Design & Engineering Philosophy

- **Monochrome First, Surgical Color Accents:** Built on high-contrast Noir (`#050505`) and Paper (`#F8F8F7`) surfaces with a one-click theme polarity toggle. Color is reserved strictly for high-signal telemetry: emerald live availability indicators, category dots, the GitHub commit heatmap, and a smooth grayscale-to-color portrait reveal on hover.
- **Interactive Systems Workbench (`SYS-01`–`SYS-05`):** Replaces static thumbnail screenshots with an interactive master-detail inspector featuring animated SVG/CSS pipeline blueprints, quantified metrics, and instant switching between *Architecture & Engineering* and *Problem & Tech Stack*.
- **Tactile Motion & Cursor Physics:** Custom `SpotlightCard` radial pointer tracking, Framer Motion `AnimatePresence` content transitions, sliding `layoutId` filter pills, and smooth viewport-triggered reveals.
- **Resilient Live GitHub Telemetry:** Hydrates `@anupkr11` repository counts and 52-week commit heatmaps live via the GitHub & Contributions APIs, backed by a static build-time snapshot (`src/data/githubFallback.json`) so metrics render instantaneously even offline or under API rate limits.
- **Built-In Recruiter Resume Experience (`/resume`):** Mirrors `Anup_Kumar_Resume_Updated.pdf` in an A4-proportioned formatted sheet alongside an embedded PDF preview, print layout support, and one-click PDF download.

---

## Featured Systems

| ID | System | Domain | Highlighted Architecture & Impact |
| :--- | :--- | :--- | :--- |
| `SYS-01` | **zBox & HL7 Analyzer Pipeline** | Healthcare · Production | Zero-touch device onboarding (`zBox`) & Blood Gas Analyzer **HL7 over TCP/IP** microservice deployed on **AWS (EC2, S3, CloudWatch)** with **Docker** and **Nginx**. |
| `SYS-02` | [**EduLearn**](https://edu-tech-alpha-two.vercel.app/) | Distributed EdTech | MERN platform for **500+ learners** using **Apache Kafka**, **Redis** leaderboards, **Socket.IO**, **WebRTC + Yjs** 4-peer rooms, isolated **Docker** code runner, and **Prometheus**. |
| `SYS-03` | [**WildlifeGuard**](https://wildlife-guard-6rmu.vercel.app/) | Civic Tech & ML | Serves **1,000+ monthly users** with Express.js **RBAC** staff review and **Ridge regression** on 5,310 NYC Parks + Open-Meteo records (**3.62 vs 4.00 MAE**, `-9.5%`). |
| `SYS-04` | [**AuraTrip AI**](https://aura-trip-ai.vercel.app/) | Multi-Agent AI | 4-node **LangGraph** state graph powered by **Groq LLaMA 3.3 70B**, AviationStack, Tavily Search, **SSE streaming**, and **Cypress** E2E verification. |
| `SYS-05` | [**ApnaPlatform**](https://github.com/anupkr11/ApnaPlatform) & [**TalentTracker**](https://talent-tracker-theta.vercel.app/login) | Realtime & RBAC | Firebase Realtime DB peer interview rooms (`-50%` join conflicts) and 3-tier RBAC campus placement readiness dashboards. |

---

## Architecture & Project Structure

```text
Anup_Portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD pipeline
├── docs/                          # README visual previews
├── public/
│   ├── Anup_Kumar_Resume_Updated.pdf
│   ├── _redirects                 # Netlify SPA rewrite rules
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── TopNav.jsx             # Sticky header, email copy, theme polarity toggle
│   │   ├── SpotlightCard.jsx      # Cursor-tracking radial glow + spring hover lift
│   │   ├── SystemsInspector.jsx   # Master-detail project workbench (SYS-01..SYS-05)
│   │   ├── SystemBlueprint.jsx    # Animated architecture node diagrams
│   │   ├── SkillMatrix.jsx        # Filterable technical inventory with layoutId pills
│   │   ├── GitHubStrip.jsx        # Live GitHub stats & 52-week emerald heatmap
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── portfolioData.js       # Single source of truth synced with resume
│   │   └── githubFallback.json    # Offline/rate-limit contribution fallback
│   └── pages/
│       ├── HomePage.jsx           # Hero dossier, bento metrics, experience & contact
│       └── ResumePage.jsx         # Formatted CV sheet, print view & PDF embed
├── netlify.toml                   # Netlify build configuration (outDir: build)
├── vercel.json                    # Vercel SPA rewrite rules
└── vite.config.js                 # Dynamic base path + build/ output config
```

---

## Local Development & Deployment

### Run Locally

```bash
git clone https://github.com/anupkr11/Anup_Portfolio.git
cd Anup_Portfolio
npm install
npm run dev
```

### Production Build

```bash
npm run build
```

Builds optimized assets into `build/` (supporting root `/` deployments on **Netlify** / **Vercel** as well as subpath deployments via `VITE_BASE_PATH=/Anup_Portfolio/` on **GitHub Pages**).

### Deployment Targets Included
- **GitHub Pages:** Automatically builds and deploys on every push to `main` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) → **[anupkr11.github.io/Anup_Portfolio](https://anupkr11.github.io/Anup_Portfolio/)**.
- **Netlify / Vercel:** Preconfigured via [`netlify.toml`](netlify.toml), [`public/_redirects`](public/_redirects), and [`vercel.json`](vercel.json).

---

## Connect

| Channel | Link |
| :--- | :--- |
| **Live Portfolio** | [anupkr11.github.io/Anup_Portfolio](https://anupkr11.github.io/Anup_Portfolio/) |
| **LinkedIn** | [linkedin.com/in/anupkr11](https://www.linkedin.com/in/anupkr11) |
| **GitHub** | [github.com/anupkr11](https://github.com/anupkr11) |
| **LeetCode** | [leetcode.com/u/anup94622](https://leetcode.com/u/anup94622/) |
| **HackerRank** | [hackerrank.com/profile/anup94622](https://www.hackerrank.com/profile/anup94622) |
| **Email** | `anup94622@gmail.com` |
