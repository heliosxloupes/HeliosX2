import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib'

import type { OrderEmailItem, OrderEmailSummary } from '@/lib/email'

export const HELIOSX_SELLER = {
  name: 'HeliosX Vision',
  addressLine1: '286 NW 29th St, Suite 233',
  addressLine2: 'Miami, FL 33127',
  country: 'United States',
  website: 'heliosxvision.com',
  email: 'support@heliosxvision.com',
} as const

export type ReceiptPdfOptions = {
  paymentMethod?: string
  transactionId?: string
  institutionName?: string
  issuedAt?: string
}

// Inline HeliosX optical mark PNG (5 KB) so PDF generation never depends on external
// network fetches or filesystem asset paths.
const HELIOSX_MARK_PNG_BASE64 =
  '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'

const HELIOSX_MARK_BYTES = Uint8Array.from(Buffer.from(HELIOSX_MARK_PNG_BASE64, 'base64'))

const INK = rgb(17 / 255, 22 / 255, 28 / 255) // #11161c
const TEXT = rgb(51 / 255, 65 / 255, 85 / 255) // #334155
const MUTED = rgb(100 / 255, 116 / 255, 139 / 255) // #64748b
const LIGHT_MUTED = rgb(148 / 255, 163 / 255, 184 / 255) // #94a3b8
const LINE = rgb(226 / 255, 232 / 255, 240 / 255) // #e2e8f0
const ROW_LINE = rgb(241 / 255, 245 / 255, 249 / 255) // #f1f5f9
const GREEN = rgb(11 / 255, 107 / 255, 83 / 255) // #0b6b53
const GREEN_BG = rgb(232 / 255, 245 / 255, 239 / 255) // #e8f5ef
const GREEN_BORDER = rgb(185 / 255, 224 / 255, 207 / 255) // #b9e0cf

function drawTrackedText(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  font: PDFFont,
  size: number,
  tracking: number,
  color = INK
) {
  let cx = x
  for (const ch of text) {
    page.drawText(ch, { x: cx, y, size, font, color })
    cx += font.widthOfTextAtSize(ch, size) + tracking
  }
}

/** StandardFonts (WinAnsi) cannot encode arbitrary Unicode; normalize safely. */
function safePdfText(value?: string | null): string {
  if (!value) return ''
  return String(value)
    .replaceAll('\u2022', '*') // bullet
    .replaceAll('\u00d7', 'x') // multiply
    .replaceAll('\u2014', '-') // em dash
    .replaceAll('\u2013', '-') // en dash
    .replaceAll('\u2018', "'")
    .replaceAll('\u2019', "'")
    .replaceAll('\u201c', '"')
    .replaceAll('\u201d', '"')
    .replaceAll('\u00a0', ' ')
    .replace(/[^\x20-\x7E\xA1-\xFF\n]/g, '')
    .trim()
}

export function receiptOrderReference(orderNumber?: string): string {
  if (!orderNumber) return 'RECEIPT'
  return orderNumber.replace(/^cs_(live|test)_/, '').replaceAll('-', '').slice(0, 8).toUpperCase()
}

export function receiptFilename(orderNumber?: string): string {
  return `HeliosX-Receipt-${receiptOrderReference(orderNumber)}.pdf`
}

function formatMoney(cents?: number | null, currency = 'usd'): string {
  if (typeof cents !== 'number') return '$0.00'
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: (currency || 'usd').toUpperCase(),
    }).format(cents / 100)
  } catch {
    return `$${(cents / 100).toFixed(2)}`
  }
}

function formatLongDate(value?: string | null): string {
  const date = value ? new Date(value) : new Date()
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const clean = safePdfText(text)
  if (!clean) return []
  const paragraphs = clean.split('\n')
  const out: string[] = []

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean)
    if (!words.length) continue
    let line = words[0]
    for (let i = 1; i < words.length; i++) {
      const candidate = `${line} ${words[i]}`
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        line = candidate
      } else {
        out.push(line)
        line = words[i]
      }
    }
    out.push(line)
  }
  return out
}

