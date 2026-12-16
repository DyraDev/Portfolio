export type Locale = 'en' | 'de' | 'id';

export type LocalizedText = Record<Locale, string>;

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface GithubRepoItem {
  id: number;
  full_name: string;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  topics?: string[];
  updated_at: string;
}

export interface TrackAttachment {
  id: string;
  kind: 'certificate' | 'document' | 'link';
  label: LocalizedText;
  /** Local path under /public/certificates/... or external https:// verification URL */
  url: string;
  issuer?: string;
  issuedDate?: string;
}

export interface TrackMilestone {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  tag: LocalizedText;
  detail: LocalizedText;
  highlights: Record<Locale, string[]>;
  attachments: TrackAttachment[];
}

export interface CapabilityGroup {
  id: string;
  label: LocalizedText;
  items: string[];
  note: LocalizedText;
}

export type CefrStageCode = 'A1.1' | 'A2' | 'B1' | 'B2';

export interface LanguageEntry {
  id: string;
  name: LocalizedText;
  level: LocalizedText;
  detail: LocalizedText;
}

export interface CefrStage {
  code: CefrStageCode;
  caption: LocalizedText;
}

export type WorkCategory = 'systems' | 'backend';

export interface WorkEntry {
  id: string;
  order: number;
  category: WorkCategory;
  status: LocalizedText;
  badge: LocalizedText;
  title: LocalizedText;
  context: LocalizedText;
  summary: LocalizedText;
  stack: string[];
  repoUrl?: string;
  repoLabel?: LocalizedText;
  honestNote?: LocalizedText;
  markdownByLocale: Record<Locale, string>;
}
