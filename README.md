# Muhamad Nadira Fabyansyah (`@DyraDev`) · Portfolio & FiSi Application Dossier

Personal portfolio and technical dossier for **Muhamad Nadira Fabyansyah** (`dyradevs.cv`), focused on **Network & Systems Administration** (Linux Server, Windows Server, Cisco IOS) and supporting **Backend Development**, built for German *Ausbildungsbetriebe* (*Fachinformatiker für Systemintegration / FiSi*), technical recruiters, and freelance engagements.

## Highlights

- **Trilingual (`EN` / `DE` / `ID`) with Automatic DACH Detection:** Defaults to English, automatically selects German (`de`) for visitors with German browser preferences or DACH timezones (`Europe/Berlin`, `Europe/Vienna`, `Europe/Zurich`), and supports direct shareable links (`?lang=de`, `?lang=en`, `?lang=id`).
- **System / Light / Dark Theme:** Follows `prefers-color-scheme` with zero initial theme flash and verified WCAG AA contrast across both palettes.
- **Privacy & DSGVO Friendly:** Zero cookies, zero analytics trackers, and self-hosted local fonts (`@fontsource/newsreader`, `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`) so no visitor IP addresses are sent to external font CDNs.
- **Modular Content-as-Code (No CMS):** All profile metadata, milestones, certificates, capabilities, languages, and case studies live cleanly inside `src/content/`.
- **Standardized Markdown Blueprints + Lazy Mermaid:** Case studies and FiSi homelab write-ups are authored in `.md` files under `src/content/work/` with GFM tables, CLI code blocks, and lazy-loaded Mermaid diagrams synced dynamically to the active Light/Dark theme.
- **Dynamic Curated GitHub Feed:** Fetches live repository metadata from the GitHub REST API while filtering strictly to curated repositories (`curatedRepos` or GitHub topics `portfolio`, `fisi`, `homelab`).

---

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 8
- **Typography (Self-Hosted):** Newsreader, IBM Plex Sans, IBM Plex Mono (`@fontsource`)
- **Blueprints & Diagrams:** `react-markdown`, `remark-gfm`, `mermaid` (lazy-loaded with `securityLevel: 'strict'`)
- **Linting:** `oxlint`

---

## Getting Started

```bash
npm install
npm run dev      # Start local dev server at http://localhost:5173
npm run lint     # Lint source files with oxlint
npm run build    # Type-check (tsc -b) and output production bundle to dist/
npm run preview  # Preview the production dist/ bundle locally
```

### Deployment (GitHub Pages with Custom Domain `dyradevs.cv`)

The repository includes an automated GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) and `public/CNAME` (`dyradevs.cv`) for zero-maintenance static deployment:

1. Push the repository to GitHub on the `main` branch.
2. Open **Settings > Pages > Build and deployment** in your repository and set **Source** to **GitHub Actions**.
3. At your DNS provider, point apex domain `dyradevs.cv` to GitHub Pages `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), and optionally add a `www` `CNAME` record pointing to `dyradev.github.io`.
4. After DNS resolves, enable **Enforce HTTPS** in **Settings > Pages**.
5. To deploy on a project subpath without a custom domain (for example `https://dyradev.github.io/portfolio/`), remove `public/CNAME` and set `VITE_BASE_PATH: /portfolio/` in `.github/workflows/deploy-pages.yml`. All local assets automatically resolve via `import.meta.env.BASE_URL`.

- **Direct Application Links:** Share `https://dyradevs.cv/?lang=de` in German *Ausbildung* applications to open directly in German regardless of the recipient's browser settings.

---

## Project Structure & Content Management

All editable content is isolated under `src/content/` so updates never require touching UI components:

