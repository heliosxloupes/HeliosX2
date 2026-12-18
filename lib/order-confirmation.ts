import Stripe from 'stripe'
import type { SupabaseClient } from '@supabase/supabase-js'

import {
  HELIOSX_SUPPORT_EMAIL,
  PD_GUIDE_URL,
  type OrderEmailSummary,
  type SupplierInvoice,
  type SupplierInvoiceSpec,
  renderTemplate,
  sendEmail,
} from '@/lib/email'
import { upsertCrmContact } from '@/lib/commerce'
import { getSiteUrl } from '@/lib/site-url'
import { getSupplierSeries } from '@/lib/supplier-series'

const DEFAULT_POST_PURCHASE_SUBJECT = '✅ Your HeliosX order is confirmed 👓'
const DEFAULT_POST_PURCHASE_BODY = `Thanks for your order. We have received your payment and reserved your HeliosX loupe configuration.

Your receipt and shipping details are below. Before production begins, we need your custom fit measurements so we can build your loupes around the way you work.

Please send us:
- Pupillary distance (PD)
- Working distance
- Prescription notes or a prescription screenshot, if applicable
- Any fit notes you want our team to review

For PD, use two of these tools and take three readings on each:
- PDCheck AR iPhone app (our first pick): follow the on-screen guide.
- EyeMeasure iPhone app: wear your glasses for the scan.
- Warby Parker PD tool: take your glasses off.
- XREAL browser tool: take your glasses off.

Step-by-step instructions and links for each tool: {{pd_guide_url}}

After measuring, reply directly to this email with screenshots of your results, or submit your details through your secure measurement page: {{measurement_url}}

Prescription orders remain fully refundable until custom production begins. Non-prescription pairs can be returned within 30 days of delivery for a full refund.`

// Sent when the order is lights only: nothing is custom-built, so no measurements are needed.
const LIGHTS_ONLY_POST_PURCHASE_BODY = `Thanks for your order. We have received your payment and are preparing your HeliosX loupe light for shipping.

Your receipt and shipping details are below. Lights are not custom-built, so there is nothing you need to send us. We will email you when your order ships.

Questions about mounting the light on your frame, or choosing a battery? Reply to this email and our team will help.`

function compactDetails(details: Array<string | null | undefined>) {
  return details
    .map((detail) => String(detail ?? '').trim())
    .filter(Boolean)
}

/** Newer Stripe API versions move shipping details under collected_information. */
function stripeShipping(session: Stripe.Checkout.Session): { name?: string | null; address?: Stripe.Address | null } | undefined {
  return (session as any).shipping_details ?? (session as any).collected_information?.shipping_details ?? undefined
}

function formatStripeAddress(address?: Stripe.Address | null) {
  if (!address) return ''
  return [
    address.line1,
    address.line2,
    [address.city, address.state, address.postal_code].filter(Boolean).join(', '),
    address.country,
  ]
    .map((line) => String(line ?? '').trim())
    .filter(Boolean)
    .join('\n')
}

function getProductMetadata(item: Stripe.LineItem) {
  const product = item.price?.product
  if (!product || typeof product !== 'object' || 'deleted' in product) return {}
  return product.metadata ?? {}
}

/** True when every product in the order is a light (add-ons aside): no measurements to collect. */
function isLightsOnly(lineItems: Stripe.ApiList<Stripe.LineItem>) {
  const products = lineItems.data.map(getProductMetadata).filter((metadata) => metadata.isAddon !== 'true')
  return products.length > 0 && products.every((metadata) => metadata.isLight === 'true')
}

