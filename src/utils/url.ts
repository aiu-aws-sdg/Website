export function withBase(path: string): string {
  if (!path || /^(?:https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!base) return path;
  if (path === '/') return `${base}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === base || normalized.startsWith(`${base}/`)) return normalized;
  return `${base}${normalized}`;
}