```text
.github/
  workflows/
    deploy-pages.yml      # Automated GitHub Pages build & deploy on push to main
public/
  CNAME                   # Keeps custom domain (dyradevs.cv) bound on every Pages deploy
  me.webp                 # Optimized WebP portrait photo
  og-image.png            # 1200x630 OpenGraph social preview card
  favicon.svg             # Geometric monogram favicon
  robots.txt              # Crawler rules
  sitemap.xml             # Sitemap for dyradevs.cv
  cv/                     # Drop official EN/DE PDF resumes here
  certificates/           # Drop verified certificate PDFs or scans here
src/
  content/
    profile.ts            # Identity, portraitUrl, cvPdfUrls, socials, curated GitHub config
    track.ts              # Education, competitions, highlights, and certificate attachments
    capabilities.ts       # Primary (Network/Systems) and supporting (Backend) skills
    languages.ts          # Language proficiency and active German CEFR stage
    types.ts              # Shared TypeScript interfaces
    work/
      index.ts            # Automatic Vite glob loader for Markdown blueprints
      01-fisi-homelab.md  # FiSi homelab topology blueprint
      02-capstone-rag.md  # NLP & RAG backend capstone architecture
  data/
    ui-copy.ts            # Static UI chrome labels (navigation, buttons, form errors)
  components/             # Header, TrackSection, WorkSection, CaseStudyModal, CvModal, ContactSection
  hooks/                  # useLocale, useTheme, useActiveSection, useGithubRepos
  lib/                    # assetUrl.ts (BASE_URL-safe asset path resolver)
  styles/                 # tokens.css, global.css, layout.css
```

---

## Maintenance Guide

### 1. Updating Portrait Photo (WebP Recommended)
1. Convert your portrait to WebP (`max-width: 1200px`, quality `85` to `88`) and save it as `public/me.webp`.
2. Verify `portraitUrl: '/me.webp'` in `src/content/profile.ts`.
3. If `portraitUrl` is left empty (`''`), the hero card displays a clean geometric monogram fallback.

### 2. Uploading Official PDF Resumes (PDF-First)
1. Export your A4 resumes and place them inside `public/cv/`:
   - `public/cv/CV-Muhamad-Nadira-Fabyansyah-EN.pdf`
   - `public/cv/Lebenslauf-Muhamad-Nadira-Fabyansyah-DE.pdf`
2. Configure `cvPdfUrls` in `src/content/profile.ts`:
   ```ts
   cvPdfUrls: {
     en: '/cv/CV-Muhamad-Nadira-Fabyansyah-EN.pdf',
     de: '/cv/Lebenslauf-Muhamad-Nadira-Fabyansyah-DE.pdf',
     id: '',
   },
   ```
When a path is set, the primary Hero and Contact buttons serve direct PDF downloads. When empty, the site opens the built-in trilingual A4 Web Dossier preview modal.

### 3. Adding Certificates & Supporting Documents (`src/content/track.ts`)
1. Place scanned PDFs or images (`.pdf`, `.webp`, `.png`, `.jpg`) inside `public/certificates/`.
2. Add an item to the relevant milestone's `attachments` array in `src/content/track.ts`:
   ```ts
   {
     id: 'lks-cert',
     kind: 'certificate',
     label: {
       en: 'LKS ITNSA 1st Place Certificate (PDF)',
       de: 'Urkunde 1. Platz LKS ITNSA (PDF)',
       id: 'Sertifikat Juara 1 LKS ITNSA (PDF)',
     },
     url: '/certificates/lks-itnsa-tangerang.pdf',
     issuer: 'Dinas Pendidikan Kabupaten Tangerang',
     issuedDate: '2026',
   }
   ```
Image attachments automatically enable an inline preview modal; PDFs and external verification links open in a new tab.

### 4. Adding Optional Social Profiles (`src/content/profile.ts`)
Populate `url` and `handle` for LinkedIn or Instagram inside `PROFILE.socials`. Empty entries are omitted automatically so no dead links ever appear.

### 5. Updating German CEFR Progress (`src/content/languages.ts`)
Update `currentGermanStage` (`'A1.1' | 'A2' | 'B1' | 'B2'`), the German `entries` block in `src/content/languages.ts`, and `languagesValue` in `src/content/profile.ts`.

