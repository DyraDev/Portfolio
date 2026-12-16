import type { CefrStage, CefrStageCode, LanguageEntry, LocalizedText } from './types';

/**
 * Language proficiency & German CEFR progression config.
 * When you pass A2 or B1, update `currentGermanStage` and the German entry below.
 */
export const LANGUAGES_CONFIG = {
  currentGermanStage: 'A1.1' as CefrStageCode,

  entries: [
    {
      id: 'indonesian',
      name: {
        en: 'Indonesian',
        de: 'Indonesisch',
        id: 'Bahasa Indonesia',
      },
      level: {
        en: 'Native',
        de: 'Muttersprache',
        id: 'Bahasa Ibu',
      },
      detail: {
        en: 'Primary spoken and written language.',
        de: 'Sicher in Wort und Schrift.',
        id: 'Aktif penuh secara lisan dan tulisan.',
      },
    },
    {
      id: 'english',
      name: {
        en: 'English',
        de: 'Englisch',
        id: 'Bahasa Inggris',
      },
      level: {
        en: 'Daily Conversational',
        de: 'Alltagstauglich (Konversation)',
        id: 'Percakapan Sehari-hari',
      },
      detail: {
        en: 'Comfortable for everyday spoken conversation, technical documentation, and written collaboration. Stated realistically without claiming native fluency.',
        de: 'Gute alltägliche Verständigung, sicheres Lesen technischer Dokumentationen und schriftliche Zusammenarbeit, realistisch ohne Muttersprach-Anspruch.',
        id: 'Nyaman untuk komunikasi harian, membaca dokumentasi teknis, dan kerja sama tertulis, dinyatakan apa adanya tanpa melebih-lebihkan.',
      },
    },
    {
      id: 'german',
      name: {
        en: 'German (Deutsch)',
        de: 'Deutsch',
        id: 'Bahasa Jerman (Deutsch)',
      },
      level: {
        en: 'A1.1 · Active Study',
        de: 'A1.1 · Im aktiven Aufbau',
        id: 'A1.1 · Sedang Dipelajari',
      },
      detail: {
        en: 'Currently at beginner level (A1.1) and studying daily. My plan is to apply to German Betriebe once I hold a B1 certificate while continuing directly into B2.',
        de: 'Derzeit am Anfang (A1.1) mit täglichem Lernen. Mein konkreter Plan ist die Bewerbung bei deutschen Ausbildungsbetrieben mit abgeschlossenem B1-Zertifikat und direktem Weiterlernen auf B2.',
        id: 'Saat ini masih di tahap pemula (A1.1) dan belajar secara rutin. Rencana saya adalah mulai melamar ke Betrieb di Jerman setelah lulus sertifikat B1 sambil langsung melanjutkan ke B2.',
      },
    },
  ] as LanguageEntry[],

  roadmapTitle: {
    en: 'German language progression plan for FiSi Ausbildung',
    de: 'Sprach-Fahrplan für die FiSi-Ausbildung',
    id: 'Tahapan bahasa Jerman untuk Ausbildung FiSi',
  } as LocalizedText,

  roadmapNote: {
    en: 'Applications to German Ausbildungsbetriebe start upon passing B1, paired with ongoing B2 coursework.',
    de: 'Bewerbungsstart bei Betrieben mit bestandenem B1-Zertifikat, während parallel B2 weitergeführt wird.',
    id: 'Lamaran ke Ausbildungsbetriebe dimulai setelah sertifikat B1 tercapai, berlanjut ke target B2.',
  } as LocalizedText,

  stages: [
    {
      code: 'A1.1',
      caption: {
        en: 'Current stage',
        de: 'Aktueller Stand',
        id: 'Tahap saat ini',
      },
    },
    {
      code: 'A2',
      caption: {
        en: 'Foundation build',
        de: 'Grundlagen festigen',
        id: 'Penguatan dasar',
      },
    },
    {
      code: 'B1',
      caption: {
        en: 'Application milestone',
        de: 'Ziel für Bewerbung',
        id: 'Target mulai melamar',
      },
    },
    {
      code: 'B2',
      caption: {
        en: 'Continued study (2028 target)',
        de: 'Weiterführend (Ziel 2028)',
        id: 'Belajar lanjutan (target 2028)',
      },
    },
  ] as CefrStage[],
};
