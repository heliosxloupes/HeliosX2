import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

import { requireAdmin } from '@/lib/admin-auth'
import { sendEmail, shortOrderReference } from '@/lib/email'
import {
  generateReceiptPdf,
  orderSummaryFromDbOrder,
  receiptFilename,
} from '@/lib/receipt-pdf'
import { getSiteUrl } from '@/lib/site-url'
import { getSupabaseServiceClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

async function lookupPaymentMethod(paymentIntentId?: string | null): Promise<{
  paymentMethod?: string
  transactionId?: string
}> {
  if (!paymentIntentId || !process.env.STRIPE_SECRET_KEY) return {}
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2024-06-20' as any,
    })
    const pi = await stripe.paymentIntents.retrieve(paymentIntentId, {
      expand: ['latest_charge'],
    })
    const charge =
      pi.latest_charge && typeof pi.latest_charge === 'object'
        ? (pi.latest_charge as Stripe.Charge)
        : null
    const details = charge?.payment_method_details
    let paymentMethod = 'Stripe'
    if (details?.type === 'card' && details.card) {
      const brand = details.card.brand
        ? details.card.brand.charAt(0).toUpperCase() + details.card.brand.slice(1)
        : 'Card'
      const last4 = details.card.last4 ? ` **** ${details.card.last4}` : ''
      paymentMethod = `${brand}${last4}`
    } else if (details?.type === 'link') {
      paymentMethod = 'Stripe Link'
    }
    return { paymentMethod, transactionId: charge?.id ?? pi.id }
  } catch {
    return { transactionId: paymentIntentId }
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await requireAdmin()
  const supabase = getSupabaseServiceClient()
  if (!supabase) return NextResponse.json({ error: 'Supabase is not configured' }, { status: 500 })

  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', params.id)
    .maybeSingle()

  if (error || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  const institutionName = req.nextUrl.searchParams.get('institution')?.trim() || undefined
  const summary = orderSummaryFromDbOrder(order)
  const paymentDetails = await lookupPaymentMethod(order.stripe_payment_intent_id)
  const pdf = await generateReceiptPdf(summary, {
    paymentMethod: paymentDetails.paymentMethod,
    transactionId: paymentDetails.transactionId,
    institutionName,
    issuedAt: new Date().toISOString(),
  })

  const filename = receiptFilename(summary.orderNumber)
  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
    },
  })
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await requireAdmin()
  const body = await req.json().catch(() => ({}))
  const supabase = getSupabaseServiceClient()
  if (!supabase) return NextResponse.json({ error: 'Supabase is not configured' }, { status: 500 })

  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', params.id)
    .maybeSingle()

  if (error || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  const recipientEmail = String(body.recipientEmail || order.customer_email || '')
    .trim()
    .toLowerCase()
  if (!/^\S+@\S+\.\S+$/.test(recipientEmail)) {
    return NextResponse.json({ error: 'Valid recipient email is required' }, { status: 400 })
  }

  const institutionName = String(body.institutionName ?? '').trim() || undefined
  const summary = orderSummaryFromDbOrder(order)
  const paymentDetails = await lookupPaymentMethod(order.stripe_payment_intent_id)
  const pdf = await generateReceiptPdf(summary, {
    paymentMethod: paymentDetails.paymentMethod,
    transactionId: paymentDetails.transactionId,
    institutionName,
    issuedAt: new Date().toISOString(),
  })

  const ref = shortOrderReference(summary.orderNumber)
  const filename = receiptFilename(summary.orderNumber)
  const baseUrl = getSiteUrl()
  const receiptUrl = order.measurement_token
    ? `${baseUrl}/api/orders/receipt/${order.measurement_token}`
    : undefined

  const firstName = (summary.customerName || '').trim().split(/\s+/)[0]
  const emailBody = [
    `${firstName ? `Hi ${firstName},` : 'Hello,'}`,
    '',
    `Your official HeliosX payment receipt for order #${ref} is attached as a PDF and summarized below.`,
    '',
    'If you need any additional billing details, institution info, or documentation for reimbursement, reply directly to this email and our team will take care of it.',
  ].join('\n')

  const result: any = await sendEmail({
    to: recipientEmail,
    subject: `Your HeliosX payment receipt — Order #${ref}`,
    preview: `Official PDF payment receipt for HeliosX order #${ref}.`,
    eyebrow: 'Payment receipt',
    title: `Receipt for order #${ref}`,
    body: emailBody,
    orderSummary: { ...summary, ...paymentDetails },
    cta: receiptUrl ? { label: 'Download PDF receipt', url: receiptUrl } : undefined,
    extraAttachments: [{ filename, content: pdf }],
  })

  const status = result?.error ? 'error' : result?.skipped ? 'skipped' : 'sent'
  await supabase.from('email_events').insert({
    template_key: 'order_receipt',
    recipient_email: recipientEmail,
    related_order_id: order.id,
    status,
    error: result?.error?.message ?? null,
  })

  if (status === 'error') {
    return NextResponse.json(
      { error: result?.error?.message ?? 'Could not send receipt email' },
      { status: 500 }
    )
  }

  return NextResponse.json({ ok: true, status, recipientEmail, filename })
}
