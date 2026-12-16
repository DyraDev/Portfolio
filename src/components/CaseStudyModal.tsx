import { useEffect, useRef } from 'react';
import type { Locale, WorkEntry } from '../content/types';
import type { ResolvedTheme } from '../hooks/useTheme';
import { CloseIcon, ExternalIcon } from './Icons';
import { MarkdownBlueprint } from './MarkdownBlueprint';

interface CaseStudyModalProps {
  entry: WorkEntry | null;
  locale: Locale;
  theme: ResolvedTheme;
  closeLabel: string;
  openRepoFallbackLabel: string;
  mermaidLoading: string;
  mermaidError: string;
  onClose: () => void;
}

export function CaseStudyModal({
  entry,
  locale,
  theme,
  closeLabel,
  openRepoFallbackLabel,
  mermaidLoading,
  mermaidError,
  onClose,
}: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (entry && !dialog.open) {
      dialog.showModal();
    } else if (!entry && dialog.open) {
      dialog.close();
    }
  }, [entry]);

  return (
    <dialog
      ref={dialogRef}
      className="spec-dialog"
      aria-labelledby="spec-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {entry && (
        <div className="spec-dialog-shell">
          <div className="spec-dialog-bar">
            <div className="spec-bar-titles">
              <span className="status-tag">{entry.badge[locale]}</span>
              <h2 id="spec-dialog-title" className="spec-dialog-heading">
                {entry.title[locale]}
              </h2>
              <p className="mono-meta">{entry.context[locale]}</p>
            </div>

            <div className="spec-bar-actions">
              {entry.repoUrl && (
                <a
                  href={entry.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-btn"
                >
                  <span>
                    {entry.repoLabel?.[locale] || openRepoFallbackLabel}
                  </span>
                  <ExternalIcon size={14} />
                </a>
              )}
              <button type="button" className="ghost-btn" onClick={onClose}>
                <CloseIcon size={16} />
                <span>{closeLabel}</span>
              </button>
            </div>
          </div>

          <div className="spec-dialog-body">
            <p className="spec-summary">{entry.summary[locale]}</p>

            <ul className="tech-list" aria-label="Technologies">
              {entry.stack.map((tech) => (
                <li key={tech} className="tech-chip">
                  {tech}
                </li>
              ))}
            </ul>

            <MarkdownBlueprint
              markdown={entry.markdownByLocale[locale]}
              theme={theme}
              mermaidLoading={mermaidLoading}
              mermaidError={mermaidError}
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
