export const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function withBase(path: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path) || /^[?#]/.test(path)) return path;
  const base = baseUrl === '/' ? '' : baseUrl.slice(0, -1);
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (base && (normalized === base || normalized.startsWith(`${base}/`))) return normalized;
  return `${base}${normalized}` || '/';
}