### 6. Curating Live GitHub Repositories (`src/content/profile.ts`)
Repositories are fetched live via the GitHub REST API and filtered automatically so learning scratchpads stay off the main portfolio:
- **Explicit allowlist (`github.curatedRepos`):** Accepts both personal (`DyraDev/...`) and external team repositories (`BeinBout/Capstone-Project-AI`).
- **Topic-based auto-inclusion (`github.autoIncludeTopics`):** Tag any public repository under `@DyraDev` with `portfolio`, `fisi`, or `homelab` on GitHub to surface it automatically without a code edit.

---

## Standardized Markdown Blueprint Specification (`src/content/work/*.md`)

Drop any `.md` file into `src/content/work/` (prefixed with a sort number such as `03-ospf-lab.md`). Vite discovers, parses, and sorts it automatically via `order`.

### Frontmatter Schema

```markdown
---
id: ospf-multi-area-lab
order: 3
category: systems
stack: Cisco IOS, OSPF, VLAN 802.1Q, Linux Server
repoUrl: https://github.com/DyraDev/ospf-lab-docs
repoLabel_en: View Lab Repository
repoLabel_de: Labor-Repository ansehen
repoLabel_id: Lihat Repositori Lab
status_en: Completed · FiSi Lab
status_de: Abgeschlossen · FiSi-Labor
status_id: Selesai · Lab FiSi
badge_en: VERIFIED LAB · NETWORKING
badge_de: GEPRÜFTES LABOR · NETZWERK
badge_id: LAB TERVERIFIKASI · JARINGAN
title_en: Multi-Area OSPF & Redundant Gateway Lab
title_de: Multi-Area-OSPF & Redundantes Gateway-Labor
title_id: Lab OSPF Multi-Area & Gateway Redundan
context_en: FiSi Drilling · Cisco Routing & Verification
context_de: FiSi-Training · Cisco Routing & Prüfung
context_id: Latihan FiSi · Cisco Routing & Verifikasi
summary_en: One-paragraph summary displayed on the Work card.
summary_de: Kurze Zusammenfassung für die Projektkarte.
summary_id: Ringkasan singkat untuk kartu proyek.
---
```

- `category`: `'systems'` (FiSi & Systems tab) or `'backend'` (Backend & AI tab).
- Localized `_de` / `_id` frontmatter keys are optional and fall back cleanly to `_en`.
- `repoUrl`, `repoLabel_*`, and `honestNote_*` are optional.

### Single-Language vs Trilingual Body
- **Single-language:** Write standard Markdown directly beneath the closing `---` fence.
- **Trilingual:** Partition the body with HTML comment markers:
  ```markdown
  <!-- lang:en -->
  ## 01 / Topology
  ...

  <!-- lang:de -->
  ## 01 / Topologie
  ...

  <!-- lang:id -->
  ## 01 / Topologi
  ...
  ```

### Supported Standardized Blocks
All Markdown renders inside `.prose-spec`, bound strictly to Light/Dark design tokens:

1. **Section Headings (`##`):** Monospace numbered headers (`## 01 / Topology`, `## 02 / Addressing Plan`).
2. **Mermaid Diagrams (```` ```mermaid ````):** Lazy-loaded on modal open and automatically styled for Light and Dark modes. Always quote node labels containing parentheses or special characters:
   ````markdown
   ```mermaid
   flowchart TD
     R1["Core Router R1 (OSPF Area 0)"]
     SW1["Access Switch (VLAN 10 / 20)"]
     SRV["Linux DNS/DHCP (10.10.20.10)"]

     R1 --> SW1
     SW1 --> SRV
   ```
   ````
3. **GFM Tables:** Wrapped automatically in a horizontal scroll container on mobile viewports.
4. **CLI & Config Blocks (```` ```text ```` / ```` ```bash ````):** Monospace blocks with horizontal scroll and theme-aware borders.
5. **Scope & Transparency Callouts (`>` blockquote):** Rendered with a subtle surface tint and accent left border.

---

## License

Personal portfolio source of Muhamad Nadira Fabyansyah. Design decisions and accessibility checks are documented in [`DESIGN.md`](./DESIGN.md).
