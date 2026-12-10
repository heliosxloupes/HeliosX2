import { describe, expect, it } from 'vitest'

import {
  HELIOSX_SELLER,
  generateReceiptPdf,
  orderSummaryFromDbOrder,
  receiptFilename,
} from '@/lib/receipt-pdf'

describe('receipt-pdf', () => {
  it('generates a valid PDF with the HeliosX seller address and items', async () => {
    const pdf = await generateReceiptPdf(
      {
        orderNumber: 'cs_live_b0tmz48g1234567890',
        customerName: 'Dr. Test Surgeon',
        customerEmail: 'yasha.efimenko@gmail.com',
        customerPhone: '(305) 555-0199',
        shippingAddress: '286 NW 29th St, Suite 233\nMiami, FL 33127\nUS',
        billingAddress: '286 NW 29th St, Suite 233\nMiami, FL 33127\nUS',
        subtotal: 243300,
        total: 243300,
        currency: 'usd',
        paymentStatus: 'paid',
        paidAt: '2026-12-10T15:00:00.000Z',
        paymentMethod: 'Visa **** 4242',
        transactionId: 'ch_3Qx8L2Kp9mV7bR4w',
        items: [
          {
            name: 'HeliosX Apollo Ergonomic Prismatic Loupes',
            quantity: 1,
            amountTotal: 169500,
            details: ['Magnification: 4.0x', 'Frame: Titanium', 'Color: Matte Black'],
          },
          {
            name: 'HeliosX Rigel LED Loupe Light',
            quantity: 1,
            amountTotal: 73800,
            details: ['Battery: High-Output, 9 hrs', 'Loupe bundle: 10% off'],
          },
        ],
      },
      { institutionName: 'General Surgery Residency' }
    )

    expect(pdf.subarray(0, 5).toString('ascii')).toBe('%PDF-')
    expect(pdf.length).toBeGreaterThan(5000)
    expect(receiptFilename('cs_live_b0tmz48g1234567890')).toBe('HeliosX-Receipt-B0TMZ48G.pdf')
    expect(HELIOSX_SELLER.addressLine1).toBe('286 NW 29th St, Suite 233')
    expect(HELIOSX_SELLER.addressLine2).toBe('Miami, FL 33127')
  })

  it('normalizes a Supabase order row cleanly', () => {
    const summary = orderSummaryFromDbOrder({
      stripe_session_id: 'cs_live_test1234abcd',
      stripe_payment_intent_id: 'pi_test_123',
      customer_name: 'Jane Doe',
      customer_email: 'JANE@EXAMPLE.COM',
      subtotal: 79500,
      total: 67575,
      currency: 'usd',
      payment_status: 'paid',
      shipping_details: { address: { line1: '100 Main St', city: 'Miami', state: 'FL', postal_code: '33127', country: 'US' } },
      items: [
        {
          description: 'HeliosX Galileo Surgical Loupes',
          quantity: 1,
          amountTotal: 79500,
          productMetadata: { magnification: '3.0x', frameStyle: 'JJ23', frameColor: '- Grey' },
        },
      ],
    })
    expect(summary.customerEmail).toBe('jane@example.com')
    expect(summary.items?.[0]?.details).toEqual(['Magnification: 3.0x', 'Frame: JJ23', 'Color: Grey'])
    expect(summary.transactionId).toBe('pi_test_123')
  })
})