function formatPaymentMethod(charge: Stripe.Charge | null | undefined): string {
  const details = charge?.payment_method_details
  if (!details) return 'Stripe'
  if (details.type === 'card' && details.card) {
    const brand = details.card.brand
      ? details.card.brand.charAt(0).toUpperCase() + details.card.brand.slice(1)
      : 'Card'
    const last4 = details.card.last4 ? ` **** ${details.card.last4}` : ''
    const wallet = details.card.wallet?.type
    if (wallet === 'apple_pay') return `Apple Pay (${brand}${last4})`
    if (wallet === 'google_pay') return `Google Pay (${brand}${last4})`
    return `${brand}${last4}`
  }
  if (details.type === 'link') return 'Stripe Link'
  if (details.type === 'us_bank_account') return 'US Bank Account'
  return details.type.replaceAll('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

async function fetchStripePaymentDetails(
  stripe: Stripe,
  session: Stripe.Checkout.Session
): Promise<{ paymentMethod?: string; transactionId?: string }> {
  const piId =
    typeof session.payment_intent === 'string'
      ? session.payment_intent
      : session.payment_intent?.id
  if (!piId) return {}
  try {
    const pi = await stripe.paymentIntents.retrieve(piId, {
      expand: ['latest_charge'],
    })
    const charge =
      pi.latest_charge && typeof pi.latest_charge === 'object'
        ? (pi.latest_charge as Stripe.Charge)
        : null
    return {
      paymentMethod: formatPaymentMethod(charge),
      transactionId: charge?.id ?? pi.id,
    }
  } catch {
    return { transactionId: piId }
  }
}

function buildOrderSummary({
  session,
  lineItems,
  paymentMethod,
  transactionId,
}: {
  session: Stripe.Checkout.Session
  lineItems: Stripe.ApiList<Stripe.LineItem>
  paymentMethod?: string
  transactionId?: string
}) {
  const email =
    session.customer_details?.email ??
    session.customer_email ??
    session.metadata?.customerEmail ??
    ''
  const customerName = session.customer_details?.name ?? ''
  const shippingAddress = formatStripeAddress(stripeShipping(session)?.address)
  const billingAddress = formatStripeAddress(session.customer_details?.address)

  return {
    customerName,
    shippingAddress,
    billingAddress,
    orderSummary: {
      orderNumber: session.id,
      customerName,
      customerEmail: email.toLowerCase(),
      customerPhone: session.customer_details?.phone ?? '',
      shippingAddress,
      billingAddress,
      subtotal: session.amount_subtotal,
      total: session.amount_total,
      currency: session.currency ?? 'usd',
      paymentStatus: session.payment_status ?? 'paid',
      paidAt: new Date().toISOString(),
      paymentMethod,
      transactionId,
      items: lineItems.data.map((item) => {
        const metadata = getProductMetadata(item)
        return {
          name: item.description ?? 'HeliosX item',
          quantity: item.quantity,
          amountTotal: item.amount_total,
          details: compactDetails([
            metadata?.magnification ? `Magnification: ${metadata.magnification}` : '',
            metadata?.frameStyle ? `Frame: ${metadata.frameStyle}` : '',
            metadata?.frameColor ? `Color: ${metadata.frameColor}` : '',
            metadata?.battery ? `Battery: ${metadata.battery}` : '',
            metadata?.bundled === 'true' ? 'Loupe bundle: 10% off' : '',
          ]),
        }
      }),
    } satisfies OrderEmailSummary,
  }
}

/** Strips our brand from product names so the supplier sheet stays unbranded. */
function unbrandedName(name: string) {
  return name.replace(/helios\s*x/gi, '').replace(/\s{2,}/g, ' ').replace(/^[\s\-–—·]+|[\s\-–—·]+$/g, '') || 'Item'
}

function formatPoDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

/** PO number convention: "PO-" + first 8 characters of the order id. */
function buildPoNumber(id: string) {
  const core = id.replace(/^cs_(live|test)_/, '').replace(/-/g, '')
  return `PO-${core.slice(0, 8).toUpperCase()}`
}

export function buildSupplierInvoice({
  session,
  lineItems,
  orderId,
  needsMeasurements,
}: {
  session: Stripe.Checkout.Session
  lineItems: Stripe.ApiList<Stripe.LineItem>
  orderId: string
  needsMeasurements: boolean
}): SupplierInvoice {
  const shipping = stripeShipping(session)

  return {
    poNumber: buildPoNumber(orderId),
    date: formatPoDate(),
    recipientName: shipping?.name ?? session.customer_details?.name ?? '',
    recipientPhone: session.customer_details?.phone ?? '',
    shippingAddress:
      formatStripeAddress(shipping?.address) || formatStripeAddress(session.customer_details?.address),
    needsMeasurements,
    items: lineItems.data.map((item) => {
      const metadata = getProductMetadata(item)
      const specs: SupplierInvoiceSpec[] = []
      const series = getSupplierSeries(item.description ?? '')
      if (metadata.magnification) specs.push({ label: 'Magnification', value: metadata.magnification })
      if (metadata.frameStyle) specs.push({ label: 'Frame', value: metadata.frameStyle })
      if (metadata.frameColor)
        specs.push({ label: 'Frame color', value: metadata.frameColor })
      if (metadata.battery) specs.push({ label: 'Battery', value: metadata.battery })
      return {
        // The supplier knows products by series number, never by our product name.
        model: series || unbrandedName(item.description ?? 'Item'),
        quantity: item.quantity ?? 1,
        specs,
      }
    }),
  }
}

async function sendPostPurchaseEmail({
  to,
  subject,
  body,
  customerName,
  orderSummary,
  measurementUrl,
  receiptUrl,
  needsMeasurements = true,
}: {
  to: string
  subject: string
  body: string
  customerName: string
  orderSummary: OrderEmailSummary
  measurementUrl?: string
  receiptUrl?: string
  needsMeasurements?: boolean
}) {
  return sendEmail({
    to,
    subject,
    body,
    preview: `${customerName ? `${customerName}, y` : 'Y'}our HeliosX order is confirmed. Official PDF receipt and next steps are inside.`,
    eyebrow: 'Order confirmed',
    title: 'Your HeliosX order is confirmed',
    orderSummary,
    confirmation: { customerName, needsMeasurements, measurementUrl, receiptUrl },
  })
}

function formatTotalLabel(summary: OrderEmailSummary) {
  if (typeof summary.total !== 'number') return ''
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: (summary.currency || 'usd').toUpperCase(),
    }).format(summary.total / 100)
  } catch {
    return `$${(summary.total / 100).toFixed(2)}`
  }
}

