import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { Header } from './components/Header';
import { ExternalIcon, PrinterIcon } from './components/Icons';
import { TrackSection } from './components/TrackSection';
import { WorkSection } from './components/WorkSection';
import { CAPABILITIES } from './content/capabilities';
import { LANGUAGES_CONFIG } from './content/languages';
import { getResolvedCvPdfUrl, PROFILE } from './content/profile';
import { UI_COPY } from './data/ui-copy';
import { useActiveSection } from './hooks/useActiveSection';
import { useLocale } from './hooks/useLocale';
import { useTheme } from './hooks/useTheme';
import { resolveAssetUrl } from './lib/assetUrl';

export function App() {
  const { locale, localeSource, setLocale } = useLocale();
  const { preference, resolvedTheme, cyclePreference } = useTheme();
  const activeSection = useActiveSection();
  const [cvOpen, setCvOpen] = useState(false);

  const t = UI_COPY[locale];
  const activePdfUrl = resolveAssetUrl(getResolvedCvPdfUrl(locale));
  const portraitSrc = resolveAssetUrl(PROFILE.portraitUrl);

  const localeFooterLabel =
    localeSource === 'auto-german'
      ? t.footer.localeAutoGerman
      : localeSource === 'default-english'
        ? t.footer.localeDefaultEnglish
        : t.footer.localeManual;

  return (
    <div className="page-shell">
      <Header
        t={t}
        locale={locale}
        activeSection={activeSection}
        onLocaleChange={setLocale}
        themePreference={preference}
        onCycleTheme={cyclePreference}
      />

      <main id="main-content" tabIndex={-1}>
        <section
          id="profile"
          className="hero-section"
          aria-labelledby="hero-heading"
        >
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-route">{PROFILE.hero.routeLine[locale]}</p>
              <h1 id="hero-heading" className="hero-headline">
                {PROFILE.hero.headline[locale]}
              </h1>
              <p className="hero-lead">{PROFILE.hero.lead[locale]}</p>

              <div className="hero-actions">
                {activePdfUrl ? (
                  <a
                    href={activePdfUrl}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="primary-btn"
                  >
                    <span>{t.hero.primaryCtaPdf}</span>
                    <ExternalIcon size={14} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => setCvOpen(true)}
                  >
                    <PrinterIcon size={16} />
                    <span>{t.hero.primaryCtaPreview}</span>
                  </button>
                )}

                <a href="#contact" className="secondary-btn">
                  {t.hero.secondaryCta}
                </a>
                <a
                  href={`https://github.com/${PROFILE.githubUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-ext-link hero-github-link"
                >
                  <span>{t.hero.githubCta}</span>
                  <ExternalIcon size={14} />
                </a>
              </div>
            </div>

            <aside
              className="dossier-card"
              aria-label="Candidate dossier summary"
            >
              <div className="portrait-frame">
                {portraitSrc ? (
                  <img
                    src={portraitSrc}
                    alt={PROFILE.fullName}
                    width={480}
                    height={320}
                    fetchPriority="high"
                    className="portrait-img"
                  />
                ) : (
                  <div className="portrait-placeholder">
                    <span className="portrait-monogram" aria-hidden="true">
                      {PROFILE.monogram}
                    </span>
                    <span className="mono-meta portrait-tag">
                      [{t.hero.portraitPendingLabel}]
                    </span>
                    <p className="portrait-hint">
                      {t.hero.portraitPendingHint}
                    </p>
                  </div>
                )}
              </div>

              <dl className="dossier-ledger">
                <div className="dossier-row">
                  <dt>{t.hero.dossierLabels.target}</dt>
                  <dd>{PROFILE.hero.dossierRows.targetValue[locale]}</dd>
                </div>
                <div className="dossier-row">
                  <dt>{t.hero.dossierLabels.competition}</dt>
                  <dd>{PROFILE.hero.dossierRows.competitionValue[locale]}</dd>
                </div>
                <div className="dossier-row">
                  <dt>{t.hero.dossierLabels.education}</dt>
                  <dd>{PROFILE.hero.dossierRows.educationValue[locale]}</dd>
                </div>
                <div className="dossier-row">
                  <dt>{t.hero.dossierLabels.languages}</dt>
                  <dd>{PROFILE.hero.dossierRows.languagesValue[locale]}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <TrackSection t={t} locale={locale} />

        <section
          id="capabilities"
          className="section section-rule"
          aria-labelledby="capabilities-heading"
        >
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="section-index" aria-hidden="true">
                  {t.capabilities.index}
                </p>
                <h2 id="capabilities-heading" className="section-heading">
                  {t.capabilities.heading}
                </h2>
              </div>
              <p className="section-intro">{t.capabilities.intro}</p>
            </div>

            <div className="capability-tiers">
              <div className="tier-panel tier-panel--primary">
                <div className="tier-head">
                  <h3 className="tier-title">
                    {CAPABILITIES.primaryTitle[locale]}
                  </h3>
                  <p className="mono-meta">
                    {CAPABILITIES.primarySubtitle[locale]}
                  </p>
                </div>

                <div className="capability-list">
                  {CAPABILITIES.primaryGroups.map((group) => (
                    <div key={group.id} className="capability-row">
                      <h4 className="capability-label">
                        {group.label[locale]}
                      </h4>
                      <ul className="tech-list">
                        {group.items.map((item) => (
                          <li key={item} className="tech-chip tech-chip--strong">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="capability-note">{group.note[locale]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="tier-panel tier-panel--secondary">
                <div className="tier-head">
                  <h3 className="tier-title">
                    {CAPABILITIES.secondaryTitle[locale]}
                  </h3>
                  <p className="mono-meta">
                    {CAPABILITIES.secondarySubtitle[locale]}
                  </p>
                </div>

                <div className="capability-list">
                  {CAPABILITIES.secondaryGroups.map((group) => (
                    <div key={group.id} className="capability-row">
                      <h4 className="capability-label">
                        {group.label[locale]}
                      </h4>
                      <ul className="tech-list">
                        {group.items.map((item) => (
                          <li key={item} className="tech-chip">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="capability-note">{group.note[locale]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="honest-callout capabilities-footnote">
              {CAPABILITIES.honestFramingNote[locale]}
            </p>
          </div>
        </section>

        <WorkSection t={t} locale={locale} theme={resolvedTheme} />

        <section
          id="languages"
          className="section section-rule"
          aria-labelledby="languages-heading"
        >
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="section-index" aria-hidden="true">
                  {t.languages.index}
                </p>
                <h2 id="languages-heading" className="section-heading">
                  {t.languages.heading}
                </h2>
              </div>
              <p className="section-intro">{t.languages.intro}</p>
            </div>

            <div className="language-strip">
              {LANGUAGES_CONFIG.entries.map((entry) => (
                <article key={entry.id} className="language-cell">
                  <div className="language-top">
                    <h3 className="language-name">{entry.name[locale]}</h3>
                    <span className="mono-tag">{entry.level[locale]}</span>
                  </div>
                  <p className="language-detail">{entry.detail[locale]}</p>
                </article>
              ))}
            </div>

            <div className="roadmap-block">
              <div className="roadmap-head">
                <h3 className="sub-heading">
                  {LANGUAGES_CONFIG.roadmapTitle[locale]}
                </h3>
                <p className="muted-copy">
                  {LANGUAGES_CONFIG.roadmapNote[locale]}
                </p>
              </div>
              <ol className="cefr-rail">
                {LANGUAGES_CONFIG.stages.map((stage) => {
                  const isCurrent =
                    stage.code === LANGUAGES_CONFIG.currentGermanStage;
                  return (
                    <li
                      key={stage.code}
                      className={
                        isCurrent ? 'cefr-step cefr-step--current' : 'cefr-step'
                      }
                      aria-current={isCurrent ? 'step' : undefined}
                    >
                      <span className="cefr-code">{stage.code}</span>
                      <span className="cefr-caption">
                        {stage.caption[locale]}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <ContactSection
          t={t}
          locale={locale}
          onOpenCv={() => setCvOpen(true)}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-stack">
          <div className="footer-inner">
            <p className="mono-meta">
              {PROFILE.fullName} · {PROFILE.school} ({PROFILE.majorCode}) · 2026
            </p>
            <p className="mono-meta">{localeFooterLabel}</p>
            <a href="#profile" className="footer-top-link">
              {t.footer.backToTop}
            </a>
          </div>
          <p className="footer-privacy">{t.footer.privacyNote}</p>
        </div>
      </footer>

      <CvModal
        open={cvOpen}
        siteLocale={locale}
        onClose={() => setCvOpen(false)}
      />
    </div>
  );
}

export default App;
