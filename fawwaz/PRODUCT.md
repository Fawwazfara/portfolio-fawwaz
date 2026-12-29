# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Visitors exploring Fawwaz Fadel Rahman's work: recruiters and hiring managers screening Cloud & DevOps candidates, potential clients or collaborators evaluating web/automation builds, and fellow engineers reading technical case studies.

## Product Purpose
Personal engineering portfolio (`fawwaz.sh`) presenting verified Cloud, DevOps, automation, and web development work, credentials, and contact channels in both Indonesian (`ID`) and English (`EN`). Success means any visitor immediately understands what Fawwaz builds, can inspect real proof (screenshots, architecture diagrams, repos, live demos, certificate PDF), and can reach him directly.

## Positioning
Combines hands-on Linux/Cloud/DevOps infrastructure discipline (hardened multi-container VPS under 2 GiB RAM, self-hosted n8n + Caddy 2 TLS automation) with end-to-end web development fluency — backed by live deployments, terminal/Grafana proof captures, and verified AWS certification.

## Operating Context
Static HTML/CSS/JS portfolio hosted via GitHub (`Fawwazfara/portfolio-fawwaz`). Primary entry is `index.html`, linking to standalone deep-dive pages (`vps-lab.html`, `n8n-pipeline.html`), external GitHub repos, LinkedIn technical articles, a live Vercel app, and the AWS CCP certificate PDF. Bilingual (`ID` default / `EN` toggle) stored in `localStorage`.

## Capabilities and Constraints
- Static zero-build HTML/CSS/JS (`index.html`, `styles.css`, `script.js`, `iso-figures.js`, `vps-lab.html`, `n8n-pipeline.html`).
- Bilingual `ID` / `EN` switching must continue working seamlessly.
- Preserve all factual claims, links, validation IDs, metrics, and case study pages.
- Current first-round scope: redesign `index.html` first on branch `redesign/impeccable` (keeping `main` at `abde0f3` for instant rollback). Follow-up alignment of `vps-lab.html` and `n8n-pipeline.html` waits until the user approves the new world.
- Undecided / missing asset: `cv.pdf` download link exists in markup as a TODO placeholder until the user supplies the PDF.

## Brand Commitments
- Name: **Fawwaz Fadel Rahman** (`fawwaz.sh`)
- Role: Cloud & DevOps Engineer · Web Development fluent
- Channels: GitHub (`Fawwazfara`), LinkedIn (`fawwaz-fadel-rahman-430360310`), Instagram (`wwaz.py`)

## Evidence on Hand
- Real portrait: `images/fawwaz.jpg`, `images/fawwaz-400.webp`, `images/fawwaz-800.webp`
- AWS Certified Cloud Practitioner PDF: `AWS Certified Cloud Practitioner certificate (1).pdf` (Validation ID `7ebc4ecc7d044e519d00e1e18565bc2b`, valid Aug 2026 – Aug 2029)
- 4 live/documented projects:
  1. **VPS Multi-App Reverse Proxy, Hardening & Observability** (`vps-lab.html`, 22 `.webp`/`.jpeg` proofs in `images/vps-lab/`, 3 LinkedIn articles)
  2. **Multi-Platform Short-Video Auto-Upload Pipeline (n8n)** (`n8n-pipeline.html`, 6 `.webp`/`.jpeg` proofs in `images/n8n-post-content/`)
  3. **Self-Service Jenkinsfile Generator** (live on Vercel)
  4. **Infak Management System** (Masjid/Madrasah Assajjad web app; repo/demo TODO)
- Experience: AWS re/Start Program (Jun 2026 – Present), Computer & Printer Technician Internship (2025).

## Product Principles
- Show verifiable proof first: real terminal/Grafana/platform captures, architecture diagrams, and repos over vague claims.
- Keep navigation and bilingual switching effortless across desktop and mobile.
- Communicate clearly to both technical engineers and non-technical visitors.
- Maintain fast loading with self-hosted fonts and optimized `.webp` images.

## Accessibility & Inclusion
Keyboard-accessible modals, lightboxes, filters, and drawers; semantic landmarks; `prefers-reduced-motion` support; readable contrast across viewports.

