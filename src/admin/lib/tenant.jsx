'use client'
// Loads the clinic (tenant) of the logged-in admin and shares it with every
// admin page through useTenant(). Also keeps tenantStore in sync and paints
// the clinic's brand colours onto the admin's CSS variables.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase, TENANT_SLUG } from './supabase'
import { setTenant } from './tenantStore'

const TenantContext = createContext(null)

export function useTenant() {
  const ctx = useContext(TenantContext)
  if (!ctx) throw new Error('useTenant() must be used inside <TenantProvider>')
  return ctx
}

export function applyBrandColors(t) {
  if (typeof document === 'undefined' || !t) return
  const root = document.documentElement
  if (t.primary_color) root.style.setProperty('--brand', t.primary_color)
  if (t.accent_color) root.style.setProperty('--accent', t.accent_color)
}

const MEMBERSHIP_KEY = 'clinic_admin_active_tenant'

// The clinic profile and doctors from the last visit (no patient data), so the
// panel opens at once and refreshes them in the background. The database still
// checks every request, so an outdated copy can't give access to anything.
const BOOT_KEY = 'clinic_admin_boot'
export function clearBootCache() {
  try { localStorage.removeItem(BOOT_KEY) } catch (_) {}
}
function saveBoot(userId, memberships, doctors) {
  try { localStorage.setItem(BOOT_KEY, JSON.stringify({ userId, memberships, doctors })) } catch (_) {}
}

function pickMembership(memberships) {
  let saved = null
  try { saved = localStorage.getItem(MEMBERSHIP_KEY) } catch (_) {}
  return memberships.find(m => m.tenant_id === saved) ||
    memberships.find(m => m.tenants.slug === TENANT_SLUG) ||
    memberships[0]
}

const EMPTY = { loading: true, fresh: false, tenant: null, role: null, memberships: [], doctors: [], error: null }

function bootState(userId) {
  try {
    const b = JSON.parse(localStorage.getItem(BOOT_KEY))
    if (b?.userId !== userId || !b.memberships?.length) return EMPTY
    const pick = pickMembership(b.memberships)
    // Pages send this clinic's id with their first requests
    setTenant(pick.tenants)
    applyBrandColors(pick.tenants)
    return { ...EMPTY, loading: false, tenant: pick.tenants, role: pick.role, memberships: b.memberships, doctors: b.doctors || [] }
  } catch (_) { return EMPTY }
}

const fetchDoctors = () => supabase.from('doctors').select('*').order('sort_order').order('name')

export function TenantProvider({ userId, children, fallback, noTenant }) {
  const [state, setState] = useState(() => bootState(userId))

  const load = useCallback(async () => {
    // Asked together to save a round trip
    const [{ data, error }, firstDoctors] = await Promise.all([
      supabase.from('tenant_members').select('role, tenant_id, tenants(*)').eq('user_id', userId),
      fetchDoctors(),
    ])
    if (error) { setState(s => ({ ...s, loading: false, error: error.message })); return }

    const memberships = (data || []).filter(m => m.tenants)
    if (memberships.length === 0) { setTenant(null); clearBootCache(); setState({ ...EMPTY, loading: false, fresh: true }); return }

    const pick = pickMembership(memberships)

    setTenant(pick.tenants)
    applyBrandColors(pick.tenants)
    // With several clinics the first answer may be for another one: ask again
    const docRes = memberships.length === 1 && !firstDoctors.error ? firstDoctors : await fetchDoctors()
    const doctors = docRes.data || []
    saveBoot(userId, memberships, doctors)
    setState({ loading: false, fresh: true, tenant: pick.tenants, role: pick.role, memberships, doctors, error: null })
  }, [userId])

  useEffect(() => { load() }, [load])

  const switchTenant = useCallback((tenantId) => {
    try { localStorage.setItem(MEMBERSHIP_KEY, tenantId) } catch (_) {}
    window.location.reload()
  }, [])

  const refreshDoctors = useCallback(async () => {
    const { data } = await fetchDoctors()
    setState(s => ({ ...s, doctors: data || [] }))
  }, [])

  const refreshTenant = useCallback(async () => {
    if (!state.tenant) return
    const { data } = await supabase.from('tenants').select('*').eq('id', state.tenant.id).single()
    if (data) { setTenant(data); applyBrandColors(data); setState(s => ({ ...s, tenant: data })) }
  }, [state.tenant])

  if (state.loading) return fallback ?? null
  if (state.error && !state.tenant) return <div style={{ padding: 40, fontFamily: 'var(--font-body)' }}>Could not load clinic: {state.error}</div>
  if (!state.tenant) return noTenant ?? null

  const value = {
    tenant: state.tenant,
    // false while the clinic shown is still last visit's copy
    fresh: state.fresh,
    loadError: state.error,
    role: state.role,
    isAdmin: state.role === 'owner' || state.role === 'admin',
    memberships: state.memberships,
    doctors: state.doctors,
    activeDoctors: state.doctors.filter(d => d.active),
    switchTenant,
    refreshDoctors,
    refreshTenant,
  }
  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>
}
