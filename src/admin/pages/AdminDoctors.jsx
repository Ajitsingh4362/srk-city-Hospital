// Doctors of this clinic. Picked on each consultation; the consulting doctor's
// name, degree and qualifications print on the prescription / report PDF.
// Same layout as the Old Patients page.
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useTenant } from '../lib/tenant'
import { presets } from '../lib/presets'

const emptyForm = { name: '', degree: '', qualifications: '', department: '', registration_no: '', phone: '', active: true, sort_order: 0 }

export default function AdminDoctors() {
  const { doctors, refreshDoctors } = useTenant()
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const departments = presets().departments

  function openAdd() {
    setEditId(null)
    setForm({ ...emptyForm, sort_order: doctors.length })
    setShowForm(true)
  }

  function openEdit(d) {
    setEditId(d.id)
    setForm({
      name: d.name || '', degree: d.degree || '', qualifications: (d.qualifications || []).join('\n'),
      department: d.department || '', registration_no: d.registration_no || '', phone: d.phone || '',
      active: d.active !== false, sort_order: d.sort_order || 0,
    })
    setShowForm(true)
  }

  async function save() {
    if (!form.name.trim()) { alert('Doctor name is required'); return }
    setSaving(true)
    const payload = {
      name: form.name.trim(),
      degree: form.degree.trim() || null,
      qualifications: form.qualifications.split('\n').map(s => s.trim()).filter(Boolean),
      department: form.department || null,
      registration_no: form.registration_no.trim() || null,
      phone: form.phone.trim() || null,
      active: form.active,
      sort_order: parseInt(form.sort_order, 10) || 0,
    }
    const { error } = editId
      ? await supabase.from('doctors').update(payload).eq('id', editId)
      : await supabase.from('doctors').insert(payload)
    setSaving(false)
    if (error) { alert('Could not save: ' + error.message); return }
    setShowForm(false)
    refreshDoctors()
  }

  async function deleteDoctor(d) {
    if (!confirm(`Delete ${d.name}? Their past consultations stay, without the doctor's name. To keep the name on old records, mark the doctor inactive instead.`)) return
    const { error } = await supabase.from('doctors').delete().eq('id', d.id)
    if (error) { alert('Could not delete: ' + error.message); return }
    refreshDoctors()
  }

  return (
    <div className="admin-panel">
      <div className="admin-panel-header">
        <h1>Doctors</h1>
        <button className="admin-btn-primary" onClick={openAdd}>+ Add Doctor</button>
      </div>
      <p className="admin-settings-desc">
        Doctors are chosen on each consultation. The consulting doctor&apos;s name, degree and qualifications are printed on the prescription PDF and named in the WhatsApp prescription.
      </p>

      {doctors.length === 0 ? (
        <p className="admin-empty">No doctors added yet.</p>
      ) : (
        <div style={{ background: 'var(--white)', border: '1px solid rgba(15,39,68,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
          {doctors.map((d, i) => (
            <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '14px 20px', borderBottom: i < doctors.length - 1 ? '1px solid rgba(15,39,68,0.06)' : 'none', flexWrap: 'wrap', opacity: d.active ? 1 : 0.55 }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--navy-800)', color: 'var(--gold-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 600, flexShrink: 0 }}>
                {(d.name || '?').replace(/^Dr\.?\s*/i, '')[0]?.toUpperCase()}
              </div>
              <div style={{ flex: 1, minWidth: '180px' }}>
                <p style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--navy-800)', margin: 0, fontFamily: 'var(--font-body)' }}>
                  {d.name} {!d.active && <span className="admin-badge admin-badge-cancelled" style={{ marginLeft: '6px' }}>Inactive</span>}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '3px 0 0', fontFamily: 'var(--font-body)' }}>
                  {[d.degree, d.department, d.registration_no ? `Reg. ${d.registration_no}` : ''].filter(Boolean).join(' · ') || '—'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="admin-btn-outline admin-btn-sm" onClick={() => openEdit(d)}>Edit</button>
                <button className="admin-btn-danger admin-btn-sm" onClick={() => deleteDoctor(d)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(5,12,23,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }} onClick={() => setShowForm(false)}>
          <div style={{ background: 'var(--white)', borderRadius: '4px', padding: '28px', width: '100%', maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--navy-800)', marginBottom: '18px' }}>{editId ? 'Edit Doctor' : 'Add Doctor'}</h2>

            <label style={labelStyle}>Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} placeholder="Dr. Full Name" />

            <label style={labelStyle}>Degree (one line, printed under the name)</label>
            <input value={form.degree} onChange={e => setForm({ ...form, degree: e.target.value })} style={inputStyle} placeholder="MBBS, MS (General Surgery)" />

            <label style={labelStyle}>Department</label>
            <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} style={inputStyle}>
              <option value="">Select...</option>
              {departments.map(dep => <option key={dep}>{dep}</option>)}
            </select>

            <label style={labelStyle}>Qualifications / experience (one per line, max 4 printed)</label>
            <textarea rows={4} value={form.qualifications} onChange={e => setForm({ ...form, qualifications: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} placeholder={'MBBS (DMCH, Darbhanga)\nDA (PMCH, Patna)'} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={labelStyle}>Registration No.</label>
                <input value={form.registration_no} onChange={e => setForm({ ...form, registration_no: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'end' }}>
              <div>
                <label style={labelStyle}>Order on letterhead</label>
                <input type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: e.target.value })} style={inputStyle} />
              </div>
              <label className="admin-checkbox" style={{ marginBottom: '10px' }}>
                <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} /> Active (shown in consultation)
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button className="admin-btn-primary" style={{ flex: 1 }} onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
              <button className="admin-btn-outline" style={{ flex: 1 }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const labelStyle = { display: 'block', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', margin: '12px 0 5px', fontFamily: 'var(--font-body)' }
const inputStyle = { width: '100%', padding: '10px 12px', border: '1px solid rgba(15,39,68,0.15)', borderRadius: '2px', fontSize: '0.9rem', fontFamily: 'var(--font-body)', outline: 'none', background: 'var(--white)' }
