// Invoice printed as an "OPD CASH RECEIPT", in the style of the hospital's
// printed receipt pad: logo + name + address + phones, patient / fee rows,
// then a blank area where the doctor writes BP, weight and the prescription.
// Amounts have no rupee sign because jsPDF's built-in fonts lack it.
import { W, H, M, INK, loadJsPDF, loadLogo, drawer } from './pdfLetterhead'
import { getTenant } from './tenantStore'

const NAVY = [33, 70, 110]
const BLUE = [20, 90, 170]
const GREY = [110, 110, 110]
const FEE_VALID_DAYS = 20
const HINDI_NOTE = `24 घंटा इमरजेंसी सेवा उपलब्ध है। फिस पुनः ${FEE_VALID_DAYS} दिन बाद लगेगा`

const num = (n) => Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })
const dmy = (d, sep = '/') => {
  const x = new Date(d)
  if (isNaN(x)) return ''
  return [String(x.getDate()).padStart(2, '0'), String(x.getMonth() + 1).padStart(2, '0'), x.getFullYear()].join(sep)
}
const imgFormat = (dataUrl) => (/^data:image\/png/i.test(dataUrl || '') ? 'PNG' : 'JPEG')

// jsPDF can't shape Devanagari, so the Hindi line is drawn on a canvas
// with the browser's fonts and placed as an image.
function hindiImage(str, px = 44) {
  try {
    const c = document.createElement('canvas')
    const ctx = c.getContext('2d')
    const fontCss = `${px}px "Nirmala UI", "Mangal", "Noto Sans Devanagari", sans-serif`
    ctx.font = fontCss
    c.width = Math.ceil(ctx.measureText(str).width) + 8
    c.height = Math.ceil(px * 1.5)
    ctx.font = fontCss
    ctx.fillStyle = 'rgb(90,90,90)'
    ctx.textBaseline = 'middle'
    ctx.fillText(str, 4, c.height / 2)
    return { data: c.toDataURL('image/png'), ratio: c.width / c.height }
  } catch (_) {
    return null
  }
}

export async function generateInvoicePDF({ patient, invoice, payments = [], doctors = [], autoPrint = false }) {
  const jsPDF = await loadJsPDF()
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const { font, text, line } = drawer(doc)
  const logo = await loadLogo()
  const t = getTenant() || {}
  patient = patient || {}
  invoice = invoice || {}

  // ─── Header ────────────────────────────────────────────
  text('OPD CASH RECEIPT', W / 2, 12, INK, 'normal', 10, { align: 'center' })
  if (logo) doc.addImage(logo, imgFormat(logo), M, 15, 28, 28)
  const cx = M + 32 + (W - 2 * M - 32) / 2
  const maxW = W - 2 * M - 34
  const fit = (s, style, size) => {
    font(style, size)
    while (size > 9 && doc.getTextWidth(s) > maxW) { size -= 0.5; font(style, size) }
    return size
  }
  const name = String(t.name || 'Hospital').toUpperCase()
  text(name, cx, 24, NAVY, 'bold', fit(name, 'bold', 20), { align: 'center' })
  const addr = String(t.address || '').toUpperCase()
  if (addr) text(addr, cx, 32, BLUE, 'bold', fit(addr, 'bold', 14), { align: 'center' })
  const phones = [...new Set([...(t.phones || []), t.whatsapp ? String(t.whatsapp).replace(/^91(?=\d{10}$)/, '') : ''].filter(Boolean))]
  if (phones.length) {
    const ph = 'MO:- ' + phones.join(', ')
    text(ph, cx, 40, BLUE, 'bold', fit(ph, 'bold', 13), { align: 'center' })
  }
  line(M, 46, W - M, 46, INK, 0.5)

  // ─── Patient rows ──────────────────────────────────────
  const label = (s, x, y) => text(s, x, y, INK, 'bold', 9)
  const value = (s, x, y) => text(s, x, y, INK, 'normal', 9)
  const doctor = (doctors || []).find(d => d.id === invoice.doctor_id) || (doctors || []).find(d => d.active !== false)
  const gender = patient.gender ? String(patient.gender).replace(/^./, c => c.toUpperCase()) : ''

  let y = 52
  label('NAME :', M, y); value(patient.name || '', M + 22, y)
  label('OPD No :', 140, y); value(patient.patient_code || '', 168, y)
  y += 7
  label('Age :-', M, y); value(patient.age ? patient.age + ' -YY' : '', M + 22, y)
  label('Sex :-', 70, y); value(gender, 84, y)
  label('Mobile :-', 108, y); value(patient.phone || '', 125, y)
  label('DATE :', 150, y); value(dmy(invoice.date || Date.now()), 168, y)
  y += 7
  label('Address :', M, y)
  font('normal', 9)
  value(doc.splitTextToSize(String(patient.address || '').toUpperCase(), 110)[0] || '', M + 22, y)
  label('Invoice :', 140, y); value(invoice.invoice_number || '', 156, y)
  y += 7
  label('Doctor Incharge :', M, y)
  if (doctor) value([doctor.name, doctor.degree].filter(Boolean).join(', '), M + 30, y)
  y += 3
  line(M, y, W - M, y, INK, 0.4)

  // ─── Fee rows ──────────────────────────────────────────
  const items = invoice.items || []
  const subtotal = items.reduce((s, it) => s + Number(it.amount || 0), 0)
  const discount = Number(invoice.discount_amount || 0)
  const total = Number(invoice.total_amount != null ? invoice.total_amount : subtotal - discount)
  const consult = Number(items[0]?.amount || 0)
  const other = Math.max(total - consult, 0)
  const paid = Number(invoice.paid_amount || 0)
  const due = Math.max(total - paid, 0)
  const valid = new Date(invoice.date || Date.now())
  valid.setDate(valid.getDate() + FEE_VALID_DAYS)

  y += 6
  label('Consultant Fee :', M, y); value(num(consult), M + 28, y)
  label('Other :', 70, y); value(num(other), 84, y)
  label('Total :', 108, y); value(num(total), 120, y)
  label('Paid :', 140, y); value(num(paid), 152, y)
  label('Dues :', 175, y); value(num(due), 187, y)
  y += 6
  label('Valid Upto :-', M, y); value(dmy(valid, '-'), M + 22, y)
  y += 3
  line(M, y, W - M, y, INK, 0.5)
  // Everything below is left blank for the doctor (BP, weight, prescription).

  // ─── Footer ────────────────────────────────────────────
  const fy = H - 30
  line(M, fy, W - M, fy, INK, 0.4)
  const hi = hindiImage(HINDI_NOTE)
  if (hi) {
    const h = 6.5, w = Math.min(h * hi.ratio, W - 2 * M)
    doc.addImage(hi.data, 'PNG', (W - w) / 2, fy + 3, w, w / hi.ratio)
  }
  text('(Not Valid for Medico-Legal Purpose)', W / 2, fy + 15, GREY, 'normal', 9, { align: 'center' })

  const filename = (t.code_prefix || 'Clinic') + '-Receipt-' + (invoice.invoice_number || Date.now()) + '-' + (patient.name || 'Patient').replace(/\s+/g, '-') + '.pdf'
  if (autoPrint) {
    const url = URL.createObjectURL(doc.output('blob'))
    const win = window.open(url, '_blank')
    if (win) win.onload = () => setTimeout(() => win.print(), 500)
  } else {
    doc.save(filename)
  }
}