function drawRight(
  page: PDFPage,
  text: string,
  rightX: number,
  y: number,
  font: PDFFont,
  size: number,
  color = INK
) {
  const clean = safePdfText(text)
  const w = font.widthOfTextAtSize(clean, size)
  page.drawText(clean, { x: rightX - w, y, size, font, color })
}

function drawLine(page: PDFPage, x1: number, x2: number, y: number, color = LINE, thickness = 0.75) {
  page.drawLine({
    start: { x: x1, y },
    end: { x: x2, y },
    thickness,
    color,
  })
}

/**
 * Generates an official, reimbursement-ready HeliosX Vision PDF payment receipt
 * (US Letter, single-page minimalist Swiss/Tesla/Google aesthetic).
 */
export async function generateReceiptPdf(
  summary: OrderEmailSummary,
  options: ReceiptPdfOptions = {}
): Promise<Buffer> {
  const doc = await PDFDocument.create()
  const ref = receiptOrderReference(summary.orderNumber)
  const currency = (summary.currency || 'usd').toUpperCase()

  doc.setTitle(`HeliosX Payment Receipt #HX-${ref}`)
  doc.setAuthor(HELIOSX_SELLER.name)
  doc.setSubject(`Payment Receipt for HeliosX Order #${ref}`)
  doc.setCreator('HeliosX Vision')

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica)
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold)
  const fontMono = await doc.embedFont(StandardFonts.Courier)

  // US Letter: 612 x 792 pt
  const page = doc.addPage([612, 792])
  const M = 48 // margin
  const W = 612 - M * 2 // 516 pt content width
  const R = 612 - M // 564 pt right edge
  let y = 744

  // -------------------------------------------------------------------------
  // 1. HEADER: Inline HeliosX optical mark + tracked HELIOSX wordmark (matches desktop nav)
  // -------------------------------------------------------------------------
  const markImg = await doc.embedPng(HELIOSX_MARK_BYTES)
  const markHeight = 27
  const markWidth = (markImg.width / markImg.height) * markHeight
  page.drawImage(markImg, {
    x: M,
    y: y - markHeight + 2,
    width: markWidth,
    height: markHeight,
  })
  const wordX = M + markWidth + 10
  drawTrackedText(page, 'HELIOSX', wordX, y - 13, fontBold, 14.5, 3.2, INK)
  drawTrackedText(page, 'SURGICAL & DENTAL LOUPES', wordX, y - 24, fontRegular, 6.8, 1.4, MUTED)

  // Right side: PAID pill + PAYMENT RECEIPT + Receipt #
  const isPaid = String(summary.paymentStatus ?? 'paid').toLowerCase() === 'paid'
  const statusLabel = isPaid ? 'PAID' : String(summary.paymentStatus ?? 'PAID').toUpperCase()
  const pillTextW = fontBold.widthOfTextAtSize(statusLabel, 8)
  const pillW = pillTextW + 18
  const pillH = 16
  const pillX = R - pillW
  const pillY = y - 13

  page.drawRectangle({
    x: pillX,
    y: pillY,
    width: pillW,
    height: pillH,
    color: GREEN_BG,
    borderColor: GREEN_BORDER,
    borderWidth: 0.75,
  })
  page.drawText(statusLabel, {
    x: pillX + 9,
    y: pillY + 5,
    size: 8,
    font: fontBold,
    color: GREEN,
  })

  drawRight(page, 'PAYMENT RECEIPT', pillX - 10, pillY + 5, fontBold, 8.5, MUTED)
  drawRight(page, `Receipt #HX-${ref}`, R, pillY - 15, fontBold, 10.5, INK)

  y -= 54
  drawLine(page, M, R, y, LINE, 0.8)

  // -------------------------------------------------------------------------
  // 2. 4-COLUMN FINANCIAL TELEMETRY STRIP
  // -------------------------------------------------------------------------
  y -= 18
  const datePaid = formatLongDate(summary.paidAt)
  const methodLabel =
    safePdfText(options.paymentMethod || summary.paymentMethod) || 'Stripe'
  const totalFormatted = `${formatMoney(summary.total, currency)} ${currency}`

  const colXs = [M, M + 136, M + 278, R]
  const drawStat = (idx: number, label: string, val: string, right = false, mono = false) => {
    const f = mono ? fontMono : fontBold
    if (right) {
      drawRight(page, label, colXs[idx], y, fontBold, 7.5, MUTED)
      drawRight(page, val, colXs[idx], y - 15, f, 11, INK)
    } else {
      page.drawText(label, { x: colXs[idx], y, size: 7.5, font: fontBold, color: MUTED })
      page.drawText(safePdfText(val), { x: colXs[idx], y: y - 15, size: 10.5, font: f, color: INK })
    }
  }

  drawStat(0, 'DATE PAID', datePaid)
  drawStat(1, 'PAYMENT METHOD', methodLabel)
  drawStat(2, 'ORDER REFERENCE', `#${ref}`, false, true)
  drawStat(3, 'AMOUNT PAID', totalFormatted, true)

  y -= 32
  drawLine(page, M, R, y, LINE, 0.8)

  // -------------------------------------------------------------------------
  // 3. 3-COLUMN SELLER / BILLED TO / SHIPPED TO
  // -------------------------------------------------------------------------
  y -= 20
  const c1 = M
  const c2 = M + 176
  const c3 = M + 352
  const colW = 160

  page.drawText('FROM', { x: c1, y, size: 7.5, font: fontBold, color: MUTED })
  page.drawText('BILLED TO', { x: c2, y, size: 7.5, font: fontBold, color: MUTED })
  page.drawText('SHIPPED TO', { x: c3, y, size: 7.5, font: fontBold, color: MUTED })

  const drawColumnLines = (
    x: number,
    startY: number,
    lines: Array<{ text: string; bold?: boolean; color?: ReturnType<typeof rgb> }>
  ) => {
    let cy = startY
    for (const item of lines) {
      if (!item.text) continue
      const f = item.bold ? fontBold : fontRegular
      const wrapped = wrapText(item.text, f, 9.2, colW)
      for (const wline of wrapped) {
        page.drawText(wline, { x, y: cy, size: 9.2, font: f, color: item.color ?? TEXT })
        cy -= 13
      }
    }
    return cy
  }

  const fromEndY = drawColumnLines(c1, y - 15, [
    { text: HELIOSX_SELLER.name, bold: true, color: INK },
    { text: HELIOSX_SELLER.addressLine1 },
    { text: HELIOSX_SELLER.addressLine2 },
    { text: HELIOSX_SELLER.country },
    { text: HELIOSX_SELLER.website },
    { text: HELIOSX_SELLER.email },
  ])

  const billLines: Array<{ text: string; bold?: boolean; color?: ReturnType<typeof rgb> }> = [
    { text: summary.customerName || summary.customerEmail || 'Customer', bold: true, color: INK },
  ]
  if (options.institutionName) {
    billLines.push({ text: options.institutionName, bold: true, color: GREEN })
  }
  if (summary.customerEmail) billLines.push({ text: summary.customerEmail })
  if (summary.billingAddress) billLines.push({ text: summary.billingAddress })
  else if (summary.shippingAddress) billLines.push({ text: summary.shippingAddress })
  const billEndY = drawColumnLines(c2, y - 15, billLines)

  const shipLines: Array<{ text: string; bold?: boolean; color?: ReturnType<typeof rgb> }> = [
    { text: summary.customerName || 'Recipient', bold: true, color: INK },
  ]
  if (summary.customerPhone) shipLines.push({ text: summary.customerPhone })
  if (summary.shippingAddress) shipLines.push({ text: summary.shippingAddress })
  else if (summary.billingAddress) shipLines.push({ text: summary.billingAddress })
  const shipEndY = drawColumnLines(c3, y - 15, shipLines)

  y = Math.min(fromEndY, billEndY, shipEndY) - 10
  drawLine(page, M, R, y, LINE, 0.8)

  // -------------------------------------------------------------------------
  // 4. ITEMIZED LINE ITEMS TABLE
  // -------------------------------------------------------------------------
  y -= 22
  const qtyColX = R - 175
  const unitColX = R - 92

  page.drawText('DESCRIPTION', { x: M, y, size: 7.5, font: fontBold, color: MUTED })
  drawRight(page, 'QTY', qtyColX, y, fontBold, 7.5, MUTED)
  drawRight(page, 'UNIT PRICE', unitColX, y, fontBold, 7.5, MUTED)
  drawRight(page, 'AMOUNT', R, y, fontBold, 7.5, MUTED)

  y -= 9
  drawLine(page, M, R, y, INK, 0.9)
  y -= 16

  const descMaxW = qtyColX - M - 24
  const items: OrderEmailItem[] = summary.items ?? []

  for (let idx = 0; idx < items.length; idx++) {
    const item = items[idx]
    const qty = item.quantity ?? 1
    const lineTotal = typeof item.amountTotal === 'number' ? item.amountTotal : 0
    const unitCents = qty > 0 ? Math.round(lineTotal / qty) : lineTotal
    const nameLines = wrapText(item.name || 'HeliosX item', fontBold, 10, descMaxW)
    const detailText = (item.details ?? []).filter(Boolean).join('  |  ')
    const detailLines = detailText ? wrapText(detailText, fontRegular, 8.5, descMaxW) : []

    if (idx > 0) {
      drawLine(page, M, R, y + 10, ROW_LINE, 0.75)
      y -= 4
    }

    const rowTopY = y
    for (const nl of nameLines) {
      page.drawText(nl, { x: M, y, size: 10, font: fontBold, color: INK })
      y -= 13.5
    }
    for (const dl of detailLines) {
      page.drawText(dl, { x: M, y, size: 8.5, font: fontRegular, color: MUTED })
      y -= 12
    }

    drawRight(page, String(qty), qtyColX, rowTopY, fontRegular, 9.5, TEXT)
    drawRight(page, formatMoney(unitCents, currency), unitColX, rowTopY, fontRegular, 9.5, TEXT)
    drawRight(page, formatMoney(lineTotal, currency), R, rowTopY, fontBold, 10, INK)

    y -= 10
  }

  // -------------------------------------------------------------------------
  // 5. TOTALS BLOCK (Right-aligned)
  // -------------------------------------------------------------------------
  drawLine(page, M, R, y + 4, LINE, 0.8)
  y -= 16

  const totLeftX = R - 220
  const subtotal = typeof summary.subtotal === 'number' ? summary.subtotal : summary.total ?? 0
  const total = typeof summary.total === 'number' ? summary.total : subtotal
  const discount = subtotal > total ? subtotal - total : 0

  const drawTotalLine = (
    label: string,
    val: string,
    valColor = INK,
    labelColor = TEXT
  ) => {
    page.drawText(label, { x: totLeftX, y, size: 9.5, font: fontRegular, color: labelColor })
    drawRight(page, val, R, y, fontBold, 9.5, valColor)
    y -= 16
  }

  drawTotalLine('Subtotal', formatMoney(subtotal, currency))
  if (discount > 0) {
    drawTotalLine('Discount', `-${formatMoney(discount, currency)}`, GREEN, GREEN)
  }
  drawTotalLine('Standard Worldwide Shipping', '$0.00')
  drawTotalLine('Limited Lifetime Warranty', 'Included', GREEN)
  drawTotalLine('Tax', '$0.00')

  y -= 2
  drawLine(page, totLeftX, R, y + 8, INK, 1.4)
  y -= 10

  page.drawText('Total Paid', { x: totLeftX, y, size: 11, font: fontBold, color: INK })
  drawRight(page, `${formatMoney(total, currency)} ${currency}`, R, y, fontBold, 14, INK)

  y -= 17
  page.drawText('Balance Due', { x: totLeftX, y, size: 9, font: fontRegular, color: MUTED })
  drawRight(page, '$0.00', R, y, fontBold, 9.5, GREEN)

  // -------------------------------------------------------------------------
  // 6. REIMBURSEMENT & VERIFICATION FOOTER (Pinned cleanly at bottom)
  // -------------------------------------------------------------------------
  const footerY = 92
  drawLine(page, M, R, footerY + 18, LINE, 0.8)

  page.drawText('Payment Confirmation & Reimbursement Record', {
    x: M,
    y: footerY,
    size: 8.5,
    font: fontBold,
    color: TEXT,
  })
  page.drawText(
    'This receipt confirms payment in full for custom medical/dental optical equipment.',
    {
      x: M,
      y: footerY - 13,
      size: 8.2,
      font: fontRegular,
      color: MUTED,
    }
  )

  const txId = safePdfText(options.transactionId || summary.transactionId)
  const txLine = txId
    ? `Transaction Ref: ${txId}  |  Status: Succeeded`
    : `Order Ref: #${ref}  |  Status: Paid in full`
  page.drawText(txLine, {
    x: M,
    y: footerY - 26,
    size: 7.8,
    font: fontMono,
    color: LIGHT_MUTED,
  })

  drawRight(page, `Questions? ${HELIOSX_SELLER.email}`, R, footerY, fontBold, 8.2, TEXT)
  drawRight(
    page,
    `${HELIOSX_SELLER.website}  |  Returns & Warranty`,
    R,
    footerY - 13,
    fontRegular,
    8.2,
    MUTED
  )
  if (options.issuedAt) {
    drawRight(
      page,
      `Issued ${formatLongDate(options.issuedAt)}`,
      R,
      footerY - 26,
      fontRegular,
      7.8,
      LIGHT_MUTED
    )
  }

  const bytes = await doc.save()
  return Buffer.from(bytes)
}

