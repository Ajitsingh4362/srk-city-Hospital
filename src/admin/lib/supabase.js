import { createClient } from '@supabase/supabase-js'
import { getTenant } from './tenantStore'
import { netFetch } from './net'

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
// The clinic this deployment serves (public website, patient portal, and the
// default clinic for an admin who belongs to several).
export const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG || ''

export const isConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

// Every database request carries the active clinic in 'x-tenant-id'. The
// database only honours it when the logged-in user really belongs to that
// clinic (see current_tenant_id() in supabase/migrations).
function tenantFetch(input, init = {}) {
  const t = getTenant()
  if (!t?.id) return netFetch(input, init)
  const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined))
  headers.set('x-tenant-id', t.id)
  return netFetch(input, { ...init, headers })
}

export const supabase = createClient(
  SUPABASE_URL || 'https://not-configured.supabase.co',
  SUPABASE_ANON_KEY || 'not-configured',
  {
    auth: { storageKey: 'clinic-admin-auth' },
    global: { fetch: tenantFetch },
  },
)

// Storage paths always start with the clinic's id (storage policies check it)
export function tenantPath(...parts) {
  const t = getTenant()
  if (!t?.id) throw new Error('Clinic not loaded yet')
  return [t.id, ...parts].join('/')
}
