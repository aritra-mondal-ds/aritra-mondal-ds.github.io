<div align="center">

# Aritra Mondal — Data Science, AI & Data Engineering Portfolio

[![Live Site](https://img.shields.io/badge/Live_Site-aritra--mondal--ds.github.io-6366f1?style=for-the-badge&logo=githubpages&logoColor=white)](https://aritra-mondal-ds.github.io/)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.1.7-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![CI/CD](https://img.shields.io/badge/Deploy-GitHub_Pages-22c55e?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/aritra-mondal-ds/aritra-mondal-ds.github.io/actions)

<p align="center">
  <b>Bilingual static-export portfolio built with Next.js 15 for recruiters and hiring teams across France and Europe.</b><br/>
  English at <code>/</code>, French at <code>/fr/</code>, strict ground-truth data decoupling, and automated CI checks.
</p>

<p align="center">
  <a href="https://aritra-mondal-ds.github.io/"><b>Live Site (EN)</b></a> •
  <a href="https://aritra-mondal-ds.github.io/fr/"><b>Version Française (FR)</b></a> •
  <a href="https://aritra-mondal-ds.github.io/#recruiter-sheet"><b>Recruiter Brief</b></a> •
  <a href="https://aritra-mondal-ds.github.io/cv.pdf"><b>CV EN (PDF)</b></a> •
  <a href="https://aritra-mondal-ds.github.io/cv-fr.pdf"><b>CV FR (PDF)</b></a>
</p>

</div>

---

## Profile Snapshot

- **Candidate**: Aritra Mondal
- **Focus**: Data Science, AI & Data Engineering (with Computer Security background as a differentiator)
- **Location**: Bayonne–Biarritz Area, France (`Secteur Bayonne / Biarritz, France`)
- **Mobility**: France & Europe (On-site, Hybrid, or Remote)
- **Availability**: Immediate (no notice period) / `Immédiate (aucun préavis)`
- **Contracts**: `CDI (Statut Cadre)` in France; open to `CDI / CDD / Freelance` across France & Europe
- **Work Authorization**:
  - **France**: French Titre de séjour RECE — full work authorization in France, no sponsorship required.
  - **Relocation**: Based in France (EU resident / French RECE), open to EU Blue Card / local permit relocation.
- **Languages**: English (C2 / Native), French (B1/B2 Professional Operational — active FLE), Spanish (A2), Hindi & Bengali (Native)

### Verified Experience

1. **Mercor** — `AI & Data Contributor` (`Remote Freelance`, `Sep 2026 – Present`)
   - AI & Data Contributor working with Python and SQL.
2. **Independent PropTech Venture** — `Founder / Developer` (`India`, `Nov 2024 – Feb 2026`)
   - Real estate platform connecting property owners directly with users, bypassing brokers (`Python, PostgreSQL`). Website scheduled for launch in Feb 2027 in India.
3. **Amadeus** — `Data Scientist` (`Contrat d'apprentissage — 14 months`, `Nice, France`, `Aug 2023 – Sep 2024`)
   - Petabytes of data and databases with millions of rows and `300+` columns (PNR, real-time airline booking data) using Apache Spark, PySpark, Scala, AWS EMR, and AWS S3.
   - `35%` resource optimisation resulting in reduced AWS cost.
   - `50%` reduction in manual effort via automation (`Jenkins CI/CD, Git, Bitbucket, Visual Studio`).
   - Predictive modeling and data visualisation (`Python, Pandas, NumPy, Excel`).
4. **Jungleworks** — `Android Developer` (`Internship / Developer`, `Sep 2020 – Apr 2021`)
   - Developed whitelabel Android applications integrating REST APIs (`Android Studio, Java, Kotlin, Postman, REST API, GitHub, Jira`).

### Education, FLE & Certifications

- **Applied MSc in Data Science and Artificial Intelligence / Expert en Sciences des Données** — Data ScienceTech Institute (DSTI), Nice, France (`Oct 2022 – Oct 2024`, Diploma `Jan 2025`, *Summa Cum Laude / First Class*)
- **BSc (Hons) Computer Security** — Northumbria University, Newcastle (`2017 – 2020`) — 30,000-word thesis on SNORT IDS configuration and deployment in a SOHO environment (approx. -20% false positives)
- **Advanced Diploma in Information Technology** — MDIS, Singapore (`Apr 2016 – Jan 2017`)
- **Diploma in Information Technology** — MDIS, Singapore (`Apr 2015 – Jan 2016`)
- **FLE**: Le Club des Langues (`Nov 2026 – Present`) & ASSOFAC (France Travail — full-time Mon-Fri 9-5), Grasse, France (`Mar 2026 – Jul 2026`)
- **Certifications**:
  - Fortinet NSE 1-3 (Certified, May-June 2026)
  - CEH v10 (`#ECC9820153647`, 2019–2022 — Issued Jun 2019 · Expired Jun 2022)
  - Neo4j Certified Professional (`2024`)
  - AWS Solutions Architect - Associate (In Preparation, Target 2027)

---

## Key Features

- **Bilingual Routes (`/` and `/fr/`)**: All content lives in decoupled TypeScript datasets under `data/` and `data/fr/`. Switching languages preserves `#hash` section anchors.
- **All Core Info Above and In-Scroll**: Headline value, work authorization, experience (including Amadeus, Mercor, PropTech, Jungleworks), projects, skills, certifications, education, and CV links are visible without requiring modals or keyboard shortcuts.
- **Recruiter Brief Modal**: 1-minute summary pulled from `data/profile.ts` / `data/fr/profile.ts`, with 1-click ATS/Slack copy text and EN/FR CV access.
- **Amadeus Pipeline Visualizer**: Interactive 5-stage view launched from the Amadeus experience card, covering AWS S3, AWS EMR/Spark, the 35% resource optimisation reducing AWS cost, predictive modeling/visualisation, and the 50% manual effort reduction via Jenkins CI/CD.
- **Interactive CLI Summary**: Client-side JSON viewer querying live datasets (`curl -s /profile | jq .`, `cat amadeus-metrics.json`, `cat stack.json`, `cat education.json`, `contact --fast`, `telemetry --live`).
- **Command Palette (`Cmd+K` / `Ctrl+K`)**: Portal-rendered quick launcher for navigation, tools, project entries, CV variants, theme, and language switch.
- **Anti-Scraping Contact Hygiene**: No raw mobile phone number in `README.md`, JSON-LD, or initial SSR HTML; the contact section uses a click-to-reveal control alongside downloadable EN/FR CV PDFs.

---

## Verified Projects (5)

| Project | Domain | Stack | Summary |
| :--- | :--- | :--- | :--- |
| **French Security & Compliance RAG Assistant (ANSSI / CNIL)** | GenAI & RAG | Docker Compose, FastAPI, PostgreSQL, pgvector, BM25, RRF | Containerized hybrid BM25 + dense RRF RAG service with cross-encoder reranking and refusal filtering. |
| **Alpha Research Platform** | Quant ML & Deep RL | Python, CCXT, yfinance, MT5, XGBoost, LSTM, LightGBM, PPO, MLflow | Decoupled research platform computing 73+ volatility-scaled alpha indicators tracked in MLflow. Links: [repo](https://github.com/aritra-mondal-ds/alpha-research-platform) · [MT5 gateway](https://github.com/aritra-mondal-ds/mt5-execution-gateway). |
| **Autonomous Multi-Agent Recruiter Swarm** | Agentic AI | Python, Ollama, qwen3.5:9b, qwen3-embedding:0.6b, LaTeX | Local 4-agent Python pipeline (qwen3.5:9b + qwen3-embedding:0.6b) for ATS gap extraction and 1-page LaTeX/PDF compilation. Link: [repo](https://github.com/aritra-mondal-ds/swarm-job-apply). |
| **Book Rating Prediction & RecSys Ranking Pipeline (DSTI MSc Coursework)** | Applied ML | Python, LightGBM, CatBoost, Scikit-learn, Optuna | Collaborative + metadata ensemble tuned with Bayesian Optuna search. |
| **SNORT Network IDS & Telemetry Optimization** | Cybersecurity & IDS | SNORT IDS, TCP/IP, UDP, ICMP, Wireshark, Nessus | Northumbria BSc 30,000-word SOHO thesis (approx. -20% false positives). |

---

## Repository Structure

```text
├── app/
│   ├── layout.tsx                        # Root layout, EN metadata & theme provider
│   ├── page.tsx                          # English route (/)
│   ├── globals.css                       # Tailwind styles & design tokens
│   ├── icon.svg                          # Site icon
│   ├── robots.ts                         # Static robots.txt generator
│   ├── sitemap.ts                        # Static sitemap.xml generator
│   └── fr/
│       ├── layout.tsx                    # French route wrapper
│       └── page.tsx                      # French route (/fr/) & FR metadata
├── components/
│   ├── bento-skills.tsx                  # Skill categories, certifications & languages
│   ├── command-palette.tsx               # Portal Cmd+K palette (reads data/ & data/fr/)
│   ├── contact-section.tsx               # Email copy & click-to-reveal phone
│   ├── cv-preview-modal.tsx              # Flagship EN/FR & role-track PDF preview modal
│   ├── experience-timeline.tsx           # Experience (with Amadeus visualizer trigger) & Education tabs
│   ├── footer.tsx                        # Footer with live session telemetry badge
│   ├── hero.tsx                          # Hero, portrait & recruiter snapshot cards
│   ├── icons.tsx                         # GitHub & LinkedIn SVG glyphs
│   ├── interactive-terminal.tsx          # CLI JSON view bound to data/ & data/fr/
│   ├── live-telemetry-badge.tsx          # Ephemeral zero-cookie session viewer
│   ├── navbar.tsx                        # Header, hash-preserving EN/FR switcher & mobile drawer
│   ├── pipeline-visualizer-modal.tsx     # Amadeus Spark/Scala pipeline modal
│   ├── project-card.tsx                  # Expandable project card
│   ├── projects-section.tsx              # 5-project grid with dynamic category filters
│   ├── recruiter-company-banner.tsx      # Optional ?company= greeting banner
│   ├── recruiter-fast-track-modal.tsx    # Recruiter Brief modal & 1-click ATS/Slack copy
│   ├── theme-provider.tsx                # next-themes wrapper
│   └── theme-toggle.tsx                  # Dark / light toggle
├── data/
│   ├── profile.ts, experience.ts, projects.ts, skills.ts, pipeline.ts, en/ui.ts
│   └── fr/                               # French counterparts with strict type parity
├── lib/
│   ├── cv.ts                             # Versioned CV asset helper
│   ├── structured-data.ts                # Schema.org Person JSON-LD (no raw phone)
│   ├── telemetry.ts                      # Zero-cookie sessionStorage helpers
│   └── utils.ts                          # Class merge helper
├── scripts/
│   └── truth-guard.mjs                   # Zero-dependency forbidden-pattern & drift CI guard
├── types/index.ts                        # Shared TypeScript interfaces
├── public/
│   ├── aritra-mondal.jpg                 # Portrait image
│   ├── cv.pdf                            # Flagship EN CV (PDF)
│   ├── cv-fr.pdf                         # Flagship FR CV (PDF)
│   └── tracks/                           # 12 role-specific PDFs (DS/AI, DE, DA, Cyber)
└── .github/workflows/deploy.yml          # truth-guard -> typecheck -> static export -> GitHub Pages
```

---

## Local Development & Verification

### Prerequisites
- Node.js `22.x` LTS (or `20.x`+)
- npm `10.x`+

### Commands

```bash
npm install
npm run dev          # Local dev server (or `npm run dev:turbo`)
npm run audit:truth  # Verify 0 forbidden terms or drift patterns across source, docs & public metadata
npm run typecheck    # TypeScript strict check (tsc --noEmit)
npm run build        # Static export into ./out
```

### Quality & Core Web Vitals Checks

CI (`.github/workflows/deploy.yml`) gates every deployment to GitHub Pages with:
1. `npm run audit:truth` (zero-dependency Node scanner blocking stale metrics, unverified claims, and raw phone leaks)
2. `npm run typecheck` (`tsc --noEmit`)
3. `npm run build` (static export verifying `out/index.html`, `out/fr/index.html`, `out/robots.txt`, and `out/sitemap.xml`)

For local browser QA and Core Web Vitals verification against the static build:
- Serve `./out` locally (e.g. `npx --yes serve out -l 4173` or `python3 -m http.server 4173 --directory out`).
- Audit `/` and `/fr/` in Chrome DevTools / Lighthouse across desktop (`1440×900`) and mobile (`375×812`) targeting LCP < 2.5s, CLS < 0.1, INP < 200ms, `0` console errors, `0` hydration warnings, and `0px` horizontal overflow (`scrollWidth <= innerWidth`).

---

## Contact

- **Email**: [aritramondal100@gmail.com](mailto:aritramondal100@gmail.com)
- **Phone**: Listed inside the downloadable EN / FR CV PDFs or via the click-to-reveal control on the website
- **LinkedIn**: [linkedin.com/in/aritra-mondal-ds](https://www.linkedin.com/in/aritra-mondal-ds)
- **GitHub**: [github.com/aritra-mondal-ds](https://github.com/aritra-mondal-ds)
- **Portfolio**: [aritra-mondal-ds.github.io](https://aritra-mondal-ds.github.io/)

---

## License

MIT License — see [LICENSE](LICENSE).