// Internal "new order" notification sent to the HeliosX team. This is distinct
// from the customer receipt — it's framed as an ops alert with the action the
// team needs to take (collect fit measurements before production).
export async function sendInternalOrderNotification({
  customerName,
  orderSummary,
  measurementUrl,
  needsMeasurements = true,
  supplierInvoice,
  subjectPrefix = '',
}: {
  customerName: string
  orderSummary: OrderEmailSummary
  measurementUrl?: string
  needsMeasurements?: boolean
  supplierInvoice?: SupplierInvoice
  subjectPrefix?: string
}) {
  const totalLabel = formatTotalLabel(orderSummary)
  const who = customerName || orderSummary.customerEmail || 'a customer'
  const body = [
    `New order from ${who}${totalLabel ? ` — ${totalLabel}` : ''}.`,
    '',
    needsMeasurements
      ? 'Action needed: this customer still needs to submit their fit measurements before we move into production. Their order is marked pending measurements — full order details are below.'
      : 'Lights only: no measurements needed. Ship the items below. The order is marked in production.',
  ].join('\n')

  return sendEmail({
    to: HELIOSX_SUPPORT_EMAIL,
    subject: `${subjectPrefix}New order — ${who}${totalLabel ? ` (${totalLabel})` : ''}`,
    preview: `New HeliosX order from ${who}${totalLabel ? ` for ${totalLabel}` : ''}.`,
    eyebrow: 'Internal · New order',
    title: 'New order received',
    body,
    orderSummary,
    supplierInvoice,
    cta: measurementUrl && needsMeasurements
      ? {
          label: 'Open measurement page',
          url: measurementUrl,
        }
      : undefined,
  })
}

