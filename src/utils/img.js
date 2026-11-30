/** Resolve Project 5-style `img/...` paths to public URLs (works with Vite base). */
export function assetUrl(path) {
  if (!path) {
    return ''
  }
  const cleaned = path.replace(/^\//, '')
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${cleaned}`
}
