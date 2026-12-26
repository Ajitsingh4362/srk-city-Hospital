// backup.js
// A copy of all of the hospital's records every night, so a wrong delete or a
// bug can be undone. The file (<date>.json.gz) goes to the private
// patient-documents bucket, folder <clinic id>/backups/, which only this
// hospital's admin logins can open. It is read back and counted after saving.
//
// Kept: the last 30 days and the first backup of each of the last 12 months.
// Not inside: the uploaded files themselves (X-rays, photos), only their list,
// and passwords / the WhatsApp session. To put records back, see
// scripts/backup/restore-sql.mjs.

const zlib = require('zlib')

const BUCKET = 'patient-documents'
// Parents before children, as a restore needs them. They are read the other way
// round, so a record added meanwhile can't be missing its parent.
const TABLES = [
  'tenants', 'doctors', 'patients', 'patient_medical_history', 'patient_consultations', 'patient_invoices',
  'patient_invoice_payments', 'patient_documents', 'patient_notes', 'appointments', 'old_patients',
  'prescription_templates', 'admin_notes', 'testimonials', 'faqs', 'gallery_categories', 'gallery',
  'blog_categories', 'blog_posts', 'popup_settings',
]
const ONE_ROW = new Set(['tenants', 'admin_notes', 'popup_settings']) // no id column to page by, or one row
const PAGE = 500

function createBackup({ supabase, db, tenantId, ensureSignedIn, claimNotificationSlot, releaseNotificationSlot, todayIST, hourIST }) {
  const files = () => db.storage.from(BUCKET)
  const folder = `${tenantId}/backups`
  const store = () => supabase.from('whatsapp_auth')

  async function readTable(table) {
    if (ONE_ROW.has(table)) {
      const { data, error } = table === 'tenants'
        ? await db.from('tenants').select('*').eq('id', tenantId)
        : await supabase.from(table).select('*')
      if (error) throw new Error(`${table}: ${error.message}`)
      return data
    }
    const rows = []
    for (;;) {
      let query = supabase.from(table).select('*').order('id').limit(PAGE)
      if (rows.length) query = query.gt('id', rows[rows.length - 1].id)
      const { data, error } = await query
      if (error) throw new Error(`${table}: ${error.message}`)
      rows.push(...data)
      if (data.length < PAGE) return rows
    }
  }

  const status = async () => {
    const { data, error } = await store().select('value').eq('key', 'backup-status').maybeSingle()
    if (error) throw new Error(error.message)
    return data?.value || null
  }
  const saveStatus = async (change) => {
    const value = { ...(await status()), ...change }
    const { error } = await store().upsert({ key: 'backup-status', value, updated_at: new Date().toISOString() })
    if (error) throw new Error(error.message)
  }

  async function prune() {
    const { data, error } = await files().list(folder, { limit: 1000, sortBy: { column: 'name', order: 'desc' } })
    if (error) throw new Error(error.message)
    const names = (data || []).map((f) => f.name).filter((n) => /^\d{4}-\d\d-\d\d\.json\.gz$/.test(n)).sort().reverse()
    const firstOfMonth = new Map(names.map((n) => [n.slice(0, 7), n])) // newest first, so the month's oldest wins
    const keep = new Set([...names.slice(0, 30), ...[...firstOfMonth.values()].slice(0, 12)])
    const old = names.filter((n) => !keep.has(n)).map((n) => `${folder}/${n}`)
    if (old.length) {
      const gone = await files().remove(old)
      if (gone.error) throw new Error(gone.error.message)
    }
  }

  let running = null
  function run() {
    running = running || backUp().finally(() => { running = null })
    return running
  }
  async function backUp() {
    await ensureSignedIn()
    const tables = {}
    for (const table of [...TABLES].reverse()) tables[table] = await readTable(table)
    // An empty answer means the login lost its access, not that the clinic is gone
    if (tables.tenants.length !== 1) throw new Error('the hospital\'s records could not be read')
    const counts = Object.fromEntries(TABLES.map((t) => [t, tables[t].length]))
    const at = new Date().toISOString()
    const file = zlib.gzipSync(JSON.stringify({ format: 1, tenant: tenantId, at, counts, tables: Object.fromEntries(TABLES.map((t) => [t, tables[t]])) }))

    const path = `${folder}/${todayIST()}.json.gz`
    const up = await files().upload(path, file, { contentType: 'application/gzip', upsert: true, cacheControl: '0' })
    if (up.error) throw new Error(`could not be saved: ${up.error.message}`)
    const back = await files().download(path)
    if (back.error) throw new Error(`could not be read back: ${back.error.message}`)
    const copy = Buffer.from(await back.data.arrayBuffer())
    if (!copy.equals(file)) throw new Error('the saved copy is not complete')

    await saveStatus({ at, size: file.length, counts, error: null, failedAt: null })
    await prune().catch((err) => console.error('Backup: old copies not removed:', err.message))
    console.log(`Backup saved: ${file.length} bytes, ${counts.patients} patients`)
    return { at, size: file.length, counts }
  }

  async function runAndNote() {
    try { return await run() } catch (err) {
      console.error('Backup failed:', err.message)
      await saveStatus({ error: err.message, failedAt: new Date().toISOString() }).catch(() => {})
      throw err
    }
  }

  // Called every 15 minutes: once a night from 2 AM, or later if the service was
  // down then. A failed one is tried again the next time.
  async function nightly() {
    if (hourIST() < 2) return
    await ensureSignedIn()
    const slot = ['job', 'backup', 'daily_job', todayIST()]
    if (!(await claimNotificationSlot(...slot))) return
    try { await runAndNote() } catch (_) { await releaseNotificationSlot(...slot) }
  }

  function routes(app, { requireMember, limiter }) {
    const adminOnly = (req, res, next) => (['owner', 'admin'].includes(req.memberRole) ? next()
      : res.status(403).json({ ok: false, error: 'Only an admin can do this.' }))
    app.get('/backup/status', limiter, requireMember, adminOnly, async (req, res) => {
      try { res.json({ ok: true, status: await status() }) } catch (err) { res.status(500).json({ ok: false, error: err.message }) }
    })
    app.post('/backup/run', limiter, requireMember, adminOnly, async (req, res) => {
      try { res.json({ ok: true, status: await runAndNote() }) } catch (err) { res.status(500).json({ ok: false, error: `Backup failed: ${err.message}` }) }
    })
  }

  return { nightly, routes, run }
}

module.exports = { createBackup, TABLES }