export async function sendStandaloneCheckoutConfirmation({
  session,
  stripe,
}: {
  session: Stripe.Checkout.Session
  stripe: Stripe
}) {
  const email =
    session.customer_details?.email ??
    session.customer_email ??
    session.metadata?.customerEmail ??
    ''

  if (!email) return { emailed: false, reason: 'missing_email' }

  const [lineItems, paymentDetails] = await Promise.all([
    stripe.checkout.sessions.listLineItems(session.id, {
      expand: ['data.price.product'],
    }),
    fetchStripePaymentDetails(stripe, session),
  ])
  const { customerName, orderSummary } = buildOrderSummary({
    session,
    lineItems,
    ...paymentDetails,
  })
  const needsMeasurements = !isLightsOnly(lineItems)
  const body = renderTemplate(needsMeasurements ? DEFAULT_POST_PURCHASE_BODY : LIGHTS_ONLY_POST_PURCHASE_BODY, {
    measurement_url: `mailto:${HELIOSX_SUPPORT_EMAIL}`,
    pd_guide_url: PD_GUIDE_URL,
    support_email: HELIOSX_SUPPORT_EMAIL,
    site_url: getSiteUrl(),
  })
  const result: any = await sendPostPurchaseEmail({
    to: email,
    subject: DEFAULT_POST_PURCHASE_SUBJECT,
    body,
    customerName,
    orderSummary,
    needsMeasurements,
  })
  const internalResult: any = await sendInternalOrderNotification({
    customerName,
    orderSummary,
    needsMeasurements,
    supplierInvoice: buildSupplierInvoice({ session, lineItems, orderId: session.id, needsMeasurements }),
  })

  return {
    emailed: !result?.error && !result?.skipped,
    emailStatus: result?.error ? 'error' : result?.skipped ? 'skipped' : 'sent',
    error: result?.error?.message,
    internalEmailStatus: internalResult?.error
      ? 'error'
      : internalResult?.skipped
        ? 'skipped'
        : 'sent',
    internalError: internalResult?.error?.message,
  }
}

async function upsertOrderWithFallback({
  supabase,
  orderPayload,
}: {
  supabase: SupabaseClient
  orderPayload: Record<string, any>
}) {
  const response = await supabase
    .from('orders')
    .upsert(orderPayload, { onConflict: 'stripe_session_id' })
    .select('*')
    .single()

  if (!response.error || response.error.code !== 'PGRST204') return response

  const { customer_name, shipping_details, billing_details, ...basePayload } = orderPayload
  return supabase
    .from('orders')
    .upsert(basePayload, { onConflict: 'stripe_session_id' })
    .select('*')
    .single()
}

async function hasPostPurchaseEvent(supabase: SupabaseClient, orderId: string, email: string) {
  const { data } = await supabase
    .from('email_events')
    .select('id,status')
    .eq('template_key', 'post_purchase')
    .eq('related_order_id', orderId)
    .eq('recipient_email', email.toLowerCase())
    .eq('status', 'sent')
    .limit(1)

  // limit(1), not maybeSingle(): maybeSingle() errors (data = null) once two
  // rows exist, which made every retry look like a first send.
  return Boolean(data?.length)
}

/**
 * Claims the right to send the post-purchase emails for an order. The Stripe
 * webhook and the confirmation page both run this flow at checkout, often in
 * the same second. Each inserts a "sending" row; only the earliest claim sends.
 * Returns the claim row id, or null when another run already owns the send.
 */
