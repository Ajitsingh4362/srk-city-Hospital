// The clinic (tenant) the admin panel / patient portal is working for.
//
// TenantProvider (tenant.jsx) fills this once the login's clinic is known.
// Plain modules — WhatsApp message builders, PDF letterheads, the Supabase
// fetch wrapper — read it with getTenant(), so their call signatures stay
// the same as in a single-clinic app.

let current = null
const listeners = new Set()

export function setTenant(t) {
  current = t
  listeners.forEach(fn => fn(t))
}

export function getTenant() {
  return current
}

export function onTenantChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// Convenience getters with safe fallbacks
export const clinicName = () => current?.name || 'Clinic'
export const clinicNameHi = () => current?.name_hi || current?.name || 'क्लिनिक'
export const clinicShortName = () => current?.short_name || current?.name || 'Clinic'
export const clinicKind = () => current?.kind || 'hospital'
export const clinicSite = () => {
  const w = current?.website || (typeof window !== 'undefined' ? window.location.origin : '')
  return w.replace(/^https?:\/\//, '').replace(/\/$/, '')
}
export const clinicSiteUrl = () => {
  const w = current?.website || (typeof window !== 'undefined' ? window.location.origin : '')
  return /^https?:\/\//.test(w) ? w.replace(/\/$/, '') : `https://${w.replace(/\/$/, '')}`
}
export const portalLoginUrl = () => `${clinicSiteUrl()}/patient-login`
export const clinicLogo = () => current?.logo_url || '/images/logo.png'
