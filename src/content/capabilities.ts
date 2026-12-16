import type { CapabilityGroup, LocalizedText } from './types';

/**
 * Technical capabilities grouped into Primary (FiSi core) and Supporting (Backend).
 * Intentionally icon-free for calm German HR readability (R-04).
 */
export const CAPABILITIES = {
  primaryTitle: {
    en: 'Primary focus: Network & Systems Administration',
    de: 'Schwerpunkt: Netzwerk- & Systemadministration',
    id: 'Fokus utama: Administrasi Jaringan & Sistem',
  } as LocalizedText,
  primarySubtitle: {
    en: 'Core FiSi, TJKT, and LKS ITNSA operational scope',
    de: 'Praxisfeld für FiSi, TJKT und LKS ITNSA',
    id: 'Ruang lingkup inti FiSi, TJKT, dan LKS ITNSA',
  } as LocalizedText,
  primaryGroups: [
    {
      id: 'server-os',
      label: {
        en: 'Server Operating Systems',
        de: 'Server-Betriebssysteme',
        id: 'Sistem Operasi Server',
      },
      items: ['Linux Server', 'Windows Server', 'Active Directory (Homelab)'],
      note: {
        en: 'Service setup, user and directory administration, shell maintenance, and troubleshooting.',
        de: 'Einrichtung von Diensten, Benutzer- und Verzeichnisverwaltung, Shell-Administration und Störungsanalyse.',
        id: 'Konfigurasi layanan, manajemen pengguna dan direktori, administrasi CLI, serta pemecahan masalah.',
      },
    },
    {
      id: 'networking',
      label: {
        en: 'Networking & Routing',
        de: 'Netzwerktechnik',
        id: 'Jaringan & Routing',
      },
      items: ['Cisco IOS', 'VLAN Segmentation', 'DNS', 'DHCP', 'Firewall basics'],
      note: {
        en: 'Switching, routing fundamentals, addressing plans, and segmented lab topologies.',
        de: 'Switching, Routing-Grundlagen, Adressierung und strukturierte Testtopologien.',
        id: 'Switching, routing dasar, perencanaan alamat IP, dan topologi lab terstruktur.',
      },
    },
    {
      id: 'infra',
      label: {
        en: 'Infrastructure Practice',
        de: 'Infrastruktur-Praxis',
        id: 'Praktik Infrastruktur',
      },
      items: ['Virtualization', 'System Deployment', 'Documentation'],
      note: {
        en: 'Building repeatable homelab environments and clear setup notes for maintenance.',
        de: 'Aufbau nachvollziehbarer Homelab-Umgebungen und klarer Konfigurationsnotizen.',
        id: 'Membangun lab yang bisa direplikasi ulang dengan catatan konfigurasi yang jelas.',
      },
    },
  ] as CapabilityGroup[],

  secondaryTitle: {
    en: 'Supporting stack: Backend & Scripting',
    de: 'Ergänzend: Backend & Skripting',
    id: 'Stack pendukung: Backend & Scripting',
  } as LocalizedText,
  secondarySubtitle: {
    en: 'Application and database tooling used in prior projects',
    de: 'Technologien aus bisherigen Software- und Lernprojekten',
    id: 'Alat aplikasi dan basis data dari proyek sebelumnya',
  } as LocalizedText,
  secondaryGroups: [
    {
      id: 'languages-frameworks',
      label: {
        en: 'Languages & Frameworks',
        de: 'Sprachen & Frameworks',
        id: 'Bahasa & Framework',
      },
      items: [
        'TypeScript (Elysia)',
        'Python (FastAPI)',
        'Next.js (client-side)',
        'JavaScript',
      ],
      note: {
        en: 'Used to build REST APIs, client interfaces, and an AI Agent / RAG backend service.',
        de: 'Eingesetzt für REST-APIs, Weboberflächen und einen KI-/RAG-Backend-Dienst.',
        id: 'Digunakan untuk REST API, antarmuka klien, serta proyek layanan backend AI Agent / RAG.',
      },
    },
    {
      id: 'databases',
      label: {
        en: 'Databases & ORMs',
        de: 'Datenbanken & ORMs',
        id: 'Basis Data & ORM',
      },
      items: [
        'PostgreSQL (PGVector)',
        'Redis',
        'MySQL',
        'Drizzle ORM',
        'Prisma',
        'SQLModel',
      ],
      note: {
        en: 'Relational schema design, caching, and vector-backed queries.',
        de: 'Relationale Datenmodelle, Caching und Vektorsuche.',
        id: 'Perancangan skema relasional, caching, dan pencarian vektor.',
      },
    },
    {
      id: 'workflow',
      label: {
        en: 'Workflow & Cloud Basics',
        de: 'Werkzeuge & Cloud-Basis',
        id: 'Alur Kerja & Dasar Cloud',
      },
      items: ['Git & GitHub', 'Microsoft Azure basics', 'Postman', 'REST testing'],
      note: {
        en: 'Version control, API verification, and basic cloud deployment.',
        de: 'Versionskontrolle, Schnittstellentests und einfache Cloud-Bereitstellung.',
        id: 'Kontrol versi, pengujian endpoint, dan dasar deployment cloud.',
      },
    },
  ] as CapabilityGroup[],

  honestFramingNote: {
    en: 'Transparency note: my active daily focus is network and systems administration. My backend stack reflects real tools I have shipped or studied in projects rather than a claim of senior-level mastery across every language.',
    de: 'Transparenzhinweis: Mein aktiver Schwerpunkt liegt auf Netzwerk- und Systemadministration. Die genannten Programmiersprachen stammen aus konkreten Projekten und Lernphasen und werden bewusst realistisch eingeordnet.',
    id: 'Catatan keterbukaan: fokus harian utama saya adalah administrasi jaringan dan sistem. Daftar stack backend di atas adalah teknologi yang benar-benar pernah saya pakai dalam proyek dan pembelajaran, bukan klaim penguasaan tingkat senior di semua bahasa.',
  } as LocalizedText,
};
