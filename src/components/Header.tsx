import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../content/profile';
import type { Locale } from '../content/types';
import type { UiCopy } from '../data/ui-copy';
import type { SectionId } from '../hooks/useActiveSection';
import type { ThemePreference } from '../hooks/useTheme';
import { CloseIcon, MenuIcon, MonitorIcon, MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  t: UiCopy;
  locale: Locale;
  activeSection: SectionId;
  onLocaleChange: (next: Locale) => void;
  themePreference: ThemePreference;
  onCycleTheme: () => void;
}

const LOCALES: Locale[] = ['en', 'de', 'id'];

export function Header({
  t,
  locale,
  activeSection,
  onLocaleChange,
  themePreference,
  onCycleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const navItems: { id: SectionId; href: string; num: string; label: string }[] = [
    { id: 'profile', href: '#profile', num: '01', label: t.nav.profile },
    { id: 'track', href: '#track', num: '02', label: t.nav.track },
    { id: 'capabilities', href: '#capabilities', num: '03', label: t.nav.stack },
    { id: 'work', href: '#work', num: '04', label: t.nav.work },
    { id: 'languages', href: '#languages', num: '05', label: t.nav.languages },
    { id: 'contact', href: '#contact', num: '06', label: t.nav.contact },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  const renderThemeIcon = () => {
    if (themePreference === 'light') return <SunIcon size={16} />;
    if (themePreference === 'dark') return <MoonIcon size={16} />;
    return <MonitorIcon size={16} />;
  };

  const currentThemeText = t.nav.themeModes[themePreference];

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>

      <div className="container header-inner">
        <a href="#profile" className="brand-mark">
          <span className="brand-monogram" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="brand-name">{PROFILE.shortName}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={
                      isActive ? 'nav-link nav-link--active' : 'nav-link'
                    }
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className="nav-num" aria-hidden="true">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-controls">
          <div
            className="locale-switcher"
            role="group"
            aria-label={t.nav.languageGroupLabel}
          >
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                className={
                  locale === code ? 'locale-btn locale-btn--active' : 'locale-btn'
                }
                aria-pressed={locale === code}
                onClick={() => onLocaleChange(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="theme-btn"
            onClick={onCycleTheme}
            aria-label={`${t.nav.themeLabel}: ${currentThemeText}`}
            title={`${t.nav.themeLabel}: ${currentThemeText}`}
          >
            {renderThemeIcon()}
            <span className="theme-btn-text">{currentThemeText}</span>
          </button>

          <button
            ref={triggerRef}
            type="button"
            className="mobile-menu-trigger"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon size={18} />
            <span>{t.nav.menuLabel}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="mobile-drawer-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeMenu();
            }
          }}
        >
          <div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menuLabel}
          >
            <div className="mobile-drawer-top">
              <span className="mono-meta">{PROFILE.shortName}</span>
              <button
                ref={closeRef}
                type="button"
                className="drawer-close-btn"
                onClick={closeMenu}
              >
                <CloseIcon size={18} />
                <span>{t.nav.closeMenu}</span>
              </button>
            </div>

            <nav aria-label="Mobile navigation">
              <ul className="mobile-nav-list">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={
                          isActive
                            ? 'mobile-nav-link mobile-nav-link--active'
                            : 'mobile-nav-link'
                        }
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="nav-num" aria-hidden="true">
                          {item.num}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-drawer-controls">
              <div className="drawer-control-block">
                <span className="mono-meta">{t.nav.languageGroupLabel}</span>
                <div className="locale-switcher locale-switcher--full">
                  {LOCALES.map((code) => (
                    <button
                      key={code}
                      type="button"
                      className={
                        locale === code
                          ? 'locale-btn locale-btn--active'
                          : 'locale-btn'
                      }
                      aria-pressed={locale === code}
                      onClick={() => onLocaleChange(code)}
                    >
                      {code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="drawer-control-block">
                <span className="mono-meta">{t.nav.themeLabel}</span>
                <button
                  type="button"
                  className="theme-btn theme-btn--full"
                  onClick={onCycleTheme}
                >
                  {renderThemeIcon()}
                  <span>{currentThemeText}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
