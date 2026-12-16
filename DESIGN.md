# DESIGN.md: Muhamad Nadira Fabyansyah Portfolio

## Design Read
Reading this as: trilingual personal portfolio and application dossier for German Ausbildungsbetriebe (Fachinformatiker fuer Systemintegration / FiSi), HR recruiters, and freelance clients, in a German Technical Editorial style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Dial: ENERGY 2 / RHYTHM 3 / MOTION 2
- **ENERGY 2 (Balanced, composed):** Confident editorial hierarchy with restrained industrial precision. Speaks clearly without neon hype or sterile flatness.
- **RHYTHM 3 (Varied compositions):** Every section changes structure to match its content: asymmetric 2-column editorial hero with specification ledger, sticky-rail timeline for milestones, two-tier technical capability ledger, tabbed work and live GitHub repository index, three-column language readiness strip with CEFR roadmap, and split contact form.
- **MOTION 2 (Purposeful transitions):** Smooth CSS transitions on interactive states, theme switches, tab changes, and subtle section reveals strictly gated under `@media (prefers-reduced-motion: no-preference)`. Zero endless loops or floating animations.

## Identity Motif
- **Specification index markers:** Monospace section numerals (`01` through `06`) paired with crisp `1px` horizontal hairline rules and key-value ledger rows, evoking a German technical datasheet (*Datenblatt*) and *Bewerbungsmappe*.
- **One deliberate accent:** Signal Vermilion (`#B83422` light / `#E8634F` dark) used strictly for the primary CTA, active navigation/tab state, current CEFR stage marker, and section index numeral.

## Palette (WCAG AA Verified via contrast-check.py)
Core palette: Warm architectural paper (light) / obsidian graphite (dark) neutral base + 1 deliberate accent (Signal Vermilion) + semantic status tones for form/API feedback.

### Light Mode (`[data-theme="light"]`)
- `--bg-page`: `#F5F4F0` (warm paper base)
- `--bg-surface`: `#FFFFFF` (elevated specification panel)
- `--bg-subtle`: `#EAE8E1` (ledger row tint)
- `--ink-primary`: `#141517` (16.60:1 on `#F5F4F0`, PASS)
- `--ink-secondary`: `#4A4E57` (7.58:1 on `#F5F4F0`, PASS)
- `--ink-muted`: `#595D66` (6.00:1 on `#F5F4F0`, 5.38:1 on `#EAE8E1`, PASS)
- `--border-strong`: `#767A82` (4.31:1 non-text UI border on `#FFFFFF`, PASS >= 3:1)
- `--border-subtle`: `#D4D1C7` (structural hairline)
- `--accent`: `#B83422` (5.37:1 on `#F5F4F0`, 5.91:1 on `#FFFFFF`, PASS)
- `--accent-hover`: `#99291A`
- `--accent-on`: `#FFFFFF` (5.91:1 on `#B83422`, PASS)
- `--status-ok`: `#1E6B45` (5.88:1 on `#F5F4F0`, PASS)
- `--status-error`: `#A8241C` (6.50:1 on `#F5F4F0`, PASS)

### Dark Mode (`[data-theme="dark"]`)
- `--bg-page`: `#111214` (matte obsidian graphite)
- `--bg-surface`: `#181A1E` (elevated console panel)
- `--bg-subtle`: `#22252B` (ledger row tint)
- `--ink-primary`: `#ECEBE6` (15.70:1 on `#111214`, PASS)
- `--ink-secondary`: `#B4B8C0` (9.42:1 on `#111214`, PASS)
- `--ink-muted`: `#969BA5` (6.72:1 on `#111214`, 5.51:1 on `#22252B`, PASS)
- `--border-strong`: `#6E7480` (3.71:1 non-text UI border on `#181A1E`, PASS >= 3:1)
- `--border-subtle`: `#2C3038` (structural hairline)
- `--accent`: `#E8634F` (5.65:1 on `#111214`, 5.25:1 on `#181A1E`, PASS)
- `--accent-hover`: `#F27B69`
- `--accent-on`: `#111214` (5.65:1 on `#E8634F`, PASS)
- `--status-ok`: `#4EC489` (8.55:1 on `#111214`, PASS)
- `--status-error`: `#F07368` (6.57:1 on `#111214`, PASS)

