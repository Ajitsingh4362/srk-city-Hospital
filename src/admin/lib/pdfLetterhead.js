import { getTenant, clinicSite, clinicSiteUrl, portalLoginUrl } from './tenantStore'
import { presets } from './presets'

// Shared letterhead for the clinic's PDFs (patient report, invoice), in the
// style of the printed prescription pad: logo + clinic name, tagline pill,
// the consulting doctor(s) with degrees, contact box, address, and a footer
// band in the clinic's colour. English only: jsPDF's built-in fonts can't shape Hindi.

export const W = 210
export const H = 297
export const M = 12
export const FOOT_TOP = H - 17 // the indigo footer band starts here

// Colours: INDIGO follows the clinic's primary colour, GOLD its accent
// (set by loadJsPDF() before every PDF; ES module exports are live bindings).
export let INDIGO = [57, 63, 151]
export const TEAL = [29, 107, 101]
export let GOLD = [226, 167, 46]
export const INK = [31, 35, 64]
export const MUTED = [95, 100, 120]
export const LINE = [170, 176, 196]
export const WHITE = [255, 255, 255]
export const TINT = [238, 246, 245]

// Clinic details come from the active clinic (tenants row)
const T = () => getTenant() || {}
const phones = () => {
  const t = T()
  const list = (t.phones || []).filter(Boolean)
  const wa = t.whatsapp ? String(t.whatsapp).replace(/^91(?=\d{10}$)/, '') : ''
  return { call: list[0] || wa || '', whatsapp: wa || list[1] || list[0] || '' }
}
export const clinicSiteText = () => clinicSite()
const hexToRgb = (hex, fallback) => {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || '')
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : fallback
}

// Doctors printed on the letterhead: the consulting doctor first (if any),
// then the clinic's other active doctors, at most two columns.
// doctors: rows of the doctors table; firstId: the consulting doctor's id.
export function letterheadDoctors(doctors = [], firstId = null) {
  const active = (doctors || []).filter(d => d.active !== false)
  const first = active.find(d => d.id === firstId)
  const list = first ? [first, ...active.filter(d => d.id !== firstId)] : active
  return list.slice(0, 2).map(d => ({
    name: d.name,
    degree: [d.degree, d.department].filter(Boolean).join('  ·  '),
    lines: [...(d.qualifications || []), d.registration_no ? `Reg. No. ${d.registration_no}` : ''].filter(Boolean),
  }))
}

export const fmtDate = (d, opts = { day: '2-digit', month: 'short', year: 'numeric' }) =>
  d ? new Date(d).toLocaleDateString('en-IN', opts) : ''

export async function loadJsPDF() {
  INDIGO = hexToRgb(T().primary_color, [57, 63, 151])
  GOLD = hexToRgb(T().accent_color, [226, 167, 46])
  if (!window.jspdf) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
      script.onload = resolve
      script.onerror = reject
      document.head.appendChild(script)
    })
  }
  return window.jspdf.jsPDF
}

export async function loadImage(url) {
  try {
    const blob = await (await fetch(url)).blob()
    return await new Promise((res) => {
      const r = new FileReader()
      r.onload = () => res(r.result)
      r.readAsDataURL(blob)
    })
  } catch (_) {
    return null
  }
}

export const loadLogo = () => loadImage(T().logo_url || '/images/logo.png')

// jsPDF needs the image format; read it from the data URL
const imgFormat = (dataUrl) => (/^data:image\/png/i.test(dataUrl || '') ? 'PNG' : 'JPEG')

// Small drawing helpers bound to one jsPDF document
export function drawer(doc) {
  const font = (style, size) => { doc.setFont('helvetica', style); doc.setFontSize(size) }
  const text = (s, x, y, color, style, size, opts = {}) => {
    if (s === undefined || s === null || s === '') return
    doc.setTextColor(...color); font(style, size); doc.text(String(s), x, y, opts)
  }
  const wrap = (s, x, y, w, color, style, size, lh) => {
    if (!s) return y
    doc.setTextColor(...color); font(style, size)
    const lines = doc.splitTextToSize(String(s), w)
    doc.text(lines, x, y)
    return y + lines.length * lh
  }
  const fill = (x, y, w, h, c) => { doc.setFillColor(...c); doc.rect(x, y, w, h, 'F') }
  const line = (x1, y1, x2, y2, c = LINE, w = 0.25) => { doc.setDrawColor(...c); doc.setLineWidth(w); doc.line(x1, y1, x2, y2) }
  return { font, text, wrap, fill, line }
}

