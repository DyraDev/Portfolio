import { useEffect, useRef, useState } from 'react';
import { CAPABILITIES } from '../content/capabilities';
import { LANGUAGES_CONFIG } from '../content/languages';
import { getResolvedCvPdfUrl, PROFILE } from '../content/profile';
import { TRACK_MILESTONES } from '../content/track';
import type { Locale } from '../content/types';
import { WORK_ENTRIES } from '../content/work';
import { UI_COPY } from '../data/ui-copy';
import { resolveAssetUrl } from '../lib/assetUrl';
import { CloseIcon, ExternalIcon, PrinterIcon } from './Icons';

interface CvModalProps {
  open: boolean;
  siteLocale: Locale;
  onClose: () => void;
}

const CV_LOCALES: Locale[] = ['en', 'de', 'id'];

export function CvModal({ open, siteLocale, onClose }: CvModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [overrideLocale, setOverrideLocale] = useState<Locale | null>(null);
  const cvLocale: Locale = overrideLocale ?? siteLocale;

  const handleClose = () => {
    setOverrideLocale(null);
    onClose();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const t = UI_COPY[cvLocale];
  const activePdfUrl = resolveAssetUrl(getResolvedCvPdfUrl(cvLocale));
  const portraitSrc = resolveAssetUrl(PROFILE.portraitUrl);

  return (
    <dialog
      ref={dialogRef}
      className="cv-dialog"
      aria-labelledby="cv-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      <div className="cv-dialog-shell">
        <div className="cv-dialog-bar no-print">
          <div className="cv-bar-info">
            <h2 id="cv-dialog-title" className="cv-dialog-heading">
              {t.cvModal.dialogTitle}
            </h2>
            <p className="mono-meta">
              {activePdfUrl
                ? t.cvModal.pdfReadyBadge
                : t.cvModal.previewModeBadge}
            </p>
          </div>

          <div className="cv-dialog-actions">
            <div
              className="locale-switcher locale-switcher--inline"
              role="group"
              aria-label={t.cvModal.langSwitchLabel}
            >
              {CV_LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={
                    cvLocale === code
                      ? 'locale-btn locale-btn--active'
                      : 'locale-btn'
                  }
                  aria-pressed={cvLocale === code}
                  onClick={() => setOverrideLocale(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            {activePdfUrl ? (
              <a
                href={activePdfUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                <span>{t.cvModal.downloadPdfButton}</span>
                <ExternalIcon size={14} />
              </a>
            ) : null}

            <button
              type="button"
              className={activePdfUrl ? 'secondary-btn' : 'primary-btn'}
              onClick={() => window.print()}
            >
              <PrinterIcon size={16} />
              <span>{t.cvModal.printButton}</span>
            </button>

            <button type="button" className="ghost-btn" onClick={handleClose}>
              <CloseIcon size={16} />
              <span>{t.cvModal.closeButton}</span>
            </button>
          </div>
        </div>

        <article className="cv-sheet" lang={cvLocale}>
          <header className="cv-sheet-header">
            <div>
              <h3 className="cv-name">{PROFILE.fullName}</h3>
              <p className="cv-role">{t.cvModal.subtitle}</p>
              <ul className="cv-contact-line">
                <li>{PROFILE.locationBase}</li>
                <li>{PROFILE.email}</li>
                <li>github.com/{PROFILE.githubUsername}</li>
                <li>{PROFILE.websiteDisplay}</li>
              </ul>
            </div>
            <div className="cv-photo-slot" aria-label={t.cvModal.photoNote}>
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={PROFILE.fullName}
                  width={96}
                  height={116}
                />
              ) : (
                <span className="mono-meta">{PROFILE.monogram}</span>
              )}
            </div>
          </header>

          <section className="cv-section">
            <h4 className="cv-section-title">{t.cvModal.sectionProfile}</h4>
            <p className="cv-body">{PROFILE.hero.cvSummary[cvLocale]}</p>
          </section>

          <section className="cv-section">
            <h4 className="cv-section-title">{t.cvModal.sectionTrack}</h4>
            <ul className="cv-list">
              {TRACK_MILESTONES.map((item) => (
                <li key={item.id} className="cv-row">
                  <span className="cv-period">{item.period[cvLocale]}</span>
                  <div>
                    <strong>{item.title[cvLocale]}</strong>
                    <div className="cv-org">{item.organization[cvLocale]}</div>
                    <p className="cv-body">{item.detail[cvLocale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="cv-section">
            <h4 className="cv-section-title">{t.cvModal.sectionSkills}</h4>
            <div className="cv-skills-grid">
              <div>
                <strong>{CAPABILITIES.primaryTitle[cvLocale]}</strong>
                <ul className="cv-compact-list">
                  {CAPABILITIES.primaryGroups.map((group) => (
                    <li key={group.id}>
                      <span>{group.label[cvLocale]}: </span>
                      {group.items.join(', ')}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>{CAPABILITIES.secondaryTitle[cvLocale]}</strong>
                <ul className="cv-compact-list">
                  {CAPABILITIES.secondaryGroups.map((group) => (
                    <li key={group.id}>
                      <span>{group.label[cvLocale]}: </span>
                      {group.items.join(', ')}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="cv-section">
            <h4 className="cv-section-title">{t.cvModal.sectionProjects}</h4>
            <ul className="cv-list">
              {WORK_ENTRIES.map((item) => (
                <li key={item.id} className="cv-row">
                  <span className="cv-period">{item.status[cvLocale]}</span>
                  <div>
                    <strong>{item.title[cvLocale]}</strong>
                    <p className="cv-body">{item.summary[cvLocale]}</p>
                    <p className="cv-org">
                      {item.stack.join(' · ')}
                      {item.repoUrl ? ` · ${item.repoUrl}` : ''}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="cv-section">
            <h4 className="cv-section-title">{t.cvModal.sectionLanguages}</h4>
            <ul className="cv-list">
              {LANGUAGES_CONFIG.entries.map((entry) => (
                <li key={entry.id} className="cv-row">
                  <span className="cv-period">{entry.name[cvLocale]}</span>
                  <div>
                    <strong>{entry.level[cvLocale]}</strong>
                    <p className="cv-body">{entry.detail[cvLocale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <footer className="cv-sheet-footer">
            <span className="mono-meta">
              {t.cvModal.placeDateLine} · 2026
            </span>
            <span className="mono-meta">{PROFILE.fullName}</span>
          </footer>
        </article>
      </div>
    </dialog>
  );
}
