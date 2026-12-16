import { useEffect, useState } from 'react';
import type { Locale } from '../content/types';
import { UI_COPY } from '../data/ui-copy';

export type LocaleSource = 'auto-german' | 'default-english' | 'manual';

const STORAGE_KEY = 'nadira-locale';
const DACH_TIMEZONES = new Set([
  'Europe/Berlin',
  'Europe/Busingen',
  'Europe/Vienna',
  'Europe/Zurich',
]);

function isLocale(value: string | null): value is Locale {
  return value === 'en' || value === 'de' || value === 'id';
}

function detectInitialLocale(): { locale: Locale; source: LocaleSource } {
  if (typeof window === 'undefined') {
    return { locale: 'en', source: 'default-english' };
  }

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isLocale(queryLang)) {
    return { locale: queryLang, source: 'manual' };
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) {
      return { locale: saved, source: 'manual' };
    }
  } catch {
    // Ignore storage access restrictions
  }

  const browserLangs = navigator.languages?.length
    ? Array.from(navigator.languages)
    : navigator.language
      ? [navigator.language]
      : [];

  const hasGermanLang = browserLangs.some((lang) =>
    lang.toLowerCase().startsWith('de')
  );

  let timezone = '';
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    timezone = '';
  }

  if (hasGermanLang || DACH_TIMEZONES.has(timezone)) {
    return { locale: 'de', source: 'auto-german' };
  }

  return { locale: 'en', source: 'default-english' };
}

export function useLocale() {
  const [state, setState] = useState<{ locale: Locale; source: LocaleSource }>(
    detectInitialLocale
  );

  useEffect(() => {
    const content = UI_COPY[state.locale];
    document.documentElement.lang = state.locale;
    document.title = content.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', content.meta.description);
    }
  }, [state.locale]);

  const setLocale = (next: Locale) => {
    setState({ locale: next, source: 'manual' });
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  };

  return {
    locale: state.locale,
    localeSource: state.source,
    setLocale,
  };
}