## Typography (R-06)
- **Display / Headings:** `Newsreader` (serif), self-hosted locally via `@fontsource/newsreader` (no Google Fonts CDN requests, ensuring German DSGVO/GDPR privacy compliance and zero external font latency).
- **Body / UI:** `IBM Plex Sans` (`@fontsource/ibm-plex-sans`) for engineered clarity, crisp legibility at small sizes, and native glyph quality for German umlauts (`ä, ö, ü, ß`).
- **Technical Metadata:** `IBM Plex Mono` (`@fontsource/ibm-plex-mono`) restricted strictly to section indices, dates, CIDR subnets, CEFR tags, and repository metadata (never used for large display headings).

## Decision Log (R-31)
- **Color:** Warm paper + matte graphite + DIN Signal Vermilion reflects German industrial documentation and gives high contrast in both light and dark modes without neon gradients.
- **Layout:** Content-driven asymmetric sections follow a German application dossier sequence (Identity -> Verified Track including TJKT major -> Technical Scope -> Projects, Blueprints & Live GitHub -> Language Roadmap -> Contact) with zero template filler.
- **Typography & Privacy:** Local Fontsource bundles eliminate third-party font CDN tracking (DSGVO-compliant) while pairing editorial refinement with technical readability.
- **Spacing:** Structural whitespace scales fluidly across three responsive states (mobile, tablet, desktop) so each section reads as a distinct chapter.
- **Radius & Elevation:** Sharp architectural radii (`2px` inputs/tags, `4px` cards/buttons, `0px` structural rows) and hairline borders instead of pill shapes or floating shadows; shadow reserved strictly for modal dialogs and the mobile menu drawer.
- **Content-as-Code Architecture (`src/content/`):** All profile settings, interactive milestones/certificates (`track.ts`), icon-free capabilities (`capabilities.ts`), German CEFR stage (`languages.ts`), and Markdown blueprints (`work/*.md`) live cleanly separated from static UI chrome (`src/data/ui-copy.ts`), requiring no CMS.
- **Standardized Markdown & Lazy Mermaid (`CaseStudyModal`):** Native `<dialog>` specification sheets render `.md` files from `src/content/work/` via `react-markdown` + `remark-gfm` and lazy-loaded `mermaid` (`theme: 'base'`, `securityLevel: 'strict'`) dynamically synced to Light/Dark CSS tokens.
- **Curated Dynamic GitHub:** Fetches live repository metadata from the GitHub API filtered by `curatedRepos` and GitHub topic tags (`portfolio`, `fisi`, `homelab`) so learning scratchpads do not dilute HR-facing work.
- **PDF-First CV (`CvModal`):** `cvPdfUrls` in `src/data/portfolio.ts` prioritizes direct PDF download once official EN/DE PDFs are placed in `public/cv/`, while offering an honest trilingual Web Dossier Preview with in-modal `EN/DE/ID` switching and A4 `@page` print layout in the meantime.
- **Wayfinding & Social Preview:** `IntersectionObserver` highlights the active section (`01` through `06`) via underline + weight (`aria-current="true"`), and `public/og-image.png` provides a 1200x630 typographic OpenGraph preview card matching the dossier palette.
- **Icons:** Minimal custom inline geometric SVGs strictly for functional controls with `aria-hidden="true"` and paired labels. No decorative feature icons or emoji.
- **Assets & Placeholders:** Portrait slot uses an honest architectural monogram placeholder labeled clearly until the owner supplies a real photo; social links render only verified accounts (`GitHub`, `Email`, `dyradevs.cv`).
