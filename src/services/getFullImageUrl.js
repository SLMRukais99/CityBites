export function getFullImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  // VITE_API_BASE should be like: http://localhost:4000/api
  const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';
  const host = apiBase.replace(/\/api$/, ''); // -> http://localhost:4000
  return `${host}${path}`;
}