'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';

function CheckoutResultContent() {
  const params = useSearchParams();
  const status = params.get('status') ?? 'unknown';
  const orderId = params.get('orderId');
  const title = status === 'success' ? 'Payment confirmed' : status === 'review' ? 'Payment needs review' : status === 'cancelled' ? 'Checkout cancelled' : 'Payment not confirmed';
  const message = status === 'success' ? 'The gateway validated your payment. You can follow the order from your account.' : status === 'review' ? 'The payment gateway flagged this transaction for additional verification. The order remains on hold.' : status === 'cancelled' ? 'No payment was recorded. You can return to the marketplace and try again.' : 'We could not confirm this payment. Check your order status or contact support.';
  return <main><SiteHeader/><section className="section wrap" style={{ maxWidth: 680, minHeight: '70vh' }}><div className="eyebrow muted"><span className="eyebrow-line" /> Checkout update</div><h2>{title}</h2><p style={{ color: '#72786e', lineHeight: 1.8 }}>{message}</p><div style={{ display: 'flex', gap: 12, marginTop: 24 }}><Link className="cta-button" href={orderId ? `/dashboard/user/orders/${encodeURIComponent(orderId)}` : '/dashboard/user/orders'}>View your orders →</Link><Link className="text-link" href="/browse">Back to browsing</Link></div></section><SiteFooter/></main>;
}

export default function CheckoutResult() {
  return <Suspense fallback={<main className="section wrap" style={{ maxWidth: 680, minHeight: '70vh' }}>Loading checkout status…</main>}><CheckoutResultContent /></Suspense>;
}
