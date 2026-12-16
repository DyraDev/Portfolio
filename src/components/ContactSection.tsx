import { useRef, useState, type FormEvent } from 'react';
import {
  getActiveSocials,
  getResolvedCvPdfUrl,
  PROFILE,
} from '../content/profile';
import type { Locale } from '../content/types';
import type { UiCopy } from '../data/ui-copy';
import { resolveAssetUrl } from '../lib/assetUrl';
import { CheckIcon, CopyIcon, ExternalIcon, PrinterIcon } from './Icons';

interface ContactSectionProps {
  t: UiCopy;
  locale: Locale;
  onOpenCv: () => void;
}

type TopicKey = 'ausbildung' | 'hr' | 'freelance' | 'other';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ t, locale, onOpenCv }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<TopicKey>('ausbildung');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedPlainText, setPreparedPlainText] = useState<string>('');
  const [liveNotice, setLiveNotice] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const activeSocials = getActiveSocials();
  const activePdfUrl = resolveAssetUrl(getResolvedCvPdfUrl(locale));

  const announce = (text: string) => {
    setLiveNotice('');
    requestAnimationFrame(() => {
      setLiveNotice(text);
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      announce(t.contact.emailCopied);
      window.setTimeout(() => setEmailCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = t.contact.errors.nameRequired;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = t.contact.errors.emailInvalid;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.contact.errors.messageRequired;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    const topicText = t.contact.topics[topic];
    const subject = `[${topicText}] Message from ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Topic: ${topicText}`,
      '',
      message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPreparedMailto(mailtoUrl);
    setPreparedPlainText(`To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`);
    announce(t.contact.readyTitle);
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    if (!preparedPlainText) return;
    try {
      await navigator.clipboard.writeText(preparedPlainText);
      setMessageCopied(true);
      announce(t.contact.messageCopied);
      window.setTimeout(() => setMessageCopied(false), 2600);
    } catch {
      // Fallback handled by visible mailto link
    }
  };

  const errorList = Object.values(errors).filter(Boolean) as string[];

  return (
    <section
      id="contact"
      className="section section-rule"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <p className="section-index" aria-hidden="true">
              {t.contact.index}
            </p>
            <h2 id="contact-heading" className="section-heading">
              {t.contact.heading}
            </h2>
            <p className="section-intro">{t.contact.intro}</p>

            <div className="contact-ledger">
              <div className="ledger-block">
                <span className="mono-meta">{t.contact.directEmailLabel}</span>
                <div className="email-row">
                  <a href={`mailto:${PROFILE.email}`} className="email-address">
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={handleCopyEmail}
                  >
                    {emailCopied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                    <span>
                      {emailCopied ? t.contact.emailCopied : t.contact.copyEmail}
                    </span>
                  </button>
                </div>
              </div>

              <div className="ledger-block">
                <span className="mono-meta">{t.contact.socialHeading}</span>
                <ul className="social-list">
                  {activeSocials.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                      >
                        <span className="social-label">{item.label}</span>
                        <span className="mono-meta social-handle">
                          {item.handle}
                          <ExternalIcon size={13} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                {t.contact.socialPendingNote ? (
                  <p className="micro-note">{t.contact.socialPendingNote}</p>
                ) : null}
              </div>

              <div className="ledger-block ledger-block--actions">
                {activePdfUrl ? (
                  <>
                    <a
                      href={activePdfUrl}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="primary-btn"
                    >
                      <span>{t.contact.cvActionPdf}</span>
                      <ExternalIcon size={14} />
                    </a>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={onOpenCv}
                    >
                      <PrinterIcon size={16} />
                      <span>{t.contact.cvActionPreview}</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={onOpenCv}
                  >
                    <PrinterIcon size={16} />
                    <span>{t.contact.cvActionPreview}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 className="sub-heading">{t.contact.formHeading}</h3>
            <p className="muted-copy">{t.contact.formNote}</p>

            {preparedMailto ? (
              <div className="state-box state-box--ok" role="status">
                <p className="state-title">{t.contact.readyTitle}</p>
                <p className="muted-copy">{t.contact.readyBody}</p>
                <div className="state-actions">
                  <a href={preparedMailto} className="primary-btn">
                    {t.contact.openMailClient}
                  </a>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={handleCopyMessage}
                  >
                    {messageCopied ? (
                      <CheckIcon size={15} />
                    ) : (
                      <CopyIcon size={15} />
                    )}
                    <span>
                      {messageCopied
                        ? t.contact.messageCopied
                        : t.contact.copyMessage}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={() => {
                      setPreparedMailto(null);
                      setName('');
                      setEmail('');
                      setMessage('');
                      setErrors({});
                    }}
                  >
                    {t.contact.resetForm}
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                {errorList.length > 0 && (
                  <div className="form-error-summary" role="alert">
                    <p>{t.contact.errorSummaryPrefix}</p>
                    <ul>
                      {errorList.map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="field">
                  <label htmlFor="contact-name" className="field-label">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="field-input"
                    placeholder={t.contact.namePlaceholder}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    required
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-email" className="field-label">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="field-input"
                    placeholder={t.contact.emailPlaceholder}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    required
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="field-error"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-topic" className="field-label">
                    {t.contact.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    className="field-input"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as TopicKey)}
                  >
                    <option value="ausbildung">{t.contact.topics.ausbildung}</option>
                    <option value="hr">{t.contact.topics.hr}</option>
                    <option value="freelance">{t.contact.topics.freelance}</option>
                    <option value="other">{t.contact.topics.other}</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="contact-message" className="field-label">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    className="field-input field-textarea"
                    placeholder={t.contact.messagePlaceholder}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    required
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="field-error"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="primary-btn">
                  {t.contact.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {liveNotice}
        </div>
      </div>
    </section>
  );
}
