// Small, long-cached version of a logo for on-screen use (the original can be
// hundreds of KB). PDFs keep using the original. Other hosts are left as they are.
export function smallImage(url, width = 256) {
  const ok = url && (url.startsWith('/') || /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\//.test(url))
  return ok ? `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75` : url
}
