// Sending WhatsApp messages from the admin panel.
//
// Each clinic can run its own WhatsApp notifier service (tenants.notifier_url,
// set in Clinic Settings). When it is set, messages go out automatically from
// the clinic's number. When it isn't (or the service fails), the admin's
// WhatsApp opens with the message already typed: one tap on Send.
import { supabase } from './supabase'
import { getTenant } from './tenantStore'

export const notifierUrl = () => (getTenant()?.notifier_url || '').replace(/\/$/, '')
export const hasNotifier = () => Boolean(notifierUrl())

// "98765 43210" / "+91-9876543210" -> "919876543210"
export function cleanPhone(phone) {
  let p = (phone || '').replace(/[^\d]/g, '')
  if (p.length === 10) p = '91' + p
  return p
}

export function waLink(phone, message) {
  const p = cleanPhone(phone)
  return `https://wa.me/${p}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export function openWhatsApp(phone, message) {
  window.open(waLink(phone, message), '_blank', 'noopener')
}

// Headers for calls to the notifier: the admin's Supabase login token, renewed
// first if it expires within a minute. The service acts only for a logged-in
// admin of this clinic.
export async function notifierHeaders({ forceRefresh = false } = {}) {
  let { data } = await supabase.auth.getSession()
  let session = data?.session
  const expiresSoon = session?.expires_at && session.expires_at * 1000 - Date.now() < 60 * 1000
  if (session && (forceRefresh || expiresSoon)) {
    const refreshed = await supabase.auth.refreshSession()
    if (refreshed.data?.session) session = refreshed.data.session
  }
  const headers = { 'Content-Type': 'application/json' }
  if (session?.access_token) headers.Authorization = `Bearer ${session.access_token}`
  const t = getTenant()
  if (t?.id) headers['X-Tenant-Id'] = t.id
  return headers
}

// fetch() to the notifier as the logged-in admin; retries once on 401.
export async function notifierFetch(path, options = {}) {
  const base = notifierUrl()
  if (!base) throw new Error('WhatsApp service is not set up for this clinic')
  const url = path.startsWith('http') ? path : `${base}${path}`
  let res = await fetch(url, { ...options, headers: { ...(options.headers || {}), ...(await notifierHeaders()) } })
  if (res.status === 401) {
    res = await fetch(url, { ...options, headers: { ...(options.headers || {}), ...(await notifierHeaders({ forceRefresh: true })) } })
  }
  return res
}

/**
 * Send a WhatsApp message to a patient.
 * Without a notifier the WhatsApp tab opens synchronously (so the browser
 * doesn't block it as a popup) — call this directly from the click handler,
 * before any other await, when possible.
 * @returns {Promise<{ok: boolean, via: 'notifier'|'link', error?: string}>}
 */
export async function sendWhatsApp({ number, message, type = 'manual', name, ...extra }) {
  const phone = cleanPhone(number)
  if (!phone || phone.length < 12) return { ok: false, via: 'link', error: `Invalid phone number: "${number}"` }

  if (!hasNotifier()) {
    openWhatsApp(phone, message)
    return { ok: true, via: 'link' }
  }
  try {
    const res = await notifierFetch('/notify', {
      method: 'POST',
      body: JSON.stringify({ number: phone, message, type, name, ...extra }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.ok === false) throw new Error(data.error || `HTTP ${res.status}`)
    return { ok: true, via: 'notifier' }
  } catch (err) {
    console.warn('Notifier failed, falling back to wa.me link:', err)
    openWhatsApp(phone, message)
    return { ok: true, via: 'link', error: err.message }
  }
}

/**
 * Share a PDF on WhatsApp: the phone's share sheet (mobile), otherwise
 * download the PDF and open WhatsApp with the message typed.
 */
export async function sendWhatsAppDocument({ number, message, blob, filename }) {
  const file = new File([blob], filename, { type: blob.type || 'application/pdf' })
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: message })
      return { ok: true, via: 'share' }
    } catch (_) { /* user cancelled: fall through */ }
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
  openWhatsApp(number, message)
  return { ok: true, via: 'link' }
}
