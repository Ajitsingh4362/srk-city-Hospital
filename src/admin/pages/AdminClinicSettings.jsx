// Clinic profile used everywhere the clinic is named: login screen, sidebar,
// WhatsApp messages, PDF letterhead, patient portal. Plus the UPI ID for
// portal payments and the optional WhatsApp service address.
// Only the clinic's owner/admin logins can open this page (RLS enforces it).
import { useEffect, useState } from 'react'
import { supabase, tenantPath } from '../lib/supabase'
import { useTenant } from '../lib/tenant'

const PROFILE_FIELDS = ['name', 'name_hi', 'short_name', 'tagline', 'address', 'whatsapp', 'email', 'website', 'logo_url', 'primary_color', 'accent_color', 'notifier_url']

export default function AdminClinicSettings() {
  const { tenant, refreshTenant } = useTenant()
  const [form, setForm] = useState(() => ({
    ...Object.fromEntries(PROFILE_FIELDS.map(k => [k, tenant[k] || ''])),
    phones: (tenant.phones || []).join(', '),
  }))
  const [secrets, setSecrets] = useState({ upi_id: '', upi_payee: '' })
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    supabase.from('tenant_secrets').select('upi_id, upi_payee').eq('tenant_id', tenant.id).maybeSingle()
      .then(({ data }) => { if (data) setSecrets({ upi_id: data.upi_id || '', upi_payee: data.upi_payee || '' }) })
  }, [tenant.id])

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function uploadLogo(e) {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const ext = file.name.split('.').pop()
    const path = tenantPath(`logo-${Date.now()}.${ext}`)
    const { error } = await supabase.storage.from('clinic-assets').upload(path, file)
    if (error) alert('Upload failed: ' + error.message)
    else setF('logo_url', supabase.storage.from('clinic-assets').getPublicUrl(path).data.publicUrl)
    setUploading(false)
  }

  async function save() {
    if (!form.name.trim()) { alert('Clinic name is required'); return }
    setSaving(true)
    const profile = Object.fromEntries(PROFILE_FIELDS.map(k => [k, String(form[k] || '').trim() || null]))
    profile.name = form.name.trim()
    profile.primary_color = form.primary_color || '#0f2557'
    profile.accent_color = form.accent_color || '#e8701a'
    profile.whatsapp = profile.whatsapp ? profile.whatsapp.replace(/\D/g, '') : null
    profile.phones = form.phones.split(',').map(p => p.replace(/[^\d-]/g, '')).filter(Boolean)
    const { error } = await supabase.from('tenants').update(profile).eq('id', tenant.id)
    if (error) { setSaving(false); alert('Could not save clinic profile: ' + error.message); return }
    const { error: secErr } = await supabase.from('tenant_secrets').upsert({
      tenant_id: tenant.id, upi_id: secrets.upi_id.trim() || null, upi_payee: secrets.upi_payee.trim() || null, updated_at: new Date().toISOString(),
    })
    setSaving(false)
    if (secErr) { alert('Profile saved, but the UPI details could not be saved: ' + secErr.message); return }
    await refreshTenant()
    setMsg('Saved ✓')
    setTimeout(() => setMsg(''), 2000)
  }

  const field = (label, key, props = {}) => (
    <div className="admin-field">
      <label>{label}</label>
      <input value={form[key] || ''} onChange={e => setF(key, e.target.value)} {...props} />
    </div>
  )

  return (
    <div className="admin-panel">
      <div className="admin-panel-header">
        <h1>Clinic Settings</h1>
        <div className="admin-editor-actions">
          {msg && <span className="admin-save-msg">{msg}</span>}
          <button className="admin-btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
      <p className="admin-settings-desc">
        These details appear on the admin panel, WhatsApp messages, prescription &amp; bill PDFs and the patient dashboard.
        Patient IDs of this clinic start with <strong>{tenant.code_prefix}-P-</strong> and bills with <strong>{tenant.code_prefix}-INV-</strong>.
      </p>

      <div className="admin-settings-card" style={{ maxWidth: '100%', marginBottom: '24px' }}>
        <div className="admin-form-grid">
          {field('Clinic / hospital name', 'name')}
          {field('Name in Hindi (for WhatsApp messages)', 'name_hi', { placeholder: 'एसआरके सिटी हॉस्पिटल' })}
          {field('Short name (sidebar, mobile)', 'short_name')}
          {field('Tagline (under the name on PDFs)', 'tagline', { placeholder: 'Estd. 2015 · Sitamarhi, Bihar' })}
        </div>
        {field('Address (one line, printed on PDFs)', 'address')}
        <div className="admin-form-grid">
          {field('Phone numbers (comma separated)', 'phones', { placeholder: '7970786440, 9472026402' })}
          {field('WhatsApp number', 'whatsapp', { placeholder: '917970786440' })}
          {field('Email', 'email', { type: 'email' })}
          {field('Website', 'website', { placeholder: 'https://www.example.in' })}
        </div>

        <div className="admin-field">
          <label>Logo</label>
          <div className="admin-cover-row">
            {form.logo_url && (
              <div className="admin-cover-preview-wrap">
                <img src={form.logo_url} alt="Logo" style={{ background: '#fff' }} />
              </div>
            )}
            <label className="admin-file-btn">
              {uploading ? 'Uploading...' : 'Upload logo'}
              <input type="file" accept="image/png,image/jpeg" hidden onChange={uploadLogo} />
            </label>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>PNG or JPG, square works best</span>
          </div>
        </div>

        <div className="admin-form-grid">
          <div className="admin-field">
            <label>Brand colour</label>
            <input type="color" value={form.primary_color || '#0f2557'} onChange={e => setF('primary_color', e.target.value)} style={{ height: '44px', padding: '4px' }} />
          </div>
          <div className="admin-field">
            <label>Accent colour</label>
            <input type="color" value={form.accent_color || '#e8701a'} onChange={e => setF('accent_color', e.target.value)} style={{ height: '44px', padding: '4px' }} />
          </div>
        </div>
      </div>

      <div className="admin-settings-card" style={{ maxWidth: '100%', marginBottom: '24px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--navy-800)', marginBottom: '6px' }}>UPI payments (patient dashboard)</h3>
        <p className="admin-settings-desc">Patients can pay their due amount from the dashboard by UPI. The UPI ID is never shown on the website.</p>
        <div className="admin-form-grid">
          <div className="admin-field">
            <label>UPI ID</label>
            <input value={secrets.upi_id} onChange={e => setSecrets(s => ({ ...s, upi_id: e.target.value }))} placeholder="hospital@oksbi" />
          </div>
          <div className="admin-field">
            <label>Name on the UPI account</label>
            <input value={secrets.upi_payee} onChange={e => setSecrets(s => ({ ...s, upi_payee: e.target.value }))} />
          </div>
        </div>
      </div>

      <div className="admin-settings-card" style={{ maxWidth: '100%' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--navy-800)', marginBottom: '6px' }}>Automatic WhatsApp (optional)</h3>
        <p className="admin-settings-desc">
          Address of this clinic&apos;s WhatsApp notifier service. Leave empty to send messages by opening WhatsApp with the text typed.
        </p>
        {field('Notifier service URL', 'notifier_url', { placeholder: 'https://your-whatsapp-service.onrender.com' })}
      </div>
    </div>
  )
}
