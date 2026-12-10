import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

import {
  generateReceiptPdf,
  orderSummaryFromDbOrder,
  receiptFilename,
} from '@/lib/receipt-pdf'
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
  { params }: { params: { token: string } }
) {
  const token = String(params.token ?? '').trim()
  if (!token || token.length < 16) {
    return NextResponse.json({ error: 'Invalid receipt token' }, { status: 400 })
  }

  const supabase = getSupabaseServiceClient()
  if (!supabase) {
    return NextResponse.json({ error: 'Orders database is not configured' }, { status: 500 })
  }

  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('measurement_token', token)
    .maybeSingle()

  if (error || !order) {
    return NextResponse.json({ error: 'Receipt not found' }, { status: 404 })
  }

  const summary = orderSummaryFromDbOrder(order)
  const paymentDetails = await lookupPaymentMethod(order.stripe_payment_intent_id)
  const pdf = await generateReceiptPdf(summary, {
    paymentMethod: paymentDetails.paymentMethod,
    transactionId: paymentDetails.transactionId,
  })

  const inline = req.nextUrl.searchParams.get('inline') === '1'
  const filename = receiptFilename(summary.orderNumber)

  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
