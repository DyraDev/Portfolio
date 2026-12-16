import type { Locale, LocalizedText, WorkCategory, WorkEntry } from '../types';

const rawModules = import.meta.glob('./*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: normalized.trim() };
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    const value = trimmed.slice(colonIdx + 1).trim();
    meta[key] = value;
  }

  return { meta, body: match[2].trim() };
}

function readLocalized(
  meta: Record<string, string>,
  baseKey: string,
  fallback = ''
): LocalizedText {
  const en = meta[`${baseKey}_en`] || meta[baseKey] || fallback;
  const de = meta[`${baseKey}_de`] || en;
  const id = meta[`${baseKey}_id`] || en;
  return { en, de, id };
}

function splitLocalizedMarkdown(body: string): Record<Locale, string> {
  const markerRegex = /<!--\s*lang:(en|de|id)\s*-->/g;
  const matches = [...body.matchAll(markerRegex)];

  if (matches.length === 0) {
    return { en: body, de: body, id: body };
  }

  const sections: Partial<Record<Locale, string>> = {};
  for (let i = 0; i < matches.length; i += 1) {
    const current = matches[i];
    const lang = current[1] as Locale;
    const start = (current.index ?? 0) + current[0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? body.length) : body.length;
    sections[lang] = body.slice(start, end).trim();
  }

  const en = sections.en || sections.de || sections.id || body;
  return {
    en,
    de: sections.de || en,
    id: sections.id || en,
  };
}

function parseWorkDocument(filePath: string, raw: string): WorkEntry {
  const { meta, body } = parseFrontmatter(raw);
  const slug = filePath.replace(/^.*\//, '').replace(/\.md$/, '');
  const category: WorkCategory = meta.category === 'backend' ? 'backend' : 'systems';
  const order = Number.parseInt(meta.order || '99', 10) || 99;
  const stack = (meta.stack || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const hasHonestNote = Boolean(
    meta.honestNote_en || meta.honestNote_de || meta.honestNote_id || meta.honestNote
  );
  const hasRepoLabel = Boolean(
    meta.repoLabel_en || meta.repoLabel_de || meta.repoLabel_id || meta.repoLabel
  );

  return {
    id: meta.id || slug,
    order,
    category,
    status: readLocalized(meta, 'status', 'Active'),
    badge: readLocalized(meta, 'badge', 'TECHNICAL BLUEPRINT'),
    title: readLocalized(meta, 'title', slug),
    context: readLocalized(meta, 'context', ''),
    summary: readLocalized(meta, 'summary', ''),
    stack,
    repoUrl: meta.repoUrl || undefined,
    repoLabel: hasRepoLabel ? readLocalized(meta, 'repoLabel') : undefined,
    honestNote: hasHonestNote ? readLocalized(meta, 'honestNote') : undefined,
    markdownByLocale: splitLocalizedMarkdown(body),
  };
}

export const WORK_ENTRIES: WorkEntry[] = Object.entries(rawModules)
  .map(([path, raw]) => parseWorkDocument(path, raw))
  .sort((a, b) => a.order - b.order);
