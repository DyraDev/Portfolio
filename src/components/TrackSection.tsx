import { useEffect, useRef, useState } from 'react';
import { TRACK_MILESTONES } from '../content/track';
import type { Locale, TrackAttachment } from '../content/types';
import type { UiCopy } from '../data/ui-copy';
import { resolveAssetUrl } from '../lib/assetUrl';
import { CloseIcon, ExternalIcon } from './Icons';

interface TrackSectionProps {
  t: UiCopy;
  locale: Locale;
}

function isPreviewableImage(url: string): boolean {
  return /\.(png|jpe?g|webp|gif)$/i.test(url);
}

export function TrackSection({ t, locale }: TrackSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    TRACK_MILESTONES[0]?.id ?? null
  );
  const [previewAttachment, setPreviewAttachment] =
    useState<TrackAttachment | null>(null);
  const certDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = certDialogRef.current;
    if (!dialog) return;

    if (previewAttachment && !dialog.open) {
      dialog.showModal();
    } else if (!previewAttachment && dialog.open) {
      dialog.close();
    }
  }, [previewAttachment]);

  return (
    <section
      id="track"
      className="section section-rule"
      aria-labelledby="track-heading"
    >
      <div className="container split-rail">
        <div className="rail-head">
          <p className="section-index" aria-hidden="true">
            {t.track.index}
          </p>
          <h2 id="track-heading" className="section-heading">
            {t.track.heading}
          </h2>
          <p className="section-intro">{t.track.intro}</p>
        </div>

        <ol className="timeline-list">
          {TRACK_MILESTONES.map((item) => {
            const isOpen = expandedId === item.id;
            const panelId = `track-panel-${item.id}`;
            const activeAttachments = item.attachments.filter(
              (att) => att.url.trim().length > 0
            );

            return (
              <li key={item.id} className="timeline-item">
                <div className="timeline-meta">
                  <span className="mono-meta timeline-period">
                    {item.period[locale]}
                  </span>
                  <span className="mono-tag">{item.tag[locale]}</span>
                </div>

                <h3 className="timeline-title">{item.title[locale]}</h3>
                <p className="timeline-org">{item.organization[locale]}</p>
                <p className="timeline-detail">{item.detail[locale]}</p>

                <div className="timeline-actions">
                  <button
                    type="button"
                    className="ghost-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setExpandedId((prev) => (prev === item.id ? null : item.id))
                    }
                  >
                    <span>
                      {isOpen ? t.track.hideDetails : t.track.expandDetails}
                    </span>
                  </button>
                </div>

                {isOpen && (
                  <div id={panelId} className="timeline-drawer">
                    <div className="timeline-drawer-block">
                      <p className="mono-meta">{t.track.highlightsHeading}</p>
                      <ul className="timeline-highlights">
                        {item.highlights[locale].map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="timeline-drawer-block">
                      <p className="mono-meta">{t.track.attachmentsHeading}</p>
                      {activeAttachments.length > 0 ? (
                        <ul className="attachment-list">
                          {activeAttachments.map((att) => {
                            const resolvedUrl = resolveAssetUrl(att.url);
                            return (
                              <li key={att.id} className="attachment-row">
                                <div>
                                  <span className="attachment-label">
                                    {att.label[locale]}
                                  </span>
                                  {att.issuer && (
                                    <span className="mono-meta attachment-issuer">
                                      {att.issuer}
                                      {att.issuedDate ? ` · ${att.issuedDate}` : ''}
                                    </span>
                                  )}
                                </div>

                                <div className="attachment-actions">
                                  {isPreviewableImage(att.url) && (
                                    <button
                                      type="button"
                                      className="ghost-btn"
                                      onClick={() => setPreviewAttachment(att)}
                                    >
                                      {t.track.previewCertificate}
                                    </button>
                                  )}
                                  <a
                                    href={resolvedUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-ext-link"
                                  >
                                    <span>{t.track.openAttachment}</span>
                                    <ExternalIcon size={14} />
                                  </a>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <p className="micro-note">{t.track.noAttachmentsNote}</p>
                      )}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <dialog
        ref={certDialogRef}
        className="spec-dialog"
        aria-labelledby="cert-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setPreviewAttachment(null);
        }}
        onClick={(event) => {
          if (event.target === certDialogRef.current) {
            setPreviewAttachment(null);
          }
        }}
      >
        {previewAttachment && (
          <div className="spec-dialog-shell">
            <div className="spec-dialog-bar">
              <div className="spec-bar-titles">
                <h2 id="cert-dialog-title" className="spec-dialog-heading">
                  {previewAttachment.label[locale]}
                </h2>
                {previewAttachment.issuer && (
                  <p className="mono-meta">{previewAttachment.issuer}</p>
                )}
              </div>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setPreviewAttachment(null)}
              >
                <CloseIcon size={16} />
                <span>{t.track.closeCertificate}</span>
              </button>
            </div>
            <div className="spec-dialog-body">
              <img
                src={resolveAssetUrl(previewAttachment.url)}
                alt={previewAttachment.label[locale]}
                width={1000}
                height={700}
                className="cert-preview-img"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