// Full letterhead (page 1): returns the y where content can start.
// Compact header (later pages): logo + one-line name.
// doctors: from letterheadDoctors() — the doctor columns of the full header.
export function drawHeader(doc, logo, compact = false, doctors = []) {
  const { text, line, font } = drawer(doc)
  const t = T()
  const P = presets()
  const { call, whatsapp } = phones()
  const name = String(t.name || 'Clinic').toUpperCase()
  if (logo) doc.addImage(logo, imgFormat(logo), M, 7, compact ? 20 : 30, compact ? 20 : 30)
  if (compact) {
    const cx = 118
    font('bold', 15)
    const one = doc.splitTextToSize(name, W - cx + 30 - M)[0]
    text(one, cx, 17, INDIGO, 'bold', 13, { align: 'center' })
    text([call, whatsapp !== call ? whatsapp : ''].filter(Boolean).join('  |  '), cx, 23, MUTED, 'normal', 8.5, { align: 'center' })
    line(M, 30, W - M, 30, INDIGO, 0.5)
    return 36
  }
  // Name in up to two lines, centred beside the logo
  const cx = 123
  font('bold', 21)
  const nameLines = doc.splitTextToSize(name, W - M - 50).slice(0, 2)
  if (nameLines.length === 1) {
    text(nameLines[0], cx, 24, INDIGO, 'bold', 21, { align: 'center' })
  } else {
    text(nameLines[0], cx, 17, INDIGO, 'bold', 19, { align: 'center' })
    text(nameLines[1], cx, 27, INDIGO, 'bold', 19, { align: 'center' })
  }
  if (t.tagline) text(t.tagline, cx, 34.5, TEAL, 'bold', 9, { align: 'center' })
  doc.setFillColor(...INDIGO); doc.roundedRect(M, 39, W - 2 * M, 6.5, 3.2, 3.2, 'F')
  text(P.pdfTagline, W / 2, 43.4, WHITE, 'bold', 8.5, { align: 'center' })

  // Doctors (up to two columns) + contact box + address
  let y = 49
  const colW = (W - 2 * M - 46) / 2
  const docs = doctors.length ? doctors : []
  docs.forEach((d, i) => {
    const x = M + i * (colW + 4)
    let dy = y + 5
    text(d.name, x, dy, INDIGO, 'bold', 13); dy += 4.6
    if (d.degree) { text(d.degree, x, dy, TEAL, 'bold', 8); dy += 4 }
    ;(d.lines || []).slice(0, 4).forEach((l) => {
      doc.setTextColor(...MUTED); font('normal', 7.2)
      doc.splitTextToSize(l, colW - 3).forEach((part) => { doc.text(part, x, dy); dy += 3.4 })
    })
  })
  if (docs.length === 2) line(M + colW + 1, y + 1, M + colW + 1, y + 25, INDIGO, 0.4)
  const bx = W - M - 42
  doc.setDrawColor(...TEAL); doc.setLineWidth(0.4); doc.roundedRect(bx, y + 1, 42, 24, 2, 2, 'S')
  text('Call', bx + 3, y + 6, MUTED, 'normal', 7)
  text(call, bx + 3, y + 10, INK, 'bold', 9)
  text('WhatsApp', bx + 3, y + 14.5, MUTED, 'normal', 7)
  text(whatsapp, bx + 3, y + 18.5, INK, 'bold', 9)
  if (t.email) {
    font('normal', 6.4)
    text(doc.splitTextToSize(t.email, 38)[0], bx + 3, y + 22.5, TEAL, 'normal', 6.4)
  }
  y += 28
  line(M, y, W - M, y, INDIGO, 0.4)
  if (t.address) {
    font('bold', 8.5)
    text(doc.splitTextToSize(t.address, W - 2 * M)[0], W / 2, y + 4.6, INDIGO, 'bold', 8.5, { align: 'center' })
  }
  y += 7
  line(M, y, W - M, y, INDIGO, 0.4)
  return y + 3
}

export function drawFooter(doc, note = 'Confidential · for medical use only') {
  const { text, fill, font } = drawer(doc)
  const P = presets()
  const { call, whatsapp } = phones()
  const site = clinicSite()
  fill(0, FOOT_TOP, W, H - FOOT_TOP, INDIGO)
  text('BOOK APPOINTMENT', M, FOOT_TOP + 6, WHITE, 'bold', 8.5)
  text([call, whatsapp && whatsapp !== call ? whatsapp + ' (WhatsApp)' : ''].filter(Boolean).join('   ·   '), M, FOOT_TOP + 11.5, [255, 215, 122], 'bold', 9)
  text(P.pdfFooterMid[0], 104, FOOT_TOP + 6, WHITE, 'bold', 8.5, { align: 'center' })
  text(P.pdfFooterMid[1], 104, FOOT_TOP + 11.5, WHITE, 'normal', 8.5, { align: 'center' })
  doc.setTextColor(...WHITE); font('bold', 9)
  if (site) doc.textWithLink(site, W - M - doc.getTextWidth(site), FOOT_TOP + 6, { url: clinicSiteUrl() })
  text(note, W - M, FOOT_TOP + 11.5, WHITE, 'normal', 7.5, { align: 'right' })
}

// Patient portal login strip (ID, password = last 4 digits of the phone)
export function drawPortalStrip(doc, patient, y) {
  if (!patient || !patient.patient_code) return y
  const { text, font } = drawer(doc)
  const pw = String(patient.phone || '').replace(/\D/g, '').slice(-4)
  doc.setFillColor(...TINT); doc.setDrawColor(...TEAL); doc.setLineWidth(0.3)
  doc.roundedRect(M, y, W - 2 * M, 8, 2, 2, 'FD')
  let lx = M + 4
  const pair = (k, v) => {
    text(k, lx, y + 5.3, TEAL, 'normal', 8.5); font('normal', 8.5); lx += doc.getTextWidth(k) + 1.5
    text(v, lx, y + 5.3, INK, 'bold', 10); font('bold', 10); lx += doc.getTextWidth(v) + 7
  }
  pair('Patient ID:', patient.patient_code)
  if (pw.length === 4) pair('Password:', pw)
  const link = clinicSite() + '/patient-login'
  font('bold', 8.5)
  const linkW = doc.getTextWidth(link)
  text('View online:', W - M - 4 - linkW - 1.5, y + 5.3, MUTED, 'normal', 8, { align: 'right' })
  doc.setTextColor(...INDIGO); font('bold', 8.5)
  doc.textWithLink(link, W - M - 4 - linkW, y + 5.3, { url: portalLoginUrl() })
  return y + 10
}
