import { useRef, useState, type KeyboardEvent } from 'react';
import { PROFILE } from '../content/profile';
import type { Locale, WorkEntry } from '../content/types';
import { WORK_ENTRIES } from '../content/work';
import type { UiCopy } from '../data/ui-copy';
import { useGithubRepos } from '../hooks/useGithubRepos';
import type { ResolvedTheme } from '../hooks/useTheme';
import { CaseStudyModal } from './CaseStudyModal';
import { ExternalIcon, RefreshIcon } from './Icons';

type WorkTab = 'all' | 'systems' | 'backend' | 'github';

interface WorkSectionProps {
  t: UiCopy;
  locale: Locale;
  theme: ResolvedTheme;
}

const TAB_ORDER: WorkTab[] = ['all', 'systems', 'backend', 'github'];

function formatDate(iso: string, locale: Locale): string {
  try {
    const langTag = locale === 'de' ? 'de-DE' : locale === 'id' ? 'id-ID' : 'en-GB';
    return new Intl.DateTimeFormat(langTag, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function WorkSection({ t, locale, theme }: WorkSectionProps) {
  const [activeTab, setActiveTab] = useState<WorkTab>('all');
  const [selectedSpecId, setSelectedSpecId] = useState<string | null>(null);
  const tabRefs = useRef<Record<WorkTab, HTMLButtonElement | null>>({
    all: null,
    systems: null,
    backend: null,
    github: null,
  });

  const { repos, status, errorMessage, retry, useSnapshotFallback } =
    useGithubRepos();

  const selectedSpecEntry: WorkEntry | null =
    selectedSpecId
      ? WORK_ENTRIES.find((item) => item.id === selectedSpecId) ?? null
      : null;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    current: WorkTab
  ) => {
    const idx = TAB_ORDER.indexOf(current);
    let nextIdx: number | null = null;

    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % TAB_ORDER.length;
    if (event.key === 'ArrowLeft')
      nextIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = TAB_ORDER.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = TAB_ORDER[nextIdx];
      setActiveTab(target);
      tabRefs.current[target]?.focus();
    }
  };

  const visibleFeatured =
    activeTab === 'github'
      ? []
      : activeTab === 'all'
        ? WORK_ENTRIES
        : WORK_ENTRIES.filter((item) => item.category === activeTab);

  const showGithubBlock =
    activeTab === 'all' || activeTab === 'github' || activeTab === 'backend';

  const visibleRepos = repos.filter((repo) => {
    if (activeTab === 'backend') {
      const lang = (repo.language || '').toLowerCase();
      return (
        lang === 'python' ||
        lang === 'typescript' ||
        lang === 'javascript' ||
        repo.name.toLowerCase().includes('api') ||
        repo.name.toLowerCase().includes('ai')
      );
    }
    return true;
  });

  const hasNoVisibleItems =
    visibleFeatured.length === 0 &&
    (!showGithubBlock ||
      (status !== 'loading' && status !== 'error' && visibleRepos.length === 0));

  return (
    <section
      id="work"
      className="section section-rule"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-index" aria-hidden="true">
              {t.work.index}
            </p>
            <h2 id="work-heading" className="section-heading">
              {t.work.heading}
            </h2>
          </div>
          <p className="section-intro">{t.work.intro}</p>
        </div>

        <div className="work-toolbar">
          <div className="tablist" role="tablist" aria-label={t.work.heading}>
            {TAB_ORDER.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[tab] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`work-tab-${tab}`}
                  aria-selected={selected}
                  aria-controls="work-tabpanel"
                  tabIndex={selected ? 0 : -1}
                  className={selected ? 'tab-btn tab-btn--active' : 'tab-btn'}
                  onClick={() => setActiveTab(tab)}
                  onKeyDown={(e) => handleTabKeyDown(e, tab)}
                >
                  {t.work.tabs[tab]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="work-tabpanel"
          role="tabpanel"
          aria-labelledby={`work-tab-${activeTab}`}
          className="work-panel"
        >
          {visibleFeatured.length > 0 && (
            <div className="work-group">
              <h3 className="sub-heading">{t.work.featuredHeading}</h3>
              <div className="featured-stack">
                {visibleFeatured.map((entry, idx) => (
                  <article
                    key={entry.id}
                    className={
                      idx === 0
                        ? 'featured-entry featured-entry--lead'
                        : 'featured-entry'
                    }
                  >
                    <div className="featured-meta">
                      <span className="status-tag">{entry.status[locale]}</span>
                      <span className="mono-meta">{entry.context[locale]}</span>
                    </div>
                    <div className="featured-body">
                      <h4 className="featured-title">{entry.title[locale]}</h4>
                      <p className="featured-summary">{entry.summary[locale]}</p>
                      {entry.honestNote && (
                        <p className="honest-callout">
                          {entry.honestNote[locale]}
                        </p>
                      )}
                      <ul className="tech-list" aria-label="Technologies">
                        {entry.stack.map((tech) => (
                          <li key={tech} className="tech-chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <div className="featured-actions">
                        <button
                          type="button"
                          className="secondary-btn"
                          onClick={() => setSelectedSpecId(entry.id)}
                        >
                          {t.work.specButtonLabel}
                        </button>

                        {entry.repoUrl && (
                          <a
                            href={entry.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-ext-link"
                          >
                            <span>
                              {entry.repoLabel?.[locale] || t.work.openRepoLabel}
                            </span>
                            <ExternalIcon size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {showGithubBlock && (
            <div className="work-group">
              <div className="github-header">
                <div>
                  <h3 className="sub-heading">{t.work.githubHeading}</h3>
                  <p className="muted-copy">{t.work.githubSubnote}</p>
                </div>

                <div className="github-controls">
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={retry}
                    disabled={status === 'loading'}
                  >
                    <RefreshIcon size={15} />
                    <span>{t.work.refreshButton}</span>
                  </button>
                </div>
              </div>

              {status === 'loading' && (
                <div className="state-box" role="status" aria-live="polite">
                  <p className="mono-meta">{t.work.loadingText}</p>
                </div>
              )}

              {status === 'error' && (
                <div className="state-box state-box--error" role="alert">
                  <p className="state-title">{t.work.errorTitle}</p>
                  <p className="muted-copy">
                    {errorMessage ? `Details: ${errorMessage}` : ''}
                  </p>
                  <div className="state-actions">
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={retry}
                    >
                      {t.work.retryAction}
                    </button>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={useSnapshotFallback}
                    >
                      {t.work.errorFallbackAction}
                    </button>
                  </div>
                </div>
              )}

              {status === 'fallback' && (
                <p className="honest-callout" role="status">
                  {t.work.fallbackBanner}
                </p>
              )}

              {(status === 'success' || status === 'fallback') &&
                visibleRepos.length > 0 && (
                  <ul className="repo-ledger">
                    {visibleRepos.map((repo) => (
                      <li key={repo.id} className="repo-row">
                        <div className="repo-main">
                          <div className="repo-title-line">
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noreferrer"
                              className="repo-link"
                            >
                              <span>{repo.full_name || repo.name}</span>
                              <ExternalIcon size={14} />
                            </a>
                            <span className="mono-tag">
                              {t.work.topicMatchedTag}
                            </span>
                          </div>
                          <p className="repo-desc">
                            {repo.description || t.work.noDescription}
                          </p>
                        </div>

                        <div className="repo-meta">
                          <span className="mono-meta">
                            {repo.language || 'Config / Docs'}
                          </span>
                          <span className="mono-meta">
                            {t.work.updatedPrefix}{' '}
                            {formatDate(repo.updated_at, locale)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

              <div className="github-footer-row">
                <a
                  href={`https://github.com/${PROFILE.githubUsername}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-ext-link"
                >
                  <span>{t.work.viewAllGithubLabel}</span>
                  <ExternalIcon size={14} />
                </a>
              </div>
            </div>
          )}

          {hasNoVisibleItems && (
            <div className="state-box" role="status">
              <p className="state-title">{t.work.emptyTitle}</p>
              <p className="muted-copy">{t.work.emptyBody}</p>
              <div className="state-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setActiveTab('all')}
                >
                  {t.work.resetFilterAction}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <CaseStudyModal
        entry={selectedSpecEntry}
        locale={locale}
        theme={theme}
        closeLabel={t.work.specCloseLabel}
        openRepoFallbackLabel={t.work.openRepoLabel}
        mermaidLoading={t.work.mermaidLoading}
        mermaidError={t.work.mermaidError}
        onClose={() => setSelectedSpecId(null)}
      />
    </section>
  );
}
