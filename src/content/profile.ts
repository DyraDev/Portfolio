import type { GithubRepoItem, Locale, LocalizedText, SocialLink } from './types';

/**
 * Central profile and GitHub curation config.
 * Edit this file to update identity, portrait photo, PDF CV paths, socials, or curated repos.
 */
export const PROFILE = {
  fullName: 'Muhamad Nadira Fabyansyah',
  shortName: 'Dira',
  monogram: 'MNF',
  githubUsername: 'DyraDev',
  email: 'dyradeveloper@gmail.com',
  websiteUrl: 'https://dyradevs.cv',
  websiteDisplay: 'dyradevs.cv',
  locationBase: 'Tangerang, Indonesia',
  school: 'SMKN 8 Kab. Tangerang',
  majorCode: 'TJKT / TKJ',

  /**
   * Drop your real portrait photo into /public/portrait.jpg and set '/portrait.jpg'.
   * Empty string displays an explicit architectural monogram placeholder (R-23).
   */
  portraitUrl: '/me.webp',

  /**
   * PDF-first CV paths (drop files into /public/cv/).
   * Example:
   *   en: '/cv/CV-Muhamad-Nadira-Fabyansyah-EN.pdf',
   *   de: '/cv/Lebenslauf-Muhamad-Nadira-Fabyansyah-DE.pdf',
   */
  cvPdfUrls: {
    en: '',
    de: '',
    id: '',
  } as Record<Locale, string>,

  /**
   * Only populated URLs are rendered as active links (R-24, R-26).
   * Add your LinkedIn or Instagram URLs when ready.
   */
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@DyraDev',
      url: 'https://github.com/DyraDev',
    },
    {
      id: 'website',
      label: 'Domain',
      handle: 'dyradevs.cv',
      url: 'https://dyradevs.cv',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '',
      url: '',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@dyradev',
      url: 'https://instagram.com/dyradev',
    },
  ] as SocialLink[],

  /**
   * Dynamic curated GitHub configuration.
   * Only repositories listed in `curatedRepos` OR tagged on GitHub with `autoIncludeTopics`
   * appear in the portfolio, keeping learning scratchpads separate from HR-facing work.
   */
  github: {
    username: 'DyraDev',
    curatedRepos: [
      'BeinBout/Capstone-Project-AI',
      'DyraDev/NezCom',
    ] as string[],
    autoIncludeTopics: ['portfolio', 'fisi', 'homelab'] as string[],
    fallbackRepos: [
      {
        id: 1001,
        full_name: 'BeinBout/Capstone-Project-AI',
        name: 'Capstone-Project-AI',
        description:
          'NLP and Retrieval-Augmented Generation (RAG) backend service built with Python, FastAPI, Azure OpenAI, and PostgreSQL PGVector.',
        html_url: 'https://github.com/BeinBout/Capstone-Project-AI',
        homepage: null,
        language: 'Python',
        stargazers_count: 1,
        fork: false,
        topics: ['portfolio'],
        updated_at: '2026-04-12T14:02:17Z',
      },
      {
        id: 1002,
        full_name: 'DyraDev/NezCom',
        name: 'NezCom',
        description: null,
        html_url: 'https://github.com/DyraDev/NezCom',
        homepage: null,
        language: 'Svelte',
        stargazers_count: 0,
        fork: false,
        topics: [],
        updated_at: '2026-09-16T22:33:39Z',
      },
    ] as GithubRepoItem[],
  },

  hero: {
    routeLine: {
      en: 'Tangerang, ID -> Germany · Ausbildung FiSi Dossier',
      de: 'Tangerang, Indonesien -> Deutschland · Ausbildung FiSi',
      id: 'Tangerang, ID -> Jerman · Dossier Ausbildung FiSi',
    } as LocalizedText,
    headline: {
      en: 'Network and systems engineering, built from fundamentals.',
      de: 'Netzwerk- und Systemtechnik, sauber von Grund auf gedacht.',
      id: 'Rekayasa jaringan dan sistem, dibangun dari fondasi.',
    } as LocalizedText,
    lead: {
      en: 'I am Muhamad Nadira Fabyansyah, a Computer Network and Telecommunications Engineering (TJKT / TKJ) student at SMKN 8 Kab. Tangerang focused on network systems administration (Linux Server, Windows Server, Cisco) with a supporting backend background. After winning 1st Place in LKS ITNSA Tangerang Regency and advancing to Banten Province, I am preparing for an Ausbildung as Fachinformatiker für Systemintegration in Germany.',
      de: 'Ich bin Muhamad Nadira Fabyansyah, Schüler der Fachrichtung Computer-, Netzwerk- und Telekommunikationstechnik (TJKT / TKJ) an der SMKN 8 Kab. Tangerang mit Schwerpunkt Netzwerk- und Systemadministration (Linux Server, Windows Server, Cisco) sowie Backend-Grundlagen. Nach dem 1. Platz beim Berufswettbewerb LKS ITNSA im Bezirk Tangerang (Qualifikation für die Provinz Banten) bereite ich mich gezielt auf eine Ausbildung zum Fachinformatiker für Systemintegration in Deutschland vor.',
      id: 'Saya Muhamad Nadira Fabyansyah, siswa jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT / TKJ) di SMKN 8 Kab. Tangerang dengan fokus utama administrasi jaringan dan sistem (Linux Server, Windows Server, Cisco) serta fondasi backend development. Setelah meraih Juara 1 LKS ITNSA Kabupaten Tangerang dan melaju ke tingkat Provinsi Banten, saya sedang menyiapkan diri untuk Ausbildung Fachinformatiker für Systemintegration di Jerman.',
    } as LocalizedText,
    dossierRows: {
      targetValue: {
        en: 'Ausbildung FiSi (Germany), HR & Freelance',
        de: 'Ausbildung FiSi (Deutschland), HR & Freelance',
        id: 'Ausbildung FiSi (Jerman), HR & Freelance',
      } as LocalizedText,
      competitionValue: {
        en: '1st Place, LKS ITNSA Kab. Tangerang (Advancing to Banten)',
        de: '1. Platz LKS ITNSA Kab. Tangerang (Runde Provinz Banten)',
        id: 'Juara 1 LKS ITNSA Kab. Tangerang (Menuju Provinsi Banten)',
      } as LocalizedText,
      educationValue: {
        en: 'SMKN 8 Kab. Tangerang · TJKT / TKJ · Dicoding Camp 2025',
        de: 'SMKN 8 Kab. Tangerang · Fachrichtung TJKT / TKJ · Camp 2025',
        id: 'SMKN 8 Kab. Tangerang · TJKT / TKJ · Dicoding Camp 2025',
      } as LocalizedText,
      languagesValue: {
        en: 'ID Native · EN Conversational · DE A1.1 (target B1/B2)',
        de: 'ID Muttersprache · EN Alltag · DE A1.1 (Ziel B1/B2)',
        id: 'ID Native · EN Percakapan · DE A1.1 (target B1/B2)',
      } as LocalizedText,
    },
    cvSummary: {
      en: 'Computer Network and Telecommunications Engineering (TJKT / TKJ) student at SMKN 8 Kab. Tangerang focused on network and systems administration (Linux Server, Windows Server, Cisco) with supporting backend engineering experience. 1st Place winner of LKS ITNSA Tangerang Regency advancing to Banten Province. Preparing German proficiency toward B1/B2 for an Ausbildung as Fachinformatiker für Systemintegration.',
      de: 'Schüler der Fachrichtung Computer-, Netzwerk- und Telekommunikationstechnik (TJKT / TKJ) an der SMKN 8 Kab. Tangerang mit Schwerpunkt Netzwerk- und Systemadministration (Linux Server, Windows Server, Cisco) sowie Backend-Praxis. 1. Platz beim LKS ITNSA im Bezirk Tangerang (Qualifikation für die Provinz Banten). Aktiver Ausbau der Deutschkenntnisse von A1.1 auf B1/B2 für eine Ausbildung zum Fachinformatiker für Systemintegration.',
      id: 'Siswa jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT / TKJ) di SMKN 8 Kab. Tangerang dengan fokus administrasi jaringan dan sistem (Linux Server, Windows Server, Cisco) serta pengalaman pendukung di backend development. Juara 1 LKS ITNSA Kabupaten Tangerang yang melaju ke tingkat Provinsi Banten. Sedang menyiapkan bahasa Jerman dari A1.1 menuju B1/B2 untuk Ausbildung Fachinformatiker für Systemintegration.',
    } as LocalizedText,
  },
};

export function getActiveSocials(): SocialLink[] {
  return PROFILE.socials.filter((item) => item.url.trim().length > 0);
}

export function getResolvedCvPdfUrl(locale: Locale): string {
  const exact = PROFILE.cvPdfUrls[locale]?.trim();
  if (exact) return exact;
  const en = PROFILE.cvPdfUrls.en?.trim();
  if (en) return en;
  const de = PROFILE.cvPdfUrls.de?.trim();
  if (de) return de;
  return PROFILE.cvPdfUrls.id?.trim() || '';
}