async function claimPostPurchaseSend(supabase: SupabaseClient, orderId: string, email: string) {
  const recipient = email.toLowerCase()
  const { data: claim, error } = await supabase
    .from('email_events')
    .insert({
      template_key: 'post_purchase',
      recipient_email: recipient,
      related_order_id: orderId,
      status: 'sending',
    })
    .select('id')
    .single()

  // If the claim row can't be written, fall back to sending rather than
  // risking a customer who never gets a confirmation.
  if (error || !claim) return { claimId: null as string | null, owner: true }

  // A "sending" row older than 10 minutes is a crashed run and no longer blocks.
  const staleBefore = new Date(Date.now() - 10 * 60 * 1000).toISOString()
  const { data: first } = await supabase
    .from('email_events')
    .select('id')
    .eq('template_key', 'post_purchase')
    .eq('related_order_id', orderId)
    .eq('recipient_email', recipient)
    .or(`status.eq.sent,and(status.eq.sending,sent_at.gt.${staleBefore})`)
    .order('sent_at', { ascending: true })
    .order('id', { ascending: true })
    .limit(1)

  const owner = !first?.length || first[0].id === claim.id
  if (!owner) await supabase.from('email_events').delete().eq('id', claim.id)
  return { claimId: claim.id as string, owner }
}

