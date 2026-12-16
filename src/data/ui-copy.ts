import type { Locale } from '../content/types';

/**
 * Static UI chrome labels (navigation, buttons, form validation, status copy).
 * Personal content lives under src/content/ so you rarely need to edit this file.
 */
export interface UiCopy {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    profile: string;
    track: string;
    stack: string;
    work: string;
    languages: string;
    contact: string;
    menuLabel: string;
    closeMenu: string;
    languageGroupLabel: string;
    themeLabel: string;
    themeModes: {
      system: string;
      light: string;
      dark: string;
    };
  };
  hero: {
    primaryCtaPdf: string;
    primaryCtaPreview: string;
    secondaryCta: string;
    githubCta: string;
    portraitPendingLabel: string;
    portraitPendingHint: string;
    dossierLabels: {
      target: string;
      competition: string;
      education: string;
      languages: string;
    };
  };
  track: {
    index: string;
    heading: string;
    intro: string;
    expandDetails: string;
    hideDetails: string;
    highlightsHeading: string;
    attachmentsHeading: string;
    noAttachmentsNote: string;
    openAttachment: string;
    previewCertificate: string;
    closeCertificate: string;
  };
  capabilities: {
    index: string;
    heading: string;
    intro: string;
  };
  work: {
    index: string;
    heading: string;
    intro: string;
    tabs: {
      all: string;
      systems: string;
      backend: string;
      github: string;
    };
    featuredHeading: string;
    specButtonLabel: string;
    specCloseLabel: string;
    githubHeading: string;
    githubSubnote: string;
    viewAllGithubLabel: string;
    refreshButton: string;
    loadingText: string;
    errorTitle: string;
    errorFallbackAction: string;
    retryAction: string;
    fallbackBanner: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilterAction: string;
    noDescription: string;
    updatedPrefix: string;
    openRepoLabel: string;
    topicMatchedTag: string;
    mermaidLoading: string;
    mermaidError: string;
  };
  languages: {
    index: string;
    heading: string;
    intro: string;
  };
  contact: {
    index: string;
    heading: string;
    intro: string;
    directEmailLabel: string;
    copyEmail: string;
    emailCopied: string;
    cvActionPdf: string;
    cvActionPreview: string;
    socialHeading: string;
    socialPendingNote: string;
    formHeading: string;
    formNote: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: {
      ausbildung: string;
      hr: string;
      freelance: string;
      other: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    errorSummaryPrefix: string;
    errors: {
      nameRequired: string;
      emailInvalid: string;
      messageRequired: string;
    };
    readyTitle: string;
    readyBody: string;
    openMailClient: string;
    copyMessage: string;
    messageCopied: string;
    resetForm: string;
  };
  cvModal: {
    dialogTitle: string;
    subtitle: string;
    previewModeBadge: string;
    pdfReadyBadge: string;
    langSwitchLabel: string;
    printButton: string;
    downloadPdfButton: string;
    closeButton: string;
    sectionProfile: string;
    sectionTrack: string;
    sectionSkills: string;
    sectionProjects: string;
    sectionLanguages: string;
    photoNote: string;
    placeDateLine: string;
  };
  footer: {
    localeAutoGerman: string;
    localeDefaultEnglish: string;
    localeManual: string;
    privacyNote: string;
    backToTop: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    meta: {
      title: 'Muhamad Nadira Fabyansyah | Network & Systems Engineering',
      description:
        'Portfolio and FiSi Ausbildung dossier of Muhamad Nadira Fabyansyah (DyraDev): TJKT at SMKN 8 Kab. Tangerang, 1st Place LKS ITNSA, Linux/Windows Server, Cisco, and Backend.',
    },
    skipLink: 'Skip to main content',
    nav: {
      profile: 'Profile',
      track: 'Track',
      stack: 'Capabilities',
      work: 'Work',
      languages: 'Languages',
      contact: 'Contact',
      menuLabel: 'Menu',
      closeMenu: 'Close menu',
      languageGroupLabel: 'Select language',
      themeLabel: 'Color theme',
      themeModes: {
        system: 'System',
        light: 'Light',
        dark: 'Dark',
      },
    },
    hero: {
      primaryCtaPdf: 'Download CV (PDF)',
      primaryCtaPreview: 'Preview CV / Lebenslauf',
      secondaryCta: 'Send an inquiry',
      githubCta: 'GitHub @DyraDev',
      portraitPendingLabel: 'PORTRAIT',
      portraitPendingHint: 'Portrait photo available upon request.',
      dossierLabels: {
        target: 'Target track',
        competition: 'Competition',
        education: 'School & Major',
        languages: 'Languages',
      },
    },
    track: {
      index: '02',
      heading: 'Verified track and milestones',
      intro:
        'Concrete competitions, training, and vocational education that shape how I administer systems and ship services. Expand any entry for scope details and supporting records.',
      expandDetails: 'Details & records',
      hideDetails: 'Hide details',
      highlightsHeading: 'Scope & key evidence',
      attachmentsHeading: 'Documents & verification',
      noAttachmentsNote:
        'Certificates and supporting records are available upon request.',
      openAttachment: 'Open',
      previewCertificate: 'Preview',
      closeCertificate: 'Close preview',
    },
    capabilities: {
      index: '03',
      heading: 'Technical capabilities',
      intro:
        'Separated honestly between my primary infrastructure practice and the application stack I have used in projects, without arbitrary percentage bars.',
    },
    work: {
      index: '04',
      heading: 'Case studies, FiSi drilling, and GitHub',
      intro:
        'Technical architecture blueprints, active FiSi homelab notes, and selected public repositories fetched live from GitHub.',
      tabs: {
        all: 'All work',
        systems: 'FiSi & Systems',
        backend: 'Backend & AI',
        github: 'Curated GitHub',
      },
      featuredHeading: 'Featured blueprints and active drilling',
      specButtonLabel: 'Read blueprint',
      specCloseLabel: 'Close blueprint',
      githubHeading: 'Curated repositories (live GitHub API)',
      githubSubnote:
        'Selected public repositories fetched live from GitHub.',
      viewAllGithubLabel: 'View all repositories on GitHub (@DyraDev)',
      refreshButton: 'Refresh',
      loadingText: 'Fetching curated repositories from the GitHub API...',
      errorTitle: 'Could not reach the GitHub API',
      errorFallbackAction: 'Load verified snapshot',
      retryAction: 'Try again',
      fallbackBanner:
        'Showing the last verified repository snapshot because the live GitHub API request could not complete.',
      emptyTitle: 'No items match this view',
      emptyBody: 'Switch tabs to view other curated entries or blueprints.',
      resetFilterAction: 'Show all work',
      noDescription: 'No repository description set on GitHub yet.',
      updatedPrefix: 'Updated',
      openRepoLabel: 'Open repository',
      topicMatchedTag: 'Curated',
      mermaidLoading: 'Rendering diagram...',
      mermaidError: 'Diagram syntax could not be rendered.',
    },
    languages: {
      index: '05',
      heading: 'Languages and Germany roadmap',
      intro:
        'Clear, honest proficiency levels so German Ausbildungsbetriebe and international teams know where I stand today.',
    },
    contact: {
      index: '06',
      heading: 'Contact and dossier',
      intro:
        'Open to conversations with German Ausbildungsbetriebe (FiSi), technical recruiters, and selected freelance network or backend work.',
      directEmailLabel: 'Direct email',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied to clipboard.',
      cvActionPdf: 'Download official CV (PDF)',
      cvActionPreview: 'Open CV / Lebenslauf preview',
      socialHeading: 'Verified profiles',
      socialPendingNote: '',
      formHeading: 'Prepare an email message',
      formNote:
        'This static site does not store your form data on a server. Submitting validates your message and opens your mail app prefilled to dyradeveloper@gmail.com, with a copyable fallback.',
      nameLabel: 'Your name',
      namePlaceholder: 'Your Name',
      emailLabel: 'Your email',
      emailPlaceholder: 'email@example.com',
      topicLabel: 'Inquiry type',
      topics: {
        ausbildung: 'Ausbildung FiSi (Germany)',
        hr: 'HR / Technical Recruiting',
        freelance: 'Freelance Network or Backend',
        other: 'General inquiry',
      },
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message, role details, or project scope here...',
      submitButton: 'Prepare email',
      errorSummaryPrefix: 'Please fix the following before continuing:',
      errors: {
        nameRequired: 'Enter your name.',
        emailInvalid: 'Enter a valid email address (for example, name@example.com).',
        messageRequired: 'Enter a short message (at least 10 characters).',
      },
      readyTitle: 'Message ready to send',
      readyBody:
        'Your mail client should open with this message prefilled. If nothing opened, use the button below or copy the text.',
      openMailClient: 'Open mail app',
      copyMessage: 'Copy message text',
      messageCopied: 'Message copied to clipboard.',
      resetForm: 'Write another message',
    },
    cvModal: {
      dialogTitle: 'Curriculum Vitae',
      subtitle:
        'Muhamad Nadira Fabyansyah · TJKT (SMKN 8 Kab. Tangerang) · FiSi Applicant',
      previewModeBadge: 'Web Dossier · A4 Printable Summary',
      pdfReadyBadge: 'Official PDF available for direct download',
      langSwitchLabel: 'CV language',
      printButton: 'Print A4 preview',
      downloadPdfButton: 'Download official PDF',
      closeButton: 'Close',
      sectionProfile: 'Profile',
      sectionTrack: 'Education & Achievements',
      sectionSkills: 'Technical Scope',
      sectionProjects: 'Selected Project & Active Lab',
      sectionLanguages: 'Languages',
      photoNote: 'Candidate portrait',
      placeDateLine: 'Tangerang, Indonesia',
    },
    footer: {
      localeAutoGerman: 'Locale: German (auto-detected from browser/timezone)',
      localeDefaultEnglish: 'Locale: English (primary default)',
      localeManual: 'Locale: Selected manually',
      privacyNote:
        'Zero cookies or tracking · Self-hosted fonts (DSGVO-friendly); curated repositories loaded directly from the GitHub API.',
      backToTop: 'Back to top',
    },
  },

  de: {
    meta: {
      title: 'Muhamad Nadira Fabyansyah | Netzwerk- & Systemtechnik (FiSi)',
      description:
        'Portfolio und Bewerbungsdossier von Muhamad Nadira Fabyansyah (DyraDev) für eine Ausbildung zum Fachinformatiker für Systemintegration: Fachrichtung TJKT, 1. Platz LKS ITNSA, Linux/Windows Server & Cisco.',
    },
    skipLink: 'Direkt zum Hauptinhalt',
    nav: {
      profile: 'Profil',
      track: 'Werdegang',
      stack: 'Kenntnisse',
      work: 'Projekte',
      languages: 'Sprachen',
      contact: 'Kontakt',
      menuLabel: 'Menü',
      closeMenu: 'Menü schließen',
      languageGroupLabel: 'Sprache wählen',
      themeLabel: 'Farbschema',
      themeModes: {
        system: 'System',
        light: 'Hell',
        dark: 'Dunkel',
      },
    },
    hero: {
      primaryCtaPdf: 'Lebenslauf herunterladen (PDF)',
      primaryCtaPreview: 'Lebenslauf-Vorschau öffnen',
      secondaryCta: 'Kontakt aufnehmen',
      githubCta: 'GitHub @DyraDev',
      portraitPendingLabel: 'PORTRÄT',
      portraitPendingHint: 'Bewerbungsfoto auf Anfrage verfügbar.',
      dossierLabels: {
        target: 'Ziel',
        competition: 'Wettbewerb',
        education: 'Schule & Fach',
        languages: 'Sprachen',
      },
    },
    track: {
      index: '02',
      heading: 'Nachweisbarer Werdegang',
      intro:
        'Wettbewerbe, Weiterbildungen und schulische Fachausbildung, die meine Arbeit an Systemen und Netzwerken prägen. Klappen Sie Einträge für Details und Nachweise auf.',
      expandDetails: 'Details & Nachweise',
      hideDetails: 'Details ausblenden',
      highlightsHeading: 'Schwerpunkte & Nachweise',
      attachmentsHeading: 'Dokumente & Verifizierung',
      noAttachmentsNote:
        'Zeugnisse und Nachweise sind auf Anfrage verfügbar.',
      openAttachment: 'Öffnen',
      previewCertificate: 'Vorschau',
      closeCertificate: 'Vorschau schließen',
    },
    capabilities: {
      index: '03',
      heading: 'Technische Kenntnisse',
      intro:
        'Bewusst und ehrlich getrennt in meinen Hauptfokus Infrastruktur sowie meine unterstützende Backend-Praxis, ohne künstliche Prozentbalken.',
    },
    work: {
      index: '04',
      heading: 'Projekte, FiSi-Homelab und GitHub',
      intro:
        'Technische Architekturdokumentationen, aktives FiSi-Homelab und ausgewählte Repositories live über die GitHub API.',
      tabs: {
        all: 'Alle Einträge',
        systems: 'FiSi & Systeme',
        backend: 'Backend & KI',
        github: 'Kuratierte Repos',
      },
      featuredHeading: 'Dokumentationen und aktives Homelab',
      specButtonLabel: 'Dokumentation öffnen',
      specCloseLabel: 'Dokumentation schließen',
      githubHeading: 'Kuratierte Repositories (live GitHub API)',
      githubSubnote:
        'Ausgewählte öffentliche Repositories, live von GitHub geladen.',
      viewAllGithubLabel: 'Alle Repositories auf GitHub (@DyraDev) ansehen',
      refreshButton: 'Aktualisieren',
      loadingText: 'Kuratierte Repositories werden von der GitHub API geladen...',
      errorTitle: 'GitHub API derzeit nicht erreichbar',
      errorFallbackAction: 'Verifizierten Stand laden',
      retryAction: 'Erneut versuchen',
      fallbackBanner:
        'Es wird der zuletzt verifizierte Stand angezeigt, da die Live-Abfrage der GitHub API nicht erfolgreich war.',
      emptyTitle: 'Keine Einträge für diese Ansicht',
      emptyBody: 'Wechseln Sie den Reiter, um weitere Einträge anzuzeigen.',
      resetFilterAction: 'Alle Einträge anzeigen',
      noDescription: 'Auf GitHub noch keine Beschreibung hinterlegt.',
      updatedPrefix: 'Aktualisiert',
      openRepoLabel: 'Repository öffnen',
      topicMatchedTag: 'Kuratiert',
      mermaidLoading: 'Diagramm wird erzeugt...',
      mermaidError: 'Diagramm-Syntax konnte nicht gerendert werden.',
    },
    languages: {
      index: '05',
      heading: 'Sprachkenntnisse & Deutschland-Plan',
      intro:
        'Klare und ehrliche Einschätzung meiner Sprachkenntnisse für Ausbildungsbetriebe und Projektpartner.',
    },
    contact: {
      index: '06',
      heading: 'Kontakt & Unterlagen',
      intro:
        'Offen für den Austausch mit deutschen Ausbildungsbetrieben (FiSi), Personalverantwortlichen sowie ausgewählten Netzwerk- oder Backend-Anfragen.',
      directEmailLabel: 'Direkte E-Mail',
      copyEmail: 'E-Mail kopieren',
      emailCopied: 'E-Mail-Adresse wurde kopiert.',
      cvActionPdf: 'Offiziellen Lebenslauf herunterladen (PDF)',
      cvActionPreview: 'Tabellarischen Lebenslauf (Vorschau) öffnen',
      socialHeading: 'Verifizierte Profile',
      socialPendingNote: '',
      formHeading: 'E-Mail vorbereiten',
      formNote:
        'Diese statische Seite speichert keine Formulardaten auf einem Server. Nach der Prüfung wird Ihr E-Mail-Programm vorausgefüllt an dyradeveloper@gmail.com geöffnet, inklusive Kopierfunktion.',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'Ihr Name',
      emailLabel: 'Ihre E-Mail-Adresse',
      emailPlaceholder: 'name@beispiel.de',
      topicLabel: 'Anliegen',
      topics: {
        ausbildung: 'Ausbildung FiSi (Deutschland)',
        hr: 'Recruiting / HR',
        freelance: 'Freelance Netzwerk oder Backend',
        other: 'Allgemeine Anfrage',
      },
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Ihre Nachricht, Rückfragen zur Bewerbung oder Projektbeschreibung...',
      submitButton: 'E-Mail vorbereiten',
      errorSummaryPrefix: 'Bitte prüfen Sie folgende Eingaben:',
      errors: {
        nameRequired: 'Bitte geben Sie Ihren Namen ein.',
        emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. name@beispiel.de).',
        messageRequired: 'Bitte schreiben Sie eine kurze Nachricht (mindestens 10 Zeichen).',
      },
      readyTitle: 'Nachricht ist versandbereit',
      readyBody:
        'Ihr E-Mail-Programm sollte sich mit der vorbereiteten Nachricht öffnen. Alternativ können Sie den Text direkt kopieren.',
      openMailClient: 'E-Mail-Programm öffnen',
      copyMessage: 'Nachrichtentext kopieren',
      messageCopied: 'Nachrichtentext wurde kopiert.',
      resetForm: 'Neue Nachricht verfassen',
    },
    cvModal: {
      dialogTitle: 'Tabellarischer Lebenslauf',
      subtitle:
        'Muhamad Nadira Fabyansyah · Fachrichtung TJKT (SMKN 8 Kab. Tangerang) · Bewerber Ausbildung FiSi',
      previewModeBadge: 'Web-Kurzprofil · A4-Druckansicht',
      pdfReadyBadge: 'Offizielles PDF steht zum direkten Download bereit',
      langSwitchLabel: 'Sprache im Lebenslauf',
      printButton: 'A4-Vorschau drucken',
      downloadPdfButton: 'Offizielles PDF herunterladen',
      closeButton: 'Schließen',
      sectionProfile: 'Kurzprofil',
      sectionTrack: 'Ausbildung & Erfolge',
      sectionSkills: 'Technische Kenntnisse',
      sectionProjects: 'Projekt & Aktives Homelab',
      sectionLanguages: 'Sprachkenntnisse',
      photoNote: 'Bewerbungsfoto',
      placeDateLine: 'Tangerang, Indonesien',
    },
    footer: {
      localeAutoGerman: 'Sprache: Deutsch (automatisch über Browser/Zeitzone erkannt)',
      localeDefaultEnglish: 'Sprache: Englisch (Standard)',
      localeManual: 'Sprache: Manuell gewählt',
      privacyNote:
        'Keine Cookies oder Tracker · Lokal eingebundene Schriften (DSGVO-freundlich); kuratierte Repositories live über GitHub API.',
      backToTop: 'Nach oben',
    },
  },

  id: {
    meta: {
      title: 'Muhamad Nadira Fabyansyah | Network & Systems Engineering',
      description:
        'Portofolio dan dossier Ausbildung FiSi milik Muhamad Nadira Fabyansyah (DyraDev): Jurusan TJKT/TKJ SMKN 8 Kab. Tangerang, Juara 1 LKS ITNSA, Linux/Windows Server, Cisco, dan Backend.',
    },
    skipLink: 'Langsung ke konten utama',
    nav: {
      profile: 'Profil',
      track: 'Rekam Jejak',
      stack: 'Kompetensi',
      work: 'Karya',
      languages: 'Bahasa',
      contact: 'Kontak',
      menuLabel: 'Menu',
      closeMenu: 'Tutup menu',
      languageGroupLabel: 'Pilih bahasa',
      themeLabel: 'Tema warna',
      themeModes: {
        system: 'Sistem',
        light: 'Terang',
        dark: 'Gelap',
      },
    },
    hero: {
      primaryCtaPdf: 'Unduh CV Resmi (PDF)',
      primaryCtaPreview: 'Pratinjau CV / Lebenslauf',
      secondaryCta: 'Kirim pesan',
      githubCta: 'GitHub @DyraDev',
      portraitPendingLabel: 'FOTO PROFIL',
      portraitPendingHint: 'Foto profil tersedia atas permintaan.',
      dossierLabels: {
        target: 'Fokus tujuan',
        competition: 'Kompetisi',
        education: 'Sekolah & Jurusan',
        languages: 'Bahasa',
      },
    },
    track: {
      index: '02',
      heading: 'Rekam jejak dan pencapaian nyata',
      intro:
        'Kompetisi, pelatihan intensif, dan pendidikan vokasi TJKT yang membentuk cara saya mengelola infrastruktur dan layanan. Klik tiap bagian untuk melihat rincian dan lampiran bukti.',
      expandDetails: 'Rincian & bukti',
      hideDetails: 'Sembunyikan',
      highlightsHeading: 'Ruang lingkup & poin kunci',
      attachmentsHeading: 'Dokumen & verifikasi',
      noAttachmentsNote:
        'Sertifikat dan dokumen pendukung tersedia atas permintaan.',
      openAttachment: 'Buka',
      previewCertificate: 'Pratinjau',
      closeCertificate: 'Tutup pratinjau',
    },
    capabilities: {
      index: '03',
      heading: 'Kompetensi teknis',
      intro:
        'Dipisahkan secara jujur antara fokus utama di administrasi infrastruktur dan teknologi backend yang pernah dipakai dalam proyek, tanpa bar persentase buatan.',
    },
    work: {
      index: '04',
      heading: 'Studi kasus, latihan FiSi, dan GitHub',
      intro:
        'Cetak biru arsitektur teknis, catatan latihan homelab FiSi, serta repositori publik pilihan yang diambil langsung dari GitHub.',
      tabs: {
        all: 'Semua',
        systems: 'FiSi & Sistem',
        backend: 'Backend & AI',
        github: 'GitHub Pilihan',
      },
      featuredHeading: 'Cetak biru unggulan dan latihan aktif',
      specButtonLabel: 'Baca cetak biru',
      specCloseLabel: 'Tutup cetak biru',
      githubHeading: 'Repositori terkurasi (live GitHub API)',
      githubSubnote:
        'Repositori publik pilihan yang diambil langsung dari GitHub.',
      viewAllGithubLabel: 'Lihat semua repositori di GitHub (@DyraDev)',
      refreshButton: 'Muat ulang',
      loadingText: 'Mengambil repositori terkurasi dari GitHub API...',
      errorTitle: 'GitHub API tidak dapat dijangkau',
      errorFallbackAction: 'Gunakan snapshot terverifikasi',
      retryAction: 'Coba lagi',
      fallbackBanner:
        'Menampilkan snapshot repositori terverifikasi terakhir karena permintaan live ke GitHub API gagal.',
      emptyTitle: 'Tidak ada item pada filter ini',
      emptyBody: 'Ganti tab untuk melihat daftar proyek atau cetak biru lainnya.',
      resetFilterAction: 'Tampilkan semua',
      noDescription: 'Belum ada deskripsi repositori di GitHub.',
      updatedPrefix: 'Diperbarui',
      openRepoLabel: 'Buka repositori',
      topicMatchedTag: 'Pilihan',
      mermaidLoading: 'Merender diagram...',
      mermaidError: 'Sintaks diagram gagal dirender.',
    },
    languages: {
      index: '05',
      heading: 'Bahasa dan rencana Jerman',
      intro:
        'Tingkat kemampuan bahasa yang disampaikan secara jujur agar perusahaan di Jerman maupun klien memahami kondisi saat ini.',
    },
    contact: {
      index: '06',
      heading: 'Kontak dan dossier',
      intro:
        'Terbuka untuk komunikasi dengan Ausbildungsbetriebe Jerman (FiSi), tim HR/rekrutmen, serta pekerjaan freelance jaringan atau backend.',
      directEmailLabel: 'Email langsung',
      copyEmail: 'Salin email',
      emailCopied: 'Alamat email berhasil disalin.',
      cvActionPdf: 'Unduh CV resmi (PDF)',
      cvActionPreview: 'Buka pratinjau CV / Lebenslauf',
      socialHeading: 'Profil terverifikasi',
      socialPendingNote: '',
      formHeading: 'Siapkan pesan email',
      formNote:
        'Situs statis ini tidak menyimpan data formulir di server. Mengirim formulir akan memvalidasi pesan lalu membuka aplikasi email menuju dyradeveloper@gmail.com, disertai tombol salin teks.',
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Nama Anda',
      emailLabel: 'Email Anda',
      emailPlaceholder: 'email@example.com',
      topicLabel: 'Keperluan',
      topics: {
        ausbildung: 'Ausbildung FiSi (Jerman)',
        hr: 'HR / Rekrutmen Teknis',
        freelance: 'Freelance Jaringan atau Backend',
        other: 'Pertanyaan umum',
      },
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pesan, informasi lowongan, atau ringkasan proyek di sini...',
      submitButton: 'Siapkan email',
      errorSummaryPrefix: 'Periksa kembali bagian berikut sebelum melanjutkan:',
      errors: {
        nameRequired: 'Masukkan nama Anda.',
        emailInvalid: 'Masukkan alamat email yang valid (contoh: nama@example.com).',
        messageRequired: 'Tulis pesan singkat (minimal 10 karakter).',
      },
      readyTitle: 'Pesan siap dikirim',
      readyBody:
        'Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi. Jika tidak terbuka otomatis, klik tombol di bawah atau salin teks pesan.',
      openMailClient: 'Buka aplikasi email',
      copyMessage: 'Salin teks pesan',
      messageCopied: 'Teks pesan berhasil disalin.',
      resetForm: 'Tulis pesan lain',
    },
    cvModal: {
      dialogTitle: 'Daftar Riwayat Hidup / CV',
      subtitle:
        'Muhamad Nadira Fabyansyah · Jurusan TJKT (SMKN 8 Kab. Tangerang) · Pelamar FiSi',
      previewModeBadge: 'Ringkasan Dossier Web · Format Cetak A4',
      pdfReadyBadge: 'File PDF resmi tersedia untuk diunduh langsung',
      langSwitchLabel: 'Bahasa CV',
      printButton: 'Cetak pratinjau A4',
      downloadPdfButton: 'Unduh PDF resmi',
      closeButton: 'Tutup',
      sectionProfile: 'Ringkasan Profil',
      sectionTrack: 'Pendidikan & Pencapaian',
      sectionSkills: 'Ruang Lingkup Teknis',
      sectionProjects: 'Proyek & Latihan Aktif',
      sectionLanguages: 'Kemampuan Bahasa',
      photoNote: 'Foto profil kandidat',
      placeDateLine: 'Tangerang, Indonesia',
    },
    footer: {
      localeAutoGerman: 'Bahasa: Jerman (terdeteksi otomatis dari browser/zona waktu)',
      localeDefaultEnglish: 'Bahasa: Inggris (bahasa utama)',
      localeManual: 'Bahasa: Dipilih manual',
      privacyNote:
        'Tanpa cookie atau pelacak · Font di-host lokal (ramah privasi/DSGVO); repositori pilihan diambil langsung dari GitHub API.',
      backToTop: 'Kembali ke atas',
    },
  },
};
