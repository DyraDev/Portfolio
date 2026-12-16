import type { TrackMilestone } from './types';

/**
 * Verified milestones, vocational track, and supporting documents/certificates.
 * To attach a scanned certificate PDF or image:
 * 1. Place the file in /public/certificates/ (e.g. /public/certificates/lks-itnsa-2026.pdf)
 * 2. Add an entry to `attachments` below with `url: '/certificates/lks-itnsa-2026.pdf'`
 * Empty `attachments` arrays render no dead links (R-24, R-26).
 */
export const TRACK_MILESTONES: TrackMilestone[] = [
  {
    id: 'lks-itnsa',
    period: {
      en: 'Current · Province Round',
      de: 'Aktuell · Provinzrunde',
      id: 'Saat ini · Tahap Provinsi',
    },
    title: {
      en: '1st Place, LKS ITNSA Kabupaten Tangerang',
      de: '1. Platz, LKS ITNSA Kabupaten Tangerang',
      id: 'Juara 1, LKS ITNSA Kabupaten Tangerang',
    },
    organization: {
      en: 'Lomba Kompetensi Siswa (WorldSkills Indonesia vocational track)',
      de: 'Lomba Kompetensi Siswa (WorldSkills-Indonesien-Format)',
      id: 'Lomba Kompetensi Siswa (jalur vokasi WorldSkills Indonesia)',
    },
    tag: {
      en: 'IT Network Systems Administration',
      de: 'IT Network Systems Administration',
      id: 'IT Network Systems Administration',
    },
    detail: {
      en: 'Ranked first at the regency level in IT Network Systems Administration, covering Linux and Windows Server administration, Cisco network configuration, and timed troubleshooting. Currently advancing to represent Tangerang Regency at the Banten Province round.',
      de: 'Erster Platz auf Bezirksebene in der Disziplin IT Network Systems Administration mit praktischen Aufgaben zu Linux- und Windows-Servern, Cisco-Netzwerkkonfiguration und Fehlersuche unter Zeitdruck. Qualifiziert für den Wettbewerb der Provinz Banten.',
      id: 'Meraih peringkat pertama tingkat kabupaten pada bidang IT Network Systems Administration, mencakup administrasi Linux dan Windows Server, konfigurasi jaringan Cisco, serta troubleshooting di bawah batas waktu. Saat ini bersiap mewakili Kabupaten Tangerang di tingkat Provinsi Banten.',
    },
    highlights: {
      en: [
        'Linux Server and Windows Server administration under timed competition constraints',
        'Cisco switching, routing, VLAN segmentation, and connectivity verification',
        'Advancing to represent Kabupaten Tangerang at the Provinsi Banten championship',
      ],
      de: [
        'Administration von Linux- und Windows-Servern unter Wettbewerbs-Zeitdruck',
        'Cisco Switching, Routing, VLAN-Segmentierung und systematische Verbindungsprüfung',
        'Qualifiziert als Vertreter für den Bezirk Tangerang in der Provinzrunde Banten',
      ],
      id: [
        'Administrasi Linux Server dan Windows Server di bawah batas waktu kompetisi',
        'Konfigurasi switching, routing Cisco, segmentasi VLAN, dan verifikasi konektivitas',
        'Melaju mewakili Kabupaten Tangerang pada kompetisi tingkat Provinsi Banten',
      ],
    },
    attachments: [
      // Example once you scan your certificate into /public/certificates/:
      // {
      //   id: 'lks-cert',
      //   kind: 'certificate',
      //   label: {
      //     en: 'LKS ITNSA 1st Place Certificate (PDF)',
      //     de: 'Urkunde 1. Platz LKS ITNSA (PDF)',
      //     id: 'Sertifikat Juara 1 LKS ITNSA (PDF)',
      //   },
      //   url: '/certificates/lks-itnsa-tangerang.pdf',
      //   issuer: 'Dinas Pendidikan Kabupaten Tangerang',
      // },
    ],
  },
  {
    id: 'coding-camp-2025',
    period: {
      en: '2025',
      de: '2025',
      id: '2025',
    },
    title: {
      en: 'Graduate, Coding Camp powered by Dicoding & DBS Foundation',
      de: 'Absolvent, Coding Camp by Dicoding & DBS Foundation',
      id: 'Lulusan, Coding Camp powered by Dicoding & DBS Foundation',
    },
    organization: {
      en: 'Dicoding Indonesia & DBS Foundation',
      de: 'Dicoding Indonesia & DBS Foundation',
      id: 'Dicoding Indonesia & DBS Foundation',
    },
    tag: {
      en: 'Backend & Capstone',
      de: 'Backend & Abschlussprojekt',
      id: 'Backend & Capstone',
    },
    detail: {
      en: 'Completed structured software engineering training and collaborated on a team capstone backend service combining Python, FastAPI, Azure OpenAI, and PostgreSQL with PGVector.',
      de: 'Praxisnahes Softwareentwicklungs-Programm mit Team-Abschlussprojekt für einen Backend-Dienst auf Basis von Python, FastAPI, Azure OpenAI und PostgreSQL mit PGVector.',
      id: 'Menyelesaikan kurikulum rekayasa perangkat lunak dan membangun layanan backend Capstone bersama tim menggunakan Python, FastAPI, Azure OpenAI, dan PostgreSQL PGVector.',
    },
    highlights: {
      en: [
        'Delivered team NLP and RAG backend API (Python, FastAPI, SQLModel, PostgreSQL PGVector)',
        'Practiced collaborative Git workflows, schema validation, and API testing',
        'Connected backend service work with Linux deployment and system administration fundamentals',
      ],
      de: [
        'Team-Abschlussprojekt für einen NLP- und RAG-Backend-Dienst (Python, FastAPI, SQLModel, PGVector)',
        'Kollaborative Git-Workflows, Datenvalidierung und API-Tests',
        'Verbindung von Backend-Entwicklung mit Linux-Bereitstellung und Systemverständnis',
      ],
      id: [
        'Membangun API backend NLP dan RAG bersama tim (Python, FastAPI, SQLModel, PostgreSQL PGVector)',
        'Kolaborasi alur kerja Git, validasi skema data, dan pengujian REST API',
        'Menghubungkan pengembangan backend dengan fondasi Linux dan administrasi sistem',
      ],
    },
    attachments: [
      {
        id: 'capstone-repo',
        kind: 'link',
        label: {
          en: 'Capstone Repository (BeinBout/Capstone-Project-AI)',
          de: 'Capstone-Repository (BeinBout/Capstone-Project-AI)',
          id: 'Repositori Capstone (BeinBout/Capstone-Project-AI)',
        },
        url: 'https://github.com/BeinBout/Capstone-Project-AI',
        issuer: 'GitHub',
      },
      // Add your Dicoding certificate PDF or credential URL here when ready:
      {
         id: 'dicoding-cert-1',
         kind: 'certificate',
         label: {
           en: 'Graduation Certificate',
           de: 'Abschlusszertifikat',
           id: 'Sertifikat Kelulusan',
         },
         url: '/certificates/cc-25.pdf',
         issuer: 'Dicoding & DBS Foundation',
       },
      {
         id: 'dicoding-cert-2',
         kind: 'certificate',
          label: {
            en: 'Graduation Letter',
            de: 'Abschlussbestätigung',
            id: 'Surat Kelulusan',
          },
         url: '/certificates/ltcc-25.pdf',
         issuer: 'Dicoding & DBS Foundation',
       },
    ],
  },
  {
    id: 'smkn8-tjkt',
    period: {
      en: 'Ongoing',
      de: 'Laufend',
      id: 'Berjalan',
    },
    title: {
      en: 'Computer Network & Telecommunications Engineering (TJKT / TKJ)',
      de: 'Fachrichtung Computer-, Netzwerk- & Telekommunikationstechnik (TJKT / TKJ)',
      id: 'Teknik Jaringan Komputer dan Telekomunikasi (TJKT / TKJ)',
    },
    organization: {
      en: 'SMKN 8 Kabupaten Tangerang',
      de: 'SMKN 8 Kabupaten Tangerang (Berufliche Fachoberschule)',
      id: 'SMKN 8 Kabupaten Tangerang',
    },
    tag: {
      en: 'Vocational Major · TJKT',
      de: 'Fachrichtung TJKT',
      id: 'Jurusan Vokasi · TJKT',
    },
    detail: {
      en: 'Specialized vocational track in computer networking and telecommunications (Teknik Jaringan Komputer dan Telekomunikasi), covering structured cabling, Cisco routing and switching, Linux/Windows server setup, and infrastructure troubleshooting.',
      de: 'Berufsfachliche Schwerpunktausbildung in Netzwerktechnik und Telekommunikation (Teknik Jaringan Komputer dan Telekomunikasi): Cisco Routing & Switching, Linux- und Windows-Serverinstallation, Adressierung sowie systematische Fehlersuche.',
      id: 'Pendidikan vokasi kejuruan di bidang jaringan komputer dan telekomunikasi, mempelajari routing & switching Cisco, administrasi server Linux/Windows, pengalamatan IP, serta pemecahan masalah infrastruktur.',
    },
    highlights: {
      en: [
        'Core vocational curriculum aligned directly with German FiSi (Systemintegration) fundamentals',
        'Practical lab work on subnetting, VLANs, DNS/DHCP, Linux services, and Windows Server',
        'Structured troubleshooting and technical documentation habits',
      ],
      de: [
        'Berufsfachlicher Lehrplan mit direkter Nähe zu den Grundlagen der FiSi-Ausbildung',
        'Praktische Laborarbeit zu Subnetting, VLANs, DNS/DHCP, Linux-Diensten und Windows Server',
        'Strukturierte Fehlersuche und technische Dokumentation',
      ],
      id: [
        'Kurikulum kejuruan yang selaras langsung dengan fondasi Ausbildung FiSi (Systemintegration)',
        'Praktik lab subnetting, VLAN, DNS/DHCP, layanan Linux, dan Windows Server',
        'Kebiasaan troubleshooting terstruktur dan dokumentasi teknis',
      ],
    },
    attachments: [],
  },
];