export async function processCheckoutSessionCompleted({
  session,
  stripe,
  supabase,
}: {
  session: Stripe.Checkout.Session
  stripe: Stripe
  supabase: SupabaseClient
}) {
  const email =
    session.customer_details?.email ??
    session.customer_email ??
    session.metadata?.customerEmail ??
    ''

  if (!email) return { stored: false, emailed: false, reason: 'missing_email' }

  await upsertCrmContact({
    email,
    phone: session.customer_details?.phone,
    source: 'purchase',
    metadata: { stripeSessionId: session.id },
  })

  const [lineItems, paymentDetails] = await Promise.all([
    stripe.checkout.sessions.listLineItems(session.id, {
      expand: ['data.price.product'],
    }),
    fetchStripePaymentDetails(stripe, session),
  ])

  const items = lineItems.data.map((item) => ({
    description: item.description,
    quantity: item.quantity,
    amountSubtotal: item.amount_subtotal,
    amountTotal: item.amount_total,
    productMetadata: getProductMetadata(item),
  }))

  const { customerName, shippingAddress, billingAddress, orderSummary } = buildOrderSummary({
    session,
    lineItems,
    ...paymentDetails,
  })
  // Lights are stock items: nothing to measure, so they go straight to fulfilment.
  const needsMeasurements = !isLightsOnly(lineItems)
  const initialStatus = needsMeasurements ? 'pending_measurements' : 'in_production'
  const paidAt = new Date().toISOString()
  const shippingDetails = {
    name: stripeShipping(session)?.name ?? customerName,
    address: stripeShipping(session)?.address ?? null,
    shippingCost: session.total_details?.amount_shipping ?? 0,
  }
  const billingDetails = {
    name: customerName,
    address: session.customer_details?.address ?? null,
  }

  // This flow re-runs (Stripe retries, confirmation page reloads). On a re-run,
  // keep the original paid time and whatever status the team has moved it to.
  const { data: existingOrder } = await supabase
    .from('orders')
    .select('id')
    .eq('stripe_session_id', session.id)
    .maybeSingle()
  const isRerun = Boolean(existingOrder)

  const { data: order, error } = await upsertOrderWithFallback({
    supabase,
    orderPayload: {
      stripe_session_id: session.id,
      stripe_payment_intent_id:
        typeof session.payment_intent === 'string' ? session.payment_intent : null,
      abandoned_cart_session_id: session.metadata?.cartSessionId || null,
      customer_email: email.toLowerCase(),
      customer_name: customerName || null,
      customer_phone: session.customer_details?.phone ?? null,
      shipping_details: shippingDetails,
      billing_details: billingDetails,
      items,
      subtotal: session.amount_subtotal,
      total: session.amount_total,
      currency: session.currency ?? 'usd',
      payment_status: session.payment_status ?? 'paid',
      ...(isRerun ? {} : { paid_at: paidAt, status: initialStatus }),
    },
  })

  if (error) throw new Error(error.message)

  if (!isRerun) await supabase.from('order_status_events').insert({
    order_id: order.id,
    status: initialStatus,
    payment_status: session.payment_status ?? 'paid',
    note: 'Stripe checkout session completed',
    metadata: {
      stripeSessionId: session.id,
      stripePaymentIntentId:
        typeof session.payment_intent === 'string' ? session.payment_intent : null,
    },
  })

  const completedAt = new Date().toISOString()

  if (session.metadata?.cartSessionId) {
    await supabase
      .from('abandoned_cart_sessions')
      .update({
        completed_at: completedAt,
        checkout_session_id: session.id,
      })
      .eq('id', session.metadata.cartSessionId)
  }

  // A shopper may have several saved cart rows from reconfiguring products.
  // Close every older row for the same customer after payment so no recovery
  // reminder can be sent after an order succeeds.
  await supabase
    .from('abandoned_cart_sessions')
    .update({ completed_at: completedAt })
    .eq('email', email.toLowerCase())
    .is('completed_at', null)

  if (await hasPostPurchaseEvent(supabase, order.id, email)) {
    return { stored: true, emailed: false, skippedDuplicate: true, order }
  }

  const { data: template } = await supabase
    .from('email_templates')
    .select('*')
    .eq('key', 'post_purchase')
    .maybeSingle()

  if (template?.is_active === false) {
    return { stored: true, emailed: false, skippedInactiveTemplate: true, order }
  }

  const claim = await claimPostPurchaseSend(supabase, order.id, email)
  if (!claim.owner) {
    return { stored: true, emailed: false, skippedDuplicate: true, order }
  }

  const baseUrl = getSiteUrl('http://localhost:3000')
  const measurementUrl = `${baseUrl}/measurements/${order.measurement_token}`
  const receiptUrl = order.measurement_token
    ? `${baseUrl}/api/orders/receipt/${order.measurement_token}`
    : undefined
  const templateValues = {
    measurement_url: measurementUrl,
    pd_guide_url: PD_GUIDE_URL,
    // Keeps a saved template from showing a raw placeholder until migration 013 runs.
    pdcheck_ios_url: PD_GUIDE_URL,
    support_email: HELIOSX_SUPPORT_EMAIL,
    site_url: baseUrl,
  }
  const subject = renderTemplate(template?.subject ?? DEFAULT_POST_PURCHASE_SUBJECT, templateValues)
  // The editable template asks for measurements, so lights-only orders use their own copy.
  const body = needsMeasurements
    ? renderTemplate(template?.body ?? DEFAULT_POST_PURCHASE_BODY, templateValues)
    : renderTemplate(LIGHTS_ONLY_POST_PURCHASE_BODY, templateValues)
  const result: any = await sendPostPurchaseEmail({
    to: email,
    subject,
    body,
    customerName,
    orderSummary,
    measurementUrl: needsMeasurements ? measurementUrl : undefined,
    receiptUrl,
    needsMeasurements,
  })

  const status = result?.error ? 'error' : result?.skipped ? 'skipped' : 'sent'
  if (claim.claimId) {
    await supabase
      .from('email_events')
      .update({ status, error: result?.error?.message ?? null })
      .eq('id', claim.claimId)
  } else {
    await supabase.from('email_events').insert({
      template_key: 'post_purchase',
      recipient_email: email.toLowerCase(),
      related_order_id: order.id,
      status,
      error: result?.error?.message ?? null,
    })
  }

  // Always send the team an internal order notification (distinct from the
  // customer receipt) so fulfillment knows a new order needs measurements.
  const internalResult: any = await sendInternalOrderNotification({
    customerName,
    orderSummary,
    measurementUrl,
    needsMeasurements,
    supplierInvoice: buildSupplierInvoice({ session, lineItems, orderId: order.id, needsMeasurements }),
  })
  const internalStatus = internalResult?.error
    ? 'error'
    : internalResult?.skipped
      ? 'skipped'
      : 'sent'
  const internalError = internalResult?.error?.message ?? null
  await supabase.from('email_events').insert({
    template_key: 'order_notification',
    recipient_email: HELIOSX_SUPPORT_EMAIL,
    related_order_id: order.id,
    status: internalStatus,
    error: internalError,
  })

  return {
    stored: true,
    emailed: status === 'sent',
    emailStatus: status,
    internalEmailStatus: internalStatus,
    order,
  }
}
