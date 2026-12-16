/**
 * Resolves local public asset paths (e.g. '/me.webp', '/certificates/cc-25.pdf')
 * against Vite's BASE_URL so deployments work both at root ('/') and subpaths.
 */
export function resolveAssetUrl(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) return '';
  if (/^(https?:|mailto:|tel:|data:)/i.test(trimmed)) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;
  return `${normalizedBase}${normalizedPath}`;
}