/** Normalizes a Supabase `orders` table row into an `OrderEmailSummary`. */
export function orderSummaryFromDbOrder(order: any): OrderEmailSummary {
  const parseJson = (v: unknown) => {
    if (typeof v !== 'string') return v
    try {
      return JSON.parse(v)
    } catch {
      return v
    }
  }
  const asRec = (v: unknown): Record<string, any> => {
    const p = parseJson(v)
    return p && typeof p === 'object' && !Array.isArray(p) ? (p as Record<string, any>) : {}
  }
  const formatAddr = (addrVal: unknown) => {
    const a = asRec(addrVal)
    const cityLine = [a.city, a.state, a.postal_code]
      .map((s) => String(s ?? '').trim())
      .filter(Boolean)
      .join(', ')
    return [a.line1, a.line2, cityLine, a.country]
      .map((s) => String(s ?? '').trim())
      .filter(Boolean)
      .join('\n')
  }

  const shipping = asRec(order.shipping_details)
  const billing = asRec(order.billing_details)
  const rawItems = parseJson(order.items)
  const itemsArr = Array.isArray(rawItems) ? rawItems : []

  return {
    orderNumber: String(order.stripe_session_id || order.id || ''),
    customerName: String(order.customer_name || billing.name || shipping.name || '').trim(),
    customerEmail: String(order.customer_email || '').trim().toLowerCase(),
    customerPhone: String(order.customer_phone || '').trim(),
    shippingAddress: formatAddr(shipping.address),
    billingAddress: formatAddr(billing.address),
    subtotal: typeof order.subtotal === 'number' ? order.subtotal : null,
    total: typeof order.total === 'number' ? order.total : null,
    currency: String(order.currency || 'usd'),
    paymentStatus: String(order.payment_status || 'paid'),
    paidAt: order.paid_at || order.created_at || new Date().toISOString(),
    transactionId: order.stripe_payment_intent_id
      ? String(order.stripe_payment_intent_id)
      : undefined,
    items: itemsArr.map((raw: any) => {
      const item = asRec(raw)
      const meta = asRec(item.productMetadata)
      const details = [
        meta.magnification ? `Magnification: ${meta.magnification}` : '',
        meta.frameStyle ? `Frame: ${meta.frameStyle}` : '',
        meta.frameColor ? `Color: ${String(meta.frameColor).replace(/^[\s\-–—]+/, '').trim()}` : '',
        meta.battery ? `Battery: ${meta.battery}` : '',
        meta.bundled === 'true' ? 'Loupe bundle: 10% off' : '',
      ].filter(Boolean)
      return {
        name: String(item.description || item.name || 'HeliosX item'),
        quantity: Number(item.quantity ?? 1) || 1,
        amountTotal: Number(item.amountTotal ?? item.amount_total ?? 0) || 0,
        details,
      }
    }),
  }
}
